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
const SHORT8 = (a) => (a && a.length > 20 ? a.slice(0, 8) + '…' + a.slice(-8) : a);
const SHORT = (a) => (a ? a.slice(0, 6) + '…' + a.slice(-4) : '—');
const WEEK_NEED = 50n * 10n ** 18n;

// ------------------------------------------------------------------ 小工具
const fmt = (w, dp) => (w == null ? null : E.num(w, dp));
const fmtU = (w) => (w == null ? null : E.num(w, w > 0n && w < 10n ** 16n ? 6 : w < 10n ** 18n ? 4 : 2)); // 很小的金额多显示几位，避免显示成 0
const unitsU = (w) => Number(E.ethers.formatUnits(w || 0n, 18));
function dateStr(sec) { const d = new Date(sec * 1000); const p = (n) => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
function timeStr(sec) { const d = new Date(sec * 1000); const p = (n) => String(n).padStart(2, '0'); return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); }
const OLD_LANGS = ['zh', 'tw', 'en', 'ms', 'hi', 'vi', 'th', 'ja', 'ko', 'id'];
function syncLang() { try { const l = UI.getLanguage(); E.S.lang = OLD_LANGS.includes(l) ? l : 'en'; } catch (e) {} }

// ------------------------------------------------------------------ 新增文字（缺的语言自动用英文）
const XT = {
  zh: { exit_warn: '⚠️ 你的收入快到 2 倍上限了，只剩 {x} U。满了就会出局，订单里的币会被销毁。现在复投或加投入，可以避免出局。', exit_btn: '去复投', history_lp_add: '加入 LP', history_lp_rm: '撤出 LP',
        hint_about_bnb: '约合 {x} BNB', hint_about_u: '约合 {x} U', rem_over: '最多只能撤出 {u} U（约 {b} BNB）', rem_none: '你现在没有可以撤出的 LP', rem_will_get: '约可收到 {b} BNB（约 {u} U）',
        lp_add_ok: '加入成功！约 {x} U 已加入 LP，可在下方「我的 LP」查看。', sell_dlg_title: '卖出订单 #{n}', sell_dlg_max: '这张订单现在约值 {u} U（{n} 币）', sell_dlg_ph: '输入想卖多少 U', sell_dlg_over: '最多只能卖 {u} U', sell_dlg_get: '预计收到约 {g} U（已扣卖出税）。其中 70% 到钱包，30% 进复投余额。', sell_dlg_go: '确认卖出', sell_dlg_cancel: '取消', ord_today_yes: '今天已买', ord_today_no: '今天还没买',
        reinv_ph: '输入复投总额（至少 50 U）', reinv_split: '用复投余额 {a} U，从钱包补 {b} U（第一次要先授权 USDT）', reinv_all_bal: '全部用复投余额，钱包不用动', reinv_need: '钱包 USDT 不够，还差 {x} U', reinv_min: '最少 50 U',
        lp_rem_ok: '撤出成功！合约付给你 {a} BNB（约 {u} U）。钱包里会再少一点点，是这笔交易的手续费。' },
  en: { exit_warn: '⚠️ You are close to the 2x income cap, only {x} U left. When it is full you exit and the tokens in your orders are burned. Reinvest or add more now to avoid exit.', exit_btn: 'Reinvest', history_lp_add: 'Add LP', history_lp_rm: 'Remove LP',
        hint_about_bnb: '≈ {x} BNB', hint_about_u: '≈ {x} U', rem_over: 'You can remove at most {u} U (≈ {b} BNB)', rem_none: 'You have no LP to remove', rem_will_get: 'You will receive ≈ {b} BNB (≈ {u} U)',
        lp_add_ok: 'Added! About {x} U is now in LP. See "My LP" below.', sell_dlg_title: 'Sell order #{n}', sell_dlg_max: 'This order is worth about {u} U now ({n} tokens)', sell_dlg_ph: 'Enter how many U to sell', sell_dlg_over: 'You can sell at most {u} U', sell_dlg_get: 'You will receive about {g} U (after sell tax). 70% to your wallet, 30% to reinvest balance.', sell_dlg_go: 'Confirm sell', sell_dlg_cancel: 'Cancel', ord_today_yes: 'bought today', ord_today_no: 'not bought yet today',
        reinv_ph: 'Enter total to reinvest (min 50 U)', reinv_split: 'Use {a} U from reinvest balance, top up {b} U from wallet (USDT approval needed the first time)', reinv_all_bal: 'All from reinvest balance, wallet untouched', reinv_need: 'Not enough USDT in wallet, short by {x} U', reinv_min: 'Minimum 50 U',
        lp_rem_ok: 'Removed! The contract paid you {a} BNB (≈ {u} U). Your wallet shows slightly less because of this transaction\'s gas fee.' },
};
try { Object.keys(XT).forEach((l) => { window.I18N[l] = Object.assign(window.I18N[l] || {}, XT[l]); }); } catch (e) {}
// 其他 8 种语言（繁体、马来、印尼、越南、泰、日、韩、印地）
const XT2 = {
  th: {exit_warn:"⚠️ รายได้ของคุณใกล้ถึงเพดาน 2 เท่าแล้ว เหลืออีกเพียง {x} U เมื่อเต็มคุณจะออกจากรอบ และโทเคนในออเดอร์จะถูกเผา ลงทุนซ้ำหรือเพิ่มเงินลงทุนตอนนี้เพื่อหลีกเลี่ยงการออก",exit_btn:"ลงทุนซ้ำ",history_lp_add:"เพิ่ม LP",history_lp_rm:"ถอน LP",hint_about_bnb:"≈ {x} BNB",hint_about_u:"≈ {x} U",rem_over:"ถอนได้สูงสุด {u} U (≈ {b} BNB)",rem_none:"คุณไม่มี LP ให้ถอน",rem_will_get:"คุณจะได้รับ ≈ {b} BNB (≈ {u} U)",lp_add_ok:"เพิ่มสำเร็จ! ตอนนี้มีประมาณ {x} U อยู่ใน LP ดูได้ที่ \"LP ของฉัน\" ด้านล่าง",sell_dlg_title:"ขายออเดอร์ #{n}",sell_dlg_max:"ออเดอร์นี้มีมูลค่าประมาณ {u} U ในตอนนี้ ({n} โทเคน)",sell_dlg_ph:"ใส่จำนวน U ที่ต้องการขาย",sell_dlg_over:"ขายได้สูงสุด {u} U",sell_dlg_get:"คุณจะได้รับประมาณ {g} U (หลังหักภาษีขาย) 70% เข้ากระเป๋าของคุณ 30% เข้ายอดลงทุนซ้ำ",sell_dlg_go:"ยืนยันการขาย",sell_dlg_cancel:"ยกเลิก",ord_today_yes:"วันนี้ซื้อแล้ว",ord_today_no:"วันนี้ยังไม่ได้ซื้อ",reinv_ph:"ใส่ยอดลงทุนซ้ำทั้งหมด (ขั้นต่ำ 50 U)",reinv_split:"ใช้ {a} U จากยอดลงทุนซ้ำ เติม {b} U จากกระเป๋า (ครั้งแรกต้องอนุมัติ USDT)",reinv_all_bal:"ใช้ยอดลงทุนซ้ำทั้งหมด ไม่แตะกระเป๋า",reinv_need:"USDT ในกระเป๋าไม่พอ ขาดอีก {x} U",reinv_min:"ขั้นต่ำ 50 U",lp_rem_ok:"ถอนสำเร็จ! สัญญาจ่ายให้คุณ {a} BNB (≈ {u} U) กระเป๋าจะลดลงอีกเล็กน้อยเพราะค่าแก๊สของธุรกรรมนี้",min_buy_err:"ซื้อขั้นต่ำ 1 U",no_balance_gas:"BNB ไม่พอ — เหลือไว้จ่ายค่าแก๊สบ้าง",whole_u_err:"จำนวนต้องเป็นจำนวนเต็ม U",reinv_min_err:"ลงทุนซ้ำรวมอย่างน้อย 50 U",leader_need_member:"คุณยังไม่ใช่สมาชิก ซื้อหรือสมัครก่อน",leader_expired:"สถานะผู้นำเดิมของคุณหมดอายุแล้ว คุณสมัครใหม่และเริ่มต้นใหม่ได้"},
  ja: {exit_warn:"⚠️ 収入が上限の2倍に近づいています。残りは {x} U だけです。上限に達すると終了となり、注文内のトークンは焼却されます。今すぐ再投資または追加投資をすれば終了を避けられます。",exit_btn:"再投資へ",history_lp_add:"LP追加",history_lp_rm:"LP解除",hint_about_bnb:"約 {x} BNB",hint_about_u:"約 {x} U",rem_over:"解除できるのは最大 {u} U（約 {b} BNB）です",rem_none:"解除できるLPがありません",rem_will_get:"約 {b} BNB（約 {u} U）を受け取れます",lp_add_ok:"追加しました！約 {x} U がLPに入りました。下の「マイLP」で確認できます。",sell_dlg_title:"注文 #{n} を売る",sell_dlg_max:"この注文は現在およそ {u} U の価値があります（{n} トークン）",sell_dlg_ph:"売る金額（U）を入力",sell_dlg_over:"売れるのは最大 {u} U までです",sell_dlg_get:"約 {g} U を受け取れます（売却税を引いた後）。70% はウォレットへ、30% は再投資残高へ。",sell_dlg_go:"売却を確定",sell_dlg_cancel:"キャンセル",ord_today_yes:"本日購入済み",ord_today_no:"本日はまだ未購入",reinv_ph:"再投資の合計額を入力（最低 50 U）",reinv_split:"再投資残高から {a} U を使い、ウォレットから {b} U を補います（初回は USDT の承認が必要）",reinv_all_bal:"すべて再投資残高から。ウォレットは使いません",reinv_need:"ウォレットの USDT が足りません。あと {x} U 必要です",reinv_min:"最低 50 U",lp_rem_ok:"解除しました！コントラクトから {a} BNB（約 {u} U）が支払われました。この取引のガス代の分、ウォレットの残高はさらに少し減ります。",min_buy_err:"購入は最低 1 U からです",no_balance_gas:"BNB が足りません。ガス代用に少し残してください",whole_u_err:"金額は整数の U で入力してください",reinv_min_err:"再投資の合計は最低 50 U です",leader_need_member:"まだメンバーではありません。先に購入または登録してください。",leader_expired:"以前のリーダー資格は失効しました。もう一度申請して最初からやり直せます。"},
  ko: {exit_warn:"⚠️ 수입이 2배 한도에 거의 도달했습니다. 남은 금액은 {x} U 입니다. 가득 차면 종료되며 주문 안의 토큰은 소각됩니다. 지금 재투자하거나 추가 투자하면 종료를 피할 수 있습니다.",exit_btn:"재투자하기",history_lp_add:"LP 추가",history_lp_rm:"LP 제거",hint_about_bnb:"약 {x} BNB",hint_about_u:"약 {x} U",rem_over:"최대 {u} U (약 {b} BNB)까지만 제거할 수 있습니다",rem_none:"제거할 수 있는 LP가 없습니다",rem_will_get:"약 {b} BNB (약 {u} U)를 받습니다",lp_add_ok:"추가되었습니다! 약 {x} U가 LP에 들어갔습니다. 아래 \"내 LP\"에서 확인하세요.",sell_dlg_title:"주문 #{n} 판매",sell_dlg_max:"이 주문은 현재 약 {u} U 가치입니다 ({n} 토큰)",sell_dlg_ph:"판매할 U 금액을 입력하세요",sell_dlg_over:"최대 {u} U까지 판매할 수 있습니다",sell_dlg_get:"약 {g} U를 받습니다 (판매세 차감 후). 70%는 지갑으로, 30%는 재투자 잔액으로 들어갑니다.",sell_dlg_go:"판매 확인",sell_dlg_cancel:"취소",ord_today_yes:"오늘 구매 완료",ord_today_no:"오늘 아직 구매 안 함",reinv_ph:"재투자 총액을 입력하세요 (최소 50 U)",reinv_split:"재투자 잔액에서 {a} U 사용, 지갑에서 {b} U 보충 (처음에는 USDT 승인 필요)",reinv_all_bal:"전부 재투자 잔액 사용, 지갑은 그대로",reinv_need:"지갑의 USDT가 부족합니다. {x} U 모자랍니다",reinv_min:"최소 50 U",lp_rem_ok:"제거되었습니다! 컨트랙트가 {a} BNB (약 {u} U)를 지급했습니다. 이 거래의 가스비 때문에 지갑에서 조금 더 줄어듭니다.",min_buy_err:"최소 구매 금액은 1 U 입니다",no_balance_gas:"BNB 잔액이 부족합니다. 가스비용으로 조금 남겨 두세요",whole_u_err:"금액은 정수 U 여야 합니다",reinv_min_err:"재투자 총액은 최소 50 U 입니다",leader_need_member:"아직 회원이 아닙니다. 먼저 구매하거나 가입하세요.",leader_expired:"이전 리더 자격이 만료되었습니다. 다시 신청하여 처음부터 시작할 수 있습니다."},
  hi: {exit_warn:"⚠️ आपकी आय 2 गुना सीमा के करीब है, सिर्फ़ {x} U बाकी है। भर जाने पर आप बाहर हो जाएँगे और ऑर्डर के टोकन जला दिए जाएँगे। बाहर होने से बचने के लिए अभी री-इन्वेस्ट करें या और निवेश जोड़ें।",exit_btn:"री-इन्वेस्ट करें",history_lp_add:"LP जोड़ें",history_lp_rm:"LP निकालें",hint_about_bnb:"≈ {x} BNB",hint_about_u:"≈ {x} U",rem_over:"आप अधिकतम {u} U (≈ {b} BNB) निकाल सकते हैं",rem_none:"निकालने के लिए आपके पास LP नहीं है",rem_will_get:"आपको ≈ {b} BNB (≈ {u} U) मिलेंगे",lp_add_ok:"जोड़ दिया गया! लगभग {x} U अब LP में है। नीचे \"मेरा LP\" देखें।",sell_dlg_title:"ऑर्डर #{n} बेचें",sell_dlg_max:"इस ऑर्डर की कीमत अभी लगभग {u} U है ({n} टोकन)",sell_dlg_ph:"बेचने के लिए U की मात्रा दर्ज करें",sell_dlg_over:"आप अधिकतम {u} U बेच सकते हैं",sell_dlg_get:"आपको लगभग {g} U मिलेंगे (बिक्री कर के बाद)। 70% आपके वॉलेट में, 30% री-इन्वेस्ट बैलेंस में।",sell_dlg_go:"बिक्री की पुष्टि करें",sell_dlg_cancel:"रद्द करें",ord_today_yes:"आज खरीद हो चुकी",ord_today_no:"आज अभी खरीद नहीं हुई",reinv_ph:"कुल री-इन्वेस्ट राशि दर्ज करें (न्यूनतम 50 U)",reinv_split:"री-इन्वेस्ट बैलेंस से {a} U लें, वॉलेट से {b} U जोड़ें (पहली बार USDT अनुमति चाहिए)",reinv_all_bal:"पूरा री-इन्वेस्ट बैलेंस से, वॉलेट को हाथ नहीं लगेगा",reinv_need:"वॉलेट में USDT कम है, {x} U और चाहिए",reinv_min:"न्यूनतम 50 U",lp_rem_ok:"निकाल लिया गया! कॉन्ट्रैक्ट ने आपको {a} BNB (≈ {u} U) दिया। इस लेनदेन की गैस फ़ीस के कारण वॉलेट में थोड़ा और कम दिखेगा।",min_buy_err:"न्यूनतम खरीद 1 U है",no_balance_gas:"BNB बैलेंस कम है — गैस के लिए थोड़ा रखें",whole_u_err:"राशि पूरी संख्या वाली U होनी चाहिए",reinv_min_err:"कुल री-इन्वेस्ट कम से कम 50 U होना चाहिए",leader_need_member:"आप अभी सदस्य नहीं हैं। पहले खरीदें या रजिस्टर करें।",leader_expired:"आपकी पिछली लीडर स्थिति समाप्त हो गई है। आप फिर से आवेदन करके शुरू से शुरू कर सकते हैं।"},
  tw: {exit_warn:"⚠️ 你的收入快到 2 倍上限了，只剩 {x} U。滿了就會出局，訂單裡的幣會被銷毀。現在複投或加投入，可以避免出局。",exit_btn:"去複投",history_lp_add:"加入 LP",history_lp_rm:"撤出 LP",hint_about_bnb:"約合 {x} BNB",hint_about_u:"約合 {x} U",rem_over:"最多只能撤出 {u} U（約 {b} BNB）",rem_none:"你現在沒有可以撤出的 LP",rem_will_get:"約可收到 {b} BNB（約 {u} U）",lp_add_ok:"加入成功！約 {x} U 已加入 LP，可在下方「我的 LP」查看。",sell_dlg_title:"賣出訂單 #{n}",sell_dlg_max:"這張訂單現在約值 {u} U（{n} 個幣）",sell_dlg_ph:"輸入要賣多少 U",sell_dlg_over:"最多只能賣 {u} U",sell_dlg_get:"約可收到 {g} U（已扣賣出稅）。70% 進你的錢包，30% 進複投餘額。",sell_dlg_go:"確認賣出",sell_dlg_cancel:"取消",ord_today_yes:"今天已買",ord_today_no:"今天還沒買",reinv_ph:"輸入複投總額（至少 50 U）",reinv_split:"用複投餘額 {a} U，從錢包補 {b} U（第一次要先授權 USDT）",reinv_all_bal:"全部用複投餘額，錢包不動",reinv_need:"錢包 USDT 不夠，還差 {x} U",reinv_min:"最少 50 U",lp_rem_ok:"撤出成功！合約付給你 {a} BNB（約 {u} U）。錢包裡會再少一點點，是這筆交易的手續費。",min_buy_err:"買入最少 1 U",no_balance_gas:"BNB 餘額不夠，請留一點做手續費",whole_u_err:"買入金額必須是整數 U",reinv_min_err:"複投總額最少 50 U",leader_need_member:"你還不是會員，先買入或註冊。",leader_expired:"你之前的領導資格已作廢，可以重新申請，從頭來過。"},
  ms: {exit_warn:"⚠️ Pendapatan anda hampir mencapai had 2 kali ganda, tinggal {x} U sahaja. Apabila penuh anda keluar dan token dalam pesanan akan dibakar. Labur semula atau tambah pelaburan sekarang untuk mengelak keluar.",exit_btn:"Labur semula",history_lp_add:"Tambah LP",history_lp_rm:"Keluarkan LP",hint_about_bnb:"≈ {x} BNB",hint_about_u:"≈ {x} U",rem_over:"Anda boleh keluarkan paling banyak {u} U (≈ {b} BNB)",rem_none:"Anda tiada LP untuk dikeluarkan",rem_will_get:"Anda akan menerima ≈ {b} BNB (≈ {u} U)",lp_add_ok:"Berjaya ditambah! Kira-kira {x} U kini dalam LP. Lihat \"LP Saya\" di bawah.",sell_dlg_title:"Jual pesanan #{n}",sell_dlg_max:"Pesanan ini bernilai kira-kira {u} U sekarang ({n} token)",sell_dlg_ph:"Masukkan berapa U untuk dijual",sell_dlg_over:"Anda boleh jual paling banyak {u} U",sell_dlg_get:"Anda akan menerima kira-kira {g} U (selepas cukai jualan). 70% ke dompet anda, 30% ke baki labur semula.",sell_dlg_go:"Sahkan jualan",sell_dlg_cancel:"Batal",ord_today_yes:"sudah dibeli hari ini",ord_today_no:"belum dibeli hari ini",reinv_ph:"Masukkan jumlah labur semula (min 50 U)",reinv_split:"Guna {a} U dari baki labur semula, tambah {b} U dari dompet (kali pertama perlu kelulusan USDT)",reinv_all_bal:"Semua dari baki labur semula, dompet tidak disentuh",reinv_need:"USDT dalam dompet tidak cukup, kurang {x} U",reinv_min:"Minimum 50 U",lp_rem_ok:"Berjaya dikeluarkan! Kontrak membayar anda {a} BNB (≈ {u} U). Dompet anda akan berkurang sedikit lagi kerana yuran gas transaksi ini.",min_buy_err:"Pembelian minimum ialah 1 U",no_balance_gas:"Baki BNB tidak mencukupi — simpan sedikit untuk gas",whole_u_err:"Jumlah mesti nombor bulat U",reinv_min_err:"Labur semula sekurang-kurangnya 50 U secara keseluruhan",leader_need_member:"Anda belum menjadi ahli. Beli atau daftar dahulu.",leader_expired:"Status pemimpin anda sebelum ini telah tamat. Anda boleh memohon semula dan bermula dari awal."},
  id: {exit_warn:"⚠️ Pendapatan Anda hampir mencapai batas 2x, tinggal {x} U. Jika penuh, Anda keluar dan token di dalam order akan dibakar. Reinvest atau tambah investasi sekarang untuk menghindari keluar.",exit_btn:"Reinvest",history_lp_add:"Tambah LP",history_lp_rm:"Tarik LP",hint_about_bnb:"≈ {x} BNB",hint_about_u:"≈ {x} U",rem_over:"Maksimal yang bisa ditarik {u} U (≈ {b} BNB)",rem_none:"Anda tidak punya LP untuk ditarik",rem_will_get:"Anda akan menerima ≈ {b} BNB (≈ {u} U)",lp_add_ok:"Berhasil ditambahkan! Sekitar {x} U kini ada di LP. Lihat \"LP Saya\" di bawah.",sell_dlg_title:"Jual order #{n}",sell_dlg_max:"Order ini kini bernilai sekitar {u} U ({n} token)",sell_dlg_ph:"Masukkan berapa U yang dijual",sell_dlg_over:"Maksimal yang bisa dijual {u} U",sell_dlg_get:"Anda akan menerima sekitar {g} U (setelah pajak jual). 70% ke dompet Anda, 30% ke saldo reinvest.",sell_dlg_go:"Konfirmasi jual",sell_dlg_cancel:"Batal",ord_today_yes:"sudah dibeli hari ini",ord_today_no:"belum dibeli hari ini",reinv_ph:"Masukkan total reinvest (min 50 U)",reinv_split:"Pakai {a} U dari saldo reinvest, tambah {b} U dari dompet (pertama kali perlu persetujuan USDT)",reinv_all_bal:"Semua dari saldo reinvest, dompet tidak disentuh",reinv_need:"USDT di dompet tidak cukup, kurang {x} U",reinv_min:"Minimum 50 U",lp_rem_ok:"Berhasil ditarik! Kontrak membayar Anda {a} BNB (≈ {u} U). Dompet Anda akan berkurang sedikit lagi karena biaya gas transaksi ini.",min_buy_err:"Pembelian minimum 1 U",no_balance_gas:"Saldo BNB tidak cukup — sisakan sedikit untuk gas",whole_u_err:"Jumlah harus bilangan bulat U",reinv_min_err:"Reinvest minimal 50 U secara total",leader_need_member:"Anda belum menjadi anggota. Beli atau daftar dulu.",leader_expired:"Status leader Anda sebelumnya sudah kedaluwarsa. Anda bisa mendaftar lagi dan mulai dari awal."},
  vi: {exit_warn:"⚠️ Thu nhập của bạn sắp chạm giới hạn gấp 2, chỉ còn {x} U. Khi đầy bạn sẽ bị loại và token trong lệnh sẽ bị đốt. Hãy tái đầu tư hoặc đầu tư thêm ngay để tránh bị loại.",exit_btn:"Tái đầu tư",history_lp_add:"Thêm LP",history_lp_rm:"Rút LP",hint_about_bnb:"≈ {x} BNB",hint_about_u:"≈ {x} U",rem_over:"Bạn chỉ có thể rút tối đa {u} U (≈ {b} BNB)",rem_none:"Bạn không có LP để rút",rem_will_get:"Bạn sẽ nhận ≈ {b} BNB (≈ {u} U)",lp_add_ok:"Đã thêm! Khoảng {x} U hiện nằm trong LP. Xem \"LP của tôi\" bên dưới.",sell_dlg_title:"Bán lệnh #{n}",sell_dlg_max:"Lệnh này hiện trị giá khoảng {u} U ({n} token)",sell_dlg_ph:"Nhập số U muốn bán",sell_dlg_over:"Bạn chỉ có thể bán tối đa {u} U",sell_dlg_get:"Bạn sẽ nhận khoảng {g} U (sau thuế bán). 70% vào ví của bạn, 30% vào số dư tái đầu tư.",sell_dlg_go:"Xác nhận bán",sell_dlg_cancel:"Hủy",ord_today_yes:"hôm nay đã mua",ord_today_no:"hôm nay chưa mua",reinv_ph:"Nhập tổng số tiền tái đầu tư (tối thiểu 50 U)",reinv_split:"Dùng {a} U từ số dư tái đầu tư, bù thêm {b} U từ ví (lần đầu cần cấp quyền USDT)",reinv_all_bal:"Toàn bộ từ số dư tái đầu tư, không động đến ví",reinv_need:"USDT trong ví không đủ, thiếu {x} U",reinv_min:"Tối thiểu 50 U",lp_rem_ok:"Đã rút! Hợp đồng đã trả bạn {a} BNB (≈ {u} U). Ví của bạn sẽ giảm thêm một chút do phí gas của giao dịch này.",min_buy_err:"Mua tối thiểu 1 U",no_balance_gas:"Số dư BNB không đủ — hãy giữ lại một ít để trả phí gas",whole_u_err:"Số tiền phải là số nguyên U",reinv_min_err:"Tổng tái đầu tư tối thiểu 50 U",leader_need_member:"Bạn chưa là thành viên. Hãy mua hoặc đăng ký trước.",leader_expired:"Tư cách leader trước đây của bạn đã hết hạn. Bạn có thể đăng ký lại và bắt đầu từ đầu."},
};
try { Object.keys(XT2).forEach((l) => { window.I18N[l] = Object.assign(window.I18N[l] || {}, XT2[l]); }); } catch (e) {}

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
// 网站上的名单文件 regs.json（团队机器人定时更新）：免费节点不给两小时以前的日志，所以名单从这里读
async function fetchRegsFile() {
  const base = location.origin + location.pathname.replace(/[^/]*$/, '');
  const urls = [(window.APP_CONFIG && window.APP_CONFIG.regsUrl) || 'https://raw.githubusercontent.com/easonthian/bullishworld-data/main/regs.json', base + 'regs.json'];
  const chain = parseInt(E.NET.chainIdHex, 16), ga = E.ethers.getAddress;
  let best = null;
  for (const u of urls) {
    try {
      const r = await fetch(u + '?t=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) continue;
      const f = await r.json();
      if (!f || f.v !== 1 || Number(f.chain) !== chain || String(f.ledger).toLowerCase() !== String(E.A.ledger).toLowerCase() || !Array.isArray(f.regs) || !Number.isFinite(f.last)) continue;
      const cur = { last: f.last, regs: f.regs.map((x) => [ga(x[0]), ga(x[1])]) };
      if (!best) best = cur;
      else { // 两个来源都读到：取并集，已扫到的区块取较大的
        const seen = new Set(best.regs.map((x) => x[0].toLowerCase()));
        cur.regs.forEach((x) => { if (!seen.has(x[0].toLowerCase())) { seen.add(x[0].toLowerCase()); best.regs.push(x); } });
        best.last = Math.max(best.last, cur.last);
      }
    } catch (e) { /* 这个地址读不到，试下一个 */ }
  }
  return best;
}
async function loadRegs() {
  const { NET, R, rp } = { NET: E.NET, R: E.R(), rp: E.rp() };
  const key = 'bw_team_' + parseInt(NET.chainIdHex, 16) + '_' + E.A.ledger;
  let cache = { last: NET.startBlock - 1, regs: [] };
  try { const c = JSON.parse(localStorage.getItem(key) || 'null'); if (c && c.regs) cache = c; } catch (e) {}
  // 1) 合并网站上的名单文件（两边都来自链上，取并集，已扫到的区块取较大的）
  const file = await fetchRegsFile();
  if (file) {
    const seen = new Set(cache.regs.map((x) => String(x[0]).toLowerCase()));
    const merged = cache.regs.slice();
    file.regs.forEach((x) => { if (!seen.has(x[0].toLowerCase())) { seen.add(x[0].toLowerCase()); merged.push(x); } });
    cache = { last: Math.max(cache.last, file.last), regs: merged };
  }
  // 2) 再从「已扫到的区块」往后读链上日志，补上最新的注册；读不到（超出免费节点范围）也没关系，已有名单照用
  let scanned = false;
  try {
    const head = await rp.getBlockNumber();
    const jobs = [];
    for (let f = cache.last + 1; f <= head; f += 20000) jobs.push([f, Math.min(head, f + 19999)]);
    const getL = async (a, b, depth) => {
      try { return await R.ledger.queryFilter(R.ledger.filters.Registered(), a, b); }
      catch (e) {
        if (b - a < 1500 || depth > 2) throw e;
        const m = Math.floor((a + b) / 2);
        return (await getL(a, m, depth + 1)).concat(await getL(m + 1, b, depth + 1));
      }
    };
    const out = [];
    for (let i = 0; i < jobs.length; i += 4) {
      const part = await Promise.all(jobs.slice(i, i + 4).map((j) => getL(j[0], j[1], 0)));
      part.forEach((p) => p.forEach((l) => out.push([l.args.user, l.args.sponsor])));
    }
    const seen = new Set(cache.regs.map((x) => String(x[0]).toLowerCase()));
    out.forEach((x) => { if (!seen.has(x[0].toLowerCase())) { seen.add(x[0].toLowerCase()); cache.regs.push(x); } });
    cache.last = head; scanned = true;
  } catch (e) { /* 读不到最新日志：用已有名单 */ }
  if (!scanned && !file && !cache.regs.length) return false; // 一点数据都没有：稍后再试
  try { localStorage.setItem(key, JSON.stringify(cache)); } catch (e) {}
  TEAM.regs = cache.regs; TEAM.kids = {};
  cache.regs.forEach(([u, s]) => { (TEAM.kids[s] = TEAM.kids[s] || []).push(u); });
  return true;
}
async function loadTeamData() {
  if (TEAM.loading) return; TEAM.loading = true;
  try {
    if (!(await loadRegs())) { TEAM.retryAt = Date.now() + 60000; return; }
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
    TEAM.done = true;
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
  try { const ps = E.priceSeries(range); v['price-change'] = price && !ps.empty && ps.chg !== null ? (ps.chg >= 0 ? '+' : '') + ps.chg.toFixed(2) + '%' : null; } catch (e) {}
  v['pool-bnb'] = d.rBnb != null ? fmt(d.rBnb, 4) : null;
  v['burned'] = d.burned != null ? fmt(d.burned, 0) : null;
  v['burned-yesterday'] = d.burnYest != null ? fmt(d.burnYest, 0) : null;
  v['members'] = TEAM.regs ? String(TEAM.regs.length) : null;
  v['week-pot'] = d.potNow != null ? fmt(d.potNow, 2) : null;
  if (!has) return v;
  const m = d.m;
  v['my-balance-usdt'] = d.usdtBal != null ? fmt(d.usdtBal, 2) : null;
  v['my-balance-bnb'] = d.bnbBal != null ? fmt(d.bnbBal, 4) : null;
  v['my-referrer'] = SHORT8(d.sponsor && d.sponsor !== E.ZERO ? d.sponsor : (E.getRef() || null));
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
  v['my-token-u'] = d.tokU ? fmtU(d.tokU(tokOrders)) : null;
  v['my-locked-token-u'] = d.tokU ? fmtU(d.tokU(E.lockedTotal(d))) : null;
  v['order-token'] = orders.length ? fmt(tokOrders, 0) : null;
  v['order-value'] = orders.length && d.tokU ? fmtU(d.tokU(tokOrders)) : null;
  v['order-day'] = orders.length ? String(Math.max(...orders.map((o) => o.days))) : null;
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
      const val = d.tokU ? fmtU(d.tokU(o.tracked)) : null;
      UI.hydrate(node, { 'order-id': '#' + o.n, 'order-day': o.days + ' / 365 · ' + E.t(o.boughtToday ? 'ord_today_yes' : 'ord_today_no'), 'order-token': E.num(o.tracked, 0), 'order-value': val });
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
      UI.hydrate(node, { 'direct-address': SHORT8(x.u), 'direct-week-volume': E.num(x.week, 2), 'direct-status': x.week >= WEEK_NEED ? '✓' : '—' });
      dl.appendChild(node);
    });
  }
  const ll = $('[data-list="direct-leaders"]'), lt = $('#direct-leader-template');
  if (ll && lt) {
    ll.replaceChildren();
    TEAM.leaders.forEach((x) => {
      const node = lt.content.firstElementChild.cloneNode(true);
      UI.hydrate(node, { 'direct-leader-address': SHORT8(x.u), 'direct-leader-row-volume': E.num(x.info.progress, 2), 'direct-leader-row-reserved': E.num(x.info.reserved, 2), 'direct-leader-row-earned': E.num(x.info.earned, 2) });
      ll.appendChild(node);
    });
  }
}

