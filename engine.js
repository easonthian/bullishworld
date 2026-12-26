/* Orbit / Spira DApp — 纯前端，直接读写合约。没有后端，没有私钥。同一套代码，config.js 里 promo 决定有没有推广。 */
(function () {
'use strict';
const { ethers } = window;
const CFG = window.APP_CONFIG;
const NET = CFG.networks[CFG.active];
const A = NET.a;
const CHAIN_ID = parseInt(NET.chainIdHex, 16);
const PROMO = !!CFG.promo;          // Orbit = true（有直推和活跃奖金），Spira = false
const BRAND = CFG.brand || 'Orbit';
const PFX = (CFG.id || 'orbit') + '_';
const ZERO = ethers.ZeroAddress;
const MAX = ethers.MaxUint256;
const E18 = 10n ** 18n;
const TAXB = 10n; // 币的买卖税 10%

// ------------------------------------------------------------------ ABI
const ERC20 = ['function balanceOf(address) view returns (uint256)', 'function allowance(address,address) view returns (uint256)', 'function approve(address,uint256) returns (bool)', 'function totalSupply() view returns (uint256)'];
const ABI = {
  entry: [
    'function register(address sponsor)',
    'function buyUsdt(address sponsor,uint256 amount,uint256 minLock,uint256 deadline)',
    'function reinvestBuy(uint256 amount,uint256 minLock,uint256 deadline)',
    'function reinvest(address) view returns (uint256)',
  ],
  ledger: [
    'function isMember(address) view returns (bool)', 'function sponsorOf(address) view returns (address)',
    'function members(address) view returns (address sponsor,bool registered,bool hasBought,bool exited,uint32 round,uint32 activeOrders,uint256 invested,uint256 income,uint256 lifetime)',
    'event Registered(address indexed user,address indexed sponsor)',
  ],
  leader: [
    'function leaders(address) view returns (bool active,uint32 stage,uint64 expiry,uint256 progress,uint256 reserved,uint256 earned)',
    'function claimable(address) view returns (uint256)', 'function isLeader(address) view returns (bool)',
    'function leaderOf(address) view returns (address)', 'function stageSize(uint32) view returns (uint256)', 'function stageRateBps(uint32) view returns (uint256)',
    'function applyLeader()', 'function claim()',
    'event Claimed(address indexed user,uint256 amount)', 'event StageDone(address indexed leader,uint32 stageDone,uint256 commission,uint64 newExpiry)',
  ],
  factory: ['function ordersOf(address) view returns (address[])', 'function sellMany(address[] orders,uint256[] amounts,uint256[] minWbnbs,bool toUsdt,uint256 deadline)'],
  order: [
    'function daysDone() view returns (uint32)', 'function startDay() view returns (uint32)', 'function perDay() view returns (uint256)',
    'function tracked() view returns (uint256)', 'function closed() view returns (bool)', 'function settled() view returns (bool)', 'function round() view returns (uint32)',
    'function buyToday()', 'function sell(uint256 amount,bool toUsdt,uint256 minWbnb,uint256 deadline)',
  ],
  dist: [
    'function pendingOf(uint8,address) view returns (uint256)', 'function weight(uint8,address) view returns (uint256)',
    'function nodes(address) view returns (uint256)', 'function nodeEarnedUsdt(address) view returns (uint256)',
    'function claimLP()', 'function claimHold()', 'function claimNode()', 'function claimAll()',
  ],
  bonus: [
    'function currentPeriod() view returns (uint256)', 'function nextToSettle() view returns (uint256)',
    'function refs(uint256,address) view returns (uint256)', 'function weekBought(uint256,address) view returns (uint256)', 'function pot(uint256) view returns (uint256)', 'function pending(uint256,address) view returns (uint256 shares,uint256 amount)',
    'function claim(uint256 month)', 'function claimMany(uint256[] months)',
  ],
  nodes: ['function buy(uint256 count)'],
  lock: [
    'function count(address) view returns (uint256)', 'function itemOf(address,uint256) view returns (uint256 amount,uint64 unlockAt,bool sold)',
    'function sell(uint256 id,bool toUsdt,uint256 minWbnb,uint256 deadline)',
  ],
  lpm: ['function units(address) view returns (uint256)', 'function recU(address) view returns (uint256)', 'function add(uint256 usdtAmount,uint256 minUnits,uint256 deadline) payable', 'function remove(uint256 u,uint256 minBnbOut,uint256 deadline)'],
  guard: ['function bnbPrice() view returns (uint256)', 'function lpValueUsdt(uint256) view returns (uint256)', 'function tokenValueUsdt(uint256) view returns (uint256)'],
  pair: ['function getReserves() view returns (uint112,uint112,uint32)', 'function token0() view returns (address)', 'function totalSupply() view returns (uint256)'],
  router: ['function getAmountsOut(uint256,address[]) view returns (uint256[])'],
};

// ------------------------------------------------------------------ 状态
const S = {
  lang: 'zh', page: 'home', account: null, signer: null, bp: null,
  d: {}, ready: false, loading: false,
  sellOpen: false, hOpen: {}, sellUsdt: true, sellPct: 100, histOpen: false,
  mode: 'auto', slip: 30,
  lpTab: 'add', lpUseUsdt: true, lpPct: 100, lpRemU: '',
  payUsdt: true, buyAmt: '', lpAmt: '', nodeQty: 1, reAmt: '',
  team: null, bonusModal: null,
  toasts: [],
};
try { S.mode = localStorage.getItem(PFX + 'mode') || 'auto'; } catch (e) {}
const HK = () => PFX + 'hist_' + CHAIN_ID + '_' + (S.account || '');
function histAdd(label, hash) { try { const h = JSON.parse(localStorage.getItem(HK()) || '[]'); h.unshift({ t: Date.now(), l: label, h: hash }); localStorage.setItem(HK(), JSON.stringify(h.slice(0, 100))); } catch (e) {} }

const $ = (s, r) => (r || document).querySelector(s);
const fmtU = (x) => Math.floor(x * 100) / 100;
const configured = !!(A.token && A.entry && A.ledger && A.guard && A.dist && A.factory && A.lpm && A.nodes && A.pair && A.lock && A.usdt && A.wbnb && A.router && (!PROMO || A.bonus));

// ------------------------------------------------------------------ 语言
function detectLang() {
  let l = null;
  try { l = localStorage.getItem(PFX + 'lang'); } catch (e) {}
  if (l && I18N[l]) return l;
  const n = (navigator.language || 'en').toLowerCase();
  if (n.startsWith('zh')) return /tw|hk|hant/.test(n) ? 'tw' : 'zh';
  const m = { en: 'en', ms: 'ms', hi: 'hi', vi: 'vi', th: 'th', ja: 'ja', ko: 'ko', id: 'id' };
  return m[n.slice(0, 2)] || 'en';
}
function t(k, p) {
  let s = (I18N[S.lang] && I18N[S.lang][k]) || (S.lang === 'tw' && I18N.zh[k]) || I18N.en[k] || k;
  if (p) for (const x in p) s = s.split('{' + x + '}').join(p[x]);
  return s.split('EVER').join(BRAND);
}
const LOCALES = { zh: 'zh-CN', en: 'en-US', ms: 'ms-MY', hi: 'hi-IN', vi: 'vi-VN', th: 'th-TH', ja: 'ja-JP', ko: 'ko-KR', id: 'id-ID', tw: 'zh-TW' };

// ------------------------------------------------------------------ 工具
function num(wei, dp) {
  wei = BigInt(wei || 0n);
  let d = dp == null ? 3 : dp;
  if (d > 3) d = wei > 0n && wei < 10n ** 16n ? d : 3;
  const sc = 10n ** BigInt(18 - d), f = (wei / sc) * sc;
  const v = Number(ethers.formatUnits(f, 18));
  return v.toLocaleString(LOCALES[S.lang] || 'en-US', { maximumFractionDigits: d });
}
const flN = (x, d = 3) => { const k = 10 ** d; return Math.floor(x * k + 1e-9) / k; };
function nn(v) {
  let x = String(v == null ? '' : v).trim().replace(/\s/g, '').replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/。/g, '.').replace(/，/g, ',');
  if (/^\d{1,3}(,\d{3})+(\.\d*)?$/.test(x)) x = x.replace(/,/g, '');
  else x = x.replace(/,/g, '.');
  const i = x.indexOf('.'); if (i >= 0) x = x.slice(0, i + 1) + x.slice(i + 1).replace(/\./g, '');
  const j = x.indexOf('.'); if (j >= 0) x = x.slice(0, j + 4);
  return x;
}
function numS(v, dp) { return v > 0n && v < 10n ** 16n ? num(v, 8) : num(v, dp == null ? 3 : dp); }
const short = (a) => (a ? a.slice(0, 6) + '…' + a.slice(-4) : '');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function safe(p, def) { try { return await p; } catch (e) { return def; } }
function errMsg(e) {
  if (!e) return '';
  if (e.code === 'ACTION_REJECTED' || e.code === 4001) return 'rejected';
  let raw = ''; try { raw = JSON.stringify(e, (k, v) => (typeof v === 'bigint' ? v.toString() : v)); } catch (x) {} raw += String(e.message || '');
  const hx = raw.match(/0x08c379a0[0-9a-fA-F]+/);
  if (hx) { try { return ethers.AbiCoder.defaultAbiCoder().decode(['string'], '0x' + hx[0].slice(10))[0].slice(0, 140); } catch (x) {} }
  let m = e.reason || (e.error && e.error.message) || (e.info && e.info.error && e.info.error.message) || e.shortMessage || e.message || String(e);
  if (e.shortMessage === 'could not coalesce error' && !(e.error && e.error.message)) { const mm = raw.match(/"message":"([^"]{3,120})"/); if (mm) m = mm[1]; }
  m = String(m).replace(/^execution reverted:?\s*/i, '').replace(/\(action=.*$/s, '');
  m = m.replace(/:?\s*0x[0-9a-fA-F]{20,}/g, '').trim();
  return m.slice(0, 140);
}
let TOFF = 0;
async function syncTime() { const b = await safe(rp.getBlock('latest'), null); if (b) TOFF = b.timestamp - Math.floor(Date.now() / 1000); }
function dl() { return Math.floor(Date.now() / 1000) + TOFF + 20 * 60; }
function toast(msg, kind, ms) {
  const id = Math.random();
  S.toasts.push({ id, msg, kind: kind || 'info' });
  drawToasts();
  if (ms !== 0) setTimeout(() => { S.toasts = S.toasts.filter((x) => x.id !== id); drawToasts(); }, ms || 4500);
  return id;
}
function clearToast(id) { S.toasts = S.toasts.filter((x) => x.id !== id); drawToasts(); }
function drawToasts() {
  if (window.__onToast) { window.__onToast(S.toasts); return; }
  const el = $('#toasts');
  if (el) el.innerHTML = S.toasts.map((x) => `<div class="toast ${x.kind}">${esc(x.msg)}</div>`).join('');
}
const pcOut = (i, rI, rO) => { if (i <= 0n || rI <= 0n || rO <= 0n) return 0n; const f = i * 9975n; return (f * rO) / (rI * 10000n + f); };
const pctMul = (x, f) => (x * BigInt(Math.floor(f * 10000))) / 10000n;

// ------------------------------------------------------------------ 合约对象
let rp, R = {}, W = {};
function initContracts() {
  const urls = NET.rpcs && NET.rpcs.length ? NET.rpcs : [NET.rpc];
  const mkp = (u) => new ethers.JsonRpcProvider(u, CHAIN_ID, { staticNetwork: true, batchMaxCount: 10 });
  rp = urls.length > 1
    ? new ethers.FallbackProvider(urls.map((u, i) => ({ provider: mkp(u), priority: i + 1, weight: 1, stallTimeout: 2000 })), CHAIN_ID, { quorum: 1 })
    : mkp(urls[0]);
  const mk = (addr, abi, runner) => new ethers.Contract(addr, abi, runner);
  R = { usdt: mk(A.usdt, ERC20, rp), token: mk(A.token || ZERO, ERC20, rp), router: mk(A.router, ABI.router, rp) };
  if (configured) {
    R.entry = mk(A.entry, ABI.entry, rp); R.ledger = mk(A.ledger, ABI.ledger, rp); R.factory = mk(A.factory, ABI.factory, rp);
    R.dist = mk(A.dist, ABI.dist, rp); R.nodes = mk(A.nodes, ABI.nodes, rp); R.lock = mk(A.lock, ABI.lock, rp);
    R.lpm = mk(A.lpm, ABI.lpm, rp); R.guard = mk(A.guard, ABI.guard, rp); R.pair = mk(A.pair, ABI.pair, rp);
    if (PROMO) R.bonus = mk(A.bonus, ABI.bonus, rp);
    if (A.leader) R.leader = mk(A.leader, ABI.leader, rp);
  }
}
// 直接让钱包发交易（不经过 ethers 的包装，错误原样拿到）。没弹确认就失败的自动再试；点了"拒绝"的不再试。
async function sendRaw(to, data, gas, value) {
  const eth = window.ethereum, from = S.account;
  let last;
  for (let i = 0; i < 4; i++) {
    try {
      const tx = { from, to, data, gas: '0x' + gas.toString(16) };
      if (value && value > 0n) tx.value = '0x' + value.toString(16);
      return await eth.request({ method: 'eth_sendTransaction', params: [tx] });
    } catch (e) {
      last = e;
      if (e && (e.code === 4001 || e.code === 'ACTION_REJECTED' || /reject|denied|cancel/i.test(String(e.message || '')))) throw e;
      if (i < 3) await sleep(2500);
    }
  }
  throw last;
}
// 最后一个参数如果是 {value: wei}，就是随交易发 BNB
function splitOv(args) { const l = args[args.length - 1]; if (l && typeof l === 'object' && !Array.isArray(l) && 'value' in l) return [args.slice(0, -1), BigInt(l.value)]; return [args, 0n]; }
function wrapW(c) {
  const rc = new ethers.Contract(c.target, c.interface, rp), o = { target: c.target, interface: c.interface, getAddress: () => c.getAddress() };
  c.interface.forEachFunction((f) => {
    const n = f.name; if (o[n]) return;
    if (f.stateMutability === 'view' || f.stateMutability === 'pure') { o[n] = (...a) => c[n](...a); return; }
    const fn = async (...a0) => {
      const [args, value] = splitOv(a0);
      let gas, last;
      for (let i = 0; i < 3 && gas === undefined; i++) {
        try { gas = await rc[n].estimateGas(...args, { from: S.account, value }); } catch (e) { last = e; if (i < 2) await sleep(2500); }
      }
      if (gas === undefined) throw last;
      const data = c.interface.encodeFunctionData(n, args);
      const hash = await sendRaw(c.target, data, (gas * 13n) / 10n + 30000n, value);
      return {
        hash,
        wait: async () => {
          let rc2 = null;
          for (let i = 0; i < 60 && !rc2; i++) {
            try { rc2 = await rp.getTransactionReceipt(hash); } catch (e) {}
            if (!rc2) await sleep(2500);
          }
          if (!rc2) throw new Error('等不到确认，请稍后在"记录"里查看');
          if (rc2.status === 0) throw new Error('transaction failed');
          return rc2;
        },
      };
    };
    fn.staticCall = (...a) => rc[n].staticCall(...a, { from: S.account });
    o[n] = fn;
  });
  return o;
}
function initSigner() {
  const mk = (addr, abi) => new ethers.Contract(addr, abi, S.signer);
  W = {
    usdt: wrapW(mk(A.usdt, ERC20)), token: wrapW(mk(A.token, ERC20)),
    entry: wrapW(mk(A.entry, ABI.entry)), dist: wrapW(mk(A.dist, ABI.dist)), nodes: wrapW(mk(A.nodes, ABI.nodes)),
    lock: wrapW(mk(A.lock, ABI.lock)), lpm: wrapW(mk(A.lpm, ABI.lpm)),
  };
  if (PROMO) W.bonus = wrapW(mk(A.bonus, ABI.bonus));
  if (A.leader) W.leader = wrapW(mk(A.leader, ABI.leader));
}
const orderW = (addr) => wrapW(new ethers.Contract(addr, ABI.order, S.signer));
const orderR = (addr) => new ethers.Contract(addr, ABI.order, rp);

// ------------------------------------------------------------------ 钱包
async function ensureChain() {
  const eth = window.ethereum;
  const cur = await eth.request({ method: 'eth_chainId' });
  if (parseInt(cur, 16) === CHAIN_ID) return true;
  try {
    await eth.request({ method: 'wallet_switchEthereumChain', params: [{ chainId: NET.chainIdHex }] });
  } catch (e) {
    if (e && (e.code === 4902 || /Unrecognized|not added|unknown chain/i.test(e.message || ''))) {
      await eth.request({
        method: 'wallet_addEthereumChain',
        params: [{ chainId: NET.chainIdHex, chainName: NET.name, nativeCurrency: NET.currency, rpcUrls: [NET.rpc], blockExplorerUrls: [NET.explorer] }],
      });
    } else throw e;
  }
  return true;
}
async function afterConnect(accs) {
  if (!accs || !accs.length) return;
  S.bp = new ethers.BrowserProvider(window.ethereum, 'any');
  S.signer = await S.bp.getSigner(accs[0]);
  S.account = ethers.getAddress(accs[0]);
  initSigner();
  try { localStorage.setItem(PFX + 'conn', '1'); } catch (e) {}
  render();
  await refresh();
}
async function connect() {
  if (!window.ethereum) { toast(t('need_wallet'), 'err', 8000); return; }
  try {
    S.connecting = true; render();
    const accs = await window.ethereum.request({ method: 'eth_requestAccounts' });
    await ensureChain();
    await afterConnect(accs);
  } catch (e) {
    const m = errMsg(e); if (m !== 'rejected') toast(t('tx_fail', { e: m }), 'err');
  } finally { S.connecting = false; render(); }
}
async function tryRestore() {
  if (!window.ethereum) return;
  let was = false; try { was = localStorage.getItem(PFX + 'conn') === '1'; } catch (e) {}
  if (!was) return;
  try {
    const accs = await window.ethereum.request({ method: 'eth_accounts' });
    const cur = await window.ethereum.request({ method: 'eth_chainId' });
    if (accs.length && parseInt(cur, 16) === CHAIN_ID) await afterConnect(accs);
  } catch (e) {}
}
function hookWallet() {
  if (!window.ethereum || !window.ethereum.on) return;
  window.ethereum.on('accountsChanged', (a) => { if (!a.length) { S.account = null; S.signer = null; S.d = {}; render(); } else afterConnect(a); });
  window.ethereum.on('chainChanged', () => { location.reload(); });
}

// ------------------------------------------------------------------ 交易辅助
async function runTx(fn, label) {
  let id = toast(t('tx_confirm'), 'info', 0);
  try {
    await ensureChain();
    await syncTime();
    const r = await fn();
    clearToast(id); id = toast(t('tx_pending'), 'info', 0);
    const rc = await r.wait();
    S.lastRc = rc;
    clearToast(id); toast(t('tx_ok'), 'ok');
    if (label) histAdd(label, r.hash);
    (S.histPend = S.histPend || []).push(rc.blockNumber);
    return true;
  } catch (e) {
    clearToast(id);
    const m = errMsg(e); if (m !== 'rejected') toast(/INSUFFICIENT_OUTPUT_AMOUNT/i.test(m) ? t('err_price_moved') : t('tx_fail', { e: m }) + ' [' + VERSION + ']', 'err', 9000);
    return false;
  }
}
async function ensureAllowance(token, spender, need) {
  const cur = await token.allowance(S.account, spender);
  if (cur >= need) return true;
  const id = toast(t('approving'), 'info', 0);
  try {
    const c = wrapW(new ethers.Contract(await token.getAddress(), ERC20, S.signer));
    const r = await c.approve(spender, MAX); await r.wait(); clearToast(id); return true;
  } catch (e) {
    clearToast(id); const m = errMsg(e); if (m !== 'rejected') toast(t('tx_fail', { e: m }), 'err', 9000);
    return false;
  }
}

// ------------------------------------------------------------------ 数据
const fl3 = (w) => { const x = ethers.formatUnits(w, 18); const [i, f = ''] = x.split('.'); const r = (i + '.' + f.slice(0, 3).padEnd(3, '0')).replace(/0+$/, '').replace(/\.$/, ''); return r === '' ? '0' : r; };
const todayNum = () => Math.floor(Date.now() / 1000 / 86400);
const ORDER_PCT = (CFG.id === 'bullish' || CFG.id === 'faith') ? 39n : PROMO ? 69n : 99n; // 每笔买入里排队每日买币的比例
// ---- 昨日销毁：同步程序把全网每天的销毁量（按马来西亚时间分天）存在 burn.json
let BF = { d: null, t: 0 };
let PF = { d: null, t: 0 };
async function loadPriceFile() {
  if (PF.d && Date.now() - PF.t < 60000) return;
  const cfg = (typeof window !== 'undefined' && window.APP_CONFIG) || {};
  const urls = [cfg.priceUrl || 'https://raw.githubusercontent.com/easonthian/bullishworld-data/main/price.json', 'price.json'];
  for (const u of urls) {
    try {
      const r = await fetch(u + (u.includes('?') ? '&' : '?') + 't=' + Date.now(), { cache: 'no-store' }); if (!r.ok) continue;
      const f = await r.json();
      if (!f || f.v !== 1 || Number(f.chain) !== CHAIN_ID || !Array.isArray(f.pts) || String(f.pair || '').toLowerCase() !== String(A.pair).toLowerCase()) continue;
      try { // 补上文件之后的最新成交（读链上 Sync 日志）
        const head = await rp.getBlockNumber();
        const ls = await tailLogs({ address: A.pair, topics: [ethers.id('Sync(uint112,uint112)')] }, f.last + 1, head - 1);
        if (ls && ls.length) {
          const k0 = String(await R.pair.token0()).toLowerCase() === String(A.token).toLowerCase();
          for (const g of ls) {
            const r0 = BigInt('0x' + g.data.slice(2, 66)), r1 = BigInt('0x' + g.data.slice(66, 130));
            const rt = k0 ? r0 : r1, rw = k0 ? r1 : r0; if (rt <= 0n) continue;
            const ts = await blockTime(g.blockNumber), ratio = (Number(rw) / Number(rt)).toPrecision(10), lp = f.pts[f.pts.length - 1];
            if (lp && Number(lp[0]) === ts) lp[1] = ratio; else f.pts.push([ts, ratio]);
          }
        }
      } catch (e) {}
      PF = { d: f, t: Date.now() }; render(); break;
    } catch (e) {}
  }
}
// ---- 补最新数据：文件里的数据最多晚几分钟，这里再读链上「文件之后」的日志补上（读不到就用文件的，不影响显示）
const DEADA = '0x000000000000000000000000000000000000dEaD';
async function tailLogs(filter, from, to) {
  if (to - from > 9000 || to < from) return to < from ? [] : null; // 文件太旧，免费节点读不到，就不补了
  const out = [];
  for (let a = from; a <= to; a += 3000) {
    const b = Math.min(to, a + 2999); let got = null;
    for (let k = 0; k < 3 && got === null; k++) { try { got = await rp.getLogs({ ...filter, fromBlock: a, toBlock: b }); } catch (e) { await sleep(500 * (k + 1)); } }
    if (got === null) return null;
    out.push(...got);
  }
  return out;
}
const BLK_TS = {};
async function blockTime(n) { if (BLK_TS[n]) return BLK_TS[n]; const b = await rp.getBlock(n); BLK_TS[n] = b.timestamp; return b.timestamp; }
let BTL = { head: 0, extra: 0n, t: 0 };
async function burnTail(f, day) {
  if (Date.now() - BTL.t < 45000 && BTL.last === f.last) return BTL.extra;
  const head = await rp.getBlockNumber();
  const ls = await tailLogs({ address: A.token, topics: [ethers.id('Transfer(address,address,uint256)'), null, ethers.zeroPadValue(DEADA, 32)] }, f.last + 1, head - 1);
  let extra = 0n;
  if (ls) for (const g of ls) { const ts = await blockTime(g.blockNumber); if (Math.floor((ts + 28800) / 86400) === day) extra += BigInt(g.data); }
  BTL = { head, extra, t: Date.now(), last: f.last }; return extra;
}
async function burnYesterday() {
  if (!BF.d || Date.now() - BF.t > 300000) {
    const cfg = (typeof window !== 'undefined' && window.APP_CONFIG) || {};
    const urls = [cfg.burnUrl || 'https://raw.githubusercontent.com/easonthian/bullishworld-data/main/burn.json', 'burn.json'];
    for (const u of urls) {
      try {
        const r = await fetch(u + (u.includes('?') ? '&' : '?') + 't=' + Date.now(), { cache: 'no-store' }); if (!r.ok) continue;
        const f = await r.json();
        if (!f || f.v !== 1 || Number(f.chain) !== CHAIN_ID || !f.days || String(f.token || '').toLowerCase() !== String(A.token).toLowerCase()) continue;
        BF = { d: f, t: Date.now() }; break;
      } catch (e) {}
    }
  }
  if (!BF.d) return null;
  const day = Math.floor((Date.now() / 1000 + 28800) / 86400) - 1;
  let extra = 0n; try { extra = await burnTail(BF.d, day); } catch (e) {}
  return BigInt(BF.d.days[String(day)] || '0') + extra;
}
async function loadPublic() {
  if (!configured) return;
  const d = S.d;
  const [bp, rs, t0, burned, burnY, pot] = await Promise.all([
    safe(R.guard.bnbPrice(), d.bnbPrice || 0n), safe(R.pair.getReserves(), null), safe(R.pair.token0(), null),
    safe(R.token.balanceOf('0x000000000000000000000000000000000000dEaD'), d.burned), safe(burnYesterday(), null),
    (PROMO && R.bonus) ? safe(R.bonus.currentPeriod(), null).then((cp) => (cp !== null ? safe(R.bonus.pot(cp), 0n) : undefined)) : Promise.resolve(undefined),
  ]);
  d.bnbPrice = bp; d.burned = burned; if (burnY !== null) d.burnYest = burnY;
  if (rs && t0) { const k0 = t0.toLowerCase() === A.token.toLowerCase(); d.rToken = k0 ? rs[0] : rs[1]; d.rBnb = k0 ? rs[1] : rs[0]; }
  if (pot !== undefined) d.potNow = pot;
}
async function loadUser() {
  if (!configured || !S.account) return;
  const d = S.d, u = S.account;
  // 领导（和其它读取同时进行）
  const leaderP = R.leader ? (async () => {
    const [li, cl, isL, who] = await Promise.all([safe(R.leader.leaders(u), null), safe(R.leader.claimable(u), 0n), safe(R.leader.isLeader(u), false), safe(R.leader.leaderOf(u), ZERO)]);
    let size = 0n, rate = 0n;
    if (li) { [size, rate] = await Promise.all([safe(R.leader.stageSize(li.stage), 0n), safe(R.leader.stageRateBps(li.stage), 0n)]); }
    return { info: li, claimable: cl, isLeader: isL, owner: who, size, rate };
  })() : Promise.resolve(null);
  // 活跃奖金（只有 Orbit，同时进行）
  const bonusP = PROMO ? (async () => {
    const [month, nextSettle] = await Promise.all([safe(R.bonus.currentPeriod(), 0n), safe(R.bonus.nextToSettle(), 0n)]);
    const mo = Number(month), ns = Number(nextSettle);
    const ks = []; for (let k = ns - 1; k >= Math.max(0, ns - 6); k--) ks.push(k);
    const [ps, refs] = await Promise.all([Promise.all(ks.map((k) => safe(R.bonus.pending(k, u), [0n, 0n]))), safe(R.bonus.refs(mo, u), 0n)]);
    const months = []; ks.forEach((k, i) => { if (ps[i][1] > 0n) months.push({ month: k, shares: Number(ps[i][0]), amount: ps[i][1] }); });
    return { month: mo, nextSettle: ns, months, refs: Number(refs) };
  })() : Promise.resolve(null);
  const [m, usdtBal, bnbBal, nodes, earned, pLP, pHold, pNode, wHold, units, orders, lpTotal, reinv, lockN, lpRec] = await Promise.all([
    safe(R.ledger.members(u), null), safe(R.usdt.balanceOf(u), 0n), safe(rp.getBalance(u), 0n),
    safe(R.dist.nodes(u), 0n), safe(R.dist.nodeEarnedUsdt(u), 0n),
    safe(R.dist.pendingOf(0, u), 0n), safe(R.dist.pendingOf(1, u), 0n), safe(R.dist.pendingOf(2, u), 0n),
    safe(R.dist.weight(1, u), 0n),
    safe(R.lpm.units(u), 0n), safe(R.factory.ordersOf(u), []), safe(R.pair.totalSupply(), 0n),
    safe(R.entry.reinvest(u), 0n), safe(R.lock.count(u), 0n), safe(R.lpm.recU(u), 0n),
  ]);
  d.lpRec = lpRec;
  d.m = m; d.usdtBal = usdtBal; d.bnbBal = bnbBal; d.nodes = nodes; d.nodeEarned = earned;
  d.pLP = pLP; d.pHold = pHold; d.pNode = pNode; d.units = units; d.lpTotal = lpTotal; d.reinv = reinv; d.wHold = wHold;
  const today = todayNum();
  const nLock = Number(lockN);
  const ordersP = Promise.all(orders.map(async (addr, i) => {
    const o = orderR(addr);
    const [days, start, perDay, tracked, closed, settled, round] = await Promise.all([
      safe(o.daysDone(), 0n), safe(o.startDay(), 0n), safe(o.perDay(), 0n), safe(o.tracked(), 0n),
      safe(o.closed(), false), safe(o.settled(), false), safe(o.round(), 0n),
    ]);
    const due = Math.min(365, today - Number(start) + 1);
    return { addr, n: i + 1, days: Number(days), start: Number(start), size: (perDay * 365n * 100n) / ORDER_PCT + 1825n * 0n, tracked, closed, settled, round: Number(round), boughtToday: Number(days) >= due };
  }));
  const locksP = Promise.all(Array.from({ length: nLock }, (_, i) => safe(R.lock.itemOf(u, i), null).then((x) => (x ? { id: i, amount: x[0], unlockAt: Number(x[1]), sold: x[2] } : null))));
  const [ld, ords, locks, bo] = await Promise.all([leaderP, ordersP, locksP, bonusP]);
  if (ld) d.ld = ld;
  d.orders = ords;
  d.locks = locks.filter(Boolean);
  d.bonusMonths = []; d.bonusTotal = 0n; d.refsNow = 0; d.month = 0; d.nextSettle = 0;
  if (bo) {
    d.month = bo.month; d.nextSettle = bo.nextSettle; d.bonusMonths = bo.months;
    d.bonusTotal = bo.months.reduce((a, x) => a + x.amount, 0n);
    d.refsNow = bo.refs;
  }
  d.sponsor = m && m.registered ? m.sponsor : ZERO;
}
// 给用户看的数字：直接按「当前池子 + 当前价格」算，实时的
function live() {
  const d = S.d; if (!d.rToken || !d.rBnb || !d.bnbPrice) return;
  const usd = (b) => (b * d.bnbPrice) / E18;
  d.bnbU = usd;
  d.lpValNom = d.lpTotal > 0n ? usd((2n * d.rBnb * (d.units || 0n)) / d.lpTotal) : 0n;
  d.lpVal = d.lpTotal > 0n && d.units > 0n ? usd(remOutBnb(10000)) : 0n;
  d.tokBnb = (e) => (e * d.rBnb) / d.rToken;
  d.tokU = (e) => usd((e * d.rBnb) / d.rToken);
}
async function refresh() {
  if (S.loading) return;
  S.loading = true;
  try { await Promise.all([loadPublic(), loadUser(), syncTime()]); live(); S.ready = true; }
  finally { S.loading = false; }
  render();
  if (!S.phTried) { S.phTried = true; loadPriceHist(); }
  maybeBonusModal();
  if (S.account && S.ready && !S.histLoading) {
    const c = histCacheGet();
    if (!c) { if (!S.histTried) { S.histTried = true; loadHistory(); } }
    else { try { if (await histFileApply(c, S.account)) { try { localStorage.setItem(PFX + 'hist4_' + CHAIN_ID + '_' + A.ledger + '_' + S.account, JSON.stringify(c)); } catch (e) {} S.hist = null; } } catch (e) {} if (!S.hist) await histShow(c); histApplyNew(); }
  }
}

// ---- 团队（读 Registered 事件，本地缓存；只有 Orbit）
async function loadTeam(force) {
  if (!configured || !S.account || !PROMO) return;
  const key = PFX + 'team_' + CHAIN_ID + '_' + A.ledger;
  let cache = { last: NET.startBlock - 1, regs: [] };
  try { const c = JSON.parse(localStorage.getItem(key) || 'null'); if (c && c.regs && !force) cache = c; } catch (e) {}
  const head = await rp.getBlockNumber();
  const STEP = 4000;
  const jobs = [];
  for (let f = cache.last + 1; f <= head; f += STEP) jobs.push([f, Math.min(head, f + STEP - 1)]);
  const out = [];
  for (let i = 0; i < jobs.length; i += 6) {
    const part = await Promise.all(jobs.slice(i, i + 6).map((j) => safe(R.ledger.queryFilter(R.ledger.filters.Registered(), j[0], j[1]), null)));
    if (part.some((x) => x === null)) { return S.team ? null : (S.team = { err: true }); }
    part.forEach((p) => p.forEach((l) => out.push([l.args.user, l.args.sponsor])));
  }
  cache.regs = cache.regs.concat(out); cache.last = head;
  try { localStorage.setItem(key, JSON.stringify(cache)); } catch (e) {}
  const kids = {};
  cache.regs.forEach(([u, s]) => { (kids[s] = kids[s] || []).push(u); });
  const me = S.account;
  const direct = kids[me] || [];
  let total = 0; const seen = new Set([me]); const q = [me];
  while (q.length) { const x = q.shift(); (kids[x] || []).forEach((c) => { if (!seen.has(c)) { seen.add(c); total++; q.push(c); } }); }
  const members = await Promise.all(direct.map((u) => safe(R.ledger.members(u), null)));
  S.team = { direct: direct.map((u, i) => ({ u, bought: !!(members[i] && members[i].hasBought) })), total };
  render();
}

// ------------------------------------------------------------------ 渲染
const ICON = {
  home: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/>', buy: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 9.5c0-1 1.3-1.7 3-1.7s3 .7 3 1.8-1.3 1.5-3 1.9-3 .8-3 1.9 1.3 1.8 3 1.8 3-.7 3-1.7"/>',
  lp: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z"/>', team: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.500 2.700-6 6-6s6 2.500 6 6M16 5.500a3 3 0 0 1 0 5.500M18 14.500c2 .8 3 2.700 3 5.500"/>',
  leader: '<path d="M3 8l4 4 5-7 5 7 4-4v11H3z"/>',
  rules: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"/>' };
const ICON_O = {
  home: '<path d="M3 11 12 3l9 8v10h-6v-6H9v6H3z"/>', buy: '<circle cx="12" cy="12" r="9"/><path d="M12 17V7M7.5 11.5 12 7l4.5 4.5"/>',
  lp: '<path d="M12 3C8 9 5 12 5 15.5a7 7 0 0 0 14 0C19 12 16 9 12 3z"/>', team: '<circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.5"/><path d="M2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 14c3 0 5.5 1.5 5.5 5"/>',
  leader: '<path d="M3 8l4 4 5-7 5 7 4-4v11H3z"/>',
  rules: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>' };
const ICON_S = {
  home: '<path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 4a6 6 0 1 1-6 6 6 6 0 0 1 6-6zm0 3a3 3 0 1 0 3 3 3 3 0 0 0-3-3z"/>', buy: '<path d="M12 2l2.6 6.4L21 9l-5 4.5L17.5 21 12 17.3 6.5 21 8 13.5 3 9l6.4-.6z"/>',
  lp: '<path d="M2 14c3-4 5-4 8 0s5 4 8 0l4-3v9H2z"/><path d="M2 8c3-4 5-4 8 0s5 4 8 0l4-3v2l-4 3c-3 4-5 4-8 0s-5-4-8 0z"/>', team: '<path d="M12 2l8 4.5v9L12 20l-8-4.5v-9z" opacity=".55"/><circle cx="12" cy="11" r="3.2"/><circle cx="12" cy="2.8" r="1.8"/><circle cx="19.5" cy="15" r="1.8"/><circle cx="4.5" cy="15" r="1.8"/>',
  leader: '<path d="M3 8l4 4 5-7 5 7 4-4v11H3z"/>',
  rules: '<path d="M4 4h7a3 3 0 0 1 3 3v14a3 3 0 0 0-3-3H4zM20 4h-3a3 3 0 0 0-3 3v14a3 3 0 0 1 3-3h3z"/>' };
function nav() {
  const items = [['home', 'nav_home'], ['buy', 'nav_buy'], ['lp', 'nav_lp']];
  if (PROMO) items.push(['team', 'nav_team']);
  if (A.leader) items.push(['leader', 'nav_leader']);
  items.push(['rules', 'nav_rules']);
  const on = (k) => S.page === k || (k === 'buy' && S.page === 'node');
  if (LAY === 's') return `<nav class="nav-s">${items.map(([k, l]) => `<a data-act="go" data-p="${k}" class="${on(k) ? 'on' : ''}"><svg viewBox="0 0 24 24" fill="currentColor">${ICON_S[k]}</svg><span>${t(l)}</span></a>`).join('')}</nav>`;
  if (LAY === 'b') return `<nav class="nav-b">${items.map(([k, l]) => `<a data-act="go" data-p="${k}" class="${on(k) ? 'on' : ''} ${k === 'buy' ? 'ctr' : ''}"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICON_O[k]}</svg></i><span>${t(l)}</span></a>`).join('')}</nav>`;
  return `<nav class="nav-o">${items.map(([k, l]) => `<a data-act="go" data-p="${k}" class="${on(k) ? 'on' : ''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICON_O[k]}</svg>${t(l)}</a>`).join('')}</nav>`;
}
function header() {
  const net = S.account ? `<span class="pill">${short(S.account)}</span>` : '';
  return `<header><img src="logo.png" alt="${BRAND}" class="logo"><span class="word3d" style="font-size:26px;margin-left:8px;margin-right:auto">${BRAND.toUpperCase()}</span><div class="hr">${net}
    <button class="globe" data-act="langmenu" aria-label="language"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F5B942" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg></button></div></header>
    <div id="langmenu" class="langmenu" ${S.langOpen ? '' : 'hidden'}>${LANGS.map(([c, n]) => `<div data-act="lang" data-l="${c}" class="${c === S.lang ? 'sel' : ''}">${n}</div>`).join('')}</div>`;
}
function connectCard() {
  if (!configured) return `<div class="card"><div class="warn">${t('not_ready')}</div></div>`;
  return `<div class="card center"><button class="btn gold big" data-act="connect" ${S.connecting ? 'disabled' : ''}>${S.connecting ? t('connecting') : t('connect')}</button></div>`;
}
function bar(pct, col) { return `<div class="bar"><div style="width:${Math.max(0, Math.min(100, pct))}%;background:${col || '#F5B942'}"></div></div>`; }

const lc = (x) => String(x || '').toLowerCase();

// ---- 历史记录
function histCat(r) {
  const [k, n] = r.k.split(':');
  if (k === 'ledger') return n === 'Invested' ? 'buy' : 'reg';
  if (k === 'entryRef') return n === 'Bought' ? 'ref' : n === 'Reinvested' ? 'reinv' : 'reinvadd';
  if (k === 'lpm') return 'lp';
  if (k === 'nodes') return 'node';
  if (k === 'dist') return r.a[0] === '0' ? 'lpclaim' : r.a[0] === '2' ? 'nodeclaim' : 'holdclaim';
  if (k === 'bonus') return 'bonus';
  if (k === 'lock') return 'lock';
  if (k === 'order') return n === 'Bought' ? 'daily' : 'sell';
  return '';
}
function histBlock(titleKey, cats) {
  const h = S.hist;
  const rows = h ? h.rows.filter((r) => cats.includes(histCat(r))).map((r) => ({ r, tx: histText(r) })).filter((x) => x.tx) : [];
  const open = S.hOpen[titleKey], lim = open ? 200 : 5;
  const row = ({ r, tx }) => `<div class="hrow"><span style="flex:1">${esc(tx)}<div class="xs muted">${h.ts[r.b] ? new Date(h.ts[r.b] * 1000).toLocaleString(LOCALES[S.lang] || 'en-US') : '#' + r.b}</div></span><a target="_blank" rel="noopener" href="${NET.explorer}/tx/${esc(r.tx)}">${t('view')}</a></div>`;
  return `<div class="card"><div class="row"><div class="h3">${t(titleKey)}</div><span class="tab sm-t" data-act="histrefresh">${t('h_refresh')}</span></div>
    ${S.histLoading && !rows.length ? `<div class="muted center sm">${t('loading')}</div>` : rows.length ? rows.slice(0, lim).map(row).join('') : `<div class="muted center sm">${t('no_history')}</div>`}
    ${rows.length > 5 ? `<div class="center" style="text-align:center"><span class="tab sm-t" data-act="histmore" data-v="${titleKey}">${open ? t('h_less') : t('h_more', { n: rows.length })}</span></div>` : ''}${histOlderBtn()}</div>`;
}

function liveOrders() { return (S.d.orders || []).filter((o) => !o.settled); }
function lockedTotal(d) { return (d.locks || []).filter((x) => !x.sold).reduce((a, x) => a + x.amount, 0n); }
function quotaCard(m) {
  const cap = m.invested * 2n;
  const pct = cap > 0n ? Number((m.income * 10000n) / cap) / 100 : 0;
  return `<div class="card"><div class="row muted sm"><span>${t('quota_title')}</span><span>${t('round', { n: m.round })}</span></div>
    <div class="big-n">${num(m.income)} <small>/ ${num(cap)} U</small></div>${bar(pct)}
    <div class="row sm"><span class="muted">${t('invested', { x: num(m.invested) })}</span><span class="teal">${t('remain', { x: num(cap > m.income ? cap - m.income : 0n) })}</span></div></div>`;
}
function nodeCard(d) {
  if (!(d.nodes > 0n)) return '';
  const ncap = d.nodes * 300n * E18;
  return `<div class="card"><div class="row muted sm"><span>${t('node_quota', { n: d.nodes })}</span><span>${t('dividend')}</span></div>
    <div class="big-n m">${num(d.nodeEarned)} <small>/ ${num(ncap)} U</small></div>${bar(ncap > 0n ? Number((d.nodeEarned * 10000n) / ncap) / 100 : 0, '#5EEAD4')}</div>`;
}
function ordersBlock(d) {
  let h = '';
  const manual = S.mode === 'manual';
  const lv = liveOrders().slice().reverse();
  const totInv = lv.reduce((x, o) => x + o.size, 0n), totTok = lv.reduce((x, o) => x + o.tracked, 0n);
  h += `<div class="row" style="margin-top:4px"><div class="h2">${t('my_orders')}</div><span class="row g8" style="gap:8px"><span class="chip">${manual ? t('daily_manual') : t('daily_auto')}</span></span></div>`;
  if (!lv.length) h += `<div class="card muted center">${t('no_orders')}</div>`;
  else {
    h += `<div class="card hero"><div class="row muted sm"><span>${t('total_invest')}</span><span>${t('total_ever')}</span></div>
      <div class="row"><span class="big-n m">${num(totInv, 0)} <small>U</small></span><span class="big-n m w">${num(totTok, 0)}</span></div>
      <div class="row xs"><span></span><span class="teal">${d.tokU ? t('ever_worth', { x: num(d.tokU(totTok)) }) : ''}</span></div>
      <button class="btn gold big" data-act="sellopen" ${totTok > 0n ? '' : 'disabled'}>${t('sell_all')}</button></div>`;
    if (S.sellOpen) h += sellPanel(totTok);
    if (manual) { const todo = lv.filter((o) => !o.closed && !o.boughtToday); h += `<button class="btn dark big" data-act="buytoday" ${todo.length ? '' : 'disabled'}>${t('btn_buy_today')}</button>`; }
    lv.forEach((o) => { h += orderCard(o); });
  }
  return h;
}
function divCard(d) {
  const bm = d.bonusMonths || [], anyDiv = d.pLP > 0n || d.pHold > 0n || d.pNode > 0n || bm.length > 0;
  return `<div class="card"><div class="h3">${t('my_div')}</div>
    ${divRow(t('lp_div'), d.pLP, 'BNB', d.units > 0n && d.lpValNom < 200n * E18)}${divRow(t('hold_div'), d.pHold, 'BNB', false)}${divRow(t('node_div'), d.pNode, 'BNB', false)}
    ${PROMO ? `<div class="row"><span class="muted">${t('bonus_last')}</span><span class="teal">${num(d.bonusTotal || 0n)} U</span></div>` : ''}
    <button class="btn ${anyDiv ? 'gold' : 'dark'}" data-act="claimall" ${anyDiv ? '' : 'disabled'} style="margin-top:6px">${t('claim_all')}</button></div>`;
}
function histAll() { return histBlock('hs_daily', ['daily']) + histBlock('hs_sell', ['sell']) + histBlock('hs_claim', ['lpclaim', 'holdclaim', 'nodeclaim', 'bonus']) + histBlock('hs_reinv', ['reinv', 'reinvadd']); }
function potCard() {
  if (!PROMO || !BULL) return '';
  const p = S.d.potNow;
  return `<div class="card"><div class="row"><span class="muted">${t('home_pot')}</span><span class="big-n m">${p === undefined ? '…' : num(p)} <small>U</small></span></div>
    <div class="xs muted" style="line-height:1.7">${t('home_pot_sub')}</div></div>`;
}
function pageHome() {
  if (!S.account) return landing();
  const d = S.d; if (!S.ready || !d.m) return `<div class="card center muted">${t('loading')}</div>`;
  const m = d.m; let h = '';
  if (!m.registered) h += `<div class="card"><div class="muted sm">${t('register_hint')}</div><button class="btn dark" data-act="register" style="margin-top:10px">${t('register_btn')}</button></div>`;
  if (LAY !== 's') {
    h += priceCardO() + potCard() + tilesO(d, m) + assetsCard(d) + quotaCard(m) + reinvestCard(d) + nodeCard(d) + ordersBlock(d) + lockCard(d) + divCard(d) + histAll();
  } else {
    h += heroS(d) + stripS() + potCard() + segS();
    const tb = S.sTab || 'assets';
    if (tb === 'assets') h += assetsCard(d, true) + lockCard(d) + divCard(d);
    else if (tb === 'quota') h += quotaCard(m) + nodeCard(d);
    else if (tb === 'reinv') h += reinvestCard(d);
    else h += ordersBlock(d) + histAll();
  }
  return h;
}
function assetsTotal(d) {
  const uv = (v) => (d.bnbU ? d.bnbU(v) : 0n);
  const lv = liveOrders();
  const tokTot = lv.reduce((x, o) => x + o.tracked, 0n);
  const tokU = d.tokU ? d.tokU(tokTot) : 0n, lockU = d.tokU ? d.tokU(lockedTotal(d)) : 0n, lpU = d.lpVal || 0n;
  const divB = (d.pLP || 0n) + (d.pHold || 0n) + (d.pNode || 0n), divU = uv(divB);
  return { total: (d.usdtBal || 0n) + uv(d.bnbBal || 0n) + tokU + lockU + lpU + divU + (d.reinv || 0n), uv, tokTot, tokU, lockU, lpU, divB, divU };
}
function assetsCard(d, noHead) {
  const { total, uv, tokTot, tokU, lockU, lpU, divB, divU } = assetsTotal(d);
  const row = (k, a, u) => `<div class="row"><span class="muted">${t(k)}</span><span>${a}<div class="xs teal" style="text-align:right">≈ ${num(u)} U</div></span></div>`;
  return `<div class="card hero">${noHead ? '' : `<div class="row muted sm"><span>${t('asset_title')}</span></div>
    <div class="big-n">${num(total)} <small>U</small></div>`}
    ${row('asset_usdt', num(d.usdtBal || 0n) + ' USDT', d.usdtBal || 0n)}
    ${row('asset_bnb', num(d.bnbBal || 0n, 4) + ' BNB', uv(d.bnbBal || 0n))}
    ${row('asset_ever', num(tokTot, 0) + ' ' + BRAND, tokU)}
    ${row('asset_lock', num(lockedTotal(d), 0) + ' ' + BRAND, lockU)}
    ${row('asset_lp', '', lpU)}
    ${row('asset_reinv', num(d.reinv || 0n) + ' U', d.reinv || 0n)}
    ${row('asset_div', num(divB, 4) + ' BNB', divU)}</div>`;
}
function divRow(label, amt, unit, warn) {
  return `<div class="row"><span class="muted">${label}</span><span>${num(amt, unit === 'BNB' ? 4 : 0)} ${unit}${warn ? `<div class="xs muted">${t('need200')}</div>` : ''}</span></div>`;
}
function reState() {
  const d = S.d || {}, bal = d.reinv || 0n;
  let amt = 0n; try { amt = ethers.parseUnits(String(S.reAmt || '0'), 18); } catch (e) {}
  const fromBal = amt < bal ? amt : bal, fromW = amt - fromBal;
  const lowWallet = fromW > (d.usdtBal || 0n);
  const ok = amt >= 50n * E18 && !lowWallet;
  const msg = amt === 0n ? '' : (lowWallet ? `<span class="warn">${t('no_balance')}</span>` : amt < 50n * E18 ? `<span class="warn">${t('reinv_min_err')}</span>` : t('reinv_split', { a: num(fromBal), b: num(fromW) }) + ' · ' + t('reinv_gain', { x: num(amt * 2n) }));
  return { ok, msg };
}
function reinvestCardB(d) {
  const bal = d.reinv || 0n, st = reState();
  return `<div class="card gold-b"><div class="row"><div class="h3">${t('reinv_title')}</div><span class="big-n m">${num(bal)} <small>U</small></span></div>
    <div class="xs muted" style="line-height:1.6">${t('reinv_note_b')}</div>
    <div class="inp"><input id="reamt" inputmode="decimal" placeholder="50" value="${esc(S.reAmt)}"><span class="muted">U</span><span class="tab sm-t" data-act="remax">MAX</span></div>
    <div class="xs teal" id="resplit" style="min-height:20px">${st.msg}</div>
    <button class="btn gold big" id="rebtn" data-act="reinvgo" ${st.ok ? '' : 'disabled'}>${t('reinv_btn')}</button></div>`;
}
function updRe() { const st = reState(), b = $('#rebtn'), m = $('#resplit'); if (b) b.disabled = !st.ok; if (m) m.innerHTML = st.msg; }
function reinvestCard(d) {
  if (BULL) return reinvestCardB(d);
  const bal = d.reinv || 0n, ok = bal >= 50n * E18;
  const def = ok ? fl3(bal) : '';
  if (S.reAmt === '' && ok) S.reAmt = def;
  return `<div class="card ${ok ? 'gold-b' : ''}"><div class="row"><div class="h3">${t('reinv_title')}</div><span class="big-n m">${num(bal)} <small>U</small></span></div>
    <div class="xs muted" style="line-height:1.6">${t('reinv_note')}</div>
    ${ok ? `<div class="inp"><input id="reamt" inputmode="decimal" value="${esc(S.reAmt)}"><span class="muted">U</span><span class="tab sm-t" data-act="remax">MAX</span></div>
    <div class="xs teal">${t('reinv_gain', { x: num(BigInt(Math.floor((parseFloat(S.reAmt) || 0) * 1000)) * 2n * E18 / 1000n) })}</div>
    <button class="btn gold big" data-act="reinvgo">${t('reinv_btn')}</button>` : `<div class="xs warn">${t('reinv_short', { x: num(50n * E18 - bal) })}</div>
    <button class="btn dark big" disabled>${t('reinv_btn')}</button>`}</div>`;
}
function lockCard(d) {
  const items = (d.locks || []);
  if (!items.length) return '';
  const now = Math.floor(Date.now() / 1000) + TOFF;
  return `<div class="card"><div class="h3">${t('lock_title')}</div><div class="xs muted">${t('lock_note')}</div>
    ${items.map((x) => {
      const ready = now >= x.unlockAt;
      const dt = new Date(x.unlockAt * 1000).toLocaleDateString(LOCALES[S.lang] || 'en-US');
      return `<div class="row"><span>${num(x.amount, 0)} ${BRAND}${d.tokU ? `<div class="xs teal">≈ ${num(d.tokU(x.amount))} U</div>` : ''}</span>${x.sold ? `<span class="muted sm">${t('lock_sold')}</span>` : ready ? `<button class="btn gold sm-b" data-act="locksell" data-id="${x.id}">${t('lock_sell')}</button>` : `<span class="muted sm">${t('lock_until', { d: dt })}</span>`}</div>`;
    }).join('')}</div>`;
}
function orderCard(o) {
  return `<div class="card"><div class="row"><b>${t('order_n', { n: o.n, x: num(o.size, 0) })}</b><span class="teal">${t('days_bought', { d: o.days })}</span></div>
    ${bar((o.days / 365) * 100)}
    <div class="row sm muted"><span>${t('holding', { x: num(o.tracked, 0) })}${S.d.tokU ? ' ≈ ' + num(S.d.tokU(o.tracked)) + ' U' : ''}</span><span>${o.closed ? t('order_done') : o.boughtToday ? t('today_done') : t('today_pending')}</span></div></div>`;
}
function sellPanel(total) {
  return `<div class="card gold-b" id="sellpanel"><div class="h3">${t('sell_all')}</div>
    <div class="row g8"><span class="tab ${S.sellUsdt ? 'on' : ''}" data-act="sellto" data-v="1">${t('to_usdt')}</span><span class="tab ${S.sellUsdt ? '' : 'on'}" data-act="sellto" data-v="0">${t('to_bnb')}</span></div>
    <div class="row g8">${[25, 50, 75, 100].map((p) => `<span class="tab sm-t ${S.sellPct === p ? 'on' : ''}" data-act="sellpct" data-v="${p}">${p}%</span>`).join('')}</div>
    <div class="row"><span class="muted">${t('sell_amount')}</span><span id="sellamt">${num((total * BigInt(S.sellPct)) / 100n, 0)} ${BRAND}</span></div>
    <div class="row"><span class="muted">${t('est_out')}</span><span class="teal" id="sellest">…</span></div>
    <div class="xs muted">${t('sell_note')}</div><div class="xs muted">${t('sell_all_note')}</div>
    <button class="btn gold big" data-act="sellgo">${t('confirm_sell')}</button></div>`;
}

// ------------------------------------------------------------------ 版面和币价图
// Orbit = 'o'（图表型首页）；Spira = 's'（资产型首页）
const BULL = CFG.id === 'bullish' || CFG.id === 'faith';
const LAY = BULL ? 'b' : PROMO ? 'o' : 's';
document.documentElement.classList.add('lay-' + LAY);

const SYNC_T = ethers.id('Sync(uint112,uint112)');
const PHK = () => PFX + 'ph2_' + CHAIN_ID + '_' + A.pair;
function fmtPrice(u) {
  if (!u || !isFinite(u)) return '0';
  const dp = u >= 1 ? 4 : Math.min(18, Math.ceil(-Math.log10(u)) + 3);
  return u.toFixed(dp).replace(/0+$/, '').replace(/\.$/, '');
}
function curPriceU() {
  const d = S.d; if (!d.rToken || !d.rBnb || !d.bnbPrice) return 0;
  return (Number(d.rBnb) / Number(d.rToken)) * Number(ethers.formatUnits(d.bnbPrice, 18));
}
const chgText = (v) => (v > 0.04 ? '▲ +' + v.toFixed(1) + '%' : v < -0.04 ? '▼ ' + v.toFixed(1) + '%' : '0%');
const chgCls = (v) => (v > 0.04 ? 'up' : v < -0.04 ? 'down' : '');

// 价格历史：读池子的 Sync 事件（每次买卖都会有一条），本地缓存，每次只补新的
// 第二个数据来源：GeckoTerminal（别人的网站，免费，记录了池子的历史价格）。读不到就算了，下面还有自己读链的办法
async function loadGt() {
  if (S.gtAt && Date.now() - S.gtAt < 120000) return;
  S.gtAt = Date.now();
  try {
    const base = 'https://api.geckoterminal.com/api/v2/networks/bsc/pools/' + A.pair + '/ohlcv/';
    const q = '&token=' + A.token + '&currency=token'; // 用「换成多少 BNB」计价，和链上池子比例一致，不受 BNB 美元价波动影响
    const get = async (u) => {
      const c = new AbortController(); const tm = setTimeout(() => c.abort(), 8000);
      try { const r = await fetch(u, { signal: c.signal, headers: { accept: 'application/json' } }); if (!r.ok) return []; const j = await r.json(); return (j.data && j.data.attributes && j.data.attributes.ohlcv_list) || []; }
      finally { clearTimeout(tm); }
    };
    const [m, h] = await Promise.all([get(base + 'minute?aggregate=15&limit=200' + q), get(base + 'hour?aggregate=1&limit=200' + q)]);
    const conv = (l) => l.map((x) => [Number(x[0]), Number(x[4])]).filter((p) => p[0] > 0 && p[1] > 0).sort((a, b) => a[0] - b[0]);
    S.gt = { m: conv(m), h: conv(h) };
    render();
  } catch (e) {}
}
async function loadPriceHist() {
  if (!configured || S.phLoading) return;
  loadPriceFile();
  S.phLoading = true;
  try {
    let c = { last: NET.startBlock - 1, pts: [] };
    try { const x = JSON.parse(localStorage.getItem(PHK()) || 'null'); if (x && Array.isArray(x.pts)) c = x; } catch (e) {}
    S.ph = c;
    const t0 = await safe(R.pair.token0(), null); if (!t0) return;
    const k0 = t0.toLowerCase() === A.token.toLowerCase();
    const head = await rp.getBlockNumber();
    S.phHead = head;
    const jobs = [];
    for (let f = c.last + 1; f <= head; f += 20000) jobs.push([f, Math.min(head, f + 19999)]);
    const getL = async (a, b, depth) => {
      try { return await rp.getLogs({ address: A.pair, topics: [SYNC_T], fromBlock: a, toBlock: b }); }
      catch (e) {
        // 免费节点不给读太旧的记录：这种情况跳过那一段，能读到多少画多少
        const old = /archive|403|too old|pruned|missing trie|historical|personal token|not available/i.test(String((e && (e.message || e.shortMessage)) || '') + JSON.stringify((e && (e.info || e.error)) || ''));
        if (old && (head - b > 12000 || b - a < 1500 || depth > 4)) return [];
        if (b - a < 1500 || depth > 4) throw e;
        const m = Math.floor((a + b) / 2);
        return (await getL(a, m, depth + 1)).concat(await getL(m + 1, b, depth + 1));
      }
    };
    const out = [];
    for (let i = 0; i < jobs.length; i += 4) {
      const part = await Promise.all(jobs.slice(i, i + 4).map((j) => getL(j[0], j[1], 0)));
      part.forEach((ls) => ls.forEach((l) => {
        const r0 = BigInt('0x' + l.data.slice(2, 66)), r1 = BigInt('0x' + l.data.slice(66, 130));
        const rt = k0 ? r0 : r1, rw = k0 ? r1 : r0;
        if (rt > 0n) out.push([l.blockNumber, Number(rw) / Number(rt)]);
      }));
    }
    c.pts = c.pts.concat(out); c.last = head;
    if (c.pts.length > 2000) { const k = Math.ceil(c.pts.length / 2000); c.pts = c.pts.filter((_, i) => i % k === 0 || i === c.pts.length - 1); }
    try { localStorage.setItem(PHK(), JSON.stringify(c)); } catch (e) {}
    S.ph = c; S.phOk = true; render();
    if (!S.bps) { // 出块速度（用来把「1天/7天/30天」换成区块数）；取不到就用默认值，不影响画图
      try {
        const back = Math.max(1, head - 20000);
        const lim = (p) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), 6000))]);
        const [b1, b0] = await lim(Promise.all([rp.getBlock(head), rp.getBlock(back)]));
        if (b1 && b0 && b1.timestamp > b0.timestamp) { S.bps = (head - back) / (b1.timestamp - b0.timestamp); render(); }
      } catch (e) {}
    }
  } catch (e) { S.phErr = true; } finally { S.phLoading = false; }
}
function priceSeries(range) {
  // 规则：起点 = 这个时间段开始那一刻的价格（那之前最后一次成交价，没成交就沿用）；终点 = 现在的链上价格；
  // 中间是时间段内的真实成交价，按真实时间摆放，两次成交之间价格不变（画平线）。涨跌 = 终点相对起点。
  const bnbP = Number(ethers.formatUnits(S.d.bnbPrice || 0n, 18)), cur = curPriceU();
  const nowT = Math.floor(Date.now() / 1000);
  const secs = { '1h': 3600, '1d': 86400, '7d': 604800, '30d': 2592000, all: Infinity }[range] || Infinity;
  let all = null;
  if (PF.d && PF.d.pts.length) all = PF.d.pts.map((p) => [Number(p[0]), Number(p[1]) * bnbP]).filter((p) => p[0] <= nowT && p[1] > 0); // 价格文件：链上每次成交后的价格（BNB 计价 × 现在的 BNB 美元价）
  if (!all || !all.length) { // 备用：自己读链上的价格记录（区块号换成时间）
    if (!S.ph) { try { const x = JSON.parse(localStorage.getItem(PHK()) || 'null'); if (x && Array.isArray(x.pts)) S.ph = x; } catch (e) {} }
    const c = S.ph || { pts: [], last: 0 };
    const head = S.phHead || c.last || 1, bps = S.bps || 1.5;
    all = c.pts.map((p) => [nowT - (head - p[0]) / bps, p[1] * bnbP]).filter((p) => p[1] > 0);
  }
  all.sort((x, y) => x[0] - y[0]);
  if (!cur || !all.length) return { pts: [], cur, chg: null, empty: true }; // 拿不到可靠的历史价格：不画线、不显示涨跌，不编造
  const from = secs === Infinity ? all[0][0] : nowT - secs;
  let before = null; all.forEach((p) => { if (p[0] <= from) before = p; });
  const inside = all.filter((p) => p[0] > from && p[0] < nowT);
  // 时间段比已有记录还长（例如刚上线）：从最早一笔开始算，不编造更早的价格
  const startT = before ? from : (inside.length ? inside[0][0] : from), startP = before ? before[1] : (inside.length ? inside[0][1] : cur);
  const pts = [[startT, startP]].concat(before ? inside : inside.slice(1), [[nowT, cur]]);
  return { pts, cur, chg: startP > 0 ? ((cur - startP) / startP) * 100 : 0, empty: false, from: startT };
}
function chartSvg(w, h, pts, id) {
  if (!pts.length) return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}"></svg>`;
  if (pts.length > 140) { const k = Math.ceil(pts.length / 140); pts = pts.filter((_, i) => i % k === 0 || i === pts.length - 1); }
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs);
  let y0 = Math.min(...ys), y1 = Math.max(...ys);
  if (y1 - y0 <= y1 * 1e-9) { y0 = y1 * 0.9; y1 = y1 * 1.1; }
  const pad = (y1 - y0) * 0.12; y0 -= pad; y1 += pad;
  const X = (b) => (x1 === x0 ? 0 : ((b - x0) / (x1 - x0)) * w), Y = (v) => h - ((v - y0) / (y1 - y0)) * (h - 6) - 3;
  const line = pts.map((p) => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" preserveAspectRatio="none"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--a)" stop-opacity=".45"/><stop offset="1" style="stop-color:var(--a)" stop-opacity="0"/></linearGradient></defs>
    <g style="stroke:rgba(255,255,255,.12)" stroke-width="1"><line x1="0" y1="${h * 0.25}" x2="${w}" y2="${h * 0.25}" vector-effect="non-scaling-stroke"/><line x1="0" y1="${h * 0.5}" x2="${w}" y2="${h * 0.5}" vector-effect="non-scaling-stroke"/><line x1="0" y1="${h * 0.75}" x2="${w}" y2="${h * 0.75}" vector-effect="non-scaling-stroke"/></g>
    <polygon points="0,${h} ${line} ${w},${h}" fill="url(#${id})"/><polyline points="${line}" fill="none" style="stroke:var(--a)" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;
}

