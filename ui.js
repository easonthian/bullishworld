/* UI-only script. No wallet SDK, RPC, contract calls, quotes, transactions or financial calculations.
 * Built from i18n/BULLISH-10.json. */
(() => {
  'use strict';
  const dictionaries = {"zh":{"bonus_rule":"每个直推人，只要这一周自己买入（含复投）累计满 50 U，就算 1 个达标直推，新会员老会员都算，每人每周最多算 1 个。每 3 个达标直推 = 1 份奖金，每周从 0 重新数。每周一 00:00 到周日 24:00（马来西亚时间）为一期，周日结束后结算，奖金池全部分完；没人达标的一周，整池滚入下一周。","r3":"直推 1 级，注册时绑定，不能更改。有订单在手才有直推奖励。活跃奖金：每周（马来西亚时间周一到周日），你的直推人当周自己买入（含复投）累计满 50 U 算 1 个达标直推，新老会员都算，每人每周最多算 1 个；每 3 个达标直推 = 1 份，周日结束后结算，奖金池全部分完。","r1b":"最少 1 U（整数），只能用 USDT。每 100 U：39 U 每日买币 365 天，1 U 买币锁 1 年，10 U 直推奖励，20 U 活跃奖金，21 U 领导提成池（上面没有领导时直接转推广钱包），9 U 推广费用（直接打给推广钱包）。订单里的 BULLISH 只能在 DApp 里卖出，不能转到钱包。","r9":"任何会员可申请成为领导。业绩 = 你和你团队（不含已成为领导的下线）的买入和复投。每笔买入的 21% 全部预留在领导名下。第 1 阶段 5,000 U 提成 5%，之后每 10,000 U 一个阶段，提成 10%、11% …… 封顶 20%，各阶段只算自己那一段业绩，不累加。阶段做满的那一刻：提成变成你可领取的 USDT（不计入 200% 上限）；你的介绍人拿这份提成的 5%；这一阶段预留里剩下的部分转给推广钱包。有效期 30 天，每完成一个阶段加 30 天，没有宽限期；到期时当前阶段没做满，这一阶段预留的钱全部退给推广钱包，资格作废，需要重新申请从头来过，已经领到的提成不受影响。","leader_expiry_note":"每完成一个阶段，有效期在现有基础上加 30 天。没有宽限期：到期时当前阶段没做满，这一阶段预留的钱会全部退给推广钱包，资格作废、从头来过。已经达标的提成不受影响，随时可以领。","leader_intro":"任何会员都可以申请，不收费。申请后，你自己加你团队的买入（含复投）算你的业绩，每笔买入的 21% 会预留在你名下：第 1 阶段 5,000 U 提成 5%，之后每 10,000 U 一个阶段，提成 10%、11% …… 最高 20%，每个阶段单独算。做满一个阶段才拿这个阶段的提成。你团队里的人以后自己申请成领导，他和他的团队就不再算你的业绩。","leader_reserved":"本阶段已预留（做满阶段才分配）","leader_will_get":"做满本阶段你可领提成","leader_earned":"已达标拿到（累计）","leader_expiry":"本阶段期限还剩","home_pot":"本周活跃奖金池","home_pot_sub":"每周推广满 3 个达标直推（直推人当周买入满 50 U），就能得 1 份分红。","team_have":"本周已有 {a} 个达标直推，再有 {b} 个可再得 1 份","team_shares":"恭喜你，本周有 {n} 份分红！","r10h":"拿满 200% 之后","r10":"会员的收入拿满 200% 上限出局后，365 天的每日买币订单仍然继续，买到的币直接销毁；订单里剩下的币在结算时也销毁。出局后可以重新买入，开始新一轮。","r8":"200% 只是收入的上限，不是收益承诺，也没有人担保。每笔买入只有 39% 用于买币，实际能否达到上限取决于市场；越晚卖出拿到的越少，也可能亏损。底池的另一边是 BNB，BNB 的价格会波动，会影响 BULLISH 的买入、卖出和价格。请只用你亏得起的钱参与。","land_t1":"规则写在合约里","land_t2":"所有人一样，永不更改","land_pool":"底池","land_burn":"已销毁币","burn_h":"全网销毁","burn_total":"累计销毁","burn_yest":"昨日销毁","land_price":"价格","land_enter":"连接钱包，进入","land_foot":"点上面的小卡片了解详情 · 买入只能在本 DApp 里进行","tile1h":"没有管理员","tile1p":"不能改、不能停","tile2h":"人人同一规则","tile2p":"包括项目方","tile3h":"底池永久锁死","tile3p":"LP 已烧毁","tile4h":"全部开源","tile4p":"自己查验","back":"返回","rd1h":"每投入 100 U 怎么分","rd1p":"一张图看懂，还有为什么给推广","rd2h":"直推奖励 + 每周活跃奖金","rd2p":"推 3 个账号得 1 份","rd3h":"领导提成","rd3p":"5% 起步，最高 20%","rd4h":"持币、LP、节点分红","rd4p":"要满多少、能拿多少","rd5h":"200% 上限和提现","rd5p":"拿满之后会怎样","rd6h":"风险提示","rd6p":"请先看一遍","rd7h":"合约验证","rd7p":"所有合约地址，自己检查","split_ratio":"分配比例","lg1":"每天买币","lg2":"买币锁 1 年","lg3":"直推奖励","lg4":"每周活跃奖金","lg5":"领导提成","lg6":"推广费用","split_daily":"你投的 39 U 不是一次买完，系统每天自动用一份去买币，连续 365 天。买到的币放在你的订单里，随时可以在 DApp 里卖。","why_h":"为什么给推广这么多？","why_p":"因为项目要靠大家一起推广才会壮大。推广的人多了，买币的人就多，币价才会涨，你手里的币才会升值。推广的人得到奖励，持币的人得到升值，这是互利互惠。","loop1":"推广奖金","loop2":"推广新人","loop3":"新业绩","loop4":"币价上涨","loop5":"币升值，你得收益","bn_h":"怎么算 1 份？","bn_1":"你直推的账号，这一周自己买入或复投，加起来满 50 U，就算 1 个。","bn_2":"每 3 个账号 = 1 份。6 个账号 = 2 份。","bn_3":"每周日结束，奖金池全部分完，不留。","bn_ex":"例子","bn_share1":"1 份","bn_share2":"再 1 份 = 共 2 份","bn_note":"每周一 00:00 重新开始数（马来西亚时间）。老会员这一周再投 50 U 也算。","ld_intro":"任何会员免费申请。你和你团队的买入都算你的业绩。","ld_stairs":"阶段越高，提成越高","ld_stage":"阶段 {n}","ld_s1":"阶段 1：做满 5,000 U 业绩 → 5%","ld_s2":"阶段 2：再做满 10,000 U → 10%","ld_s3":"之后每连续达标 10,000 U，加 1 个点","ld_s4":"最高加到 20%","ld_alone":"每个阶段只算自己那一段业绩，不叠加。","ld_time_h":"时间","ld_time":"每个阶段 30 天内要做满，做满一个阶段再加 30 天。30 天没做满，这一阶段的钱退回，要重新申请。已经拿到的提成不受影响。","dv_intro":"买入、卖出各收 10% 税，分成 5 份，每份 2%。","dv1h":"持币分红","dv1p":"持币价值满 200 U 才有，用 BNB 发放。","dv2h":"LP 分红","dv2p":"LP 价值满 200 U 才有，用 BNB 发放。","dv3h":"节点分红","dv3p":"每个 NODE 100 U，每个最多拿 300 U（买 3 个 = 额度 900 U），拿满就停，用 BNB 发放。","dv_other":"另外两份：项目方 2%、IT 2%（用币发放）。","cp_h":"收入上限 200%","cp_in":"投入 100 U","cp_out":"上限 200 U","cp_count":"计入上限：直推奖励、卖出所得、活跃奖金。不计入：分红、领导提成、锁币卖出。","cp_split_h":"70% 提现，30% 复投","cp_70":"70% 直接提现","cp_30":"30% 复投","cp_split_p":"复投至少 50 U。余额够就直接投，不够可以从钱包补，补进去的钱直接买币，不能提现。复投每 1 U 增加 2 U 额度。","cp_f1":"这一轮结束","cp_f2":"每天买币继续，买到的币直接销毁","cp_f3":"可以重新买入，开始新一轮","rk_1":"· 200% 是上限，不是保证，也没有人担保。","rk_2":"· 底池另一边是 BNB，BNB 价格波动会影响本币。","rk_3":"· 没有第三方审计。","rk_4":"· 请只用亏得起的钱参与。","rk_5":"买入只能在本 DApp 里进行，卖出不受限制，任何人随时可以卖。","vf_intro":"下面每个合约都已在 BscScan 开源。点“查看 BscScan”，自己检查。","vf_how":"小白教程：3 步检查有没有管理员","vf_open":"已开源","vf_view":"查看 BscScan","cn_token":"BULLISH 代币","cn_entry":"入口合约","cn_ledger":"账本","cn_factory":"订单工厂","cn_leader":"领导提成","cn_bonus":"活跃奖金","cn_dist":"分红","cn_lock":"锁币","cn_lpm":"LP 管理","cn_nodes":"节点","cn_guard":"价格防护","cn_swap":"兑换","cn_pair":"底池（PancakeSwap）","hw_h":"3 步检查：有没有管理员","hw_1h":"打开 BULLISH 代币的 BscScan 页面","hw_1p":"点上一页的“查看 BscScan”。","hw_2h":"点 Contract → Read Contract","hw_2p":"在里面找 owner。找不到，说明没有拥有者。","hw_3h":"点 Write Contract","hw_3p":"里面没有 mint（增发）、pause（暂停）、setTax（改税）。你看到的就是全部。","in_admin":"合约没有拥有者、没有后门、不能暂停、不能增发。项目方部署完以后也无法修改任何规则。你可以自己检查。","in_same":"项目方和普通会员用同一个合约、同一个税、同一个上限，没有特权通道。规则对所有人一样，上线后永不更改。","in_lock":"1 万亿币全部放进底池，起始 LP 已经烧毁，没有人能把底池抽走。","in_open":"所有合约都在 BscScan 上开源，每一行代码都能看到，可以自己核对。","in_dapp_h":"为什么只能在 DApp 里买？","in_dapp":"为了让每一笔买入都按规则分配，所以买入只能在 DApp 里进行，在 PancakeSwap 上直接买不进去。卖出不受限制，任何人随时可以在 PancakeSwap 卖。","rg_h":"你被邀请加入 BULLISH","rg_ref":"你的推荐人","rg_noref":"推荐人地址（可以留空）","rg_warn_none":"留空 = 没有推荐人，以后也不能再加。","rg_note":"确认后立刻成为会员，推荐人永久绑定，不能更改。需要少量 BNB 作为 gas 费。","rg_confirm":"确认加入","rg_bad":"地址不对","rg_notmember":"这个推荐人还不是会员","rg_first":"请先确认推荐人","register_hint":"你还没有加入。确认推荐人后，马上成为会员。","register_btn":"确认推荐人并加入","rk_6h":"不多付，不夸大","rk_6":"本项目不会多付（overpay），也不会夸大承诺（overpromise）。所有收益规则都写在合约里，能拿多少、什么时候拿、拿到多少为止（200% 上限），合约都按规则自动处理，没有人可以额外多给或少给。","my_code":"我的推荐码（钱包地址）","rk_7h":"请先确认你所在地的法律","rk_7":"这是区块链上的加密货币（币圈）项目。如果你所在的国家或地区的法律限制参与，请不要参加；如果你仍然参与，责任由你自己承担。","rk_8":"· 活跃奖金里，出局会员等人领不了的部分，会拿去买 BULLISH 并销毁，不归任何钱包。","quote_fail":"暂时拿不到价格，为了保护你，已取消这次操作。请稍后再试。","rk_9":"· 收益满 2 倍出局后，订单每天买入的币，额度会直接销毁，不再给你。","land_members":"会员","land_token_price":"BULLISH 价格","land_dashboard":"进入我的首页","wallet_disconnected":"未连接","copy_wallet":"复制钱包地址","language_choose":"选择语言","close_label":"关闭","language_name":"中文","nav_label":"主导航","nav_home":"首页","nav_buy":"买入","nav_leader":"领导","nav_lp":"LP","nav_team":"团队","nav_rules":"规则","price_chart_label":"价格走势","price_period":"价格周期","range_1h":"1 小时","range_24h":"24 小时","range_7d":"7 天","range_30d":"1 个月","allocation_chart_label":"每 100 U 六项分配","split_daily_short":"39 U 分 365 天逐日买币，买到的币进入订单，可在 DApp 内卖出。","why_p_neutral":"推广有助于扩大参与规模，推广者可按规则获得奖励，持币价值仍取决于市场。","loop4_market":"市场需求变化","loop5_value":"持币价值变化","cycle_label":"推广循环","ui_chart_empty":"等待价格数据","ui_demo":"演示模式","ui_loading":"加载中","ui_pending":"交易处理中","ui_success":"操作成功","ui_error":"操作失败","add_lp_label":"加入 LP","already_claimed":"累计已领取","amount_u":"金额（U）","apply_direct":"免费申请，提交后由合约执行，无需人工审核","apply_submit":"提交申请","approve_usdt":"授权 USDT","balance_label":"余额","become_leader":"成为领导","bonus_pot":"奖金池","buy_bullish":"买入 BULLISH","cap_left":"剩余额度","cap_total":"总额度","cap_used":"已用额度","claim_all_label":"领取全部","claim_label":"领取","claim_usdt":"领取 USDT","claimable_label":"可领取","commission_rate":"提成比例","copy_label":"复制","current_value":"现值","days_365":"/ 365 天","direct_count":"我的直推","direct_leaders":"我直推的领导","direct_list":"直推列表","empty_list":"暂无记录","enter_amount":"请输入金额","enter_remove_amount":"请输入撤出金额","history_label":"历史记录","invite_link":"邀请链接","leader_address":"领导地址","leader_count":"领导人数","leader_intro_5":"直推领导达标后，你获得其阶段提成的 5%","leader_intro_earned":"已达标领导介绍奖励","leader_intro_reserved":"领导介绍奖励预留","leader_performance":"领导业绩","locked_tokens":"锁币","lp_add":"加入","lp_auto_pair":"系统自动配对币种","lp_by_bnb":"按 BNB 数量","lp_by_value":"按 U 价值","lp_estimated":"预计到账","lp_remove":"撤出","lp_title":"LP 流动性","min_buy":"最少 1 U","minus":"−","my_assets":"我的资产","my_dividends":"我的分红","my_income":"累计收入","my_invest":"投入","my_lp":"我的 LP","my_nodes":"我的节点","my_orders":"我的订单","my_referrer":"我的推荐人","my_team":"我的团队","next_share_left":"再得 1 份还差","node_cap_each":"每个额度","node_cap_fixed":"300 U","node_claimed":"累计已领取收益","node_count":"节点数量","node_price_fixed":"100 U","node_title":"节点 NODE","order_day":"订单天数","order_id":"订单编号","order_tokens":"BULLISH（订单中）","paste_label":"粘贴","pending_rewards":"待领分红","per_node":"每个 NODE","performance_owner":"我的业绩目前算给","performance_progress":"业绩进度","plus":"+","qualified_week":"本周达标直推","quantity":"数量","register_without":"无推荐人加入","reinvest_balance":"复投余额","reinvest_label":"复投","sell_all_label":"全部卖出","sell_label":"卖出","shares_week":"本周份数","stage_after":"以后每阶段 10,000 U，加 1 个点","stage_current":"当前阶段","stage_one":"阶段 1 · 5,000 U","stage_rate_10":"10%","stage_rate_11":"11%","stage_rate_11_20":"11%–20%","stage_rate_20":"20%","stage_rate_5":"5%","stage_target":"阶段目标","stage_two":"阶段 2 · 10,000 U","status_label":"状态","team_bonus_total":"累计团队奖金","team_count":"团队总人数","team_volume":"团队累计业绩","total_label":"合计","total_value":"总价值","unit_days":"天","unit_pct":"%","unit_usdt":"USDT","unlock_date":"解锁日期","view_label":"查看","view_node":"查看节点","wallet_label":"钱包地址","week_volume":"本周业绩","weekly_bonus":"活跃奖金","brand_name":"BULLISH","unit_bnb":"BNB","unit_u":"U","ui_empty_value":"—","split_total_u":"100 U","split_39_pct":"39%","split_1_pct":"1%","split_10_pct":"10%","split_20_pct":"20%","split_21_pct":"21%","split_9_pct":"9%","split_39_u":"39 U","split_1_u":"1 U","split_10_u":"10 U","split_20_u":"20 U","split_21_u":"21 U","split_9_u":"9 U","lang_zh":"中文","lang_tw":"繁體中文","lang_en":"English","lang_ms":"Bahasa Melayu","lang_hi":"हिन्दी","lang_vi":"Tiếng Việt","lang_th":"ไทย","lang_ja":"日本語","lang_ko":"한국어","lang_id":"Bahasa Indonesia","guide_num_1":"1","guide_num_2":"2","guide_num_3":"3","bn_roll":"没人达标时，整池滚入下一周。","rate_max":"20%","rate_range":"11% … 20%","ld_excl":"不含已成为领导的下线。","ld_plan":"每笔买入的 21% 预留在领导名下；达标后按本阶段提成结算。介绍人拿该提成的 5%，剩余预留转推广钱包。","tax_piece":"2%","tax_0":"持币","tax_1":"LP","tax_2":"节点","tax_3":"项目方","tax_4":"IT","cap_sale":"卖出所得","cap_dist":"分红","cap_locked":"锁币卖出","cap_yes":"计入上限","cap_no":"不计入上限","cp_more":"没拿满 200% 前，每天买到的币放在订单里，可以继续卖，不会销毁。再投入后，额度按总投入的 2 倍重算。例如先投 100 U，再加 100 U，总额度变成 400 U，已拿到的收入也算在内。","vf_pending":"待验证","vf_check":"查看以下合约的开源状态及地址，点“查看 BscScan”自行检查。","scan_bscscan":"BscScan","scan_contract":"Contract","scan_read_contract":"Read Contract","scan_owner":"owner","scan_roles":"roles","scan_write_contract":"Write Contract","scan_mint":"mint","scan_pause":"pause","scan_settax":"setTax","scan_proxy":"Proxy","scan_implementation":"implementation","hw_caution":"没有 owner 函数不能单独证明没有管理员。还要检查角色权限、代理升级和合约的实际行为。","hw_roles":"同时检查 roles 等角色权限。","hw_proxy":"若使用代理，请核对实现合约及升级权限。","ld_days":"每个阶段 30 天。","guide_demo":"界面示意","verify_tutorial":"查看验证教程","view_contract":"查看合约","same_member":"普通会员","same_contract":"同一个合约","same_tax":"同一个税","same_cap":"同一个上限","initial_lp_note":"起始 LP 对应的流动性不能通过赎回该 LP 抽走；用户之后加入的 LP 可按规则撤出。","rules_detail":"规则详情","smart_contract":"智能合约","sell_channels":"卖出可在 DApp 或 PancakeSwap 进行。","history_all_types":"全部类型","history_all_time":"全部时间","history_search":"搜索交易哈希","history_all":"全部","history_lp":"LP 加入/撤出","history_burn":"销毁","history_lp_add":"加入 LP","history_lp_rm":"撤出 LP","history_team":"团队奖金","history_intro":"领导介绍奖励","history_register":"会员注册","history_settlement":"领导阶段结算","history_details":"记录详情","reward_status":"奖励状态","direct_leader_address":"直推领导地址","history_stage":"领导阶段","history_volume":"阶段业绩","history_commission":"该阶段领导提成","history_rate":"介绍奖励比例","history_amount":"介绍奖励金额","history_time":"结算时间","history_hash":"交易哈希","history_prev":"上一页","history_next":"下一页"},"tw":{"bonus_rule":"每個直推人，只要這一週自己買入（含復投）累計滿 50 U，就算 1 個達標直推，新會員老會員都算，每人每週最多算 1 個。每 3 個達標直推 = 1 份獎金，每週從 0 重新數。每週一 00:00 到週日 24:00（馬來西亞時間）為一期，週日結束後結算，獎金池全部分完；沒人達標的一週，整池滾入下一週。","r3":"直推 1 級，註冊時綁定，不能更改。有訂單在手才有直推獎勵。活躍獎金：每週（馬來西亞時間週一到週日），你的直推人當週自己買入（含復投）累計滿 50 U 算 1 個達標直推，新老會員都算，每人每週最多算 1 個；每 3 個達標直推 = 1 份，週日結束後結算，獎金池全部分完。","r1b":"最少 1 U（整數），只能用 USDT。每 100 U：39 U 每日買幣 365 天，1 U 買幣鎖 1 年，10 U 直推獎勵，20 U 活躍獎金，21 U 領導提成池（上面沒有領導時直接轉推廣錢包），9 U 推廣費用（直接打給推廣錢包）。訂單裡的 BULLISH 只能在 DApp 裡賣出，不能轉到錢包。","r9":"任何會員可申請成為領導。業績 = 你和你團隊（不含已成為領導的下線）的買入和復投。每筆買入的 21% 全部預留在領導名下。第 1 階段 5,000 U 提成 5%，之後每 10,000 U 一個階段，提成 10%、11% …… 封頂 20%，各階段只算自己那一段業績，不累加。階段做滿的那一刻：提成變成你可領取的 USDT（不計入 200% 上限）；你的介紹人拿這份提成的 5%；這一階段預留里剩下的部分轉給推廣錢包。有效期 30 天，每完成一個階段加 30 天，沒有寬限期；到期時當前階段沒做滿，這一階段預留的錢全部退給推廣錢包，資格作廢，需要重新申請從頭來過，已經領到的提成不受影響。","leader_expiry_note":"每完成一個階段，有效期在現有基礎上加 30 天。沒有寬限期：到期時當前階段沒做滿，這一階段預留的錢會全部退給推廣錢包，資格作廢、從頭來過。已經達標的提成不受影響，隨時可以領。","leader_intro":"任何會員都可以申請，不收費。申請後，你自己加你團隊的買入（含復投）算你的業績，每筆買入的 21% 會預留在你名下：第 1 階段 5,000 U 提成 5%，之後每 10,000 U 一個階段，提成 10%、11% …… 最高 20%，每個階段單獨算。做滿一個階段才拿這個階段的提成。你團隊裡的人以後自己申請成領導，他和他的團隊就不再算你的業績。","leader_reserved":"本階段已預留（做滿階段才分配）","leader_will_get":"做滿本階段你可領提成","leader_earned":"已達標拿到（累計）","leader_expiry":"本階段期限還剩","home_pot":"本週活躍獎金池","home_pot_sub":"每週推廣滿 3 個達標直推（直推人當週買入滿 50 U），就能得 1 份分紅。","team_have":"本週已有 {a} 個達標直推，再有 {b} 個可再得 1 份","team_shares":"恭喜你，本週有 {n} 份分紅！","r10h":"拿滿 200% 之後","r10":"會員的收入拿滿 200% 上限出局後，365 天的每日買幣訂單仍然繼續，買到的幣直接銷毀；訂單裡剩下的幣在結算時也銷毀。出局後可以重新買入，開始新一輪。","r8":"200% 只是收入的上限，不是收益承諾，也沒有人擔保。每筆買入只有 39% 用於買幣，實際能否達到上限取決於市場；越晚賣出拿到的越少，也可能虧損。底池的另一邊是 BNB，BNB 的價格會波動，會影響 BULLISH 的買入、賣出和價格。請只用你虧得起的錢參與。","land_t1":"規則寫在合約裡","land_t2":"所有人一樣，永不更改","land_pool":"底池","land_burn":"已銷毀幣","burn_h":"全網銷毀","burn_total":"累計銷毀","burn_yest":"昨日銷毀","land_price":"價格","land_enter":"連接錢包，進入","land_foot":"點上面的小卡片了解詳情 · 買入只能在本 DApp 裡進行","tile1h":"沒有管理員","tile1p":"不能改、不能停","tile2h":"人人同一規則","tile2p":"包括項目方","tile3h":"底池永久鎖死","tile3p":"LP 已燒毀","tile4h":"全部開源","tile4p":"自己查驗","back":"返回","rd1h":"每投入 100 U 怎麼分","rd1p":"一張圖看懂，還有為什麼給推廣","rd2h":"直推獎勵 + 每週活躍獎金","rd2p":"推 3 個帳號得 1 份","rd3h":"領導提成","rd3p":"5% 起步，最高 20%","rd4h":"持幣、LP、節點分紅","rd4p":"要滿多少、能拿多少","rd5h":"200% 上限和提現","rd5p":"拿滿之後會怎樣","rd6h":"風險提示","rd6p":"請先看一遍","rd7h":"合約驗證","rd7p":"所有合約地址，自己檢查","split_ratio":"分配比例","lg1":"每天買幣","lg2":"買幣鎖 1 年","lg3":"直推獎勵","lg4":"每週活躍獎金","lg5":"領導提成","lg6":"推廣費用","split_daily":"你投的 39 U 不是一次買完，系統每天自動用一份去買幣，連續 365 天。買到的幣放在你的訂單裡，隨時可以在 DApp 裡賣。","why_h":"為什麼給推廣這麼多？","why_p":"因為專案要靠大家一起推廣才會壯大。推廣的人多了，買幣的人就多，幣價才會漲，你手裡的幣才會升值。推廣的人得到獎勵，持幣的人得到升值，這是互利互惠。","loop1":"推廣獎金","loop2":"推廣新人","loop3":"新業績","loop4":"幣價上漲","loop5":"幣升值，你得收益","bn_h":"怎麼算 1 份？","bn_1":"你直推的帳號，這一週自己買入或復投，加起來滿 50 U，就算 1 個。","bn_2":"每 3 個帳號 = 1 份。6 個帳號 = 2 份。","bn_3":"每週日結束，獎金池全部分完，不留。","bn_ex":"例子","bn_share1":"1 份","bn_share2":"再 1 份 = 共 2 份","bn_note":"每週一 00:00 重新開始數（馬來西亞時間）。老會員這一週再投 50 U 也算。","ld_intro":"任何會員免費申請。你和你團隊的買入都算你的業績。","ld_stairs":"階段越高，提成越高","ld_stage":"階段 {n}","ld_s1":"階段 1：做滿 5,000 U 業績 → 5%","ld_s2":"階段 2：再做滿 10,000 U → 10%","ld_s3":"之後每連續達標 10,000 U，加 1 個點","ld_s4":"最高加到 20%","ld_alone":"每個階段只算自己那一段業績，不疊加。","ld_time_h":"時間","ld_time":"每個階段 30 天內要做滿，做滿一個階段再加 30 天。30 天沒做滿，這一階段的錢退回，要重新申請。已經拿到的提成不受影響。","dv_intro":"買入、賣出各收 10% 稅，分成 5 份，每份 2%。","dv1h":"持幣分紅","dv1p":"持幣價值滿 200 U 才有，用 BNB 發放。","dv2h":"LP 分紅","dv2p":"LP 價值滿 200 U 才有，用 BNB 發放。","dv3h":"節點分紅","dv3p":"每個 NODE 100 U，每個最多拿 300 U（買 3 個 = 額度 900 U），拿滿就停，用 BNB 發放。","dv_other":"另外兩份：專案方 2%、IT 2%（用幣發放）。","cp_h":"收入上限 200%","cp_in":"投入 100 U","cp_out":"上限 200 U","cp_count":"計入上限：直推獎勵、賣出所得、活躍獎金。不計入：分紅、領導提成、鎖幣賣出。","cp_split_h":"70% 提現，30% 復投","cp_70":"70% 直接提現","cp_30":"30% 復投","cp_split_p":"復投至少 50 U。餘額夠就直接投，不夠可以從錢包補，補進去的錢直接買幣，不能提現。復投每 1 U 增加 2 U 額度。","cp_f1":"這一輪結束","cp_f2":"每天買幣繼續，買到的幣直接銷毀","cp_f3":"可以重新買入，開始新一輪","rk_1":"· 200% 是上限，不是保證，也沒有人擔保。","rk_2":"· 底池另一邊是 BNB，BNB 價格波動會影響本幣。","rk_3":"· 沒有第三方審計。","rk_4":"· 請只用虧得起的錢參與。","rk_5":"買入只能在本 DApp 里進行，賣出不受限制，任何人隨時可以賣。","vf_intro":"下面每個合約都已在 BscScan 開源。點“查看 BscScan”，自己檢查。","vf_how":"新手教學：3 步檢查有沒有管理員","vf_open":"已開源","vf_view":"查看 BscScan","cn_token":"BULLISH 代幣","cn_entry":"入口合約","cn_ledger":"帳本","cn_factory":"訂單工廠","cn_leader":"領導提成","cn_bonus":"活躍獎金","cn_dist":"分紅","cn_lock":"鎖幣","cn_lpm":"LP 管理","cn_nodes":"節點","cn_guard":"價格防護","cn_swap":"兌換","cn_pair":"底池（PancakeSwap）","hw_h":"3 步檢查：有沒有管理員","hw_1h":"打開 BULLISH 代幣的 BscScan 頁面","hw_1p":"點上一頁的“查看 BscScan”。","hw_2h":"點 Contract → Read Contract","hw_2p":"在裡面找 owner。找不到，說明沒有擁有者。","hw_3h":"點 Write Contract","hw_3p":"裡面沒有 mint（增發）、pause（暫停）、setTax（改稅）。你看到的就是全部。","in_admin":"合約沒有擁有者、沒有後門、不能暫停、不能增發。專案方部署完以後也無法修改任何規則。你可以自己檢查。","in_same":"專案方和普通會員用同一個合約、同一個稅、同一個上限，沒有特權通道。規則對所有人一樣，上線後永不更改。","in_lock":"1 萬億幣全部放進底池，起始 LP 已經燒毀，沒有人能把底池抽走。","in_open":"所有合約都在 BscScan 上開源，每一行程式碼都能看到，可以自己核對。","in_dapp_h":"為甚麼只能在 DApp 裡買？","in_dapp":"為了讓每一筆買入都按規則分配，所以買入只能在 DApp 裡進行，在 PancakeSwap 上直接買不進去。賣出不受限制，任何人隨時可以在 PancakeSwap 賣。","rg_h":"你被邀請加入 BULLISH","rg_ref":"你的推薦人","rg_noref":"推薦人地址（可以留空）","rg_warn_none":"留空 = 沒有推薦人，以後也不能再加。","rg_note":"確認後立刻成為會員，推薦人永久綁定，不能更改。需要少量 BNB 作為 gas 費。","rg_confirm":"確認加入","rg_bad":"地址不對","rg_notmember":"這個推薦人還不是會員","rg_first":"請先確認推薦人","register_hint":"你還沒有加入。確認推薦人後，馬上成為會員。","register_btn":"確認推薦人並加入","rk_6h":"不多付，不誇大","rk_6":"本專案不會多付（overpay），也不會誇大承諾（overpromise）。所有收益規則都寫在合約裡，能拿多少、甚麼時候拿、拿到多少為止（200% 上限），合約都按規則自動處理，沒有人可以額外多給或少給。","my_code":"我的推薦碼（錢包地址）","rk_7h":"請先確認你所在地的法律","rk_7":"這是區塊鏈上的加密貨幣（幣圈）專案。如果你所在的國家或地區的法律限制參與，請不要參加；如果你仍然參與，責任由你自己承擔。","rk_8":"· 活躍獎金裡，出局會員等人領不了的部分，會拿去買 BULLISH 並銷毀，不歸任何錢包。","quote_fail":"暫時拿不到價格，為了保護你，已取消這次操作。請稍後再試。","rk_9":"· 收益滿 2 倍出局後，訂單每天買入的幣，額度會直接銷毀，不再給你。","land_members":"會員","land_token_price":"BULLISH 價格","land_dashboard":"進入我的首頁","wallet_disconnected":"未連接","copy_wallet":"複製錢包地址","language_choose":"選擇語言","close_label":"關閉","language_name":"繁體","nav_label":"主導覽","nav_home":"首頁","nav_buy":"買入","nav_leader":"領導","nav_lp":"LP","nav_team":"團隊","nav_rules":"規則","price_chart_label":"價格走勢","price_period":"價格週期","range_1h":"1 小時","range_24h":"24 小時","range_7d":"7 天","range_30d":"1 個月","allocation_chart_label":"每 100 U 六項分配","split_daily_short":"39 U 分 365 天逐日買幣，買到的幣進入訂單，可在 DApp 內賣出。","why_p_neutral":"推廣有助於擴大參與規模，推廣者可按規則獲得獎勵，持幣價值仍取決於市場。","loop4_market":"市場需求變化","loop5_value":"持幣價值變化","cycle_label":"推廣循環","ui_chart_empty":"等待價格資料","ui_demo":"演示模式","ui_loading":"載入中","ui_pending":"交易處理中","ui_success":"操作成功","ui_error":"操作失敗","add_lp_label":"加入 LP","already_claimed":"累計已領取","amount_u":"金額（U）","apply_direct":"免費申請，提交後由合約執行，無需人工審核","apply_submit":"提交申請","approve_usdt":"授權 USDT","balance_label":"餘額","become_leader":"成為領導","bonus_pot":"獎金池","buy_bullish":"買入 BULLISH","cap_left":"剩餘額度","cap_total":"總額度","cap_used":"已用額度","claim_all_label":"領取全部","claim_label":"領取","claim_usdt":"領取 USDT","claimable_label":"可領取","commission_rate":"提成比例","copy_label":"複製","current_value":"現值","days_365":"/ 365 天","direct_count":"我的直推","direct_leaders":"我直推的領導","direct_list":"直推列表","empty_list":"暫無記錄","enter_amount":"請輸入金額","enter_remove_amount":"請輸入撤出金額","history_label":"歷史記錄","invite_link":"邀請連結","leader_address":"領導地址","leader_count":"領導人數","leader_intro_5":"直推領導達標後，你獲得其階段提成的 5%","leader_intro_earned":"已達標領導介紹獎勵","leader_intro_reserved":"領導介紹獎勵預留","leader_performance":"領導業績","locked_tokens":"鎖幣","lp_add":"加入","lp_auto_pair":"系統自動配對幣種","lp_by_bnb":"按 BNB 數量","lp_by_value":"按 U 價值","lp_estimated":"預計到帳","lp_remove":"撤出","lp_title":"LP 流動性","min_buy":"最少 1 U","minus":"−","my_assets":"我的資產","my_dividends":"我的分紅","my_income":"累計收入","my_invest":"投入","my_lp":"我的 LP","my_nodes":"我的節點","my_orders":"我的訂單","my_referrer":"我的推薦人","my_team":"我的團隊","next_share_left":"再得 1 份還差","node_cap_each":"每個額度","node_cap_fixed":"300 U","node_claimed":"累計已領取收益","node_count":"節點數量","node_price_fixed":"100 U","node_title":"節點 NODE","order_day":"訂單天數","order_id":"訂單編號","order_tokens":"BULLISH（訂單中）","paste_label":"貼上","pending_rewards":"待領分紅","per_node":"每個 NODE","performance_owner":"我的業績目前算給","performance_progress":"業績進度","plus":"+","qualified_week":"本週達標直推","quantity":"數量","register_without":"無推薦人加入","reinvest_balance":"復投餘額","reinvest_label":"復投","sell_all_label":"全部賣出","sell_label":"賣出","shares_week":"本週份數","stage_after":"以後每階段 10,000 U，加 1 個點","stage_current":"當前階段","stage_one":"階段 1 · 5,000 U","stage_rate_10":"10%","stage_rate_11":"11%","stage_rate_11_20":"11%–20%","stage_rate_20":"20%","stage_rate_5":"5%","stage_target":"階段目標","stage_two":"階段 2 · 10,000 U","status_label":"狀態","team_bonus_total":"累計團隊獎金","team_count":"團隊總人數","team_volume":"團隊累計業績","total_label":"合計","total_value":"總價值","unit_days":"天","unit_pct":"%","unit_usdt":"USDT","unlock_date":"解鎖日期","view_label":"查看","view_node":"查看節點","wallet_label":"錢包地址","week_volume":"本週業績","weekly_bonus":"活躍獎金","brand_name":"BULLISH","unit_bnb":"BNB","unit_u":"U","ui_empty_value":"—","split_total_u":"100 U","split_39_pct":"39%","split_1_pct":"1%","split_10_pct":"10%","split_20_pct":"20%","split_21_pct":"21%","split_9_pct":"9%","split_39_u":"39 U","split_1_u":"1 U","split_10_u":"10 U","split_20_u":"20 U","split_21_u":"21 U","split_9_u":"9 U","lang_zh":"中文","lang_tw":"繁體中文","lang_en":"English","lang_ms":"Bahasa Melayu","lang_hi":"हिन्दी","lang_vi":"Tiếng Việt","lang_th":"ไทย","lang_ja":"日本語","lang_ko":"한국어","lang_id":"Bahasa Indonesia","guide_num_1":"1","guide_num_2":"2","guide_num_3":"3","bn_roll":"沒人達標時，整池滾入下一週。","rate_max":"20%","rate_range":"11% … 20%","ld_excl":"不含已成為領導的下線。","ld_plan":"每筆買入的 21% 預留在領導名下；達標後按本階段提成結算。介紹人拿該提成的 5%，剩餘預留轉推廣錢包。","tax_piece":"2%","tax_0":"持幣","tax_1":"LP","tax_2":"節點","tax_3":"專案方","tax_4":"IT","cap_sale":"賣出所得","cap_dist":"分紅","cap_locked":"鎖幣賣出","cap_yes":"計入上限","cap_no":"不計入上限","cp_more":"沒拿滿 200% 前，每天買到的幣放在訂單裡，可以繼續賣，不會銷毀。再投入後，額度按總投入的 2 倍重算。例如先投 100 U，再加 100 U，總額度變成 400 U，已拿到的收入也算在內。","vf_pending":"待驗證","vf_check":"查看以下合約的開源狀態及地址，點“查看 BscScan”自行檢查。","scan_bscscan":"BscScan","scan_contract":"Contract","scan_read_contract":"Read Contract","scan_owner":"owner","scan_roles":"roles","scan_write_contract":"Write Contract","scan_mint":"mint","scan_pause":"pause","scan_settax":"setTax","scan_proxy":"Proxy","scan_implementation":"implementation","hw_caution":"沒有 owner 函數不能單獨證明沒有管理員。還要檢查角色權限、代理升級和合約的實際行為。","hw_roles":"同時檢查 roles 等角色權限。","hw_proxy":"若使用代理，請核對實現合約及升級權限。","ld_days":"每個階段 30 天。","guide_demo":"界面示意","verify_tutorial":"查看驗證教程","view_contract":"查看合約","same_member":"普通會員","same_contract":"同一個合約","same_tax":"同一個稅","same_cap":"同一個上限","initial_lp_note":"起始 LP 對應的流動性不能通過贖回該 LP 抽走；用戶之後加入的 LP 可按規則撤出。","rules_detail":"規則詳情","smart_contract":"智慧合約","sell_channels":"賣出可在 DApp 或 PancakeSwap 進行。","history_all_types":"全部類型","history_all_time":"全部時間","history_search":"搜索交易雜湊","history_all":"全部","history_lp":"LP 加入/撤出","history_burn":"銷毀","history_lp_add":"加入 LP","history_lp_rm":"撤出 LP","history_team":"團隊獎金","history_intro":"領導介紹獎勵","history_register":"會員註冊","history_settlement":"領導階段結算","history_details":"記錄詳情","reward_status":"獎勵狀態","direct_leader_address":"直推領導地址","history_stage":"領導階段","history_volume":"階段業績","history_commission":"該階段領導提成","history_rate":"介紹獎勵比例","history_amount":"介紹獎勵金額","history_time":"結算時間","history_hash":"交易雜湊","history_prev":"上一頁","history_next":"下一頁"},"en":{"bonus_rule":"Any direct whose own purchases (including reinvestments) reach 50 U this week counts as 1 qualified direct, new or old member, at most once per week. Every 3 qualified directs = 1 share, counted from 0 each week. A week runs Monday 00:00 to Sunday 24:00 (Malaysia time). It is settled after Sunday and the whole pot is paid out; if nobody qualifies in a week, the pot rolls into the next week.","r3":"One level of direct referral, bound at registration and cannot change. Direct reward needs an active order. Active bonus: each week (Malaysia time, Monday to Sunday), a direct whose own purchases (including reinvestments) reach 50 U that week counts as 1 qualified direct, new or old member, at most once per week. Every 3 qualified directs = 1 share; it is settled after Sunday and the whole pot is paid out.","r1b":"Min 1 U (whole numbers), USDT only. Every 100 U: 39 U daily buy for 365 days, 1 U bought and locked for 1 year, 10 U direct reward, 20 U active bonus, 21 U leader commission pool (sent straight to the promotion wallet if there is no leader above you), 9 U promotion fee (paid straight to the promotion wallet). BULLISH in orders can only be sold in the DApp, not moved to a wallet.","r9":"Any member can apply to become a leader. Performance = purchases and reinvestments by you and your team (excluding downlines who became leaders). 21% of every purchase is reserved under the leader. Stage 1 is 5,000 U at 5%, then every 10,000 U is a stage at 10%, 11% ... capped at 20%; each stage counts only its own volume, not cumulative. The moment a stage is completed: the commission becomes claimable USDT for you (not counted toward the 200% quota); your introducer gets 5% of that commission; whatever is left of the stage reserve goes to the promotion wallet. Validity is 30 days, +30 days for every completed stage, with no grace period. If the current stage is not completed by the expiry, everything reserved for it is returned to the promotion wallet, leader status is cancelled and you must apply again; commissions already earned are not affected.","leader_expiry_note":"Each completed stage adds 30 days to your expiry. There is no grace period: if the current stage is not completed by the expiry, everything reserved for it is returned to the promotion wallet and your leader status is cancelled. Commissions already earned stay claimable at any time.","leader_intro":"Any member can apply, free of charge. After applying, purchases (including reinvestments) by you and your team count as your performance, and 21% of every purchase is reserved under your name: stage 1 is 5,000 U at 5%, then every 10,000 U is a stage at 10%, 11% ... up to 20%, each stage calculated on its own. You get the commission of a stage only when it is completed. If someone in your team later becomes a leader, they and their team no longer count towards you.","leader_reserved":"Reserved this stage (shared out when completed)","leader_will_get":"Commission when this stage is completed","leader_earned":"Earned so far","leader_expiry":"Time left for this stage","home_pot":"Active bonus pot this week","home_pot_sub":"Get 3 qualified directs this week (a direct who buys 50 U this week) to earn 1 share.","team_have":"{a} qualified directs this week, {b} more for another share","team_shares":"Congratulations, you have {n} share(s) this week!","r10h":"After reaching 200%","r10":"When a member reaches the 200% income cap and exits, the 365-day daily buy orders keep running and the coins they buy are burned directly; coins left in the orders are also burned when they are settled. After exiting you can buy again and start a new round.","r8":"200% is only a cap on income, not a promise of returns, and nobody guarantees it. Only 39% of each purchase is used to buy coins, so whether you reach the cap depends on the market; the later you sell the less you get, and you may lose money. The other side of the pool is BNB, whose price moves and affects BULLISH buys, sells and price. Only use money you can afford to lose.","land_t1":"The rules live in the contract","land_t2":"Same for everyone. Never changes.","land_pool":"Pool","land_burn":"Burned","burn_h":"Network burn","burn_total":"Total burned","burn_yest":"Burned yesterday","land_price":"Price","land_enter":"Connect wallet","land_foot":"Tap a card to learn more · Buying is only possible inside this DApp","tile1h":"No admin","tile1p":"Cannot change or stop","tile2h":"Same rules for all","tile2p":"Including the team","tile3h":"Pool locked forever","tile3p":"LP burned","tile4h":"Fully open source","tile4p":"Check it yourself","back":"Back","rd1h":"How every 100 U is split","rd1p":"One chart, and why promotion gets a share","rd2h":"Direct reward + weekly active bonus","rd2p":"3 accounts = 1 share","rd3h":"Leader commission","rd3p":"Starts at 5%, up to 20%","rd4h":"Holding, LP and NODE dividends","rd4p":"Requirements and limits","rd5h":"200% cap and withdrawals","rd5p":"What happens after the cap","rd6h":"Risk notice","rd6p":"Please read first","rd7h":"Contract verification","rd7p":"All contract addresses, check them yourself","split_ratio":"Split","lg1":"Daily buy","lg2":"Locked 1 year","lg3":"Direct reward","lg4":"Weekly active bonus","lg5":"Leader commission","lg6":"Promotion fee","split_daily":"Your 39 U is not bought at once. Every day the system buys one part, for 365 days. The coins sit in your order and you can sell them in the DApp any time.","why_h":"Why does promotion get so much?","why_p":"The project grows only when everyone promotes it. More promoters bring more buyers, the price rises, and the coins you hold become more valuable. Promoters earn rewards and holders gain value. It benefits both sides.","loop1":"Promotion reward","loop2":"New people join","loop3":"New volume","loop4":"Price rises","loop5":"Coins gain value, you profit","bn_h":"How is 1 share counted?","bn_1":"A direct of yours counts as 1 when his own purchases or reinvestments reach 50 U this week.","bn_2":"Every 3 accounts = 1 share. 6 accounts = 2 shares.","bn_3":"At the end of every Sunday the whole pot is paid out, nothing is kept.","bn_ex":"Example","bn_share1":"1 share","bn_share2":"1 more = 2 shares","bn_note":"Counting restarts every Monday 00:00 (Malaysia time). An old member who adds 50 U this week counts too.","ld_intro":"Any member can apply for free. Purchases by you and your team count as your volume.","ld_stairs":"Higher stage, higher commission","ld_stage":"Stage {n}","ld_s1":"Stage 1: complete 5,000 U volume → 5%","ld_s2":"Stage 2: complete another 10,000 U → 10%","ld_s3":"After that, every 10,000 U completed adds 1 point","ld_s4":"Up to a maximum of 20%","ld_alone":"Each stage only counts its own volume, it does not add up.","ld_time_h":"Time","ld_time":"Each stage must be completed within 30 days, and every completed stage adds another 30 days. If it is not completed in time, the money reserved for that stage is returned and you must apply again. Commission already earned is not affected.","dv_intro":"Buying and selling each carry a 10% tax, split into 5 shares of 2%.","dv1h":"Holding dividend","dv1p":"Only when your coins are worth at least 200 U. Paid in BNB.","dv2h":"LP dividend","dv2p":"Only when your LP is worth at least 200 U. Paid in BNB.","dv3h":"NODE dividend","dv3p":"Each NODE costs 100 U and can earn up to 300 U (3 NODEs = 900 U). It stops when full. Paid in BNB.","dv_other":"The other two shares: project 2% and IT 2% (paid in coins).","cp_h":"200% income cap","cp_in":"Invest 100 U","cp_out":"Cap 200 U","cp_count":"Counts toward the cap: direct reward, sell proceeds, active bonus. Does not count: dividends, leader commission, sales of locked coins.","cp_split_h":"70% withdraw, 30% reinvest","cp_70":"70% withdraw","cp_30":"30% reinvest","cp_split_p":"Reinvest at least 50 U. If the balance is enough it is used directly; otherwise top up from your wallet. Money added from the wallet goes straight into buying and cannot be withdrawn. Each 1 U reinvested adds 2 U of quota.","cp_f1":"This round ends","cp_f2":"Daily buys continue and the coins bought are burned","cp_f3":"You can buy again and start a new round","rk_1":"· 200% is a cap, not a promise, and nobody guarantees it.","rk_2":"· The other side of the pool is BNB. BNB price swings affect this coin.","rk_3":"· There is no third-party audit.","rk_4":"· Only use money you can afford to lose.","rk_5":"Buying is only possible inside this DApp. Selling is unrestricted and anyone can sell at any time.","vf_intro":"Every contract below is open source on BscScan. Tap \"View BscScan\" and check it yourself.","vf_how":"Beginner guide: check for an admin in 3 steps","vf_open":"Open source","vf_view":"View BscScan","cn_token":"BULLISH token","cn_entry":"Entry","cn_ledger":"Ledger","cn_factory":"Order factory","cn_leader":"Leader commission","cn_bonus":"Active bonus","cn_dist":"Dividends","cn_lock":"Lock","cn_lpm":"LP manager","cn_nodes":"NODE","cn_guard":"Price guard","cn_swap":"Swap","cn_pair":"Pool (PancakeSwap)","hw_h":"3 steps: is there an admin?","hw_1h":"Open the BULLISH token on BscScan","hw_1p":"Tap \"View BscScan\" on the previous page.","hw_2h":"Tap Contract → Read Contract","hw_2p":"Look for owner. If there is none, there is no owner.","hw_3h":"Tap Write Contract","hw_3p":"There is no mint, pause or setTax. What you see is everything.","in_admin":"The contract has no owner, no backdoor, cannot be paused and cannot mint more. After deployment even the team cannot change any rule. You can check it yourself.","in_same":"The team and ordinary members use the same contract, the same tax and the same cap. There is no privileged channel. The rules are the same for everyone and never change after launch.","in_lock":"All 1 trillion coins are in the pool and the starting LP is burned. Nobody can pull the pool out.","in_open":"Every contract is open source on BscScan. You can read every line and verify it yourself.","in_dapp_h":"Why can I only buy in the DApp?","in_dapp":"So that every purchase is split according to the rules, buying is only possible inside the DApp. You cannot buy directly on PancakeSwap. Selling is unrestricted and anyone can sell on PancakeSwap at any time.","rg_h":"You are invited to BULLISH","rg_ref":"Your sponsor","rg_noref":"Sponsor address (can be left empty)","rg_warn_none":"Empty = no sponsor, and one can never be added later.","rg_note":"After confirming you become a member immediately. The sponsor is bound forever and cannot be changed. A small amount of BNB is needed for gas.","rg_confirm":"Confirm and join","rg_bad":"Invalid address","rg_notmember":"This sponsor is not a member yet","rg_first":"Please confirm your sponsor first","register_hint":"You have not joined yet. Confirm your sponsor to become a member right away.","register_btn":"Confirm sponsor and join","rk_6h":"No overpay, no overpromise","rk_6":"This project does not overpay and does not overpromise. All reward rules are written in the contract: how much you can get, when, and where it stops (the 200% cap) are all handled automatically by the contract. Nobody can pay extra or pay less.","my_code":"My referral code (wallet address)","rk_7h":"Check your local law first","rk_7":"This is a blockchain crypto project. If the laws of your country or region restrict taking part, please do not join. If you still choose to take part, the responsibility is yours alone.","rk_8":"· Active bonus that a member cannot receive (for example after exit) is used to buy BULLISH and burn it. It does not go to any wallet.","quote_fail":"Could not get a price right now. To protect you, this action was cancelled. Please try again shortly.","rk_9":"· After you reach 2x and exit, the coins your order buys each day are burned instead of going to you.","land_members":"Members","land_token_price":"BULLISH price","land_dashboard":"Open my dashboard","wallet_disconnected":"Not connected","copy_wallet":"Copy wallet address","language_choose":"Select language","close_label":"Close","language_name":"EN","nav_label":"Main navigation","nav_home":"Home","nav_buy":"Buy","nav_leader":"Leader","nav_lp":"LP","nav_team":"Team","nav_rules":"Rules","price_chart_label":"Price trend","price_period":"Price period","range_1h":"1 hour","range_24h":"24 hours","range_7d":"7 days","range_30d":"1 month","allocation_chart_label":"Six allocations per 100 U","split_daily_short":"39 U is spread over 365 daily purchases into your order, sellable in the DApp.","why_p_neutral":"Promotion helps grow participation. Promoters may earn rewards under the rules; token value still depends on the market.","loop4_market":"Market demand changes","loop5_value":"Token value changes","cycle_label":"Promotion cycle","ui_chart_empty":"Waiting for price data","ui_demo":"Demo mode","ui_loading":"Loading","ui_pending":"Transaction pending","ui_success":"Operation successful","ui_error":"Operation failed","add_lp_label":"Add LP","already_claimed":"Total claimed","amount_u":"Amount (U)","apply_direct":"Apply free. The contract executes directly without manual review.","apply_submit":"Submit application","approve_usdt":"Approve USDT","balance_label":"Balance","become_leader":"Become a leader","bonus_pot":"Bonus pot","buy_bullish":"Buy BULLISH","cap_left":"Remaining cap","cap_total":"Total cap","cap_used":"Cap used","claim_all_label":"Claim all","claim_label":"Claim","claim_usdt":"Claim USDT","claimable_label":"Claimable","commission_rate":"Commission rate","copy_label":"Copy","current_value":"Current value","days_365":"/ 365 days","direct_count":"My directs","direct_leaders":"My direct leaders","direct_list":"Direct referral list","empty_list":"No records yet","enter_amount":"Enter amount","enter_remove_amount":"Enter withdrawal amount","history_label":"History","invite_link":"Invite link","leader_address":"Leader address","leader_count":"Leader count","leader_intro_5":"Receive 5% of a direct leader’s completed-stage commission.","leader_intro_earned":"Earned leader referral reward","leader_intro_reserved":"Reserved leader referral reward","leader_performance":"Leader performance","locked_tokens":"Locked tokens","lp_add":"Add","lp_auto_pair":"Pairing handled automatically","lp_by_bnb":"By BNB amount","lp_by_value":"By U value","lp_estimated":"Estimated receipt","lp_remove":"Remove","lp_title":"LP liquidity","min_buy":"Min 1 U","minus":"−","my_assets":"My assets","my_dividends":"My dividends","my_income":"Total income","my_invest":"Invested","my_lp":"My LP","my_nodes":"My nodes","my_orders":"My orders","my_referrer":"My sponsor","my_team":"My team","next_share_left":"More needed for 1 additional share","node_cap_each":"Cap per node","node_cap_fixed":"300 U","node_claimed":"Total rewards claimed","node_count":"Node count","node_price_fixed":"100 U","node_title":"NODE","order_day":"Order day","order_id":"Order ID","order_tokens":"BULLISH in orders","paste_label":"Paste","pending_rewards":"Pending dividends","per_node":"Per NODE","performance_owner":"My volume counts toward","performance_progress":"Volume progress","plus":"+","qualified_week":"Qualified directs this week","quantity":"Quantity","register_without":"Join without sponsor","reinvest_balance":"Reinvestment balance","reinvest_label":"Reinvest","sell_all_label":"Sell all","sell_label":"Sell","shares_week":"Shares this week","stage_after":"Then 10,000 U each stage, +1 point","stage_current":"Current stage","stage_one":"Stage 1 · 5,000 U","stage_rate_10":"10%","stage_rate_11":"11%","stage_rate_11_20":"11%–20%","stage_rate_20":"20%","stage_rate_5":"5%","stage_target":"Stage target","stage_two":"Stage 2 · 10,000 U","status_label":"Status","team_bonus_total":"Total team bonus","team_count":"Team members","team_volume":"Total team volume","total_label":"Total","total_value":"Total value","unit_days":"days","unit_pct":"%","unit_usdt":"USDT","unlock_date":"Unlock date","view_label":"View","view_node":"View nodes","wallet_label":"Wallet address","week_volume":"This week’s volume","weekly_bonus":"Active bonus","brand_name":"BULLISH","unit_bnb":"BNB","unit_u":"U","ui_empty_value":"—","split_total_u":"100 U","split_39_pct":"39%","split_1_pct":"1%","split_10_pct":"10%","split_20_pct":"20%","split_21_pct":"21%","split_9_pct":"9%","split_39_u":"39 U","split_1_u":"1 U","split_10_u":"10 U","split_20_u":"20 U","split_21_u":"21 U","split_9_u":"9 U","lang_zh":"中文","lang_tw":"繁體中文","lang_en":"English","lang_ms":"Bahasa Melayu","lang_hi":"हिन्दी","lang_vi":"Tiếng Việt","lang_th":"ไทย","lang_ja":"日本語","lang_ko":"한국어","lang_id":"Bahasa Indonesia","guide_num_1":"1","guide_num_2":"2","guide_num_3":"3","bn_roll":"If nobody qualifies, the whole pot rolls over to next week.","rate_max":"20%","rate_range":"11% … 20%","ld_excl":"Downline members who are already leaders are excluded.","ld_plan":"21% of each purchase is reserved for the leader. Once the stage is complete, its commission is paid, the referrer gets 5% of that commission and the remaining reserve goes to the promotion wallet.","tax_piece":"2%","tax_0":"Holding","tax_1":"LP","tax_2":"Node","tax_3":"Project","tax_4":"IT","cap_sale":"Sell proceeds","cap_dist":"Dividends","cap_locked":"Locked coin sales","cap_yes":"Counts toward cap","cap_no":"Outside cap","cp_more":"Before the 200% cap is reached, daily purchases stay in the order and can be sold. They are not burned. The cap is twice total investment. Adding 100 U to 100 U raises it to 400 U, including income already received.","vf_pending":"Pending","vf_check":"Review the source status and address of each contract. Select “View BscScan” to check.","scan_bscscan":"BscScan","scan_contract":"Contract","scan_read_contract":"Read Contract","scan_owner":"owner","scan_roles":"roles","scan_write_contract":"Write Contract","scan_mint":"mint","scan_pause":"pause","scan_settax":"setTax","scan_proxy":"Proxy","scan_implementation":"implementation","hw_caution":"The absence of an owner function alone cannot prove there is no administrator. Check role permissions, proxy upgrades and actual contract behavior.","hw_roles":"Also inspect roles and other permissions.","hw_proxy":"For a proxy, check the implementation and upgrade permissions.","ld_days":"Each stage lasts 30 days.","guide_demo":"Illustration","verify_tutorial":"View verification guide","view_contract":"View contracts","same_member":"Regular member","same_contract":"Same contract","same_tax":"Same tax","same_cap":"Same cap","initial_lp_note":"The initial LP cannot be redeemed to remove its liquidity. LP added later by users can be withdrawn under the rules.","rules_detail":"Rule details","smart_contract":"Smart contract","sell_channels":"Sell via DApp or PancakeSwap.","history_all_types":"All types","history_all_time":"All time","history_search":"Search transaction hash","history_all":"All","history_lp":"Add/remove LP","history_burn":"Burned","history_lp_add":"Add LP","history_lp_rm":"Remove LP","history_team":"Team bonus","history_intro":"Leader referral reward","history_register":"Member registration","history_settlement":"Leader stage settlement","history_details":"Record details","reward_status":"Reward status","direct_leader_address":"Referred leader address","history_stage":"Leader stage","history_volume":"Stage volume","history_commission":"Leader commission for this stage","history_rate":"Referral reward rate","history_amount":"Referral reward amount","history_time":"Settlement time","history_hash":"Transaction hash","history_prev":"Previous page","history_next":"Next page"},"ms":{"bonus_rule":"Setiap ahli baharu atau lama yang anda rujuk terus dikira sebagai 1 rujukan, maksimum 1 kali seminggu jika belian sendiri termasuk pelaburan semula mencapai 50 U. Setiap 3 rujukan layak = 1 bahagian. Kiraan bermula dari 0 setiap Isnin 00:00 hingga Ahad 24:00 waktu Malaysia. Selepas Ahad seluruh dana diagihkan. Jika tiada yang layak, semua dibawa ke minggu berikutnya.","r3":"Rujukan langsung 1 peringkat ditetapkan semasa pendaftaran dan tidak boleh ditukar. Ganjaran memerlukan pesanan aktif. Bonus aktiviti: Isnin hingga Ahad waktu Malaysia, ahli baharu atau lama yang membeli atau melabur semula sekurang-kurangnya 50 U dikira sebagai 1 rujukan, maksimum 1 kali seminggu. Setiap 3 rujukan layak mendapat 1 bahagian. Seluruh dana dibahagi selepas Ahad.","r1b":"Minimum 1 U dalam nombor bulat, USDT sahaja. Setiap 100 U: 39 U untuk belian harian selama 365 hari, 1 U untuk membeli dan mengunci selama 1 tahun, 10 U ganjaran langsung, 20 U bonus aktiviti, 21 U komisen pemimpin (ke dompet promosi jika tiada pemimpin di atas), 9 U terus ke dompet promosi. BULLISH dalam pesanan hanya boleh dijual dalam DApp dan tidak boleh dipindah ke dompet.","r9":"Semua ahli boleh memohon menjadi pemimpin. Jumlah prestasi merangkumi belian dan pelaburan semula anda dan pasukan, kecuali cabang pemimpin lain. 21% setiap belian diperuntukkan kepada pemimpin. Peringkat 1: 5,000 U pada 5%, kemudian 10,000 U setiap peringkat pada 10%, 11% dan seterusnya hingga 20%. Kiraan berasingan. Apabila siap, komisen boleh dituntut dalam USDT di luar had 200%. Perujuk anda menerima 5% daripada komisen itu dan baki peruntukan ke dompet promosi. Sah 30 hari dan ditambah 30 hari setiap kali peringkat selesai. Tiada tempoh ihsan. Jika gagal sebelum tamat, semua peruntukan peringkat itu ke dompet promosi. Mohon semula dari awal. Komisen yang diterima kekal.","leader_expiry_note":"Setiap peringkat yang selesai menambah 30 hari pada tarikh tamat. Tiada tempoh ihsan. Jika gagal, peruntukan peringkat itu kembali ke dompet promosi dan kelayakan luput. Mulakan semula. Komisen yang telah diperoleh masih boleh dituntut bila-bila masa.","leader_intro":"Semua ahli boleh memohon secara percuma. Belian dan pelaburan semula anda dan pasukan dikira. 21% setiap belian diperuntukkan atas nama anda. Peringkat 1: 5,000 U pada 5%, kemudian 10,000 U setiap peringkat pada 10%, 11% hingga 20%. Setiap peringkat dikira berasingan dan mesti diselesaikan untuk mendapat komisen. Apabila ahli menjadi pemimpin, prestasi ahli itu dan pasukannya tidak lagi dikira untuk anda.","leader_reserved":"Diperuntukkan peringkat ini (diagih setelah lengkap)","leader_will_get":"Komisen apabila peringkat lengkap","leader_earned":"Pendapatan setakat ini","leader_expiry":"Baki masa peringkat ini","home_pot":"Dana bonus aktif minggu ini","home_pot_sub":"3 rujukan layak (belian 50 U minggu ini) memberi 1 bahagian.","team_have":"{a} rujukan layak minggu ini, perlu {b} lagi untuk 1 bahagian tambahan","team_shares":"Tahniah! Anda mendapat {n} bahagian minggu ini!","r10h":"Selepas mencapai 200%","r10":"Selepas keluar pada had 200%, belian harian 365 hari diteruskan. Token baharu dibakar terus dan baki token pesanan dibakar semasa penyelesaian. Anda boleh membeli lagi untuk memulakan pusingan baharu.","r8":"Aset pasangan ialah BNB. 200% hanya had pendapatan, tanpa janji atau jaminan. Hanya 39% setiap belian digunakan untuk membeli token. Hasil bergantung pada pasaran. Semakin lewat dijual, semakin sedikit yang diterima dan anda boleh rugi. Turun naik BNB dalam pasangan kecairan mempengaruhi belian, jualan dan harga BULLISH. Gunakan hanya wang yang anda sanggup rugi.","land_t1":"Peraturan dalam kontrak","land_t2":"Sama untuk semua, tidak berubah","land_pool":"Kolam","land_burn":"Token dibakar","burn_h":"Pembakaran jaringan","burn_total":"Jumlah dibakar","burn_yest":"Dibakar semalam","land_price":"Harga","land_enter":"Sambung dompet","land_foot":"Ketik kad untuk butiran · Pembelian hanya dalam DApp ini","tile1h":"Tiada pentadbir","tile1p":"Tidak boleh ubah atau henti","tile2h":"Peraturan sama untuk semua","tile2p":"Termasuk pasukan","tile3h":"Kolam dikunci selamanya","tile3p":"LP dibakar","tile4h":"Sumber terbuka sepenuhnya","tile4p":"Semak sendiri","back":"Kembali","rd1h":"Agihan setiap 100 U","rd1p":"Satu carta dan sebab promosi diberi bahagian","rd2h":"Ganjaran langsung + bonus aktif mingguan","rd2p":"3 akaun = 1 bahagian","rd3h":"Komisen pemimpin","rd3p":"Bermula 5%, hingga 20%","rd4h":"Dividen pegangan, LP dan NODE","rd4p":"Syarat dan had","rd5h":"Had 200% dan pengeluaran","rd5p":"Selepas had dicapai","rd6h":"Notis risiko","rd6p":"Sila baca dahulu","rd7h":"Pengesahan kontrak","rd7p":"Semua alamat kontrak, semak sendiri","split_ratio":"Agihan","lg1":"Beli harian","lg2":"Kunci 1 tahun","lg3":"Ganjaran langsung","lg4":"Bonus aktif mingguan","lg5":"Komisen pemimpin","lg6":"Yuran promosi","split_daily":"39 U dibahagikan kepada belian harian selama 365 hari. Token masuk ke pesanan dan boleh dijual pada bila-bila masa dalam DApp.","why_h":"Mengapa peruntukan promosi begitu banyak?","why_p":"Projek bergantung pada promosi bersama untuk berkembang. Lebih ramai yang mempromosi boleh menarik pembeli dan meningkatkan harga token. Promoter menerima ganjaran dan pemegang mendapat manfaat jika nilai naik.","loop1":"Ganjaran promosi","loop2":"Ahli baharu menyertai","loop3":"Prestasi baharu","loop4":"Harga token naik","loop5":"Anda untung jika nilai token naik","bn_h":"Bagaimana mendapat 1 bahagian?","bn_1":"Setiap rujukan langsung dikira 1 jika jumlah belian atau pelaburan semula sendiri minggu ini mencapai 50 U.","bn_2":"Setiap 3 akaun = 1 bahagian. 6 akaun = 2 bahagian.","bn_3":"Selepas Ahad seluruh dana diagihkan tanpa baki.","bn_ex":"Contoh","bn_share1":"1 bahagian","bn_share2":"Tambah 1, jumlah 2 bahagian","bn_note":"Kiraan bermula semula Isnin 00:00 waktu Malaysia. Ahli lama yang melabur lagi 50 U minggu ini juga dikira.","ld_intro":"Semua ahli boleh memohon secara percuma. Belian anda dan pasukan dikira sebagai prestasi anda.","ld_stairs":"Peringkat lebih tinggi, komisen lebih tinggi","ld_stage":"Peringkat {n}","ld_s1":"Peringkat 1: capai 5,000 U → 5%","ld_s2":"Peringkat 2: tambah 10,000 U → 10%","ld_s3":"Selepas itu setiap tambahan 10,000 U menaikkan kadar sebanyak 1 mata peratusan.","ld_s4":"Maksimum 20%","ld_alone":"Hanya prestasi peringkat berkenaan dikira, tanpa pengumpulan.","ld_time_h":"Tempoh","ld_time":"Siapkan setiap peringkat dalam 30 hari untuk tambahan 30 hari. Jika gagal dalam 30 hari, peruntukan dikembalikan dan anda perlu memohon semula. Komisen terdahulu kekal.","dv_intro":"Cukai belian dan jualan masing-masing 10%, dibahagi kepada 5 bahagian sebanyak 2% setiap satu.","dv1h":"Dividen pegangan","dv1p":"Nilai pegangan minimum 200 U. Dibayar dalam BNB.","dv2h":"Dividen LP","dv2p":"Nilai LP minimum 200 U. Dibayar dalam BNB.","dv3h":"Dividen nod","dv3p":"Setiap NODE berharga 100 U dengan had 300 U (3 NODE = 900 U). Bayaran BNB berhenti apabila mencapai had.","dv_other":"Selebihnya: projek 2%, IT 2%, dibayar dalam token.","cp_h":"Had pendapatan 200%","cp_in":"Labur 100 U","cp_out":"Had 200 U","cp_count":"Dikira: ganjaran langsung, hasil jualan dan bonus aktiviti. Dikecualikan: dividen, komisen pemimpin dan jualan token terkunci.","cp_split_h":"Keluar 70%, labur semula 30%","cp_70":"Pengeluaran terus 70%","cp_30":"Labur semula 30%","cp_split_p":"Pelaburan semula minimum 50 U. Gunakan baki atau tambah kekurangan dari dompet. Tambahan terus membeli token dan tidak boleh dikeluarkan. Setiap 1 U yang dilabur semula menambah had 2 U.","cp_f1":"Pusingan tamat","cp_f2":"Belian harian diteruskan, token terus dibakar","cp_f3":"Beli lagi untuk pusingan baharu","rk_1":"· 200% ialah had tanpa jaminan sesiapa.","rk_2":"· Pasangan BNB. Turun naik BNB dalam pasangan kecairan mempengaruhi token ini.","rk_3":"· Tiada audit pihak ketiga.","rk_4":"· Gunakan hanya wang yang anda sanggup rugi.","rk_5":"Belian hanya melalui DApp ini. Sesiapa pun boleh menjual pada bila-bila masa.","vf_intro":"Semua kontrak di bawah mempunyai kod sumber terbuka di BscScan. Pilih “Lihat di BscScan” untuk menyemak.","vf_how":"Panduan pemula: 3 langkah menyemak pentadbir","vf_open":"Sumber terbuka","vf_view":"Lihat di BscScan","cn_token":"Token BULLISH","cn_entry":"Kontrak masuk","cn_ledger":"Lejar","cn_factory":"Kilang pesanan","cn_leader":"Komisen pemimpin","cn_bonus":"Bonus aktiviti","cn_dist":"Dividen","cn_lock":"Kunci token","cn_lpm":"Pengurusan LP","cn_nodes":"Nod","cn_guard":"Perlindungan harga","cn_swap":"Pertukaran","cn_pair":"Kolam kecairan (PancakeSwap)","hw_h":"3 langkah menyemak pentadbir","hw_1h":"Buka halaman token BULLISH di BscScan","hw_1p":"Pilih “Lihat di BscScan” pada halaman sebelumnya.","hw_2h":"Pilih Contract → Read Contract","hw_2p":"Cari owner. Jika tiada, pemilik tidak ditunjukkan di sini.","hw_3h":"Pilih Write Contract","hw_3p":"Tiada mint (terbitan), pause (jeda) atau setTax (ubah cukai) dalam senarai ini.","in_admin":"Kontrak tiada pemilik atau pintu belakang, tidak boleh dijeda atau menerbitkan token tambahan. Selepas pelancaran, pasukan juga tidak boleh mengubah peraturan. Semak sendiri.","in_same":"Projek dan ahli biasa berkongsi kontrak, cukai dan had yang sama tanpa keistimewaan. Peraturan kekal selepas pelancaran.","in_lock":"Semua 1 trilion token dimasukkan ke kolam. LP awal dibakar supaya kecairan awal tidak boleh ditebus.","in_open":"Semua kod kontrak boleh disemak baris demi baris di BscScan.","in_dapp_h":"Mengapa hanya boleh beli dalam DApp?","in_dapp":"Untuk memastikan agihan mengikut peraturan, beli melalui DApp sahaja. Belian terus di PancakeSwap tidak dibenarkan. Sesiapa boleh menjual di PancakeSwap pada bila-bila masa.","rg_h":"Anda dijemput menyertai BULLISH","rg_ref":"Penaja anda","rg_noref":"Alamat penaja (boleh kosong)","rg_warn_none":"Kosong = tiada penaja, tidak boleh ditambah kemudian.","rg_note":"Selepas pengesahan anda terus menjadi ahli. Penaja diikat kekal dan tidak boleh diubah. Sedikit BNB diperlukan untuk gas.","rg_confirm":"Sahkan dan sertai","rg_bad":"Alamat tidak sah","rg_notmember":"Penaja ini belum menjadi ahli","rg_first":"Sahkan perujuk dahulu","register_hint":"Anda belum menyertai. Sahkan perujuk untuk terus menjadi ahli.","register_btn":"Sahkan perujuk dan sertai","rk_6h":"Tiada bayaran atau janji berlebihan","rk_6":"Projek tidak membayar atau menjanjikan lebih. Kontrak menentukan amaun, masa dan had pendapatan 200% secara automatik. Tiada siapa boleh menambah atau mengurangkan bayaran.","my_code":"Kod rujukan saya (alamat dompet)","rk_7h":"Semak undang-undang tempatan dahulu","rk_7":"Ini projek mata wang kripto berasaskan blok rantai. Jika undang-undang negara atau wilayah anda mengehadkan penyertaan, jangan sertai. Jika anda tetap menyertai, anda bertanggungjawab sepenuhnya.","rk_8":"· Bonus aktiviti yang tidak boleh dituntut, termasuk oleh ahli yang telah keluar, digunakan untuk membeli dan membakar BULLISH. Tiada dompet menerimanya.","quote_fail":"Harga tidak dapat diperoleh buat masa ini. Untuk melindungi anda, operasi ini dibatalkan. Sila cuba lagi nanti.","rk_9":"· Setelah keluar pada pendapatan 2 kali ganda, token belian harian pesanan terus dibakar dan tidak diberikan kepada anda.","land_members":"Ahli","land_token_price":"Harga BULLISH","land_dashboard":"Buka papan pemuka","wallet_disconnected":"Belum disambung","copy_wallet":"Salin alamat dompet","language_choose":"Pilih bahasa","close_label":"Tutup","language_name":"Melayu","nav_label":"Navigasi utama","nav_home":"Utama","nav_buy":"Beli","nav_leader":"Pemimpin","nav_lp":"LP","nav_team":"Pasukan","nav_rules":"Peraturan","price_chart_label":"Aliran harga","price_period":"Tempoh harga","range_1h":"1 jam","range_24h":"24 jam","range_7d":"7 hari","range_30d":"1 bulan","allocation_chart_label":"Enam agihan setiap 100 U","split_daily_short":"39 U dibahagi untuk pembelian harian selama 365 hari ke dalam pesanan, boleh dijual dalam DApp.","why_p_neutral":"Promosi membantu meluaskan penyertaan. Pempromosi boleh mendapat ganjaran mengikut peraturan; nilai token bergantung pada pasaran.","loop4_market":"Perubahan permintaan pasaran","loop5_value":"Nilai token berubah","cycle_label":"Kitaran promosi","ui_chart_empty":"Menunggu data harga","ui_demo":"Mod demo","ui_loading":"Memuatkan","ui_pending":"Transaksi sedang diproses","ui_success":"Operasi berjaya","ui_error":"Operasi gagal","add_lp_label":"Tambah LP","already_claimed":"Jumlah dituntut","amount_u":"Amaun (U)","apply_direct":"Mohon percuma. Kontrak melaksanakan terus tanpa semakan manual.","apply_submit":"Hantar permohonan","approve_usdt":"Luluskan USDT","balance_label":"Baki","become_leader":"Jadi pemimpin","bonus_pot":"Dana bonus","buy_bullish":"Beli BULLISH","cap_left":"Baki had","cap_total":"Jumlah had","cap_used":"Had digunakan","claim_all_label":"Tuntut semua","claim_label":"Tuntut","claim_usdt":"Tuntut USDT","claimable_label":"Boleh dituntut","commission_rate":"Kadar komisen","copy_label":"Salin","current_value":"Nilai semasa","days_365":"/ 365 hari","direct_count":"Rujukan langsung","direct_leaders":"Pemimpin langsung saya","direct_list":"Senarai rujukan langsung","empty_list":"Tiada rekod lagi","enter_amount":"Masukkan amaun","enter_remove_amount":"Amaun pengeluaran","history_label":"Sejarah","invite_link":"Pautan jemputan","leader_address":"Alamat pemimpin","leader_count":"Bilangan pemimpin","leader_intro_5":"Terima 5% komisen peringkat pemimpin langsung yang lengkap.","leader_intro_earned":"Ganjaran rujukan diperoleh","leader_intro_reserved":"Ganjaran rujukan diperuntukkan","leader_performance":"Prestasi pemimpin","locked_tokens":"Token terkunci","lp_add":"Tambah","lp_auto_pair":"Padanan automatik","lp_by_bnb":"Ikut jumlah BNB","lp_by_value":"Ikut nilai U","lp_estimated":"Anggaran diterima","lp_remove":"Keluarkan","lp_title":"Kecairan LP","min_buy":"Min 1 U","minus":"−","my_assets":"Aset saya","my_dividends":"Dividen saya","my_income":"Jumlah pendapatan","my_invest":"Dilaburkan","my_lp":"LP saya","my_nodes":"Nod saya","my_orders":"Pesanan saya","my_referrer":"Penaja saya","my_team":"Pasukan saya","next_share_left":"Lagi diperlukan untuk 1 bahagian","node_cap_each":"Had setiap nod","node_cap_fixed":"300 U","node_claimed":"Ganjaran telah dituntut","node_count":"Bilangan nod","node_price_fixed":"100 U","node_title":"NODE","order_day":"Hari pesanan","order_id":"ID pesanan","order_tokens":"BULLISH dalam pesanan","paste_label":"Tampal","pending_rewards":"Dividen belum dituntut","per_node":"Setiap NODE","performance_owner":"Prestasi saya dikira untuk","performance_progress":"Kemajuan prestasi","plus":"+","qualified_week":"Rujukan layak minggu ini","quantity":"Kuantiti","register_without":"Sertai tanpa penaja","reinvest_balance":"Baki pelaburan semula","reinvest_label":"Labur semula","sell_all_label":"Jual semua","sell_label":"Jual","shares_week":"Bahagian minggu ini","stage_after":"Seterusnya 10,000 U setiap peringkat, +1 mata","stage_current":"Peringkat semasa","stage_one":"Peringkat 1 · 5,000 U","stage_rate_10":"10%","stage_rate_11":"11%","stage_rate_11_20":"11%–20%","stage_rate_20":"20%","stage_rate_5":"5%","stage_target":"Sasaran peringkat","stage_two":"Peringkat 2 · 10,000 U","status_label":"Status","team_bonus_total":"Jumlah bonus pasukan","team_count":"Bilangan ahli pasukan","team_volume":"Jumlah prestasi pasukan","total_label":"Jumlah","total_value":"Jumlah nilai","unit_days":"hari","unit_pct":"%","unit_usdt":"USDT","unlock_date":"Tarikh buka kunci","view_label":"Lihat","view_node":"Lihat nod","wallet_label":"Alamat dompet","week_volume":"Prestasi minggu ini","weekly_bonus":"Bonus aktif","brand_name":"BULLISH","unit_bnb":"BNB","unit_u":"U","ui_empty_value":"—","split_total_u":"100 U","split_39_pct":"39%","split_1_pct":"1%","split_10_pct":"10%","split_20_pct":"20%","split_21_pct":"21%","split_9_pct":"9%","split_39_u":"39 U","split_1_u":"1 U","split_10_u":"10 U","split_20_u":"20 U","split_21_u":"21 U","split_9_u":"9 U","lang_zh":"中文","lang_tw":"繁體中文","lang_en":"English","lang_ms":"Bahasa Melayu","lang_hi":"हिन्दी","lang_vi":"Tiếng Việt","lang_th":"ไทย","lang_ja":"日本語","lang_ko":"한국어","lang_id":"Bahasa Indonesia","guide_num_1":"1","guide_num_2":"2","guide_num_3":"3","bn_roll":"Jika tiada yang layak, seluruh dana dibawa ke minggu berikutnya.","rate_max":"20%","rate_range":"11% … 20%","ld_excl":"Tidak termasuk ahli bawahan yang sudah menjadi pemimpin.","ld_plan":"21% setiap belian diperuntukkan untuk pemimpin. Selepas sasaran dicapai, komisen peringkat dikira. Perujuk menerima 5% daripada komisen itu, baki peruntukan ke dompet promosi.","tax_piece":"2%","tax_0":"Pegangan","tax_1":"LP","tax_2":"Nod","tax_3":"Projek","tax_4":"IT","cap_sale":"Hasil jualan","cap_dist":"Dividen","cap_locked":"Jualan token terkunci","cap_yes":"Dalam had","cap_no":"Di luar had","cp_more":"Sebelum mencapai 200%, token harian disimpan dalam pesanan untuk dijual, tanpa dibakar. Had dikira semula pada 2 kali jumlah pelaburan. Contoh: 100 U ditambah 100 U memberi had 400 U termasuk pendapatan terdahulu.","vf_pending":"Belum disahkan","vf_check":"Semak status sumber dan alamat kontrak di bawah melalui “Lihat di BscScan”.","scan_bscscan":"BscScan","scan_contract":"Contract","scan_read_contract":"Read Contract","scan_owner":"owner","scan_roles":"roles","scan_write_contract":"Write Contract","scan_mint":"mint","scan_pause":"pause","scan_settax":"setTax","scan_proxy":"Proxy","scan_implementation":"implementation","hw_caution":"Ketiadaan fungsi owner sahaja tidak membuktikan tiada pentadbir. Semak peranan, naik taraf proksi dan tingkah laku sebenar kontrak.","hw_roles":"Semak juga keizinan seperti roles.","hw_proxy":"Jika ada proksi, semak kontrak pelaksanaan dan hak naik taraf.","ld_days":"Setiap peringkat 30 hari.","guide_demo":"Ilustrasi","verify_tutorial":"Lihat panduan pengesahan","view_contract":"Lihat kontrak","same_member":"Ahli biasa","same_contract":"Kontrak yang sama","same_tax":"Cukai yang sama","same_cap":"Had yang sama","initial_lp_note":"LP awal — Kecairan awal tidak boleh dikeluarkan dengan menebus LP awal. LP yang pengguna tambah kemudian boleh dikeluarkan mengikut peraturan.","rules_detail":"Butiran peraturan","smart_contract":"Kontrak pintar","sell_channels":"Jual melalui DApp atau PancakeSwap.","history_all_types":"Semua jenis","history_all_time":"Semua tempoh","history_search":"Cari hash transaksi","history_all":"Semua","history_lp":"Tambah/keluarkan LP","history_burn":"Dibakar","history_lp_add":"Tambah LP","history_lp_rm":"Keluarkan LP","history_team":"Bonus pasukan","history_intro":"Ganjaran rujukan pemimpin","history_register":"Pendaftaran ahli","history_settlement":"Penyelesaian peringkat pemimpin","history_details":"Butiran rekod","reward_status":"Status ganjaran","direct_leader_address":"Alamat pemimpin dirujuk","history_stage":"Peringkat pemimpin","history_volume":"Jumlah peringkat","history_commission":"Komisen pemimpin peringkat ini","history_rate":"Kadar ganjaran rujukan","history_amount":"Amaun ganjaran rujukan","history_time":"Masa penyelesaian","history_hash":"Hash transaksi","history_prev":"Halaman sebelumnya","history_next":"Halaman seterusnya"},"hi":{"bonus_rule":"आपके सीधे रेफ़रल से जुड़े नए या पुराने सदस्य की अपनी साप्ताहिक खरीद पुनर्निवेश सहित 50 U होने पर उसे सप्ताह में केवल 1 बार, 1 पात्र सदस्य के रूप में गिना जाता है। हर 3 पात्र रेफ़रल पर 1 हिस्सा। हर सप्ताह गिनती 0 से शुरू होती है। मलेशिया समय के अनुसार सोमवार 00:00 से रविवार 24:00 तक एक अवधि है। रविवार के बाद पूरा कोष बाँटा जाता है। कोई पात्र न हो तो पूरा कोष अगले सप्ताह जाता है।","r3":"सीधा रेफ़रल 1 स्तर का है और पंजीकरण के बाद बदल नहीं सकता। सीधे रेफ़रल के इनाम के लिए सक्रिय ऑर्डर ज़रूरी है। गतिविधि बोनस के लिए मलेशिया के समय से सोमवार से रविवार तक अपनी खरीद और पुनर्निवेश का कुल 50 U पूरा करने वाला नया या पुराना सीधा रेफ़रल सप्ताह में 1 बार, 1 पात्र सदस्य के रूप में गिना जाता है। हर 3 पात्र रेफ़रल पर 1 हिस्सा। रविवार के बाद पूरा कोष बाँटा जाता है।","r1b":"न्यूनतम 1 U, केवल पूर्ण अंक और USDT। हर 100 U में 39 U से 365 दिन दैनिक खरीद, 1 U से खरीद और 1 साल का लॉक, 10 U सीधा रेफ़रल इनाम, 20 U गतिविधि बोनस, 21 U लीडर कमीशन कोष (ऊपर लीडर न हो तो प्रचार वॉलेट में) और 9 U सीधे प्रचार वॉलेट में। ऑर्डर के BULLISH केवल DApp में बेच सकते हैं, वॉलेट में नहीं भेज सकते।","r9":"कोई भी सदस्य लीडर बन सकता है। आपकी और टीम की खरीद व पुनर्निवेश गिने जाते हैं, दूसरे लीडर की शाखा को छोड़कर। हर खरीद का 21% लीडर के लिए आरक्षित है। चरण 1 में 5,000 U पर 5%, फिर हर 10,000 U पर 10%, 11% से अधिकतम 20% तक। हर चरण अलग है। पूरा होने पर USDT में कमीशन ले सकते हैं, जो 200% सीमा से बाहर है। आपके रेफ़रर को कमीशन का 5% मिलता है और शेष आरक्षित राशि प्रचार वॉलेट में जाती है। अवधि 30 दिन है और हर चरण पूरा करने पर 30 दिन बढ़ती है। अतिरिक्त समय नहीं मिलता। समय पर पूरा न होने पर उस चरण की पूरी आरक्षित राशि प्रचार वॉलेट में लौटती है और पात्रता समाप्त होती है। फिर से आवेदन कर शुरुआत करें। मिला हुआ कमीशन सुरक्षित रहता है।","leader_expiry_note":"हर चरण पूरा करने पर मौजूदा अवधि में 30 दिन जुड़ते हैं। अतिरिक्त समय नहीं मिलता। अवधि समाप्त होने पर अधूरे चरण की पूरी आरक्षित राशि प्रचार वॉलेट में लौटती है और पात्रता समाप्त होती है। फिर से शुरू करना होगा। अर्जित कमीशन कभी भी ले सकते हैं।","leader_intro":"सभी सदस्य मुफ़्त आवेदन कर सकते हैं। आपकी और टीम की खरीद व पुनर्निवेश गिने जाते हैं। हर खरीद का 21% आपके नाम पर आरक्षित होता है। चरण 1 में 5,000 U पर 5%, फिर हर 10,000 U पर 10%, 11% से अधिकतम 20% तक। हर चरण की अलग गणना होती है और पूरा होने पर ही कमीशन मिलता है। सदस्य के लीडर बनने पर उसकी और उसकी टीम की खरीद आपके लिए नहीं गिनी जाएगी।","leader_reserved":"इस चरण का आरक्षित (पूरा होने पर वितरण)","leader_will_get":"चरण पूरा होने पर कमीशन","leader_earned":"अब तक अर्जित","leader_expiry":"इस चरण का शेष समय","home_pot":"इस सप्ताह सक्रिय बोनस पूल","home_pot_sub":"3 योग्य सीधे रेफरल (इस सप्ताह 50 U खरीद) से 1 हिस्सा।","team_have":"इस सप्ताह {a} पात्र रेफ़रल हैं। 1 और हिस्से के लिए {b} और चाहिए।","team_shares":"बधाई! इस सप्ताह आपके हिस्सों की संख्या {n} है।","r10h":"200% तक पहुँचने के बाद","r10":"200% आय सीमा पर चक्र समाप्त होने के बाद भी 365 दिन की दैनिक खरीद जारी रहती है। खरीदे गए टोकन तुरंत बर्न होते हैं और निपटान के समय ऑर्डर में बचे टोकन भी बर्न होते हैं। फिर खरीदकर नया चक्र शुरू कर सकते हैं।","r8":"जोड़ी का दूसरा टोकन BNB है। 200% केवल आय की सीमा है, लाभ का वादा या गारंटी नहीं। हर खरीद का केवल 39% टोकन खरीदने में लगता है। सीमा तक पहुँचना बाज़ार पर निर्भर है। देर से बेचने पर कम मिल सकता है और नुकसान भी संभव है। पूल में BNB की कीमत बदलने से BULLISH की खरीद, बिक्री और कीमत प्रभावित होती है। केवल उतना पैसा लगाएँ जितना खो सकते हैं।","land_t1":"नियम अनुबंध में लिखे हैं","land_t2":"सबके लिए समान, कभी नहीं बदलते","land_pool":"पूल","land_burn":"बर्न किए गए टोकन","burn_h":"नेटवर्क बर्न","burn_total":"कुल बर्न","burn_yest":"कल बर्न हुआ","land_price":"कीमत","land_enter":"वॉलेट कनेक्ट करें","land_foot":"जानकारी के लिए कार्ड दबाएँ · खरीद केवल इस DApp में","tile1h":"कोई व्यवस्थापक नहीं","tile1p":"न बदल सकता, न रोक सकता","tile2h":"सबके लिए समान नियम","tile2p":"टीम भी","tile3h":"पूल हमेशा लॉक","tile3p":"LP बर्न हो चुका","tile4h":"पूरी तरह ओपन सोर्स","tile4p":"स्वयं जाँचें","back":"वापस","rd1h":"हर 100 U का बँटवारा","rd1p":"एक चार्ट और प्रचार का हिस्सा क्यों","rd2h":"सीधा पुरस्कार + साप्ताहिक सक्रिय बोनस","rd2p":"3 खाते = 1 हिस्सा","rd3h":"लीडर कमीशन","rd3p":"5% से शुरू, अधिकतम 20%","rd4h":"होल्डिंग, LP और NODE लाभांश","rd4p":"आवश्यकताएँ और सीमाएँ","rd5h":"200% सीमा और निकासी","rd5p":"सीमा के बाद क्या होता है","rd6h":"जोखिम सूचना","rd6p":"कृपया पहले पढ़ें","rd7h":"अनुबंध सत्यापन","rd7p":"सभी अनुबंध पते, स्वयं जाँचें","split_ratio":"आवंटन","lg1":"दैनिक खरीद","lg2":"1 साल लॉक","lg3":"सीधा रेफ़रल पुरस्कार","lg4":"साप्ताहिक सक्रिय बोनस","lg5":"लीडर कमीशन","lg6":"प्रचार शुल्क","split_daily":"39 U को 365 दिनों में बाँटकर हर दिन अपने आप खरीद होती है। टोकन आपके ऑर्डर में आते हैं और DApp में कभी भी बेच सकते हैं।","why_h":"प्रचार को इतना अधिक क्यों?","why_p":"परियोजना बढ़ाने के लिए सभी का प्रचार ज़रूरी है। प्रचार बढ़ने से खरीदार बढ़ सकते हैं और कीमत बढ़ सकती है। प्रचार करने वालों को इनाम और धारकों को कीमत बढ़ने पर लाभ मिलता है।","loop1":"प्रचार पुरस्कार","loop2":"नए लोग जुड़ते हैं","loop3":"नया कारोबार","loop4":"टोकन की कीमत बढ़ना","loop5":"कीमत बढ़ने पर लाभ","bn_h":"1 हिस्सा कैसे मिलता है?","bn_1":"आपके सीधे रेफ़रल की अपनी खरीद और पुनर्निवेश इस सप्ताह कुल 50 U होने पर उसे 1 गिना जाता है।","bn_2":"हर 3 खाते = 1 हिस्सा। 6 खाते = 2 हिस्से।","bn_3":"हर रविवार के अंत में बिना कुछ बचाए पूरा कोष बाँटा जाता है।","bn_ex":"उदाहरण","bn_share1":"1 हिस्सा","bn_share2":"1 और, कुल 2 हिस्से","bn_note":"हर सोमवार 00:00 मलेशिया समय पर गिनती फिर शुरू होती है। इस सप्ताह 50 U फिर लगाने वाले पुराने सदस्य भी गिने जाते हैं।","ld_intro":"कोई भी सदस्य मुफ्त आवेदन कर सकता है। आपकी और टीम की खरीद आपका प्रदर्शन है।","ld_stairs":"ऊँचा चरण, अधिक कमीशन","ld_stage":"चरण {n}","ld_s1":"चरण 1: 5,000 U पूरा करें → 5%","ld_s2":"चरण 2: और 10,000 U → 10%","ld_s3":"फिर हर अतिरिक्त 10,000 U पर दर 1 प्रतिशत अंक बढ़ती है।","ld_s4":"अधिकतम 20%","ld_alone":"हर चरण की गणना अलग है। पहले के चरण नहीं जुड़ते।","ld_time_h":"समय","ld_time":"हर चरण 30 दिन में पूरा करने पर 30 दिन और मिलते हैं। 30 दिन में पूरा न होने पर आरक्षित राशि वापस जाती है और नया आवेदन करना होगा। मिला हुआ कमीशन नहीं बदलता।","dv_intro":"खरीद और बिक्री पर अलग-अलग 10% कर है, जिसे 5 हिस्सों में 2% प्रति हिस्सा बाँटा जाता है।","dv1h":"होल्डिंग लाभांश","dv1p":"टोकन का मूल्य कम से कम 200 U हो। भुगतान BNB में।","dv2h":"LP लाभांश","dv2p":"LP का मूल्य कम से कम 200 U हो। भुगतान BNB में।","dv3h":"NODE लाभांश","dv3p":"हर NODE की कीमत 100 U और सीमा 300 U है (3 की सीमा 900 U)। BNB भुगतान सीमा पर बंद होता है।","dv_other":"बाकी हिस्से टोकन में: परियोजना 2%, IT 2%।","cp_h":"200% आय सीमा","cp_in":"निवेश 100 U","cp_out":"सीमा 200 U","cp_count":"शामिल: सीधा रेफ़रल इनाम, बिक्री की राशि और गतिविधि बोनस। बाहर: लाभांश, लीडर कमीशन और लॉक टोकन की बिक्री।","cp_split_h":"70% निकासी, 30% पुनर्निवेश","cp_70":"70% सीधी निकासी","cp_30":"30% पुनर्निवेश","cp_split_p":"पुनर्निवेश कम से कम 50 U है। शेष राशि कम हो तो वॉलेट से अंतर भरें। यह पैसा सीधे टोकन खरीदता है और निकाला नहीं जा सकता। हर 1 U पुनर्निवेश पर सीमा 2 U बढ़ती है।","cp_f1":"चक्र समाप्त","cp_f2":"दैनिक खरीद जारी, टोकन तुरंत बर्न","cp_f3":"फिर खरीदकर नया चक्र शुरू करें","rk_1":"· 200% सीमा है। कोई गारंटी नहीं देता।","rk_2":"· जोड़ी BNB की है। पूल की जोड़ी में BNB की कीमत बदलने से इस टोकन पर असर पड़ता है।","rk_3":"· किसी स्वतंत्र तीसरे पक्ष ने ऑडिट नहीं किया है।","rk_4":"· केवल उतना पैसा लगाएँ जितना खो सकते हैं।","rk_5":"खरीद सिर्फ़ इस DApp में होती है। कोई भी कभी भी बेच सकता है।","vf_intro":"नीचे सभी कॉन्ट्रैक्ट का सोर्स कोड BscScan पर सार्वजनिक है। जाँच के लिए “BscScan पर देखें” चुनें।","vf_how":"नए लोगों के लिए: एडमिन जाँचने के 3 चरण","vf_open":"सोर्स सार्वजनिक","vf_view":"BscScan पर देखें","cn_token":"BULLISH टोकन","cn_entry":"प्रवेश कॉन्ट्रैक्ट","cn_ledger":"बहीखाता","cn_factory":"ऑर्डर फ़ैक्टरी","cn_leader":"लीडर कमीशन","cn_bonus":"गतिविधि बोनस","cn_dist":"लाभांश","cn_lock":"टोकन लॉक","cn_lpm":"LP प्रबंधन","cn_nodes":"नोड","cn_guard":"कीमत सुरक्षा","cn_swap":"एक्सचेंज","cn_pair":"लिक्विडिटी पूल (PancakeSwap)","hw_h":"एडमिन जाँचने के 3 चरण","hw_1h":"BscScan पर BULLISH टोकन का पेज खोलें","hw_1p":"पिछले पेज पर “BscScan पर देखें” दबाएँ।","hw_2h":"Contract → Read Contract चुनें","hw_2p":"owner खोजें। न मिले तो यहाँ मालिक दिखाई नहीं देता।","hw_3h":"Write Contract चुनें","hw_3p":"इस सूची में mint (अतिरिक्त जारी करना), pause (रोकना) और setTax (कर बदलना) नहीं हैं।","in_admin":"कॉन्ट्रैक्ट का कोई मालिक या गुप्त रास्ता नहीं है। इसे रोकना या अतिरिक्त टोकन जारी करना संभव नहीं है। लागू होने के बाद टीम भी नियम नहीं बदल सकती। आप स्वयं जाँच सकते हैं।","in_same":"परियोजना और सामान्य सदस्यों के लिए वही कॉन्ट्रैक्ट, कर और सीमा हैं। कोई विशेषाधिकार नहीं। लॉन्च के बाद सभी के लिए नियम समान और स्थायी हैं।","in_lock":"सभी 1 लाख करोड़ टोकन पूल में डाले गए। शुरुआती LP बर्न होने से शुरुआती लिक्विडिटी नहीं निकाली जा सकती।","in_open":"सभी कॉन्ट्रैक्ट का कोड BscScan पर सार्वजनिक है। हर पंक्ति जाँच सकते हैं।","in_dapp_h":"केवल DApp में ही खरीद क्यों?","in_dapp":"नियम के अनुसार बँटवारे के लिए केवल DApp में खरीद सकते हैं। PancakeSwap पर सीधे खरीद नहीं सकते, पर कोई भी कभी भी PancakeSwap पर बेच सकता है।","rg_h":"आपको BULLISH में आमंत्रित किया गया है","rg_ref":"आपका प्रायोजक","rg_noref":"प्रायोजक पता (खाली छोड़ सकते हैं)","rg_warn_none":"खाली = कोई प्रायोजक नहीं, बाद में नहीं जुड़ सकता।","rg_note":"पुष्टि के बाद तुरंत सदस्य बनेंगे। प्रायोजक स्थायी है, बदला नहीं जा सकता। gas के लिए थोड़ा BNB चाहिए।","rg_confirm":"पुष्टि करें और जुड़ें","rg_bad":"अमान्य पता","rg_notmember":"यह प्रायोजक अभी सदस्य नहीं है","rg_first":"पहले रेफ़रर की पुष्टि करें","register_hint":"आप अभी सदस्य नहीं हैं। रेफ़रर की पुष्टि करते ही आप सदस्य बन जाएँगे।","register_btn":"रेफ़रर की पुष्टि कर जुड़ें","rk_6h":"न अतिरिक्त भुगतान, न बढ़ा-चढ़ाकर वादा","rk_6":"परियोजना न अधिक भुगतान करती है, न बढ़ा-चढ़ाकर वादा। राशि, समय और आय सीमा (200%) कॉन्ट्रैक्ट के नियमों से अपने आप तय होते हैं। कोई भी राशि घटा या बढ़ा नहीं सकता।","my_code":"मेरा रेफरल कोड (वॉलेट पता)","rk_7h":"पहले स्थानीय कानून जाँचें","rk_7":"यह ब्लॉकचेन पर आधारित क्रिप्टोकरेंसी परियोजना है। यदि आपके देश या क्षेत्र का कानून भागीदारी को सीमित करता है तो भाग न लें। फिर भी भाग लेने पर पूरी ज़िम्मेदारी आपकी है।","rk_8":"· चक्र पूरा कर चुके सदस्यों या अन्य लोगों का न मिल सकने वाला गतिविधि बोनस BULLISH खरीदकर बर्न करने में लगता है। यह किसी वॉलेट में नहीं जाता।","quote_fail":"अभी मूल्य नहीं मिल सका। आपकी सुरक्षा के लिए यह कार्रवाई रद्द कर दी गई है। थोड़ी देर में फिर कोशिश करें।","rk_9":"· आय 2 गुना होने पर चक्र समाप्त होता है। इसके बाद रोज़ खरीदे गए टोकन तुरंत बर्न होते हैं और आपको नहीं मिलते।","land_members":"सदस्य","land_token_price":"BULLISH मूल्य","land_dashboard":"मेरा डैशबोर्ड खोलें","wallet_disconnected":"कनेक्ट नहीं","copy_wallet":"वॉलेट पता कॉपी करें","language_choose":"भाषा चुनें","close_label":"बंद करें","language_name":"हिन्दी","nav_label":"मुख्य नेविगेशन","nav_home":"होम","nav_buy":"खरीदें","nav_leader":"लीडर","nav_lp":"LP","nav_team":"टीम","nav_rules":"नियम","price_chart_label":"मूल्य रुझान","price_period":"मूल्य अवधि","range_1h":"1 घंटा","range_24h":"24 घंटे","range_7d":"7 दिन","range_30d":"1 महीना","allocation_chart_label":"हर 100 U के छह हिस्से","split_daily_short":"39 U से 365 दिनों तक रोज़ खरीद आपके ऑर्डर में जाती है, जिसे DApp में बेच सकते हैं।","why_p_neutral":"प्रचार भागीदारी बढ़ाने में मदद करता है। नियमों के अनुसार पुरस्कार मिल सकते हैं; टोकन मूल्य बाज़ार पर निर्भर है।","loop4_market":"बाज़ार की माँग में बदलाव","loop5_value":"टोकन मूल्य में बदलाव","cycle_label":"प्रचार चक्र","ui_chart_empty":"मूल्य डेटा की प्रतीक्षा","ui_demo":"डेमो मोड","ui_loading":"लोड हो रहा है","ui_pending":"लेनदेन लंबित","ui_success":"कार्रवाई सफल","ui_error":"कार्रवाई विफल","add_lp_label":"LP जोड़ें","already_claimed":"कुल प्राप्त","amount_u":"राशि (U)","apply_direct":"मुफ्त आवेदन। अनुबंध सीधे निष्पादित करता है, मानवीय समीक्षा नहीं।","apply_submit":"आवेदन भेजें","approve_usdt":"USDT अनुमोदित करें","balance_label":"शेष","become_leader":"लीडर बनें","bonus_pot":"बोनस पूल","buy_bullish":"BULLISH खरीदें","cap_left":"शेष सीमा","cap_total":"कुल सीमा","cap_used":"प्रयुक्त सीमा","claim_all_label":"सभी प्राप्त करें","claim_label":"प्राप्त करें","claim_usdt":"USDT प्राप्त करें","claimable_label":"प्राप्त करने योग्य","commission_rate":"कमीशन दर","copy_label":"कॉपी","current_value":"वर्तमान मूल्य","days_365":"/ 365 दिन","direct_count":"मेरे सीधे रेफरल","direct_leaders":"मेरे सीधे लीडर","direct_list":"सीधे रेफरल सूची","empty_list":"अभी कोई रिकॉर्ड नहीं","enter_amount":"राशि दर्ज करें","enter_remove_amount":"निकासी राशि दर्ज करें","history_label":"इतिहास","invite_link":"आमंत्रण लिंक","leader_address":"लीडर पता","leader_count":"लीडर संख्या","leader_intro_5":"सीधे लीडर के पूरे चरण के कमीशन का 5% प्राप्त करें।","leader_intro_earned":"अर्जित लीडर रेफरल","leader_intro_reserved":"आरक्षित लीडर रेफरल","leader_performance":"लीडर प्रदर्शन","locked_tokens":"लॉक टोकन","lp_add":"जोड़ें","lp_auto_pair":"स्वचालित जोड़ी","lp_by_bnb":"BNB मात्रा के अनुसार","lp_by_value":"U मूल्य के अनुसार","lp_estimated":"अनुमानित प्राप्ति","lp_remove":"निकालें","lp_title":"LP तरलता","min_buy":"न्यूनतम 1 U","minus":"−","my_assets":"मेरी संपत्ति","my_dividends":"मेरे लाभांश","my_income":"कुल आय","my_invest":"निवेशित","my_lp":"मेरा LP","my_nodes":"मेरे नोड","my_orders":"मेरे ऑर्डर","my_referrer":"मेरा प्रायोजक","my_team":"मेरी टीम","next_share_left":"अगले 1 हिस्से के लिए और","node_cap_each":"प्रति नोड सीमा","node_cap_fixed":"300 U","node_claimed":"कुल प्राप्त पुरस्कार","node_count":"नोड संख्या","node_price_fixed":"100 U","node_title":"NODE","order_day":"ऑर्डर दिन","order_id":"ऑर्डर आईडी","order_tokens":"ऑर्डर में BULLISH","paste_label":"चिपकाएँ","pending_rewards":"लंबित लाभांश","per_node":"प्रति NODE","performance_owner":"मेरा प्रदर्शन जिसके लिए गिना जाता है","performance_progress":"प्रदर्शन प्रगति","plus":"+","qualified_week":"इस सप्ताह योग्य रेफरल","quantity":"मात्रा","register_without":"प्रायोजक के बिना जुड़ें","reinvest_balance":"पुनर्निवेश शेष","reinvest_label":"पुनर्निवेश","sell_all_label":"सब बेचें","sell_label":"बेचें","shares_week":"इस सप्ताह हिस्से","stage_after":"फिर हर चरण 10,000 U, +1 अंक","stage_current":"वर्तमान चरण","stage_one":"चरण 1 · 5,000 U","stage_rate_10":"10%","stage_rate_11":"11%","stage_rate_11_20":"11%–20%","stage_rate_20":"20%","stage_rate_5":"5%","stage_target":"चरण लक्ष्य","stage_two":"चरण 2 · 10,000 U","status_label":"स्थिति","team_bonus_total":"कुल टीम बोनस","team_count":"टीम सदस्य","team_volume":"कुल टीम प्रदर्शन","total_label":"कुल","total_value":"कुल मूल्य","unit_days":"दिन","unit_pct":"%","unit_usdt":"USDT","unlock_date":"अनलॉक तारीख","view_label":"देखें","view_node":"नोड देखें","wallet_label":"वॉलेट पता","week_volume":"इस सप्ताह प्रदर्शन","weekly_bonus":"सक्रिय बोनस","brand_name":"BULLISH","unit_bnb":"BNB","unit_u":"U","ui_empty_value":"—","split_total_u":"100 U","split_39_pct":"39%","split_1_pct":"1%","split_10_pct":"10%","split_20_pct":"20%","split_21_pct":"21%","split_9_pct":"9%","split_39_u":"39 U","split_1_u":"1 U","split_10_u":"10 U","split_20_u":"20 U","split_21_u":"21 U","split_9_u":"9 U","lang_zh":"中文","lang_tw":"繁體中文","lang_en":"English","lang_ms":"Bahasa Melayu","lang_hi":"हिन्दी","lang_vi":"Tiếng Việt","lang_th":"ไทย","lang_ja":"日本語","lang_ko":"한국어","lang_id":"Bahasa Indonesia","guide_num_1":"1","guide_num_2":"2","guide_num_3":"3","bn_roll":"कोई पात्र न हो तो पूरा कोष अगले सप्ताह जाता है।","rate_max":"20%","rate_range":"11% … 20%","ld_excl":"लीडर बन चुके अधीनस्थ सदस्य शामिल नहीं हैं।","ld_plan":"हर खरीद का 21% लीडर के लिए आरक्षित है। लक्ष्य पूरा होने पर चरण का कमीशन तय होता है। रेफ़रर को उस कमीशन का 5% और प्रचार वॉलेट को बाकी आरक्षित राशि मिलती है।","tax_piece":"2%","tax_0":"धारक","tax_1":"LP","tax_2":"नोड","tax_3":"परियोजना","tax_4":"IT","cap_sale":"बिक्री राशि","cap_dist":"लाभांश","cap_locked":"लॉक टोकन बिक्री","cap_yes":"सीमा में","cap_no":"सीमा से बाहर","cp_more":"200% से पहले रोज़ खरीदे टोकन ऑर्डर में रहते हैं और बेचे जा सकते हैं, बर्न नहीं होते। अतिरिक्त निवेश पर सीमा कुल निवेश की 2 गुना होती है। उदाहरण: 100 U में 100 U और जोड़ने पर सीमा 400 U है, जिसमें पहले की आय शामिल है।","vf_pending":"जाँच बाकी","vf_check":"नीचे कॉन्ट्रैक्ट का पता और सोर्स की स्थिति जाँचने के लिए “BscScan पर देखें” चुनें।","scan_bscscan":"BscScan","scan_contract":"Contract","scan_read_contract":"Read Contract","scan_owner":"owner","scan_roles":"roles","scan_write_contract":"Write Contract","scan_mint":"mint","scan_pause":"pause","scan_settax":"setTax","scan_proxy":"Proxy","scan_implementation":"implementation","hw_caution":"केवल owner फ़ंक्शन न होने से एडमिन की अनुपस्थिति साबित नहीं होती। भूमिकाएँ, प्रॉक्सी अपग्रेड और कॉन्ट्रैक्ट का व्यवहार भी जाँचें।","hw_roles":"roles जैसी अनुमतियाँ भी जाँचें।","hw_proxy":"प्रॉक्सी हो तो मूल कार्यान्वयन और अपग्रेड अधिकार जाँचें।","ld_days":"हर चरण 30 दिन का है।","guide_demo":"उदाहरण स्क्रीन","verify_tutorial":"सत्यापन गाइड देखें","view_contract":"कॉन्ट्रैक्ट देखें","same_member":"सामान्य सदस्य","same_contract":"एक ही कॉन्ट्रैक्ट","same_tax":"एक ही कर","same_cap":"एक ही सीमा","initial_lp_note":"शुरुआती LP — शुरुआती LP भुनाकर उसकी लिक्विडिटी नहीं निकाल सकते। बाद में जोड़े गए LP नियमों के अनुसार निकाल सकते हैं।","rules_detail":"नियमों का विवरण","smart_contract":"स्मार्ट कॉन्ट्रैक्ट","sell_channels":"DApp या PancakeSwap पर बेच सकते हैं।","history_all_types":"सभी प्रकार","history_all_time":"सभी अवधि","history_search":"लेनदेन हैश खोजें","history_all":"सभी","history_lp":"LP जोड़ें/निकालें","history_burn":"जलाया गया","history_lp_add":"LP जोड़ें","history_lp_rm":"LP निकालें","history_team":"टीम बोनस","history_intro":"लीडर रेफ़रल इनाम","history_register":"सदस्य पंजीकरण","history_settlement":"लीडर चरण निपटान","history_details":"रिकॉर्ड विवरण","reward_status":"इनाम की स्थिति","direct_leader_address":"रेफ़र किए लीडर का पता","history_stage":"लीडर चरण","history_volume":"चरण की कुल खरीद","history_commission":"इस चरण का लीडर कमीशन","history_rate":"रेफ़रल इनाम दर","history_amount":"रेफ़रल इनाम राशि","history_time":"निपटान समय","history_hash":"लेनदेन हैश","history_prev":"पिछला पेज","history_next":"अगला पेज"},"vi":{"bonus_rule":"Mỗi thành viên mới hoặc cũ do bạn trực tiếp giới thiệu được tính 1 người, tối đa 1 lần mỗi tuần nếu tổng mua và tái đầu tư của chính họ đạt 50 U. Cứ 3 người đủ điều kiện = 1 phần. Tính lại từ 0 mỗi tuần, từ thứ Hai 00:00 đến Chủ nhật 24:00 giờ Malaysia. Sau Chủ nhật, quỹ được chia hết. Nếu không ai đủ điều kiện, toàn bộ quỹ chuyển sang tuần sau.","r3":"Giới thiệu trực tiếp 1 cấp, cố định khi đăng ký. Phải còn lệnh mới có thưởng trực tiếp. Thưởng hoạt động: từ thứ Hai đến Chủ nhật giờ Malaysia, người mới hay cũ do bạn giới thiệu tự mua và tái đầu tư tổng cộng đủ 50 U được tính 1 người, tối đa 1 lần mỗi tuần. Cứ 3 người đủ điều kiện được 1 phần. Quỹ được chia hết sau Chủ nhật.","r1b":"Tối thiểu 1 U, số nguyên, chỉ dùng USDT. Mỗi 100 U: 39 U mua hằng ngày trong 365 ngày, 1 U mua rồi khóa 1 năm, 10 U thưởng trực tiếp, 20 U thưởng hoạt động, 21 U quỹ hoa hồng trưởng nhóm (chuyển về ví quảng bá nếu không có trưởng nhóm cấp trên), 9 U chuyển thẳng vào ví quảng bá. BULLISH trong lệnh chỉ được bán trên DApp, không thể chuyển về ví.","r9":"Mọi thành viên có thể đăng ký làm trưởng nhóm. Doanh số gồm mua và tái đầu tư của bạn và nhóm, trừ nhánh đã thành trưởng nhóm. Mỗi lần mua giữ riêng 21% cho trưởng nhóm. Giai đoạn 1 đạt 5,000 U hưởng 5%, sau đó mỗi 10,000 U hưởng 10%, 11% đến tối đa 20%. Tính riêng từng giai đoạn. Khi đạt, bạn có thể nhận hoa hồng bằng USDT ngoài hạn mức 200%. Người giới thiệu nhận 5% hoa hồng này, phần dự trữ còn lại vào ví quảng bá. Hiệu lực 30 ngày, mỗi giai đoạn hoàn thành cộng 30 ngày. Không có thời gian ân hạn. Nếu hết hạn chưa đạt, toàn bộ dự trữ giai đoạn đó về ví quảng bá và tư cách bị hủy. Phải đăng ký lại từ đầu. Hoa hồng đã nhận không bị ảnh hưởng.","leader_expiry_note":"Mỗi giai đoạn hoàn thành cộng 30 ngày vào hạn hiện tại. Không có ân hạn. Nếu chưa đạt khi hết hạn, toàn bộ dự trữ giai đoạn đó về ví quảng bá và bạn mất tư cách, phải bắt đầu lại. Hoa hồng đã đạt vẫn có thể nhận bất cứ lúc nào.","leader_intro":"Mọi thành viên đăng ký miễn phí. Mua và tái đầu tư của bạn và nhóm tính vào doanh số. Mỗi lần mua giữ riêng 21% cho bạn. Giai đoạn 1 đạt 5,000 U hưởng 5%, sau đó mỗi 10,000 U hưởng 10%, 11% đến tối đa 20%. Tính riêng và chỉ trả hoa hồng khi hoàn thành từng giai đoạn. Khi thành viên trở thành trưởng nhóm, doanh số của họ và nhóm họ không còn tính cho bạn.","leader_reserved":"Dự trữ giai đoạn (phân bổ khi hoàn thành)","leader_will_get":"Hoa hồng khi hoàn thành giai đoạn","leader_earned":"Đã đạt lũy kế","leader_expiry":"Thời gian còn lại giai đoạn này","home_pot":"Quỹ thưởng hoạt động tuần này","home_pot_sub":"3 người trực tiếp đạt chuẩn (mua 50 U tuần này) được 1 phần.","team_have":"Tuần này có {a} người đủ điều kiện, cần thêm {b} người để có thêm 1 phần","team_shares":"Chúc mừng! Tuần này bạn có {n} phần!","r10h":"Sau khi đạt 200%","r10":"Sau khi đạt trần thu nhập 200% và kết thúc vòng, lệnh mua hằng ngày trong 365 ngày vẫn tiếp tục. Token mua được đốt ngay, số còn trong lệnh cũng bị đốt khi quyết toán. Bạn có thể mua lại để bắt đầu vòng mới.","r8":"Tài sản ghép cặp là BNB. 200% chỉ là trần thu nhập, không hứa hẹn hay bảo đảm lợi nhuận. Chỉ 39% mỗi lần mua dùng để mua token. Có đạt trần hay không tùy thị trường. Bán càng muộn có thể nhận càng ít và có thể lỗ. Biến động của BNB trong cặp thanh khoản ảnh hưởng đến giao dịch và giá BULLISH. Chỉ dùng tiền bạn có thể chấp nhận mất.","land_t1":"Quy tắc nằm trong hợp đồng","land_t2":"Mọi người như nhau, không đổi","land_pool":"Bể thanh khoản","land_burn":"Token đã đốt","burn_h":"Đốt toàn mạng","burn_total":"Tổng đã đốt","burn_yest":"Đã đốt hôm qua","land_price":"Giá","land_enter":"Kết nối ví","land_foot":"Tap thẻ để xem chi tiết · Chỉ mua trong DApp này","tile1h":"Không quản trị viên","tile1p":"Không thể sửa hoặc dừng","tile2h":"Quy tắc như nhau","tile2p":"Đội dự án cũng vậy","tile3h":"Bể khóa vĩnh viễn","tile3p":"LP đã đốt","tile4h":"Mã nguồn mở toàn bộ","tile4p":"Tự kiểm tra","back":"Quay lại","rd1h":"Mỗi 100 U được chia thế nào","rd1p":"Một biểu đồ và lý do chia cho quảng bá","rd2h":"Thưởng giới thiệu + thưởng hoạt động tuần","rd2p":"3 tài khoản = 1 phần","rd3h":"Hoa hồng lãnh đạo","rd3p":"Từ 5%, tối đa 20%","rd4h":"Cổ tức nắm giữ, LP và NODE","rd4p":"Điều kiện và giới hạn","rd5h":"Hạn mức 200% và rút tiền","rd5p":"Sau khi đạt hạn mức","rd6h":"Thông báo rủi ro","rd6p":"Vui lòng đọc trước","rd7h":"Xác minh hợp đồng","rd7p":"Mọi địa chỉ hợp đồng, tự kiểm tra","split_ratio":"Phân bổ","lg1":"Mua hằng ngày","lg2":"Khóa 1 năm","lg3":"Thưởng giới thiệu","lg4":"Thưởng hoạt động tuần","lg5":"Hoa hồng lãnh đạo","lg6":"Phí quảng bá","split_daily":"39 U được chia để tự động mua mỗi ngày trong 365 ngày. Token vào lệnh và có thể bán bất cứ lúc nào trên DApp.","why_h":"Tại sao dành nhiều cho quảng bá?","why_p":"Dự án cần mọi người cùng quảng bá để phát triển. Quảng bá có thể thu hút người mua và giúp giá tăng. Người quảng bá nhận thưởng, người giữ hưởng lợi khi giá tăng.","loop1":"Thưởng quảng bá","loop2":"Người mới tham gia","loop3":"Doanh số mới","loop4":"Giá token tăng","loop5":"Bạn hưởng lợi khi giá tăng","bn_h":"Cách tính 1 phần?","bn_1":"Người bạn trực tiếp giới thiệu được tính 1 nếu tuần này chính họ mua hoặc tái đầu tư tổng cộng đủ 50 U.","bn_2":"Cứ 3 tài khoản = 1 phần. 6 tài khoản = 2 phần.","bn_3":"Quỹ được chia hết sau mỗi Chủ nhật, không giữ lại.","bn_ex":"Ví dụ","bn_share1":"1 phần","bn_share2":"Thêm 1 phần, tổng 2 phần","bn_note":"Tính lại vào thứ Hai 00:00 giờ Malaysia. Thành viên cũ đầu tư thêm 50 U tuần này cũng được tính.","ld_intro":"Mọi thành viên đăng ký miễn phí. Giao dịch mua của bạn và đội nhóm tính vào doanh số của bạn.","ld_stairs":"Giai đoạn cao hơn, hoa hồng cao hơn","ld_stage":"Giai đoạn {n}","ld_s1":"Giai đoạn 1: đạt 5,000 U → 5%","ld_s2":"Giai đoạn 2: thêm 10,000 U → 10%","ld_s3":"Sau đó mỗi lần đạt thêm 10,000 U, tăng 1 điểm phần trăm.","ld_s4":"Tối đa 20%","ld_alone":"Doanh số mỗi giai đoạn tính riêng, không cộng dồn.","ld_time_h":"Thời hạn","ld_time":"Hoàn thành trong 30 ngày để được cộng 30 ngày. Nếu sau 30 ngày chưa đạt, tiền dự trữ được hoàn lại và bạn phải đăng ký lại. Hoa hồng đã nhận không bị ảnh hưởng.","dv_intro":"Mua và bán đều chịu thuế 10%, chia 5 phần, mỗi phần 2%.","dv1h":"Cổ tức nắm giữ","dv1p":"Giá trị nắm giữ phải đạt 200 U. Trả bằng BNB.","dv2h":"Cổ tức LP","dv2p":"Giá trị LP phải đạt 200 U. Trả bằng BNB.","dv3h":"Cổ tức NODE","dv3p":"Mỗi NODE giá 100 U, nhận tối đa 300 U (3 NODE = 900 U). Trả bằng BNB và dừng khi đủ hạn mức.","dv_other":"Các phần còn lại: dự án 2%, IT 2%, trả bằng token.","cp_h":"Giới hạn thu nhập 200%","cp_in":"Đầu tư 100 U","cp_out":"Trần 200 U","cp_count":"Tính vào trần: thưởng trực tiếp, tiền bán và thưởng hoạt động. Không tính: cổ tức, hoa hồng trưởng nhóm và tiền bán token khóa.","cp_split_h":"Rút 70%, tái đầu tư 30%","cp_70":"Rút trực tiếp 70%","cp_30":"Tái đầu tư 30%","cp_split_p":"Tái đầu tư tối thiểu 50 U. Dùng số dư hoặc bù từ ví nếu thiếu. Tiền bù dùng ngay để mua token, không rút được. Mỗi 1 U tái đầu tư tăng hạn mức 2 U.","cp_f1":"Kết thúc vòng này","cp_f2":"Vẫn mua hằng ngày và đốt token ngay","cp_f3":"Mua lại để bắt đầu vòng mới","rk_1":"· 200% là trần, không ai bảo đảm.","rk_2":"· Cặp với BNB. Giá BNB trong cặp thanh khoản ảnh hưởng đến token này.","rk_3":"· Chưa được bên thứ ba kiểm toán.","rk_4":"· Chỉ dùng tiền bạn có thể chấp nhận mất.","rk_5":"Chỉ mua trên DApp này. Ai cũng có thể bán bất cứ lúc nào.","vf_intro":"Mã nguồn các hợp đồng bên dưới đã công khai trên BscScan. Chọn “Xem trên BscScan” để kiểm tra.","vf_how":"Hướng dẫn 3 bước kiểm tra quản trị viên","vf_open":"Đã mở mã nguồn","vf_view":"Xem trên BscScan","cn_token":"Token BULLISH","cn_entry":"Hợp đồng đầu vào","cn_ledger":"Sổ cái","cn_factory":"Bộ tạo lệnh","cn_leader":"Hoa hồng trưởng nhóm","cn_bonus":"Thưởng hoạt động","cn_dist":"Cổ tức","cn_lock":"Khóa token","cn_lpm":"Quản lý LP","cn_nodes":"Nút","cn_guard":"Bảo vệ giá","cn_swap":"Hoán đổi","cn_pair":"Pool thanh khoản (PancakeSwap)","hw_h":"3 bước kiểm tra quản trị viên","hw_1h":"Mở trang token BULLISH trên BscScan","hw_1p":"Chọn “Xem trên BscScan” ở trang trước.","hw_2h":"Chọn Contract → Read Contract","hw_2p":"Tìm owner. Nếu không thấy, chủ sở hữu không hiển thị ở đây.","hw_3h":"Chọn Write Contract","hw_3p":"Danh sách này không có mint (phát hành thêm), pause (tạm dừng) hay setTax (đổi thuế).","in_admin":"Hợp đồng không có chủ sở hữu hay cửa hậu, không thể tạm dừng hay phát hành thêm. Sau triển khai, dự án cũng không thể đổi quy tắc. Bạn có thể tự kiểm tra.","in_same":"Dự án và thành viên dùng chung hợp đồng, thuế và hạn mức, không có đặc quyền. Quy tắc như nhau và không đổi sau khi ra mắt.","in_lock":"Toàn bộ 1 nghìn tỷ token đã vào pool. LP ban đầu đã bị đốt nên không thể rút thanh khoản ban đầu.","in_open":"Mã nguồn mọi hợp đồng công khai trên BscScan, có thể kiểm tra từng dòng.","in_dapp_h":"Vì sao chỉ mua trên DApp?","in_dapp":"Để phân bổ đúng quy tắc, chỉ được mua trên DApp, không mua trực tiếp trên PancakeSwap. Ai cũng có thể bán trên PancakeSwap bất cứ lúc nào.","rg_h":"Bạn được mời tham gia BULLISH","rg_ref":"Người giới thiệu của bạn","rg_noref":"Địa chỉ người giới thiệu (có thể để trống)","rg_warn_none":"Trống = không có người giới thiệu, sau này không thể thêm.","rg_note":"Sau khi xác nhận bạn trở thành thành viên ngay. Người giới thiệu gắn vĩnh viễn, không đổi được. Cần một ít BNB phí gas.","rg_confirm":"Xác nhận tham gia","rg_bad":"Địa chỉ không hợp lệ","rg_notmember":"Người giới thiệu này chưa là thành viên","rg_first":"Hãy xác nhận người giới thiệu trước","register_hint":"Bạn chưa tham gia. Xác nhận người giới thiệu để trở thành thành viên ngay.","register_btn":"Xác nhận người giới thiệu và tham gia","rk_6h":"Không trả dư, không hứa quá mức","rk_6":"Dự án không trả dư hay hứa quá mức. Hợp đồng tự xử lý số tiền, thời điểm và trần thu nhập 200% theo quy tắc. Không ai có thể tự tăng hoặc giảm khoản trả.","my_code":"Mã giới thiệu (địa chỉ ví)","rk_7h":"Hãy kiểm tra luật nơi bạn sống","rk_7":"Đây là dự án tiền mã hóa trên blockchain. Nếu luật tại quốc gia hoặc khu vực của bạn hạn chế tham gia, xin đừng tham gia. Nếu vẫn tham gia, bạn hoàn toàn tự chịu trách nhiệm.","rk_8":"· Thưởng hoạt động không thể nhận, kể cả của thành viên đã kết thúc vòng, được dùng để mua và đốt BULLISH, không chuyển cho ví nào.","quote_fail":"Chưa lấy được giá. Để bảo vệ bạn, thao tác đã bị hủy. Vui lòng thử lại sau.","rk_9":"· Sau khi thu nhập đạt 2 lần và kết thúc vòng, token lệnh mua hằng ngày sẽ bị đốt ngay, không trả cho bạn.","land_members":"Thành viên","land_token_price":"Giá BULLISH","land_dashboard":"Mở trang của tôi","wallet_disconnected":"Chưa kết nối","copy_wallet":"Sao chép địa chỉ ví","language_choose":"Chọn ngôn ngữ","close_label":"Đóng","language_name":"Việt","nav_label":"Điều hướng chính","nav_home":"Trang chủ","nav_buy":"Mua","nav_leader":"Lãnh đạo","nav_lp":"LP","nav_team":"Đội nhóm","nav_rules":"Quy tắc","price_chart_label":"Xu hướng giá","price_period":"Kỳ giá","range_1h":"1 giờ","range_24h":"24 giờ","range_7d":"7 ngày","range_30d":"1 tháng","allocation_chart_label":"Sáu khoản phân bổ mỗi 100 U","split_daily_short":"39 U được mua mỗi ngày trong 365 ngày vào đơn hàng, có thể bán trong DApp.","why_p_neutral":"Quảng bá giúp mở rộng tham gia. Người quảng bá có thể nhận thưởng theo quy tắc; giá trị token vẫn phụ thuộc thị trường.","loop4_market":"Thay đổi nhu cầu thị trường","loop5_value":"Giá trị token thay đổi","cycle_label":"Chu trình quảng bá","ui_chart_empty":"Chờ dữ liệu giá","ui_demo":"Chế độ demo","ui_loading":"Đang tải","ui_pending":"Giao dịch đang xử lý","ui_success":"Thao tác thành công","ui_error":"Thao tác thất bại","add_lp_label":"Thêm LP","already_claimed":"Đã nhận lũy kế","amount_u":"Số tiền (U)","apply_direct":"Đăng ký miễn phí, hợp đồng thực thi trực tiếp, không cần duyệt thủ công.","apply_submit":"Gửi đơn đăng ký","approve_usdt":"Cho phép USDT","balance_label":"Số dư","become_leader":"Trở thành lãnh đạo","bonus_pot":"Quỹ thưởng","buy_bullish":"Mua BULLISH","cap_left":"Hạn mức còn lại","cap_total":"Tổng hạn mức","cap_used":"Hạn mức đã dùng","claim_all_label":"Nhận tất cả","claim_label":"Nhận","claim_usdt":"Nhận USDT","claimable_label":"Có thể nhận","commission_rate":"Tỷ lệ hoa hồng","copy_label":"Sao chép","current_value":"Giá trị hiện tại","days_365":"/ 365 ngày","direct_count":"Giới thiệu trực tiếp","direct_leaders":"Lãnh đạo trực tiếp","direct_list":"Danh sách giới thiệu","empty_list":"Chưa có bản ghi","enter_amount":"Nhập số tiền","enter_remove_amount":"Nhập số tiền rút","history_label":"Lịch sử","invite_link":"Liên kết mời","leader_address":"Địa chỉ lãnh đạo","leader_count":"Số lãnh đạo","leader_intro_5":"Nhận 5% hoa hồng giai đoạn đã hoàn thành của lãnh đạo trực tiếp.","leader_intro_earned":"Thưởng giới thiệu đã đạt","leader_intro_reserved":"Thưởng giới thiệu dự trữ","leader_performance":"Doanh số lãnh đạo","locked_tokens":"Token khóa","lp_add":"Thêm","lp_auto_pair":"Ghép cặp tự động","lp_by_bnb":"Theo lượng BNB","lp_by_value":"Theo giá trị U","lp_estimated":"Ước tính nhận","lp_remove":"Rút","lp_title":"Thanh khoản LP","min_buy":"Tối thiểu 1 U","minus":"−","my_assets":"Tài sản của tôi","my_dividends":"Cổ tức của tôi","my_income":"Tổng thu nhập","my_invest":"Đã đầu tư","my_lp":"LP của tôi","my_nodes":"NODE của tôi","my_orders":"Đơn của tôi","my_referrer":"Người giới thiệu","my_team":"Đội nhóm của tôi","next_share_left":"Còn thiếu cho 1 phần nữa","node_cap_each":"Hạn mức mỗi NODE","node_cap_fixed":"300 U","node_claimed":"Thưởng đã nhận lũy kế","node_count":"Số lượng NODE","node_price_fixed":"100 U","node_title":"NODE","order_day":"Ngày của đơn","order_id":"Mã đơn","order_tokens":"BULLISH trong đơn","paste_label":"Dán","pending_rewards":"Cổ tức chờ nhận","per_node":"Mỗi NODE","performance_owner":"Doanh số tính cho","performance_progress":"Tiến độ doanh số","plus":"+","qualified_week":"Giới thiệu đạt chuẩn tuần này","quantity":"Số lượng","register_without":"Tham gia không người giới thiệu","reinvest_balance":"Số dư tái đầu tư","reinvest_label":"Tái đầu tư","sell_all_label":"Bán tất cả","sell_label":"Bán","shares_week":"Số phần tuần này","stage_after":"Sau đó mỗi giai đoạn 10,000 U, +1 điểm","stage_current":"Giai đoạn hiện tại","stage_one":"Giai đoạn 1 · 5,000 U","stage_rate_10":"10%","stage_rate_11":"11%","stage_rate_11_20":"11%–20%","stage_rate_20":"20%","stage_rate_5":"5%","stage_target":"Mục tiêu giai đoạn","stage_two":"Giai đoạn 2 · 10,000 U","status_label":"Trạng thái","team_bonus_total":"Thưởng đội nhóm lũy kế","team_count":"Thành viên đội nhóm","team_volume":"Doanh số đội nhóm lũy kế","total_label":"Tổng","total_value":"Tổng giá trị","unit_days":"ngày","unit_pct":"%","unit_usdt":"USDT","unlock_date":"Ngày mở khóa","view_label":"Xem","view_node":"Xem NODE","wallet_label":"Địa chỉ ví","week_volume":"Doanh số tuần này","weekly_bonus":"Thưởng hoạt động","brand_name":"BULLISH","unit_bnb":"BNB","unit_u":"U","ui_empty_value":"—","split_total_u":"100 U","split_39_pct":"39%","split_1_pct":"1%","split_10_pct":"10%","split_20_pct":"20%","split_21_pct":"21%","split_9_pct":"9%","split_39_u":"39 U","split_1_u":"1 U","split_10_u":"10 U","split_20_u":"20 U","split_21_u":"21 U","split_9_u":"9 U","lang_zh":"中文","lang_tw":"繁體中文","lang_en":"English","lang_ms":"Bahasa Melayu","lang_hi":"हिन्दी","lang_vi":"Tiếng Việt","lang_th":"ไทย","lang_ja":"日本語","lang_ko":"한국어","lang_id":"Bahasa Indonesia","guide_num_1":"1","guide_num_2":"2","guide_num_3":"3","bn_roll":"Nếu không ai đủ điều kiện, toàn bộ quỹ chuyển sang tuần sau.","rate_max":"20%","rate_range":"11% … 20%","ld_excl":"Không tính tuyến dưới đã trở thành trưởng nhóm.","ld_plan":"21% mỗi lần mua được giữ riêng cho trưởng nhóm. Khi đạt, tính hoa hồng giai đoạn đó. Người giới thiệu nhận 5% hoa hồng, phần dự trữ còn lại về ví quảng bá.","tax_piece":"2%","tax_0":"Nắm giữ","tax_1":"LP","tax_2":"Nút","tax_3":"Dự án","tax_4":"IT","cap_sale":"Tiền bán","cap_dist":"Cổ tức","cap_locked":"Bán token khóa","cap_yes":"Tính vào trần","cap_no":"Ngoài trần","cp_more":"Trước khi đạt 200%, token mua hằng ngày vẫn trong lệnh để bán, không bị đốt. Sau khi đầu tư thêm, trần bằng 2 lần tổng vốn. Ví dụ: 100 U thêm 100 U thì trần là 400 U, gồm cả thu nhập đã nhận.","vf_pending":"Chờ xác minh","vf_check":"Kiểm tra trạng thái mã nguồn và địa chỉ hợp đồng bên dưới qua “Xem trên BscScan”.","scan_bscscan":"BscScan","scan_contract":"Contract","scan_read_contract":"Read Contract","scan_owner":"owner","scan_roles":"roles","scan_write_contract":"Write Contract","scan_mint":"mint","scan_pause":"pause","scan_settax":"setTax","scan_proxy":"Proxy","scan_implementation":"implementation","hw_caution":"Không có hàm owner chưa đủ chứng minh không có quản trị viên. Cần kiểm tra quyền theo vai trò, nâng cấp proxy và hoạt động thực tế của hợp đồng.","hw_roles":"Kiểm tra cả quyền như roles.","hw_proxy":"Nếu dùng proxy, kiểm tra hợp đồng triển khai và quyền nâng cấp.","ld_days":"Mỗi giai đoạn 30 ngày.","guide_demo":"Minh họa","verify_tutorial":"Xem hướng dẫn xác minh","view_contract":"Xem hợp đồng","same_member":"Thành viên thường","same_contract":"Cùng hợp đồng","same_tax":"Cùng mức thuế","same_cap":"Cùng hạn mức","initial_lp_note":"LP ban đầu — Không thể đổi LP ban đầu để rút thanh khoản đó. LP người dùng thêm sau có thể rút theo quy tắc.","rules_detail":"Chi tiết quy tắc","smart_contract":"Hợp đồng thông minh","sell_channels":"Có thể bán trên DApp hoặc PancakeSwap.","history_all_types":"Tất cả loại","history_all_time":"Mọi thời điểm","history_search":"Tìm mã băm giao dịch","history_all":"Tất cả","history_lp":"Thêm/rút LP","history_burn":"Đã đốt","history_lp_add":"Thêm LP","history_lp_rm":"Rút LP","history_team":"Thưởng nhóm","history_intro":"Thưởng giới thiệu trưởng nhóm","history_register":"Đăng ký thành viên","history_settlement":"Quyết toán giai đoạn trưởng nhóm","history_details":"Chi tiết bản ghi","reward_status":"Trạng thái thưởng","direct_leader_address":"Địa chỉ trưởng nhóm được giới thiệu","history_stage":"Giai đoạn trưởng nhóm","history_volume":"Doanh số giai đoạn","history_commission":"Hoa hồng trưởng nhóm giai đoạn này","history_rate":"Tỷ lệ thưởng giới thiệu","history_amount":"Số tiền thưởng giới thiệu","history_time":"Thời gian quyết toán","history_hash":"Mã băm giao dịch","history_prev":"Trang trước","history_next":"Trang sau"},"th":{"bonus_rule":"สมาชิกใหม่หรือเก่าที่คุณแนะนำโดยตรงและซื้อเองรวมการลงทุนซ้ำครบ 50 U ในสัปดาห์นั้น นับได้คนละ 1 สิทธิ์ สูงสุด 1 ครั้งต่อสัปดาห์ ทุก 3 คนที่ผ่านเกณฑ์ได้ 1 ส่วน เริ่มนับจาก 0 ทุกสัปดาห์ ตั้งแต่วันจันทร์ 00:00 ถึงวันอาทิตย์ 24:00 ตามเวลามาเลเซีย เมื่อสิ้นวันอาทิตย์จะแบ่งเงินทั้งหมด หากไม่มีผู้ผ่านเกณฑ์จะยกยอดทั้งหมดไปสัปดาห์หน้า","r3":"การแนะนำโดยตรง 1 ชั้นผูกตอนสมัครและเปลี่ยนไม่ได้ ต้องมีคำสั่งซื้ออยู่จึงได้รางวัล โบนัสกิจกรรมคิดจากวันจันทร์ถึงวันอาทิตย์ตามเวลามาเลเซีย สมาชิกใหม่หรือเก่าที่คุณแนะนำและซื้อเองรวมลงทุนซ้ำครบ 50 U นับคนละ 1 สิทธิ์ สูงสุด 1 ครั้งต่อสัปดาห์ ทุก 3 คนได้ 1 ส่วน แบ่งทั้งหมดเมื่อสิ้นวันอาทิตย์","r1b":"ขั้นต่ำ 1 U จำนวนเต็ม ใช้ USDT เท่านั้น ทุก 100 U แบ่ง 39 U ซื้อรายวัน 365 วัน 1 U ซื้อแล้วล็อก 1 ปี 10 U รางวัลแนะนำโดยตรง 20 U โบนัสกิจกรรม 21 U กองค่านายหน้าผู้นำ (เข้ากระเป๋าส่งเสริมหากไม่มีผู้นำด้านบน) และ 9 U เข้ากระเป๋าส่งเสริมโดยตรง BULLISH ในคำสั่งขายได้ใน DApp เท่านั้น โอนไปกระเป๋าไม่ได้","r9":"สมาชิกทุกคนสมัครเป็นผู้นำได้ ผลงานรวมยอดซื้อและลงทุนซ้ำของคุณและทีม ยกเว้นสายที่เป็นผู้นำแล้ว กันยอดซื้อ 21% ไว้ให้ผู้นำ ขั้น 1 ครบ 5,000 U ได้ 5% ต่อไปทุก 10,000 U ได้ 10%, 11% จนสูงสุด 20% คิดแยกแต่ละขั้น เมื่อผ่านขั้นจะรับค่านายหน้าเป็น USDT ได้ทันที ไม่นับรวมเพดาน 200% ผู้แนะนำได้ 5% ของค่านายหน้านี้ ยอดสำรองที่เหลือเข้ากระเป๋าส่งเสริม มีอายุ 30 วัน ผ่านแต่ละขั้นเพิ่ม 30 วัน ไม่มีระยะผ่อนผัน หากไม่ทันกำหนด เงินสำรองขั้นนั้นทั้งหมดคืนกระเป๋าส่งเสริม สิทธิ์สิ้นสุด ต้องสมัครและเริ่มใหม่ ค่านายหน้าที่รับแล้วไม่กระทบ","leader_expiry_note":"ผ่านแต่ละขั้นเพิ่ม 30 วันจากวันหมดอายุเดิม ไม่มีระยะผ่อนผัน หากไม่ผ่านตามกำหนด เงินสำรองขั้นนั้นทั้งหมดคืนกระเป๋าส่งเสริมและสิทธิ์สิ้นสุด ต้องเริ่มใหม่ ค่านายหน้าที่ได้สิทธิ์แล้วยังรับได้ทุกเมื่อ","leader_intro":"สมาชิกทุกคนสมัครฟรี ยอดซื้อและลงทุนซ้ำของคุณกับทีมเป็นผลงาน กันยอดซื้อ 21% ไว้ในชื่อคุณ ขั้น 1 ครบ 5,000 U ได้ 5% จากนั้นทุก 10,000 U ได้ 10%, 11% จนสูงสุด 20% คิดแยกและรับได้เมื่อผ่านแต่ละขั้น หากสมาชิกเป็นผู้นำ ผลงานของสมาชิกนั้นและทีมจะไม่นับรวมกับคุณอีก","leader_reserved":"สำรองขั้นนี้ (จัดสรรเมื่อสำเร็จ)","leader_will_get":"ค่าคอมมิชชันเมื่อสำเร็จขั้นนี้","leader_earned":"ได้รับแล้วสะสม","leader_expiry":"เวลาที่เหลือของขั้นนี้","home_pot":"กองโบนัสกิจกรรมสัปดาห์นี้","home_pot_sub":"ครบ 3 คนที่ซื้อ 50 U ในสัปดาห์นี้ รับ 1 ส่วน","team_have":"สัปดาห์นี้ผ่านเกณฑ์ {a} คน อีก {b} คนจะได้เพิ่ม 1 ส่วน","team_shares":"ยินดีด้วย สัปดาห์นี้คุณได้ {n} ส่วน!","r10h":"เมื่อครบ 200%","r10":"เมื่อจบรอบที่เพดานรายได้ 200% คำสั่งซื้อรายวัน 365 วันยังทำงาน เหรียญที่ซื้อจะถูกเผาทันที ยอดคงเหลือในคำสั่งจะถูกเผาตอนชำระบัญชี คุณซื้ออีกครั้งเพื่อเริ่มรอบใหม่ได้","r8":"สินทรัพย์คู่คือ BNB 200% เป็นเพียงเพดานรายได้ ไม่มีคำมั่นหรือผู้รับประกัน ใช้เพียง 39% ของแต่ละยอดซื้อเพื่อซื้อเหรียญ ผลขึ้นกับตลาด ยิ่งขายช้ายิ่งอาจได้น้อยและขาดทุนได้ ความผันผวนของ BNB ในพูลส่งผลต่อการซื้อ ขาย และราคา BULLISH ใช้เฉพาะเงินที่ยอมเสียได้","land_t1":"กฎเขียนไว้ในสัญญา","land_t2":"ทุกคนใช้กฎเดียวกัน ไม่เปลี่ยน","land_pool":"พูล","land_burn":"เหรียญที่เผา","burn_h":"การเผาทั้งเครือข่าย","burn_total":"เผาสะสม","burn_yest":"เผาเมื่อวาน","land_price":"ราคา","land_enter":"เชื่อมต่อกระเป๋าเงิน","land_foot":"แตะการ์ดเพื่อดูรายละเอียด · ซื้อได้ใน DApp นี้เท่านั้น","tile1h":"ไม่มีผู้ดูแล","tile1p":"แก้ไขหรือหยุดไม่ได้","tile2h":"กฎเดียวกันสำหรับทุกคน","tile2p":"รวมถึงทีมโครงการ","tile3h":"พูลล็อกถาวร","tile3p":"เผา LP แล้ว","tile4h":"โอเพนซอร์สทั้งหมด","tile4p":"ตรวจสอบเอง","back":"กลับ","rd1h":"ทุก 100 U แบ่งอย่างไร","rd1p":"หนึ่งแผนภูมิและเหตุผลที่แบ่งให้การส่งเสริม","rd2h":"รางวัลแนะนำ + โบนัสกิจกรรมรายสัปดาห์","rd2p":"3 บัญชี = 1 ส่วน","rd3h":"ค่าคอมมิชชันผู้นำ","rd3p":"เริ่ม 5% สูงสุด 20%","rd4h":"ปันผลถือเหรียญ LP และ NODE","rd4p":"ข้อกำหนดและขีดจำกัด","rd5h":"ขีดจำกัด 200% และการถอน","rd5p":"หลังครบขีดจำกัด","rd6h":"คำเตือนความเสี่ยง","rd6p":"โปรดอ่านก่อน","rd7h":"ตรวจสอบสัญญา","rd7p":"ที่อยู่สัญญาทั้งหมด ตรวจสอบด้วยตนเอง","split_ratio":"สัดส่วน","lg1":"ซื้อเหรียญรายวัน","lg2":"ล็อก 1 ปี","lg3":"รางวัลแนะนำตรง","lg4":"โบนัสกิจกรรมรายสัปดาห์","lg5":"ค่านายหน้าผู้นำ","lg6":"ค่าประชาสัมพันธ์","split_daily":"แบ่ง 39 U ซื้ออัตโนมัติทุกวันเป็นเวลา 365 วัน เหรียญเข้าในคำสั่งและขายได้ทุกเมื่อใน DApp","why_h":"ทำไมจัดสรรให้การโปรโมตมาก","why_p":"โครงการเติบโตจากการช่วยกันแนะนำ เมื่อมีผู้แนะนำมากขึ้นอาจดึงดูดผู้ซื้อและช่วยให้ราคาสูงขึ้น ผู้แนะนำได้รางวัล ผู้ถือได้ประโยชน์เมื่อมูลค่าเพิ่ม","loop1":"รางวัลโปรโมต","loop2":"สมาชิกใหม่เข้าร่วม","loop3":"ผลงานใหม่","loop4":"ราคาเหรียญเพิ่ม","loop5":"คุณได้กำไรเมื่อมูลค่าเพิ่ม","bn_h":"1 ส่วนคิดอย่างไร?","bn_1":"ผู้ที่คุณแนะนำโดยตรงซึ่งซื้อเองหรือลงทุนซ้ำรวมครบ 50 U ในสัปดาห์นี้นับเป็น 1 คน","bn_2":"ทุก 3 บัญชี = 1 ส่วน และ 6 บัญชี = 2 ส่วน","bn_3":"เมื่อสิ้นวันอาทิตย์จะแบ่งเงินทั้งหมดโดยไม่เหลือค้าง","bn_ex":"ตัวอย่าง","bn_share1":"1 ส่วน","bn_share2":"เพิ่ม 1 รวม 2 ส่วน","bn_note":"เริ่มนับใหม่ทุกวันจันทร์ 00:00 ตามเวลามาเลเซีย สมาชิกเก่าที่ลงทุนเพิ่ม 50 U ในสัปดาห์นี้ก็นับด้วย","ld_intro":"สมาชิกทุกคนสมัครฟรี ยอดซื้อของคุณและทีมเป็นผลงานของคุณ","ld_stairs":"ขั้นสูงขึ้น ค่าคอมมิชชันสูงขึ้น","ld_stage":"ขั้น {n}","ld_s1":"ขั้น 1 ผลงานครบ 5,000 U → 5%","ld_s2":"ขั้น 2 เพิ่มอีก 10,000 U → 10%","ld_s3":"จากนั้นทุก 10,000 U ที่ทำได้เพิ่ม 1 จุดเปอร์เซ็นต์","ld_s4":"สูงสุด 20%","ld_alone":"คิดเฉพาะผลงานของแต่ละขั้น ไม่สะสมข้ามขั้น","ld_time_h":"ระยะเวลา","ld_time":"แต่ละขั้นต้องเสร็จใน 30 วัน ผ่านแล้วเพิ่ม 30 วัน หากไม่ผ่านใน 30 วัน เงินสำรองจะถูกคืนและต้องสมัครใหม่ ค่านายหน้าที่รับแล้วไม่กระทบ","dv_intro":"ซื้อและขายเสียภาษีอย่างละ 10% แบ่งเป็น 5 ส่วน ส่วนละ 2%","dv1h":"ปันผลการถือเหรียญ","dv1p":"ถือเหรียญมูลค่าอย่างน้อย 200 U จ่ายเป็น BNB","dv2h":"ปันผล LP","dv2p":"มูลค่า LP อย่างน้อย 200 U จ่ายเป็น BNB","dv3h":"ปันผล NODE","dv3p":"แต่ละ NODE ราคา 100 U รับได้สูงสุด 300 U (ซื้อ 3 ได้เพดาน 900 U) จ่ายเป็น BNB จนครบแล้วหยุด","dv_other":"ส่วนที่เหลือจ่ายเป็นเหรียญให้โครงการ 2% และ IT 2%","cp_h":"ขีดจำกัดรายได้ 200%","cp_in":"ลงทุน 100 U","cp_out":"เพดาน 200 U","cp_count":"นับรวมรางวัลแนะนำโดยตรง ยอดขาย และโบนัสกิจกรรม ไม่นับเงินปันผล ค่านายหน้าผู้นำ และยอดขายเหรียญที่ล็อก","cp_split_h":"ถอน 70% ลงทุนซ้ำ 30%","cp_70":"ถอนโดยตรง 70%","cp_30":"ลงทุนซ้ำ 30%","cp_split_p":"ลงทุนซ้ำขั้นต่ำ 50 U ใช้ยอดคงเหลือ หากไม่พอเติมจากกระเป๋าได้ เงินเติมใช้ซื้อเหรียญทันทีและถอนไม่ได้ ลงทุนซ้ำทุก 1 U เพิ่มเพดาน 2 U","cp_f1":"จบรอบนี้","cp_f2":"ซื้อรายวันต่อและเผาเหรียญทันที","cp_f3":"ซื้ออีกเพื่อเริ่มรอบใหม่","rk_1":"· 200% เป็นเพดาน ไม่มีใครรับประกัน","rk_2":"· จับคู่กับ BNB ราคา BNB ในคู่สภาพคล่องมีผลต่อเหรียญนี้","rk_3":"· ยังไม่มีการตรวจสอบโดยบุคคลที่สาม","rk_4":"· ใช้เฉพาะเงินที่ยอมเสียได้","rk_5":"ซื้อได้ใน DApp นี้เท่านั้น ทุกคนขายได้ทุกเมื่อ","vf_intro":"สัญญาด้านล่างเปิดเผยโค้ดบน BscScan แล้ว กด “ดูบน BscScan” เพื่อตรวจสอบ","vf_how":"คู่มือมือใหม่ 3 ขั้นตอนตรวจผู้ดูแล","vf_open":"เปิดเผยโค้ดแล้ว","vf_view":"ดูบน BscScan","cn_token":"เหรียญ BULLISH","cn_entry":"สัญญาทางเข้า","cn_ledger":"บัญชีแยกประเภท","cn_factory":"ตัวสร้างคำสั่ง","cn_leader":"ค่านายหน้าผู้นำ","cn_bonus":"โบนัสกิจกรรม","cn_dist":"เงินปันผล","cn_lock":"ล็อกเหรียญ","cn_lpm":"จัดการ LP","cn_nodes":"โหนด","cn_guard":"ป้องกันราคา","cn_swap":"แลกเปลี่ยน","cn_pair":"พูลสภาพคล่อง (PancakeSwap)","hw_h":"ตรวจผู้ดูแลใน 3 ขั้นตอน","hw_1h":"เปิดหน้าเหรียญ BULLISH บน BscScan","hw_1p":"กด “ดูบน BscScan” ในหน้าก่อนหน้า","hw_2h":"เลือก Contract → Read Contract","hw_2p":"ค้นหา owner หากไม่พบ แสดงว่าไม่มีเจ้าของแสดงอยู่ที่นี่","hw_3h":"เลือก Write Contract","hw_3p":"ในรายการนี้ไม่มี mint (ออกเพิ่ม), pause (หยุดชั่วคราว) หรือ setTax (เปลี่ยนภาษี)","in_admin":"สัญญาไม่มีเจ้าของหรือช่องทางลับ หยุดชั่วคราวหรือออกเหรียญเพิ่มไม่ได้ หลังนำขึ้นระบบ ทีมงานก็เปลี่ยนกฎไม่ได้ คุณตรวจสอบเองได้","in_same":"ทีมงานและสมาชิกทั่วไปใช้สัญญา ภาษี และเพดานเดียวกัน ไม่มีสิทธิ์พิเศษ กฎเหมือนกันทุกคนและไม่เปลี่ยนหลังเปิดใช้","in_lock":"นำเหรียญทั้งหมด 1 ล้านล้านเหรียญเข้าพูลและเผา LP เริ่มต้นแล้ว จึงถอนสภาพคล่องเริ่มต้นไม่ได้","in_open":"ทุกสัญญาเปิดเผยโค้ดบน BscScan ตรวจสอบได้ทุกบรรทัด","in_dapp_h":"ทำไมซื้อได้เฉพาะใน DApp?","in_dapp":"เพื่อให้จัดสรรตามกฎ จึงซื้อได้ใน DApp เท่านั้น ซื้อโดยตรงบน PancakeSwap ไม่ได้ แต่ทุกคนขายบน PancakeSwap ได้ทุกเมื่อ","rg_h":"คุณได้รับเชิญเข้าร่วม BULLISH","rg_ref":"ผู้แนะนำของคุณ","rg_noref":"ที่อยู่ผู้แนะนำ (เว้นว่างได้)","rg_warn_none":"เว้นว่าง = ไม่มีผู้แนะนำ และเพิ่มภายหลังไม่ได้","rg_note":"ยืนยันแล้วเป็นสมาชิกทันที ผู้แนะนำผูกถาวร เปลี่ยนไม่ได้ ใช้ BNB เล็กน้อยเป็นค่า gas","rg_confirm":"ยืนยันและเข้าร่วม","rg_bad":"ที่อยู่ไม่ถูกต้อง","rg_notmember":"ผู้แนะนำนี้ยังไม่เป็นสมาชิก","rg_first":"โปรดยืนยันผู้แนะนำก่อน","register_hint":"คุณยังไม่ได้เข้าร่วม ยืนยันผู้แนะนำเพื่อเป็นสมาชิกทันที","register_btn":"ยืนยันผู้แนะนำและเข้าร่วม","rk_6h":"ไม่จ่ายเกิน ไม่สัญญาเกินจริง","rk_6":"โครงการไม่จ่ายหรือสัญญาเกินจริง สัญญาจัดการจำนวน เวลา และเพดานรายได้ 200% อัตโนมัติตามกฎ ไม่มีใครเพิ่มหรือลดยอดได้เอง","my_code":"รหัสแนะนำ (ที่อยู่กระเป๋า)","rk_7h":"โปรดตรวจสอบกฎหมายในพื้นที่ก่อน","rk_7":"นี่คือโครงการคริปโทเคอร์เรนซีบนบล็อกเชน หากกฎหมายประเทศหรือพื้นที่ของคุณจำกัดการเข้าร่วม โปรดอย่าเข้าร่วม หากยังเข้าร่วม คุณต้องรับผิดชอบเองทั้งหมด","rk_8":"· โบนัสกิจกรรมที่สมาชิกซึ่งจบรอบหรือผู้อื่นรับไม่ได้จะใช้ซื้อและเผา BULLISH ไม่เข้ากระเป๋าใด","quote_fail":"ไม่สามารถรับราคาได้ในขณะนี้ เพื่อปกป้องคุณ การดำเนินการนี้ถูกยกเลิก โปรดลองอีกครั้งในภายหลัง","rk_9":"· เมื่อจบรอบที่รายได้ 2 เท่า เหรียญที่คำสั่งซื้อรายวันซื้อจะถูกเผาทันทีและไม่ส่งให้คุณ","land_members":"สมาชิก","land_token_price":"ราคา BULLISH","land_dashboard":"เปิดแดชบอร์ดของฉัน","wallet_disconnected":"ยังไม่เชื่อมต่อ","copy_wallet":"คัดลอกที่อยู่กระเป๋าเงิน","language_choose":"เลือกภาษา","close_label":"ปิด","language_name":"ไทย","nav_label":"เมนูหลัก","nav_home":"หน้าหลัก","nav_buy":"ซื้อ","nav_leader":"ผู้นำ","nav_lp":"LP","nav_team":"ทีม","nav_rules":"กฎ","price_chart_label":"แนวโน้มราคา","price_period":"ช่วงเวลา","range_1h":"1 ชั่วโมง","range_24h":"24 ชั่วโมง","range_7d":"7 วัน","range_30d":"1 เดือน","allocation_chart_label":"การจัดสรร หก ส่วนต่อ 100 U","split_daily_short":"39 U แบ่งซื้อรายวัน 365 วันเข้าในออเดอร์ ขายได้ใน DApp","why_p_neutral":"การโปรโมตช่วยเพิ่มการมีส่วนร่วม ผู้โปรโมตอาจได้รับรางวัลตามกฎ มูลค่าเหรียญยังขึ้นอยู่กับตลาด","loop4_market":"ความต้องการตลาดเปลี่ยนแปลง","loop5_value":"มูลค่าเหรียญเปลี่ยนแปลง","cycle_label":"วงจรโปรโมต","ui_chart_empty":"กำลังรอข้อมูลราคา","ui_demo":"โหมดสาธิต","ui_loading":"กำลังโหลด","ui_pending":"กำลังดำเนินธุรกรรม","ui_success":"ดำเนินการสำเร็จ","ui_error":"ดำเนินการไม่สำเร็จ","add_lp_label":"เพิ่ม LP","already_claimed":"รับแล้วสะสม","amount_u":"จำนวน (U)","apply_direct":"สมัครฟรี สัญญาดำเนินการโดยตรง ไม่ต้องตรวจสอบด้วยคน","apply_submit":"ส่งใบสมัคร","approve_usdt":"อนุมัติ USDT","balance_label":"ยอดคงเหลือ","become_leader":"เป็นผู้นำ","bonus_pot":"กองโบนัส","buy_bullish":"ซื้อ BULLISH","cap_left":"วงเงินคงเหลือ","cap_total":"วงเงินทั้งหมด","cap_used":"วงเงินที่ใช้","claim_all_label":"รับทั้งหมด","claim_label":"รับ","claim_usdt":"รับ USDT","claimable_label":"รับได้","commission_rate":"อัตราค่าคอมมิชชัน","copy_label":"คัดลอก","current_value":"มูลค่าปัจจุบัน","days_365":"/ 365 วัน","direct_count":"ผู้แนะนำโดยตรงของฉัน","direct_leaders":"ผู้นำที่แนะนำโดยตรง","direct_list":"รายชื่อผู้แนะนำโดยตรง","empty_list":"ยังไม่มีรายการ","enter_amount":"กรอกจำนวนเงิน","enter_remove_amount":"กรอกจำนวนที่ถอน","history_label":"ประวัติ","invite_link":"ลิงก์เชิญ","leader_address":"ที่อยู่ผู้นำ","leader_count":"จำนวนผู้นำ","leader_intro_5":"รับ 5% จากค่าคอมมิชชันขั้นที่สำเร็จของผู้นำโดยตรง","leader_intro_earned":"รางวัลแนะนำผู้นำที่ได้รับ","leader_intro_reserved":"รางวัลแนะนำที่สำรองไว้","leader_performance":"ผลงานผู้นำ","locked_tokens":"เหรียญล็อก","lp_add":"เพิ่ม","lp_auto_pair":"จับคู่อัตโนมัติ","lp_by_bnb":"ตามจำนวน BNB","lp_by_value":"ตามมูลค่า U","lp_estimated":"คาดว่าจะได้รับ","lp_remove":"ถอน","lp_title":"สภาพคล่อง LP","min_buy":"ขั้นต่ำ 1 U","minus":"−","my_assets":"สินทรัพย์ของฉัน","my_dividends":"เงินปันผลของฉัน","my_income":"รายได้สะสม","my_invest":"ลงทุนแล้ว","my_lp":"LP ของฉัน","my_nodes":"โหนดของฉัน","my_orders":"คำสั่งซื้อของฉัน","my_referrer":"ผู้แนะนำของฉัน","my_team":"ทีมของฉัน","next_share_left":"ขาดอีกเพื่อรับ 1 ส่วน","node_cap_each":"วงเงินต่อโหนด","node_cap_fixed":"300 U","node_claimed":"รางวัลที่รับแล้วสะสม","node_count":"จำนวนโหนด","node_price_fixed":"100 U","node_title":"NODE","order_day":"วันของคำสั่งซื้อ","order_id":"รหัสคำสั่งซื้อ","order_tokens":"BULLISH ในคำสั่งซื้อ","paste_label":"วาง","pending_rewards":"ปันผลรอรับ","per_node":"ต่อ NODE","performance_owner":"ผลงานของฉันนับให้","performance_progress":"ความคืบหน้าผลงาน","plus":"+","qualified_week":"ผู้แนะนำที่ผ่านเกณฑ์สัปดาห์นี้","quantity":"จำนวน","register_without":"เข้าร่วมโดยไม่มีผู้แนะนำ","reinvest_balance":"ยอดลงทุนซ้ำ","reinvest_label":"ลงทุนซ้ำ","sell_all_label":"ขายทั้งหมด","sell_label":"ขาย","shares_week":"จำนวนส่วนสัปดาห์นี้","stage_after":"ถัดไปขั้นละ 10,000 U เพิ่ม 1 จุด","stage_current":"ขั้นปัจจุบัน","stage_one":"ขั้น 1 · 5,000 U","stage_rate_10":"10%","stage_rate_11":"11%","stage_rate_11_20":"11%–20%","stage_rate_20":"20%","stage_rate_5":"5%","stage_target":"เป้าหมายขั้น","stage_two":"ขั้น 2 · 10,000 U","status_label":"สถานะ","team_bonus_total":"โบนัสทีมสะสม","team_count":"สมาชิกทีมทั้งหมด","team_volume":"ผลงานทีมสะสม","total_label":"รวม","total_value":"มูลค่ารวม","unit_days":"วัน","unit_pct":"%","unit_usdt":"USDT","unlock_date":"วันที่ปลดล็อก","view_label":"ดู","view_node":"ดูโหนด","wallet_label":"ที่อยู่กระเป๋า","week_volume":"ผลงานสัปดาห์นี้","weekly_bonus":"โบนัสกิจกรรม","brand_name":"BULLISH","unit_bnb":"BNB","unit_u":"U","ui_empty_value":"—","split_total_u":"100 U","split_39_pct":"39%","split_1_pct":"1%","split_10_pct":"10%","split_20_pct":"20%","split_21_pct":"21%","split_9_pct":"9%","split_39_u":"39 U","split_1_u":"1 U","split_10_u":"10 U","split_20_u":"20 U","split_21_u":"21 U","split_9_u":"9 U","lang_zh":"中文","lang_tw":"繁體中文","lang_en":"English","lang_ms":"Bahasa Melayu","lang_hi":"हिन्दी","lang_vi":"Tiếng Việt","lang_th":"ไทย","lang_ja":"日本語","lang_ko":"한국어","lang_id":"Bahasa Indonesia","guide_num_1":"1","guide_num_2":"2","guide_num_3":"3","bn_roll":"หากไม่มีผู้ผ่านเกณฑ์ ยกยอดทั้งหมดไปสัปดาห์หน้า","rate_max":"20%","rate_range":"11% … 20%","ld_excl":"ไม่รวมสมาชิกสายล่างที่เป็นผู้นำแล้ว","ld_plan":"กันยอดซื้อ 21% ไว้ให้ผู้นำ เมื่อผ่านเกณฑ์จะคิดค่านายหน้าขั้นนั้น ผู้แนะนำได้ 5% ของค่านายหน้า ยอดสำรองที่เหลือเข้ากระเป๋าส่งเสริม","tax_piece":"2%","tax_0":"ถือเหรียญ","tax_1":"LP","tax_2":"โหนด","tax_3":"โครงการ","tax_4":"IT","cap_sale":"ยอดขาย","cap_dist":"เงินปันผล","cap_locked":"ขายเหรียญล็อก","cap_yes":"นับรวมเพดาน","cap_no":"นอกเพดาน","cp_more":"ก่อนครบ 200% เหรียญที่ซื้อรายวันยังอยู่ในคำสั่งเพื่อขายและไม่ถูกเผา เมื่อลงทุนเพิ่ม เพดานจะเป็น 2 เท่าของยอดรวม เช่น 100 U เพิ่ม 100 U เพดานเป็น 400 U รวมรายได้ที่รับแล้ว","vf_pending":"รอตรวจสอบ","vf_check":"ตรวจสถานะโค้ดและที่อยู่สัญญาด้านล่างโดยกด “ดูบน BscScan”","scan_bscscan":"BscScan","scan_contract":"Contract","scan_read_contract":"Read Contract","scan_owner":"owner","scan_roles":"roles","scan_write_contract":"Write Contract","scan_mint":"mint","scan_pause":"pause","scan_settax":"setTax","scan_proxy":"Proxy","scan_implementation":"implementation","hw_caution":"การไม่มีฟังก์ชัน owner เพียงอย่างเดียวไม่ยืนยันว่าไม่มีผู้ดูแล ต้องตรวจสิทธิ์ตามบทบาท การอัปเกรดพร็อกซี และการทำงานของสัญญาด้วย","hw_roles":"ตรวจสิทธิ์เช่น roles ด้วย","hw_proxy":"หากใช้พร็อกซี ให้ตรวจสัญญาที่ใช้งานจริงและสิทธิ์อัปเกรด","ld_days":"แต่ละขั้นมีเวลา 30 วัน","guide_demo":"ภาพตัวอย่าง","verify_tutorial":"ดูวิธีตรวจสอบ","view_contract":"ดูสัญญา","same_member":"สมาชิกทั่วไป","same_contract":"สัญญาเดียวกัน","same_tax":"ภาษีเดียวกัน","same_cap":"เพดานเดียวกัน","initial_lp_note":"LP เริ่มต้น — ไม่สามารถแลก LP เริ่มต้นเพื่อถอนสภาพคล่องนั้นได้ ผู้ใช้ถอน LP ที่เพิ่มภายหลังได้ตามกฎ","rules_detail":"รายละเอียดกฎ","smart_contract":"สัญญาอัจฉริยะ","sell_channels":"ขายได้บน DApp หรือ PancakeSwap","history_all_types":"ทุกประเภท","history_all_time":"ทุกช่วงเวลา","history_search":"ค้นหาแฮชธุรกรรม","history_all":"ทั้งหมด","history_lp":"เพิ่ม/ถอน LP","history_burn":"เผาแล้ว","history_lp_add":"เพิ่ม LP","history_lp_rm":"ถอน LP","history_team":"โบนัสทีม","history_intro":"รางวัลแนะนำผู้นำ","history_register":"สมัครสมาชิก","history_settlement":"สรุปยอดขั้นผู้นำ","history_details":"รายละเอียดรายการ","reward_status":"สถานะรางวัล","direct_leader_address":"ที่อยู่ผู้นำที่แนะนำ","history_stage":"ขั้นผู้นำ","history_volume":"ยอดผลงานขั้นนี้","history_commission":"ค่านายหน้าผู้นำขั้นนี้","history_rate":"อัตรารางวัลแนะนำ","history_amount":"ยอดรางวัลแนะนำ","history_time":"เวลาชำระบัญชี","history_hash":"แฮชธุรกรรม","history_prev":"หน้าก่อน","history_next":"หน้าถัดไป"},"ja":{"bonus_rule":"直接紹介した新規・既存会員本人の週間購入額（再投資込み）が50 Uに達すると、週に1回だけ対象になります。対象者3人で1口。毎週0から集計し、マレーシア時間の月曜00:00から日曜24:00までを1期間とします。日曜終了後に全額を分配し、該当者がいなければ翌週に全額繰り越します。","r3":"直接紹介は1階層で登録時に確定し、変更できません。紹介報酬には保有注文が必要です。活動ボーナスはマレーシア時間の月曜から日曜まで、本人の購入・再投資合計が50 U以上の新規・既存の直接紹介会員を週1人につき1回まで数え、3人で1口。日曜終了後に全額分配します。","r1b":"USDTのみ、最低1 Uの整数単位。100 Uごとに39 Uは365日間の毎日購入、1 Uは購入後1年間ロック、10 Uは直接紹介報酬、20 Uは活動ボーナス、21 Uはリーダー報酬枠（上位リーダー不在時は販促用ウォレットへ）、9 Uは販促用ウォレットへ直接送金。注文内のBULLISHはDAppでのみ売却でき、ウォレットには移せません。","r9":"全会員がリーダーに申請できます。実績は自分とチームの購入・再投資額で、独立したリーダー以下を除きます。購入額の21%をリーダー用に確保。第1段階は5,000 Uで5%、以後10,000 Uごとに10%、11%と上がり上限20%。各段階は独立計算です。達成時に報酬をUSDTで請求でき、200%上限の対象外です。紹介者に報酬額の5%、残りの確保分は販促用ウォレットへ。有効期間は30日で達成ごとに30日延長。猶予はなく、未達で期限が切れるとその段階の確保分は全額販促用ウォレットに戻り、資格を失います。再申請して最初から始めます。受取済み報酬には影響しません。","leader_expiry_note":"達成ごとに現在の期限を30日延長。猶予はなく、期限までに未達ならその段階の確保分は全額販促用ウォレットに戻り、資格は失効します。最初からやり直しますが、確定済み報酬はいつでも請求できます。","leader_intro":"全会員が無料で申請できます。自分とチームの購入・再投資が実績となり、購入額の21%を確保。第1段階は5,000 Uで5%、以後10,000 Uごとに10%、11%と上がり最高20%。各段階は別計算で達成後のみ受取可能。メンバーがリーダーになると、その人と配下のチームは自分の実績から外れます。","leader_reserved":"段階予約分（達成後に配分）","leader_will_get":"段階達成時の報酬","leader_earned":"累計獲得","leader_expiry":"この段階の残り時間","home_pot":"今週の活動ボーナスプール","home_pot_sub":"今週50 U購入した直接紹介者3人で1口。","team_have":"今週の対象者は{a}人。あと{b}人でさらに1口","team_shares":"おめでとうございます！今週は{n}口です。","r10h":"200%到達後","r10":"収入上限200%で終了後も365日間の毎日購入は続き、購入分は直ちに焼却されます。注文の残りも精算時に焼却され、再購入で新しい回を始められます。","r8":"ペア通貨はBNBです。200%は収入の上限で、利益の約束や保証はありません。購入額の39%だけがトークン購入に充てられ、上限到達は市場次第です。売却が遅いほど受取額が減り、損失もあり得ます。プールのペア通貨BNBの変動はBULLISHの売買と価格に影響します。失っても困らない資金だけを使ってください。","land_t1":"ルールはコントラクトに","land_t2":"全員同じ、変更されない","land_pool":"プール","land_burn":"焼却済み","burn_h":"ネットワーク全体の焼却","burn_total":"累計焼却","burn_yest":"昨日の焼却","land_price":"価格","land_enter":"ウォレットを接続","land_foot":"カードで詳細を確認 · 購入は本 DApp 内のみ","tile1h":"管理者なし","tile1p":"変更・停止不可","tile2h":"全員同じルール","tile2p":"チームも含む","tile3h":"プール永久ロック","tile3p":"LP 焼却済み","tile4h":"完全オープンソース","tile4p":"自分で確認","back":"戻る","rd1h":"100 U の配分","rd1p":"図で見る配分と宣伝費の理由","rd2h":"直接紹介報酬＋週次活動ボーナス","rd2p":"3アカウント＝1口","rd3h":"リーダー報酬","rd3p":"5%から最大20%","rd4h":"保有・LP・NODE配当","rd4p":"条件と上限","rd5h":"200%上限と出金","rd5p":"上限到達後","rd6h":"リスク通知","rd6p":"先にお読みください","rd7h":"コントラクト検証","rd7p":"全コントラクトアドレスを自分で確認","split_ratio":"配分","lg1":"毎日購入","lg2":"1 年ロック","lg3":"直接紹介報酬","lg4":"週間アクティブ報酬","lg5":"リーダー報酬","lg6":"プロモーション費","split_daily":"39 Uを365日間に分けて毎日自動購入します。購入分は注文に入り、DAppでいつでも売却できます。","why_h":"なぜ宣伝への配分が多いのか？","why_p":"プロジェクトの成長には皆の紹介が必要です。紹介で購入者が増えると価格上昇につながり、紹介者は報酬を、保有者は値上がりの恩恵を受けられます。","loop1":"宣伝報酬","loop2":"新規参加者","loop3":"新規実績","loop4":"価格上昇","loop5":"値上がりによる利益","bn_h":"1口の条件は？","bn_1":"直接紹介した本人の今週の購入・再投資合計が50 Uに達すると1人と数えます。","bn_2":"3アカウントで1口、6アカウントで2口。","bn_3":"毎週日曜終了後に残さず全額分配します。","bn_ex":"例","bn_share1":"1口","bn_share2":"さらに1口、合計2口","bn_note":"毎週月曜00:00（マレーシア時間）に集計をリセット。今週50 U再投入した既存会員も対象です。","ld_intro":"全会員が無料申請可能。自分とチームの購入が実績になります。","ld_stairs":"段階が高いほど報酬率が高い","ld_stage":"第{n}段階","ld_s1":"第1段階：実績5,000 U → 5%","ld_s2":"第2段階：さらに10,000 U → 10%","ld_s3":"以後10,000 U達成ごとに1ポイント加算","ld_s4":"上限20%","ld_alone":"各段階の実績のみを計算し、累積しません。","ld_time_h":"期間","ld_time":"各段階は30日以内。達成すると30日延長。30日以内に未達なら確保分が返還され、再申請が必要です。獲得済み報酬は変わりません。","dv_intro":"売買それぞれ10%課税し、5枠に2%ずつ配分。","dv1h":"保有配当","dv1p":"保有額200 U以上でBNB払い。","dv2h":"LP配当","dv2p":"LP評価額200 U以上でBNB払い。","dv3h":"ノード配当","dv3p":"NODEは各100 U、上限は各300 U（3個で900 U）。BNBで支払い、上限で終了。","dv_other":"残りは運営2%、IT 2%をトークンで支払います。","cp_h":"収入上限200%","cp_in":"投入100 U","cp_out":"上限200 U","cp_count":"対象：直接紹介報酬、売却代金、活動ボーナス。対象外：配当、リーダー報酬、ロック分の売却。","cp_split_h":"70%出金、30%再投資","cp_70":"70%直接出金","cp_30":"30%再投資","cp_split_p":"再投資は最低50 U。残高が不足すればウォレットから補えます。補充分は直接購入に使われ出金できません。再投資1 Uにつき上限が2 U増えます。","cp_f1":"今回終了","cp_f2":"毎日購入を継続し購入分を即時焼却","cp_f3":"再購入で次の回へ","rk_1":"· 200%は上限で、誰も保証しません。","rk_2":"· BNBとのペアです。ペア通貨BNBの価格変動が本トークンに影響します。","rk_3":"· 第三者監査はありません。","rk_4":"· 損失を許容できる資金だけを使ってください。","rk_5":"購入は本DApp限定。売却は誰でもいつでも可能です。","vf_intro":"以下の全コントラクトはBscScanでソース公開済みです。「BscScanで見る」でご確認ください。","vf_how":"初心者向け：管理者を確認する3ステップ","vf_open":"ソース公開済み","vf_view":"BscScanで見る","cn_token":"BULLISHトークン","cn_entry":"入口コントラクト","cn_ledger":"台帳","cn_factory":"注文ファクトリー","cn_leader":"リーダー報酬","cn_bonus":"活動ボーナス","cn_dist":"配当","cn_lock":"トークンロック","cn_lpm":"LP管理","cn_nodes":"ノード","cn_guard":"価格保護","cn_swap":"交換","cn_pair":"流動性プール（PancakeSwap）","hw_h":"管理者の有無を3ステップで確認","hw_1h":"BscScanでBULLISHトークンを開く","hw_1p":"前のページで「BscScanで見る」を押します。","hw_2h":"Contract → Read Contract を選択","hw_2p":"owner を探します。見つからなければここに所有者の表示はありません。","hw_3h":"Write Contract を選択","hw_3p":"表示一覧には mint（追加発行）、pause（一時停止）、setTax（税率変更）はありません。","in_admin":"所有者も裏口もなく、一時停止や追加発行はできません。デプロイ後は運営も規則を変更できません。ご自身で確認できます。","in_same":"運営も一般会員も同じコントラクト、税率、上限で特権はありません。公開後も全員に同じ規則が適用され、変更されません。","in_lock":"1兆枚すべてをプールに入れ、初期LPを焼却したため、初期流動性は引き出せません。","in_open":"全コントラクトのソースがBscScanで公開され、各行を確認できます。","in_dapp_h":"なぜDAppでしか買えない？","in_dapp":"規則通りに配分するため購入はDApp限定です。PancakeSwapで直接購入はできませんが、誰でもいつでもPancakeSwapで売却できます。","rg_h":"BULLISHへのご招待","rg_ref":"あなたの紹介者","rg_noref":"紹介者アドレス（空欄可）","rg_warn_none":"空欄＝紹介者なし、後から追加不可。","rg_note":"確認後すぐ会員になり、紹介者は永久に固定されます。gas代に少量のBNBが必要です。","rg_confirm":"確認して参加","rg_bad":"無効なアドレス","rg_notmember":"紹介者はまだ会員ではありません","rg_first":"先に紹介者を確認してください","register_hint":"未登録です。紹介者を確認するとすぐに会員になります。","register_btn":"紹介者を確認して参加","rk_6h":"過払いも誇張もなし","rk_6":"過払いも過剰な約束もありません。金額、時期、上限（200%）はすべてコントラクトの規則で自動処理され、誰も増減できません。","my_code":"紹介コード（ウォレットアドレス）","rk_7h":"まず現地の法律を確認してください","rk_7":"ブロックチェーン上の暗号資産プロジェクトです。居住国や地域の法律で参加が制限されている場合は参加しないでください。それでも参加する場合はご自身の責任となります。","rk_8":"· 終了した会員などが受け取れない活動ボーナスはBULLISHの購入と焼却に使われ、どのウォレットにも入りません。","quote_fail":"現在価格を取得できません。保護のため操作を取り消しました。しばらくして再試行してください。","rk_9":"· 収入が2倍に達して終了した後、注文の毎日購入分は直接焼却され、受け取れません。","land_members":"会員","land_token_price":"BULLISH 価格","land_dashboard":"マイダッシュボード","wallet_disconnected":"未接続","copy_wallet":"ウォレットアドレスをコピー","language_choose":"言語を選択","close_label":"閉じる","language_name":"日本語","nav_label":"メインナビ","nav_home":"ホーム","nav_buy":"購入","nav_leader":"リーダー","nav_lp":"LP","nav_team":"チーム","nav_rules":"ルール","price_chart_label":"価格推移","price_period":"価格期間","range_1h":"1 時間","range_24h":"24 時間","range_7d":"7 日","range_30d":"1か月","allocation_chart_label":"100 U の六つの配分","split_daily_short":"39 U を365日間毎日購入し注文に反映、DApp 内で売却できます。","why_p_neutral":"宣伝は参加の拡大に役立ちます。ルールに従って報酬を得られる場合があり、トークン価値は市場次第です。","loop4_market":"市場需要の変化","loop5_value":"トークン価値の変化","cycle_label":"宣伝サイクル","ui_chart_empty":"価格データを待機","ui_demo":"デモモード","ui_loading":"読み込み中","ui_pending":"取引処理中","ui_success":"操作が完了しました","ui_error":"操作失敗","add_lp_label":"LPを追加","already_claimed":"累計受取","amount_u":"金額 (U)","apply_direct":"無料申請。手動審査なしでコントラクトが実行します。","apply_submit":"申請する","approve_usdt":"USDTを承認","balance_label":"残高","become_leader":"リーダーになる","bonus_pot":"ボーナスプール","buy_bullish":"BULLISH購入","cap_left":"残り上限","cap_total":"総上限","cap_used":"使用済み上限","claim_all_label":"すべて受取","claim_label":"受取","claim_usdt":"USDTを受取","claimable_label":"受取可能","commission_rate":"報酬率","copy_label":"コピー","current_value":"現在価値","days_365":"/ 365日","direct_count":"直接紹介","direct_leaders":"直接紹介リーダー","direct_list":"直接紹介一覧","empty_list":"記録なし","enter_amount":"金額を入力","enter_remove_amount":"引出額を入力","history_label":"履歴","invite_link":"招待リンク","leader_address":"リーダーアドレス","leader_count":"リーダー数","leader_intro_5":"直接紹介リーダーの達成済み段階報酬の5%を受取。","leader_intro_earned":"獲得済み紹介報酬","leader_intro_reserved":"紹介報酬予約分","leader_performance":"リーダー実績","locked_tokens":"ロックトークン","lp_add":"追加","lp_auto_pair":"自動ペアリング","lp_by_bnb":"BNB数量で","lp_by_value":"U価値で","lp_estimated":"受取見込み","lp_remove":"引出","lp_title":"LP流動性","min_buy":"最低1 U","minus":"−","my_assets":"保有資産","my_dividends":"配当","my_income":"累計収入","my_invest":"投入","my_lp":"マイLP","my_nodes":"マイノード","my_orders":"注文一覧","my_referrer":"紹介者","my_team":"マイチーム","next_share_left":"次の1口まで","node_cap_each":"ノードごとの上限","node_cap_fixed":"300 U","node_claimed":"累計受取報酬","node_count":"ノード数","node_price_fixed":"100 U","node_title":"NODE","order_day":"注文日数","order_id":"注文ID","order_tokens":"注文内BULLISH","paste_label":"貼付","pending_rewards":"未受取配当","per_node":"NODEあたり","performance_owner":"実績の計上先","performance_progress":"実績進捗","plus":"+","qualified_week":"今週の達成紹介","quantity":"数量","register_without":"紹介者なしで参加","reinvest_balance":"再投資残高","reinvest_label":"再投資","sell_all_label":"すべて売却","sell_label":"売却","shares_week":"今週の口数","stage_after":"以降各段階10,000 U、+1ポイント","stage_current":"現在の段階","stage_one":"段階1 · 5,000 U","stage_rate_10":"10%","stage_rate_11":"11%","stage_rate_11_20":"11%–20%","stage_rate_20":"20%","stage_rate_5":"5%","stage_target":"段階目標","stage_two":"段階2 · 10,000 U","status_label":"状態","team_bonus_total":"チーム累計ボーナス","team_count":"チーム人数","team_volume":"チーム累計実績","total_label":"合計","total_value":"総価値","unit_days":"日","unit_pct":"%","unit_usdt":"USDT","unlock_date":"解除日","view_label":"表示","view_node":"ノードを見る","wallet_label":"ウォレットアドレス","week_volume":"今週の実績","weekly_bonus":"活動ボーナス","brand_name":"BULLISH","unit_bnb":"BNB","unit_u":"U","ui_empty_value":"—","split_total_u":"100 U","split_39_pct":"39%","split_1_pct":"1%","split_10_pct":"10%","split_20_pct":"20%","split_21_pct":"21%","split_9_pct":"9%","split_39_u":"39 U","split_1_u":"1 U","split_10_u":"10 U","split_20_u":"20 U","split_21_u":"21 U","split_9_u":"9 U","lang_zh":"中文","lang_tw":"繁體中文","lang_en":"English","lang_ms":"Bahasa Melayu","lang_hi":"हिन्दी","lang_vi":"Tiếng Việt","lang_th":"ไทย","lang_ja":"日本語","lang_ko":"한국어","lang_id":"Bahasa Indonesia","guide_num_1":"1","guide_num_2":"2","guide_num_3":"3","bn_roll":"対象者がいなければ全額翌週へ繰り越します。","rate_max":"20%","rate_range":"11% … 20%","ld_excl":"リーダーになった配下を除きます。","ld_plan":"購入額の21%をリーダー用に確保し、達成時にその段階の報酬を精算。紹介者に報酬の5%、残りの確保分は販促用ウォレットへ。","tax_piece":"2%","tax_0":"保有","tax_1":"LP","tax_2":"ノード","tax_3":"運営","tax_4":"IT","cap_sale":"売却代金","cap_dist":"配当","cap_locked":"ロック分の売却","cap_yes":"上限対象","cap_no":"対象外","cp_more":"200%未満なら毎日購入分は焼却せず注文に残り、売却できます。追加投入後の上限は総投入額の2倍です。例：100 Uに100 Uを追加すると上限は400 Uで、受取済み収入も含みます。","vf_pending":"確認待ち","vf_check":"各コントラクトの公開状況とアドレスを「BscScanで見る」から確認してください。","scan_bscscan":"BscScan","scan_contract":"Contract","scan_read_contract":"Read Contract","scan_owner":"owner","scan_roles":"roles","scan_write_contract":"Write Contract","scan_mint":"mint","scan_pause":"pause","scan_settax":"setTax","scan_proxy":"Proxy","scan_implementation":"implementation","hw_caution":"owner 関数がないだけでは管理者不在を証明できません。権限、プロキシのアップグレード、実際の動作も確認してください。","hw_roles":"roles などの権限も確認します。","hw_proxy":"プロキシの場合は実装とアップグレード権限を確認します。","ld_days":"各段階は30日間。","guide_demo":"画面例","verify_tutorial":"確認手順を見る","view_contract":"コントラクトを見る","same_member":"一般会員","same_contract":"同じコントラクト","same_tax":"同じ税率","same_cap":"同じ上限","initial_lp_note":"初期LP — 初期LPの償還による流動性の引き出しはできません。後から追加したLPは規則に従い引き出せます。","rules_detail":"規則の詳細","smart_contract":"スマートコントラクト","sell_channels":"DAppまたはPancakeSwapで売却できます。","history_all_types":"すべての種類","history_all_time":"全期間","history_search":"取引ハッシュを検索","history_all":"すべて","history_lp":"LP追加・解除","history_burn":"焼却","history_lp_add":"LP追加","history_lp_rm":"LP解除","history_team":"チームボーナス","history_intro":"リーダー紹介報酬","history_register":"会員登録","history_settlement":"リーダー段階精算","history_details":"履歴の詳細","reward_status":"報酬状況","direct_leader_address":"直接紹介したリーダーのアドレス","history_stage":"リーダーの段階","history_volume":"段階実績","history_commission":"この段階のリーダー報酬","history_rate":"紹介報酬率","history_amount":"紹介報酬額","history_time":"精算日時","history_hash":"取引ハッシュ","history_prev":"前のページ","history_next":"次のページ"},"ko":{"bonus_rule":"직접 추천한 신규·기존 회원 본인의 주간 구매액이 재투자를 포함해 50 U에 도달하면 주당 1명으로 1회만 인정됩니다. 자격을 갖춘 3명당 1몫이며 매주 0부터 집계합니다. 말레이시아 시간 월요일 00:00부터 일요일 24:00까지 집계하고 일요일 종료 후 전액 분배합니다. 대상자가 없으면 전액 다음 주로 이월합니다.","r3":"직접 추천은 1단계이며 가입 시 확정되어 변경할 수 없습니다. 보유 주문이 있어야 추천 보상을 받습니다. 활동 보너스는 말레이시아 시간 월요일부터 일요일까지 본인 구매와 재투자 합계가 50 U 이상인 신규·기존 직추천 회원을 주당 1명으로 1회 인정합니다. 3명당 1몫이며 일요일 종료 후 전액 분배합니다.","r1b":"최소 1 U, 정수 단위로 USDT만 가능합니다. 100 U당 39 U는 365일간 매일 구매, 1 U는 구매 후 1년 잠금, 10 U는 직접 추천 보상, 20 U는 활동 보너스, 21 U는 리더 수당 적립금(상위 리더가 없으면 홍보 지갑으로), 9 U는 홍보 지갑으로 바로 보냅니다. 주문 내 BULLISH는 DApp에서만 판매하며 지갑으로 옮길 수 없습니다.","r9":"모든 회원이 리더 신청을 할 수 있습니다. 본인과 팀의 구매 및 재투자가 실적에 포함되며 독립한 리더의 조직은 제외됩니다. 매 구매액의 21%를 리더 명의로 적립합니다. 1단계 5,000 U 달성 시 5%, 이후 10,000 U마다 10%, 11%에서 최대 20%까지 올라갑니다. 단계별로 따로 계산하며 달성 즉시 USDT 수당을 청구할 수 있습니다. 200% 한도에서 제외됩니다. 추천인에게 수당의 5%를 지급하고 적립금 잔액은 홍보 지갑으로 보냅니다. 유효 기간은 30일이며 단계 달성마다 30일 연장합니다. 유예 기간 없이 기한을 넘기면 해당 단계 적립금 전액이 홍보 지갑으로 돌아가고 자격이 소멸합니다. 다시 신청해 처음부터 시작하며 기존 수당은 유지됩니다.","leader_expiry_note":"단계 달성마다 기존 기한에 30일이 추가됩니다. 유예 기간 없이 미달성 시 해당 적립금 전액이 홍보 지갑으로 돌아가고 자격을 잃어 처음부터 다시 시작합니다. 확정된 수당은 언제든 받을 수 있습니다.","leader_intro":"모든 회원이 무료로 신청할 수 있습니다. 본인과 팀의 구매 및 재투자가 실적이며 구매액의 21%를 본인 명의로 적립합니다. 1단계 5,000 U에 5%, 이후 10,000 U마다 10%, 11%에서 최대 20%까지 올라갑니다. 단계마다 따로 계산하며 달성해야 해당 수당을 받습니다. 팀원이 리더가 되면 해당 회원과 그 팀의 실적은 제외됩니다.","leader_reserved":"이번 단계 예약 (완료 후 분배)","leader_will_get":"단계 완료 시 수수료","leader_earned":"누적 획득","leader_expiry":"이번 단계 남은 기간","home_pot":"이번 주 활동 보너스 풀","home_pot_sub":"이번 주 50 U를 구매한 직접 추천 3명당 1몫.","team_have":"이번 주 적격 직추천 {a}명, {b}명 더 채우면 1몫 추가","team_shares":"축하합니다! 이번 주 {n}몫입니다.","r10h":"200% 달성 후","r10":"수입이 200%에 도달해 종료된 뒤에도 365일간 매일 구매가 계속되고 구매분은 즉시 소각됩니다. 주문 잔여 토큰도 정산 시 소각됩니다. 다시 구매해 새 회차를 시작할 수 있습니다.","r8":"상대 자산은 BNB입니다. 200%는 수입 한도이며 수익 약속이나 보장이 아닙니다. 매 구매액의 39%만 토큰 구매에 쓰입니다. 한도 도달은 시장에 달렸으며 늦게 팔수록 수령액이 줄고 손실도 가능합니다. 풀의 상대 자산 BNB 가격 변동은 BULLISH 거래와 가격에 영향을 줍니다. 잃어도 감당할 수 있는 자금만 사용하세요.","land_t1":"규칙은 계약에 기록됩니다","land_t2":"모두에게 동일하며 바뀌지 않습니다","land_pool":"풀","land_burn":"소각된 코인","burn_h":"전체 네트워크 소각","burn_total":"누적 소각","burn_yest":"어제 소각","land_price":"가격","land_enter":"지갑 연결","land_foot":"카드를 눌러 상세 보기 · 구매는 이 DApp에서만","tile1h":"관리자 없음","tile1p":"변경·중지 불가","tile2h":"모두 같은 규칙","tile2p":"프로젝트 팀 포함","tile3h":"풀 영구 잠금","tile3p":"LP 소각됨","tile4h":"완전 오픈 소스","tile4p":"직접 확인","back":"뒤로","rd1h":"100 U 배분 방식","rd1p":"한눈에 보는 배분과 홍보 몫","rd2h":"직접 추천 보상 + 주간 활동 보너스","rd2p":"3계정 = 1몫","rd3h":"리더 수수료","rd3p":"5% 시작, 최대 20%","rd4h":"보유, LP, NODE 배당","rd4p":"조건 및 한도","rd5h":"200% 한도 및 출금","rd5p":"한도 도달 후","rd6h":"위험 안내","rd6p":"먼저 읽어 주세요","rd7h":"계약 검증","rd7p":"모든 계약 주소 직접 확인","split_ratio":"배분","lg1":"매일 구매","lg2":"1년 잠금","lg3":"직접 추천 보상","lg4":"주간 활성 보너스","lg5":"리더 수수료","lg6":"홍보 비용","split_daily":"39 U를 365일에 나눠 매일 자동 구매합니다. 토큰은 주문에 보관되며 DApp에서 언제든 판매할 수 있습니다.","why_h":"홍보에 왜 많이 배분하나요?","why_p":"프로젝트 성장에는 공동 홍보가 필요합니다. 홍보로 구매자가 늘면 가격 상승에 도움이 됩니다. 홍보자는 보상을 받고 보유자는 가격이 오르면 이익을 얻습니다.","loop1":"홍보 보상","loop2":"신규 참여","loop3":"신규 실적","loop4":"토큰 가격 상승","loop5":"가격 상승에 따른 이익","bn_h":"1몫은 어떻게 계산하나요?","bn_1":"직접 추천한 회원 본인의 이번 주 구매 및 재투자 합계가 50 U에 이르면 1명으로 인정합니다.","bn_2":"계정 3개 = 1몫, 계정 6개 = 2몫.","bn_3":"매주 일요일 종료 후 남김없이 분배합니다.","bn_ex":"예시","bn_share1":"1몫","bn_share2":"1몫 추가, 총 2몫","bn_note":"매주 월요일 00:00(말레이시아 시간)에 집계를 다시 시작합니다. 이번 주 50 U를 다시 투자한 기존 회원도 포함됩니다.","ld_intro":"모든 회원 무료 신청. 본인과 팀 구매가 실적으로 집계됩니다.","ld_stairs":"단계가 높을수록 수수료 증가","ld_stage":"{n}단계","ld_s1":"1단계: 실적 5,000 U → 5%","ld_s2":"2단계: 추가 10,000 U → 10%","ld_s3":"이후 10,000 U 달성마다 1퍼센트포인트 증가","ld_s4":"최대 20%","ld_alone":"각 단계 실적만 따로 계산하며 누적하지 않습니다.","ld_time_h":"기한","ld_time":"각 단계는 30일 이내에 달성해야 하며 달성하면 30일 연장됩니다. 30일 안에 미달성하면 적립금이 반환되고 다시 신청해야 합니다. 이미 받은 수당은 유지됩니다.","dv_intro":"매수·매도에 각각 10%를 부과해 5곳에 2%씩 배분합니다.","dv1h":"보유 배당","dv1p":"보유 가치 200 U 이상이면 BNB로 지급합니다.","dv2h":"LP 배당","dv2p":"LP 가치 200 U 이상이면 BNB로 지급합니다.","dv3h":"노드 배당","dv3p":"NODE당 가격 100 U, 한도 300 U(3개면 900 U)입니다. BNB로 지급하며 한도에 도달하면 중단합니다.","dv_other":"나머지는 프로젝트 2%, IT 2%로 토큰 지급합니다.","cp_h":"수입 상한 200%","cp_in":"투입 100 U","cp_out":"한도 200 U","cp_count":"포함: 직접 추천 보상, 판매 대금, 활동 보너스. 제외: 배당, 리더 수당, 잠금 토큰 판매.","cp_split_h":"70% 출금, 30% 재투자","cp_70":"70% 바로 출금","cp_30":"30% 재투자","cp_split_p":"재투자는 최소 50 U입니다. 잔액이 부족하면 지갑에서 보충할 수 있습니다. 보충액은 바로 구매에 쓰여 출금할 수 없습니다. 재투자 1 U당 한도가 2 U 늘어납니다.","cp_f1":"이번 회차 종료","cp_f2":"매일 구매를 계속하고 즉시 소각","cp_f3":"다시 구매해 새 회차 시작","rk_1":"· 200%는 한도이며 누구도 보장하지 않습니다.","rk_2":"· BNB와의 페어입니다. 풀의 상대 자산 BNB의 가격 변동이 이 토큰에 영향을 줍니다.","rk_3":"· 제삼자 감사를 받지 않았습니다.","rk_4":"· 손실을 감당할 수 있는 자금만 사용하세요.","rk_5":"구매는 이 DApp에서만 가능하며 누구나 언제든 판매할 수 있습니다.","vf_intro":"아래 모든 계약의 소스는 BscScan에 공개되어 있습니다. “BscScan에서 보기”로 확인하세요.","vf_how":"초보자 안내: 관리자 확인 3단계","vf_open":"소스 공개","vf_view":"BscScan에서 보기","cn_token":"BULLISH 토큰","cn_entry":"진입 계약","cn_ledger":"원장","cn_factory":"주문 팩토리","cn_leader":"리더 수당","cn_bonus":"활동 보너스","cn_dist":"배당","cn_lock":"토큰 잠금","cn_lpm":"LP 관리","cn_nodes":"노드","cn_guard":"가격 보호","cn_swap":"교환","cn_pair":"유동성 풀(PancakeSwap)","hw_h":"관리자 확인 3단계","hw_1h":"BscScan에서 BULLISH 토큰 페이지 열기","hw_1p":"이전 페이지에서 “BscScan에서 보기”를 누르세요.","hw_2h":"Contract → Read Contract 선택","hw_2p":"owner를 찾으세요. 없으면 여기에 소유자가 표시되지 않습니다.","hw_3h":"Write Contract 선택","hw_3p":"이 목록에는 mint(추가 발행), pause(일시 중지), setTax(세율 변경)가 없습니다.","in_admin":"계약에는 소유자와 백도어가 없고 중단하거나 추가 발행할 수 없습니다. 배포 후에는 운영팀도 규칙을 바꿀 수 없습니다. 직접 확인하세요.","in_same":"운영팀과 일반 회원에게 같은 계약, 세율, 한도를 적용하며 특권은 없습니다. 출시 후 규칙은 누구에게나 동일하며 바뀌지 않습니다.","in_lock":"1조 개를 모두 풀에 넣고 초기 LP를 소각하여 초기 유동성을 회수할 수 없습니다.","in_open":"BscScan에 모든 계약의 소스가 공개되어 한 줄씩 확인할 수 있습니다.","in_dapp_h":"왜 DApp에서만 구매하나요?","in_dapp":"규칙에 맞게 배분하기 위해 DApp에서만 구매할 수 있습니다. PancakeSwap에서 직접 구매할 수는 없지만 누구나 언제든 PancakeSwap에서 판매할 수 있습니다.","rg_h":"BULLISH에 초대되었습니다","rg_ref":"내 추천인","rg_noref":"추천인 주소 (공란 가능)","rg_warn_none":"공란 = 추천인 없음, 나중에 추가 불가.","rg_note":"확인하면 즉시 회원이 됩니다. 추천인은 영구 고정되며 변경 불가합니다. gas비로 소량의 BNB가 필요합니다.","rg_confirm":"확인 후 가입","rg_bad":"잘못된 주소","rg_notmember":"추천인이 아직 회원이 아닙니다","rg_first":"추천인을 먼저 확인하세요","register_hint":"아직 가입하지 않았습니다. 추천인을 확인하면 즉시 가입됩니다.","register_btn":"추천인 확인 후 가입","rk_6h":"초과 지급과 과장 없음","rk_6":"초과 지급하거나 과장된 약속을 하지 않습니다. 수입 금액, 시점, 한도(200%)는 계약이 자동 처리하며 누구도 임의로 늘리거나 줄일 수 없습니다.","my_code":"추천 코드 (지갑 주소)","rk_7h":"먼저 현지 법률을 확인하세요","rk_7":"블록체인 기반 암호화폐 프로젝트입니다. 거주 국가나 지역의 법률이 참여를 제한하면 참여하지 마세요. 그래도 참여하면 책임은 본인에게 있습니다.","rk_8":"· 종료한 회원 등이 받을 수 없는 활동 보너스는 BULLISH 구매와 소각에 사용되며 어떤 지갑에도 지급되지 않습니다.","quote_fail":"현재 가격을 가져올 수 없습니다. 보호를 위해 작업이 취소되었습니다. 잠시 후 다시 시도하세요.","rk_9":"· 수입이 2배에 도달해 종료되면 주문의 매일 구매분은 즉시 소각되며 회원에게 지급되지 않습니다.","land_members":"회원","land_token_price":"BULLISH 가격","land_dashboard":"내 대시보드","wallet_disconnected":"연결 안 됨","copy_wallet":"지갑 주소 복사","language_choose":"언어 선택","close_label":"닫기","language_name":"한국어","nav_label":"주 메뉴","nav_home":"홈","nav_buy":"구매","nav_leader":"리더","nav_lp":"LP","nav_team":"팀","nav_rules":"규칙","price_chart_label":"가격 추이","price_period":"가격 기간","range_1h":"1시간","range_24h":"24시간","range_7d":"7일","range_30d":"1개월","allocation_chart_label":"100 U의 여섯가지 배분","split_daily_short":"39 U는 365일 동안 매일 구매되어 주문에 들어가며 DApp에서 판매할 수 있습니다.","why_p_neutral":"홍보는 참여 확대에 도움이 됩니다. 규칙에 따라 보상을 받을 수 있으며 토큰 가치는 시장에 달려 있습니다.","loop4_market":"시장 수요 변화","loop5_value":"토큰 가치 변화","cycle_label":"홍보 순환","ui_chart_empty":"가격 데이터 대기","ui_demo":"데모 모드","ui_loading":"로딩 중","ui_pending":"거래 처리 중","ui_success":"작업 성공","ui_error":"작업 실패","add_lp_label":"LP 추가","already_claimed":"누적 수령","amount_u":"금액 (U)","apply_direct":"무료 신청. 수동 심사 없이 계약에서 실행됩니다.","apply_submit":"신청 제출","approve_usdt":"USDT 승인","balance_label":"잔액","become_leader":"리더 되기","bonus_pot":"보너스 풀","buy_bullish":"BULLISH 구매","cap_left":"남은 한도","cap_total":"총 한도","cap_used":"사용 한도","claim_all_label":"모두 수령","claim_label":"수령","claim_usdt":"USDT 수령","claimable_label":"수령 가능","commission_rate":"수수료율","copy_label":"복사","current_value":"현재 가치","days_365":"/ 365일","direct_count":"직접 추천","direct_leaders":"직접 추천 리더","direct_list":"직접 추천 목록","empty_list":"기록 없음","enter_amount":"금액 입력","enter_remove_amount":"출금액 입력","history_label":"내역","invite_link":"초대 링크","leader_address":"리더 주소","leader_count":"리더 수","leader_intro_5":"직접 리더의 완료 단계 수수료 5% 수령.","leader_intro_earned":"획득한 리더 추천 보상","leader_intro_reserved":"리더 추천 보상 예약","leader_performance":"리더 실적","locked_tokens":"잠긴 토큰","lp_add":"추가","lp_auto_pair":"자동 페어링","lp_by_bnb":"BNB 수량 기준","lp_by_value":"U 가치 기준","lp_estimated":"예상 수령","lp_remove":"제거","lp_title":"LP 유동성","min_buy":"최소 1 U","minus":"−","my_assets":"내 자산","my_dividends":"내 배당","my_income":"누적 수입","my_invest":"투입","my_lp":"내 LP","my_nodes":"내 노드","my_orders":"내 주문","my_referrer":"내 추천인","my_team":"내 팀","next_share_left":"다음 1몫까지","node_cap_each":"노드당 한도","node_cap_fixed":"300 U","node_claimed":"누적 수령 보상","node_count":"노드 수","node_price_fixed":"100 U","node_title":"NODE","order_day":"주문 일수","order_id":"주문 ID","order_tokens":"주문 내 BULLISH","paste_label":"붙여넣기","pending_rewards":"수령 대기 배당","per_node":"NODE당","performance_owner":"내 실적 귀속","performance_progress":"실적 진행률","plus":"+","qualified_week":"이번 주 적격 추천","quantity":"수량","register_without":"추천인 없이 가입","reinvest_balance":"재투자 잔액","reinvest_label":"재투자","sell_all_label":"모두 판매","sell_label":"판매","shares_week":"이번 주 몫","stage_after":"이후 단계마다 10,000 U, +1퍼센트p","stage_current":"현재 단계","stage_one":"1단계 · 5,000 U","stage_rate_10":"10%","stage_rate_11":"11%","stage_rate_11_20":"11%–20%","stage_rate_20":"20%","stage_rate_5":"5%","stage_target":"단계 목표","stage_two":"2단계 · 10,000 U","status_label":"상태","team_bonus_total":"누적 팀 보너스","team_count":"팀 인원","team_volume":"누적 팀 실적","total_label":"합계","total_value":"총 가치","unit_days":"일","unit_pct":"%","unit_usdt":"USDT","unlock_date":"잠금 해제일","view_label":"보기","view_node":"노드 보기","wallet_label":"지갑 주소","week_volume":"이번 주 실적","weekly_bonus":"활동 보너스","brand_name":"BULLISH","unit_bnb":"BNB","unit_u":"U","ui_empty_value":"—","split_total_u":"100 U","split_39_pct":"39%","split_1_pct":"1%","split_10_pct":"10%","split_20_pct":"20%","split_21_pct":"21%","split_9_pct":"9%","split_39_u":"39 U","split_1_u":"1 U","split_10_u":"10 U","split_20_u":"20 U","split_21_u":"21 U","split_9_u":"9 U","lang_zh":"中文","lang_tw":"繁體中文","lang_en":"English","lang_ms":"Bahasa Melayu","lang_hi":"हिन्दी","lang_vi":"Tiếng Việt","lang_th":"ไทย","lang_ja":"日本語","lang_ko":"한국어","lang_id":"Bahasa Indonesia","guide_num_1":"1","guide_num_2":"2","guide_num_3":"3","bn_roll":"대상자가 없으면 전액 다음 주로 이월됩니다.","rate_max":"20%","rate_range":"11% … 20%","ld_excl":"리더가 된 하위 회원은 제외됩니다.","ld_plan":"구매액의 21%를 리더 명의로 적립하며 목표 달성 시 단계 수당을 정산합니다. 추천인에게 수당의 5%를 주고 잔액은 홍보 지갑으로 보냅니다.","tax_piece":"2%","tax_0":"보유","tax_1":"LP","tax_2":"노드","tax_3":"운영팀","tax_4":"IT","cap_sale":"판매 대금","cap_dist":"배당","cap_locked":"잠금 토큰 판매","cap_yes":"한도 포함","cap_no":"한도 제외","cp_more":"200% 전에는 매일 구매한 토큰이 소각되지 않고 주문에 남아 판매할 수 있습니다. 추가 투자 후 한도는 총투자액의 2배입니다. 예: 100 U에 100 U를 추가하면 기존 수입을 포함해 한도는 400 U입니다.","vf_pending":"확인 대기","vf_check":"아래 계약의 소스 공개 상태와 주소를 “BscScan에서 보기”로 확인하세요.","scan_bscscan":"BscScan","scan_contract":"Contract","scan_read_contract":"Read Contract","scan_owner":"owner","scan_roles":"roles","scan_write_contract":"Write Contract","scan_mint":"mint","scan_pause":"pause","scan_settax":"setTax","scan_proxy":"Proxy","scan_implementation":"implementation","hw_caution":"owner 함수가 없다는 사실만으로 관리자가 없다고 입증할 수 없습니다. 역할 권한, 프록시 업그레이드 및 실제 계약 동작도 확인하세요.","hw_roles":"roles 등 역할 권한도 확인하세요.","hw_proxy":"프록시인 경우 구현 계약과 업그레이드 권한을 확인하세요.","ld_days":"단계별 기한은 30일입니다.","guide_demo":"화면 예시","verify_tutorial":"검증 안내 보기","view_contract":"계약 보기","same_member":"일반 회원","same_contract":"같은 계약","same_tax":"같은 세율","same_cap":"같은 한도","initial_lp_note":"초기 LP — 초기 LP를 상환해 해당 유동성을 회수할 수 없습니다. 사용자가 나중에 추가한 LP는 규칙에 따라 회수할 수 있습니다.","rules_detail":"규칙 상세","smart_contract":"스마트 계약","sell_channels":"DApp 또는 PancakeSwap에서 판매할 수 있습니다.","history_all_types":"모든 유형","history_all_time":"전체 기간","history_search":"거래 해시 검색","history_all":"전체","history_lp":"LP 추가/제거","history_burn":"소각","history_lp_add":"LP 추가","history_lp_rm":"LP 제거","history_team":"팀 보너스","history_intro":"리더 추천 보상","history_register":"회원 가입","history_settlement":"리더 단계 정산","history_details":"기록 상세","reward_status":"보상 상태","direct_leader_address":"직접 추천한 리더 주소","history_stage":"리더 단계","history_volume":"단계 실적","history_commission":"이 단계의 리더 수당","history_rate":"추천 보상률","history_amount":"추천 보상액","history_time":"정산 시간","history_hash":"거래 해시","history_prev":"이전 페이지","history_next":"다음 페이지"},"id":{"bonus_rule":"Setiap anggota baru atau lama yang Anda ajak langsung dihitung sebagai 1 rujukan, maksimal 1 kali per minggu bila total pembelian sendiri termasuk investasi ulang mencapai 50 U. Setiap 3 rujukan yang memenuhi syarat = 1 bagian. Hitungan mulai dari 0 setiap Senin 00:00 hingga Minggu 24:00 waktu Malaysia. Setelah Minggu, seluruh dana dibagikan. Jika tak ada yang memenuhi syarat, seluruh dana dibawa ke minggu berikutnya.","r3":"Rujukan langsung 1 tingkat terikat saat pendaftaran dan tidak dapat diubah. Bonus langsung hanya untuk pemilik pesanan aktif. Bonus aktivitas: Senin hingga Minggu waktu Malaysia, anggota baru atau lama yang membeli atau berinvestasi ulang minimal 50 U dihitung sebagai 1 rujukan, maksimal 1 kali per minggu. Setiap 3 rujukan yang memenuhi syarat mendapat 1 bagian. Seluruh dana dibagikan setelah Minggu.","r1b":"Minimal 1 U dalam bilangan bulat, hanya USDT. Setiap 100 U: 39 U pembelian harian selama 365 hari, 1 U untuk membeli dan mengunci selama 1 tahun, 10 U bonus langsung, 20 U bonus aktivitas, 21 U komisi pemimpin (ke dompet promosi jika tidak ada pemimpin di atas), 9 U langsung ke dompet promosi. BULLISH dalam pesanan hanya dapat dijual melalui DApp dan tidak dapat dikirim ke dompet.","r9":"Semua anggota dapat mengajukan diri sebagai pemimpin. Volume mencakup pembelian serta investasi ulang Anda dan tim, kecuali cabang pemimpin lain. 21% setiap pembelian dicadangkan untuk pemimpin. Tahap 1: 5,000 U dengan komisi 5%, lalu setiap 10,000 U sebesar 10%, 11% hingga 20%. Tiap tahap dihitung terpisah. Saat selesai, komisi dapat diklaim dalam USDT di luar batas 200%. Pengajak mendapat 5% dari komisi itu dan sisa cadangan masuk ke dompet promosi. Berlaku 30 hari, bertambah 30 hari setiap tahap selesai. Tanpa masa tenggang. Jika gagal, cadangan tahap itu dikembalikan ke dompet promosi. Status gugur dan harus mendaftar ulang dari awal. Komisi sebelumnya tetap milik Anda.","leader_expiry_note":"Tiap tahap selesai menambah 30 hari dari tanggal kedaluwarsa. Tanpa masa tenggang. Jika gagal, cadangan tahap itu masuk ke dompet promosi dan status gugur. Mulai dari awal. Komisi yang telah diperoleh tetap dapat diklaim kapan saja.","leader_intro":"Semua anggota dapat mendaftar gratis. Pembelian dan investasi ulang Anda serta tim dihitung. 21% setiap pembelian dicadangkan atas nama Anda. Tahap 1: 5,000 U dengan komisi 5%, lalu setiap 10,000 U sebesar 10%, 11% hingga 20%. Komisi tiap tahap dihitung terpisah dan hanya diberikan setelah selesai. Jika anggota menjadi pemimpin, volume anggota tersebut dan timnya tidak lagi dihitung untuk Anda.","leader_reserved":"Cadangan tahap ini (dibagikan saat selesai)","leader_will_get":"Komisi saat tahap selesai","leader_earned":"Diperoleh sejauh ini","leader_expiry":"Waktu tersisa tahap ini","home_pot":"Dana bonus aktif minggu ini","home_pot_sub":"3 rujukan memenuhi syarat (beli 50 U minggu ini) mendapat 1 bagian.","team_have":"{a} rujukan memenuhi syarat minggu ini, perlu {b} lagi untuk 1 bagian tambahan","team_shares":"Selamat! Anda mendapat {n} bagian minggu ini!","r10h":"Setelah mencapai 200%","r10":"Setelah keluar pada batas 200%, pembelian harian selama 365 hari tetap berjalan. Token yang dibeli langsung dibakar dan sisanya dalam pesanan dibakar saat penyelesaian. Beli lagi untuk memulai putaran baru.","r8":"Aset pasangannya adalah BNB. 200% hanya batas pendapatan, tanpa janji atau jaminan. Hanya 39% setiap pembelian digunakan untuk membeli token. Hasil bergantung pada pasar. Makin lambat menjual, makin sedikit yang diterima dan Anda bisa rugi. Fluktuasi BNB di pool memengaruhi pembelian, penjualan dan harga BULLISH. Gunakan hanya dana yang siap Anda tanggung jika hilang.","land_t1":"Aturan tertulis di kontrak","land_t2":"Sama untuk semua, tidak berubah","land_pool":"Pool likuiditas","land_burn":"Token dibakar","burn_h":"Pembakaran seluruh jaringan","burn_total":"Total dibakar","burn_yest":"Dibakar kemarin","land_price":"Harga","land_enter":"Hubungkan dompet","land_foot":"Ketuk kartu untuk rincian · Pembelian hanya di DApp ini","tile1h":"Tanpa admin","tile1p":"Tidak dapat diubah atau dihentikan","tile2h":"Aturan sama untuk semua","tile2p":"Termasuk tim","tile3h":"Pool terkunci selamanya","tile3p":"LP dibakar","tile4h":"Sepenuhnya sumber terbuka","tile4p":"Periksa sendiri","back":"Kembali","rd1h":"Pembagian setiap 100 U","rd1p":"Satu bagan dan alasan promosi mendapat bagian","rd2h":"Hadiah langsung + bonus aktif mingguan","rd2p":"3 akun = 1 bagian","rd3h":"Komisi pemimpin","rd3p":"Mulai 5%, hingga 20%","rd4h":"Dividen kepemilikan, LP dan NODE","rd4p":"Syarat dan batas","rd5h":"Batas 200% dan penarikan","rd5p":"Setelah batas tercapai","rd6h":"Pemberitahuan risiko","rd6p":"Harap baca dahulu","rd7h":"Verifikasi kontrak","rd7p":"Semua alamat kontrak, periksa sendiri","split_ratio":"Pembagian","lg1":"Beli harian","lg2":"Terkunci 1 tahun","lg3":"Imbalan langsung","lg4":"Bonus aktif mingguan","lg5":"Komisi pemimpin","lg6":"Biaya promosi","split_daily":"39 U dibagi untuk pembelian harian selama 365 hari. Token masuk ke pesanan dan dapat dijual kapan saja melalui DApp.","why_h":"Mengapa promosi mendapat banyak bagian?","why_p":"Proyek berkembang lewat promosi bersama. Lebih banyak promosi bisa menarik pembeli dan menaikkan harga token. Promotor mendapat imbalan dan pemegang diuntungkan jika nilai meningkat.","loop1":"Imbalan promosi","loop2":"Anggota baru bergabung","loop3":"Volume baru","loop4":"Harga token naik","loop5":"Anda untung jika nilai token naik","bn_h":"Bagaimana mendapat 1 bagian?","bn_1":"Tiap rujukan langsung dihitung 1 jika total pembelian atau investasi ulang sendiri minggu ini mencapai 50 U.","bn_2":"Tiap 3 akun = 1 bagian. 6 akun = 2 bagian.","bn_3":"Setelah hari Minggu seluruh dana dibagikan tanpa sisa.","bn_ex":"Contoh","bn_share1":"1 bagian","bn_share2":"Tambah 1, total 2 bagian","bn_note":"Hitungan diulang Senin 00:00 waktu Malaysia. Anggota lama yang berinvestasi lagi 50 U minggu ini juga dihitung.","ld_intro":"Semua anggota dapat mendaftar gratis. Pembelian Anda dan tim dihitung sebagai volume Anda.","ld_stairs":"Tahap lebih tinggi, komisi lebih tinggi","ld_stage":"Tahap {n}","ld_s1":"Tahap 1: capai 5,000 U → 5%","ld_s2":"Tahap 2: tambah 10,000 U → 10%","ld_s3":"Berikutnya, tiap tambahan 10,000 U menaikkan tarif 1 poin persentase.","ld_s4":"Maksimal 20%","ld_alone":"Volume tiap tahap dihitung terpisah, tidak diakumulasi.","ld_time_h":"Waktu","ld_time":"Selesaikan setiap tahap dalam 30 hari untuk tambahan 30 hari. Jika gagal dalam 30 hari, cadangan dikembalikan dan Anda harus mendaftar ulang. Komisi sebelumnya tetap berlaku.","dv_intro":"Pajak beli dan jual masing-masing 10%, dibagi 5 bagian masing-masing 2%.","dv1h":"Dividen kepemilikan","dv1p":"Nilai kepemilikan minimal 200 U. Dibayar dalam BNB.","dv2h":"Dividen LP","dv2p":"Nilai LP minimal 200 U. Dibayar dalam BNB.","dv3h":"Dividen NODE","dv3p":"Harga tiap NODE 100 U dengan batas 300 U (3 NODE = 900 U). Pembayaran BNB berhenti saat batas tercapai.","dv_other":"Sisanya: proyek 2%, IT 2%, dibayar dalam token.","cp_h":"Batas pendapatan 200%","cp_in":"Investasi 100 U","cp_out":"Batas 200 U","cp_count":"Dihitung: bonus langsung, hasil penjualan dan bonus aktivitas. Tidak dihitung: dividen, komisi pemimpin dan penjualan token terkunci.","cp_split_h":"Tarik 70%, investasikan ulang 30%","cp_70":"Penarikan langsung 70%","cp_30":"Investasi ulang 30%","cp_split_p":"Investasi ulang minimal 50 U. Gunakan saldo atau tambah kekurangan dari dompet. Tambahan langsung membeli token dan tidak bisa ditarik. Setiap 1 U investasi ulang menambah batas 2 U.","cp_f1":"Putaran selesai","cp_f2":"Pembelian harian berlanjut, token langsung dibakar","cp_f3":"Beli lagi untuk putaran baru","rk_1":"· 200% hanya batas, tanpa jaminan siapa pun.","rk_2":"· Berpasangan dengan BNB. Fluktuasi BNB di pool memengaruhi token ini.","rk_3":"· Belum ada audit pihak ketiga.","rk_4":"· Gunakan hanya dana yang siap Anda tanggung jika hilang.","rk_5":"Beli hanya melalui DApp ini. Siapa pun boleh menjual kapan saja.","vf_intro":"Kode sumber semua kontrak di bawah tersedia di BscScan. Pilih “Lihat di BscScan” untuk memeriksa.","vf_how":"Panduan pemula: 3 langkah memeriksa admin","vf_open":"Sumber terbuka","vf_view":"Lihat di BscScan","cn_token":"Token BULLISH","cn_entry":"Kontrak masuk","cn_ledger":"Buku besar","cn_factory":"Pabrik pesanan","cn_leader":"Komisi pemimpin","cn_bonus":"Bonus aktivitas","cn_dist":"Dividen","cn_lock":"Kunci token","cn_lpm":"Kelola LP","cn_nodes":"Node","cn_guard":"Perlindungan harga","cn_swap":"Tukar","cn_pair":"Pool likuiditas (PancakeSwap)","hw_h":"3 langkah memeriksa admin","hw_1h":"Buka halaman token BULLISH di BscScan","hw_1p":"Pilih “Lihat di BscScan” di halaman sebelumnya.","hw_2h":"Pilih Contract → Read Contract","hw_2p":"Cari owner. Jika tidak ada, pemilik tidak ditampilkan di sini.","hw_3h":"Pilih Write Contract","hw_3p":"Daftar ini tidak memuat mint (penerbitan), pause (jeda) atau setTax (ubah pajak).","in_admin":"Kontrak tidak memiliki pemilik atau pintu belakang, tidak bisa dijeda atau menerbitkan token tambahan. Setelah diluncurkan, tim juga tidak bisa mengubah aturan. Periksa sendiri.","in_same":"Proyek dan anggota biasa menggunakan kontrak, pajak dan batas yang sama tanpa hak istimewa. Aturan tetap setelah peluncuran.","in_lock":"Seluruh 1 triliun token masuk ke pool. LP awal dibakar sehingga likuiditas awal tidak dapat ditebus.","in_open":"Semua kode kontrak dapat diperiksa baris demi baris di BscScan.","in_dapp_h":"Mengapa hanya bisa beli di DApp?","in_dapp":"Agar pembagian sesuai aturan, beli hanya melalui DApp. Pembelian langsung di PancakeSwap tidak diperbolehkan. Siapa pun boleh menjual di PancakeSwap kapan saja.","rg_h":"Anda diundang ke BULLISH","rg_ref":"Sponsor Anda","rg_noref":"Alamat sponsor (boleh kosong)","rg_warn_none":"Kosong = tanpa sponsor, tidak dapat ditambahkan nanti.","rg_note":"Setelah konfirmasi langsung menjadi anggota. Sponsor terikat permanen dan tidak dapat diubah. Sedikit BNB diperlukan untuk gas.","rg_confirm":"Konfirmasi dan bergabung","rg_bad":"Alamat tidak valid","rg_notmember":"Sponsor ini belum menjadi anggota","rg_first":"Konfirmasi pengajak dahulu","register_hint":"Anda belum bergabung. Konfirmasikan pengajak untuk langsung menjadi anggota.","register_btn":"Konfirmasi pengajak dan bergabung","rk_6h":"Tanpa pembayaran atau janji berlebihan","rk_6":"Proyek tidak membayar atau menjanjikan lebih. Kontrak mengatur jumlah, waktu dan batas pendapatan 200% secara otomatis. Tidak ada yang dapat menambah atau mengurangi pembayaran.","my_code":"Kode rujukan (alamat dompet)","rk_7h":"Periksa hukum setempat dahulu","rk_7":"Ini proyek mata uang kripto berbasis blockchain. Jika hukum negara atau wilayah Anda membatasi keikutsertaan, jangan ikut. Jika tetap ikut, Anda bertanggung jawab sepenuhnya.","rk_8":"· Bonus aktivitas yang tidak dapat diklaim, termasuk oleh anggota yang sudah keluar, dipakai untuk membeli dan membakar BULLISH. Tidak ada dompet yang menerimanya.","quote_fail":"Harga belum dapat diperoleh. Untuk melindungi Anda, tindakan ini dibatalkan. Silakan coba lagi nanti.","rk_9":"· Setelah keluar pada pendapatan 2 kali lipat, token pembelian harian pesanan langsung dibakar dan tidak diberikan kepada Anda.","land_members":"Anggota","land_token_price":"Harga BULLISH","land_dashboard":"Buka dasbor saya","wallet_disconnected":"Belum terhubung","copy_wallet":"Salin alamat dompet","language_choose":"Pilih bahasa","close_label":"Tutup","language_name":"Indonesia","nav_label":"Navigasi utama","nav_home":"Beranda","nav_buy":"Beli","nav_leader":"Pemimpin","nav_lp":"LP","nav_team":"Tim","nav_rules":"Aturan","price_chart_label":"Tren harga","price_period":"Periode harga","range_1h":"1 jam","range_24h":"24 jam","range_7d":"7 hari","range_30d":"1 bulan","allocation_chart_label":"Enam alokasi per 100 U","split_daily_short":"39 U dibagi menjadi pembelian harian selama 365 hari ke pesanan, dapat dijual di DApp.","why_p_neutral":"Promosi membantu memperluas partisipasi. Promotor dapat memperoleh imbalan sesuai aturan; nilai token tetap bergantung pada pasar.","loop4_market":"Perubahan permintaan pasar","loop5_value":"Perubahan nilai token","cycle_label":"Siklus promosi","ui_chart_empty":"Menunggu data harga","ui_demo":"Mode demo","ui_loading":"Memuat","ui_pending":"Transaksi diproses","ui_success":"Operasi berhasil","ui_error":"Operasi gagal","add_lp_label":"Tambah LP","already_claimed":"Total diklaim","amount_u":"Jumlah (U)","apply_direct":"Daftar gratis, kontrak mengeksekusi langsung tanpa tinjauan manual.","apply_submit":"Ajukan permohonan","approve_usdt":"Setujui USDT","balance_label":"Saldo","become_leader":"Menjadi pemimpin","bonus_pot":"Dana bonus","buy_bullish":"Beli BULLISH","cap_left":"Sisa batas","cap_total":"Total batas","cap_used":"Batas terpakai","claim_all_label":"Klaim semua","claim_label":"Klaim","claim_usdt":"Klaim USDT","claimable_label":"Dapat diklaim","commission_rate":"Tarif komisi","copy_label":"Salin","current_value":"Nilai kini","days_365":"/ 365 hari","direct_count":"Rujukan langsung","direct_leaders":"Pemimpin langsung saya","direct_list":"Daftar rujukan langsung","empty_list":"Belum ada catatan","enter_amount":"Masukkan jumlah","enter_remove_amount":"Masukkan jumlah penarikan","history_label":"Riwayat","invite_link":"Tautan undangan","leader_address":"Alamat pemimpin","leader_count":"Jumlah pemimpin","leader_intro_5":"Terima 5% komisi tahap selesai pemimpin langsung.","leader_intro_earned":"Hadiah rujukan diperoleh","leader_intro_reserved":"Hadiah rujukan dicadangkan","leader_performance":"Kinerja pemimpin","locked_tokens":"Token terkunci","lp_add":"Tambah","lp_auto_pair":"Pemasangan otomatis","lp_by_bnb":"Berdasarkan jumlah BNB","lp_by_value":"Berdasarkan nilai U","lp_estimated":"Perkiraan diterima","lp_remove":"Tarik","lp_title":"Likuiditas LP","min_buy":"Min 1 U","minus":"−","my_assets":"Aset saya","my_dividends":"Dividen saya","my_income":"Total pendapatan","my_invest":"Diinvestasikan","my_lp":"LP saya","my_nodes":"NODE saya","my_orders":"Pesanan saya","my_referrer":"Sponsor saya","my_team":"Tim saya","next_share_left":"Kurang untuk 1 bagian lagi","node_cap_each":"Batas per node","node_cap_fixed":"300 U","node_claimed":"Total imbalan diklaim","node_count":"Jumlah node","node_price_fixed":"100 U","node_title":"NODE","order_day":"Hari pesanan","order_id":"ID pesanan","order_tokens":"BULLISH dalam pesanan","paste_label":"Tempel","pending_rewards":"Dividen tertunda","per_node":"Setiap NODE","performance_owner":"Volume saya dihitung untuk","performance_progress":"Progres volume","plus":"+","qualified_week":"Rujukan memenuhi syarat minggu ini","quantity":"Jumlah","register_without":"Gabung tanpa sponsor","reinvest_balance":"Saldo reinvestasi","reinvest_label":"Investasi ulang","sell_all_label":"Jual semua","sell_label":"Jual","shares_week":"Bagian minggu ini","stage_after":"Berikutnya 10,000 U tiap tahap, +1 poin","stage_current":"Tahap saat ini","stage_one":"Tahap 1 · 5,000 U","stage_rate_10":"10%","stage_rate_11":"11%","stage_rate_11_20":"11%–20%","stage_rate_20":"20%","stage_rate_5":"5%","stage_target":"Target tahap","stage_two":"Tahap 2 · 10,000 U","status_label":"Status","team_bonus_total":"Total bonus tim","team_count":"Anggota tim","team_volume":"Total volume tim","total_label":"Jumlah","total_value":"Total nilai","unit_days":"hari","unit_pct":"%","unit_usdt":"USDT","unlock_date":"Tanggal buka kunci","view_label":"Lihat","view_node":"Lihat node","wallet_label":"Alamat dompet","week_volume":"Volume minggu ini","weekly_bonus":"Bonus aktif","brand_name":"BULLISH","unit_bnb":"BNB","unit_u":"U","ui_empty_value":"—","split_total_u":"100 U","split_39_pct":"39%","split_1_pct":"1%","split_10_pct":"10%","split_20_pct":"20%","split_21_pct":"21%","split_9_pct":"9%","split_39_u":"39 U","split_1_u":"1 U","split_10_u":"10 U","split_20_u":"20 U","split_21_u":"21 U","split_9_u":"9 U","lang_zh":"中文","lang_tw":"繁體中文","lang_en":"English","lang_ms":"Bahasa Melayu","lang_hi":"हिन्दी","lang_vi":"Tiếng Việt","lang_th":"ไทย","lang_ja":"日本語","lang_ko":"한국어","lang_id":"Bahasa Indonesia","guide_num_1":"1","guide_num_2":"2","guide_num_3":"3","bn_roll":"Jika tidak ada yang memenuhi syarat, seluruh dana dibawa ke minggu berikutnya.","rate_max":"20%","rate_range":"11% … 20%","ld_excl":"Tidak termasuk anggota di bawah Anda yang sudah menjadi pemimpin.","ld_plan":"21% tiap pembelian dicadangkan untuk pemimpin. Saat target tercapai, komisi tahap dihitung. Pengajak mendapat 5% dari komisi tersebut, sisa cadangan masuk ke dompet promosi.","tax_piece":"2%","tax_0":"Kepemilikan","tax_1":"LP","tax_2":"Simpul","tax_3":"Proyek","tax_4":"IT","cap_sale":"Hasil penjualan","cap_dist":"Dividen","cap_locked":"Penjualan token terkunci","cap_yes":"Dalam batas","cap_no":"Di luar batas","cp_more":"Sebelum mencapai 200%, token harian disimpan dalam pesanan untuk dijual, tanpa dibakar. Batas dihitung ulang sebesar 2 kali total investasi. Contoh: 100 U ditambah 100 U menghasilkan batas 400 U termasuk pendapatan sebelumnya.","vf_pending":"Belum diverifikasi","vf_check":"Periksa status sumber dan alamat kontrak di bawah melalui “Lihat di BscScan”.","scan_bscscan":"BscScan","scan_contract":"Contract","scan_read_contract":"Read Contract","scan_owner":"owner","scan_roles":"roles","scan_write_contract":"Write Contract","scan_mint":"mint","scan_pause":"pause","scan_settax":"setTax","scan_proxy":"Proxy","scan_implementation":"implementation","hw_caution":"Tidak adanya fungsi owner saja tidak membuktikan ketiadaan admin. Periksa peran, peningkatan proksi dan perilaku kontrak sebenarnya.","hw_roles":"Periksa juga izin seperti roles.","hw_proxy":"Untuk proksi, periksa kontrak implementasi dan hak peningkatan.","ld_days":"Tiap tahap 30 hari.","guide_demo":"Ilustrasi","verify_tutorial":"Lihat panduan verifikasi","view_contract":"Lihat kontrak","same_member":"Anggota biasa","same_contract":"Kontrak yang sama","same_tax":"Pajak yang sama","same_cap":"Batas yang sama","initial_lp_note":"LP awal — Likuiditas awal tidak dapat ditarik dengan menebus LP awal. LP yang ditambah pengguna kemudian dapat ditarik sesuai aturan.","rules_detail":"Detail aturan","smart_contract":"Kontrak pintar","sell_channels":"Jual melalui DApp atau PancakeSwap.","history_all_types":"Semua jenis","history_all_time":"Semua waktu","history_search":"Cari hash transaksi","history_all":"Semua","history_lp":"Tambah/tarik LP","history_burn":"Dibakar","history_lp_add":"Tambah LP","history_lp_rm":"Tarik LP","history_team":"Bonus tim","history_intro":"Bonus rujukan pemimpin","history_register":"Pendaftaran anggota","history_settlement":"Penyelesaian tahap pemimpin","history_details":"Detail catatan","reward_status":"Status bonus","direct_leader_address":"Alamat pemimpin rujukan","history_stage":"Tahap pemimpin","history_volume":"Volume tahap","history_commission":"Komisi pemimpin tahap ini","history_rate":"Persentase bonus rujukan","history_amount":"Jumlah bonus rujukan","history_time":"Waktu penyelesaian","history_hash":"Hash transaksi","history_prev":"Halaman sebelumnya","history_next":"Halaman berikutnya"}};
  const locales = {zh:'zh-Hans',tw:'zh-Hant',en:'en',ms:'ms',hi:'hi',vi:'vi',th:'th',ja:'ja',ko:'ko',id:'id'};
  let language = 'zh';
  const boundValues = new Map();
  const params = new URLSearchParams(location.search);
  // Deliberate, explicit opt-in. No demonstration values in the default view.
  const demo = params.get('demo') === '1';
  let walletConnected = false;
  let currentState = 'idle';
  let chartSeries = [];
  const builtPages = new Set(['P01','P02','P03','P04','P05','P06','P07','P08','P08A','P08B','P09','P10','P11','P12','P13','P14','P15','P16','P17','P18','P19','P20','P21','P22','H01','H02']);
  const states = ['loading','disabled','pending','success','error','quote-fail'];
  const isLocked = () => ['loading','disabled','pending'].includes(currentState);
  function t(key) { return dictionaries[language]?.[key] ?? ''; }
  // Host supplies a full snapshot. Only display a shortened address.
const QR8=(()=>{const mods={'./QR8bitByte':function(module,require){
var QRMode = require('./QRMode');

function QR8bitByte(data) {
	this.mode = QRMode.MODE_8BIT_BYTE;
	this.data = data;
}

QR8bitByte.prototype = {

	getLength : function() {
		return this.data.length;
	},
	
	write : function(buffer) {
		for (var i = 0; i < this.data.length; i++) {
			// not JIS ...
			buffer.put(this.data.charCodeAt(i), 8);
		}
	}
};

module.exports = QR8bitByte;

},'./QRBitBuffer':function(module,require){
function QRBitBuffer() {
	this.buffer = [];
	this.length = 0;
}

QRBitBuffer.prototype = {

	get : function(index) {
		var bufIndex = Math.floor(index / 8);
		return ( (this.buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
	},
	
	put : function(num, length) {
		for (var i = 0; i < length; i++) {
			this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
		}
	},
	
	getLengthInBits : function() {
		return this.length;
	},
	
	putBit : function(bit) {
	
		var bufIndex = Math.floor(this.length / 8);
		if (this.buffer.length <= bufIndex) {
			this.buffer.push(0);
		}
	
		if (bit) {
			this.buffer[bufIndex] |= (0x80 >>> (this.length % 8) );
		}
	
		this.length++;
	}
};

module.exports = QRBitBuffer;

},'./QRErrorCorrectLevel':function(module,require){
module.exports = {
	L : 1,
	M : 0,
	Q : 3,
	H : 2
};


},'./QRMaskPattern':function(module,require){
module.exports = {
	PATTERN000 : 0,
	PATTERN001 : 1,
	PATTERN010 : 2,
	PATTERN011 : 3,
	PATTERN100 : 4,
	PATTERN101 : 5,
	PATTERN110 : 6,
	PATTERN111 : 7
};

},'./QRMath':function(module,require){
var QRMath = {

	glog : function(n) {
	
		if (n < 1) {
			throw new Error("glog(" + n + ")");
		}
		
		return QRMath.LOG_TABLE[n];
	},
	
	gexp : function(n) {
	
		while (n < 0) {
			n += 255;
		}
	
		while (n >= 256) {
			n -= 255;
		}
	
		return QRMath.EXP_TABLE[n];
	},
	
	EXP_TABLE : new Array(256),
	
	LOG_TABLE : new Array(256)

};
	
for (var i = 0; i < 8; i++) {
	QRMath.EXP_TABLE[i] = 1 << i;
}
for (var i = 8; i < 256; i++) {
	QRMath.EXP_TABLE[i] = QRMath.EXP_TABLE[i - 4]
		^ QRMath.EXP_TABLE[i - 5]
		^ QRMath.EXP_TABLE[i - 6]
		^ QRMath.EXP_TABLE[i - 8];
}
for (var i = 0; i < 255; i++) {
	QRMath.LOG_TABLE[QRMath.EXP_TABLE[i] ] = i;
}

module.exports = QRMath;

},'./QRMode':function(module,require){
module.exports = {
    MODE_NUMBER :       1 << 0,
    MODE_ALPHA_NUM :    1 << 1,
    MODE_8BIT_BYTE :    1 << 2,
    MODE_KANJI :        1 << 3
};

},'./QRPolynomial':function(module,require){
var QRMath = require('./QRMath');

function QRPolynomial(num, shift) {
	if (num.length === undefined) {
		throw new Error(num.length + "/" + shift);
	}

	var offset = 0;

	while (offset < num.length && num[offset] === 0) {
		offset++;
	}

	this.num = new Array(num.length - offset + shift);
	for (var i = 0; i < num.length - offset; i++) {
		this.num[i] = num[i + offset];
	}
}

QRPolynomial.prototype = {

	get : function(index) {
		return this.num[index];
	},
	
	getLength : function() {
		return this.num.length;
	},
	
	multiply : function(e) {
	
		var num = new Array(this.getLength() + e.getLength() - 1);
	
		for (var i = 0; i < this.getLength(); i++) {
			for (var j = 0; j < e.getLength(); j++) {
				num[i + j] ^= QRMath.gexp(QRMath.glog(this.get(i) ) + QRMath.glog(e.get(j) ) );
			}
		}
	
		return new QRPolynomial(num, 0);
	},
	
	mod : function(e) {
	
		if (this.getLength() - e.getLength() < 0) {
			return this;
		}
	
		var ratio = QRMath.glog(this.get(0) ) - QRMath.glog(e.get(0) );
	
		var num = new Array(this.getLength() );
		
		for (var i = 0; i < this.getLength(); i++) {
			num[i] = this.get(i);
		}
		
		for (var x = 0; x < e.getLength(); x++) {
			num[x] ^= QRMath.gexp(QRMath.glog(e.get(x) ) + ratio);
		}
	
		// recursive call
		return new QRPolynomial(num, 0).mod(e);
	}
};

module.exports = QRPolynomial;

},'./QRRSBlock':function(module,require){
var QRErrorCorrectLevel = require('./QRErrorCorrectLevel');

function QRRSBlock(totalCount, dataCount) {
	this.totalCount = totalCount;
	this.dataCount  = dataCount;
}

QRRSBlock.RS_BLOCK_TABLE = [

	// L
	// M
	// Q
	// H

	// 1
	[1, 26, 19],
	[1, 26, 16],
	[1, 26, 13],
	[1, 26, 9],
	
	// 2
	[1, 44, 34],
	[1, 44, 28],
	[1, 44, 22],
	[1, 44, 16],

	// 3
	[1, 70, 55],
	[1, 70, 44],
	[2, 35, 17],
	[2, 35, 13],

	// 4		
	[1, 100, 80],
	[2, 50, 32],
	[2, 50, 24],
	[4, 25, 9],
	
	// 5
	[1, 134, 108],
	[2, 67, 43],
	[2, 33, 15, 2, 34, 16],
	[2, 33, 11, 2, 34, 12],
	
	// 6
	[2, 86, 68],
	[4, 43, 27],
	[4, 43, 19],
	[4, 43, 15],
	
	// 7		
	[2, 98, 78],
	[4, 49, 31],
	[2, 32, 14, 4, 33, 15],
	[4, 39, 13, 1, 40, 14],
	
	// 8
	[2, 121, 97],
	[2, 60, 38, 2, 61, 39],
	[4, 40, 18, 2, 41, 19],
	[4, 40, 14, 2, 41, 15],
	
	// 9
	[2, 146, 116],
	[3, 58, 36, 2, 59, 37],
	[4, 36, 16, 4, 37, 17],
	[4, 36, 12, 4, 37, 13],
	
	// 10		
	[2, 86, 68, 2, 87, 69],
	[4, 69, 43, 1, 70, 44],
	[6, 43, 19, 2, 44, 20],
	[6, 43, 15, 2, 44, 16],

	// 11
	[4, 101, 81],
	[1, 80, 50, 4, 81, 51],
	[4, 50, 22, 4, 51, 23],
	[3, 36, 12, 8, 37, 13],

	// 12
	[2, 116, 92, 2, 117, 93],
	[6, 58, 36, 2, 59, 37],
	[4, 46, 20, 6, 47, 21],
	[7, 42, 14, 4, 43, 15],

	// 13
	[4, 133, 107],
	[8, 59, 37, 1, 60, 38],
	[8, 44, 20, 4, 45, 21],
	[12, 33, 11, 4, 34, 12],

	// 14
	[3, 145, 115, 1, 146, 116],
	[4, 64, 40, 5, 65, 41],
	[11, 36, 16, 5, 37, 17],
	[11, 36, 12, 5, 37, 13],

	// 15
	[5, 109, 87, 1, 110, 88],
	[5, 65, 41, 5, 66, 42],
	[5, 54, 24, 7, 55, 25],
	[11, 36, 12],

	// 16
	[5, 122, 98, 1, 123, 99],
	[7, 73, 45, 3, 74, 46],
	[15, 43, 19, 2, 44, 20],
	[3, 45, 15, 13, 46, 16],

	// 17
	[1, 135, 107, 5, 136, 108],
	[10, 74, 46, 1, 75, 47],
	[1, 50, 22, 15, 51, 23],
	[2, 42, 14, 17, 43, 15],

	// 18
	[5, 150, 120, 1, 151, 121],
	[9, 69, 43, 4, 70, 44],
	[17, 50, 22, 1, 51, 23],
	[2, 42, 14, 19, 43, 15],

	// 19
	[3, 141, 113, 4, 142, 114],
	[3, 70, 44, 11, 71, 45],
	[17, 47, 21, 4, 48, 22],
	[9, 39, 13, 16, 40, 14],

	// 20
	[3, 135, 107, 5, 136, 108],
	[3, 67, 41, 13, 68, 42],
	[15, 54, 24, 5, 55, 25],
	[15, 43, 15, 10, 44, 16],

	// 21
	[4, 144, 116, 4, 145, 117],
	[17, 68, 42],
	[17, 50, 22, 6, 51, 23],
	[19, 46, 16, 6, 47, 17],

	// 22
	[2, 139, 111, 7, 140, 112],
	[17, 74, 46],
	[7, 54, 24, 16, 55, 25],
	[34, 37, 13],

	// 23
	[4, 151, 121, 5, 152, 122],
	[4, 75, 47, 14, 76, 48],
	[11, 54, 24, 14, 55, 25],
	[16, 45, 15, 14, 46, 16],

	// 24
	[6, 147, 117, 4, 148, 118],
	[6, 73, 45, 14, 74, 46],
	[11, 54, 24, 16, 55, 25],
	[30, 46, 16, 2, 47, 17],

	// 25
	[8, 132, 106, 4, 133, 107],
	[8, 75, 47, 13, 76, 48],
	[7, 54, 24, 22, 55, 25],
	[22, 45, 15, 13, 46, 16],

	// 26
	[10, 142, 114, 2, 143, 115],
	[19, 74, 46, 4, 75, 47],
	[28, 50, 22, 6, 51, 23],
	[33, 46, 16, 4, 47, 17],

	// 27
	[8, 152, 122, 4, 153, 123],
	[22, 73, 45, 3, 74, 46],
	[8, 53, 23, 26, 54, 24],
	[12, 45, 15, 28, 46, 16],

	// 28
	[3, 147, 117, 10, 148, 118],
	[3, 73, 45, 23, 74, 46],
	[4, 54, 24, 31, 55, 25],
	[11, 45, 15, 31, 46, 16],

	// 29
	[7, 146, 116, 7, 147, 117],
	[21, 73, 45, 7, 74, 46],
	[1, 53, 23, 37, 54, 24],
	[19, 45, 15, 26, 46, 16],

	// 30
	[5, 145, 115, 10, 146, 116],
	[19, 75, 47, 10, 76, 48],
	[15, 54, 24, 25, 55, 25],
	[23, 45, 15, 25, 46, 16],

	// 31
	[13, 145, 115, 3, 146, 116],
	[2, 74, 46, 29, 75, 47],
	[42, 54, 24, 1, 55, 25],
	[23, 45, 15, 28, 46, 16],

	// 32
	[17, 145, 115],
	[10, 74, 46, 23, 75, 47],
	[10, 54, 24, 35, 55, 25],
	[19, 45, 15, 35, 46, 16],

	// 33
	[17, 145, 115, 1, 146, 116],
	[14, 74, 46, 21, 75, 47],
	[29, 54, 24, 19, 55, 25],
	[11, 45, 15, 46, 46, 16],

	// 34
	[13, 145, 115, 6, 146, 116],
	[14, 74, 46, 23, 75, 47],
	[44, 54, 24, 7, 55, 25],
	[59, 46, 16, 1, 47, 17],

	// 35
	[12, 151, 121, 7, 152, 122],
	[12, 75, 47, 26, 76, 48],
	[39, 54, 24, 14, 55, 25],
	[22, 45, 15, 41, 46, 16],

	// 36
	[6, 151, 121, 14, 152, 122],
	[6, 75, 47, 34, 76, 48],
	[46, 54, 24, 10, 55, 25],
	[2, 45, 15, 64, 46, 16],

	// 37
	[17, 152, 122, 4, 153, 123],
	[29, 74, 46, 14, 75, 47],
	[49, 54, 24, 10, 55, 25],
	[24, 45, 15, 46, 46, 16],

	// 38
	[4, 152, 122, 18, 153, 123],
	[13, 74, 46, 32, 75, 47],
	[48, 54, 24, 14, 55, 25],
	[42, 45, 15, 32, 46, 16],

	// 39
	[20, 147, 117, 4, 148, 118],
	[40, 75, 47, 7, 76, 48],
	[43, 54, 24, 22, 55, 25],
	[10, 45, 15, 67, 46, 16],

	// 40
	[19, 148, 118, 6, 149, 119],
	[18, 75, 47, 31, 76, 48],
	[34, 54, 24, 34, 55, 25],
	[20, 45, 15, 61, 46, 16]
];

QRRSBlock.getRSBlocks = function(typeNumber, errorCorrectLevel) {
	
	var rsBlock = QRRSBlock.getRsBlockTable(typeNumber, errorCorrectLevel);
	
	if (rsBlock === undefined) {
		throw new Error("bad rs block @ typeNumber:" + typeNumber + "/errorCorrectLevel:" + errorCorrectLevel);
	}

	var length = rsBlock.length / 3;
	
	var list = [];
	
	for (var i = 0; i < length; i++) {

		var count = rsBlock[i * 3 + 0];
		var totalCount = rsBlock[i * 3 + 1];
		var dataCount  = rsBlock[i * 3 + 2];

		for (var j = 0; j < count; j++) {
			list.push(new QRRSBlock(totalCount, dataCount) );	
		}
	}
	
	return list;
};

QRRSBlock.getRsBlockTable = function(typeNumber, errorCorrectLevel) {

	switch(errorCorrectLevel) {
	case QRErrorCorrectLevel.L :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
	case QRErrorCorrectLevel.M :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
	case QRErrorCorrectLevel.Q :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
	case QRErrorCorrectLevel.H :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
	default :
		return undefined;
	}
};

module.exports = QRRSBlock;

},'./QRUtil':function(module,require){
var QRMode = require('./QRMode');
var QRPolynomial = require('./QRPolynomial');
var QRMath = require('./QRMath');
var QRMaskPattern = require('./QRMaskPattern');

var QRUtil = {

    PATTERN_POSITION_TABLE : [
        [],
        [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50],
        [6, 30, 54],        
        [6, 32, 58],
        [6, 34, 62],
        [6, 26, 46, 66],
        [6, 26, 48, 70],
        [6, 26, 50, 74],
        [6, 30, 54, 78],
        [6, 30, 56, 82],
        [6, 30, 58, 86],
        [6, 34, 62, 90],
        [6, 28, 50, 72, 94],
        [6, 26, 50, 74, 98],
        [6, 30, 54, 78, 102],
        [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110],
        [6, 30, 58, 86, 114],
        [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122],
        [6, 30, 54, 78, 102, 126],
        [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134],
        [6, 34, 60, 86, 112, 138],
        [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150],
        [6, 24, 50, 76, 102, 128, 154],
        [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162],
        [6, 26, 54, 82, 110, 138, 166],
        [6, 30, 58, 86, 114, 142, 170]
    ],

    G15 : (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0),
    G18 : (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0),
    G15_MASK : (1 << 14) | (1 << 12) | (1 << 10)    | (1 << 4) | (1 << 1),

    getBCHTypeInfo : function(data) {
        var d = data << 10;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) >= 0) {
            d ^= (QRUtil.G15 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) ) );    
        }
        return ( (data << 10) | d) ^ QRUtil.G15_MASK;
    },

    getBCHTypeNumber : function(data) {
        var d = data << 12;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) >= 0) {
            d ^= (QRUtil.G18 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) ) );    
        }
        return (data << 12) | d;
    },

    getBCHDigit : function(data) {

        var digit = 0;

        while (data !== 0) {
            digit++;
            data >>>= 1;
        }

        return digit;
    },

    getPatternPosition : function(typeNumber) {
        return QRUtil.PATTERN_POSITION_TABLE[typeNumber - 1];
    },

    getMask : function(maskPattern, i, j) {
        
        switch (maskPattern) {
            
        case QRMaskPattern.PATTERN000 : return (i + j) % 2 === 0;
        case QRMaskPattern.PATTERN001 : return i % 2 === 0;
        case QRMaskPattern.PATTERN010 : return j % 3 === 0;
        case QRMaskPattern.PATTERN011 : return (i + j) % 3 === 0;
        case QRMaskPattern.PATTERN100 : return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 === 0;
        case QRMaskPattern.PATTERN101 : return (i * j) % 2 + (i * j) % 3 === 0;
        case QRMaskPattern.PATTERN110 : return ( (i * j) % 2 + (i * j) % 3) % 2 === 0;
        case QRMaskPattern.PATTERN111 : return ( (i * j) % 3 + (i + j) % 2) % 2 === 0;

        default :
            throw new Error("bad maskPattern:" + maskPattern);
        }
    },

    getErrorCorrectPolynomial : function(errorCorrectLength) {

        var a = new QRPolynomial([1], 0);

        for (var i = 0; i < errorCorrectLength; i++) {
            a = a.multiply(new QRPolynomial([1, QRMath.gexp(i)], 0) );
        }

        return a;
    },

    getLengthInBits : function(mode, type) {

        if (1 <= type && type < 10) {

            // 1 - 9

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 10;
            case QRMode.MODE_ALPHA_NUM  : return 9;
            case QRMode.MODE_8BIT_BYTE  : return 8;
            case QRMode.MODE_KANJI      : return 8;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 27) {

            // 10 - 26

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 12;
            case QRMode.MODE_ALPHA_NUM  : return 11;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 10;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 41) {

            // 27 - 40

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 14;
            case QRMode.MODE_ALPHA_NUM  : return 13;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 12;
            default :
                throw new Error("mode:" + mode);
            }

        } else {
            throw new Error("type:" + type);
        }
    },

    getLostPoint : function(qrCode) {
        
        var moduleCount = qrCode.getModuleCount();
        var lostPoint = 0;
        var row = 0; 
        var col = 0;

        
        // LEVEL1
        
        for (row = 0; row < moduleCount; row++) {

            for (col = 0; col < moduleCount; col++) {

                var sameCount = 0;
                var dark = qrCode.isDark(row, col);

                for (var r = -1; r <= 1; r++) {

                    if (row + r < 0 || moduleCount <= row + r) {
                        continue;
                    }

                    for (var c = -1; c <= 1; c++) {

                        if (col + c < 0 || moduleCount <= col + c) {
                            continue;
                        }

                        if (r === 0 && c === 0) {
                            continue;
                        }

                        if (dark === qrCode.isDark(row + r, col + c) ) {
                            sameCount++;
                        }
                    }
                }

                if (sameCount > 5) {
                    lostPoint += (3 + sameCount - 5);
                }
            }
        }

        // LEVEL2

        for (row = 0; row < moduleCount - 1; row++) {
            for (col = 0; col < moduleCount - 1; col++) {
                var count = 0;
                if (qrCode.isDark(row,     col    ) ) count++;
                if (qrCode.isDark(row + 1, col    ) ) count++;
                if (qrCode.isDark(row,     col + 1) ) count++;
                if (qrCode.isDark(row + 1, col + 1) ) count++;
                if (count === 0 || count === 4) {
                    lostPoint += 3;
                }
            }
        }

        // LEVEL3

        for (row = 0; row < moduleCount; row++) {
            for (col = 0; col < moduleCount - 6; col++) {
                if (qrCode.isDark(row, col) && 
                        !qrCode.isDark(row, col + 1) && 
                         qrCode.isDark(row, col + 2) && 
                         qrCode.isDark(row, col + 3) && 
                         qrCode.isDark(row, col + 4) && 
                        !qrCode.isDark(row, col + 5) && 
                         qrCode.isDark(row, col + 6) ) {
                    lostPoint += 40;
                }
            }
        }

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount - 6; row++) {
                if (qrCode.isDark(row, col) &&
                        !qrCode.isDark(row + 1, col) &&
                         qrCode.isDark(row + 2, col) &&
                         qrCode.isDark(row + 3, col) &&
                         qrCode.isDark(row + 4, col) &&
                        !qrCode.isDark(row + 5, col) &&
                         qrCode.isDark(row + 6, col) ) {
                    lostPoint += 40;
                }
            }
        }

        // LEVEL4
        
        var darkCount = 0;

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount; row++) {
                if (qrCode.isDark(row, col) ) {
                    darkCount++;
                }
            }
        }
        
        var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
        lostPoint += ratio * 10;

        return lostPoint;       
    }

};

