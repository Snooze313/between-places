const records = [
 ["泰国", "曼谷", 13.756, 100.502, "2024.07.06–07.09", "2024.07.10–07.13"],
 ["泰国", "芭提雅", 12.923, 100.883, "2024.07.09–07.10"],
 ["马来西亚", "槟城", 5.414, 100.329, "2024.07.13–07.16"],
 ["马来西亚", "吉隆坡", 3.139, 101.687, "2024.07.22–07.23 中转", "2024.07.16–07.19", "2024.06.13–06.20"],
 ["新加坡", "新加坡城", 1.29, 103.85, "2024.07.19–07.22"],
 ["日本", "大阪", 34.694, 135.502, "2025.01.15–01.16", "2024.07.30 机场出发", "2024.07.28 机场出发", "2024.07.23", "2017.07.04 抵达"],
 ["日本", "京都", 35.012, 135.768, "2025.01.17–01.19", "2024.07.24–07.26"],
 ["日本", "奈良", 34.685, 135.805, "2024.07.27"],
 ["日本", "东京", 35.676, 139.65, "2024.07.28–07.30", "2017.07.09 离境"],
 ["日本", "神户", 34.69, 135.195, "2025.01.20"],
 ["日本", "札幌", 43.061, 141.354, "2025.01.24–01.25", "2025.01.20–01.23"],
 ["日本", "小樽", 43.191, 140.994, "2025.01.23–01.24 住一晚"],
 ["日本", "名古屋", 35.181, 136.906, "2025.01.25–01.28"],
 ["越南", "河内", 21.028, 105.854, "2026.01.20–01.22"],
 ["越南", "岘港", 16.054, 108.202, "2026.01.23–01.26（航班表列 01.22）"],
 ["越南", "胡志明市", 10.823, 106.63, "2026.01.26–01.28"],
 ["俄罗斯", "海参崴", 43.116, 131.886, "2026.08.10–08.15"],
 ["韩国", "釜山", 35.18, 129.076, "2026.10.29–10.30"],
 ["韩国", "首尔", 37.566, 126.978, "2026.10.31–11.01", "2026.10.29 中转"],
 ["朝鲜", "新义州", 40.1, 124.4, "2012 年"],
 ["阿联酋", "迪拜", 25.205, 55.271, "2019.08.12–08.13", "2019.08.09–08.10"],
 ["阿联酋", "阿布扎比", 24.453, 54.377, "2019.08.11"],
 ["香港", "香港", 22.32, 114.17, "2026.01.28–01.31"],
 ["中国大陆", "重庆", 29.56, 106.55, "2021.10.01–10.03"],
 ["中国大陆", "丹东", 40.12, 124.39, "2025.08.20–08.22", "2024.08.01–08.08", "2022.04.29 宽甸国门", "2017.08–2018.08 长住"],
 ["中国大陆", "南京", 32.06, 118.8, "2023.01.21–01.25"],
 ["中国大陆", "广州", 23.13, 113.26, "2025.01.14–01.15 中转", "2023.04.30–05.03"],
 ["中国大陆", "沈阳", 41.81, 123.43, "2025.08.22", "2024.08.08 机场返程", "2024.07.30–08.01", "2021.07.15–08.12", "2020.04.24–05.12", "2018.08.18 经沈阳返程", "2017.08.21 抵达后前往丹东", "2015.08.06–08.22"],
 ["中国大陆", "成都", 30.57, 104.07, "2026.11.01 返回", "2026.08.17", "2026.08.01 出发", "2026.07.31 返回", "2025.01.29 返回", "2025.01.14 出发", "2024.08.08 返回"],
 ["中国大陆", "乐山", 29.55, 103.77, "2024.08.11–08.12"],
 ["中国大陆", "西昌", 27.89, 102.26, "2026.01.02–01.06", "2025.05.03–05.04"],
 ["中国大陆", "贵阳", 26.65, 106.63, "2025.07.07–07.09"],
 ["中国大陆", "郑州", 34.75, 113.62, "2025.08.02–08.07"],
 ["中国大陆", "长春", 43.82, 125.32, "2026.08.06–08.09", "2025.08.13–08.17"],
 ["中国大陆", "延边", 42.89, 129.51, "2025.08.17–08.19"],
 ["中国大陆", "本溪", 41.29, 123.77, "2025.08.19–08.20"],
 ["中国大陆", "绵阳", 31.47, 104.68, "2025.10.04–10.05"],
 ["中国大陆", "上海", 31.23, 121.47, "2026.07.27–07.31", "2025.12.11–12.15", "2025.10.15–10.19"],
 ["中国大陆", "杭州", 30.27, 120.16, "2025.10.29–11.01"],
 ["中国大陆", "达州", 31.21, 107.47, "2025.11.06"],
 ["中国大陆", "会理", 26.66, 102.25, "2026.07.14–07.26"],
 ["中国大陆", "宜昌", 30.69, 111.29, "2026.08.01 经停"],
 ["中国大陆", "泉州", 24.87, 118.67, "2026.08.01"],
 ["中国大陆", "合肥", 31.82, 117.23, "2026.08.02–08.06"],
 ["中国大陆", "珲春", 42.86, 130.37, "2026.08.10"],
 ["中国大陆", "北京", 39.9, 116.41, "2026.08.15–08.16", "2025.03.29–03.30", "2025.01.28 中转", "2023.09.29–10.01"],
 ["中国大陆", "康定", 30.05, 101.96, "2026.10.01–10.03"],
 ["中国大陆", "广汉", 30.98, 104.28, "2026.10.17"],
 ["中国大陆", "厦门", 24.48, 118.09, "2026.10.29 中转"],
 ["中国大陆", "烟台", 37.46, 121.45, "2026.11.01 中转"]
].map(([region,city,lat,lng,...dates])=>({region,city,position:[lat,lng],dates}));
const baseCities = new Set(["成都","沈阳"]);
records.push(
  {city:"三亚",region:"中国大陆",position:[18.3029,109.412003],dates:["2020.10.09–10.19"]},
  {city:"深圳",region:"中国大陆",position:[22.639474,113.803262],dates:["2020.10.19 中转"]}
);
// Airport movements are evidence of travel, not separate city visits.
const airportCities={VVO:"海参崴",SGN:"胡志明市",SIN:"新加坡城"};
const cityOf=code=>airportCities[code] || records.find(p=>airports[code][0].startsWith(p.city))?.city;
for(const place of records){
  place.segments=flights.filter(f=>[f.origin,f.destination,f.via].some(code=>code && cityOf(code)===place.city));
}
for (const place of records) place.base = baseCities.has(place.city);
records.sort((a,b)=>Number(b.base)-Number(a.base));
const placeNames = {
 三亚:"三亚市，海南省", 深圳:"深圳市，广东省",
 重庆:"重庆市，中国大陆", 丹东:"丹东市，辽宁省", 南京:"南京市，江苏省",
 广州:"广州市，广东省", 沈阳:"沈阳市，辽宁省", 成都:"成都市，四川省",
 乐山:"乐山市，四川省", 西昌:"西昌市，凉山彝族自治州，四川省",
 贵阳:"贵阳市，贵州省", 郑州:"郑州市，河南省", 长春:"长春市，吉林省",
 延边:"延边朝鲜族自治州，吉林省", 本溪:"本溪市，辽宁省", 绵阳:"绵阳市，四川省",
 上海:"上海市，中国大陆", 杭州:"杭州市，浙江省", 达州:"达州市，四川省",
 会理:"会理市，凉山彝族自治州，四川省", 宜昌:"宜昌市，湖北省", 泉州:"泉州市，福建省",
 合肥:"合肥市，安徽省", 珲春:"珲春市，延边朝鲜族自治州，吉林省",
 北京:"北京市，中国大陆", 康定:"康定市，甘孜藏族自治州，四川省",
 广汉:"广汉市，德阳市，四川省", 厦门:"厦门市，福建省", 烟台:"烟台市，山东省"
};
const englishPlaces = {
 曼谷:["Bangkok","Thailand"], 芭提雅:["Pattaya","Chon Buri, Thailand"],
 槟城:["Penang","Malaysia"], 吉隆坡:["Kuala Lumpur","Malaysia"],
 新加坡城:["Singapore","Singapore"], 大阪:["Osaka","Osaka Prefecture, Japan"],
 京都:["Kyoto","Kyoto Prefecture, Japan"], 奈良:["Nara","Nara Prefecture, Japan"],
 东京:["Tokyo","Japan"], 神户:["Kobe","Hyogo Prefecture, Japan"],
 小樽:["Otaru","Hokkaido, Japan"], 札幌:["Sapporo","Hokkaido, Japan"], 名古屋:["Nagoya","Aichi Prefecture, Japan"],
 河内:["Hanoi","Vietnam"], 岘港:["Da Nang","Vietnam"], 胡志明市:["Ho Chi Minh City","Vietnam"],
 海参崴:["Vladivostok","Primorsky Krai, Russia"], 釜山:["Busan","South Korea"],
 首尔:["Seoul","South Korea"], 新义州:["Sinuiju","North Pyongan, North Korea"],
 迪拜:["Dubai","United Arab Emirates"], 阿布扎比:["Abu Dhabi","United Arab Emirates"],
 香港:["Hong Kong",""]
};
const regionFlags = {
 中国大陆:"🇨🇳", 香港:"🇭🇰", 泰国:"🇹🇭", 马来西亚:"🇲🇾", 新加坡:"🇸🇬",
 日本:"🇯🇵", 越南:"🇻🇳", 俄罗斯:"🇷🇺", 韩国:"🇰🇷", 朝鲜:"🇰🇵", 阿联酋:"🇦🇪"
};
const overseasAreas = {
 曼谷:"", 芭提雅:"春武里府", 槟城:"槟城州", 吉隆坡:"吉隆坡联邦直辖区", 新加坡城:"",
 大阪:"大阪府", 京都:"京都府", 奈良:"奈良县", 东京:"东京都",
 神户:"兵库县", 札幌:"北海道", 小樽:"北海道", 名古屋:"爱知县",
 河内:"中央直辖市", 岘港:"中央直辖市", 胡志明市:"中央直辖市",
 海参崴:"滨海边疆区", 釜山:"釜山广域市", 首尔:"首尔特别市",
 新义州:"平安北道", 迪拜:"迪拜酋长国", 阿布扎比:"阿布扎比酋长国"
};
for (const record of records) {
 const [english = "", area = ""] = englishPlaces[record.city] || [];
 record.english = english;
 record.area = area;
 record.label = (record.city==="槟城"?"槟城州，马来西亚":placeNames[record.city]) || (record.city === "香港" ? "中国香港" : [record.city, overseasAreas[record.city], record.region].filter(Boolean).join("，"));
}
const trips=[
 {months:"2012",title:"朝鲜 · 2012 年",stops:["新义州"]},
 {months:"2015.08",title:"沈阳 · 2015 年 8 月",stops:["成都","沈阳","成都"]},
 {months:"2017.07",title:"日本 · 2017 年 7 月",stops:["成都","大阪","东京","成都"]},
 {months:"2017.08 2018.08",title:"丹东长住 · 2017–2018 年",stops:["成都","沈阳","丹东","沈阳","成都"],years:[2017,2017,2017,2018,2018]},
 {months:"2019.08",title:"阿联酋 · 2019 年 8 月",stops:["成都","迪拜","阿布扎比","迪拜","成都"]},
 {months:"2020.04 2020.05",title:"沈阳 · 2020 年春",stops:["成都","沈阳","成都"]},
 {months:"2020.10",title:"三亚与深圳 · 2020 年 10 月",stops:["成都","三亚","深圳","成都"]},
 {months:"2021.07 2021.08",title:"沈阳 · 2021 年夏",stops:["成都","沈阳","成都"]},
 {months:"2023.01",title:"南京 · 2023 年 1 月",stops:["成都","南京","成都"]},
 {months:"2023.04 2023.05",title:"广州 · 2023 年春",stops:["成都","广州","成都"]},
 {months:"2023.09 2023.10",title:"北京 · 2023 年秋",stops:["成都","北京","成都"]},
 {months:"2024.06",title:"吉隆坡 · 2024 年 6 月",stops:["成都","吉隆坡","成都"]},
 {months:"2024.07 2024.08",title:"东南亚与日本 · 2024 年 7–8 月",stops:["成都","曼谷","芭提雅","曼谷","槟城","吉隆坡","新加坡城","吉隆坡","大阪","京都","奈良","大阪","东京","大阪","沈阳","丹东","沈阳","成都"]},
 {months:"2025.01",title:"日本 · 2025 年 1 月",stopNotes:{6:"1 月 23 日 · 小樽住一晚",7:"1 月 24 日 · 回到札幌"},stops:["成都","广州","大阪","京都","神户","札幌","小樽","札幌","名古屋","北京","成都"]},
 {months:"2025.03",title:"北京 · 2025 年 3 月",stops:["成都","北京","成都"]},
 {months:"2025.08",start:"2025.08.13",title:"东北 · 2025 年 8 月",stops:["长春","延边","本溪","丹东","沈阳"]},
 {months:"2025.10",start:"2025.10.15",title:"上海 · 2025 年 10 月",stops:["成都","上海","成都"]},
 {months:"2025.10.29 2025.11.01",title:"杭州 · 2025 年秋",stops:["成都","杭州","成都"]},
 {months:"2025.12",title:"上海 · 2025 年 12 月",stops:["成都","上海","成都"]},
 {months:"2026.01",start:"2026.01.20",title:"越南与香港 · 2026 年 1 月",stops:["成都","河内","岘港","胡志明市","香港","成都"]},
 {months:"2026.07",title:"2026 年 7 月下旬",stops:["会理","上海","成都"]},
 {months:"2026.08",title:"海参崴及沿途 · 2026 年 8 月",stops:["成都","宜昌","泉州","合肥","长春","珲春","海参崴","北京","成都"]},
 {months:"2026.10 2026.11",start:"2026.10.28",title:"韩国 · 2026 年 10–11 月",stops:["成都","厦门","首尔","釜山","首尔","烟台","成都"]}
];

