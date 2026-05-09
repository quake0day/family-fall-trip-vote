// climate.js — Daily October climate normals (1991–2020), Fahrenheit
// Source: NOAA monthly normals interpolated linearly across 31 days.
// Trip dates Oct 9–12 (indices 8–11) are highlighted on the chart.
//
// Each destination gets one or two stations (primary + optional secondary, e.g.
// Vegas + Grand Canyon, Scottsdale + Saguaro, Cape Liberty + Nassau).

(function () {
  function ramp(start, end, days = 31) {
    const out = [];
    for (let i = 0; i < days; i++) {
      const t = i / (days - 1);
      out.push(Math.round(start + (end - start) * t));
    }
    return out;
  }

  window.CLIMATE = {
    "vegas-grandcanyon": {
      primary: {
        label:       { en: "Las Vegas (KLAS)",      zh: "拉斯维加斯 (KLAS)" },
        highF: ramp(87, 74),
        lowF:  ramp(64, 53),
        rainInches: 0.2,
        rainNote:    { en: "Driest of all 6 — virtually rain-free.", zh: "6 个里**最干燥**,基本不下雨。" },
      },
      secondary: {
        label:       { en: "Grand Canyon Village",  zh: "大峡谷村" },
        highF: ramp(67, 59),
        lowF:  ramp(38, 30),
        rainInches: 1.4,
        rainNote:    { en: "Snow possible at the rim by month-end.", zh: "10 月底山缘可能降雪。" },
      },
    },
    "arizona-scottsdale-saguaro": {
      primary: {
        label:       { en: "Scottsdale (KPHX)",     zh: "Scottsdale (KPHX)" },
        highF: ramp(95, 82),
        lowF:  ramp(71, 60),
        rainInches: 0.6,
        rainNote:    { en: "Still warm — pool weather all 4 days.", zh: "依然很暖,4 天都能下水。" },
      },
      secondary: {
        label:       { en: "Saguaro NP / Tucson",   zh: "图森 / 仙人掌公园" },
        highF: ramp(92, 80),
        lowF:  ramp(64, 52),
        rainInches: 0.7,
        rainNote:    { en: "Cooler than Phoenix at night, perfect hiking temps.", zh: "夜间比凤凰城凉,白天徒步温度刚好。" },
      },
    },
    "shenandoah": {
      primary: {
        label:       { en: "Big Meadows (3,500 ft)",zh: "Big Meadows(海拔 3500 英尺)" },
        highF: ramp(64, 53),
        lowF:  ramp(46, 33),
        rainInches: 3.4,
        rainNote:    { en: "Wettest of all 6 — pack a real rain shell.", zh: "6 个里**最潮**,真的需要雨衣。" },
      },
    },
    "dc": {
      primary: {
        label:       { en: "Washington (KDCA)",     zh: "华盛顿 (KDCA)" },
        highF: ramp(75, 62),
        lowF:  ramp(56, 44),
        rainInches: 3.2,
        rainNote:    { en: "Mild + occasional showers; classic East Coast fall.", zh: "温和偶有阵雨,典型东海岸秋天。" },
      },
    },
    "cruise": {
      primary: {
        label:       { en: "Nassau, Bahamas",       zh: "巴哈马拿骚" },
        highF: ramp(87, 84),
        lowF:  ramp(75, 73),
        rainInches: 7.7,
        rainNote:    { en: "Warmest + WETTEST — late hurricane season.", zh: "**最热也最湿** — 飓风季尾声。" },
      },
      secondary: {
        label:       { en: "Cape Liberty (NJ port)",zh: "Cape Liberty(新泽西出发港)" },
        highF: ramp(67, 56),
        lowF:  ramp(50, 39),
        rainInches: 3.5,
        rainNote:    { en: "Embarkation day — bring a layer.", zh: "上船当天偏凉,带件外套。" },
      },
    },
    "clearwater": {
      primary: {
        label:       { en: "Tampa Bay (KTPA)",      zh: "坦帕湾 (KTPA)" },
        highF: ramp(87, 80),
        lowF:  ramp(71, 61),
        rainInches: 2.7,
        rainNote:    { en: "Hot, humid, occasional tropical shower.", zh: "热而湿,偶有热带阵雨。" },
      },
    },
  };

  // Climate comparison data — used on the trip overview, all destinations side-by-side.
  // Each entry = avg high/low across Oct 9-12 (indices 8-11).
  window.CLIMATE_COMPARISON = Object.entries(window.CLIMATE).map(([id, c]) => {
    const idx = [8, 9, 10, 11];
    const avg = (arr) => Math.round(idx.reduce((s, i) => s + arr[i], 0) / idx.length);
    return {
      id,
      highF: avg(c.primary.highF),
      lowF:  avg(c.primary.lowF),
      rainInches: c.primary.rainInches,
    };
  });
})();