module.exports = QRUtil;

},'./index':function(module,require){
//---------------------------------------------------------------------
// QRCode for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//   http://www.opensource.org/licenses/mit-license.php
//
// The word "QR Code" is registered trademark of 
// DENSO WAVE INCORPORATED
//   http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------
// Modified to work in node for this project (and some refactoring)
//---------------------------------------------------------------------

var QR8bitByte = require('./QR8bitByte');
var QRUtil = require('./QRUtil');
var QRPolynomial = require('./QRPolynomial');
var QRRSBlock = require('./QRRSBlock');
var QRBitBuffer = require('./QRBitBuffer');

function QRCode(typeNumber, errorCorrectLevel) {
	this.typeNumber = typeNumber;
	this.errorCorrectLevel = errorCorrectLevel;
	this.modules = null;
	this.moduleCount = 0;
	this.dataCache = null;
	this.dataList = [];
}

QRCode.prototype = {
	
	addData : function(data) {
		var newData = new QR8bitByte(data);
		this.dataList.push(newData);
		this.dataCache = null;
	},
	
	isDark : function(row, col) {
		if (row < 0 || this.moduleCount <= row || col < 0 || this.moduleCount <= col) {
			throw new Error(row + "," + col);
		}
		return this.modules[row][col];
	},

	getModuleCount : function() {
		return this.moduleCount;
	},
	
	make : function() {
		// Calculate automatically typeNumber if provided is < 1
		if (this.typeNumber < 1 ){
			var typeNumber = 1;
			for (typeNumber = 1; typeNumber < 40; typeNumber++) {
				var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, this.errorCorrectLevel);

				var buffer = new QRBitBuffer();
				var totalDataCount = 0;
				for (var i = 0; i < rsBlocks.length; i++) {
					totalDataCount += rsBlocks[i].dataCount;
				}

				for (var x = 0; x < this.dataList.length; x++) {
					var data = this.dataList[x];
					buffer.put(data.mode, 4);
					buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
					data.write(buffer);
				}
				if (buffer.getLengthInBits() <= totalDataCount * 8)
					break;
			}
			this.typeNumber = typeNumber;
		}
		this.makeImpl(false, this.getBestMaskPattern() );
	},
	
	makeImpl : function(test, maskPattern) {
		
		this.moduleCount = this.typeNumber * 4 + 17;
		this.modules = new Array(this.moduleCount);
		
		for (var row = 0; row < this.moduleCount; row++) {
			
			this.modules[row] = new Array(this.moduleCount);
			
			for (var col = 0; col < this.moduleCount; col++) {
				this.modules[row][col] = null;//(col + row) % 3;
			}
		}
	
		this.setupPositionProbePattern(0, 0);
		this.setupPositionProbePattern(this.moduleCount - 7, 0);
		this.setupPositionProbePattern(0, this.moduleCount - 7);
		this.setupPositionAdjustPattern();
		this.setupTimingPattern();
		this.setupTypeInfo(test, maskPattern);
		
		if (this.typeNumber >= 7) {
			this.setupTypeNumber(test);
		}
	
		if (this.dataCache === null) {
			this.dataCache = QRCode.createData(this.typeNumber, this.errorCorrectLevel, this.dataList);
		}
	
		this.mapData(this.dataCache, maskPattern);
	},

	setupPositionProbePattern : function(row, col)  {
		
		for (var r = -1; r <= 7; r++) {
			
			if (row + r <= -1 || this.moduleCount <= row + r) continue;
			
			for (var c = -1; c <= 7; c++) {
				
				if (col + c <= -1 || this.moduleCount <= col + c) continue;
				
				if ( (0 <= r && r <= 6 && (c === 0 || c === 6) ) || 
                     (0 <= c && c <= 6 && (r === 0 || r === 6) ) || 
                     (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
					this.modules[row + r][col + c] = true;
				} else {
					this.modules[row + r][col + c] = false;
				}
			}		
		}		
	},
	
	getBestMaskPattern : function() {
	
		var minLostPoint = 0;
		var pattern = 0;
	
		for (var i = 0; i < 8; i++) {
			
			this.makeImpl(true, i);
	
			var lostPoint = QRUtil.getLostPoint(this);
	
			if (i === 0 || minLostPoint >  lostPoint) {
				minLostPoint = lostPoint;
				pattern = i;
			}
		}
	
		return pattern;
	},
	
	createMovieClip : function(target_mc, instance_name, depth) {
	
		var qr_mc = target_mc.createEmptyMovieClip(instance_name, depth);
		var cs = 1;
	
		this.make();

		for (var row = 0; row < this.modules.length; row++) {
			
			var y = row * cs;
			
			for (var col = 0; col < this.modules[row].length; col++) {
	
				var x = col * cs;
				var dark = this.modules[row][col];
			
				if (dark) {
					qr_mc.beginFill(0, 100);
					qr_mc.moveTo(x, y);
					qr_mc.lineTo(x + cs, y);
					qr_mc.lineTo(x + cs, y + cs);
					qr_mc.lineTo(x, y + cs);
					qr_mc.endFill();
				}
			}
		}
		
		return qr_mc;
	},

	setupTimingPattern : function() {
		
		for (var r = 8; r < this.moduleCount - 8; r++) {
			if (this.modules[r][6] !== null) {
				continue;
			}
			this.modules[r][6] = (r % 2 === 0);
		}
	
		for (var c = 8; c < this.moduleCount - 8; c++) {
			if (this.modules[6][c] !== null) {
				continue;
			}
			this.modules[6][c] = (c % 2 === 0);
		}
	},
	
	setupPositionAdjustPattern : function() {
	
		var pos = QRUtil.getPatternPosition(this.typeNumber);
		
		for (var i = 0; i < pos.length; i++) {
		
			for (var j = 0; j < pos.length; j++) {
			
				var row = pos[i];
				var col = pos[j];
				
				if (this.modules[row][col] !== null) {
					continue;
				}
				
				for (var r = -2; r <= 2; r++) {
				
					for (var c = -2; c <= 2; c++) {
					
						if (Math.abs(r) === 2 || 
                            Math.abs(c) === 2 ||
                            (r === 0 && c === 0) ) {
							this.modules[row + r][col + c] = true;
						} else {
							this.modules[row + r][col + c] = false;
						}
					}
				}
			}
		}
	},
	
	setupTypeNumber : function(test) {
	
		var bits = QRUtil.getBCHTypeNumber(this.typeNumber);
        var mod;
	
		for (var i = 0; i < 18; i++) {
			mod = (!test && ( (bits >> i) & 1) === 1);
			this.modules[Math.floor(i / 3)][i % 3 + this.moduleCount - 8 - 3] = mod;
		}
	
		for (var x = 0; x < 18; x++) {
			mod = (!test && ( (bits >> x) & 1) === 1);
			this.modules[x % 3 + this.moduleCount - 8 - 3][Math.floor(x / 3)] = mod;
		}
	},
	
	setupTypeInfo : function(test, maskPattern) {
	
		var data = (this.errorCorrectLevel << 3) | maskPattern;
		var bits = QRUtil.getBCHTypeInfo(data);
        var mod;
	
		// vertical		
		for (var v = 0; v < 15; v++) {
	
			mod = (!test && ( (bits >> v) & 1) === 1);
	
			if (v < 6) {
				this.modules[v][8] = mod;
			} else if (v < 8) {
				this.modules[v + 1][8] = mod;
			} else {
				this.modules[this.moduleCount - 15 + v][8] = mod;
			}
		}
	
		// horizontal
		for (var h = 0; h < 15; h++) {
	
			mod = (!test && ( (bits >> h) & 1) === 1);
			
			if (h < 8) {
				this.modules[8][this.moduleCount - h - 1] = mod;
			} else if (h < 9) {
				this.modules[8][15 - h - 1 + 1] = mod;
			} else {
				this.modules[8][15 - h - 1] = mod;
			}
		}
	
		// fixed module
		this.modules[this.moduleCount - 8][8] = (!test);
	
	},
	
	mapData : function(data, maskPattern) {
		
		var inc = -1;
		var row = this.moduleCount - 1;
		var bitIndex = 7;
		var byteIndex = 0;
		
		for (var col = this.moduleCount - 1; col > 0; col -= 2) {
	
			if (col === 6) col--;
	
			while (true) {
	
				for (var c = 0; c < 2; c++) {
					
					if (this.modules[row][col - c] === null) {
						
						var dark = false;
	
						if (byteIndex < data.length) {
							dark = ( ( (data[byteIndex] >>> bitIndex) & 1) === 1);
						}
	
						var mask = QRUtil.getMask(maskPattern, row, col - c);
	
						if (mask) {
							dark = !dark;
						}
						
						this.modules[row][col - c] = dark;
						bitIndex--;
	
						if (bitIndex === -1) {
							byteIndex++;
							bitIndex = 7;
						}
					}
				}
								
				row += inc;
	
				if (row < 0 || this.moduleCount <= row) {
					row -= inc;
					inc = -inc;
					break;
				}
			}
		}
		
	}

};

QRCode.PAD0 = 0xEC;
QRCode.PAD1 = 0x11;

QRCode.createData = function(typeNumber, errorCorrectLevel, dataList) {
	
	var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectLevel);
	
	var buffer = new QRBitBuffer();
	
	for (var i = 0; i < dataList.length; i++) {
		var data = dataList[i];
		buffer.put(data.mode, 4);
		buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
		data.write(buffer);
	}

	// calc num max data.
	var totalDataCount = 0;
	for (var x = 0; x < rsBlocks.length; x++) {
		totalDataCount += rsBlocks[x].dataCount;
	}

	if (buffer.getLengthInBits() > totalDataCount * 8) {
		throw new Error("code length overflow. (" + 
            buffer.getLengthInBits() + 
            ">" +  
            totalDataCount * 8 + 
            ")");
	}

	// end code
	if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
		buffer.put(0, 4);
	}

	// padding
	while (buffer.getLengthInBits() % 8 !== 0) {
		buffer.putBit(false);
	}

	// padding
	while (true) {
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD0, 8);
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD1, 8);
	}

	return QRCode.createBytes(buffer, rsBlocks);
};

