const libraryPhotos = {
  "东京": {
    "alt": "东京湾 · 彩虹桥",
    "author": "Sergey Galyonkin",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "source": "https://commons.wikimedia.org/wiki/File:2019-09-05_Rainbow_bridge%2C_view_from_Daibo_park%2C_Tokyo.jpg"
  },
  "京都": {
    "src": "cities/kyoto.jpg",
    "alt": "秋日清水寺",
    "author": "Martin Falbisoner",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Kiyomizu-dera%2C_Kyoto%2C_November_2016_-02.jpg"
  },
  "吉隆坡": {
    "src": "cities/kuala-lumpur.jpg",
    "alt": "吉隆坡夜景",
    "author": "Shahee Ilyas",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Kl-skyline-at-night-2022.jpg"
  },
  "大阪": {
    "src": "cities/osaka.jpg",
    "alt": "道顿堀与戎桥",
    "author": "Type specimen",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Osaka_Dotonbori_Ebisu_Bridge.jpg"
  },
  "奈良": {
    "src": "cities/nara.jpg",
    "alt": "奈良公园的鹿",
    "author": "Dariusz Jemielniak (\"Pundit\")",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Sika_deer_in_Nara_05.jpg"
  },
  "岘港": {
    "alt": "美溪海滩沿线",
    "author": "Jpatokal",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:My_Khe_Beach_Danang_Highrises.jpg"
  },
  "新义州": {
    "alt": "鸭绿江对岸的新义州",
    "author": "Jack Upland",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Waterfront_at_Sinuiji.jpg"
  },
  "新加坡城": {
    "src": "cities/singapore.jpg",
    "alt": "滨海湾与金融区",
    "author": "Ray in Manila",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "source": "https://commons.wikimedia.org/wiki/File:Marina_Bay%2C_Financial_District_and_Singapore_River_%2835622190292%29.jpg"
  },
  "曼谷": {
    "alt": "曼谷夜景",
    "author": "Benh LIEU SONG",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Bangkok_Night_Wikimedia_Commons.jpg"
  },
  "湄南河": {
    "alt": "湄南河",
    "author": "Ninara from Helsinki, Finland",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Chao_Phraya_River_view_from_the_State_Tower%2C_Bangkok_2017.jpg"
  },
  "槟城": {
    "alt": "乔治市暮色",
    "author": "HundenvonPenang",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Skyline_of_George_Town%2C_Penang_at_dusk_May_2025.jpg"
  },
  "河内": {
    "src": "cities/hanoi.jpg",
    "alt": "暮色中的河内",
    "author": "Quangnlnhe182394",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "source": "https://commons.wikimedia.org/wiki/File:Hanoi_skyline_with_Ba_Vi_Mountain.jpg"
  },
  "海参崴": {
    "src": "cities/vladivostok.jpg",
    "alt": "金角湾与金角桥",
    "author": "Vyacheslav Bukharov",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "source": "https://commons.wikimedia.org/wiki/File:Zolotoy_Bridge_%28October_2024%29-0_19.jpg"
  },
  "胡志明市": {
    "alt": "胡志明市日落",
    "author": "News NH from HCM, Vietnam",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh_City_during_sunset_%2850332857462%29.jpg"
  },
  "芭提雅": {
    "src": "cities/pattaya.jpg",
    "alt": "芭提雅海湾",
    "author": "Sergey S. Dukachev",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Pattaya_beach_from_view_point.jpg"
  },
  "迪拜": {
    "src": "cities/dubai.jpg",
    "alt": "哈利法塔与迪拜市区",
    "author": "Tim Reckmann from Hamm, Deutschland",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "source": "https://commons.wikimedia.org/wiki/File:Dubai_Skyline_mit_Burj_Khalifa_%28cropped%29.jpg"
  },
  "釜山": {
    "src": "cities/busan.jpg",
    "alt": "海云台一带",
    "author": "부산광역시",
    "license": "KOGL Type 1",
    "licenseUrl": "https://www.kogl.or.kr/info/licenseType1.do",
    "source": "https://commons.wikimedia.org/wiki/File:Busan_City_Haeundae_District_%2801%29.jpg"
  },
  "阿布扎比": {
    "alt": "阿布扎比海岸",
    "author": "Wadiia",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Abu_dhabi_skylines_2014.jpg"
  },
  "首尔": {
    "alt": "汉江夜色",
    "author": "travel oriented",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Seoul_at_night_%28cropped%29.jpg"
  }
};