// ---- Orbit 首页：大图表 + 四个方块
function priceCardO() {
  const r = S.pRange || '7d', s = priceSeries(r), p = fmtPrice(s.cur);
  const ranges = [['1d', 'p_1d'], ['7d', 'p_7d'], ['30d', 'p_30d'], ['all', 'p_all']];
  return `<div class="card pc"><div class="muted sm">${BRAND} ${t('price_title')}</div>
    <div class="row" style="align-items:baseline"><span class="pr ${p.length > 14 ? 'pr-s' : ''}">${p}</span><span class="chg ${chgCls(s.chg)}">${chgText(s.chg)}</span></div>
    ${chartSvg(370, 170, s.pts, 'pcg')}
    ${s.empty ? `<div class="xs muted">${t('no_trades')}</div>` : ''}
    <div class="row g8">${ranges.map(([k, l]) => `<span class="tab sm-t ${r === k ? 'on' : ''}" data-act="prange" data-v="${k}">${t(l)}</span>`).join('')}</div></div>`;
}
function tilesO(d, m) {
  const cap = m.invested * 2n;
  const pool = d.bnbU && d.rBnb ? d.bnbU(2n * d.rBnb) : 0n;
  return `<div class="tiles"><div class="tile"><span>${t('tile_asset')}</span><b>${num(assetsTotal(d).total)} U</b></div>
    <div class="tile"><span>${t('pool_val')}</span><b>${num(pool)} U</b></div>
    <div class="tile"><span>${t('asset_usdt')}</span><b>${num(d.usdtBal || 0n)}</b></div>
    <div class="tile"><span>${t('quota_short')}</span><b>${num(m.income)} / ${num(cap)}</b></div></div>`;
}
// ---- Spira 首页：居中大字 + 币价条 + 分页签
function heroS(d) {
  return `<div class="hero-s"><div class="muted">${t('asset_title')}</div><div class="hbig">${num(assetsTotal(d).total)} <small>U</small></div></div>`;
}
function stripS() {
  const s = priceSeries('7d'), p = fmtPrice(s.cur);
  return `<div class="strip-s"><div><div class="muted xs">${BRAND} ${t('price_title')}</div><b class="${p.length > 14 ? 'pr-s' : ''}">${p}</b></div><div class="sp">${chartSvg(150, 46, s.pts, 'spg')}</div><b class="chg ${chgCls(s.chg)}">${chgText(s.chg)}</b></div>`;
}
function segS() {
  const tb = S.sTab || 'assets';
  return `<div class="seg-s">${[['assets', 'tab_assets'], ['quota', 'tab_quota'], ['reinv', 'tab_reinv'], ['orders', 'tab_orders']].map(([k, l]) => `<span class="${tb === k ? 'on' : ''}" data-act="stab" data-v="${k}">${t(l)}</span>`).join('')}</div>`;
}