const cityProfiles = {
  "曼谷": {
    "name": "Bangkok",
    "location": "泰国 · 首都",
    "intro": "湄南河在曼谷拐了好几个弯。坐渡船从大皇宫这一岸过河，迎面就是郑王庙的高塔，塔身嵌着一片片彩瓷。",
    "photo": {
      "src": "cities/bangkok.jpg",
      "alt": "曼谷市区天际线",
      "author": "Ninara from Helsinki, Finland",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:4Y1A1159_Bangkok_%2833536795515%29.jpg"
    }
  },
  "芭提雅": {
    "name": "Pattaya",
    "location": "春武里府 · 泰国湾东岸",
    "intro": "芭提雅的海滩沿着港湾弯成一道弧。从南端山坡往下看，岸边是连成一线的楼房，海面上散着一艘艘快艇。",
    "photo": {
      "src": "cities/pattaya.jpg",
      "alt": "芭提雅海湾",
      "author": "Sergey S. Dukachev",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Pattaya_beach_from_view_point.jpg"
    }
  },
  "槟城": {
    "name": "Penang",
    "location": "马来西亚 · 槟城州",
    "intro": "槟城州一边是槟岛，一边是马来半岛上的威省。岛上的乔治市老街有成排骑楼，沿着檐下的「五脚基」，下雨也可以走过好几家店。",
    "photo": {
      "src": "cities/penang.jpg",
      "alt": "槟岛乔治市",
      "author": "HundenvonPenang",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Skyline_of_George_Town%2C_Penang_at_night_Nov2024-29-17.jpg"
    }
  },
  "吉隆坡": {
    "name": "Kuala Lumpur",
    "location": "马来西亚 · 首都",
    "intro": "巴生河与鹅唛河在吉隆坡老城交汇，两河之间的尖角上坐落着占美清真寺。往东走，双子塔的两座尖顶从楼群间露出来。",
    "photo": {
      "src": "cities/kuala-lumpur.jpg",
      "alt": "吉隆坡夜景",
      "author": "Shahee Ilyas",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Kl-skyline-at-night-2022.jpg"
    }
  },
  "新加坡城": {
    "name": "Singapore",
    "location": "新加坡 · 滨海湾",
    "intro": "新加坡河穿过驳船码头，流进滨海湾。河边一排低矮的老店屋曾用来做货栈，如今店门外摆着餐桌，背后就是金融区的高楼。",
    "photo": {
      "src": "cities/singapore.jpg",
      "alt": "滨海湾与金融区",
      "author": "Ray in Manila",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Marina_Bay%2C_Financial_District_and_Singapore_River_%2835622190292%29.jpg"
    }
  },
  "大阪": {
    "name": "Osaka",
    "location": "大阪府 · 近畿地方",
    "intro": "大阪的道顿堀，既是一条运河，也是河边一片街区的名字。入夜后站在戎桥上，跑步人的广告牌亮起来，河面也跟着有了颜色。",
    "photo": {
      "src": "cities/osaka.jpg",
      "alt": "道顿堀与戎桥",
      "author": "Type specimen",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Osaka_Dotonbori_Ebisu_Bridge.jpg"
    }
  },
  "京都": {
    "name": "Kyoto",
    "location": "京都府 · 近畿地方",
    "intro": "京都东山一带，石板坡道从街巷间一路通向清水寺。寺里的木舞台悬在山坡上，往下看是树梢，再远些是京都盆地里的屋顶。",
    "photo": {
      "src": "cities/kyoto.jpg",
      "alt": "秋日清水寺",
      "author": "Martin Falbisoner",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Kiyomizu-dera%2C_Kyoto%2C_November_2016_-02.jpg"
    }
  },
  "奈良": {
    "name": "Nara",
    "location": "奈良县 · 近畿地方",
    "intro": "奈良公园里，通往东大寺和春日大社的路穿过草地与树林。路边的鹿是野生的，有时会从石灯笼之间探出头来。",
    "photo": {
      "src": "cities/nara.jpg",
      "alt": "奈良公园的鹿",
      "author": "Dariusz Jemielniak (\"Pundit\")",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Sika_deer_in_Nara_05.jpg"
    }
  },
  "东京": {
    "name": "Tokyo",
    "location": "东京都 · 关东地方",
    "intro": "山手线在东京市区绕成一个环，把上野、东京、涩谷和新宿串在一起。新宿站西口是成片的高楼，东口往北则是挤满小店的街巷。",
    "photo": {
      "src": "cities/tokyo.jpg",
      "alt": "新宿高楼群",
      "author": "Morio",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Skyscrapers_of_Shinjuku_2009_January.jpg"
    }
  },
  "神户": {
    "name": "Kobe",
    "location": "兵库县 · 大阪湾北岸",
    "intro": "神户夹在六甲山和大阪湾之间，街道顺着山坡通向码头。在这里问路，常听到的两个方向是「山侧」和「海侧」。",
    "photo": {
      "src": "cities/kobe.jpg",
      "alt": "神户港与港塔",
      "author": "Balon Greyjoy",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:20190901_Kobe_harbor-1.jpg"
    }
  },
  "小樽": {
    "name": "Otaru",
    "location": "北海道 · 港口城市",
    "intro": "小樽运河沿岸，一边是石砌的老仓库，一边是临水的步道。冬天，雪落在屋顶和河岸上，水面映着一排仓库的轮廓。",
    "photo": {
      "src": "cities/otaru.jpg",
      "alt": "小樽运河雪景",
      "author": "Rogerchang1133",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "source": "https://commons.wikimedia.org/wiki/File:小樽運河-雪景.jpg"
    }
  },
  "札幌": {
    "name": "Sapporo",
    "location": "北海道 · 道厅所在地",
    "intro": "札幌市中心的街道排成方格，大通公园从中间横穿而过。东头立着电视塔，到了冬天，公园里会搭起雪祭的大雪像。",
    "photo": {
      "src": "cities/sapporo.jpg",
      "alt": "大通公园与电视塔",
      "author": "Daigaku2051",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "source": "https://commons.wikimedia.org/wiki/File:Odori_Park_Sapporo.JPG"
    }
  },
  "名古屋": {
    "name": "Nagoya",
    "location": "爱知县 · 中部地方",
    "intro": "名古屋城的天守顶上有一对金色的鯱，虎头鱼身，尾巴向天。走出城郭，在市里的路牌和纪念品上也能认出这对轮廓。",
    "photo": {
      "src": "cities/nagoya.jpg",
      "alt": "名古屋城天守",
      "author": "Bariston",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Nagoya_Castle_7.jpg"
    }
  },
  "河内": {
    "name": "Hanoi",
    "location": "越南 · 首都",
    "intro": "河内老城区在还剑湖北边。许多街道沿用过去的行当作名字，卖银器的有银街，做锡器的有锡街。沿湖往南走，街巷渐渐宽起来。",
    "photo": {
      "src": "cities/hanoi.jpg",
      "alt": "暮色中的河内",
      "author": "Quangnlnhe182394",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:Hanoi_skyline_with_Ba_Vi_Mountain.jpg"
    }
  },
  "岘港": {
    "name": "Da Nang",
    "location": "越南 · 中部海岸",
    "intro": "韩江从岘港市区穿过。横跨两岸的龙桥把整座桥做成一条金龙，龙头朝着东岸，顺着这个方向走就是美溪海滩。",
    "photo": {
      "src": "cities/da-nang.jpg",
      "alt": "横跨韩江的龙桥",
      "author": "Somerset999",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Dragon_Bridge%2C_Da_Nang_during_day_-_20230819_%28cropped%29.jpg"
    }
  },
  "胡志明市": {
    "name": "Ho Chi Minh City",
    "location": "越南 · 西贡河畔",
    "intro": "西贡河在胡志明市中心绕出一道大弯。「西贡」这个老名字还留在河名里，也留在街头的招牌上。河对岸是守添半岛。",
    "photo": {
      "src": "cities/ho-chi-minh-city.jpg",
      "alt": "西贡河与市区",
      "author": "Pimnl",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh_City_Skyline.jpg"
    }
  },
  "海参崴": {
    "name": "Vladivostok",
    "location": "俄罗斯 · 滨海边疆区",
    "intro": "海参崴又名符拉迪沃斯托克。金角湾伸进城里，两岸的房子一层层排上山坡。金角桥从港口上方跨过去，桥下还能通行大船。",
    "photo": {
      "src": "cities/vladivostok.jpg",
      "alt": "金角湾与金角桥",
      "author": "Vyacheslav Bukharov",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Zolotoy_Bridge_%28October_2024%29-0_19.jpg"
    }
  },
  "釜山": {
    "name": "Busan",
    "location": "韩国 · 东南海岸",
    "intro": "釜山的山一直延伸到海边。海云台的高楼沿沙滩排开，转到影岛一侧，岸边又换成了码头、船厂和顺坡而上的民居。",
    "photo": {
      "src": "cities/busan.jpg",
      "alt": "海云台一带",
      "author": "부산광역시",
      "license": "KOGL Type 1",
      "licenseUrl": "https://www.kogl.or.kr/info/licenseType1.do",
      "source": "https://commons.wikimedia.org/wiki/File:Busan_City_Haeundae_District_%2801%29.jpg"
    }
  },
  "首尔": {
    "name": "Seoul",
    "location": "韩国 · 首都",
    "intro": "汉江把首尔分成江北和江南。江北的景福宫背靠北岳山，从宫门往南看，光化门广场沿着世宗大路铺展开来。",
    "photo": {
      "src": "cities/seoul.jpg",
      "alt": "首尔夜景",
      "author": "Joon Kyu Park",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Seoul_%28175734251%29_%28cropped%29.jpg"
    }
  },
  "新义州": {
    "name": "Sinuiju",
    "location": "朝鲜 · 平安北道",
    "intro": "新义州在鸭绿江下游，和辽宁丹东隔江相望。中朝友谊桥的一头接进这座城市，另一头接着丹东，公路和铁路并排过江。",
    "photo": {
      "src": "cities/sinuiju.jpg",
      "alt": "隔江远望新义州",
      "author": "Baycrest",
      "license": "CC BY-SA 2.5",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
      "source": "https://commons.wikimedia.org/wiki/File:Aerial_view_of_Downtown_Sinuiju.jpg"
    }
  },
  "迪拜": {
    "name": "Dubai",
    "location": "阿联酋 · 迪拜酋长国",
    "intro": "从哈利法塔一带往北，迪拜湾把老城分成两岸。往返德拉和布尔迪拜的小木船叫阿布拉，乘客沿船中央的长凳背靠背坐下。",
    "photo": {
      "src": "cities/dubai.jpg",
      "alt": "哈利法塔与迪拜市区",
      "author": "Tim Reckmann from Hamm, Deutschland",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Dubai_Skyline_mit_Burj_Khalifa_%28cropped%29.jpg"
    }
  },
  "阿布扎比": {
    "name": "Abu Dhabi",
    "location": "阿联酋 · 首都",
    "intro": "阿布扎比的老城区建在岛上。沿北岸的滨海大道，一侧是高楼，另一侧是沙滩和海水。城市东面的浅水湾里还长着大片红树林。",
    "photo": {
      "src": "cities/abu-dhabi.jpg",
      "alt": "阿布扎比滨海天际线",
      "author": "Wadiia",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Abu_dhabi_skylines_2014.jpg"
    }
  },
  "香港": {
    "name": "Hong Kong",
    "location": "中国 · 特别行政区",
    "intro": "维多利亚港两边，一边是九龙，一边是香港岛。从尖沙咀坐天星小轮去中环，隔着船舱两侧的窗，能看见两岸的楼群慢慢错开。",
    "photo": {
      "src": "cities/hong-kong.jpg",
      "alt": "从星光大道望向维多利亚港",
      "author": "yeowatzup",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Avenue_of_Stars%2C_Hong_Kong_%282052819038%29.jpg"
    }
  },
  "重庆": {
    "name": "Chongqing",
    "location": "中国 · 直辖市",
    "intro": "嘉陵江在朝天门汇入长江，夹出一座渝中半岛。半岛上的街道高低交错，从临街的一楼进门，坐电梯上去，开门又是一条街。",
    "photo": {
      "src": "cities/chongqing.jpg",
      "alt": "重庆滨江夜色",
      "author": "Renek78",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:September_2025_in_Chongqing_05.jpg"
    }
  },
  "丹东": {
    "name": "Dandong",
    "location": "辽宁省 · 边境城市",
    "intro": "丹东在辽宁东南部，隔着鸭绿江与朝鲜新义州相望。沿江走到断桥，桥身伸向江心，在水面上戛然而止。再往下游，鸭绿江汇入黄海。",
    "photo": {
      "src": "cities/dandong.jpg",
      "alt": "丹东与鸭绿江",
      "author": "Baycrest",
      "license": "CC BY-SA 2.5",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
      "source": "https://commons.wikimedia.org/wiki/File:Dandong_and_Yalu_River.jpg"
    }
  },
  "南京": {
    "name": "Nanjing",
    "location": "江苏省 · 省会",
    "intro": "南京老城里，六朝、明代和民国的遗迹离得很近。长江路上，总统府的院墙旁是六朝博物馆，再往东走就是明故宫遗址。",
    "photo": {
      "src": "cities/nanjing.jpg",
      "alt": "南京总统府西花厅",
      "author": "ScareCriterion12",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:%E5%8D%97%E4%BA%AC%E6%80%BB%E7%BB%9F%E5%BA%9C%E8%A5%BF%E8%8A%B1%E5%8E%852024.3.jpg"
    }
  },
  "广州": {
    "name": "Guangzhou",
    "location": "广东省 · 省会",
    "intro": "珠江穿过广州。江北的花城广场隔水正对着广州塔。往西到了老城区，西关的骑楼底下，茶楼一早就开门迎客。",
    "photo": {
      "src": "cities/guangzhou.jpg",
      "alt": "广州塔与珠江两岸",
      "author": "Tim Wu",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Canton_Tower_20241027.jpg"
    }
  },
  "沈阳": {
    "name": "Shenyang",
    "location": "辽宁省 · 省会",
    "intro": "沈阳故宫东路的大政殿前，十座亭子分两列排开，越往南间距越宽。走出宫墙往北，几条胡同外就是热闹的中街。",
    "photo": {
      "src": "cities/shenyang.jpg",
      "alt": "沈阳故宫大政殿",
      "author": "KangTyngrwey",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:%E6%B2%88%E9%98%B3%E6%95%85%E5%AE%AB%E5%A4%A7%E6%94%BF%E6%AE%BF.jpg"
    }
  },
  "成都": {
    "name": "Chengdu",
    "location": "四川省 · 省会",
    "intro": "成都坐落在四川盆地西部的成都平原上。市中心的人民公园里，鹤鸣茶社沿湖摆开竹椅和方桌。点一碗盖碗茶，坐下来摆龙门阵。",
    "photo": {
      "src": "cities/chengdu.jpg",
      "alt": "人民公园里的鹤鸣茶社",
      "author": "Daderot",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:Teahouse_in_Peoples_Park_-_Chengdu%2C_China_-_DSC05350.jpg"
    }
  },
  "乐山": {
    "name": "Leshan",
    "location": "四川省 · 三江汇流处",
    "intro": "岷江、大渡河和青衣江在乐山汇合。凌云山临江的崖壁上，乐山大佛依山而坐。从江面回望，才容易看清整尊佛像。",
    "photo": {
      "src": "cities/leshan.jpg",
      "alt": "从江上看乐山大佛",
      "author": "xiquinhosilva",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:36275-Leshan_%2849067653383%29.jpg"
    }
  },
  "西昌": {
    "name": "Xichang",
    "location": "四川省 · 凉山州州府",
    "intro": "西昌城南有一片叫邛海的湖。西岸的泸山一直落到水边，沿湖往北走，岸边渐渐铺开成一大片湿地，栈道从芦苇间穿过去。",
    "photo": {
      "src": "cities/xichang.jpg",
      "alt": "邛海岸边",
      "author": "Kontrola",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:00_Xichang_Qionghai_Lake.jpg"
    }
  },
  "贵阳": {
    "name": "Guiyang",
    "location": "贵州省 · 省会",
    "intro": "南明河穿过贵阳老城。甲秀楼建在河中的一块大石上，两边靠浮玉桥接住。沿桥过河，能从不同角度看见楼顶三层翘起的檐角。",
    "photo": {
      "src": "cities/guiyang.jpg",
      "alt": "南明河上的甲秀楼",
      "author": "xiquinhosilva",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Jiaxiu_Pavilion_85335-Guiyang_%2842953844340%29.jpg"
    }
  },
  "郑州": {
    "name": "Zhengzhou",
    "location": "河南省 · 省会",
    "intro": "京广、陇海两条铁路在郑州交会。从郑州站东广场走到二七广场，能看见两座连在一起的塔，纪念的是京汉铁路工人大罢工。",
    "photo": {
      "src": "cities/zhengzhou.jpg",
      "alt": "二七广场与纪念塔",
      "author": "燚惪",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:%E4%BA%8C%E4%B8%83%E5%B9%BF%E5%9C%BA.jpg"
    }
  },
  "长春": {
    "name": "Changchun",
    "location": "吉林省 · 省会",
    "intro": "人民大街从长春站前向南延伸，沿途串起几座大广场。在城西，54 路有轨电车从红旗街出发，沿着老轨道驶向西安大路。",
    "photo": {
      "src": "cities/changchun.jpg",
      "alt": "长春人民大街",
      "author": "호고호",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:Renmin_Street%2C_Changchun_5.jpg"
    }
  },
  "延边": {
    "name": "Yanbian",
    "location": "吉林省 · 延边朝鲜族自治州",
    "intro": "延边在吉林东部，州府是延吉。走在延吉街头，不少店铺的招牌上同时写着朝鲜文和汉字。到了早市，打糕、米肠和泡菜摆满摊桌。",
    "photo": {
      "src": "cities/yanbian.jpg",
      "alt": "州府延吉街景",
      "author": "EditQ",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:%E5%BB%B6%E5%90%89_%281%29.jpg"
    }
  },
  "本溪": {
    "name": "Benxi",
    "location": "辽宁省 · 辽东山区",
    "intro": "本溪市区顺着太子河谷展开，站在平顶山上能看清楼房如何填满山间的平地。往东到本溪水洞，换一条船，就能沿地下河进山。",
    "photo": {
      "src": "cities/benxi.jpg",
      "alt": "从平顶山俯瞰本溪",
      "author": "Tangzijian",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Pingdinshan.jpg"
    }
  },
  "绵阳": {
    "name": "Mianyang",
    "location": "四川省 · 涪江沿岸",
    "intro": "涪江穿过绵阳，南山和越王楼分立在城区南北。街头的早饭常从一碗细米粉开始，红汤牛肉、清汤鸡肉，也有人点一碗对浇。",
    "photo": {
      "src": "cities/mianyang.jpg",
      "alt": "绵阳米粉",
      "author": "Sandykkzk",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Mianyang_Rice_Noodles.jpg"
    }
  },
  "上海": {
    "name": "Shanghai",
    "location": "中国 · 直辖市",
    "intro": "黄浦江在上海市中心拐了个弯。站在外滩，身后是沿江排开的石砌老楼，对岸是陆家嘴。江面上，轮渡从两排楼之间来回穿过。",
    "photo": {
      "src": "cities/shanghai.jpg",
      "alt": "隔着黄浦江看陆家嘴",
      "author": "xiquinhosilva",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Huangpu_Park_20124-Shanghai_%2832208802494%29.jpg"
    }
  },
  "杭州": {
    "name": "Hangzhou",
    "location": "浙江省 · 省会",
    "intro": "西湖三面环山，东边紧挨着杭州城。白堤从断桥通往孤山，苏堤则从南到北串起六座桥。走在堤上，两边都是湖水。",
    "photo": {
      "src": "cities/hangzhou.jpg",
      "alt": "日落时的西湖",
      "author": "Wanderingchina",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Aerial_panorama_of_West_Lake_sunset_and_its_lakeside_district._December_2023.jpg"
    }
  },
  "达州": {
    "name": "Dazhou",
    "location": "四川省 · 川东北",
    "intro": "州河绕着达州老城转弯，凤凰山就在城北。沿江走，桥把两岸的街道接在一起。登上凤凰山，河道的弧度就看得更清楚了。",
    "photo": {
      "src": "cities/dazhou.jpg",
      "alt": "达州市区的廊桥",
      "author": "Nyx Ning",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:%E5%9B%9B%E5%B7%9D_%E8%BE%BE%E5%B7%9E%E5%B8%82-%E5%BB%8A%E6%A1%A5_-_panoramio.jpg"
    }
  },
  "会理": {
    "name": "Huili",
    "location": "四川省 · 凉山彝族自治州",
    "intro": "会理在四川南部，隔着金沙江与云南相望。古城里的南北大街在钟鼓楼下相接，老街两边的铺面挨得很紧，巷子从铺面之间伸出去。",
    "photo": {
      "src": "cities/huili.jpg",
      "alt": "金沙江上的鱼鲊大桥",
      "author": "Zhangzj cet",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Yuzha_Bridge_1.jpg"
    }
  },
  "宜昌": {
    "name": "Yichang",
    "location": "湖北省 · 西陵峡口",
    "intro": "长江从西陵峡出来，到了宜昌，江面渐渐开阔。城区沿着北岸铺开，往上游走，先到葛洲坝，再往峡谷深处才是三峡大坝。",
    "photo": {
      "src": "cities/yichang.jpg",
      "alt": "宜昌沿江城区",
      "author": "Fxqf",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Yichang_skyline.jpg"
    }
  },
  "泉州": {
    "name": "Quanzhou",
    "location": "福建省 · 闽南",
    "intro": "泉州古城的西街上，抬头就能看见开元寺的东西两座石塔。顺着街道走到十字路口，又有一座白色钟楼立在街心。",
    "photo": {
      "src": "cities/quanzhou.jpg",
      "alt": "泉州古城",
      "author": "Windmemories",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:20230130_Old_City_of_Quanzhou_01.jpg"
    }
  },
  "合肥": {
    "name": "Hefei",
    "location": "安徽省 · 省会",
    "intro": "合肥老城的环城公园沿着旧城墙和护城河的走向，绕出一圈绿带。往西南到了天鹅湖，隔着开阔的湖面，能看见政务区的楼群。",
    "photo": {
      "src": "cities/hefei.jpg",
      "alt": "天鹅湖畔",
      "author": "钉钉",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:%E5%A4%A9%E9%B9%85%E6%B9%96.jpg"
    }
  },
  "珲春": {
    "name": "Hunchun",
    "location": "吉林省 · 延边朝鲜族自治州",
    "intro": "珲春在延边东部，与俄罗斯、朝鲜相邻。从市区往东南到防川，图们江沿着边界流向日本海，远处一座铁路桥把朝俄两岸连起来。",
    "photo": {
      "src": "cities/hunchun.jpg",
      "alt": "珲春沿河西街",
      "author": "Baycrest",
      "license": "CC BY-SA 2.5",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
      "source": "https://commons.wikimedia.org/wiki/File:Hunchun_Yanhe_Xijie.jpg"
    }
  },
  "北京": {
    "name": "Beijing",
    "location": "中国 · 首都",
    "intro": "北京老城的中轴线北起钟鼓楼，南到永定门。天坛在轴线东侧，祈年殿的三层蓝瓦圆顶一层比一层小，托在三重白石台基上。",
    "photo": {
      "src": "cities/beijing.jpg",
      "alt": "天坛祈年殿",
      "author": "Shujianyang",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Temple_of_Heaven_20160323_03.jpg"
    }
  },
  "康定": {
    "name": "Kangding",
    "location": "四川省 · 甘孜州州府",
    "intro": "康定老城挤在两山之间，折多河和雅拉河在城里汇合。街道顺着河谷延伸，沿河走一小段，就有一座桥通向对岸。",
    "photo": {
      "src": "cities/kangding.jpg",
      "alt": "山谷中的康定",
      "author": "NoGhost",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Kangding_from_above.jpg"
    }
  },
  "广汉": {
    "name": "Guanghan",
    "location": "四川省 · 德阳市",
    "intro": "广汉位于成都平原北部，鸭子河南岸是三星堆遗址。出土的青铜面具，有的双眼向前突出，两只耳朵一直伸到脸的两侧。",
    "photo": {
      "src": "cities/guanghan.jpg",
      "alt": "三星堆青铜纵目面具",
      "author": "Tyg728",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:%E9%9D%92%E9%93%9C%E7%BA%B5%E7%9B%AE%E9%9D%A2%E5%85%B7B.jpg"
    }
  },
  "厦门": {
    "name": "Xiamen",
    "location": "福建省 · 闽南",
    "intro": "厦门岛和鼓浪屿之间隔着一条鹭江。从轮渡上看，鼓浪屿的红瓦屋顶藏在树冠之间。上了岛，路顺着山坡拐进一座座老宅之间。",
    "photo": {
      "src": "cities/xiamen.jpg",
      "alt": "鼓浪屿的屋顶",
      "author": "Jakob Montrasio",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "source": "https://commons.wikimedia.org/wiki/File:Gulangyu.jpg"
    }
  },
  "烟台": {
    "name": "Yantai",
    "location": "山东省 · 胶东半岛",
    "intro": "烟台老城面朝北边的海。烟台山从岸边探进海里，山顶立着灯塔，山坡上还留着开埠以后各国修建的领事馆旧址。",
    "photo": {
      "src": "cities/yantai.jpg",
      "alt": "烟台海岸",
      "author": "醉意（签名系QQ昵称）",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      "source": "https://commons.wikimedia.org/wiki/File:%E7%83%9F%E5%8F%B0%E5%B8%82_02.jpg"
    }
  },
  "三亚": {
    "name": "Sanya",
    "location": "海南省 · 海南岛南端",
    "intro": "三亚的海岸线绕出好几个海湾。三亚湾紧挨市区，椰树沿沙滩排开。隔海望去，能看见东岛和西岛。",
    "photo": {
      "src": "cities/sanya.jpg",
      "alt": "三亚湾海岸",
      "author": "Huangdan2060",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
      "source": "https://commons.wikimedia.org/wiki/File:Sanya_Bay_21.JPG"
    }
  },
  "深圳": {
    "name": "Shenzhen",
    "location": "广东省 · 珠江口东岸",
    "intro": "从莲花山山顶向南看，深圳市民中心的屋顶像一双展开的翅膀。顺着这条中轴线，穿过福田的高楼，再往南就是深圳河。",
    "photo": {
      "src": "cities/shenzhen.jpg",
      "alt": "深圳福田中心区",
      "author": "Charlie fong",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "source": "https://commons.wikimedia.org/wiki/File:Commercial_area_of_futian_to_east2020.jpg"
    }
  }
};