QRCode.createBytes = function(buffer, rsBlocks) {

	var offset = 0;
	
	var maxDcCount = 0;
	var maxEcCount = 0;
	
	var dcdata = new Array(rsBlocks.length);
	var ecdata = new Array(rsBlocks.length);
	
	for (var r = 0; r < rsBlocks.length; r++) {

		var dcCount = rsBlocks[r].dataCount;
		var ecCount = rsBlocks[r].totalCount - dcCount;

		maxDcCount = Math.max(maxDcCount, dcCount);
		maxEcCount = Math.max(maxEcCount, ecCount);
		
		dcdata[r] = new Array(dcCount);
		
		for (var i = 0; i < dcdata[r].length; i++) {
			dcdata[r][i] = 0xff & buffer.buffer[i + offset];
		}
		offset += dcCount;
		
		var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
		var rawPoly = new QRPolynomial(dcdata[r], rsPoly.getLength() - 1);

		var modPoly = rawPoly.mod(rsPoly);
		ecdata[r] = new Array(rsPoly.getLength() - 1);
		for (var x = 0; x < ecdata[r].length; x++) {
            var modIndex = x + modPoly.getLength() - ecdata[r].length;
			ecdata[r][x] = (modIndex >= 0)? modPoly.get(modIndex) : 0;
		}

	}
	
	var totalCodeCount = 0;
	for (var y = 0; y < rsBlocks.length; y++) {
		totalCodeCount += rsBlocks[y].totalCount;
	}

	var data = new Array(totalCodeCount);
	var index = 0;

	for (var z = 0; z < maxDcCount; z++) {
		for (var s = 0; s < rsBlocks.length; s++) {
			if (z < dcdata[s].length) {
				data[index++] = dcdata[s][z];
			}
		}
	}

	for (var xx = 0; xx < maxEcCount; xx++) {
		for (var t = 0; t < rsBlocks.length; t++) {
			if (xx < ecdata[t].length) {
				data[index++] = ecdata[t][xx];
			}
		}
	}

	return data;

};