function slipRow() { return ''; }
function buyValueU() { return parseFloat(S.buyAmt) || 0; }
function buyOk() { const v = buyValueU(); return v >= 1 && Math.floor(v) === v; }
function updBuy() {
  const ok = buyOk(), b = $('#buybtn'); if (b) b.disabled = !ok;
  const hnt = $('#buyhint'); if (hnt) hnt.style.visibility = ok ? 'hidden' : 'visible';
  const s3 = $('#step3'); if (s3) s3.classList.toggle('on', ok);
}
function pageBuy() {
  const tabs = `<div class="row g8"><span class="tab ${S.page === 'buy' ? 'on' : ''}" data-act="go" data-p="buy">${t('buy_ever')}</span><span class="tab ${S.page === 'node' ? 'on' : ''}" data-act="go" data-p="node">${t('buy_node')}</span></div>`;
  if (!S.account) return tabs + connectCard();
  const d = S.d; if (!S.ready) return tabs + `<div class="card center muted">${t('loading')}</div>`;
  if (S.page === 'node') return tabs + pageNode();
  const member = d.m && d.m.registered;
  const spon = member ? d.sponsor : getRef() || ZERO;
  const manual = S.mode === 'manual';
  const cur = 'USDT';
  const ok = buyOk();
  const steps = LAY === 's' ? `<div class="stepper"><span class="on"><b>1</b>${t('step1')}</span><u></u><span class="on"><b>2</b>${t('step2')}</span><u></u><span id="step3" class="${ok ? 'on' : ''}"><b>3</b>${t('step3')}</span></div>` : '';
  const pay = '';
  return tabs + steps + `<div class="card amtcard">${pay}
    <label class="muted sm" for="amt">${t('amount_usdt')}</label>
    <div class="inp"><input id="amt" inputmode="decimal" placeholder="0" value="${esc(S.buyAmt)}"><span class="muted">${cur}</span></div>
    <div class="xs muted">${t('balance', { x: num(d.usdtBal) })}</div>
    <div class="xs teal" id="buyval">${buyValText()}</div>
    <div class="sm warn" id="buyhint" style="visibility:${ok ? 'hidden' : 'visible'}">${t('min50_hint')}</div></div>
    <div class="card" id="alloc">${allocHtml()}</div>
    ${PROMO ? `<div class="card"><div class="row"><span class="muted">${t('sponsor')}</span><span>${spon === ZERO ? t('none') : short(spon)}</span></div></div>` : ''}
    <div class="card"><div class="row"><b>${t('mode_title')}</b></div>
      <div class="row g8"><span class="tab ${!manual ? 'on' : ''}" data-act="mode" data-v="auto">${t('auto')}</span><span class="tab ${manual ? 'on' : ''}" data-act="mode" data-v="manual">${t('manual')}</span></div>
      <div class="xs muted">${t('mode_note')}</div></div>
    <div class="xs muted">${t('tax_note')}</div>
    <button class="btn gold big" id="buybtn" data-act="buygo" ${ok ? '' : 'disabled'}>${t('confirm_buy')}</button>` + histBlock('hs_buy', ['buy', 'reg']);
}
function buyValText() { const u = buyValueU(); if (!u) return ''; return t('buy_value', { x: flN(u, 2).toLocaleString(LOCALES[S.lang] || 'en-US', { maximumFractionDigits: 2 }) }); }
function allocHtml() {
  const u = buyValueU(), cur = 'USDT', a = parseFloat(S.buyAmt) || 0;
  const f = (pc) => flN((a * pc) / 100, S.payUsdt ? 3 : 5).toLocaleString(LOCALES[S.lang] || 'en-US', { maximumFractionDigits: S.payUsdt ? 3 : 5 });
  const rows = BULL ? [['a_order', 39], ['a_lock', 1], ['a_direct', 10], ['a_bonus', 20], ['a_leader', 21], ['a_mkt', 9]] : PROMO ? [['a_order', 69], ['a_direct', 10], ['a_bonus', 20], ['a_lock', 1]] : [['a_order', 99], ['a_lock', 1]];
  const title = `<div class="h3">${t('alloc', { x: flN(u, 2).toLocaleString(LOCALES[S.lang] || 'en-US', { maximumFractionDigits: 2 }) })}</div>`;
  const cols = BULL ? ['#F2C14E', '#FFF0C2', '#7DD3A8', '#4DA3FF', '#FF8FA3', '#8B93B8'] : LAY === 'o' ? ['#22E5F0', '#6C7BFF', '#9FF5C8', '#FFB020'] : ['linear-gradient(90deg,#22E5F0,#6C7BFF)', '#F9DE5B'];
  const line = (k, pc, i) => `<div class="row"><span><em class="dot" style="background:${cols[i]}"></em>${t(k, { p: pc })}</span><span>${f(pc)} ${cur}</span></div>`;
  if (LAY !== 's') return title + `<div class="abar">${rows.map(([k, pc], i) => `<i style="width:${pc}%;background:${cols[i]}"></i>`).join('')}</div>` + rows.map(([k, pc], i) => line(k, pc, i)).join('');
  return title + `<div class="row" style="gap:16px"><div class="donut"></div><div class="flex1" style="display:flex;flex-direction:column;gap:8px">${rows.map(([k, pc], i) => line(k, pc, i)).join('')}</div></div>`;
}
function pageNode() {
  const d = S.d; const q = Math.max(1, parseInt(S.nodeQty) || 1);
  const ncap = d.nodes * 300n * E18;
  return `<div class="card"><div class="h3">${t('become_node')}</div><div class="muted sm" style="line-height:1.6">${t('node_desc')}</div>
    <div class="row"><span class="muted">${t('qty')}</span><span class="row g8" style="gap:10px"><button class="btn dark sq" data-act="nodeq" data-v="-1">−</button><b id="nq">${q}</b><button class="btn dark sq" data-act="nodeq" data-v="1">+</button></span><span id="nt">${t('total', { x: q * 100 })}</span></div>
    <div class="xs muted">${t('balance', { x: num(d.usdtBal) })}</div>
    <button class="btn gold big" data-act="nodego">${t('confirm_node')}</button></div>
    <div class="card"><div class="h3">${t('my_node', { n: d.nodes })}</div>
    <div class="row"><span class="muted">${t('claimable')}</span><span>${num(d.pNode, 4)} BNB</span></div>
    <div class="row"><span class="muted">${t('quota')}</span><span>${num(d.nodeEarned)} / ${num(ncap)} U</span></div>
    ${bar(ncap > 0n ? Number((d.nodeEarned * 10000n) / ncap) / 100 : 0, '#5EEAD4')}
    <button class="btn ${d.pNode > 0n ? 'gold' : 'dark'}" data-act="claimnode" ${d.pNode > 0n ? '' : 'disabled'}>${t('claim_node')}</button></div>
    <div class="xs muted">${t('node_note')}</div>` + histBlock('hs_node', ['node', 'nodeclaim']);
}
// ---- LP
function lpAmtU() { const a = parseFloat(S.lpAmt) || 0, p = S.d.bnbPrice ? Number(ethers.formatUnits(S.d.bnbPrice, 18)) : 0; return S.lpUseUsdt ? a : a * p; }
function lpEstText() {
  const d = S.d, a = parseFloat(S.lpAmt) || 0; if (!a || !d.bnbPrice) return '';
  return t('lp_worth', { x: flN(lpAmtU()).toLocaleString(LOCALES[S.lang] || 'en-US', { maximumFractionDigits: 3 }) });
}
function lpTotU() { return S.d && S.d.lpVal ? parseFloat(ethers.formatUnits(S.d.lpVal, 18)) : 0; }
function remOutU(bps) { const d = S.d; return d.bnbU ? parseFloat(ethers.formatUnits(d.bnbU(remOutBnb(bps)), 18)) : 0; }
function remBps() {
  const v = parseFloat(S.lpRemU), tot = lpTotU();
  if (v > 0 && tot > 0) {
    if (v >= tot * 0.9999) return 10000;
    let lo = 1, hi = 10000; // 撤出得到的钱随份数增加，二分找到刚好够 v 的份数
    while (lo < hi) { const m = (lo + hi) >> 1; if (remOutU(m) >= v) hi = m; else lo = m + 1; }
    return lo;
  }
  return S.lpPct * 100;
}
function remWarn() { const v = parseFloat(S.lpRemU), tot = lpTotU(); return v > tot && tot > 0 ? t('rem_max', { x: flN(tot).toLocaleString(LOCALES[S.lang] || 'en-US', { maximumFractionDigits: 3 }) }) : ''; }
// 撤出能拿回多少 BNB：先按比例取回币和 BNB，币再在剩下的池子里卖（收 10% 税）
function remOutBnb(bps) {
  const d = S.d; if (!d.lpTotal || !d.rBnb || !d.rToken || !d.units) return 0n;
  const u = (d.units * BigInt(bps)) / 10000n, w = (d.rBnb * u) / d.lpTotal, e = (d.rToken * u) / d.lpTotal;
  const rW2 = d.rBnb - w, rT2 = d.rToken - e;
  const out = rT2 > 0n && rW2 > 0n ? pcOut((e * (100n - TAXB)) / 100n, rT2, rW2) : 0n;
  return w + out;
}
function remEst() { const d = S.d; return t('lp_back', { x: num(d.bnbU ? d.bnbU(remOutBnb(remBps())) : 0n) }); }
function pageLp() {
  if (!S.account) return `<div class="h2">${t('lp_title')}</div>` + connectCard();
  const d = S.d; if (!S.ready) return `<div class="card center muted">${t('loading')}</div>`;
  const reg = d.m && d.m.registered;
  let h = `<div class="h2">${t('lp_title')}</div>
  <div class="row g8"><span class="tab ${S.lpTab === 'add' ? 'on' : ''}" data-act="lptab" data-v="add">${t('add')}</span><span class="tab ${S.lpTab === 'rem' ? 'on' : ''}" data-act="lptab" data-v="rem">${t('remove')}</span></div>`;
  if (!reg) h += `<div class="card"><div class="muted sm">${t('register_hint')}</div><button class="btn dark" data-act="register" style="margin-top:10px">${t('register_btn')}</button></div>`;
  if (S.lpTab === 'add') {
    h += `<div class="card"><div class="row g8"><span class="tab ${S.lpUseUsdt ? '' : 'on'}" data-act="lptoken" data-v="0">${t('with_bnb')}</span><span class="tab ${S.lpUseUsdt ? 'on' : ''}" data-act="lptoken" data-v="1">${t('with_usdt')}</span></div>
      <label class="muted sm" for="lpamt">${t('lp_amount')}</label>
      <div class="inp"><input id="lpamt" inputmode="decimal" placeholder="0" value="${esc(S.lpAmt)}"><span class="muted">${S.lpUseUsdt ? 'USDT' : 'BNB'}</span></div>
      <div class="xs muted">${S.lpUseUsdt ? t('balance', { x: num(d.usdtBal) }) : t('balance_bnb', { x: num(d.bnbBal, 2) })}</div>
      <div class="xs teal" id="lpest">${lpEstText()}</div>
      <div class="xs muted">${t('lp_add_note')}</div>
      <button class="btn gold big" data-act="lpadd" ${reg ? '' : 'disabled'}>${t('confirm_add')}</button></div>`;
  } else if (d.units > 0n) {
    h += `<div class="card"><label class="muted sm" for="lprem">${t('rem_amt')}</label>
      <div class="inp"><input id="lprem" inputmode="decimal" placeholder="0" value="${esc(S.lpRemU)}"><span class="muted">U</span><span class="tab sm-t" data-act="lpmax">MAX</span></div>
      <div class="xs muted">${t('rem_have', { x: num(d.lpVal) })}</div>
      <div class="row g8">${[25, 50, 75, 100].map((p) => `<span class="tab sm-t ${S.lpPct === p ? 'on' : ''}" data-act="lppct" data-v="${p}">${p}%</span>`).join('')}</div>
      <div class="xs warn" id="remwarn">${remWarn()}</div>
      <div class="xs teal" id="remest">${remEst()}</div>
      <div class="xs muted">${t('min_note')}</div>
      <button class="btn gold big" data-act="lprem">${t('confirm_remove')}</button></div>`;
  } else h += `<div class="card muted center">${t('no_lp')}</div>`;
  h += `<div class="card"><div class="h3">${t('my_lp')}</div>
    <div class="row"><span class="muted">${t('lp_in')}</span><span>${d.lpRec > 0n ? num(d.lpRec) + ' U' : '—'}</span></div>
    <div class="row"><span class="muted">${t('lp_now')}</span><span class="teal">${t('about')} ${num(d.lpVal)} U</span></div>
    <div class="row"><span class="muted">${t('lp_div2')}</span><span>${num(d.pLP, 3)} BNB</span></div>
    <button class="btn ${d.pLP > 0n ? 'gold' : 'dark'}" data-act="claimlp" ${d.pLP > 0n ? '' : 'disabled'}>${t('claim_lp')}</button></div>
    <div class="xs muted" style="line-height:1.7">${t('lp_note')}</div>`;
  h += histBlock('hs_lp', ['lp', 'lpclaim']);
  return h;
}
function pageTeam() {
  if (!S.account) return `<div class="h2">${t('team_title')}</div>` + connectCard();
  const d = S.d; if (!S.ready) return `<div class="card center muted">${t('loading')}</div>`;
  const tm = S.team;
  const have = d.refsNow % 3;
  const link = location.origin + location.pathname + '?ref=' + S.account;
  let h = `<div class="h2">${t('team_title')}</div>
    <div class="card"><div class="h3">${t('my_code')}</div><div class="row g8"><div class="link">${esc(S.account)}</div><button class="btn dark sm-b" data-act="copy" data-v="${esc(S.account)}">${t('copy')}</button></div></div>
    <div class="card"><div class="h3">${t('invite_link')}</div><div class="row g8"><div class="link">${esc(link)}</div><button class="btn dark sm-b" data-act="copy" data-v="${esc(link)}">${t('copy')}</button></div></div>
    <div class="card"><div class="muted sm">${t('my_sponsor')}</div><div class="h3">${d.sponsor && d.sponsor !== ZERO ? esc(short(d.sponsor)) : t('none')}</div></div>
    <div class="row g10"><div class="card flex1"><div class="muted sm">${t('direct_cnt')}</div><div class="big-n m">${tm && tm.direct ? tm.direct.length : '…'} <small>${t('people')}</small></div></div>
    <div class="card flex1"><div class="muted sm">${t('team_cnt')}</div><div class="big-n m">${tm && tm.direct ? tm.total + tm.direct.length : '…'} <small>${t('people')}</small></div></div></div>
    <div class="card"><div class="row"><span class="h3">${t('month_bonus')}</span><span class="big-n m">${d.potNow === undefined ? '…' : num(d.potNow)} <small>U</small></span></div>
    <div class="muted sm" style="line-height:1.6">${t('bonus_rule')}</div>
    <div class="big-n m">${have} <small>/ 3</small></div>${bar((have / 3) * 100, '#5EEAD4')}
    <div class="xs muted">${t('team_have', { a: d.refsNow, b: 3 - have })}</div>
    ${Math.floor(d.refsNow / 3) > 0 ? `<div class="teal" style="margin-top:6px">${t('team_shares', { n: Math.floor(d.refsNow / 3) })}</div>` : ''}</div>`;
  if (tm && tm.err) h += `<div class="card muted center sm">${t('loading')}</div>`;
  else if (tm && tm.direct) {
    h += `<div class="card"><div class="h3">${t('direct_list', { n: tm.direct.length })}</div>${tm.direct.map((x) => `<div class="row"><span>${short(x.u)}</span><span class="${x.bought ? 'teal' : 'muted'} sm">${x.bought ? t('bought') : t('registered')}</span></div>`).join('')}</div>`;
  } else h += `<div class="card muted center sm">${t('loading')}</div>`;
  h += histBlock('hs_ref', ['ref']);
  return h;
}
function pageLeader() {
  const title = `<div class="h2">${t('leader_title')}</div>`;
  if (!S.account) return title + connectCard();
  const d = S.d; if (!S.ready || !d.ld) return title + `<div class="card center muted">${t('loading')}</div>`;
  const ld = d.ld, li = ld.info, now = Math.floor(Date.now() / 1000);
  const isMember = d.m && d.m.registered;
  let h = title;
  const active = li && li.active;
  const expiry = active ? Number(li.expiry) : 0;
  const alive = ld.isLeader;
  if (alive) {
    const left = Math.max(0, Math.ceil((expiry - now) / 86400));
    const pct = ld.size > 0n ? Number((li.progress * 10000n) / ld.size) / 100 : 0;
    h += `<div class="card"><div class="muted sm">${t('leader_stage', { n: Number(li.stage) + 1 })}</div>
      <div class="big-n m">${num(li.progress)} <small>/ ${num(ld.size)} U</small></div>${bar(pct, '#F5C542')}
      <div class="row"><span class="muted">${t('leader_rate')}</span><span class="teal">${Number(ld.rate) / 100}%</span></div>
      <div class="row"><span class="muted">${t('leader_reserved')}</span><span>${num(li.reserved)} U</span></div>
      <div class="row"><span class="muted">${t('leader_will_get')}</span><span class="teal">${num((ld.size * ld.rate) / 10000n)} U</span></div>
      <div class="row"><span class="muted">${t('leader_earned')}</span><span>${num(li.earned)} U</span></div>
      <div class="row"><span class="muted">${t('leader_expiry')}</span><span class="${left <= 5 ? 'warn' : ''}">${t('leader_days', { n: left })}</span></div>
      <div class="xs muted" style="line-height:1.7;margin-top:6px">${t('leader_expiry_note')}</div></div>`;
  } else {
    h += `<div class="card"><div class="h3">${t('leader_intro_h')}</div><div class="muted sm" style="line-height:1.7">${t('leader_intro')}</div>
      ${active ? `<div class="xs warn" style="margin:8px 0">${t('leader_expired')}</div>` : ''}
      ${isMember ? '' : `<div class="xs warn" style="margin:8px 0">${t('leader_need_member')}</div>`}
      <button class="btn gold big" data-act="applyleader" ${isMember ? '' : 'disabled'}>${t('leader_apply')}</button></div>`;
  }
  h += `<div class="card"><div class="row"><span class="muted">${t('leader_claimable')}</span><span class="big-n m">${num(ld.claimable)} <small>U</small></span></div>
    <button class="btn ${ld.claimable > 0n ? 'gold' : 'dark'}" data-act="claimleader" ${ld.claimable > 0n ? '' : 'disabled'}>${t('leader_claim')}</button></div>`;
  h += `<div class="card"><div class="muted sm">${t('leader_my_owner')}</div><div class="h3">${ld.owner && ld.owner !== ZERO ? (ld.owner.toLowerCase() === S.account.toLowerCase() ? t('leader_me') : esc(short(ld.owner))) : t('none')}</div>
    <div class="xs muted" style="line-height:1.7">${t('leader_rules_note')}</div></div>`;
  return h;
}
function pageRulesOld() {
  const b = (h, p) => `<div class="card"><div class="h3">${t(h)}</div><div class="muted sm" style="line-height:1.7">${t(p)}</div></div>`;
  return `<div class="h2">${t('rules_title')}</div>${b('r1h', BULL ? 'r1b' : PROMO ? 'r1o' : 'r1s')}${b('r2h', PROMO ? 'r2o' : 'r2s')}${PROMO ? b('r3h', 'r3') : ''}${b('r6h', BULL ? 'r6b' : 'r6')}${A.leader ? b('r9h', 'r9') : ''}${BULL ? b('r10h', 'r10') + b('r8h', 'r8') : ''}${b('r7h', 'r7')}${b('r4h', 'r4')}<div class="xs muted" style="line-height:1.7">${t('r5')}</div><div class="xs muted center" style="text-align:center">${BRAND} DApp ${VERSION}</div>`;
}
const VERSION = 'v1';
const HI = {
  ledger: new ethers.Interface(['event Registered(address indexed user,address indexed sponsor)', 'event Invested(address indexed user,uint32 round,uint256 amount,uint256 totalInvested)']),
  entry: new ethers.Interface(['event Bought(address indexed member,address indexed sponsor,uint256 valueU,address order,uint256 lockedToken,uint256 sponsorPaidU,uint256 toBonusU)', 'event Reinvested(address indexed member,uint256 amount)', 'event ReinvestAdded(address indexed member,uint256 amount)']),
  order: new ethers.Interface(['event Bought(uint256 daysCovered,uint256 usdtSpent,uint256 tokenGot,bool burned)', 'event Sold(uint256 tokenSold,uint256 wbnbGot,uint256 paidToMember,uint256 toReinvest)', 'event Settled(uint256 tokenBurned)']),
  lpm: new ethers.Interface(['event LiquidityAdded(address indexed member,uint256 wbnbIn,uint256 units)', 'event LiquidityRemoved(address indexed member,uint256 units,uint256 bnbOut)']),
  nodes: new ethers.Interface(['event NodeBought(address indexed buyer,uint256 count,uint256 paid)']),
  dist: new ethers.Interface(['event Claimed(uint8 indexed book,address indexed user,uint256 paid,uint256 toPlatform)']),
  bonus: new ethers.Interface(['event Claimed(uint256 indexed month,address indexed member,uint256 paid,uint256 toPlatform)']),
  lock: new ethers.Interface(['event Locked(address indexed user,uint256 indexed id,uint256 amount,uint64 unlockAt)', 'event Sold(address indexed user,uint256 indexed id,uint256 amount,uint256 wbnbGot,bool toUsdt)']),
};
const pad = (a) => ethers.zeroPadValue(a, 32);
async function histBps(head) { // 每秒多少个区块（测试网和主网不一样）
  try { const a = await rp.getBlock(head - 20000), b = await rp.getBlock(head); const dt = b.timestamp - a.timestamp; if (dt > 0) return 20000 / dt; } catch (e) {}
  return 1 / 3;
}
async function histOlder() {
  if (S.histLoading) return;
  const key = PFX + 'hist4_' + CHAIN_ID + '_' + A.ledger + '_' + S.account;
  S.histOlderBusy = true; render();
  try {
    const c = JSON.parse(localStorage.getItem(key) || 'null');
    if (c && c.first != null && c.first > NET.startBlock) {
      const head = await rp.getBlockNumber(), bps = await histBps(head);
      c.pendingFirst = Math.max(NET.startBlock, c.first - Math.round(10 * 86400 * bps));
      localStorage.setItem(key, JSON.stringify(c));
    }
  } catch (e) {}
  S.histOlderBusy = false; S.hist = null; S.histPct = 0; await loadHistory(false, true);
}
const histOlderBtn = () => { const zh = S.lang === 'zh' || S.lang === 'tw'; const c = S.histMore; return `<div class="xs muted center" style="text-align:center;margin-top:6px">${zh ? '默认显示最近 10 天' : 'Showing the last 10 days'}</div><div class="center" style="text-align:center"><span class="tab sm-t" data-act="histolder">${zh ? '查看更早 10 天' : 'Load 10 earlier days'}</span></div>`; };
async function histChunk(f, to, me, orders) {
  const mt = pad(me), ev = (i, n) => i.getEvent(n).topicHash;
      const rows = [];
      const q = (address, topics, iface, kind) => rp.getLogs({ address, topics, fromBlock: f, toBlock: to }).then((ls) => ls.forEach((l) => { try { const p = iface.parseLog(l); rows.push({ b: l.blockNumber, i: l.index, tx: l.transactionHash, tk: l.address, k: kind + ':' + p.name, a: p.args.map((x) => (typeof x === 'bigint' ? x.toString() : String(x))) }); } catch (e) {} }));
      const jobsQ = [
        q(A.ledger, [ev(HI.ledger, 'Registered'), mt], HI.ledger, 'ledger'),
        q(A.ledger, [ev(HI.ledger, 'Invested'), mt], HI.ledger, 'ledger'),
        q(A.entry, [ev(HI.entry, 'Bought'), null, mt], HI.entry, 'entryRef'),
        q(A.entry, [ev(HI.entry, 'Reinvested'), mt], HI.entry, 'entryRef'),
        q(A.entry, [ev(HI.entry, 'ReinvestAdded'), mt], HI.entry, 'entryRef'),
        q(A.lpm, [[ev(HI.lpm, 'LiquidityAdded'), ev(HI.lpm, 'LiquidityRemoved')], mt], HI.lpm, 'lpm'),
        q(A.nodes, [ev(HI.nodes, 'NodeBought'), mt], HI.nodes, 'nodes'),
        q(A.dist, [ev(HI.dist, 'Claimed'), null, mt], HI.dist, 'dist'),
        q(A.lock, [[ev(HI.lock, 'Locked'), ev(HI.lock, 'Sold')], mt], HI.lock, 'lock'),
      ];
      if (PROMO) jobsQ.push(q(A.bonus, [ev(HI.bonus, 'Claimed'), null, mt], HI.bonus, 'bonus'));
      if (orders.length) jobsQ.push(q(orders, [[ev(HI.order, 'Bought'), ev(HI.order, 'Sold'), ev(HI.order, 'Settled')]], HI.order, 'order'));
      await Promise.all(jobsQ);
      return rows;
}

