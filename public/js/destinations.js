// destinations.js — bilingual destination data
// All travel times, flight/hotel ranges are estimates for Oct 9-12, 2026
// (Fri–Mon, Faculty Professional Day Fri Oct 9), booked ~5 months ahead.
// Numbers are family-of-4 (2 adults + 2 kids) ranges in USD, updated 2026.

window.ORIGIN = {
  name: { en: "West Chester, PA", zh: "宾州 West Chester" },
  airport: { code: "PHL", name: "Philadelphia International" },
  coords: [39.9606, -75.6058],
};

window.DESTINATIONS = [
  // ───────────────────────── 1. LAS VEGAS + GRAND CANYON ─────────────────────────
  {
    id: "vegas-grandcanyon",
    emoji: "🎰",
    accent: "#ff6b6b",
    gradient: "linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)",
    name: {
      en: "Las Vegas + Grand Canyon",
      zh: "拉斯维加斯 + 大峡谷",
    },
    tagline: {
      en: "Neon strip by night, billion-year canyon by day",
      zh: "白天看亿年峡谷,晚上逛霓虹大道",
    },
    coords: [36.1147, -115.1728], // Las Vegas Strip
    secondaryCoords: [36.0544, -112.1401], // Grand Canyon Village
    secondaryLabel: { en: "Grand Canyon", zh: "大峡谷" },
    travel: {
      mode: "fly",
      airportCode: "LAS",
      airportName: { en: "Harry Reid Intl", zh: "哈里·里德国际机场" },
      flightHours: 5.0,
      flightDirect: true,
      flightCarriers: "Spirit, Frontier (nonstop); American, United (1-stop)",
      flightLow: 250,
      flightHigh: 450,
      onArrivalDriveHours: 4.5,
      onArrivalDriveMiles: 270,
      driveAlternative: null, // 36h drive — not realistic
      notes: {
        en: "PHL → LAS nonstop ~5h. Plan 2 nights Strip + 1–2 at canyon. Skywalk (West Rim) is closer (~2.5h) but the South Rim views are the iconic ones.",
        zh: "PHL → LAS 直飞 ~5 小时。建议 2 晚维加斯 + 1–2 晚峡谷。Skywalk 西缘只要 2.5 小时,但南缘的景才是最经典的。",
      },
    },
    hotel: {
      perNightLow: 160,
      perNightHigh: 350,
      examples: [
        { en: "MGM Grand / Park MGM (Strip)", zh: "MGM / Park MGM (Strip)", price: "$180–280" },
        { en: "Yavapai or Maswik Lodge (in-park)", zh: "Yavapai / Maswik 山屋(园内)", price: "$220–310" },
        { en: "Tusayan (gateway town)", zh: "Tusayan(峡谷门户镇)", price: "$200–300" },
      ],
      notes: {
        en: "In-park canyon lodges fill up fast — book ASAP via recreation.gov.",
        zh: "园内山屋抢手,**马上**去 recreation.gov 订。",
      },
    },
    budgetFamily4: { low: 3200, high: 5800 },
    weather: {
      vegasHighF: 81, vegasLowF: 60,
      canyonHighF: 64, canyonLowF: 36,
      rainInches: 0.2,
      pack: {
        en: "Layers — hot afternoons in Vegas, dawns near freezing at canyon rim. Sun hat + sunscreen everywhere.",
        zh: "分层穿衣:维加斯下午热,大峡谷清晨接近冰点。全程防晒帽 + 防晒霜。",
      },
    },
    activities: {
      adults: [
        { icon: "🚁", en: "Helicopter tour over Grand Canyon (sunset flights)", zh: "大峡谷直升机观光(日落航班最美)" },
        { icon: "🎭", en: "Cirque du Soleil — 'O' or 'Mystère'", zh: "太阳马戏团 'O' 水秀 / 'Mystère'" },
        { icon: "🍽️", en: "Strip dining: Hell's Kitchen, Bouchon, BAVETTE'S", zh: "Strip 名厨餐厅:Hell's Kitchen / Bouchon / BAVETTE'S" },
        { icon: "🌅", en: "Sunrise at Mather Point, South Rim", zh: "南缘 Mather Point 看日出" },
        { icon: "🏛️", en: "Hoover Dam guided tour", zh: "胡佛大坝深度导览" },
      ],
      girl8: [
        { icon: "⛲", en: "Bellagio Fountains every 30 min after dark", zh: "Bellagio 喷泉夜间每半小时一次" },
        { icon: "🍫", en: "M&M's World + Hershey's Chocolate World", zh: "M&M's 巧克力世界 + Hershey 旗舰店" },
        { icon: "🎢", en: "Adventuredome (indoor coaster park) at Circus Circus", zh: "Circus Circus 室内过山车乐园" },
        { icon: "🎡", en: "High Roller observation wheel at sunset", zh: "High Roller 日落观景摩天轮" },
        { icon: "🦅", en: "Junior Ranger badge program at the canyon", zh: "大峡谷小小护林员徽章活动" },
      ],
      toddlers: [
        { icon: "🦈", en: "Shark Reef Aquarium at Mandalay Bay", zh: "Mandalay Bay 鲨鱼礁水族馆" },
        { icon: "🌳", en: "Springs Preserve — toddler trails + splash pad", zh: "Springs Preserve 自然保护区,有戏水区和小步道" },
        { icon: "🎨", en: "DISCOVERY Children's Museum (3 floors of play)", zh: "DISCOVERY 儿童博物馆,3 层游乐空间" },
        { icon: "🚂", en: "Grand Canyon Railway from Williams (kid-friendly steam)", zh: "Williams 出发的大峡谷蒸汽小火车" },
        { icon: "🐎", en: "Bright Angel mule sightings (no riding under 9)", zh: "Bright Angel 步道看骡队(<9 岁不能骑)" },
      ],
    },
    callouts: [
      { type: "warn", en: "Strip is loud + adult-themed at night — plan kid sleep schedule.", zh: "Strip 夜晚吵闹 + 成人氛围,小娃作息要安排好。" },
      { type: "tip",  en: "Buy America the Beautiful pass ($80) — covers all NPs for a year.", zh: "买一张 America the Beautiful 通行证($80)整年所有国家公园通用。" },
    ],
  },

  // ───────────────────────── 2. ARIZONA — SCOTTSDALE + SAGUARO ─────────────────────────
  {
    id: "arizona-scottsdale-saguaro",
    emoji: "🌵",
    accent: "#ff9a56",
    gradient: "linear-gradient(135deg, #ff9a56 0%, #ffd166 100%)",
    name: {
      en: "Arizona — Scottsdale + Saguaro NP",
      zh: "亚利桑那 — Scottsdale + 仙人掌国家公园",
    },
    tagline: {
      en: "Resort pools, painted desert, giant cacti",
      zh: "度假村泳池 + 彩绘沙漠 + 高大仙人掌",
    },
    coords: [33.4942, -111.9261], // Scottsdale
    secondaryCoords: [32.2967, -111.1665], // Saguaro NP West
    secondaryLabel: { en: "Saguaro NP", zh: "仙人掌国家公园" },
    travel: {
      mode: "fly",
      airportCode: "PHX",
      airportName: { en: "Phoenix Sky Harbor", zh: "凤凰城天港机场" },
      flightHours: 5.0,
      flightDirect: true,
      flightCarriers: "American (nonstop daily); United, Southwest (1-stop)",
      flightLow: 280,
      flightHigh: 480,
      onArrivalDriveHours: 2.0,
      onArrivalDriveMiles: 115,
      driveAlternative: null,
      notes: {
        en: "PHL → PHX nonstop on American, ~5h. Stay 2 nights Scottsdale + 1 in Tucson area to see Saguaro NP without rushing.",
        zh: "美航 PHL → PHX 直飞 ~5 小时。建议 2 晚 Scottsdale + 1 晚图森,这样看仙人掌公园不赶。",
      },
    },
    hotel: {
      perNightLow: 180,
      perNightHigh: 450,
      examples: [
        { en: "Hyatt Regency Scottsdale (resort + lazy river)", zh: "Hyatt Regency Scottsdale(度假村 + 漂流河)", price: "$280–420" },
        { en: "Hilton Garden Inn Old Town", zh: "Hilton Garden Inn 老城区", price: "$170–240" },
        { en: "Loews Ventana Canyon (Tucson)", zh: "Loews Ventana Canyon(图森)", price: "$220–340" },
      ],
      notes: {
        en: "October is shoulder season — resort rates drop ~30% from peak winter.",
        zh: "10 月是淡旺季交界,度假村比冬季旺季便宜约 30%。",
      },
    },
    budgetFamily4: { low: 3000, high: 5400 },
    weather: {
      vegasHighF: 90, vegasLowF: 67,    // Scottsdale numbers
      canyonHighF: 88, canyonLowF: 60,  // Saguaro numbers
      rainInches: 0.6,
      pack: {
        en: "Light clothes — still summery in daytime. Pool gear essential. Closed-toe shoes for cactus hikes.",
        zh: "白天还很夏天,带泳装。徒步看仙人掌穿包脚鞋(仙人掌刺扎人)。",
      },
    },
    activities: {
      adults: [
        { icon: "🧖", en: "Spa day at a Scottsdale resort (mineral pool, mud wrap)", zh: "Scottsdale 度假村 SPA 全套(矿物池、泥疗)" },
        { icon: "⛳", en: "Golf at Troon North or TPC Scottsdale", zh: "Troon North / TPC Scottsdale 高尔夫" },
        { icon: "🥾", en: "Sunrise hike on Camelback Mountain (Echo Canyon)", zh: "Camelback 骆驼山日出徒步(Echo Canyon 路线)" },
        { icon: "🎨", en: "Old Town Scottsdale art walk + galleries", zh: "Scottsdale 老城艺术街 + 画廊" },
        { icon: "🌮", en: "FnB, The Mission, or Lon's at the Hermosa", zh: "FnB / The Mission / Lon's 等本地名店" },
      ],
      girl8: [
        { icon: "🦋", en: "Butterfly Wonderland (largest US butterfly conservatory)", zh: "Butterfly Wonderland 全美最大蝴蝶馆" },
        { icon: "🐠", en: "OdySea Aquarium with revolving theater", zh: "OdySea 水族馆,360° 旋转剧场" },
        { icon: "🐎", en: "Pony rides at MacDonald's Ranch", zh: "MacDonald's Ranch 骑小马" },
        { icon: "🎵", en: "Musical Instrument Museum (interactive global hall)", zh: "乐器博物馆,全球展厅可互动" },
        { icon: "🌵", en: "Junior Ranger at Saguaro NP — pick up book at visitor center", zh: "仙人掌公园游客中心拿小小护林员手册" },
      ],
      toddlers: [
        { icon: "🏊", en: "Resort splash pad / kiddie pool (most have one)", zh: "度假村儿童戏水池(几乎每家都有)" },
        { icon: "🦁", en: "Wildlife World Zoo + Aquarium (drive-through-style)", zh: "Wildlife World 动物园 + 水族馆,可驾车游览" },
        { icon: "🚂", en: "McCormick-Stillman Railroad Park (1/4-scale train rides)", zh: "McCormick-Stillman 铁路公园,1/4 比例小火车" },
        { icon: "🖍️", en: "Children's Museum of Phoenix (3 floors hands-on)", zh: "凤凰城儿童博物馆,3 层动手玩" },
        { icon: "🌅", en: "Easy 0.5-mi paved Desert Discovery Trail in Saguaro NP", zh: "仙人掌公园 0.5 英里平铺的 Desert Discovery 步道" },
      ],
    },
    callouts: [
      { type: "tip",  en: "Saguaro NP has TWO districts (East + West) — pick West for sunset; both are kid-easy.", zh: "仙人掌公园分东西两区,日落选西区更美;两区步道都好走。" },
      { type: "warn", en: "Watch for desert wildlife — rattlesnakes nap on warm afternoons.", zh: "下午暖时段沙漠里偶尔会有响尾蛇晒太阳,留意。" },
    ],
  },

  // ───────────────────────── 3. SHENANDOAH NP ─────────────────────────
  {
    id: "shenandoah",
    emoji: "🍁",
    accent: "#e85d04",
    gradient: "linear-gradient(135deg, #e85d04 0%, #ffba08 100%)",
    name: {
      en: "Shenandoah National Park",
      zh: "仙那度国家公园",
    },
    tagline: {
      en: "Peak fall foliage, 105-mile Skyline Drive",
      zh: "秋叶最盛 + 105 英里天际线大道",
    },
    coords: [38.5298, -78.3503], // Big Meadows
    travel: {
      mode: "drive",
      airportCode: null,
      flightHours: null,
      flightDirect: false,
      flightLow: 0,
      flightHigh: 0,
      driveHours: 3.5,
      driveMiles: 200,
      onArrivalDriveHours: 0,
      driveAlternative: null,
      notes: {
        en: "3.5h drive from West Chester — leave Friday morning, back Monday afternoon. The drive itself becomes part of the foliage.",
        zh: "从 West Chester 开 3.5 小时,周五早上出发周一下午回。沿途秋色已经开始铺。",
      },
    },
    hotel: {
      perNightLow: 130,
      perNightHigh: 280,
      examples: [
        { en: "Skyland Lodge (in-park, top of Skyline Dr)", zh: "Skyland Lodge(园内,天际线大道顶端)", price: "$190–270" },
        { en: "Big Meadows Lodge (in-park, central)", zh: "Big Meadows Lodge(园内中部)", price: "$180–250" },
        { en: "Cabins at Lewis Mountain or rental in Luray", zh: "Lewis Mountain 小木屋 / Luray 镇民宿", price: "$140–230" },
      ],
      notes: {
        en: "🚨 Oct 9-12 is PEAK leaf weekend — in-park lodges book 6-12 months out. Backup: Luray, Sperryville, Front Royal.",
        zh: "🚨 10/9-12 是**秋叶最盛**的周末,园内住宿要 6-12 个月前订。备选:Luray、Sperryville、Front Royal 镇。",
      },
    },
    budgetFamily4: { low: 1200, high: 2400 },
    weather: {
      vegasHighF: 60, vegasLowF: 41,
      rainInches: 1.0,
      pack: {
        en: "Fleece + rain shell. Ridge can be 10–15°F colder than valley. Headlamps for 7pm sunset.",
        zh: "抓绒 + 防风外套。山脊比山谷冷 10–15°F;晚 7 点天黑,带头灯。",
      },
    },
    activities: {
      adults: [
        { icon: "🚗", en: "Drive all 105 miles of Skyline Drive (75 overlooks)", zh: "天际线大道 105 英里全段 + 75 个观景台" },
        { icon: "🥾", en: "Old Rag Mountain rock scramble (8 mi, advanced)", zh: "Old Rag 攀岩徒步(8 英里,有难度)" },
        { icon: "🍷", en: "Shenandoah Valley wineries (Barren Ridge, Veritas)", zh: "Shenandoah 谷地酒庄(Barren Ridge / Veritas)" },
        { icon: "📸", en: "Sunrise at Stony Man or Hawksbill summit", zh: "Stony Man / Hawksbill 山顶看日出" },
        { icon: "🏨", en: "Cocktails on the Skyland verandah at golden hour", zh: "Skyland 酒店阳台喝杯黄昏饮" },
      ],
      girl8: [
        { icon: "🦌", en: "Junior Ranger booklet (badge after 5 activities)", zh: "小小护林员手册,完成 5 项得徽章" },
        { icon: "💧", en: "Dark Hollow Falls hike (1.4 mi RT, 70-ft waterfall)", zh: "Dark Hollow 瀑布(1.4 英里往返,70 英尺瀑布)" },
        { icon: "🕳️", en: "Luray Caverns — 10-story cathedral of stalactites", zh: "Luray 溶洞,十层楼高的钟乳石大教堂" },
        { icon: "🐻", en: "Black bear spotting from car (very common in Oct)", zh: "车里看黑熊(10 月很常见)" },
        { icon: "🍎", en: "Apple picking at Carter Mountain Orchard", zh: "Carter Mountain 果园摘苹果" },
      ],
      toddlers: [
        { icon: "🌲", en: "Limberlost Trail — 1.3 mi paved, 100% stroller-friendly", zh: "Limberlost 步道,1.3 英里铺装,推车 100% 友好" },
        { icon: "🦆", en: "Big Meadows itself — open field, easy to roam", zh: "Big Meadows 大草甸,可放飞自由跑" },
        { icon: "🐎", en: "Pony rides at Skyland stables", zh: "Skyland 马场骑小马" },
        { icon: "🍂", en: "Crunch leaves on the Story of the Forest trail", zh: "Story of the Forest 短步道踩落叶" },
        { icon: "🌽", en: "Liberty Mills corn maze + petting farm (15 min away)", zh: "Liberty Mills 玉米迷宫 + 小动物农场(开车 15 分)" },
      ],
    },
    callouts: [
      { type: "tip",  en: "Cheapest of all 6 options — drivable, no flights, in-park lodges modest.", zh: "6 个里**最便宜**:能开车到,不用机票,园内山屋也不贵。" },
      { type: "warn", en: "If lodges are full, Front Royal (north entrance) is 30 min from Skyline Dr.", zh: "园内订满了就退到 Front Royal 镇,离北门 30 分钟。" },
    ],
  },

  // ───────────────────────── 4. WASHINGTON DC ─────────────────────────
  {
    id: "dc",
    emoji: "🏛️",
    accent: "#4361ee",
    gradient: "linear-gradient(135deg, #4361ee 0%, #f9c74f 100%)",
    name: {
      en: "Washington, D.C.",
      zh: "华盛顿特区",
    },
    tagline: {
      en: "Smithsonian gold — every museum is free",
      zh: "Smithsonian 金矿 — 全部博物馆免费",
    },
    coords: [38.8895, -77.0353], // National Mall
    travel: {
      mode: "drive",
      airportCode: null,
      flightHours: null,
      flightLow: 0,
      flightHigh: 0,
      driveHours: 2.5,
      driveMiles: 135,
      onArrivalDriveHours: 0,
      driveAlternative: {
        mode: "train",
        en: "Amtrak Philly→Union Station 1h 50min, ~$80–150 RT/adult, kids 50% off",
        zh: "Amtrak 费城→联合车站 1 小时 50 分,成人往返 $80–150,儿童 5 折",
      },
      notes: {
        en: "2.5h easy drive OR train from Philly. Park-once strategy: stay near a Metro line and use rail downtown.",
        zh: "2.5 小时车程,或费城坐 Amtrak。住地铁沿线,进市区用地铁更省心。",
      },
    },
    hotel: {
      perNightLow: 150,
      perNightHigh: 400,
      examples: [
        { en: "Hyatt Regency Crystal City (Metro, kid-friendly pool)", zh: "Hyatt Regency Crystal City(地铁旁,儿童友好泳池)", price: "$180–260" },
        { en: "Embassy Suites by Hilton (full breakfast)", zh: "Hilton Embassy Suites(含早)", price: "$220–320" },
        { en: "JW Marriott Pennsylvania Ave (downtown)", zh: "JW Marriott 宾夕法尼亚大道(市中心)", price: "$280–400" },
      ],
      notes: {
        en: "Federal-shutdown years can drop weekend prices in DC. Suburbs (Arlington / Bethesda) save 20-30%.",
        zh: "美国政府停摆年代周末房价会跳水。住郊区(阿灵顿/Bethesda)省 20-30%。",
      },
    },
    budgetFamily4: { low: 1500, high: 3000 },
    weather: {
      vegasHighF: 70, vegasLowF: 51,
      rainInches: 1.0,
      pack: {
        en: "Layers + light rain jacket. Comfortable walking shoes — Mall miles add up fast.",
        zh: "分层穿 + 轻便雨衣。一定要舒服的鞋,National Mall 一天能走 5 英里。",
      },
    },
    activities: {
      adults: [
        { icon: "🛩️", en: "Air & Space Museum's Udvar-Hazy Center (Space Shuttle Discovery)", zh: "Udvar-Hazy 航空馆,看发现号航天飞机" },
        { icon: "🍽️", en: "Le Diplomate, Rasika, Maydan dinner reservations", zh: "Le Diplomate / Rasika / Maydan 必订晚餐" },
        { icon: "🌃", en: "Monuments by night walking tour (best lighting, fewer crowds)", zh: "夜游纪念碑(灯光最美 + 人少)" },
        { icon: "🎭", en: "Kennedy Center performance (millennium stage = free 6pm shows)", zh: "肯尼迪中心演出(每晚 6 点千禧舞台免费)" },
        { icon: "🖼️", en: "National Gallery of Art — East Building modern wing", zh: "国家美术馆东馆现代艺术区" },
      ],
      girl8: [
        { icon: "🦖", en: "Natural History Museum — T-Rex, Hope Diamond, Insect Zoo", zh: "自然历史博物馆,霸王龙 + 希望钻石 + 昆虫动物园" },
        { icon: "🚀", en: "National Air & Space Museum on the Mall (Apollo 11)", zh: "Mall 上的航空航天博物馆,阿波罗 11 号" },
        { icon: "🦒", en: "National Zoo (free) — pandas, elephant trail", zh: "国家动物园(免费),熊猫 + 大象步道" },
        { icon: "🎠", en: "Carousel on the Mall in front of Smithsonian Castle", zh: "Smithsonian 城堡前 Mall 上的旋转木马" },
        { icon: "✏️", en: "International Spy Museum (paid, 8+ ideal)", zh: "国际间谍博物馆(收费,8 岁很合适)" },
      ],
      toddlers: [
        { icon: "🎪", en: "Smithsonian Discovery Theater (interactive shows)", zh: "Smithsonian Discovery 剧场,互动表演" },
        { icon: "🚂", en: "B&O Railroad Museum or steam-train rides at Fairfax Station", zh: "B&O 铁路博物馆 / Fairfax Station 蒸汽火车" },
        { icon: "🌳", en: "U.S. Botanic Garden Children's Garden", zh: "美国植物园儿童花园" },
        { icon: "🐧", en: "Zoo's Kids' Farm + small mammal house", zh: "动物园儿童农场 + 小型哺乳动物馆" },
        { icon: "💦", en: "Yards Park splash plaza near Navy Yard", zh: "海军船厂旁 Yards Park 戏水广场" },
      ],
    },
    callouts: [
      { type: "tip",  en: "Smithsonian = 17 free museums + zoo. Cheapest 'big city' option.", zh: "Smithsonian 一共 17 个免费博物馆 + 动物园,**最划算的大城市选择**。" },
      { type: "warn", en: "Reserve Air & Space and Washington Monument tickets in advance — same-day = pain.", zh: "航空馆和华盛顿纪念碑的票要提前订,当天去可能没。" },
    ],
  },

  // ───────────────────────── 5. CRUISE ─────────────────────────
  {
    id: "cruise",
    emoji: "🚢",
    accent: "#4cc9f0",
    gradient: "linear-gradient(135deg, #4cc9f0 0%, #4895ef 100%)",
    name: {
      en: "Cruise from Cape Liberty (Bahamas)",
      zh: "邮轮 — 从 Cape Liberty 出发(巴哈马)",
    },
    tagline: {
      en: "Drive 90 min, unpack once, all-inclusive vibes",
      zh: "开 90 分钟到港 + 拆一次行李 + 全包氛围",
    },
    coords: [40.6669, -74.0830], // Cape Liberty Bayonne NJ
    secondaryCoords: [25.0443, -77.3504], // Nassau, Bahamas
    secondaryLabel: { en: "Nassau, Bahamas", zh: "巴哈马拿骚" },
    travel: {
      mode: "drive",
      airportCode: null,
      flightHours: null,
      flightLow: 0,
      flightHigh: 0,
      driveHours: 1.7,
      driveMiles: 100,
      onArrivalDriveHours: 0,
      driveAlternative: {
        mode: "fly",
        en: "Or fly PHL → Orlando/Miami for 3-night Bahamas from Port Canaveral, +$200/pax",
        zh: "或者 PHL → 奥兰多/迈阿密,从 Port Canaveral 上 3 晚巴哈马船,机票 +$200/人",
      },
      notes: {
        en: "Royal Caribbean Anthem of the Seas / Liberty of the Seas leave Cape Liberty NJ year-round. Drive 1h 40min from West Chester.",
        zh: "皇家加勒比 Anthem / Liberty 全年从 Cape Liberty 开出。从 West Chester 开 1 小时 40 分钟。",
      },
    },
    hotel: {
      perNightLow: 0,
      perNightHigh: 0,
      examples: [
        { en: "Inside cabin (no window) — most affordable", zh: "内舱(无窗)— 最便宜", price: "$400–600/pax" },
        { en: "Oceanview cabin (window)", zh: "海景舱(有窗)", price: "$550–800/pax" },
        { en: "Balcony cabin", zh: "阳台舱", price: "$700–1,100/pax" },
      ],
      notes: {
        en: "Cabin price = food + lodging + most kid activities. Drinks, gratuities ($16/pax/day), shore excursions extra.",
        zh: "船票 = 住 + 三餐 + 大部分儿童活动。酒水、小费($16/人/天)、岸上游另算。",
      },
    },
    budgetFamily4: { low: 2400, high: 4400 },
    weather: {
      vegasHighF: 86, vegasLowF: 75,    // Nassau
      rainInches: 1.5,
      pack: {
        en: "Swimsuits + light layers + reef-safe sunscreen. Formal-night outfit if you want.",
        zh: "泳装 + 轻外套 + 礁石友好型防晒霜。要的话带一套晚宴正装。",
      },
    },
    activities: {
      adults: [
        { icon: "🍷", en: "Specialty dining — Chops Grille, Jamie's Italian", zh: "特色餐厅 Chops Grille / Jamie's Italian" },
        { icon: "🧖", en: "Vitality Spa thermal suite", zh: "Vitality SPA 温热水套间" },
        { icon: "🎰", en: "Casino + adults-only Solarium pool", zh: "赌场 + 成人专属 Solarium 泳池" },
        { icon: "🏝️", en: "CocoCay private island day (Royal-only)", zh: "皇家私人岛 CocoCay 一日游" },
        { icon: "🎤", en: "Broadway-caliber main theater shows", zh: "百老汇级别主剧场演出" },
      ],
      girl8: [
        { icon: "🌊", en: "FlowRider surf simulator", zh: "FlowRider 冲浪模拟器" },
        { icon: "🎢", en: "Twister waterslides + Perfect Storm", zh: "Twister 水滑梯 + Perfect Storm" },
        { icon: "🎮", en: "Adventure Ocean Kids Club (3–11 split groups)", zh: "Adventure Ocean 儿童俱乐部(3-11 岁分组)" },
        { icon: "🎨", en: "Cookie decorating + scavenger hunts", zh: "饼干 DIY + 寻宝活动" },
        { icon: "🏊", en: "Splashaway Bay water park on CocoCay", zh: "CocoCay 岛上 Splashaway Bay 水乐园" },
      ],
      toddlers: [
        { icon: "💦", en: "Toddler splash zone (no swim diaper limits at H2O Zone)", zh: "学步儿戏水区(H2O Zone 不限游泳尿布)" },
        { icon: "🧸", en: "Royal Babies & Tots nursery (with pre-booking)", zh: "Royal Babies & Tots 婴幼儿托管(需提前订)" },
        { icon: "🎉", en: "Character meet-and-greets (DreamWorks on some ships)", zh: "卡通人物见面会(部分船有梦工厂)" },
        { icon: "🚪", en: "Kids-eat-free dinners + early seating", zh: "儿童餐免费 + 早场餐席" },
        { icon: "🛶", en: "Beach cabanas at CocoCay (rentable shade)", zh: "CocoCay 海滩小屋(可租遮阳)" },
      ],
    },
    callouts: [
      { type: "warn", en: "Cape Liberty 3-night sailings are rare in October — most are 4–5 nights. Budget extra day off.", zh: "Cape Liberty 10 月**很少** 3 晚航次,多为 4-5 晚,需要多请 1 天假。" },
      { type: "warn", en: "Late Oct = late hurricane season. Book travel insurance.", zh: "10 月底是飓风季尾声,**一定买旅游保险**。" },
      { type: "tip",  en: "Royal app handles dining + show booking — install before boarding.", zh: "上船前装好 Royal 官方 App,订餐厅和演出全靠它。" },
    ],
  },

  // ───────────────────────── 6. CLEARWATER FL ─────────────────────────
  {
    id: "clearwater",
    emoji: "🏖️",
    accent: "#06d6a0",
    gradient: "linear-gradient(135deg, #06d6a0 0%, #ffd166 100%)",
    name: {
      en: "Clearwater Beach, Florida",
      zh: "佛罗里达 Clearwater 海滩",
    },
    tagline: {
      en: "America's #1 sugar-sand beach + dolphin spotting",
      zh: "全美第一糖白沙滩 + 看海豚",
    },
    coords: [27.9778, -82.8281], // Clearwater Beach
    travel: {
      mode: "fly",
      airportCode: "TPA",
      airportName: { en: "Tampa International", zh: "坦帕国际机场" },
      flightHours: 3.0,
      flightDirect: true,
      flightCarriers: "American, Southwest, Spirit, Frontier, JetBlue (all nonstop)",
      flightLow: 200,
      flightHigh: 400,
      onArrivalDriveHours: 0.6,
      onArrivalDriveMiles: 25,
      driveAlternative: {
        mode: "drive",
        en: "Or drive 16h one-way — not realistic for 4 days",
        zh: "或者开 16 小时单程 — 4 天行程不现实",
      },
      notes: {
        en: "Tons of nonstop options, ~3h. TPA → Clearwater Beach 35–45 min by car.",
        zh: "PHL 有超多直飞选择,约 3 小时。TPA 机场到 Clearwater 海滩开车 35-45 分钟。",
      },
    },
    hotel: {
      perNightLow: 180,
      perNightHigh: 450,
      examples: [
        { en: "Hyatt Regency Clearwater Beach Resort", zh: "Hyatt Regency Clearwater 海滩度假村", price: "$280–420" },
        { en: "Sandpearl Resort (luxury, beachfront)", zh: "Sandpearl Resort(豪华海滨)", price: "$350–550" },
        { en: "Holiday Inn / Hampton off-beach", zh: "Holiday Inn / Hampton(离海滩稍远)", price: "$170–240" },
      ],
      notes: {
        en: "Oct = shoulder season (post-hurricane peak, pre-snowbird) → 30% off Jan rates.",
        zh: "10 月是淡旺季交界(飓风季后,候鸟季前)比 1 月便宜 30%。",
      },
    },
    budgetFamily4: { low: 2200, high: 4200 },
    weather: {
      vegasHighF: 84, vegasLowF: 69,
      rainInches: 1.0,
      pack: {
        en: "Swimsuits, reef-safe sunscreen, light cover-up. Maybe a light hoodie for evening sea breeze.",
        zh: "泳衣 + 礁石友好防晒霜 + 沙滩罩衫。晚上海风偏凉,带件薄帽衫。",
      },
    },
    activities: {
      adults: [
        { icon: "🌅", en: "Pier 60 Sunset Festival nightly (street performers, local crafts)", zh: "Pier 60 每晚日落节(街头艺人 + 手作市集)" },
        { icon: "⛵", en: "Sunset sailing on the Sea-Doo Catamaran", zh: "Sea-Doo 双体船日落航行" },
        { icon: "🍤", en: "Frenchy's Rockaway Grill, Bait House, Columbia (Ybor City)", zh: "Frenchy's / Bait House / Columbia(Ybor 老城)" },
        { icon: "🎨", en: "Salvador Dalí Museum in St. Petersburg", zh: "圣彼得堡 Dalí 美术馆" },
        { icon: "🏌️", en: "Top-rated golf at Innisbrook (PGA Valspar host)", zh: "Innisbrook 顶级球场(PGA Valspar 巡回赛主场)" },
      ],
      girl8: [
        { icon: "🐬", en: "Clearwater Marine Aquarium — home of Winter the dolphin", zh: "Clearwater 海洋水族馆,《海豚的故事》冬冬主角的家" },
        { icon: "🐠", en: "Florida Aquarium in Tampa (penguin encounters)", zh: "坦帕佛罗里达水族馆,可与企鹅近距离" },
        { icon: "🐢", en: "Sea-turtle release watching (seasonal, check schedule)", zh: "海龟放生(季节性,要看日程)" },
        { icon: "🚤", en: "Captain Memo's Pirate Cruise (interactive)", zh: "Captain Memo 海盗船互动游" },
        { icon: "🦩", en: "Sunken Gardens 100-year-old botanical wonder", zh: "Sunken Gardens 百年植物园" },
      ],
      toddlers: [
        { icon: "🪣", en: "Sugar-sand beach play — sand here is whitest in US", zh: "沙糖白沙滩玩沙,全美最白细沙" },
        { icon: "🐚", en: "Shell hunting at low tide", zh: "退潮时捡贝壳" },
        { icon: "💦", en: "Beach Walk Splash Park + free fountain plaza", zh: "海滨步道戏水公园 + 免费喷泉广场" },
        { icon: "🎠", en: "Glazer Children's Museum, Tampa", zh: "坦帕 Glazer 儿童博物馆" },
        { icon: "🌳", en: "Honeymoon Island NP — easy beach trails + ferry to Caladesi", zh: "Honeymoon Island 公园,平易近人的海滩步道,可坐渡轮到 Caladesi" },
      ],
    },
    callouts: [
      { type: "warn", en: "Late Oct can still see hurricane remnants — check NHC outlook 7 days before.", zh: "10 月底仍可能受飓风残尾影响,出发前 7 天看 NHC 预报。" },
      { type: "tip",  en: "Clearwater rated #1 US beach by TripAdvisor multiple years running.", zh: "Clearwater 海滩多年蝉联 TripAdvisor 全美第一。" },
    ],
  },
];