module.exports = QRCode;

}};const cache={};function load(k){if(!cache[k]){const m={exports:{}};cache[k]=m;mods[k](m,load)}return cache[k].exports}return load('./index')})();
let lastLink='';
function fullValue(key){
 if(!walletConnected||isLocked())return '';
 const v=String(boundValues.get(key)||'').trim();
 if(key!=='my-invite-link')return /^0x[0-9a-f]{40}$/i.test(v)&&!/^0x0+$/i.test(v)?v:'';
 try{const u=new URL(v);if(u.protocol==='https:'&&!u.username&&!u.password&&!/…|\.\.\./.test(v))return u.href}catch{}
 return ''
}
function refreshTools(){
 if(!document.querySelector)return;
 const slot=document.getElementById('invite-qr'),url=fullValue('my-invite-link');
 document.querySelectorAll('[data-action="copy-address"],[data-action="copy-link"]').forEach(b=>{
  b.disabled=!fullValue(b.dataset.action==='copy-link'?'my-invite-link':b.dataset.copy||'my-address');
 });
 if(slot&&lastLink!==url){
  lastLink=url;slot.querySelector('img')?.remove();
  if(url)try{
   const code=new QR8(0,0);code.addData(url);code.make();
   const n=code.getModuleCount(),c=document.createElement('canvas');c.width=c.height=6*(n+8);
   const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='black';
   for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(code.isDark(i,j))ctx.fillRect((j+4)*6,(i+4)*6,6,6);
   const img=new Image();img.alt='';img.src=c.toDataURL();img.style.width='100%';slot.append(img);
  }catch{slot.dispatchEvent(new CustomEvent('bullish:qr-error',{bubbles:true}))}
 }
}
async function toolsClick(btn){
 const action=btn.dataset.action;
 if(action==='open-bscscan'){
  const c=contracts.get(btn.dataset.contract);
  if(c)window.open('https://bscscan.com/address/'+c.address+'#code','_blank','noopener,noreferrer');
 }else if(action==='paste-referrer'){
  const field=q8('#referrer-address');let value;
  try{value=await navigator.clipboard.readText()}catch{value=window.prompt(t('rg_ref'))}
  if(!value||field.disabled||isLocked())return;
  value=value.trim();
  if(!/^0x[0-9a-f]{40}$/i.test(value)||/^0x0+$/i.test(value)){field.value='';field.dispatchEvent(new Event('input',{bubbles:true}));setRegistrationError('invalid');return}
  field.value=value;field.dispatchEvent(new Event('input',{bubbles:true}));
 }else if(action==='node-increase'||action==='node-decrease'){
  const field=q8('[name=node-quantity]');
  if(field.disabled||!/^\d*$/.test(field.value))return;
  const n=Number(field.value)+(action==='node-increase'?1:-1);
  if(!Number.isSafeInteger(n))return;
  field.value=String(Math.max(1,n));field.dispatchEvent(new Event('input',{bubbles:true}));
 }else{
  const value=fullValue(action==='copy-link'?'my-invite-link':btn.dataset.copy||'my-address');
  if(!value)return;
  try{await navigator.clipboard.writeText(value);btn.animate?.([{opacity:.35},{opacity:1}],350)}catch{window.prompt(t('copy_label'),value)}
 }
}
  const contracts = new Map();
  function setContracts(snapshot={}) {
    contracts.clear();
    document.querySelectorAll('.scan7').forEach(row=>{
      const key=row.dataset.contract, item=snapshot?.[key], a=item?.address;
      if(typeof a==='string' && /^0x[0-9a-f]{40}$/i.test(a) && !/^0x0+$/i.test(a))
        contracts.set(key,{address:a,verified:item.verified===true});
    });
    renderBindings();
  }
  function highlightRules({qualified=null,stage=null}={}){
    document.querySelectorAll('.avatars7 img').forEach((icon,i)=>{
      icon.classList.toggle('muted7',Number.isInteger(qualified)&&qualified>=0&&i>=qualified);
      icon.classList.toggle('lit7',Number.isInteger(qualified)&&i<qualified);
    });
    document.querySelectorAll('.level7').forEach((el,i)=>{
      el.classList.toggle('lit7',Number.isInteger(stage)&&stage>=1&&stage<=12&&i===(stage===12?0:stage>=3?1:4-stage));
    });
  }
  function renderContracts(){
    document.querySelectorAll('.scan7').forEach(row=>{
      const item=contracts.get(row.dataset.contract), btn=row.querySelector('button'), badge=row.querySelector('small span');
      const available=item && currentState!=='loading';
      const verified=!!available && item.verified;
      badge.dataset.i18n=verified?'vf_open':'vf_pending';
      badge.textContent=t(badge.dataset.i18n);
      badge.parentNode.classList.toggle('ok7',verified);
      row.querySelector('[data-bind]').textContent=available?item.address.slice(0,5)+'…'+item.address.slice(-4):t('ui_empty_value');
      btn.disabled=!available||isLocked();
      btn.setAttribute('aria-disabled',String(btn.disabled));
    });
  }
  function translate() {
    document.documentElement.lang = locales[language];
    document.querySelectorAll('[data-i18n]').forEach(el => {el.textContent = t(el.dataset.i18n);});
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => el.setAttribute('placeholder',t(el.dataset.i18nPlaceholder)));
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {el.setAttribute('aria-label',t(el.dataset.i18nAria));});
    document.querySelectorAll('[data-lang]').forEach(el => {
      const selected = el.dataset.lang === language; el.classList.toggle('is-selected',selected); el.setAttribute('aria-pressed',String(selected));
    });
    const titles={P01:'nav_home',P02:'rg_h',P03:'nav_home',P04:'buy_bullish',P05:'node_title',P06:'lp_title',P07:'my_team',P08:'nav_leader',P08A:'become_leader',P08B:'leader_performance',P09:'nav_rules',P10:'rd1h',"P11": "lg4", "P12": "rd3h", "P13": "rd4h", "P14": "rd5h", "P15": "rd6h", "P16": "rd7h", "P17": "hw_h",P18:'tile1h',P19:'tile2h',P20:'tile3h',P21:'tile4h',P22:'in_dapp_h',H01:'history_label',H02:'history_details'};
    document.title = [t('brand_name'),t(titles[document.body.dataset.page]||'nav_home')].filter(Boolean).join(' · ');
    renderBindings();
  }
  function setLanguage(next) {
    if (!Object.hasOwn(locales,next)) return false;
    language = next; translate(); return true;
  }
  function setTranslations(next, entries) {
    if (!Object.hasOwn(locales,next) || !entries || typeof entries !== 'object') return false;
    // Accept a plain key → string dictionary. Never interpret translations as HTML.
    dictionaries[next] = {...dictionaries[next],...Object.fromEntries(Object.entries(entries).filter(([,v])=>typeof v === 'string'))};
    if (next === language) translate(); return true;
  }
  function renderBindings() {
    document.querySelectorAll('[data-bind]').forEach(el => {
      const key = el.dataset.bind;
      let value = el.hasAttribute('data-row-value') ? el.dataset.rowValue : boundValues.has(key) ? boundValues.get(key) : null;
      if (demo && value == null && !boundValues.has(key) && el.hasAttribute('data-demo')) {
        value = el.dataset.demo;
        if (el.dataset.demoFormat === 'compact') value = new Intl.NumberFormat(locales[language],{notation:'compact',maximumFractionDigits:1}).format(Number(value));
      }
      el.textContent = currentState === 'loading' || value === null || value === undefined || value === '' ? t('ui_empty_value') : String(value);
      if (key === 'price-change') el.classList.toggle('is-negative',String(value ?? '').trim().startsWith('-') || String(value ?? '').trim().startsWith('−'));
    });
    renderContracts(); draw8();refreshTools();
    document.querySelectorAll('[data-progress-bind]').forEach(svg=>{
      const key=svg.dataset.progressBind, v=boundValues.get(key);
      const percent=currentState==='loading'||v==null?0:Number(v);
      const fill=document.getElementById(svg.id+'-fill');
      if(fill)fill.setAttribute('width',String(Number.isFinite(percent)?Math.max(0,Math.min(100,percent))*.99:0));
    });
  }
  function setBindings(values) {
    if (!values || typeof values !== 'object') return;
    for (const [key,value] of Object.entries(values)) {
      if (value === null || value === undefined || ['string','number','bigint'].includes(typeof value)) boundValues.set(key,value);
    }
    renderBindings();
  }
  function setWalletConnected(connected) {
    walletConnected = !!connected;
    document.body.classList.toggle('is-connected',walletConnected);
    document.body.classList.toggle('is-disconnected',!walletConnected);
    if(!walletConnected) {
      document.querySelectorAll('[data-input]').forEach(f=>{if(f.tagName==='INPUT')f.value=''});
      entries=[];item=null;offset=0;
      highlightRules();
      for(const key of boundValues.keys()) if(!['price','price-change','members','pool-bnb','burned','burned-yesterday','week-pot'].includes(key)) boundValues.delete(key);
      document.querySelectorAll('[data-requires-wallet]').forEach(el=>{el.dataset.disabled='true';});
      document.querySelectorAll('[data-list]').forEach(el=>{if(el.querySelectorAll?.('[data-row-value]').length)el.replaceChildren();});
      renderBindings();
    }
    syncDisabled();
  }
  function syncDisabled() {
    document.querySelectorAll('[data-transaction-control]').forEach(btn => {
      // Preserve explicit developer-controlled disable via data-disabled="true".
      btn.disabled = isLocked() || btn.dataset.disabled === 'true' || (btn.hasAttribute('data-requires-wallet') && !walletConnected) || (currentState==='quote-fail' && btn.hasAttribute('data-requires-wallet'));
      btn.setAttribute('aria-disabled',String(btn.disabled));
    });
  }
  function setActionEnabled(action,enabled) {
    document.querySelectorAll('[data-transaction-control]').forEach(el=>{if(el.dataset.action===action)el.dataset.disabled=enabled?'false':'true';});
    syncDisabled();
  }
  function setLeaderState(state) {
    if(!['eligible','active'].includes(state))return false;
    document.body.dataset.leaderState=state;
    document.querySelectorAll('[data-leader-view]').forEach(el=>{el.hidden=el.dataset.leaderView!==state;});
    return true;
  }
  function setRegistrationMode(mode='confirm') {
    if(!['confirm','skip'].includes(mode))return false;
    document.querySelectorAll('[data-register-mode]').forEach(el=>{el.hidden=el.dataset.registerMode!==mode;});
    return true;
  }
  function setRegistrationError(error='') {
    document.querySelectorAll('[data-registration-error]').forEach(el=>{el.hidden=el.dataset.registrationError!==error;});
  }
  function setUnit(group,unit) {
    const allowed={'lp-add-unit':['USDT','BNB'],'lp-remove-unit':['U','BNB']};
    if(!allowed[group]?.includes(unit))return false;
    document.body.dataset[group==='lp-add-unit'?'lpAddUnit':'lpRemoveUnit']=unit;
    document.querySelectorAll('[data-select-group]').forEach(btn=>{
      if(btn.dataset.selectGroup===group){const selected=btn.dataset.unit===unit;btn.classList.toggle('is-selected',selected);btn.setAttribute('aria-pressed',String(selected));}
    });return true;
  }
  // Host may clone the inert row templates and hydrate each clone independently.
  // Scope row bindings to the clone so records never overwrite unrelated balances.
  function hydrate(root,values={}) {
    if(!root?.querySelectorAll)return false;
    root.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n);});
    root.querySelectorAll('[data-bind]').forEach(el=>{
      const k=el.dataset.bind,v=values[k];
      el.textContent=v==null||v===''?t('ui_empty_value'):String(v);
      // Scoped record values must not be overwritten by global setBindings.
      el.dataset.rowValue=v==null?'':String(v);
    });
    return true;
  }
  function setState(state='idle') {
    if (state !== 'idle' && !states.includes(state)) return false;
    currentState=state;
    if(state==='quote-fail'){
      for(const k of ['lp-estimated-bnb','buy-amount-view','buy-allocation-daily','buy-allocation-locked','buy-allocation-direct','buy-allocation-active','buy-allocation-leader','buy-allocation-promotion'])boundValues.delete(k);
      for(const a of ['buy','add-lp','remove-lp'])setActionEnabled(a,false);
    }
    for (const s of states) document.body.classList.toggle('is-'+s,s===state);
    syncDisabled(); renderBindings(); return true;
  }
  function renderPriceChart(points) {
    const svg=document.getElementById('chart-price');
    if (!svg) return false;
    // points: [[秒, 价格], ...]，按真实时间摆放；两次成交之间价格不变（平线），成交那一刻才跳到新价格
    const ok=Array.isArray(points) && points.length >= 2 && points.length <= 2000 && points.every(p=>Array.isArray(p) && Number.isFinite(p[0]) && typeof p[1]==='number' && Number.isFinite(p[1]) && p[1]>=0);
    chartSeries=ok ? points.map(p=>p[1]) : [];
    const line=document.getElementById('price-line'), area=document.getElementById('price-area'), wrap=svg.closest('.chart-wrap');
    if (!ok) {line.setAttribute('d','');area.setAttribute('d','');wrap.classList.remove('has-data');return false;}
    const ys=points.map(p=>p[1]), min0=Math.min(...ys), max0=Math.max(...ys), mid=(min0+max0)/2;
    // 小波动不放大：纵轴至少显示价格的 30% 范围，避免 1% 的小波动看起来像暴涨暴跌
    const spread=Math.max(max0-min0,mid*0.3), lo=mid-spread/2;
    const t0=points[0][0], t1=points[points.length-1][0], span=Math.max(1,t1-t0);
    const X=t=>(t-t0)/span*400, Y=v=>88-(v-lo)/spread*80;
    let d='';
    points.forEach((p,i)=>{ const x=X(p[0]).toFixed(2), y=Y(p[1]).toFixed(2); if(!i) d='M'+x+' '+y; else { const py=Y(points[i-1][1]).toFixed(2); d+=' L'+x+' '+py+' L'+x+' '+y; } });
    line.setAttribute('d',d);area.setAttribute('d',d+' L400 96 L0 96 Z');wrap.classList.add('has-data');return true;
  }
  function setRange(range) {
    if (!['1h','24h','7d','30d'].includes(range)) return false;
    document.querySelectorAll('[data-action="price-range"]').forEach(btn=>{
      const match=btn.dataset.range===range;btn.classList.toggle('is-selected',match);btn.setAttribute('aria-pressed',String(match));
    }); return true;
  }