async function loadHistory(force, older) {
  if (!configured || !S.account) return;
  S.histLoading = true; render();
  const me = S.account, key = PFX + 'hist4_' + CHAIN_ID + '_' + A.ledger + '_' + me;
  let cache = null, old = null;
  try { const c = JSON.parse(localStorage.getItem(key) || 'null'); if (c && c.rows && c.first != null) { old = c; if (!force) cache = c; } } catch (e) {}
  try {
    const head = await rp.getBlockNumber(), STEP = 9000, orders = (S.d.orders || []).map((o) => o.addr);
    const mt = pad(me);
    const cutoff = Math.max(NET.startBlock, head - Math.round(10 * 86400 * (await histBps(head))));
    if (!cache) { // 第一次，或点了 Refresh 找回：从最近 10 天重新找一轮，已经记下的不会丢
      cache = { first: old ? Math.min(old.first, cutoff) : cutoff, last: cutoff - 1, rows: old ? old.rows : [], ordLast: null };
      if (old && old.older) cache.older = true;
    }
    try { if (await histFileApply(cache, me)) { try { localStorage.setItem(key, JSON.stringify(cache)); } catch (e) {} await histShow(cache); render(); } } catch (e) {}
    const jobs = [];
    for (let f = cache.last + 1; f <= head; f += STEP) jobs.push([f, Math.min(head, f + STEP - 1)]);
    const doChunk = ([f, to]) => histChunk(f, to, me, orders);
    // 更早的 10 天（用户点了「查看更早」）
    if (cache.pendingFirst != null && cache.pendingFirst < cache.first) {
      const oj = []; for (let f = cache.pendingFirst; f < cache.first; f += STEP) oj.push([f, Math.min(cache.first - 1, f + STEP - 1)]);
      let okAll = true;
      for (let j = 0; j < oj.length && okAll; j += 3) {
        const part = oj.slice(j, j + 3);
        const res = await Promise.all(part.map(async (job) => { for (let k = 0; k < 4; k++) { try { return await doChunk(job); } catch (e) { await sleep(800 * (k + 1)); } } return null; }));
        if (res.some((x) => x === null)) { okAll = false; break; }
        res.forEach((x) => { cache.rows = cache.rows.concat(x); });
        S.histPct = Math.round(((j + 3) / oj.length) * 100); try { render(); } catch (e) {}
      }
      if (okAll) { cache.first = cache.pendingFirst; delete cache.pendingFirst; cache.older = true; }
    }
    // 一小段一小段查，失败自动重试；每查完一段就记住进度，下次接着查，不会从头再来
    let failed = false;
    for (let j = 0; j < jobs.length && !failed; j += 3) {
      const part = jobs.slice(j, j + 3);
      const res = await Promise.all(part.map(async (job) => {
        for (let k = 0; k < 4; k++) { try { return await doChunk(job); } catch (e) { await sleep(800 * (k + 1)); } }
        return null;
      }));
      for (let x = 0; x < part.length; x++) {
        if (res[x] === null) { failed = true; break; }
        cache.rows = cache.rows.concat(res[x]); cache.last = part[x][1];
      }
      if (!failed && jobs.length > 6) { S.histPct = Math.round(((j + 3) / jobs.length) * 100); if (S.tab === 'home' || true) { try { render(); } catch (e) {} } }
    }
    if (!failed) { cache.last = head; cache.ordLast = head; }
    const seen = new Set(); cache.rows = cache.rows.filter((r) => { const k = r.tx + ':' + r.i; if (seen.has(k)) return false; seen.add(k); return true; });
    cache.rows.sort((x, y) => y.b - x.b || y.i - x.i);
    try { localStorage.setItem(key, JSON.stringify(cache)); } catch (e) {}
    // 时间
    const tsKey = PFX + 'ts_' + CHAIN_ID; let tsMap = {}; try { tsMap = JSON.parse(localStorage.getItem(tsKey) || '{}'); } catch (e) {}
    const need = [...new Set(cache.rows.slice(0, 200).map((r) => r.b))].filter((b) => !tsMap[b]);
    await Promise.all(need.map(async (b) => { const bl = await safe(rp.getBlock(b), null); if (bl) tsMap[b] = bl.timestamp; }));
    try { localStorage.setItem(tsKey, JSON.stringify(tsMap)); } catch (e) {}
    S.hist = { rows: cache.rows, ts: tsMap };
  } catch (e) { S.hist = S.hist || { rows: [], ts: {}, err: true }; }
  S.histLoading = false; render();
}
// ---- 本地记录：打开页面直接显示，不去扫链。只补「我刚做的交易」和「机器人替我买的」
function histCacheGet() { try { const c = JSON.parse(localStorage.getItem(PFX + 'hist4_' + CHAIN_ID + '_' + A.ledger + '_' + S.account) || 'null'); if (c && c.rows && c.first != null) return c; } catch (e) {} return null; }
async function histShow(cache) {
  const tsKey = PFX + 'ts_' + CHAIN_ID; let tsMap = {}; try { tsMap = JSON.parse(localStorage.getItem(tsKey) || '{}'); } catch (e) {}
  const need = [...new Set(cache.rows.slice(0, 200).map((r) => r.b))].filter((b) => !tsMap[b]);
  await Promise.all(need.map(async (b) => { const bl = await safe(rp.getBlock(b), null); if (bl) tsMap[b] = bl.timestamp; }));
  try { localStorage.setItem(tsKey, JSON.stringify(tsMap)); } catch (e) {}
  S.hist = { rows: cache.rows, ts: tsMap };
}