// ------------------------------------------------------------------ 卖出订单（可填卖多少）
function openSellDialog(addr) {
  const S = E.S, d = S.d || {};
  const o = E.liveOrders().find((x) => x.addr === addr);
  if (!o || o.tracked <= 0n || !d.rToken || !d.tokU) return;
  const maxU = unitsU(d.tokU(o.tracked));
  const fxx = (v, dp) => v.toLocaleString('en-US', { maximumFractionDigits: dp });
  const back = document.createElement('div'); back.className = 'sell-dlg-back';
  back.innerHTML = '<div class="sell-dlg"><h3></h3><div class="sd-row sd-max"></div><input inputmode="decimal" autocomplete="off"><div class="sd-pcts"></div><div class="sd-get"></div><div class="sd-btns"><button type="button" class="sd-cancel"></button><button type="button" class="sd-go" disabled></button></div></div>';
  const q = (c) => back.querySelector(c);
  q('h3').textContent = E.t('sell_dlg_title', { n: o.n });
  q('.sd-max').textContent = E.t('sell_dlg_max', { u: fxx(maxU, 4), n: E.num(o.tracked, 0) });
  const inp = q('input'); inp.placeholder = E.t('sell_dlg_ph');
  q('.sd-cancel').textContent = E.t('sell_dlg_cancel'); const go = q('.sd-go'); go.textContent = E.t('sell_dlg_go');
  let bps = 0;
  const get = q('.sd-get');
  const calc = () => {
    get.className = 'sd-get'; go.disabled = true; get.textContent = '';
    if (bps <= 0) return;
    const amt = (o.tracked * BigInt(bps)) / 10000n; if (amt <= 0n) return;
    const est = E.sellOutWbnb(amt, 0n); if (est === null) return;
    get.textContent = E.t('sell_dlg_get', { g: fxx(unitsU(d.bnbU(est)), 4) });
    go.disabled = false;
  };
  const typed = () => {
    const v = parseFloat(E.nn(inp.value)) || 0; bps = 0;
    if (v > maxU * 1.0001) { get.className = 'sd-get sd-bad'; get.textContent = E.t('sell_dlg_over', { u: fxx(maxU, 4) }); go.disabled = true; return; }
    if (v > 0) bps = v >= maxU * 0.9999 ? 10000 : Math.max(1, Math.round((v / maxU) * 10000));
    calc();
  };
  inp.addEventListener('input', typed);
  [25, 50, 75, 100].forEach((p) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = p + '%';
    b.addEventListener('click', () => { bps = p * 100; inp.value = String(Number((maxU * p / 100).toPrecision(6))); calc(); });
    q('.sd-pcts').appendChild(b);
  });
  const close = () => back.remove();
  q('.sd-cancel').addEventListener('click', close);
  back.addEventListener('click', (e) => { if (e.target === back) close(); });
  go.addEventListener('click', async () => {
    if (bps <= 0) return; const use = bps; close();
    S.sellPct = 100; S.sellUsdt = true; S.sellOnly = addr; S.sellBps = use;
    try { await E.doSell(); } finally { S.sellOnly = null; S.sellBps = 0; }
  });
  document.body.appendChild(back); inp.focus();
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
// 只能输入数字 0-9：不能按小数点、逗号、e、正负号
function digitsOnly() {
  ['buy-amount', 'reinvest-amount', 'node-quantity'].forEach((n) => {
    const inp = $('[data-input="' + n + '"]'); if (!inp || inp.dataset.digits) return; inp.dataset.digits = '1';
    inp.setAttribute('inputmode', 'numeric'); inp.setAttribute('pattern', '[0-9]*');
    inp.addEventListener('keydown', (e) => { if (['.', ',', 'e', 'E', '+', '-', '。', '，'].includes(e.key)) e.preventDefault(); });
    inp.addEventListener('beforeinput', (e) => { if (e.inputType === 'insertText' && e.data && e.data.length === 1 && /[^0-9]/.test(e.data)) e.preventDefault(); });
    inp.addEventListener('input', () => { const c = inp.value.replace(/[^0-9]/g, ''); if (c !== inp.value) { inp.value = c; inp.dispatchEvent(new Event('input', { bubbles: true })); } }, true);
  });
}
function setupBuyInput() {
  const inp = $('[data-input="buy-amount"]'); if (!inp) return;
  inp.addEventListener('input', () => { E.S.buyAmt = E.nn(inp.value); push(); clearTimeout(checkBuy.t); checkBuy.t = setTimeout(checkBuy, 250); });
}
// 复投（首页）：可以填总额，余额不够的部分从钱包补
function reinvInput() { return $('[data-input="reinvest-amount"]'); }
function refreshReinvest() {
  const S = E.S, d = S.d || {}, inp = reinvInput(), E18 = E.E18;
  const bal = d.reinv || 0n;
  if (!inp) { UI.setActionEnabled('reinvest', bal >= 50n * E18); return; }
  inp.placeholder = E.t('reinv_ph');
  const raw = E.nn(inp.value || '');
  if (!raw) { lpHint('reinv', inp, bal >= 50n * E18 ? E.t('reinv_all_bal') : E.t('reinv_min'), bal < 50n * E18 && false); UI.setActionEnabled('reinvest', bal >= 50n * E18); return; }
  const n = /^\d+$/.test(raw) ? BigInt(raw) : 0n, amt = n * E18;
  if (n < 50n) { lpHint('reinv', inp, E.t('reinv_min'), true); UI.setActionEnabled('reinvest', false); return; }
  const fromBal = bal >= amt ? amt : bal, fromW = amt - fromBal;
  if (fromW > (d.usdtBal || 0n)) { lpHint('reinv', inp, E.t('reinv_need', { x: E.num(fromW - (d.usdtBal || 0n), 2) }), true); UI.setActionEnabled('reinvest', false); return; }
  lpHint('reinv', inp, fromW > 0n ? E.t('reinv_split', { a: E.num(fromBal, 2), b: E.num(fromW, 2) }) : E.t('reinv_all_bal'));
  UI.setActionEnabled('reinvest', true);
}
function setupReinvestInput() { const inp = reinvInput(); if (inp) inp.addEventListener('input', refreshReinvest); }
// 节点数量（P05）
function setupNodeInput() {
  const inp = $('[data-input="node-quantity"]'); if (!inp) return;
  inp.addEventListener('input', () => { const q = Math.max(1, parseInt(inp.value) || 0); E.S.nodeQty = q; push(); const cost = BigInt(q) * 100n * E.E18; const ok = q >= 1 && cost <= (E.S.d.usdtBal || 0n); UI.setActionEnabled('buy-node', ok); });
}
// LP（P06）
let lpChecking = 0;
function lpHint(id, inputEl, text, bad) {
  if (!inputEl) return;
  let h = $('[data-lp-hint="' + id + '"]');
  if (!h) { h = document.createElement('div'); h.dataset.lpHint = id; const row = inputEl.closest('.input-row') || inputEl; row.after(h); }
  h.style.cssText = 'font-size:13px;line-height:1.4;margin:6px 6px 2px;min-height:18px;color:' + (bad ? '#ff8a80' : '#e6c46a');
  h.textContent = text || '';
}
const bnbPx = () => { const d = (E.S && E.S.d) || {}; return d.bnbPrice ? Number(E.ethers.formatUnits(d.bnbPrice, 18)) : 0; };
const fx = (v, dp) => v.toLocaleString('en-US', { maximumFractionDigits: dp });
function addHint() {
  const a = $('[data-input="lp-add-amount"]'); if (!a) return;
  const v = parseFloat(E.S.lpAmt) || 0, px = bnbPx();
  if (v <= 0 || !px) return lpHint('add', a, '');
  lpHint('add', a, E.S.lpUseUsdt ? E.t('hint_about_bnb', { x: fx(v / px, 6) }) : E.t('hint_about_u', { x: fx(v * px, 2) }));
}
async function checkLp(which) {
  const S = E.S, d = S.d || {}; const n = ++lpChecking;
  if (!S.account) return;
  if (which === 'add') {
    const a = parseFloat(S.lpAmt) || 0;
    addHint();
    if (a <= 0) { UI.setActionEnabled('add-lp', false); return; }
    const wei = E.ethers.parseUnits(String(S.lpAmt), 18);
    const have = S.lpUseUsdt ? (d.usdtBal || 0n) : (d.bnbBal || 0n) - E.ethers.parseUnits('0.003', 18);
    const est = await E.lpEstUnits(wei, S.lpUseUsdt).catch(() => null);
    if (n !== lpChecking) return;
    if (est === null || !d.rToken) { UI.setState('quote-fail'); lastQuoteFail = true; return; }
    if (lastQuoteFail) { UI.setState('idle'); lastQuoteFail = false; }
    UI.setActionEnabled('add-lp', wei <= have);
    if (wei > have) { const h = $('[data-lp-hint="add"]'); lpHint('add', $('[data-input="lp-add-amount"]'), ((h && h.textContent) ? h.textContent + ' · ' : '') + E.t(S.lpUseUsdt ? 'no_balance' : 'no_balance_gas'), true); }
  } else {
    const a = parseFloat(S.lpRemInput) || 0;
    const totU = E.lpTotU();
    const u = remUnitIsBnb ? a * Number(E.ethers.formatUnits(d.bnbPrice || 0n, 18)) : a;
    S.lpRemU = u > 0 ? String(u) : '';
    const ri = $('[data-input="lp-remove-amount"]');
    if (u <= 0) { UI.setBindings({ 'lp-estimated-bnb': null }); UI.setActionEnabled('remove-lp', false); lpHint('rem', ri, ''); return; }
    if (totU <= 0) { UI.setBindings({ 'lp-estimated-bnb': null }); UI.setActionEnabled('remove-lp', false); lpHint('rem', ri, E.t('rem_none'), true); return; }
    if (u > totU * 1.0001) {
      UI.setBindings({ 'lp-estimated-bnb': null }); UI.setActionEnabled('remove-lp', false);
      lpHint('rem', ri, E.t('rem_over', { u: fx(totU, 2), b: fx(Number(E.ethers.formatUnits(E.remOutBnb(10000), 18)), 6) }), true); return;
    }
    const out = E.remOutBnb(E.remBps());
    const outBnb = Number(E.ethers.formatUnits(out, 18));
    UI.setBindings({ 'lp-estimated-bnb': E.num(out, 5) });
    UI.setActionEnabled('remove-lp', true);
    lpHint('rem', ri, E.t('rem_will_get', { b: fx(outBnb, 6), u: fx(outBnb * bnbPx(), 2) }));
  }
}
let remUnitIsBnb = false;
function setupLpInputs() {
  const a = $('[data-input="lp-add-amount"]'), r = $('[data-input="lp-remove-amount"]');
  if (a) a.addEventListener('input', () => { E.S.lpAmt = E.nn(a.value); addHint(); clearTimeout(checkLp.ta); checkLp.ta = setTimeout(() => checkLp('add'), 300); });
  if (r) r.addEventListener('input', () => { E.S.lpRemInput = E.nn(r.value); clearTimeout(checkLp.tr); checkLp.tr = setTimeout(() => checkLp('rem'), 300); });
  document.addEventListener('bullish:unit-change', (e) => {
    const { group, unit } = e.detail || {};
    if (group === 'lp-add-unit') { E.S.lpUseUsdt = unit === 'USDT'; push(); if (a) { a.value = ''; E.S.lpAmt = ''; lpHint('add', a, ''); } }
    if (group === 'lp-remove-unit') { remUnitIsBnb = unit === 'BNB'; if (r) { r.value = ''; E.S.lpRemInput = ''; E.S.lpRemU = ''; lpHint('rem', r, ''); } }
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
  if (k === 'lpm') return n === 'LiquidityAdded' ? ['lp-add', 1, 'BNB'] : ['lp-remove', 2, 'BNB'];
  if (k === 'nodes') return ['node', 2, 'U'];
  if (k === 'dist') return ['dividend', 2, r.a[0] === '2' ? 'BNB' : 'BNB'];
  if (k === 'bonus') return ['claim', 2, 'U'];
  if (k === 'lock') return n === 'Locked' ? ['lock', 2, 'BULL'] : ['sell', 3, 'BNB'];
  if (k === 'order') return n === 'Bought' ? (r.a[3] === 'true' ? ['burn', 2, 'BULL'] : ['buy', 2, 'BULL']) : n === 'Sold' ? ['sell', 1, 'BNB'] : ['burn', 0, 'BULL'];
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
    if (amount !== '—') { if (type === 'lp-add') amount = '+ ' + amount; else if (type === 'lp-remove' || type === 'burn') amount = '− ' + amount; else if (type === 'reinvest') amount = (r.k === 'entryRef:ReinvestAdded' ? '+ ' : '− ') + amount; }
    const ts = (h.ts && h.ts[r.b]) || 0;
    out.push({ id: r.tx + ':' + r.i, type, groups: type.indexOf('lp-') === 0 ? ['lp'] : type === 'burn' ? (r.k === 'order:Bought' ? ['buy', 'sell'] : ['sell']) : undefined, amount, statusKey: 'ui_success', time: ts ? timeStr(ts) : '', timestamp: ts * 1000, hash: r.tx, text: E.histText(r) });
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
let range = '7d';
function pushChart() {
  if (!$('#chart-price')) return;
  try {
    const s = E.priceSeries(range);
    const pts = s.pts.filter((p) => Number.isFinite(p[0]) && Number.isFinite(p[1]) && p[1] >= 0);
    UI.renderPriceChart(pts.length >= 2 ? pts : []);
    // 涨跌百分比跟着当前选的时间段走
    UI.setBindings({ 'price-change': s.empty || s.chg === null ? null : (s.chg >= 0 ? '+' : '') + s.chg.toFixed(2) + '%' });
  } catch (e) {}
}
document.addEventListener('bullish:range-request', (e) => { const r = e.detail && e.detail.range; range = r === '7d' ? '7d' : r === '24h' || r === '1d' ? '1d' : r === '1h' ? '1h' : r === '30d' ? '30d' : 'all'; pushChart(); });

// ------------------------------------------------------------------ 推送到页面

// ------------------------------------------------------------------ 先显示上次的数字（缓存）+「更新中」提示
const CACHE_SKIP = /^(buy-|node-order-cost|my-address|my-invite-link)/;
const TEAM_KEYS = new Set(['direct-count', 'team-count', 'team-volume-total', 'team-bonus-total', 'members', 'direct-leader-count']);
let cacheSaveT = 0, readyAt = 0, readySec = 0;
function cacheKey() {
  let a = E.S.account;
  if (!a) { try { if (localStorage.getItem((window.APP_CONFIG && window.APP_CONFIG.id || 'bullish') + '_conn') === '1') a = localStorage.getItem('bw_last_acct'); } catch (e) {} }
  return 'bw_cache1:' + (a ? a.toLowerCase() : 'pub');
}
function readCache() { try { return JSON.parse(localStorage.getItem(cacheKey()) || 'null'); } catch (e) { return null; } }
function applyCache(v) {
  const S = E.S;
  const teamPending = !!S.account && !TEAM.done;
  const stale = !S.ready || teamPending;
  try {
    const c = readCache();
    if (stale && c) {
      Object.keys(c).forEach((k) => {
        if (CACHE_SKIP.test(k)) return;
        if (!S.ready || (teamPending && TEAM_KEYS.has(k))) v[k] = c[k];
      });
    }
    if (S.ready && Date.now() - cacheSaveT > 3000) {
      const o = c || {};
      Object.keys(v).forEach((k) => {
        if (CACHE_SKIP.test(k) || v[k] == null || !['string', 'number'].includes(typeof v[k])) return;
        if (TEAM_KEYS.has(k) && teamPending) return;
        o[k] = v[k];
      });
      cacheSaveT = Date.now();
      if (S.account) localStorage.setItem('bw_last_acct', S.account);
      localStorage.setItem(cacheKey(), JSON.stringify(o));
    }
  } catch (e) {}
  if (S.ready && !readyAt) readyAt = Date.now();
  if (S.ready && !readySec) readySec = Math.round(performance.now() / 100) / 10;
  showStale(!S.ready);
}
function showReady() {
  if (!/[?&]t=1/.test(location.search)) return;
  let r = document.getElementById('bw-ready');
  if (!r) { r = document.createElement('div'); r.id = 'bw-ready'; r.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);top:64px;z-index:9999;background:#0b3d2a;color:#7fe08a;border-radius:999px;padding:4px 12px;font-size:12px'; document.body.appendChild(r); }
  r.textContent = '已加载完，用了 ' + (readySec || Math.round(performance.now() / 100) / 10) + ' 秒';
}
function showStale(on) {
  let b = document.getElementById('bw-stale');
  if (!on) { if (b) b.style.display = 'none'; return; }
  if (!b) {
    b = document.createElement('div'); b.id = 'bw-stale';
    b.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);top:64px;z-index:9999;background:rgba(20,17,10,.92);color:#F3BA2F;border:1px solid #F3BA2F;border-radius:999px;padding:6px 14px;font-size:12px;line-height:1.3;pointer-events:none;max-width:92vw;text-align:center';
    document.body.appendChild(b);
  }
  const zh = ['zh', 'tw'].includes(E.S && E.S.lang);
  const sec = Math.round(performance.now() / 1000);
  b.textContent = (zh ? '⏳ 更新中…先显示上次的数字' : '⏳ Loading… showing last saved numbers') + ' (' + sec + 's)';
  if (!showStale.iv) showStale.iv = setInterval(() => { if (!E.S.ready) showStale(true); else { clearInterval(showStale.iv); showStale.iv = 0; showStale(false); showReady(); } }, 1000);
  b.style.display = 'block';
}
// 快要出局提示：剩余额度（投入×2 − 收入）≤ 10 U 时，首页上方提醒
function exitWarn() {
  if (PAGE !== 'P03') return;
  const S = E.S, m = S.d && S.d.m; let box = document.getElementById('bw-exit');
  const E18 = E.E18; let show = false, left = 0n;
  if (S.account && S.ready && m && m.registered && m.invested > 0n) { left = m.invested * 2n - m.income; show = left > 0n && left <= 10n * E18; }
  if (!show) { if (box) box.style.display = 'none'; return; }
  if (!box) {
    const sec = $('.p03-page'); if (!sec) return;
    box = document.createElement('div'); box.id = 'bw-exit';
    box.style.cssText = 'margin:10px 12px;padding:12px 14px;border:1px solid #ff9f43;border-radius:14px;background:rgba(80,40,0,.55);color:#ffd9a8;font-size:14px;line-height:1.5';
    box.innerHTML = '<div data-t></div><button type="button" class="gold-button small" style="margin-top:8px" data-x></button>';
    box.querySelector('[data-x]').addEventListener('click', () => { const i = reinvInput(); if (i) { i.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => i.focus(), 400); } });
    sec.insertBefore(box, sec.firstChild);
  }
  box.querySelector('[data-t]').textContent = E.t('exit_warn', { x: fmt(left, 2) });
  box.querySelector('[data-x]').textContent = E.t('exit_btn');
  box.style.display = 'block';
}
let pushT = 0, lastSig = '';
function push() {
  if (!E) return;
  cancelAnimationFrame(pushT);
  pushT = requestAnimationFrame(() => {
    const S = E.S;
    syncLang();
    UI.setWalletConnected(!!S.account);
    const v = compute(); applyCache(v);
    UI.setBindings(v);
    renderLists(); exitWarn();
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
      refreshReinvest();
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
    if (a === 'reinvest') { const ri = reinvInput(), raw = ri ? E.nn(ri.value || '') : ''; if (raw) S.reAmt = raw; else { const b = E.S.d.reinv || 0n; S.reAmt = E.fl3((b / E.E18) * E.E18); } await E.doReinvest(); if (ri) { ri.value = ''; refreshReinvest(); } return; }
    if (a === 'sell') { if (btn.dataset.order) { openSellDialog(btn.dataset.order); return; } S.sellPct = 100; S.sellUsdt = true; S.sellOnly = null; await E.doSell(); return; }
    if (a === 'sell-all') { S.sellPct = 100; S.sellUsdt = true; S.sellOnly = null; S.sellBps = 0; await E.doSell(); return; }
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
  setupBuyInput(); setupNodeInput(); setupLpInputs(); setupReinvestInput(); digitsOnly();
  if (PAGE === 'P02') setupRegistration();
  // ?ref=0x… 会被引擎存起来；这里不做别的
  loadMembersOnly();
  if ($('#chart-price')) { try { E.loadPriceHist(); } catch (e) {} }
  push();
  let seenAcct = null;
  const iv = setInterval(() => {
    if (E.S.account !== seenAcct && !E.S.ready) { seenAcct = E.S.account; push(); }
    if (!E.S.ready) return;
    routeAfterConnect();
    if (E.S.account !== seenAcct) { seenAcct = E.S.account; push(); }
    if (!E.S.hist && E.S.account) {}
    if (E.S.account && !TEAM.regs && !TEAM.loading && Date.now() >= (TEAM.retryAt || 0)) loadTeamData();
    if (E.S.account && !TEAM.loaded && TEAM.regs) { TEAM.loaded = true; loadTeamData(); }
  }, 1500);
  // 团队页：数据准备好后刷新
  if (['P07', 'P08', 'P08A', 'P08B'].includes(PAGE)) setInterval(() => { if (E.S.account && E.S.ready) loadTeamData(); }, 60000);
}
window.__onReady = () => { start(); };
if (window.__engineReady) start();
})();
