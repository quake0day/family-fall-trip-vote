// i18n.js — UI string table. Default = English.
// Keys are referenced by data-i18n="..." attributes in HTML and t() in JS.

window.I18N = {
  en: {
    // ─── Branding / hero ───
    site_title:        "Family Fall Trip Vote",
    site_subtitle:     "Pick our destination — Oct 9–12, 2026",
    trip_dates:        "🗓️  Fri Oct 9 – Mon Oct 12, 2026 (Faculty Professional Day Fri)",
    origin_label:      "Departing from West Chester, PA",
    lang_toggle:       "中文",

    // ─── Auth panel (now lives at the top, page is fully visible) ───
    auth_heading:      "Vote with your personal link",
    auth_blurb:        "Open the link I texted you (the page will fill in your code) and add the password I sent. 3 families × 2 voters = 6 picks total.",
    code_label:        "Your personal code",
    code_placeholder:  "e.g. MAPLE-A-D8H4-2026",
    password_label:    "Password",
    password_ph:       "Sent separately in DM",
    code_submit:       "Unlock voting →",
    code_invalid:      "Code or password didn't match. Double-check the message I sent.",
    code_ok_prefix:    "Voting as",
    sign_out:          "Sign out",
    auth_anonymous:    "👀 Browse mode — vote button won't let you click until you sign in.",

    // ─── Already voted banner ───
    voted_banner_title:"You've already voted",
    voted_banner_body: "You picked",
    voted_change:      "Change my vote",
    voted_locked:      "🔒 Voting closed",

    // ─── Overview map / comparison ───
    overview_title:    "All 6 destinations at a glance",
    overview_blurb:    "Hover or tap a marker to focus that card below.",
    compare_title:     "Quick compare — Oct 9–12 averages",
    th_destination:    "Destination",
    th_travel:         "Travel from PA",
    th_high:           "Avg high",
    th_low:            "Avg low",
    th_rain:           "Oct rain",
    th_budget:         "Family-of-4 est.",

    // ─── Card sections ───
    travel_section:    "Getting there",
    weather_section:   "Weather (historical Oct normals)",
    weather_trip_band: "Your trip dates",
    activities_section:"What to do",
    cost_section:      "Estimated cost",
    callouts_section:  "Heads-up",
    persona_adults:    "Adults",
    persona_girl8:     "8-year-old",
    persona_toddlers:  "3 & 4½-year-olds",

    // Travel
    fly_label:         "Fly",
    drive_label:       "Drive",
    train_label:       "Train alt.",
    flight_time:       "Flight",
    drive_time:        "Drive",
    direct_flight:     "Nonstop",
    one_stop:          "1-stop",
    onward_drive:      "Onward drive",
    estimated_rt:      "Est. RT/person",
    pack_label:        "Pack",
    map_origin:        "West Chester, PA",

    // Cost
    flight_per_person: "Flight (per person, RT)",
    hotel_per_night:   "Hotel per night",
    family4_total:     "Family of 4, full trip",
    cost_disclaimer:   "Estimates based on Oct 2026 average rates booked ~5 months ahead. Actual prices vary.",

    // ─── Vote ───
    vote_button:       "Vote for this 💛",
    vote_voting:       "Submitting…",
    vote_change_button:"Switch my vote here",
    vote_modal_title:  "Confirm your vote",
    vote_modal_body:   "You're voting for",
    voter_name_label:  "Your name (shown on results)",
    voter_name_ph:     "e.g. Lisa",
    comment_label:     "One line for the group (optional)",
    comment_ph:        "e.g. Want kids to see the canyon!",
    confirm_vote:      "Confirm vote",
    cancel:            "Cancel",
    vote_thanks:       "🎉 Vote recorded — thanks!",
    vote_error:        "Couldn't submit — try again or text the host.",

    // ─── Dodge (button runs away when unauthenticated) ───
    dodge_taunt_1:     "🤔 Hey! Sign in with your personal link first.",
    dodge_taunt_2:     "🏃 No code, no vote — slippery little button…",
    dodge_taunt_3:     "🔒 Still no link? Check the message I DM'd you.",
    dodge_hint:        "💡 Your code looks like MAPLE-A-XXXX-2026 — paste it above.",

    // ─── Results ───
    results_locked:    "Results unlock once everyone has voted.",
    results_title:     "Live tally",
    results_total:     "votes in",
    results_winner:    "Leading destination",
    results_voted_by:  "Voted by",
    no_votes_yet:      "No votes yet.",

    // ─── Admin ───
    admin_title:       "Admin dashboard",
    admin_login:       "Sign in",
    admin_pw:          "Admin password",
    admin_signin:      "Sign in",
    admin_signout:     "Sign out",
    admin_summary:     "Tally",
    admin_votes:       "Individual votes",
    admin_voters:      "Voters",
    admin_settings:    "Settings",
    admin_unlock:      "Publish public results page",
    admin_relock:      "Hide public results",
    admin_voting_open: "Voting open",
    admin_voting_closed:"Voting closed",
    admin_close_voting:"Close voting now",
    admin_open_voting: "Re-open voting",
    admin_add_voter:   "Add voter",
    admin_family_ph:   "Family label",
    admin_voter_ph:    "Voter label (e.g. Lisa)",
    admin_pw_ph:       "Password (sent privately)",
    admin_code_ph:     "Code (auto if blank)",
    admin_generate:    "Generate",
    admin_export:      "Export CSV",
    admin_unauth:      "Wrong password.",
    admin_copy_link:   "Copy link",
    admin_link_copied: "Link copied",
    admin_delete:      "Delete",
    admin_delete_q:    "Delete this voter and their vote?",

    // Misc
    loading:           "Loading…",
    miles:             "mi",
    hours:             "h",
    minutes:           "min",
  },

  zh: {
    // ─── 品牌 / 首屏 ───
    site_title:        "家庭秋游目的地投票",
    site_subtitle:     "一起选个地方 — 2026 年 10 月 9–12 日",
    trip_dates:        "🗓️  10 月 9 日(周五)– 10 月 12 日(周一),周五是教师专业发展日",
    origin_label:      "从宾州 West Chester 出发",
    lang_toggle:       "English",

    // ─── 验证面板 ───
    auth_heading:      "用专属链接 + 密码投票",
    auth_blurb:        "打开我发给你的专属链接(页面会自动填好你的码),再输入我私信给你的密码。3 家 × 2 人 = 一共 6 票。",
    code_label:        "你的专属码",
    code_placeholder:  "例如:MAPLE-A-D8H4-2026",
    password_label:    "密码",
    password_ph:       "我私信发给你",
    code_submit:       "解锁投票 →",
    code_invalid:      "码或密码不对哦,翻翻我发的消息再核对。",
    code_ok_prefix:    "正在以…身份投票",
    sign_out:          "退出",
    auth_anonymous:    "👀 你目前是浏览模式 — 没解锁前,投票按钮点不到。",

    // ─── 已投票 ───
    voted_banner_title:"你已经投过了",
    voted_banner_body: "你选的是",
    voted_change:      "改投",
    voted_locked:      "🔒 投票已关闭",

    // ─── 全局地图 / 比较 ───
    overview_title:    "6 个目的地一图看完",
    overview_blurb:    "把鼠标移到标记上,可以跳转到下面的详情卡。",
    compare_title:     "横向对比 — 10/9-12 的平均",
    th_destination:    "目的地",
    th_travel:         "从宾州出发",
    th_high:           "平均高温",
    th_low:            "平均低温",
    th_rain:           "10 月降水",
    th_budget:         "4 口之家预算",

    // ─── 卡片小节 ───
    travel_section:    "怎么过去",
    weather_section:   "天气(基于历史 10 月平均)",
    weather_trip_band: "你的旅行日期",
    activities_section:"玩什么",
    cost_section:      "费用预估",
    callouts_section:  "注意事项",
    persona_adults:    "大人",
    persona_girl8:     "8 岁女孩",
    persona_toddlers:  "3 岁 + 4 岁半小宝",

    // 出行
    fly_label:         "飞",
    drive_label:       "开车",
    train_label:       "火车备选",
    flight_time:       "航程",
    drive_time:        "车程",
    direct_flight:     "直飞",
    one_stop:          "1 中转",
    onward_drive:      "落地后还需开",
    estimated_rt:      "往返机票/人(估)",
    pack_label:        "怎么穿",
    map_origin:        "宾州 West Chester",

    // 费用
    flight_per_person: "机票(单人往返)",
    hotel_per_night:   "酒店每晚",
    family4_total:     "4 口之家全程",
    cost_disclaimer:   "基于 2026 年 10 月、提前约 5 个月预订的平均价。实际价格会有浮动。",

    // ─── 投票 ───
    vote_button:       "投这个 💛",
    vote_voting:       "提交中…",
    vote_change_button:"改投这里",
    vote_modal_title:  "确认投票",
    vote_modal_body:   "你要投的是",
    voter_name_label:  "你的姓名(会显示在结果里)",
    voter_name_ph:     "比如 丽莎 / Lisa",
    comment_label:     "给大家留句话(可选)",
    comment_ph:        "比如:想让娃看看大峡谷!",
    confirm_vote:      "确认",
    cancel:            "取消",
    vote_thanks:       "🎉 投票已记录,谢谢!",
    vote_error:        "提交失败,再试一次或者私信主办家庭。",

    // ─── 跑路按钮 ───
    dodge_taunt_1:     "🤔 嘿!先用专属链接 + 密码登录嘛。",
    dodge_taunt_2:     "🏃 没码就别想点到,这小按钮可滑了…",
    dodge_taunt_3:     "🔒 链接还没拿到?翻翻我私信你的消息。",
    dodge_hint:        "💡 你的码长这样:MAPLE-A-XXXX-2026,粘到上面。",

    // ─── 结果 ───
    results_locked:    "等所有家庭都投完后,这里会公开结果。",
    results_title:     "实时统计",
    results_total:     "票已投出",
    results_winner:    "暂列第一",
    results_voted_by:  "投票人",
    no_votes_yet:      "还没有投票。",

    // ─── 后台 ───
    admin_title:       "后台",
    admin_login:       "登录",
    admin_pw:          "管理员密码",
    admin_signin:      "登录",
    admin_signout:     "退出",
    admin_summary:     "汇总",
    admin_votes:       "逐人投票",
    admin_voters:      "投票人",
    admin_settings:    "设置",
    admin_unlock:      "公开结果页面",
    admin_relock:      "收回结果页面",
    admin_voting_open: "投票进行中",
    admin_voting_closed:"投票已关闭",
    admin_close_voting:"立即关闭投票",
    admin_open_voting: "重新开放投票",
    admin_add_voter:   "新增投票人",
    admin_family_ph:   "家庭标签",
    admin_voter_ph:    "投票人(如:丽莎)",
    admin_pw_ph:       "密码(私下发给本人)",
    admin_code_ph:     "邀请码(留空自动)",
    admin_generate:    "生成",
    admin_export:      "导出 CSV",
    admin_unauth:      "密码错误。",
    admin_copy_link:   "复制链接",
    admin_link_copied: "已复制",
    admin_delete:      "删除",
    admin_delete_q:    "删除这位投票人和 ta 的票?",

    // 杂项
    loading:           "加载中…",
    miles:             "英里",
    hours:             "小时",
    minutes:           "分",
  },
};

window.I18 = {
  current: "en",
  init() {
    const saved = localStorage.getItem("lang");
    if (saved === "zh" || saved === "en") this.current = saved;
    document.documentElement.lang = this.current;
    this.apply();
  },
  toggle() {
    this.current = this.current === "en" ? "zh" : "en";
    localStorage.setItem("lang", this.current);
    document.documentElement.lang = this.current;
    this.apply();
    document.dispatchEvent(new CustomEvent("lang-changed", { detail: this.current }));
  },
  t(key) {
    const dict = window.I18N[this.current] || window.I18N.en;
    return dict[key] ?? window.I18N.en[key] ?? key;
  },
  pick(field) {
    if (field == null) return "";
    if (typeof field === "string") return field;
    return field[this.current] ?? field.en ?? "";
  },
  apply() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = this.t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      el.setAttribute("placeholder", this.t(el.getAttribute("data-i18n-ph")));
    });
  },
};