// ---- 历史记录文件：同步程序把每个人的操作日志整理成 hist.json（免费节点不给翻旧日志）
let HF = { d: null, t: 0, p: null };
async function histFileGet() {
  if (HF.d && Date.now() - HF.t < 300000) return HF.d;
  if (HF.p) return HF.p;
  HF.p = (async () => {
    const cfg = (typeof window !== 'undefined' && window.APP_CONFIG) || {};
    const urls = [cfg.histUrl || 'https://raw.githubusercontent.com/easonthian/bullishworld-data/main/hist.json', 'hist.json'];
    let best = null;
    for (const u of urls) {
      try {
        const r = await fetch(u + (u.includes('?') ? '&' : '?') + 't=' + Date.now(), { cache: 'no-store' });
        if (!r.ok) continue;
        const f = await r.json();
        if (!f || f.v !== 1 || Number(f.chain) !== CHAIN_ID || !Array.isArray(f.ev) || !Array.isArray(f.keys)) continue;
        if (String(f.ledger || '').toLowerCase() !== String(A.ledger).toLowerCase()) continue;
        if (!best || f.ev.length > best.ev.length) best = f;
      } catch (e) {}
    }
    if (best) { HF.d = best; HF.t = Date.now(); }
    HF.p = null; return best;
  })();
  return HF.p;
}
// 返回 true 表示合并进了新记录
async function histFileApply(cache, me) {
  const f = await histFileGet(); if (!f) return false;
  const kinds = { ledger: [HI.ledger, 1, 'ledger'], entry: [HI.entry, 1, 'entryRef'], lpm: [HI.lpm, 1, 'lpm'], nodes: [HI.nodes, 1, 'nodes'], dist: [HI.dist, 2, 'dist'], lock: [HI.lock, 1, 'lock'], bonus: [HI.bonus, 2, 'bonus'] };
  const mine = pad(me).toLowerCase(), rows = [];
  for (const e of f.ev) {
    try {
      const [b, i, tx, ai, topics, data] = e, key = f.keys[ai]; const kd = kinds[key[0]]; if (!kd) continue;
      const iface = kd[0], tp = topics.map((x) => x.toLowerCase());
      let ui = kd[1];
      if (key[0] === 'entry' && tp[0] === HI.entry.getEvent('Bought').topicHash.toLowerCase()) ui = 2;
      if (tp[ui] !== mine) continue;
      if (key[0] === 'bonus' && !PROMO) continue;
      const p = iface.parseLog({ topics, data }); if (!p) continue;
      rows.push({ b, i, tx, tk: ethers.getAddress(key[1]), k: kd[2] + ':' + p.name, a: p.args.map((x) => (typeof x === 'bigint' ? x.toString() : String(x))) });
    } catch (err) {}
  }
  try { const orow = await ordFileRows(); if (orow.length) rows.push(...orow); } catch (e) {}
  if (!rows.length) return false;
  const n0 = cache.rows.length; histMerge(cache, rows);
  return cache.rows.length !== n0;
}
// 订单记录文件：机器人每天买币、卖出、出局销毁
let OF = { d: null, t: 0, p: null };
async function ordFileGet() {
  if (OF.d && Date.now() - OF.t < 300000) return OF.d;
  if (OF.p) return OF.p;
  OF.p = (async () => {
    const cfg = (typeof window !== 'undefined' && window.APP_CONFIG) || {};
    const urls = [cfg.ordersUrl || 'https://raw.githubusercontent.com/easonthian/bullishworld-data/main/orders.json', 'orders.json'];
    let best = null;
    for (const u of urls) {
      try {
        const r = await fetch(u + (u.includes('?') ? '&' : '?') + 't=' + Date.now(), { cache: 'no-store' });
        if (!r.ok) continue;
        const f = await r.json();
        if (!f || f.v !== 1 || Number(f.chain) !== CHAIN_ID || !Array.isArray(f.ev) || !Array.isArray(f.orders)) continue;
        if (!A.factory || String(f.factory || '').toLowerCase() !== String(A.factory).toLowerCase()) continue;
        if (!best || f.ev.length > best.ev.length) best = f;
      } catch (e) {}
    }
    if (best) { OF.d = best; OF.t = Date.now(); }
    OF.p = null; return best;
  })();
  return OF.p;
}
async function ordFileRows() {
  const mine = new Set((S.d.orders || []).map((o) => lc(o.addr))); if (!mine.size) return [];
  const f = await ordFileGet(); if (!f) return [];
  const names = ['Bought', 'Sold', 'Settled'], out = [];
  for (const e of f.orders ? f.ev : []) {
    const ad = f.orders[e[3]]; if (!ad || !mine.has(lc(ad))) continue;
    const nm = names[e[4]], w = e.slice(5).map((x) => String(x));
    const a = nm === 'Bought' ? [w[0], w[1], w[2], w[3] === '1' || w[3] === 'true' ? 'true' : 'false'] : w;
    out.push({ b: e[0], i: e[1], tx: e[2], tk: ethers.getAddress(ad), k: 'order:' + nm, a });
  }
  return out;
}
function histMerge(cache, rows) {
  const seen = new Set(); cache.rows = cache.rows.concat(rows).filter((r) => { const k = r.tx + ':' + r.i; if (seen.has(k)) return false; seen.add(k); return true; });
  cache.rows.sort((x, y) => y.b - x.b || y.i - x.i);
}
let histBusy = false;
async function histApplyNew() {
  if (histBusy || !configured || !S.account || S.histLoading) return;
  const cache = histCacheGet(); if (!cache) return;
  histBusy = true;
  try {
    let changed = false;
    const me = S.account, orders = (S.d.orders || []).map((o) => o.addr);
    S.histPend = S.histPend || [];
    const pend = S.histPend.splice(0);
    for (const bn of pend) { try { histMerge(cache, await histChunk(bn, bn, me, orders)); changed = true; } catch (e) { S.histPend.push(bn); } }
    // 机器人每天替我买的：只有「订单已买天数」比记录多的时候，才去查这几张订单（不是每次都查）
    const known = {}; cache.rows.forEach((r) => { if (r.k === 'order:Bought') known[lc(r.tk)] = (known[lc(r.tk)] || 0) + 1; });
    const behind = (S.d.orders || []).filter((o) => (known[lc(o.addr)] || 0) < o.days);
    if (behind.length) {
      const head = await rp.getBlockNumber(); let f = cache.ordLast != null ? cache.ordLast + 1 : Math.max(NET.startBlock, cache.first), ok = true;
      const topics = [[HI.order.getEvent('Bought').topicHash, HI.order.getEvent('Sold').topicHash, HI.order.getEvent('Settled').topicHash]];
      for (; f <= head && ok; f += 9000) {
        const to = Math.min(head, f + 8999);
        try {
          const ls = await rp.getLogs({ address: behind.map((o) => o.addr), topics, fromBlock: f, toBlock: to });
          const rows = []; ls.forEach((l) => { try { const p = HI.order.parseLog(l); rows.push({ b: l.blockNumber, i: l.index, tx: l.transactionHash, tk: l.address, k: 'order:' + p.name, a: p.args.map((x) => (typeof x === 'bigint' ? x.toString() : String(x))) }); } catch (e) {} });
          histMerge(cache, rows); changed = true; cache.ordLast = to;
        } catch (e) { ok = false; }
      }
    }
    if (changed) { try { localStorage.setItem(PFX + 'hist4_' + CHAIN_ID + '_' + A.ledger + '_' + me, JSON.stringify(cache)); } catch (e) {} await histShow(cache); render(); }
  } catch (e) {} finally { histBusy = false; }
}


