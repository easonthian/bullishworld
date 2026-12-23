/* BULLISH WORLD — 页面接合约（host）。
 * ChatGPT 做的页面（ui.js）只负责显示；这里负责：连钱包、读链上数据填进页面、按钮对应的链上操作。
 * 链上读写逻辑在 engine.js（和之前测试过的一样）。没有后端，没有私钥。 */
(function () {
'use strict';
const UI = window.BullishUI;
if (!UI) return;
const PAGE = document.body.dataset.page || '';
let E = null;           // engine（window.__app）
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const SHORT = (a) => (a ? a.slice(0, 6) + '…' + a.slice(-4) : '—');
const WEEK_NEED = 50n * 10n ** 18n;

// ------------------------------------------------------------------ 小工具
const fmt = (w, dp) => (w == null ? null : E.num(w, dp));
const unitsU = (w) => Number(E.ethers.formatUnits(w || 0n, 18));
function dateStr(sec) { const d = new Date(sec * 1000); const p = (n) => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
function timeStr(sec) { const d = new Date(sec * 1000); const p = (n) => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); }
const OLD_LANGS = ['zh', 'tw', 'en', 'ms', 'hi', 'vi', 'th', 'ja', 'ko', 'id'];
function syncLang() { try { const l = UI.getLanguage(); E.S.lang = OLD_LANGS.includes(l) ? l : 'en'; } catch (e) {} }

// ------------------------------------------------------------------ 提示条
let toastBox = null;
function drawToasts(list) {
  if (!toastBox) {
    toastBox = document.createElement('div');
    toastBox.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:96px;z-index:99999;display:flex;flex-direction:column;gap:8px;max-width:92vw;pointer-events:none';
    document.body.appendChild(toastBox);
  }
  toastBox.innerHTML = '';
  list.forEach((x) => {
    const d = document.createElement('div');
    const bad = x.kind === 'err', ok = x.kind === 'ok';
    d.style.cssText = 'padding:10px 16px;border-radius:12px;font-size:14px;line-height:1.4;color:#fff;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.45);border:1px solid ' + (bad ? '#e5534b' : ok ? '#3fb27f' : '#c9a24a') + ';background:' + (bad ? 'rgba(90,20,20,.95)' : ok ? 'rgba(12,60,40,.95)' : 'rgba(20,24,16,.95)');
    d.textContent = x.msg; toastBox.appendChild(d);
  });
}
window.__onToast = drawToasts;

// ------------------------------------------------------------------ 团队数据（读注册事件，本地缓存）
window.__team = null;
const TEAM = { regs: null, kids: {}, loading: false, direct: [], total: 0, volume: null, leaders: [], weekVol: {} };
async function loadRegs() {
  const { NET, R, rp, safe } = { NET: E.NET, R: E.R(), rp: E.rp(), safe: E.safe };
  const key = 'bw_team_' + parseInt(NET.chainIdHex, 16) + '_' + E.A.ledger;
  let cache = { last: NET.startBlock - 1, regs: [] };
  try { const c = JSON.parse(localStorage.getItem(key) || 'null'); if (c && c.regs) cache = c; } catch (e) {}
  const head = await rp.getBlockNumber();
  const jobs = [];
  for (let f = cache.last + 1; f <= head; f += 20000) jobs.push([f, Math.min(head, f + 19999)]);
  const getL = async (a, b, depth) => {
    try { return await R.ledger.queryFilter(R.ledger.filters.Registered(), a, b); }
    catch (e) {
      if (b - a < 1500 || depth > 5) throw e;
      const m = Math.floor((a + b) / 2);
      return (await getL(a, m, depth + 1)).concat(await getL(m + 1, b, depth + 1));
    }
  };
  const out = [];
  for (let i = 0; i < jobs.length; i += 4) {
    let part;
    try { part = await Promise.all(jobs.slice(i, i + 4).map((j) => getL(j[0], j[1], 0))); } catch (e) { return false; }
    part.forEach((p) => p.forEach((l) => out.push([l.args.user, l.args.sponsor])));
  }
  cache.regs = cache.regs.concat(out); cache.last = head;
  try { localStorage.setItem(key, JSON.stringify(cache)); } catch (e) {}
  TEAM.regs = cache.regs; TEAM.kids = {};
  cache.regs.forEach(([u, s]) => { (TEAM.kids[s] = TEAM.kids[s] || []).push(u); });
  return true;
}
async function loadTeamData() {
  if (TEAM.loading) return; TEAM.loading = true;
  try {
    if (!(await loadRegs())) return;
    const S = E.S, me = S.account, R = E.R(), safe = E.safe;
    if (!me) { push(); return; }
    const direct = TEAM.kids[me] || [];
    const seen = new Set([me]); const q = [me]; const all = [];
    while (q.length) { const x = q.shift(); (TEAM.kids[x] || []).forEach((c) => { if (!seen.has(c)) { seen.add(c); all.push(c); q.push(c); } }); }
    TEAM.total = all.length;
    const period = S.d.month || 0;
    const dm = await Promise.all(direct.map((u) => safe(R.ledger.members(u), null)));
    const wv = await Promise.all(direct.map((u) => (E.PROMO ? safe(R.bonus.weekBought(period, u), 0n) : Promise.resolve(0n))));
    TEAM.direct = direct.map((u, i) => ({ u, bought: !!(dm[i] && dm[i].hasBought), week: wv[i] }));
    // 团队累计业绩 = 团队每个人累计投入
    let vol = 0n;
    for (let i = 0; i < all.length; i += 20) {
      const ms = await Promise.all(all.slice(i, i + 20).map((u) => safe(R.ledger.members(u), null)));
      ms.forEach((m) => { if (m) vol += m.invested; });
    }
    TEAM.volume = vol;
    // 直推里的领导
    const ls = await Promise.all(direct.map((u) => safe(R.leader.leaders(u), null)));
    TEAM.leaders = direct.map((u, i) => ({ u, info: ls[i] })).filter((x) => x.info && x.info.active);
  } finally { TEAM.loading = false; }
  push();
}
window.__team = TEAM;
async function loadMembersOnly() { try { if (await loadRegs()) push(); } catch (e) {} }

// ------------------------------------------------------------------ 把链上数据填进页面
function sumHist(kind, idx) {
  const h = E.S.hist; if (!h || !h.rows) return null;
  let s = 0n;
  h.rows.forEach((r) => { const [k] = r.k.split(':'); if (k === 'dist' && r.a[0] === kind) s += BigInt(r.a[idx]); });
  return s;
}
function histBonusTotal() {
  const h = E.S.hist; if (!h || !h.rows) return null;
  let s = 0n; h.rows.forEach((r) => { if (r.k.startsWith('bonus:')) s += BigInt(r.a[2]); }); return s;
}
let lastQuoteFail = false;
function compute() {
  const S = E.S, d = S.d || {}, v = {};
  const has = !!S.account;
  v['my-address'] = has ? S.account : null;
  // 公共数据
  const price = E.curPriceU();
  v['price'] = price ? E.fmtPrice(price) : null;
  try { const ps = E.priceSeries('1d'); v['price-change'] = price ? (ps.chg >= 0 ? '+' : '') + ps.chg.toFixed(2) + '%' : null; } catch (e) {}
  v['pool-bnb'] = d.rBnb != null ? fmt(d.rBnb, 4) : null;
  v['burned'] = d.burned != null ? fmt(d.burned, 0) : null;
  v['members'] = TEAM.regs ? String(TEAM.regs.length) : null;
  v['week-pot'] = d.potNow != null ? fmt(d.potNow, 2) : null;
  if (!has) return v;
  const m = d.m;
  v['my-balance-usdt'] = d.usdtBal != null ? fmt(d.usdtBal, 2) : null;
  v['my-balance-bnb'] = d.bnbBal != null ? fmt(d.bnbBal, 4) : null;
  v['my-referrer'] = d.sponsor && d.sponsor !== E.ZERO ? d.sponsor : (E.getRef() || null);
  if (m) {
    const inv = m.invested, inc = m.income, cap = inv * 2n;
    v['my-invest'] = fmt(inv, 2); v['my-income'] = fmt(inc, 2);
    v['my-cap-left'] = fmt(cap > inc ? cap - inc : 0n, 2);
    v['my-cap-progress'] = cap > 0n ? Math.min(100, Number((inc * 10000n) / cap) / 100) : 0;
  }
  v['my-reinvest-balance'] = d.reinv != null ? fmt(d.reinv, 2) : null;
  const orders = E.liveOrders();
  const tokOrders = orders.reduce((a, o) => a + o.tracked, 0n);
  v['my-token'] = fmt(tokOrders, 0);
  v['order-token'] = orders.length ? fmt(tokOrders, 0) : null;
  v['order-value'] = orders.length && d.tokU ? fmt(d.tokU(tokOrders), 2) : null;
  v['order-day'] = orders.length ? Math.max(...orders.map((o) => o.days)) + ' / 365' : null;
  const lk = (d.locks || []).filter((x) => !x.sold);
  v['my-locked-token'] = fmt(E.lockedTotal(d), 0);
  v['lock-unlock-date'] = lk.length ? dateStr(Math.min(...lk.map((x) => x.unlockAt))) : null;
  v['lp-value'] = d.lpVal != null ? fmt(d.lpVal, 2) : null;
  v['my-assets-total'] = d.tokU ? fmt(E.assetsTotal(d).total, 2) : null;
  // 待领取
  v['hold-pending'] = fmt(d.pHold, 5); v['lp-pending'] = fmt(d.pLP, 5); v['node-pending'] = fmt(d.pNode, 5);
  v['total-pending'] = d.pHold != null ? fmt((d.pHold || 0n) + (d.pLP || 0n) + (d.pNode || 0n), 5) : null;
  v['bonus-pending'] = d.bonusTotal != null ? fmt(d.bonusTotal, 2) : null;
  // 节点
  const nodes = d.nodes || 0n;
  v['node-count'] = nodes != null ? String(nodes) : null;
  const capN = nodes * 300n * E.E18, usedN = d.nodeEarned || 0n;
  v['node-cap-total'] = fmt(capN, 0); v['node-cap-used'] = fmt(usedN, 2);
  v['node-progress'] = capN > 0n ? Math.min(100, Number((usedN * 10000n) / capN) / 100) : 0;
  const nc = sumHist('2', 2); v['node-claimed'] = nc != null ? fmt(nc, 5) : null;
  const q = Math.max(1, parseInt(E.S.nodeQty) || 1);
  v['node-order-cost'] = String(q * 100);
  // LP
  v['lp-invested'] = d.lpRec != null ? fmt(d.lpRec, 2) : null;
  const lc = sumHist('0', 2); v['lp-claimed'] = lc != null ? fmt(lc, 5) : null;
  v['lp-add-balance'] = lpAddBalance();
  // 团队
  v['my-code'] = S.account.slice(-8).toUpperCase();
  v['my-invite-link'] = location.origin + location.pathname.replace(/[^/]*$/, '') + '?ref=' + S.account;
  v['direct-count'] = String(TEAM.direct.length); v['team-count'] = String(TEAM.total);
  v['team-volume-total'] = TEAM.volume != null ? fmt(TEAM.volume, 2) : null;
  const bt = histBonusTotal(); v['team-bonus-total'] = bt != null ? fmt(bt, 2) : null;
  const refs = d.refsNow || 0;
  v['week-qualified'] = String(refs); v['week-shares'] = String(Math.floor(refs / 3));
  v['week-qualified-left'] = String(3 - (refs % 3));
  v['week-qualified-progress'] = refs > 0 && refs % 3 === 0 ? 100 : ((refs % 3) / 3) * 100;
  v['direct-leader-count'] = String(TEAM.leaders.length);
  // 领导
  const ld = d.ld;
  if (ld && ld.info) {
    const i = ld.info, size = ld.size || 0n;
    v['leader-claimable'] = fmt(ld.claimable, 2); v['leader-earned-total'] = fmt(i.earned, 2); v['leader-reserved'] = fmt(i.reserved, 2);
    v['leader-stage'] = i.active ? String(Number(i.stage) + 1) : '—';
    v['leader-rate'] = i.active ? (Number(ld.rate) / 100).toFixed(0) + '%' : null;
    v['leader-stage-target'] = fmt(size, 0); v['leader-stage-volume'] = fmt(i.progress, 2);
    v['leader-stage-progress'] = size > 0n ? Math.min(100, Number((i.progress * 10000n) / size) / 100) : 0;
    v['leader-stage-estimate'] = size > 0n ? fmt((size * ld.rate) / 10000n, 2) : null;
    const left = i.active ? Math.max(0, Math.ceil((Number(i.expiry) - E.nowChain()) / 86400)) : null;
    v['leader-days-left'] = left == null ? null : String(left);
    v['leader-performance-owner'] = ld.owner && ld.owner !== E.ZERO ? ld.owner : null;
  }
  // 买币页
  const amt = parseFloat(E.S.buyAmt) || 0;
  if (amt >= 1 && Math.floor(amt) === amt) {
    const p = (x) => (amt * x) / 100;
    v['buy-amount-view'] = String(amt); v['buy-allocation-daily'] = String(p(39)); v['buy-allocation-locked'] = String(p(1));
    v['buy-allocation-direct'] = String(p(10)); v['buy-allocation-active'] = String(p(20));
    v['buy-allocation-leader'] = String(p(21)); v['buy-allocation-promotion'] = String(p(9));
  }
  return v;
}
function lpAddBalance() {
  const d = E.S.d; if (!d) return null;
  return E.S.lpUseUsdt ? (d.usdtBal != null ? fmt(d.usdtBal, 2) : null) : (d.bnbBal != null ? fmt(d.bnbBal, 4) : null);
}

function renderLists() {
  const S = E.S, d = S.d || {};
  // 订单（P03）
  const ol = $('[data-list="orders"]'), ot = $('#order-template');
  if (ol && ot) {
    ol.replaceChildren();
    E.liveOrders().forEach((o) => {
      const node = ot.content.firstElementChild.cloneNode(true);
      const val = d.tokU ? E.num(d.tokU(o.tracked), 2) : null;
      UI.hydrate(node, { 'order-id': '#' + o.n, 'order-day': o.days + ' / 365', 'order-token': E.num(o.tracked, 0), 'order-value': val });
      const b = node.querySelector('[data-action="sell"]'); if (b) { b.dataset.order = o.addr; b.dataset.disabled = o.tracked > 0n ? 'false' : 'true'; }
      ol.appendChild(node);
    });
    UI.setActionEnabled('sell', E.liveOrders().some((o) => o.tracked > 0n));
    UI.setActionEnabled('sell-all', E.liveOrders().some((o) => o.tracked > 0n));
  }
  // 直推（P07）
  const dl = $('[data-list="directs"]'), dt = $('#direct-template');
  if (dl && dt) {
    dl.replaceChildren();
    TEAM.direct.forEach((x) => {
      const node = dt.content.firstElementChild.cloneNode(true);
      UI.hydrate(node, { 'direct-address': x.u, 'direct-week-volume': E.num(x.week, 2), 'direct-status': x.week >= WEEK_NEED ? '✓' : '—' });
      dl.appendChild(node);
    });
  }
  const ll = $('[data-list="direct-leaders"]'), lt = $('#direct-leader-template');
  if (ll && lt) {
    ll.replaceChildren();
    TEAM.leaders.forEach((x) => {
      const node = lt.content.firstElementChild.cloneNode(true);
      UI.hydrate(node, { 'direct-leader-address': x.u, 'direct-leader-row-volume': E.num(x.info.progress, 2), 'direct-leader-row-reserved': E.num(x.info.reserved, 2), 'direct-leader-row-earned': E.num(x.info.earned, 2) });
      ll.appendChild(node);
    });
  }
}

// ------------------------------------------------------------------ 买币页输入检查（P04）
let buyChecking = 0;
async function checkBuy() {
  const S = E.S, d = S.d || {};
  const n = ++buyChecking;
  const amt = parseFloat(S.buyAmt) || 0;
  const whole = amt >= 1 && Math.floor(amt) === amt;
  if (!S.account || !whole) { UI.setActionEnabled('buy', false); UI.setActionEnabled('approve', false); push(); return; }
  const wei = E.ethers.parseUnits(String(amt), 18);
  const R = E.R();
  const [alw, w] = await Promise.all([E.safe(R.usdt.allowance(S.account, E.A.entry), 0n), E.amountsOut(wei / 100n, [E.A.usdt, E.A.wbnb])]);
  if (n !== buyChecking) return;
  if (w === null || !d.rToken || !d.rBnb) { UI.setState('quote-fail'); lastQuoteFail = true; push(); return; }
  if (lastQuoteFail) { UI.setState('idle'); lastQuoteFail = false; }
  const enough = (d.usdtBal || 0n) >= wei;
  UI.setActionEnabled('approve', enough && alw < wei);
  UI.setActionEnabled('buy', enough);
  push();
}
function setupBuyInput() {
  const inp = $('[data-input="buy-amount"]'); if (!inp) return;
  inp.addEventListener('input', () => { E.S.buyAmt = E.nn(inp.value); push(); clearTimeout(checkBuy.t); checkBuy.t = setTimeout(checkBuy, 250); });
}
// 节点数量（P05）
function setupNodeInput() {
  const inp = $('[data-input="node-quantity"]'); if (!inp) return;
  inp.addEventListener('input', () => { const q = Math.max(1, parseInt(inp.value) || 0); E.S.nodeQty = q; push(); const cost = BigInt(q) * 100n * E.E18; const ok = q >= 1 && cost <= (E.S.d.usdtBal || 0n); UI.setActionEnabled('buy-node', ok); });
}
// LP（P06）
let lpChecking = 0;
async function checkLp(which) {
  const S = E.S, d = S.d || {}; const n = ++lpChecking;
  if (!S.account) return;
  if (which === 'add') {
    const a = parseFloat(S.lpAmt) || 0;
    if (a <= 0) { UI.setActionEnabled('add-lp', false); return; }
    const wei = E.ethers.parseUnits(String(S.lpAmt), 18);
    const have = S.lpUseUsdt ? (d.usdtBal || 0n) : (d.bnbBal || 0n) - E.ethers.parseUnits('0.003', 18);
    const est = await E.lpEstUnits(wei, S.lpUseUsdt).catch(() => null);
    if (n !== lpChecking) return;
    if (est === null || !d.rToken) { UI.setState('quote-fail'); lastQuoteFail = true; return; }
    if (lastQuoteFail) { UI.setState('idle'); lastQuoteFail = false; }
    UI.setActionEnabled('add-lp', wei <= have);
  } else {
    const a = parseFloat(S.lpRemInput) || 0;
    const totU = E.lpTotU();
    const u = remUnitIsBnb ? a * Number(E.ethers.formatUnits(d.bnbPrice || 0n, 18)) : a;
    S.lpRemU = u > 0 ? String(u) : '';
    if (u <= 0 || totU <= 0 || u > totU + 1e-9) { UI.setBindings({ 'lp-estimated-bnb': null }); UI.setActionEnabled('remove-lp', false); return; }
    const out = E.remOutBnb(E.remBps());
    UI.setBindings({ 'lp-estimated-bnb': E.num(out, 5) });
    UI.setActionEnabled('remove-lp', true);
  }
}
let remUnitIsBnb = false;
function setupLpInputs() {
  const a = $('[data-input="lp-add-amount"]'), r = $('[data-input="lp-remove-amount"]');
  if (a) a.addEventListener('input', () => { E.S.lpAmt = E.nn(a.value); clearTimeout(checkLp.ta); checkLp.ta = setTimeout(() => checkLp('add'), 300); });
  if (r) r.addEventListener('input', () => { E.S.lpRemInput = E.nn(r.value); clearTimeout(checkLp.tr); checkLp.tr = setTimeout(() => checkLp('rem'), 300); });
  document.addEventListener('bullish:unit-change', (e) => {
    const { group, unit } = e.detail || {};
    if (group === 'lp-add-unit') { E.S.lpUseUsdt = unit === 'USDT'; push(); if (a) { a.value = ''; E.S.lpAmt = ''; } }
    if (group === 'lp-remove-unit') { remUnitIsBnb = unit === 'BNB'; if (r) { r.value = ''; E.S.lpRemInput = ''; E.S.lpRemU = ''; } }
  });
}

// ------------------------------------------------------------------ 推荐人确认（P02）
async function setupRegistration() {
  const inp = $('[data-input="referrer-address"]'); if (!inp) return;
  const S = E.S;
  const refresh = () => {
    const ref = E.getRef();
    const typed = inp.value.trim();
    if (typed) { UI.setRegistrationMode('confirm'); return; }
    if (ref) { UI.setRegistrationMode('confirm'); UI.setActionEnabled('register-confirm', !!S.account); return; }
    UI.setRegistrationMode('skip'); UI.setActionEnabled('register-skip', !!S.account);
  };
  inp.addEventListener('input', async () => {
    await new Promise((r) => setTimeout(r, 0)); // 等页面自己的输入处理先跑完
    const v = inp.value.trim(); UI.setRegistrationError('');
    if (!v) { refresh(); return; }
    UI.setRegistrationMode('confirm');
    if (!E.ethers.isAddress(v) || (S.account && v.toLowerCase() === S.account.toLowerCase())) { UI.setRegistrationError('invalid'); UI.setActionEnabled('register-confirm', false); return; }
    const m = await E.safe(E.R().ledger.members(E.ethers.getAddress(v)), null);
    if (inp.value.trim() !== v) return;
    if (!m || !m.registered) { UI.setRegistrationError('not-member'); UI.setActionEnabled('register-confirm', false); return; }
    UI.setActionEnabled('register-confirm', !!S.account);
  });
  window.__regRefresh = refresh; refresh();
}
async function doRegister(skip) {
  const S = E.S, inp = $('[data-input="referrer-address"]');
  let sp = E.ZERO;
  if (!skip) {
    const typed = inp && inp.value.trim();
    if (typed) {
      if (!E.ethers.isAddress(typed)) { UI.setRegistrationError('invalid'); return; }
      const a = E.ethers.getAddress(typed);
      const m = await E.safe(E.R().ledger.members(a), null);
      if (!m || !m.registered) { UI.setRegistrationError('not-member'); return; }
      sp = a;
    } else {
      const r = await E.validRef();
      if (!r) { UI.setRegistrationError('not-member'); return; }
      sp = r;
    }
  }
  UI.setState('pending');
  const ok = await E.runTx(() => E.W().entry.register(sp), 'Register');
  UI.setState(ok ? 'success' : 'error'); setTimeout(() => UI.setState('idle'), 1200);
  if (ok) { await E.refresh(); go('P03'); }
}

// ------------------------------------------------------------------ 页面跳转
function go(target) { try { UI.navigate(target); } catch (e) { location.href = target + '.html' + location.search; } }
function isRegistered() { const m = E.S.d && E.S.d.m; return !!(m && m.registered); }
let routed = false;
function routeAfterConnect() {
  const S = E.S; if (!S.account || !S.ready || routed) return;
  routed = true;
  const reg = isRegistered();
  if (PAGE === 'P01') return go(reg ? 'P03' : 'P02');
  if (!reg && !['P02', 'P09', 'P10', 'P11', 'P12', 'P13', 'P14', 'P15', 'P16', 'P17', 'P18', 'P19', 'P20', 'P21', 'P22'].includes(PAGE)) go('P02');
  else if (reg && PAGE === 'P02') go('P03');
}
// 需要先加入的操作：没加入就送去确认推荐人
function needJoin() { if (!isRegistered()) { go('P02'); return true; } return false; }

// ------------------------------------------------------------------ 历史记录（H01 / H02）
const KIND = (r) => {
  const [k, n] = r.k.split(':');
  if (k === 'ledger') return n === 'Invested' ? ['buy', 2, 'U'] : ['register', -1, ''];
  if (k === 'entryRef') return n === 'Bought' ? ['team', 5, 'U'] : ['reinvest', 1, 'U'];
  if (k === 'lpm') return n === 'LiquidityAdded' ? ['lp', 1, 'LP'] : ['lp', 2, 'BNB'];
  if (k === 'nodes') return ['node', 2, 'U'];
  if (k === 'dist') return ['dividend', 2, r.a[0] === '2' ? 'BNB' : 'BNB'];
  if (k === 'bonus') return ['claim', 2, 'U'];
  if (k === 'lock') return n === 'Locked' ? ['lock', 2, 'BULL'] : ['sell', 3, 'BNB'];
  if (k === 'order') return n === 'Bought' ? ['buy', 1, 'BULL'] : n === 'Sold' ? ['sell', 1, 'BNB'] : ['sell', 0, 'BULL'];
  return ['claim', -1, ''];
};
function histRows() {
  const h = E.S.hist; if (!h || !h.rows) return [];
  const out = [];
  h.rows.forEach((r) => {
    if (E.histText(r) == null) return;
    const [type, idx, unit] = KIND(r);
    let amount = '—';
    try { if (idx >= 0) amount = E.num(BigInt(r.a[idx]), unit === 'BNB' ? 5 : unit === 'BULL' ? 0 : 2) + ' ' + unit; } catch (e) {}
    const ts = (h.ts && h.ts[r.b]) || 0;
    out.push({ id: r.tx + ':' + r.i, type, amount, statusKey: 'ui_success', time: ts ? timeStr(ts) : '', timestamp: ts * 1000, hash: r.tx, text: E.histText(r) });
  });
  return out;
}
function pushHistory() {
  if (PAGE === 'H01') UI.setHistory(histRows());
  if (PAGE === 'H02') {
    const id = new URLSearchParams(location.search).get('record');
    const row = histRows().find((x) => x.id === id);
    if (row) UI.setRecord({ ...row, 'record-type': row.type }); else UI.setRecord(null);
  }
}

// ------------------------------------------------------------------ 合约地址页（P16）
function pushContracts() {
  if (PAGE !== 'P16') return;
  const A = E.A, ver = (window.APP_CONFIG && window.APP_CONFIG.verified) || {};
  const names = { token: 'token', pair: 'pair', guard: 'guard', swap: 'swap', ledger: 'ledger', dist: 'dist', factory: 'factory', bonus: 'bonus', leader: 'leader', lock: 'lock', entry: 'entry', lpm: 'lpm', nodes: 'nodes' };
  const snap = {}, bind = {};
  Object.keys(names).forEach((k) => { if (A[k]) { snap[k] = { address: A[k], verified: !!ver[k] }; bind['contract-' + k + '-address'] = A[k]; } });
  UI.setBindings(bind); UI.setContracts(snap);
}

// ------------------------------------------------------------------ 价格图（P01 / P03）
let range = '1d';
function pushChart() {
  if (!$('#chart-price')) return;
  try {
    const r = range === '1h' ? '1d' : range;
    const s = E.priceSeries(r);
    const pts = s.pts.map((p) => p[1]).filter((x) => Number.isFinite(x) && x >= 0);
    UI.renderPriceChart(pts.length >= 2 ? pts : []);
  } catch (e) {}
}
document.addEventListener('bullish:range-request', (e) => { const r = e.detail && e.detail.range; range = r === '7d' ? '7d' : r === '24h' || r === '1d' ? '1d' : r === '1h' ? '1h' : r === '30d' ? '30d' : 'all'; pushChart(); });

// ------------------------------------------------------------------ 推送到页面
let pushT = 0, lastSig = '';
function push() {
  if (!E) return;
  cancelAnimationFrame(pushT);
  pushT = requestAnimationFrame(() => {
    const S = E.S;
    syncLang();
    UI.setWalletConnected(!!S.account);
    const v = compute();
    UI.setBindings(v);
    renderLists();
    pushChart(); pushContracts(); pushHistory();
    if (S.account && S.ready) {
      const d = S.d, ld = d.ld;
      UI.setLeaderState(ld && ld.info && ld.info.active ? 'active' : 'eligible');
      // 按钮可用：只在有东西可领/可操作时打开
      UI.setActionEnabled('claim-all', (d.pLP > 0n || d.pHold > 0n || d.pNode > 0n || (d.bonusMonths || []).length > 0));
      UI.setActionEnabled('claim-lp', d.pLP > 0n); UI.setActionEnabled('claim-node', d.pNode > 0n);
      UI.setActionEnabled('claim-bonus', (d.bonusMonths || []).length > 0);
      UI.setActionEnabled('claim-leader', !!(ld && ld.claimable > 0n));
      UI.setActionEnabled('apply-leader', true);
      const reB = d.reinv || 0n; UI.setActionEnabled('reinvest', reB >= 50n * E.E18);
      const nowS = E.nowChain();
      UI.setActionEnabled('lock-sell', (d.locks || []).some((x) => !x.sold && x.unlockAt <= nowS));
      UI.setActionEnabled('buy-node', BigInt(Math.max(1, parseInt(E.S.nodeQty) || 1)) * 100n * E.E18 <= (d.usdtBal || 0n) && !!(d.m && d.m.registered));
    }
    if (typeof window.__regRefresh === 'function') window.__regRefresh();
    // 余额/授权数据刷新后，重新检查买币、LP 输入框里已填的数
    const sig = S.account + '|' + (S.d && S.d.usdtBal) + '|' + (S.d && S.d.bnbBal) + '|' + (S.d && S.d.rToken);
    if (sig !== lastSig) {
      lastSig = sig;
      if (PAGE === 'P04' && S.buyAmt) { clearTimeout(checkBuy.t); checkBuy.t = setTimeout(checkBuy, 100); }
      if (PAGE === 'P06') { if (S.lpAmt) setTimeout(() => checkLp('add'), 100); if (S.lpRemInput) setTimeout(() => checkLp('rem'), 100); }
    }
  });
}
window.__onRender = push;

// ------------------------------------------------------------------ 按钮
document.addEventListener('click', async (ev) => {
  const btn = ev.target.closest('button[data-action]'); if (!btn || btn.disabled || btn.getAttribute('aria-disabled') === 'true') return;
  const a = btn.dataset.action; const S = E.S;
  try {
    if (a === 'connect') { await E.connect(); if (S.account) { routed = false; routeAfterConnect(); } return; }
    if (!S.account) return;
    if (a === 'register-confirm') return doRegister(false);
    if (a === 'register-skip') return doRegister(true);
    if (['buy', 'approve', 'reinvest', 'buy-node', 'add-lp', 'apply-leader'].includes(a) && needJoin()) return;
    if (a === 'approve') {
      const wei = E.ethers.parseUnits(String(S.buyAmt || '0'), 18);
      if (wei > 0n) { await E.ensureAllowance(E.R().usdt, E.A.entry, wei); await E.refresh(); checkBuy(); }
      return;
    }
    if (a === 'buy') { await E.doBuy(); const i = $('[data-input="buy-amount"]'); if (i && !E.S.buyAmt) i.value = ''; checkBuy(); return; }
    if (a === 'reinvest') { const b = E.S.d.reinv || 0n; const whole = (b / E.E18) * E.E18; S.reAmt = E.fl3(whole); await E.doReinvest(); return; }
    if (a === 'sell') { S.sellPct = 100; S.sellUsdt = true; S.sellOnly = btn.dataset.order || null; await E.doSell(); S.sellOnly = null; return; }
    if (a === 'sell-all') { S.sellPct = 100; S.sellUsdt = true; S.sellOnly = null; await E.doSell(); return; }
    if (a === 'lock-sell') { const it = (S.d.locks || []).find((x) => !x.sold && x.unlockAt <= E.nowChain()); if (it) await E.doLockSell(it.id); return; }
    if (a === 'buy-node') { S.nodeQty = Math.max(1, parseInt(S.nodeQty) || 1); await E.doNode(); return; }
    if (a === 'claim-all') { await E.doClaimAll(); return; }
    if (a === 'claim-lp') { if (await E.runTx(() => E.W().dist.claimLP(), 'Claim LP')) await E.refresh(); return; }
    if (a === 'claim-node') { if (await E.runTx(() => E.W().dist.claimNode(), 'Claim NODE')) await E.refresh(); return; }
    if (a === 'claim-bonus') { const bm = S.d.bonusMonths || []; if (bm.length && (await E.runTx(() => E.W().bonus.claimMany(bm.map((b) => b.month)), 'Claim bonus'))) await E.refresh(); return; }
    if (a === 'claim-leader') { if (await E.runTx(() => E.W().leader.claim(), 'Claim leader commission')) await E.refresh(); return; }
    if (a === 'apply-leader') { if (await E.runTx(() => E.W().leader.applyLeader(), 'Apply leader')) { await E.refresh(); UI.setLeaderState('active'); } return; }
    if (a === 'add-lp') { await E.doLpAdd(); const i = $('[data-input="lp-add-amount"]'); if (i) i.value = ''; return; }
    if (a === 'remove-lp') { await E.doLpRemove(); const i = $('[data-input="lp-remove-amount"]'); if (i) i.value = ''; return; }
  } catch (e) { console.error(e); E.toast(String(e && e.message || e), 'err'); }
}, true);

// ------------------------------------------------------------------ 启动
function start() {
  E = window.__app;
  syncLang();
  setupBuyInput(); setupNodeInput(); setupLpInputs();
  if (PAGE === 'P02') setupRegistration();
  // ?ref=0x… 会被引擎存起来；这里不做别的
  loadMembersOnly();
  if ($('#chart-price')) { try { E.loadPriceHist(); } catch (e) {} }
  push();
  const iv = setInterval(() => {
    if (!E.S.ready) return;
    routeAfterConnect();
    if (!E.S.hist && E.S.account) {}
    if (E.S.account && !TEAM.regs && !TEAM.loading) loadTeamData();
    if (E.S.account && !TEAM.loaded && TEAM.regs) { TEAM.loaded = true; loadTeamData(); }
  }, 1500);
  // 团队页：数据准备好后刷新
  if (['P07', 'P08', 'P08A', 'P08B'].includes(PAGE)) setInterval(() => { if (E.S.account && E.S.ready) loadTeamData(); }, 60000);
}
window.__onReady = () => { start(); };
if (window.__engineReady) start();
})();