const labels8={"all": "history_all", "buy": "nav_buy", "sell": "sell_label", "reinvest": "reinvest_label", "lock": "locked_tokens", "lp": "history_lp", "lp-add": "history_lp_add", "burn": "history_burn", "lp-remove": "history_lp_rm", "node": "cn_nodes", "dividend": "cn_dist", "team": "history_team", "leader": "leader_performance", "introduced-leader": "history_intro", "register": "history_register", "claim": "claim_label"}, icons8={"all": "P17-checklist", "buy": "G-nav-buy", "sell": "P16-swap", "reinvest": "G-repeat", "lock": "P16-lock", "lp": "G-nav-lp", "lp-add": "G-nav-lp", "burn": "P15-coin-burn", "lp-remove": "G-nav-lp", "node": "P05-node", "dividend": "P10-coin-stack", "team": "G-nav-team", "leader": "P10-growth", "introduced-leader": "P08-crown", "register": "G-person-avatar"};let entries=[],item=null,offset=0;
const q8=sel=>document.querySelector(sel);
function setHistory(data){
 entries=walletConnected&&Array.isArray(data)?data.filter(r=>r&&Object.hasOwn(labels8,r.type)&&r.id!=null):[];
 offset=0;draw8();
}
function setRecord(r){item=walletConnected?r:null;draw8()}
function draw8(){
 if(!document.querySelector)return;
 const list=q8('[data-list="records"]');
 const display=(r,k)=>k==='type'?t(labels8[r.type]||'history_details'):k==='status'&&Object.hasOwn(dictionaries[language],r.statusKey)?t(r.statusKey):r[k]??t('ui_empty_value');
 if(list){
 const type=q8('[name=history-type]').value,days=Number(q8('[name=history-period]').value),term=q8('[name=history-search]').value.trim().toLowerCase();
 document.querySelectorAll('.chips8 button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===type)));
 const now=Date.now(),rows=entries.filter(r=>(type==='all'||type===r.type||r.groups?.includes(type))&&(!days||(now>=r.timestamp&&now-r.timestamp<=days*86400000))&&String(r.hash||'').toLowerCase().includes(term));
 if(offset>=rows.length)offset=0;
 list.replaceChildren();
 for(const r of rows.slice(offset,offset+10)){
 const el=q8('#history-row').content.firstElementChild.cloneNode(true);
 el.dataset.record=String(r.id);el.dataset.filter=type;
 el.querySelector('img').src='assets/'+(icons8[r.type]||'P03-history')+'.png';
 el.querySelectorAll('[data-bind]').forEach(n=>n.textContent=n.dataset.rowValue=display(r,n.dataset.bind));
 list.append(el)
 }
 q8('#none8').hidden=!!rows.length;q8('#pager8').hidden=rows.length<=10;
 q8('[data-action=prev-history]').disabled=!offset;q8('[data-action=next-history]').disabled=offset+10>=rows.length;
 }
 if(document.body.dataset.page==='H02'){
 const r=item||{type:params.has('record')?'unknown':params.get('filter')||'introduced-leader'};
 const intro=r.type==='introduced-leader';
 document.querySelectorAll('[data-intro]').forEach(n=>n.hidden=!intro);
 q8('.field8 [data-i18n]').textContent=t(intro?'reward_status':'status_label');
 document.querySelectorAll('[data-bind^="record-"]').forEach(n=>n.textContent=display(r,n.dataset.bind.slice(7)));
 for(const act of ['copy-hash','scan-hash'])q8('[data-action='+act+']').disabled=!/^0x[0-9a-f]{64}$/i.test(r.hash||'')||isLocked();
 }
}
function setup8(){
 if(!document.querySelector)return;
 const sel=q8('[name=history-type]');
 if(sel){
 if(Object.hasOwn(labels8,params.get('filter')))sel.value=params.get('filter');
 q8('.filters8').addEventListener('input',()=>{offset=0;draw8()});
 }
 const from=params.get('from');
 if(['H01','H02','P16','P17'].includes(document.body.dataset.page)&&['P03','P07','P08','P08A','P08B','P18','P21','H01','P16'].includes(from))q8('.rules-title button').dataset.target=from;
 draw8()
}

  function navigate(target,btn) {
    // Navigation is UI-only. Unbuilt pages are emitted as requests for the host router.
    if (!builtPages.has(target)) return false;
    const next=new URL(target+'.html',location.href);
    next.searchParams.set('lang',language);
    if(btn){
 const page=document.body.dataset.page;
 if(btn.dataset.action==='back'&&params.get('from')===target&&history.length>1&&document.referrer.split('?')[0]===next.href.split('?')[0]){history.back();return true}
 if(btn.dataset.action!=='back')next.searchParams.set('from',page);
 if(btn.dataset.filter)next.searchParams.set('filter',btn.dataset.filter);
 if(btn.dataset.record)next.searchParams.set('record',btn.dataset.record);
 }
 if(demo) next.searchParams.set('demo','1');
    if(document.body.dataset.page!==target)location.assign(next.href);
    return true;
  }
  // The public interface is presentation only. Business listeners should bind standard click delegation / host routing.
  window.BullishUI = Object.freeze({setHistory,setRecord,highlightRules,setContracts,setLanguage,setTranslations,setBindings,setWalletConnected,setState,setRange,renderPriceChart,navigate,setActionEnabled,setLeaderState,setRegistrationMode,setRegistrationError,setUnit,hydrate,getLanguage:()=>language});
  function init() {
    document.body.classList.toggle('is-demo',demo);
    let saved='zh';try{saved=localStorage.getItem('bullish.language')||'zh'}catch{}
    setLanguage(Object.hasOwn(locales,params.get('lang'))?params.get('lang'):Object.hasOwn(locales,saved)?saved:'zh');
    const page=document.body.dataset.page;
    setWalletConnected(demo && !['P01','P02'].includes(page));setState('idle');
    setLeaderState(page==='P08B'?'active':'eligible');setRegistrationMode('confirm');
    setUnit('lp-add-unit','USDT');setUnit('lp-remove-unit','U');
    document.querySelectorAll('.nav-item').forEach(btn=>{
      const navTarget=({P01:'P01',P02:'P01',P03:'P01',P04:'P04',P05:'P04',P06:'P06',P07:'P07',P08:'P08',P08A:'P08',P08B:'P08',P09:'P09',P10:'P09',P11:'P09',P12:'P09',P13:'P09',P14:'P09',P15:'P09',P16:'P09',P17:'P09'})[page];
      const active=btn.dataset.target===navTarget;
      btn.classList.toggle('is-active',active);if(active)btn.setAttribute('aria-current','page');
    });
    setup8();
    if (demo) {
      const svg=document.getElementById('chart-price'); if (svg?.dataset.demo) renderPriceChart(svg.dataset.demo.split(',').map(Number));
    }
    document.addEventListener('input',e=>{
      const input=e.target, key=input.dataset?.input;
      if(!key)return;
      // Invalidate stale displayed quotes on edit; only host may authorize fresh operations.
      if(key==='lp-remove-amount'){setBindings({'lp-estimated-bnb':null});setActionEnabled('remove-lp',false);}
      if(key==='lp-add-amount')setActionEnabled('add-lp',false);
      if(key==='buy-amount'){setBindings(Object.fromEntries(['buy-amount-view','buy-allocation-daily','buy-allocation-locked','buy-allocation-direct','buy-allocation-active','buy-allocation-leader','buy-allocation-promotion'].map(k=>[k,null])));setActionEnabled('buy',false);}
      if(key==='node-quantity'){setBindings({'node-order-cost':null});setActionEnabled('buy-node',false);}
      if(key==='referrer-address'){setRegistrationError();setActionEnabled('register-confirm',false);setActionEnabled('register-skip',false);}
    });
    document.addEventListener('click',e=>{
      const btn=e.target.closest('button[data-action]'); if (!btn || btn.disabled || btn.getAttribute('aria-disabled')==='true') return;
      if(!e.defaultPrevented&&!isLocked()&&['open-bscscan','paste-referrer','node-increase','node-decrease','copy-link','copy-address'].includes(btn.dataset.action)){
        if(btn.dispatchEvent(new CustomEvent('bullish:tool-request',{bubbles:true,cancelable:true,detail:{action:btn.dataset.action}})))toolsClick(btn);
        return;
      }
      const dialog=document.getElementById('language-dialog');
      if (btn.dataset.action==='switch-lang') {
        if (btn.dataset.lang) {setLanguage(btn.dataset.lang);try{localStorage.setItem('bullish.language',language);const u=new URL(location.href);u.searchParams.set('lang',language);history.replaceState(null,'',u)}catch{}dialog?.close();}
        else if (dialog && !dialog.open) dialog.showModal();
      } else if (btn.dataset.action==='close-lang') dialog?.close();
      else if (btn.dataset.action==='price-range') {
        if(setRange(btn.dataset.range)) {
          // Clear stale history until the host supplies the selected period's actual series.
          renderPriceChart([]);
          btn.dispatchEvent(new CustomEvent('bullish:range-request',{bubbles:true,detail:{range:btn.dataset.range}}));
        }
      }
      else if(btn.dataset.selectGroup) {
        if(setUnit(btn.dataset.selectGroup,btn.dataset.unit)){
          if(btn.dataset.selectGroup==='lp-remove-unit'){setBindings({'lp-estimated-bnb':null});setActionEnabled('remove-lp',false);}
          else {setBindings({'lp-add-balance':null});setActionEnabled('add-lp',false);}
          btn.dispatchEvent(new CustomEvent('bullish:unit-change',{bubbles:true,detail:{group:btn.dataset.selectGroup,unit:btn.dataset.unit}}));
        }
      }
      else if(btn.dataset.action==='filter-history'){q8('[name=history-type]').value=btn.dataset.filter;offset=0;draw8()}
      else if(btn.dataset.action==='prev-history'||btn.dataset.action==='next-history'){offset+=btn.dataset.action==='prev-history'?-10:10;draw8()}
      else if(btn.dataset.action==='copy-hash'){navigator.clipboard?.writeText(item.hash).catch(()=>window.prompt(t('copy_label'),item.hash))??window.prompt(t('copy_label'),item.hash)}
      else if(btn.dataset.action==='scan-hash'){window.open('https://bscscan.com/tx/'+item.hash,'_blank','noopener,noreferrer')}
      else if ((btn.dataset.action==='history-page'||btn.dataset.action==='open-page'||btn.dataset.action==='back')&&!e.defaultPrevented) {
        const target=btn.dataset.target==='P01' && walletConnected?'P03':btn.dataset.target;
        // The host can intercept this standard, cancellable UI route event before local navigation.
        if (target && btn.dispatchEvent(new CustomEvent('bullish:route-request',{bubbles:true,cancelable:true,detail:{target,action:btn.dataset.action}}))) navigate(target,btn);
      }
      // Every other action deliberately remains an integration hook; no fake wallet/tx or missing-page navigation.
    });
  }
  if (document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true}); else init();
})();