function histText(r) {
  const [kind, name] = r.k.split(':'), a = r.a, n = (i, dp) => num(BigInt(a[i]), dp);
  if (kind === 'ledger' && name === 'Registered') return t('h_register');
  if (kind === 'ledger') return t('h_invest', { a: n(2) });
  if (kind === 'entryRef') {
    if (name === 'Bought') return BigInt(a[5]) > 0n ? t('h_reward', { a: n(5) }) : null;
    if (name === 'Reinvested') return t('h_reinv', { a: n(1) });
    return t('h_reinvadd', { a: n(1) });
  }
  if (kind === 'lpm' && name === 'LiquidityAdded') return t('h_lp_add', { a: n(1, 4) });
  if (kind === 'lpm') return t('h_lp_rm', { a: n(2, 4) });
  if (kind === 'nodes') return t('h_node', { a: a[1], b: n(2) });
  if (kind === 'dist') return t('h_claim' + a[0], { a: n(2, a[0] === '2' ? 0 : 5) });
  if (kind === 'bonus') return t('h_bonus', { a: n(2) });
  if (kind === 'lock') return name === 'Locked' ? t('h_locked', { a: n(2, 0) }) : t('h_lock_sold', { a: n(2, 0), b: n(3, 5) });
  if (kind === 'order' && name === 'Bought') return a[3] === 'true' ? t('h_daily_burn', { a: n(1, 3) }) : t('h_daily', { a: n(1, 3), b: n(2, 0) });
  if (kind === 'order' && name === 'Sold') return t('h_sold', { a: n(0, 0), b: n(1, 5) });
  if (kind === 'order') return t('h_settled', { a: n(0, 0) });
  return null;
}
function bonusModalHtml() {
  const b = S.bonusModal; if (!b) return '';
  return `<div class="modal"><div class="sheet"><div class="h3">${t('bonus_title')}</div>
    <div class="big-n">${num(b.amount)} <small>USDT</small></div><div class="muted sm">${t('bonus_detail', { s: b.shares })}</div>
    <button class="btn gold big" data-act="bonusclaim" data-m="${b.month}">${t('claim')}</button><button class="btn dark" data-act="bonuslater" style="margin-top:8px">${t('later')}</button></div></div>`;
}
function render() {
  if (window.__onRender) { try { window.__onRender(); } catch (e) { console.error(e); } }
  return;
  const app = $('#app'); if (!app) return;
  const ae = document.activeElement; const keep = ae && ae.id ? { id: ae.id, s: ae.selectionStart } : null;
  let body = '';
  if (BULL && S.sub) body = subPage(S.sub);
  else if (S.page === 'home') body = pageHome();
  else if (S.page === 'buy' || S.page === 'node') body = pageBuy();
  else if (S.page === 'lp') body = pageLp();
  else if (S.page === 'team' && PROMO) body = pageTeam();
  else if (S.page === 'leader' && A.leader) body = pageLeader();
  else body = pageRules();
  app.innerHTML = (BULL ? GDEFS : '') + header() + `<main>${body}</main>` + nav() + bonusModalHtml() + regModalHtml() + '<div id="toasts"></div>';
  drawToasts();
  if (keep) { const el = document.getElementById(keep.id); if (el) { el.focus(); try { el.setSelectionRange(keep.s, keep.s); } catch (e) {} } }
  if (S.sellOpen) estSell();
}

// ------------------------------------------------------------------ 估算
function getRef() {
  if (!PROMO) return null;
  let r = null; try { r = localStorage.getItem(PFX + 'ref'); } catch (e) {}
  if (r && ethers.isAddress(r) && (!S.account || r.toLowerCase() !== S.account.toLowerCase())) return ethers.getAddress(r);
  return null;
}
async function amountsOut(amountIn, path) {
  try { const r = await R.router.getAmountsOut(amountIn, path); return r[r.length - 1]; } catch (e) { return null; }
}
// 卖币：按池子当前储备，算出能收到多少 WBNB（已扣 10% 税）；cum = 前面已经卖掉的数量（订单一个接一个卖，后一个价格已被前一个推动）
function sellOutWbnb(amount, prior) {
  const d = S.d; if (!d.rToken || !d.rBnb) return null;
  let rT = d.rToken, rW = d.rBnb;
  if (prior > 0n) { const net = (prior * (100n - TAXB)) / 100n, o = pcOut(net, rT, rW); rT += net; rW -= o; }
  return pcOut((amount * (100n - TAXB)) / 100n, rT, rW);
}
function sellMin(est) { const m = pctMul(est, NET.sellAdj * (1 - S.slip / 100)); return m > 0n ? m : 1n; }
let sellTimer;
function estSell() {
  clearTimeout(sellTimer);
  sellTimer = setTimeout(() => {
    const tot = liveOrders().reduce((x, o) => x + o.tracked, 0n);
    const amt = (tot * BigInt(S.sellPct)) / 100n;
    const w = sellOutWbnb(amt, 0n), el = $('#sellest');
    if (!el) return;
    if (w === null) { el.textContent = '—'; return; }
    const u = S.d.bnbU ? S.d.bnbU(w) : 0n;
    el.textContent = t('about') + ' ' + num(u, 2) + ' U · ' + t('sell_split', { a: num((u * 70n) / 100n, 2), b: num((u * 30n) / 100n, 2) });
  }, 150);
}

