const airports = {
  "YIH": [
    "宜昌三峡",
    30.554132,
    111.482563
  ],
  "YYA": [
    "岳阳三荷",
    29.311699,
    113.281574
  ],
  "JNG": [
    "济宁大安",
    35.647358,
    116.743269
  ],
  "PVG": [
    "上海浦东",
    31.1434,
    121.805
  ],
  "NRT": [
    "东京成田",
    35.76858,
    140.388714
  ],
  "PKX": [
    "北京大兴",
    39.501289,
    116.413967
  ],
  "PEK": [
    "北京首都",
    40.077349,
    116.596702
  ],
  "NKG": [
    "南京禄口",
    31.735032,
    118.865949
  ],
  "XMN": [
    "厦门高崎",
    24.543889,
    118.127454
  ],
  "HFE": [
    "合肥新桥",
    31.98779,
    116.9769
  ],
  "KUL": [
    "吉隆坡国际",
    2.74558,
    101.709999
  ],
  "NGO": [
    "名古屋中部",
    34.858398,
    136.804993
  ],
  "KIX": [
    "大阪关西",
    34.427299,
    135.244003
  ],
  "UKB": [
    "神户",
    34.632801,
    135.223999
  ],
  "DAD": [
    "岘港国际",
    16.0439,
    108.198997
  ],
  "CAN": [
    "广州白云",
    23.392401,
    113.299004
  ],
  "CTU": [
    "成都双流",
    30.558257,
    103.945966
  ],
  "TFU": [
    "成都天府",
    30.31252,
    104.441284
  ],
  "SIN": [
    "新加坡樟宜",
    1.35019,
    103.994003
  ],
  "DMK": [
    "曼谷廊曼",
    13.9126,
    100.607002
  ],
  "BKK": [
    "曼谷素万那普",
    13.6811,
    100.747002
  ],
  "CTS": [
    "札幌新千岁",
    42.774753,
    141.690414
  ],
  "HGH": [
    "杭州萧山",
    30.23609,
    120.428865
  ],
  "PEN": [
    "槟城国际",
    5.296303,
    100.276185
  ],
  "SHE": [
    "沈阳桃仙",
    41.6398,
    123.483668
  ],
  "HAN": [
    "河内内排",
    21.221201,
    105.806999
  ],
  "JJN": [
    "泉州晋江",
    24.795855,
    118.588599
  ],
  "YNT": [
    "烟台蓬莱",
    37.659724,
    120.978124
  ],
  "VVO": [
    "符拉迪沃斯托克",
    43.396256,
    132.148155
  ],
  "SGN": [
    "胡志明新山一",
    10.8188,
    106.652
  ],
  "CGQ": [
    "长春龙嘉",
    43.996201,
    125.684998
  ],
  "ICN": [
    "首尔仁川",
    37.469101,
    126.450996
  ],
  "HKG": [
    "香港国际",
    22.31184,
    113.914862
  ]
};
const flights = [
  {
    "month": "2023-01",
    "company": "长龙航空",
    "origin": "TFU",
    "destination": "NKG",
    "minutes": 140
  },
  {
    "month": "2023-01",
    "company": "深圳航空",
    "origin": "NKG",
    "destination": "TFU",
    "minutes": 175
  },
  {
    "month": "2023-04",
    "company": "南方航空",
    "origin": "CTU",
    "destination": "CAN",
    "minutes": 165
  },
  {
    "month": "2023-05",
    "company": "中国国航",
    "origin": "CAN",
    "destination": "CTU",
    "minutes": 160
  },
  {
    "month": "2023-09",
    "company": "深圳航空",
    "origin": "TFU",
    "destination": "PEK",
    "minutes": 195
  },
  {
    "month": "2023-10",
    "company": "中国国航",
    "origin": "PEK",
    "destination": "CTU",
    "minutes": 195
  },
  {
    "month": "2024-06",
    "company": "四川航空",
    "origin": "TFU",
    "destination": "KUL",
    "minutes": 285
  },
  {
    "month": "2024-06",
    "company": "亚洲航空X",
    "origin": "KUL",
    "destination": "TFU",
    "minutes": 280
  },
  {
    "month": "2024-07",
    "company": "泰国国际航空",
    "origin": "TFU",
    "destination": "BKK",
    "minutes": 125
  },
  {
    "month": "2024-07",
    "company": "泰国亚航",
    "origin": "DMK",
    "destination": "PEN",
    "minutes": 170
  },
  {
    "month": "2024-07",
    "company": "亚洲航空",
    "origin": "PEN",
    "destination": "KUL",
    "minutes": 65
  },
  {
    "month": "2024-07",
    "company": "亚洲航空",
    "origin": "KUL",
    "destination": "SIN",
    "minutes": 70
  },
  {
    "month": "2024-07",
    "company": "亚洲航空",
    "origin": "SIN",
    "destination": "KUL",
    "minutes": 65
  },
  {
    "month": "2024-07",
    "company": "亚洲航空X",
    "origin": "KUL",
    "destination": "KIX",
    "minutes": 520
  },
  {
    "month": "2024-07",
    "company": "捷星日本",
    "origin": "KIX",
    "destination": "NRT",
    "minutes": 90
  },
  {
    "month": "2024-07",
    "company": "春秋航空",
    "origin": "KIX",
    "destination": "SHE",
    "minutes": 120
  },
  {
    "month": "2024-08",
    "company": "成都航空",
    "origin": "SHE",
    "destination": "CTU",
    "minutes": 293,
    "via": "JNG",
    "reportedKm": 2346
  },
  {
    "month": "2025-01",
    "company": "南方航空",
    "origin": "CTU",
    "destination": "CAN",
    "minutes": 105,
    "reportedKm": 1390
  },
  {
    "month": "2025-01",
    "company": "南方航空",
    "origin": "CAN",
    "destination": "KIX",
    "minutes": 170,
    "aircraft": "空客 A321-253(N)",
    "icon": "jet a321",
    "reportedKm": 2486
  },
  {
    "month": "2025-01",
    "company": "天马航空",
    "origin": "UKB",
    "destination": "CTS",
    "minutes": 110,
    "aircraft": "波音 737-800",
    "icon": "jet b738"
  },
  {
    "month": "2025-01",
    "company": "乐桃航空",
    "origin": "CTS",
    "destination": "NGO",
    "minutes": 100,
    "aircraft": "空客 A320ceo",
    "icon": "jet a320"
  },
  {
    "month": "2025-01",
    "company": "中国国航",
    "origin": "NGO",
    "destination": "PEK",
    "minutes": 145,
    "aircraft": "波音 737-89L(WL)",
    "icon": "jet b738"
  },
  {
    "month": "2025-01",
    "company": "中国国航",
    "origin": "PEK",
    "destination": "CTU",
    "minutes": 235,
    "aircraft": "空客 A330-243",
    "icon": "jet a330"
  },
  {
    "month": "2025-03",
    "company": "中国东航",
    "origin": "TFU",
    "destination": "PKX",
    "minutes": 145,
    "aircraft": "空客 A320-232",
    "icon": "jet a320"
  },
  {
    "month": "2025-03",
    "company": "南方航空",
    "origin": "PKX",
    "destination": "CTU",
    "minutes": 175,
    "aircraft": "空客 A330-323(X)",
    "icon": "jet a330"
  },
  {
    "month": "2025-08",
    "company": "四川航空",
    "origin": "CTU",
    "destination": "CGQ",
    "minutes": 220,
    "aircraft": "空客 A321-211(SL)",
    "icon": "jet a321"
  },
  {
    "month": "2025-08",
    "company": "成都航空",
    "origin": "SHE",
    "destination": "CTU",
    "minutes": 209,
    "aircraft": "空客 A320-251(N)",
    "icon": "jet neo",
    "reportedKm": 2346,
    "seats": 180
  },
  {
    "month": "2025-10",
    "company": "四川航空",
    "origin": "CTU",
    "destination": "PVG",
    "minutes": 132,
    "aircraft": "空客 A321-231",
    "icon": "jet a321",
    "reportedKm": 1782,
    "seats": 194
  },
  {
    "month": "2025-10",
    "company": "成都航空",
    "origin": "PVG",
    "destination": "CTU",
    "minutes": 171,
    "aircraft": "空客 A320-251(N)",
    "icon": "jet neo",
    "reportedKm": 1782,
    "seats": 180
  },
  {
    "month": "2025-10",
    "company": "长龙航空",
    "origin": "CTU",
    "destination": "HGH",
    "minutes": 124,
    "aircraft": "空客 A321-251(NX)",
    "icon": "jet a321",
    "reportedKm": 1699,
    "seats": 200
  },
  {
    "month": "2025-11",
    "company": "长龙航空",
    "origin": "HGH",
    "destination": "CTU",
    "minutes": 167,
    "aircraft": "空客 A321-251(NX)",
    "icon": "jet a321",
    "reportedKm": 1699,
    "seats": 198
  },
  {
    "month": "2025-12",
    "company": "中国国航",
    "origin": "CTU",
    "destination": "PVG",
    "minutes": 127,
    "aircraft": "空客 A321-213",
    "icon": "jet a321",
    "reportedKm": 1782,
    "seats": 185,
    "trace": [
      [
        30.741,
        104.718
      ],
      [
        29.976,
        109.339
      ],
      [
        30.288,
        111.222
      ],
      [
        30.461,
        114.215
      ],
      [
        31.374,
        117.211
      ],
      [
        31.122,
        120.602
      ]
    ]
  },
  {
    "month": "2025-12",
    "company": "中国国航",
    "origin": "PVG",
    "destination": "CTU",
    "minutes": 176,
    "aircraft": "空客 A320-271(N)",
    "icon": "jet neo",
    "reportedKm": 1782,
    "seats": 158,
    "trace": [
      [
        31.124,
        120.263
      ],
      [
        30.097,
        118.222
      ],
      [
        30.125,
        111.776
      ],
      [
        29.577,
        108.566
      ],
      [
        29.934,
        106.564
      ],
      [
        30.417,
        105.95
      ]
    ]
  },
  {
    "month": "2026-01",
    "company": "越捷航空",
    "origin": "TFU",
    "destination": "HAN",
    "minutes": 96,
    "aircraft": "空客 A321-271(NX)",
    "icon": "jet a321",
    "reportedKm": 1022,
    "seats": 240,
    "trace": [
      [
        26.99,
        103.155
      ],
      [
        26.785,
        103.185
      ],
      [
        23.373,
        105.276
      ],
      [
        22.857,
        105.366
      ]
    ]
  },
  {
    "month": "2026-01",
    "company": "越捷航空",
    "origin": "HAN",
    "destination": "DAD",
    "minutes": 61,
    "aircraft": "空客 A321-271(NX)",
    "icon": "jet a321",
    "reportedKm": 606,
    "seats": 240,
    "trace": [
      [
        21.095,
        105.898
      ],
      [
        16.436,
        108.055
      ]
    ]
  },
  {
    "month": "2026-01",
    "company": "越南航空",
    "origin": "DAD",
    "destination": "SGN",
    "minutes": 63,
    "aircraft": "空客 A321-231",
    "icon": "jet a321",
    "reportedKm": 606,
    "trace": [
      [
        15.308,
        108.436
      ],
      [
        14.684,
        108.399
      ],
      [
        12.635,
        108.13
      ],
      [
        12.026,
        108.108
      ],
      [
        10.826,
        107.209
      ]
    ]
  },
  {
    "month": "2026-01",
    "company": "越捷航空",
    "origin": "SGN",
    "destination": "HKG",
    "minutes": 142,
    "aircraft": "空客 A321-271(N)",
    "icon": "jet a321",
    "reportedKm": 1495,
    "seats": 230,
    "trace": [
      [
        12.621,
        108.24
      ],
      [
        13.906,
        109.044
      ],
      [
        16.066,
        109.327
      ],
      [
        16.661,
        109.524
      ],
      [
        18.337,
        112.092
      ],
      [
        18.893,
        112.485
      ],
      [
        21.162,
        112.932
      ],
      [
        21.706,
        114.24
      ],
      [
        21.948,
        114.453
      ]
    ]
  },
  {
    "month": "2026-01",
    "company": "深圳航空",
    "origin": "HKG",
    "destination": "TFU",
    "minutes": 140,
    "aircraft": "空客 A320-214",
    "icon": "jet a320",
    "reportedKm": 1294,
    "seats": 174,
    "trace": [
      [
        22.812,
        113.746
      ],
      [
        23.34,
        113.838
      ],
      [
        24.141,
        111.531
      ],
      [
        25.341,
        109.89
      ],
      [
        26.636,
        106.752
      ],
      [
        27.605,
        105.822
      ],
      [
        27.763,
        105.388
      ],
      [
        29.208,
        104.586
      ]
    ]
  },
  {
    "month": "2026-07",
    "company": "吉祥航空",
    "origin": "TFU",
    "destination": "PVG",
    "minutes": 250,
    "via": "YYA",
    "aircraft": "空客 A320-214",
    "icon": "jet a320",
    "reportedKm": 1782,
    "seats": 164,
    "trace": [
      [
        28.948,
        105.728
      ],
      [
        29.228,
        107.835
      ],
      [
        29.476,
        111.567
      ],
      "YYA",
      [
        27.606,
        115.67
      ],
      [
        28.535,
        117.174
      ],
      [
        29.447,
        119.454
      ],
      [
        29.406,
        120.675
      ]
    ]
  },
  {
    "month": "2026-07",
    "origin": "PVG",
    "destination": "CTU",
    "company": "四川航空",
    "aircraft": "空客 A321-211(SL)",
    "icon": "jet a321",
    "reportedKm": 1782,
    "minutes": 157,
    "seats": 189,
    "trace": [
      [
        31.158,
        119.184
      ],
      [
        31.483,
        117.737
      ],
      [
        31.042,
        116.5
      ],
      [
        30.257,
        114.675
      ],
      [
        30.143,
        111.313
      ],
      [
        29.859,
        109.645
      ],
      [
        29.335,
        107.544
      ],
      [
        30.096,
        105.577
      ]
    ]
  },
  {
    "month": "2026-08",
    "company": "中国东航",
    "origin": "TFU",
    "destination": "JJN",
    "minutes": 236,
    "via": "YIH",
    "aircraft": "波音 737-89P(WL)",
    "icon": "jet b738",
    "reportedKm": 1770,
    "seats": 170,
    "trace": [
      [
        30.86,
        105.409
      ],
      [
        30.226,
        106.555
      ],
      [
        30.171,
        109.209
      ],
      "YIH",
      [
        30.208,
        111.796
      ],
      [
        30.628,
        113.41
      ],
      [
        30.65,
        114.62
      ],
      [
        29.588,
        115.558
      ],
      [
        28.221,
        115.898
      ]
    ]
  },
  {
    "month": "2026-08",
    "company": "中国东航",
    "origin": "JJN",
    "destination": "HFE",
    "minutes": 91,
    "aircraft": "中国商飞 C909",
    "icon": "jet c909",
    "reportedKm": 975,
    "seats": 90,
    "trace": [
      [
        25.271,
        118.6
      ],
      [
        26.41,
        118.016
      ],
      [
        26.762,
        118.004
      ],
      [
        29.299,
        117.264
      ],
      [
        30.735,
        117.347
      ],
      [
        31.216,
        117.263
      ],
      [
        31.684,
        117.311
      ]
    ]
  },
  {
    "month": "2026-08",
    "company": "青岛航空",
    "origin": "HFE",
    "destination": "CGQ",
    "minutes": 142,
    "aircraft": "空客 A321-271(NX)",
    "icon": "jet a321",
    "reportedKm": 1723,
    "seats": 207,
    "trace": [
      [
        31.652,
        117.511
      ],
      [
        31.693,
        118.331
      ],
      [
        34.885,
        119.505
      ],
      [
        35.325,
        120.455
      ],
      [
        36.063,
        120.472
      ],
      [
        37.466,
        120.727
      ],
      [
        38.222,
        121.431
      ],
      [
        38.521,
        122.138
      ],
      [
        39.301,
        122.974
      ],
      [
        42.082,
        124.903
      ]
    ]
  },
  {
    "month": "2026-08",
    "company": "中国联航",
    "origin": "VVO",
    "destination": "PKX",
    "minutes": 138,
    "aircraft": "波音 737-800(WL)",
    "icon": "jet b738",
    "reportedKm": 1379,
    "seats": 186,
    "trace": [
      [
        43.67,
        127.011
      ],
      [
        43.492,
        124.185
      ],
      [
        43.354,
        123.859
      ],
      [
        43.254,
        122.282
      ],
      [
        41.852,
        119.647
      ]
    ]
  },
  {
    "month": "2026-08",
    "company": "中国联航",
    "origin": "PKX",
    "destination": "TFU",
    "minutes": 144,
    "aircraft": "波音 737-800(WL)",
    "icon": "jet b738",
    "reportedKm": 1697,
    "seats": 186,
    "trace": [
      [
        38.549,
        115.566
      ],
      [
        37.976,
        113.845
      ],
      [
        35.559,
        109.181
      ],
      [
        33.298,
        108.211
      ],
      [
        32.267,
        107.052
      ],
      [
        31.171,
        106.203
      ]
    ]
  },
  {
    "month": "2026-10",
    "company": "厦门航空",
    "origin": "TFU",
    "destination": "XMN",
    "minutes": 134,
    "aircraft": "波音 737-85C(WL)",
    "icon": "jet b738",
    "reportedKm": 1911,
    "seats": 170,
    "trace": [
      [
        29.886,
        104.821
      ],
      [
        26.737,
        106.043
      ],
      [
        26.235,
        106.801
      ],
      [
        25.441,
        109.469
      ],
      [
        24.314,
        110.773
      ],
      [
        23.846,
        116.104
      ],
      [
        24.324,
        116.997
      ]
    ]
  },
  {
    "month": "2026-10",
    "company": "厦门航空",
    "origin": "XMN",
    "destination": "ICN",
    "minutes": 151,
    "aircraft": "波音 737 MAX 8",
    "icon": "jet max8",
    "reportedKm": 1641,
    "seats": 174,
    "trace": [
      [
        26.733,
        120.152
      ],
      [
        27.434,
        120.737
      ],
      [
        27.773,
        121.839
      ],
      [
        28.94,
        122.536
      ],
      [
        29.647,
        122.379
      ],
      [
        30.484,
        122.424
      ],
      [
        30.755,
        122.627
      ],
      [
        31.505,
        125.708
      ],
      [
        32.345,
        126.27
      ],
      [
        33.346,
        126.72
      ],
      [
        36.481,
        127.036
      ],
      [
        37.165,
        126.091
      ]
    ]
  },
  {
    "month": "2026-11",
    "company": "中国东航",
    "origin": "ICN",
    "destination": "YNT",
    "minutes": 65,
    "aircraft": "空客 A320-251(N)",
    "icon": "jet neo",
    "reportedKm": 466,
    "seats": 164,
    "trace": [
      [
        37.217,
        126.536
      ],
      [
        37.028,
        126.351
      ],
      [
        37.018,
        126.134
      ],
      [
        37.271,
        125.254
      ],
      [
        37.22,
        124.473
      ],
      [
        36.946,
        123.935
      ],
      [
        36.627,
        123.437
      ],
      [
        36.807,
        122.403
      ],
      [
        36.94,
        122.185
      ],
      [
        37.082,
        121.503
      ],
      [
        37.495,
        121.151
      ]
    ]
  },
  {
    "month": "2026-11",
    "company": "中国东航",
    "origin": "YNT",
    "destination": "TFU",
    "minutes": 183,
    "aircraft": "空客 A320-251(N)",
    "icon": "jet neo",
    "reportedKm": 1882,
    "seats": 164,
    "trace": [
      [
        37.394,
        120.292
      ],
      [
        37.249,
        118.705
      ],
      [
        37.04,
        117.41
      ],
      [
        36.183,
        115.121
      ],
      [
        34.589,
        111.986
      ],
      [
        33.468,
        109.877
      ],
      [
        33.23,
        108.843
      ],
      [
        32.6,
        107.704
      ],
      [
        30.676,
        105.154
      ]
    ]
  }
];