// ------------------------------------------------------------------ 操作
async function validRef() {
  const r = getRef(); if (!r) return null;
  try {
    const m = await R.ledger.members(r);
    if (m && m.registered) return r;
    try { localStorage.removeItem(PFX + 'ref'); } catch (e) {}
    return null;
  } catch (e) { return r; }
}
async function doRegister() {
  if (BULL) { S.regModal = true; render(); return; }
  const rf = await validRef();
  if (!(await runTx(() => W.entry.register(rf || ZERO), 'Register'))) return;
  await refresh();
}
// 1% 锁币最少要买到多少币（按池子现价，扣 10% 税，再留滑点）
function minLockFor(wbnbIn) {
  const d = S.d; if (!d.rToken || !d.rBnb) return 1n;
  const out = (pcOut(wbnbIn, d.rBnb, d.rToken) * (100n - TAXB)) / 100n;
  const m = pctMul(out, NET.buyAdj * (1 - S.slip / 100)); return m > 0n ? m : 1n;
}
async function doBuy() {
  if (needReg()) return;
  let amt; try { amt = ethers.parseUnits(String(S.buyAmt || '0'), 18); } catch (e) { return toast(t('bad_amount'), 'err'); }
  const valU = buyValueU();
  if (valU < 1) return toast(t('min_buy_err'), 'err');
  if (Math.floor(valU) !== valU) return toast(t('whole_u_err'), 'err');
  const sponsor = S.d.m && S.d.m.registered ? ZERO : (await validRef()) || ZERO;
  if (amt > S.d.usdtBal) return toast(t('no_balance'), 'err');
  if (!(await ensureAllowance(R.usdt, A.entry, amt))) return;
  const w = await amountsOut(amt / 100n, [A.usdt, A.wbnb]);
  if (w === null || !S.d.rToken || !S.d.rBnb) return toast(t('quote_fail'), 'err');
  const minLock = minLockFor(w);
  if (await runTx(() => W.entry.buyUsdt(sponsor, amt, minLock, dl()), 'Buy ' + num(amt) + ' U')) { S.buyAmt = ''; await refresh(); }
}
async function doReinvest() {
  if (needReg()) return;
  let amt; try { amt = ethers.parseUnits(String(S.reAmt || '0'), 18); } catch (e) { return toast(t('bad_amount'), 'err'); }
  if (amt < 50n * E18) return toast(t('reinv_min_err'), 'err');
  if (amt % E18 !== 0n) return toast(t('whole_u_err'), 'err');
  const bal0 = S.d.reinv || 0n, fromW = amt > bal0 ? amt - bal0 : 0n;
  if (!BULL && amt > bal0) return toast(t('no_balance'), 'err');
  if (fromW > (S.d.usdtBal || 0n)) return toast(t('no_balance'), 'err');
  if (fromW > 0n && !(await ensureAllowance(R.usdt, A.entry, fromW))) return;
  const w = await amountsOut(amt / 100n, [A.usdt, A.wbnb]);
  if (w === null || !S.d.rToken || !S.d.rBnb) return toast(t('quote_fail'), 'err');
  const minLock = minLockFor(w);
  if (await runTx(() => W.entry.reinvestBuy(amt, minLock, dl()), 'Reinvest ' + num(amt) + ' U')) { S.reAmt = ''; await refresh(); }
}
async function doBuyToday() {
  for (const o of liveOrders().filter((x) => !x.closed && !x.boughtToday)) {
    if (!(await runTx(() => orderW(o.addr).buyToday(), 'Buy today #' + o.n))) break;
  }
  await refresh();
}
async function doSell() {
  const tok = S.sellUsdt ? R.usdt : null;
  const b0 = S.sellUsdt ? await safe(tok.balanceOf(S.account), 0n) : await safe(rp.getBalance(S.account), 0n);
  const list = liveOrders().filter((x) => x.tracked > 0n && (x.tracked * BigInt(S.sellBps || S.sellPct * 100)) / 10000n > 0n && (!S.sellOnly || x.addr === S.sellOnly));
  if (list.length > 1) {
    const addrs = [], amts = [], mins = [];
    let cum = 0n, prevEst = 0n;
    for (const o of list) {
      const amt = (o.tracked * BigInt(S.sellBps || S.sellPct * 100)) / 10000n;
      const est = sellOutWbnb(amt, cum); cum += amt;
      if (est === null) return toast(t('quote_fail'), 'err');
      addrs.push(o.addr); amts.push(amt); mins.push(sellMin(est));
      prevEst = est || prevEst;
    }
    const fw = wrapW(new ethers.Contract(A.factory, ABI.factory, S.signer));
    await runTx(() => fw.sellMany(addrs, amts, mins, S.sellUsdt, dl()), 'Sell ' + list.length + ' orders');
  } else {
    for (const o of list) {
      const amt = (o.tracked * BigInt(S.sellBps || S.sellPct * 100)) / 10000n;
      const est = sellOutWbnb(amt, 0n);
      if (est === null) return toast(t('quote_fail'), 'err');
      if (!(await runTx(() => orderW(o.addr).sell(amt, S.sellUsdt, sellMin(est), dl()), 'Sell #' + o.n + ' ' + num(amt, 0)))) break;
    }
  }
  const b1 = S.sellUsdt ? await safe(tok.balanceOf(S.account), 0n) : await safe(rp.getBalance(S.account), 0n);
  if (b1 > b0) toast(t(S.sellUsdt ? 'got_u' : 'got_bnb', { a: num(b1 - b0, S.sellUsdt ? ((b1 - b0) < 10n ** 17n ? 5 : 2) : 5) }), 'ok', 9000);
  S.sellOpen = false; await refresh();
}
async function doLockSell(id) {
  const it = (S.d.locks || []).find((x) => x.id === id); if (!it) return;
  const est = sellOutWbnb(it.amount, 0n);
  if (est === null) return toast(t('quote_fail'), 'err');
  const b0 = await safe(rp.getBalance(S.account), 0n);
  if (await runTx(() => W.lock.sell(id, false, sellMin(est), dl()), 'Sell locked #' + id)) {
    const b1 = await safe(rp.getBalance(S.account), 0n); if (b1 > b0) toast(t('got_bnb', { a: num(b1 - b0, 5) }), 'ok', 9000);
    await refresh();
  }
}
async function doNode() {
  if (needReg()) return;
  const q = BigInt(Math.max(1, parseInt(S.nodeQty) || 1));
  const cost = q * 100n * E18;
  if (cost > S.d.usdtBal) return toast(t('no_balance'), 'err');
  if (!(await ensureAllowance(R.usdt, A.nodes, cost))) return;
  if (await runTx(() => W.nodes.buy(q), 'NODE x' + q)) await refresh();
}
async function doClaimAll() {
  const d = S.d; let any = false;
  const bm = d.bonusMonths || [];
  if ((d.pLP > 0n || d.pHold > 0n || d.pNode > 0n) && (await runTx(() => W.dist.claimAll(), 'Claim all dividends'))) any = true;
  if (PROMO && bm.length && (await runTx(() => W.bonus.claimMany(bm.map((b) => b.month)), 'Claim bonus'))) any = true;
  if (!any) toast(t('nothing'), 'info');
  await refresh();
}
// 和合约 LPM 同一套算法：用二分法分出一部分 BNB 去买币，再算铸出多少 LP
async function lpEstUnits(amt, useUsdt) {
  const d = S.d; if (!d.rToken || !d.rBnb) return 1n;
  let w = amt;
  if (useUsdt) { const o = await amountsOut(amt, [A.usdt, A.wbnb]); if (o === null) return 1n; w = (o * 99n) / 100n; }
  const rT = d.rToken, rW = d.rBnb;
  let lo = 0n, hi = w;
  for (let i = 0; i < 32; i++) {
    const mid = (lo + hi) / 2n, e = pcOut(mid, rW, rT), rest = w - mid;
    if (rest * (rT - e) > e * (rW + mid)) lo = mid; else hi = mid;
  }
  const sp = (lo + hi) / 2n, e = pcOut(sp, rW, rT), rest = w - sp;
  const ts = d.lpTotal; const a = (ts * e) / (rT - e), b = (ts * rest) / (rW + sp);
  return a < b ? a : b;
}
async function doLpAdd() {
  let amt; try { amt = ethers.parseUnits(String(S.lpAmt || '0'), 18); } catch (e) { return toast(t('bad_amount'), 'err'); }
  if (amt <= 0n) return toast(t('bad_amount'), 'err');
  if (S.lpUseUsdt) { if (amt > S.d.usdtBal) return toast(t('no_balance'), 'err'); }
  else if (amt + ethers.parseUnits('0.003', 18) > S.d.bnbBal) return toast(t('no_balance_gas'), 'err');
  if (S.lpUseUsdt && !(await ensureAllowance(R.usdt, A.lpm, amt))) return;
  let minUnits = 1n;
  try { minUnits = pctMul(await lpEstUnits(amt, S.lpUseUsdt), 0.8 * (1 - S.slip / 100)); if (minUnits < 1n) minUnits = 1n; } catch (e) {}
  const ok = S.lpUseUsdt
    ? await runTx(() => W.lpm.add(amt, minUnits, dl()), 'LP add ' + num(amt) + ' USDT')
    : await runTx(() => W.lpm.add(0n, minUnits, dl(), { value: amt }), 'LP add ' + num(amt, 4) + ' BNB');
  if (ok) {
    const pr = S.d.bnbPrice ? Number(ethers.formatUnits(S.d.bnbPrice, 18)) : 0;
    const au = S.lpUseUsdt ? Number(ethers.formatUnits(amt, 18)) : Number(ethers.formatUnits(amt, 18)) * pr;
    S.lpAmt = ''; await refresh();
    toast(t('lp_add_ok', { x: au.toLocaleString(LOCALES[S.lang] || 'en-US', { maximumFractionDigits: 2 }) }), 'ok', 12000);
  }
}
async function doLpRemove() {
  const d = S.d; const u = (d.units * BigInt(remBps())) / 10000n; if (u <= 0n) return;
  const est = remOutBnb(remBps());
  let min = pctMul(est, NET.removeAdj * (1 - S.slip / 100)); if (min < 1n) min = 1n;
  const lpmIf = new ethers.Interface(['event LiquidityRemoved(address indexed member,uint256 units,uint256 bnbOut)']);
  if (await runTx(() => W.lpm.remove(u, min, dl()), 'LP remove ' + (remBps() / 100) + '%')) {
    let out = null;
    try { for (const l of (S.lastRc && S.lastRc.logs) || []) { if (l.address.toLowerCase() !== A.lpm.toLowerCase()) continue; try { const p = lpmIf.parseLog(l); if (p && p.name === 'LiquidityRemoved') out = p.args.bnbOut; } catch (e) {} } } catch (e) {}
    S.lpRemU = ''; await refresh();
    // 撤出成功后不再显示实际到账数字，只在提交前显示预计数字
  }
}
function maybeBonusModal() {
  if (!PROMO || S.bonusShown || !S.d.bonusMonths || !S.d.bonusMonths.length || S.page === 'rules') return;
  S.bonusShown = true; S.bonusModal = S.d.bonusMonths[0]; render();
}

// ------------------------------------------------------------------ 事件
document.addEventListener('click', async (ev) => {
  const el = ev.target.closest('[data-act]');
  const menu = $('#langmenu');
  if (!el) { if (menu && !menu.hidden && !ev.target.closest('.langmenu')) { menu.hidden = true; S.langOpen = false; } return; }
  const a = el.dataset.act, v = el.dataset.v;
  if (a === 'langmenu') { menu.hidden = !menu.hidden; S.langOpen = !menu.hidden; return; }
  if (a === 'lang') { const v = el.dataset.l; S.lang = v; S.langOpen = false; try { localStorage.setItem(PFX + 'lang', v); } catch (e) {} document.documentElement.lang = LOCALES[v]; render(); return; }
  if (a === 'sub') { S.sub = v; render(); window.scrollTo(0, 0); return; }
  if (a === 'subback') { S.sub = null; render(); window.scrollTo(0, 0); return; }
  if (a === 'regconfirm') return regConfirm();
  if (a === 'regclose') { S.regModal = false; render(); return; }
  if (a === 'go') { S.sub = null; S.page = el.dataset.p; S.sellOpen = false; location.hash = '#' + S.page; render(); window.scrollTo(0, 0); if (S.page === 'team' && S.account && !S.team) loadTeam(); return; }
  if (a === 'stab') { S.sTab = v; render(); return; }
  if (a === 'prange') { S.pRange = v; render(); return; }
  if (a === 'connect') return connect();
  if (a === 'copy') { try { await navigator.clipboard.writeText(el.dataset.v); } catch (e) {} toast(t('copied'), 'ok', 1500); return; }
  if (a === 'register') return doRegister();
  if (a === 'buytoday') return doBuyToday();
  if (a === 'sellopen') { S.sellOpen = !S.sellOpen; S.sellPct = 100; render(); return; }
  if (a === 'histrefresh') { loadHistory(true); return; }
  if (a === 'histmore') { S.hOpen[el.dataset.v] = !S.hOpen[el.dataset.v]; render(); return; }
  if (a === 'sellto') { S.sellUsdt = v === '1'; render(); return; }
  if (a === 'sellpct') { S.sellPct = +v; render(); return; }
  if (a === 'sellgo') return doSell();
  if (a === 'mode') { S.mode = v; try { localStorage.setItem(PFX + 'mode', v); } catch (e) {} render(); return; }
  if (a === 'paytoken') { S.payUsdt = v === '1'; S.buyAmt = ''; render(); return; }
  if (a === 'buygo') return doBuy();
  if (a === 'remax') { const b0 = S.d.reinv || 0n; S.reAmt = fl3(BULL && b0 < 50n * E18 ? 50n * E18 : b0); render(); return; }
  if (a === 'reinvgo') return doReinvest();
  if (a === 'locksell') return doLockSell(+el.dataset.id);
  if (a === 'nodeq') { S.nodeQty = Math.max(1, (parseInt(S.nodeQty) || 1) + +v); render(); return; }
  if (a === 'nodego') return doNode();
  if (a === 'applyleader') { if (needReg()) return; if (await runTx(() => W.leader.applyLeader(), 'Apply leader')) await refresh(); return; }
  if (a === 'claimleader') { if (await runTx(() => W.leader.claim(), 'Claim leader commission')) await refresh(); return; }
  if (a === 'claimnode') { if (await runTx(() => W.dist.claimNode(), 'Claim NODE')) await refresh(); return; }
  if (a === 'claimlp') { if (await runTx(() => W.dist.claimLP(), 'Claim LP')) await refresh(); return; }
  if (a === 'histolder') return histOlder();
  if (a === 'claimall') return doClaimAll();
  if (a === 'lptab') { S.lpTab = v; render(); return; }
  if (a === 'lptoken') { S.lpUseUsdt = v === '1'; S.lpAmt = ''; render(); return; }
  if (a === 'lppct') { S.lpPct = +v; S.lpRemU = lpTotU() > 0 ? String(Math.floor((lpTotU() * +v) / 100 * 1000) / 1000) : ''; render(); return; }
  if (a === 'lpmax') { S.lpPct = 100; S.lpRemU = lpTotU() > 0 ? String(Math.floor(lpTotU() * 1000) / 1000) : ''; render(); return; }
  if (a === 'lpadd') return doLpAdd();
  if (a === 'lprem') return doLpRemove();
  if (a === 'bonusclaim') { S.bonusModal = null; render(); if (await runTx(() => W.bonus.claim(+el.dataset.m), 'Claim bonus')) await refresh(); return; }
  if (a === 'bonuslater') { S.bonusModal = null; render(); return; }
});
document.addEventListener('input', (ev) => {
  const id = ev.target.id;
  if (ev.target.tagName === 'INPUT' && ev.target.inputMode === 'decimal') { const raw = ev.target.value, cut = nn(raw); if (/\d/.test(raw) && cut !== raw && raw.replace(/,/g, '') !== cut && /\.\d{4,}/.test(raw.replace(',', '.'))) ev.target.value = cut; }
  if (id === 'amt') { S.buyAmt = nn(ev.target.value); const al = $('#alloc'); if (al) al.innerHTML = allocHtml(); const bv = $('#buyval'); if (bv) bv.textContent = buyValText(); updBuy(); }
  else if (id === 'reamt') { S.reAmt = nn(ev.target.value); if (BULL) updRe(); }
  else if (id === 'lprem') { S.lpRemU = nn(ev.target.value); const w = $('#remwarn'), e3 = $('#remest'); if (w) w.textContent = remWarn(); if (e3) e3.textContent = remEst(); document.querySelectorAll('[data-act=lppct]').forEach((x) => x.classList.remove('on')); }
  else if (id === 'lpamt') { S.lpAmt = nn(ev.target.value); const e2 = $('#lpest'); if (e2) e2.textContent = lpEstText(); }
});

// ------------------------------------------------------------------ 启动
async function boot() {
  S.lang = detectLang();
  const q = new URLSearchParams(location.search).get('ref');
  if (PROMO && q && ethers.isAddress(q)) { try { localStorage.setItem(PFX + 'ref', ethers.getAddress(q)); } catch (e) {} }
  const h = (location.hash || '').replace('#', '');
  if (['home', 'buy', 'node', 'lp', 'team', 'leader', 'rules'].includes(h) && (PROMO || h !== 'team')) S.page = h;
  initContracts();
  window.__app = { S, refresh, loadTeam, loadPriceHist, loadHistory, connect, doRegister, regConfirm, doBuy, doReinvest, doSell, doLockSell, doNode, doClaimAll, doLpAdd, doLpRemove, lpEstUnits, amountsOut, sellOutWbnb, sellMin, minLockFor, ensureAllowance, runTx, getRef, validRef, needReg, priceSeries, curPriceU, fmtPrice, assetsTotal, orderW: (a) => orderW(a), W: () => W, R: () => R, A, NET, ethers, num, fl3, nn, t, toast, remOutBnb, remBps, remWarn, lpTotU, liveOrders, lockedTotal, histText, histCat, histCacheGet, histShow, histApplyNew, dl, nowChain: () => Math.floor(Date.now() / 1000) + TOFF, safe, pctMul, E18, ZERO, BULL, PROMO, rp: () => rp, setHist: (h) => { S.hist = h; } };
  window.__engineReady = true;
  if (window.__onReady) window.__onReady();
  render();
  hookWallet();
  tryRestore();
  await loadPublic().catch(() => {});
  render();
  if (S.page === 'team' && S.account) loadTeam();
  setInterval(() => { if (S.account && !document.hidden) refresh(); }, 30000);
}
// ------------------------------------------------------------------ BULLISH 新版页面：一页首页、规则分页、验证页、确认推荐人
const GDEFS = `<svg width="0" height="0" style="position:absolute"><defs>
<linearGradient id="gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1B8"/><stop offset=".5" stop-color="#F5C542"/><stop offset="1" stop-color="#A86B0B"/></linearGradient>
<linearGradient id="gd2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE9A3"/><stop offset="1" stop-color="#C9902B"/></linearGradient>
<linearGradient id="bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FB0FF"/><stop offset="1" stop-color="#2A4BC8"/></linearGradient>
<linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BF2C9"/><stop offset="1" stop-color="#1E9E6A"/></linearGradient>
<linearGradient id="pk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFB3C7"/><stop offset="1" stop-color="#D64A7A"/></linearGradient>
<linearGradient id="dm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#CFF3FF"/><stop offset=".5" stop-color="#6CC8FF"/><stop offset="1" stop-color="#2F6BFF"/></linearGradient>
<linearGradient id="sv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4F6FF"/><stop offset="1" stop-color="#8C95B8"/></linearGradient>
<filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#000" flood-opacity=".55"/></filter>
<marker id="ar" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#F5C542"/></marker></defs></svg>`;
const ILL = {
  coins: '<g filter="url(#sh)"><ellipse cx="0" cy="14" rx="20" ry="7" fill="#A86B0B"/><rect x="-20" y="6" width="40" height="8" fill="url(#gd)"/><ellipse cx="0" cy="6" rx="20" ry="7" fill="url(#gd2)"/><ellipse cx="0" cy="2" rx="20" ry="7" fill="#A86B0B"/><rect x="-20" y="-6" width="40" height="8" fill="url(#gd)"/><ellipse cx="0" cy="-6" rx="20" ry="7" fill="url(#gd2)"/><circle cx="14" cy="-22" r="11" fill="url(#pk)" stroke="#fff" stroke-opacity=".6"/><text x="14" y="-18" font-size="12" font-weight="800" fill="#fff" text-anchor="middle">%</text></g>',
  people: '<g filter="url(#sh)"><g fill="url(#bl)"><circle cx="-16" cy="-8" r="7"/><path d="M-27 16c0-10 5-15 11-15s11 5 11 15z"/><circle cx="16" cy="-8" r="7"/><path d="M5 16c0-10 5-15 11-15s11 5 11 15z"/></g><circle cx="0" cy="-12" r="9" fill="url(#gd2)"/><path d="M-13 18c0-13 6-19 13-19s13 6 13 19z" fill="url(#gd)"/></g>',
  bars: '<g filter="url(#sh)"><rect x="-24" y="2" width="12" height="18" rx="3" fill="url(#bl)"/><rect x="-6" y="-8" width="12" height="28" rx="3" fill="url(#gr)"/><rect x="12" y="-20" width="12" height="40" rx="3" fill="url(#gd)"/><path d="M-26 -6 L-8 -16 L6 -8 L24 -28" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M14 -28h11v11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>',
  coinup: '<g filter="url(#sh)"><circle cx="0" cy="2" r="22" fill="#0A1230" stroke="url(#gd)" stroke-width="3"/><image href="logo.png" x="-17" y="-15" width="34" height="34"/><path d="M14 -16 l8 -10 l8 10 h-5 v10 h-6 v-10z" fill="url(#gr)" stroke="#fff" stroke-opacity=".7"/></g>',
  gem: '<g filter="url(#sh)"><path d="M-14 -16h28l14 14-28 30-28-30z" fill="url(#dm)"/><path d="M-28 -2h56M-14 -16l8 14 6 30M14 -16l-8 14-6 30M-6 -2l6-14 6 14" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1.5"/><path d="M22 -24l2-6 2 6 6 2-6 2-2 6-2-6-6-2z" fill="#FFF1B8"/></g>',
  lock: '<g filter="url(#sh)"><path d="M-12 -4v-8a12 12 0 0 1 24 0v8" fill="none" stroke="url(#sv)" stroke-width="6" stroke-linecap="round"/><rect x="-20" y="-4" width="40" height="30" rx="7" fill="url(#gd)"/><circle cx="0" cy="8" r="4.5" fill="#6B4309"/><rect x="-1.8" y="10" width="3.6" height="9" rx="1.5" fill="#6B4309"/></g>',
  scale: '<g filter="url(#sh)"><rect x="-2" y="-22" width="4" height="46" rx="2" fill="url(#gd)"/><rect x="-14" y="22" width="28" height="5" rx="2.5" fill="url(#gd)"/><path d="M-26 -14h52" stroke="url(#gd)" stroke-width="4" stroke-linecap="round"/><path d="M-26 -14l-8 18h16zM26 -14l-8 18h16z" fill="none" stroke="url(#sv)" stroke-width="2"/><path d="M-34 4a8 5 0 0 0 16 0zM18 4a8 5 0 0 0 16 0z" fill="url(#gd2)"/></g>',
  vault: '<g filter="url(#sh)"><rect x="-26" y="-22" width="52" height="46" rx="8" fill="url(#sv)"/><rect x="-21" y="-17" width="42" height="36" rx="5" fill="#2A3566"/><circle cx="0" cy="1" r="12" fill="url(#gd)"/><circle cx="0" cy="1" r="5" fill="#6B4309"/><path d="M0 -10v6M0 6v6M-10 1h6M4 1h6" stroke="#6B4309" stroke-width="2"/><rect x="-18" y="24" width="8" height="5" fill="#8C95B8"/><rect x="10" y="24" width="8" height="5" fill="#8C95B8"/></g>',
  search: '<g filter="url(#sh)"><circle cx="-4" cy="-4" r="16" fill="#14306B" stroke="url(#gd)" stroke-width="5"/><path d="M-12 -4l-4 4 4 4M4 -4l4 4-4 4" fill="none" stroke="#9BF2C9" stroke-width="2.4" stroke-linecap="round"/><path d="M8 8l16 16" stroke="url(#gd)" stroke-width="7" stroke-linecap="round"/></g>',
  shield: '<g filter="url(#sh)"><path d="M0 -26l24 8v14c0 14-10 24-24 30C-14 20-24 10-24 -4v-14z" fill="url(#gd)"/><path d="M-9 0l7 7 13-14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>',
  doc: '<g filter="url(#sh)"><rect x="-18" y="-24" width="36" height="48" rx="6" fill="url(#sv)"/><path d="M-10 -12h20M-10 -4h20M-10 4h12" stroke="#3B4DA8" stroke-width="3" stroke-linecap="round"/><circle cx="12" cy="14" r="8" fill="url(#gd)"/><path d="M8 14l3 3 5-6" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g>',
  warn: '<g filter="url(#sh)"><path d="M0 -24l26 46H-26z" fill="url(#gd)"/><rect x="-2.5" y="-8" width="5" height="16" rx="2" fill="#6B4309"/><circle cx="0" cy="14" r="3" fill="#6B4309"/></g>',
  crown: '<g filter="url(#sh)"><path d="M-24 14l-4-26 14 12 14-20 14 20 14-12-4 26z" fill="url(#gd)"/><rect x="-24" y="14" width="48" height="6" rx="2" fill="url(#gd2)"/></g>',
  cap: '<g filter="url(#sh)"><rect x="-26" y="-6" width="52" height="14" rx="7" fill="#1B2A63"/><rect x="-26" y="-6" width="40" height="14" rx="7" fill="url(#gr)"/><path d="M-26 -18h6M-6 -18h6M14 -18h6" stroke="#8C95B8" stroke-width="2"/><text x="0" y="-22" font-size="11" font-weight="800" fill="#FFE9A3" text-anchor="middle">200%</text></g>',
};
const ill = (k, sz, bg) => `<svg viewBox="-36 -36 72 72" width="${sz || 56}" height="${sz || 56}" class="ill">${ILL[k]}</svg>`;

// ---------- 首页（没连钱包）：一页显示完
function landing() {
  if (!BULL) return landingOld();
  const d = S.d, pool = d.rBnb ? num(d.rBnb, 2) : '…';
  const burned = d.burned !== undefined ? num(d.burned, 0) : '…';
  const s = priceSeries('1d');
  const tiles = [['lock', 'info_admin', 'tile1h', 'tile1p'], ['scale', 'info_same', 'tile2h', 'tile2p'], ['vault', 'info_lock', 'tile3h', 'tile3p'], ['search', 'info_open', 'tile4h', 'tile4p']];
  return `<div class="land-title">${t('land_t1')}<br><span class="gold">${t('land_t2')}</span></div>
    <div class="lstats"><div><b>${pool} BNB</b><span>${t('land_pool')}</span></div><div><b>${burned}</b><span>${t('land_burn')}</span></div><div><b>${fmtPrice(s.cur)}</b><span>${t('land_price')} (U)</span></div></div>
    <div class="card pc" style="padding:10px 12px">${chartSvg(370, 90, s.pts, 'lpg')}</div>
    <div class="ltiles">${tiles.map(([ic, k, h, p]) => `<div class="card ltile" data-act="sub" data-v="${k}">${ill(ic, 52)}<b>${t(h)}</b><span>${t(p)}</span></div>`).join('')}</div>
    ${S.account ? '' : (configured ? `<button class="btn gold big" data-act="connect" ${S.connecting ? 'disabled' : ''}>${S.connecting ? t('connecting') : t('land_enter')}</button>` : `<div class="warn">${t('not_ready')}</div>`)}
    <div class="xs muted center" style="text-align:center">${t('land_foot')}</div>`;
}

// ---------- 规则目录
function pageRules() {
  if (!BULL) return pageRulesOld();
  if (S.sub) return subPage(S.sub);
  const items = [['coins', 'split', 'rd1h', 'rd1p'], ['people', 'bonus', 'rd2h', 'rd2p'], ['crown', 'leader', 'rd3h', 'rd3p'], ['gem', 'div', 'rd4h', 'rd4p'], ['cap', 'cap', 'rd5h', 'rd5p'], ['warn', 'risk', 'rd6h', 'rd6p'], ['doc', 'verify', 'rd7h', 'rd7p']];
  return `<div class="h2">${t('rules_title')}</div>` + items.map(([ic, k, h, p], i) => `<div class="card rlink ${k === 'verify' ? 'gold-b' : ''}" data-act="sub" data-v="${k}"><div class="feat">${ill(ic, 54)}<div style="flex:1"><b>${t(h)}</b><p>${t(p)}</p></div><span class="go">›</span></div></div>`).join('')
    + `<div class="xs muted center" style="text-align:center">${BRAND} DApp ${VERSION}</div>`;
}
const back = (to) => `<div class="backlink" data-act="${to ? 'sub' : 'subback'}" ${to ? `data-v="${to}"` : ''}>‹ ${t(to ? 'rd7h' : 'back')}</div>`;
function donut() {
  const parts = [['#F5C542', 39], ['#F4F6FF', 1], ['#5EEAA8', 10], ['#4DA3FF', 20], ['#B07CFF', 21], ['#FF8FA3', 9]];
  let acc = 0; const stops = parts.map(([c, p]) => { const a = acc; acc += p; return `${c} ${a}% ${acc}%`; }).join(',');
  return `<div class="donut" style="background:conic-gradient(${stops})"><div class="dhole"><b>100 U</b><span>${t('split_ratio')}</span></div></div>`;
}
function loopSvg() {
  const cx = 190, cy = 172, R = 112, nodes = [['coins', 'loop1'], ['people', 'loop2'], ['bars', 'loop3'], ['coinup', 'loop4'], ['gem', 'loop5']];
  const P = nodes.map((_, i) => { const a = (-90 + 72 * i) * Math.PI / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a), -90 + 72 * i]; });
  let o = `<svg viewBox="0 0 380 350" width="100%"><circle cx="${cx}" cy="${cy}" r="165" fill="rgba(245,197,66,.10)"/><g class="spin"><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(245,197,66,.35)" stroke-width="1.5" stroke-dasharray="3 6"/></g>`;
  for (let i = 0; i < 5; i++) {
    const a1 = (P[i][2] + 17) * Math.PI / 180, a2 = (P[(i + 1) % 5][2] - 17 + (i === 4 ? 360 : 0)) * Math.PI / 180;
    o += `<path d="M${(cx + R * Math.cos(a1)).toFixed(1)} ${(cy + R * Math.sin(a1)).toFixed(1)} A${R} ${R} 0 0 1 ${(cx + R * Math.cos(a2)).toFixed(1)} ${(cy + R * Math.sin(a2)).toFixed(1)}" fill="none" stroke="#F5C542" stroke-width="3" stroke-linecap="round" marker-end="url(#ar)" class="flow"/>`;
  }
  o += `<circle cx="${cx}" cy="${cy}" r="46" fill="#05140D" stroke="#F5C542" stroke-width="2"/><image href="logo.png" x="${cx - 42}" y="${cy - 42}" width="84" height="84"/>`;
  P.forEach(([x, y, ang], i) => {
    o += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="34" fill="#0B2418" stroke="rgba(245,197,66,.55)" stroke-width="1.5"/><g transform="scale(.8)">${ILL[nodes[i][0]]}</g></g>`;
    const ty = i === 0 ? y - 40 : i === 4 ? y - 42 : y + 50, tx = i === 4 ? x + 6 : x;
    o += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" font-size="13" fill="#F5E9B8" font-weight="700">${esc(t(nodes[i][1]))}</text>`;
  });
  return o + '</svg>';
}
const step = (n, txt) => `<div class="stp"><i>${n}</i><div>${txt}</div></div>`;
function subPage(k) {
  const H = (h) => back() + `<div class="h2">${t(h)}</div>`;
  if (k === 'split') {
    const rows = [['#F5C542', 'lg1', 39], ['#F4F6FF', 'lg2', 1], ['#5EEAA8', 'lg3', 10], ['#4DA3FF', 'lg4', 20], ['#B07CFF', 'lg5', 21], ['#FF8FA3', 'lg6', 9]];
    return H('rd1h') + `<div class="card"><div class="dwrap">${donut()}<div class="dleg">${rows.map(([c, kk, p]) => `<div class="row"><span><em class="dot" style="background:${c}"></em>${t(kk)}</span><b>${p} U</b></div>`).join('')}</div></div>
      <div class="muted sm" style="line-height:1.7">${t('split_daily')}</div></div>
      <div class="card"><div class="h3">${t('why_h')}</div><div class="sub2">${t('why_p')}</div>${loopSvg()}</div>`;
  }
  if (k === 'bonus') {
    const pot = S.d.potNow === undefined ? '…' : num(S.d.potNow);
    const ppl = (n) => Array.from({ length: n }, (_, i) => `<span class="person"><b>${i + 1}</b></span>`).join('');
    return H('rd2h') + `<div class="card"><div class="h3">${t('bn_h')}</div>${step(1, t('bn_1'))}${step(2, t('bn_2'))}${step(3, t('bn_3'))}</div>
      <div class="card"><div class="h3">${t('bn_ex')}</div><div class="exrow">${ppl(3)}<span class="arrow">→</span><span class="share">${t('bn_share1')}</span></div><div class="exrow">${ppl(3).replace(/>(\d)</g, (m, n) => `>${+n + 3}<`)}<span class="arrow">→</span><span class="share">${t('bn_share2')}</span></div>
      <div class="muted sm" style="line-height:1.7">${t('bn_note')}</div></div>
      <div class="card"><div class="row"><span class="muted">${t('home_pot')}</span><span class="big-n m">${pot} <small>U</small></span></div></div>`;
  }
  if (k === 'leader') {
    const lv = [['5%', 28, 'ld1'], ['10%', 44, 'ld2'], ['11%', 58, ''], ['12%', 72, ''], ['···', 0, ''], ['20%', 118, 'ld3']];
    return H('rd3h') + `<div class="sub2" style="margin-bottom:8px">${t('ld_intro')}</div>
      <div class="card"><div class="h3">${t('ld_stairs')}</div><div class="stairs">${lv.map(([p, h, l], i) => p === '···' ? '<div class="dots">···</div>' : `<div class="stair"><span class="pc">${p}</span><div class="bx ${i === 5 ? 'top' : ''}" style="height:${h}px">${i === 5 ? '<svg viewBox="-30 -26 60 50" width="30" height="26">' + ILL.crown + '</svg>' : ''}</div><span class="sl">${t('ld_stage', { n: i === 5 ? '12+' : i + 1 })}</span></div>`).join('')}</div></div>
      <div class="card"><div class="row"><span>${t('ld_s1')}</span></div><div class="row"><span>${t('ld_s2')}</span></div><div class="row"><span>${t('ld_s3')}</span></div><div class="row"><span>${t('ld_s4')}</span></div><div class="muted sm">${t('ld_alone')}</div></div>
      <div class="card"><div class="h3">${t('ld_time_h')}</div><div class="sub2">${t('ld_time')}</div></div>`;
  }
  if (k === 'div') {
    const c = [['coins', 'dv1h', 'dv1p'], ['gem', 'dv2h', 'dv2p'], ['shield', 'dv3h', 'dv3p']];
    return H('rd4h') + `<div class="sub2" style="margin-bottom:8px">${t('dv_intro')}</div>` + c.map(([ic, h, p]) => `<div class="card"><div class="feat">${ill(ic, 56)}<div><b>${t(h)}</b><p>${t(p)}</p></div></div></div>`).join('') + `<div class="card"><div class="muted sm" style="line-height:1.7">${t('dv_other')}</div></div>`;
  }
  if (k === 'cap') {
    return H('rd5h') + `<div class="card"><div class="h3">${t('cp_h')}</div><div class="capbar"><i style="width:50%"></i><span>${t('cp_in')}</span><span class="r">${t('cp_out')}</span></div><div class="muted sm" style="line-height:1.7">${t('cp_count')}</div></div>
      <div class="card"><div class="h3">${t('cp_split_h')}</div><div class="capbar two"><i style="width:70%"></i><span>${t('cp_70')}</span><span class="r">${t('cp_30')}</span></div><div class="muted sm" style="line-height:1.7">${t('cp_split_p')}</div></div>
      <div class="card"><div class="h3">${t('r10h')}</div><div class="flow3"><div>${t('cp_f1')}</div><span>→</span><div>${t('cp_f2')}</div><span>→</span><div>${t('cp_f3')}</div></div></div>`;
  }
  if (k === 'risk') {
    return H('rd6h') + `<div class="card"><div class="feat">${ill('warn', 56)}<div class="sub2">${t('rk_1')}<br>${t('rk_2')}<br>${t('rk_3')}<br>${t('rk_4')}</div></div></div><div class="card"><div class="sub2">${t('rk_5')}</div></div><div class="card gold-b"><div class="sub2"><b class="gold">${t('rk_6h')}</b><br>${t('rk_6')}</div></div><div class="card gold-b"><div class="sub2"><b class="gold">${t('rk_7h')}</b><br>${t('rk_7')}<br><br>${t('rk_8')}<br>${t('rk_9')}</div></div>`;
  }
  if (k === 'verify') {
    const L = [['token', 'cn_token'], ['entry', 'cn_entry'], ['ledger', 'cn_ledger'], ['factory', 'cn_factory'], ['leader', 'cn_leader'], ['bonus', 'cn_bonus'], ['dist', 'cn_dist'], ['lock', 'cn_lock'], ['lpm', 'cn_lpm'], ['nodes', 'cn_nodes'], ['guard', 'cn_guard'], ['swap', 'cn_swap'], ['pair', 'cn_pair']].filter(([a]) => A[a]);
    return H('rd7h') + `<div class="sub2" style="margin-bottom:8px">${t('vf_intro')}</div><div class="btn dark" data-act="sub" data-v="how" style="margin-bottom:10px">${t('vf_how')} ›</div>`
      + L.map(([a, n]) => `<div class="card"><div class="row"><b>${t(n)}</b><span class="teal sm">${t('vf_open')} ✓</span></div><div class="xs muted" style="word-break:break-all">${esc(A[a])}</div><a class="btn gold" target="_blank" rel="noopener" href="${NET.explorer}/address/${esc(A[a])}#code" style="text-align:center;text-decoration:none">${t('vf_view')}</a></div>`).join('');
  }
  if (k === 'how') {
    return back('verify') + `<div class="h2">${t('hw_h')}</div><div class="card">${step(1, `<b>${t('hw_1h')}</b><div class="muted sm">${t('hw_1p')}</div>`)}<div class="shot">${ill('search', 70)}</div></div>
      <div class="card">${step(2, `<b>${t('hw_2h')}</b><div class="muted sm">${t('hw_2p')}</div>`)}<div class="shot"><span class="tabs3"><i>Code</i><i class="on">Read Contract</i><i>Write Contract</i></span></div></div>
      <div class="card">${step(3, `<b>${t('hw_3h')}</b><div class="muted sm">${t('hw_3p')}</div>`)}<div class="shot"><span class="tabs3"><i>Code</i><i>Read Contract</i><i class="on">Write Contract</i></span></div></div>
      <a class="btn gold big" target="_blank" rel="noopener" href="${NET.explorer}/address/${esc(A.token)}#readContract" style="text-align:center;text-decoration:none">${t('vf_view')}</a>`;
  }
  const info = { info_admin: ['lock', 'tile1h', 'in_admin'], info_same: ['scale', 'tile2h', 'in_same'], info_lock: ['vault', 'tile3h', 'in_lock'], info_open: ['search', 'tile4h', 'in_open'], info_dapp: ['shield', 'in_dapp_h', 'in_dapp'] }[k];
  if (info) {
    return H(info[1]) + `<div class="card center" style="align-items:center">${ill(info[0], 110)}<div class="sub2" style="text-align:center">${t(info[2])}</div></div>`
      + (k === 'info_admin' ? `<div class="btn dark" data-act="sub" data-v="how">${t('vf_how')} ›</div>` : k === 'info_open' ? `<div class="btn gold" data-act="sub" data-v="verify">${t('rd7h')} ›</div>` : `<div class="btn dark" data-act="sub" data-v="info_dapp">${t('in_dapp_h')} ›</div>`);
  }
  return '';
}

// ---------- 确认推荐人（弹窗）
function regModalHtml() {
  if (!(BULL && S.account && S.ready && S.d.m && !S.d.m.registered && S.regModal !== false)) return '';
  const r = getRef();
  return `<div class="modal"><div class="sheet" style="gap:10px"><div style="text-align:center">${ill('people', 70)}</div><div class="h3">${t('rg_h')}</div>
    ${r ? `<div class="muted sm">${t('rg_ref')}</div><div class="addrbox">${esc(r)}</div>` : `<div class="muted sm">${t('rg_noref')}</div><input id="refin" class="refin" placeholder="0x…" autocomplete="off"><div class="xs warn">${t('rg_warn_none')}</div>`}
    <div class="muted sm" style="line-height:1.6">${t('rg_note')}</div><div id="rgerr" class="xs warn"></div>
    <button class="btn gold big" data-act="regconfirm">${t('rg_confirm')}</button><button class="btn dark" data-act="regclose" style="margin-top:6px">${t('later')}</button></div></div>`;
}
async function regConfirm() {
  const inp = document.getElementById('refin'), err = document.getElementById('rgerr');
  let sp = ZERO;
  if (inp && inp.value.trim()) {
    const v = inp.value.trim();
    if (!ethers.isAddress(v)) { if (err) err.textContent = t('rg_bad'); return; }
    const a = ethers.getAddress(v);
    if (a.toLowerCase() === S.account.toLowerCase()) { if (err) err.textContent = t('rg_bad'); return; }
    const m = await safe(R.ledger.members(a), null);
    if (!m || !m.registered) { if (err) err.textContent = t('rg_notmember'); return; }
    sp = a;
  } else if (!inp) {
    const r = await validRef();
    if (!r) { S.regNoValid = true; try { localStorage.removeItem(PFX + 'ref'); } catch (e) {} S.regModal = true; render(); return toast(t('rg_notmember'), 'err'); }
    sp = r;
  }
  if (!(await runTx(() => W.entry.register(sp), 'Register'))) return;
  S.regModal = false; await refresh(); render();
}
function needReg() {
  if (BULL && S.account && S.d.m && !S.d.m.registered) { S.regModal = true; render(); toast(t('rg_first'), 'err'); return true; }
  return false;
}

function landingOld() {
  const f = [['◎', 'f1h', 'f1p'], ['◆', 'f2h', 'f2p'], ['★', 'f3h', 'f3p'], ['▲', 'f4h', 'f4p']];
  return `<div class="hero-top"><img src="logo.png" alt="${BRAND}" class="hero-ring"><div class="word3d" style="font-size:54px">${BRAND.toUpperCase()}</div><div class="tag">${t('hero_tag')}</div></div>`
    + f.map(([ic, h, p]) => `<div class="card"><div class="feat"><div class="ic">${ic}</div><div><b>${t(h)}</b><p>${t(p)}</p></div></div></div>`).join('') + connectCard();
}

if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', boot); else boot();
})();
