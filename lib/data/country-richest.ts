/** Top 20 richest people per country (fewer where the country has fewer
 *  billionaires), Forbes World's Billionaires 2026 (1 March 2026),
 *  by country of citizenship. Worth = US$ billions, Forbes estimate.
 *  Covers every country listed in any wealth tier on /networth.
 *  Generated from the Forbes list API; do not hand-edit. */
export type RichPerson = { name: string; worth: number; rank: number; source: string; photo: string };
export const COUNTRY_RICHEST: Record<string, RichPerson[]> = {
 "us": [
  {
   "name": "Elon Musk",
   "worth": 839.0,
   "rank": 1,
   "source": "Tesla, SpaceX",
   "photo": "https://specials-images.forbesimg.com/imageserve/62d700cd6094d2c180f269b9/416x416.jpg?background=000000&cropX1=0&cropX2=959&cropY1=0&cropY2=959"
  },
  {
   "name": "Larry Page",
   "worth": 257.0,
   "rank": 2,
   "source": "Google",
   "photo": "//specials-images.forbesimg.com/imageserve/5c76bcaaa7ea43100043c836/416x416.jpg?background=000000&cropX1=227&cropX2=2022&cropY1=22&cropY2=1817"
  },
  {
   "name": "Sergey Brin",
   "worth": 237.0,
   "rank": 3,
   "source": "Google",
   "photo": "//specials-images.forbesimg.com/imageserve/5c7d7c254bbe6f78090d831f/416x416.jpg?background=000000&cropX1=475&cropX2=2887&cropY1=168&cropY2=2582"
  },
  {
   "name": "Jeff Bezos",
   "worth": 224.0,
   "rank": 4,
   "source": "Amazon",
   "photo": "https://specials-images.forbesimg.com/imageserve/67531eb2b5f7c9e191f632d7/416x416.jpg?background=000000&cropX1=316&cropX2=1027&cropY1=125&cropY2=838"
  },
  {
   "name": "Mark Zuckerberg",
   "worth": 222.0,
   "rank": 5,
   "source": "Facebook",
   "photo": "//specials-images.forbesimg.com/imageserve/5c76b7d331358e35dd2773a9/416x416.jpg?background=000000&cropX1=0&cropX2=4401&cropY1=0&cropY2=4401"
  },
  {
   "name": "Larry Ellison",
   "worth": 190.0,
   "rank": 6,
   "source": "Oracle",
   "photo": "//specials-images.forbesimg.com/imageserve/5e8b62cfc095010007bffea0/416x416.jpg?background=000000&cropX1=0&cropX2=4529&cropY1=652&cropY2=5184"
  },
  {
   "name": "Jensen Huang",
   "worth": 154.0,
   "rank": 8,
   "source": "Semiconductors",
   "photo": "https://specials-images.forbesimg.com/imageserve/68750a2d250de42ce7c5301b/416x416.jpg?background=000000&cropX1=832&cropX2=2632&cropY1=152&cropY2=1951"
  },
  {
   "name": "Warren Buffett",
   "worth": 149.0,
   "rank": 9,
   "source": "Berkshire Hathaway",
   "photo": "//specials-images.forbesimg.com/imageserve/5babb7f1a7ea4342a948b79a/416x416.jpg?background=000000&cropX1=748&cropX2=3075&cropY1=1753&cropY2=4082"
  },
  {
   "name": "Rob Walton & family",
   "worth": 146.0,
   "rank": 11,
   "source": "Walmart",
   "photo": "//specials-images.forbesimg.com/imageserve/59d50a9e4bbe6f37dd9ff712/416x416.jpg?background=000000&cropX1=244&cropX2=1841&cropY1=60&cropY2=1658"
  },
  {
   "name": "Jim Walton & family",
   "worth": 143.0,
   "rank": 12,
   "source": "Walmart",
   "photo": "//specials-images.forbesimg.com/imageserve/5c7ef2fea7ea434b351bca5a/416x416.jpg?background=000000&cropX1=49&cropX2=934&cropY1=65&cropY2=951"
  },
  {
   "name": "Michael Dell",
   "worth": 141.0,
   "rank": 13,
   "source": "Dell Technologies",
   "photo": "https://specials-images.forbesimg.com/imageserve/615c93f9da61f2ff5b9ecf9b/416x416.jpg?background=000000&cropX1=0&cropX2=1678&cropY1=118&cropY2=1797"
  },
  {
   "name": "Alice Walton",
   "worth": 134.0,
   "rank": 14,
   "source": "Walmart",
   "photo": "//specials-images.forbesimg.com/imageserve/5c7ef270a7ea434b351bca52/416x416.jpg?background=000000&cropX1=232&cropX2=998&cropY1=222&cropY2=988"
  },
  {
   "name": "Steve Ballmer",
   "worth": 126.0,
   "rank": 15,
   "source": "Microsoft",
   "photo": "//specials-images.forbesimg.com/imageserve/59d50c47a7ea436b47b36d66/416x416.jpg?background=000000&cropX1=553&cropX2=2940&cropY1=322&cropY2=2708"
  },
  {
   "name": "Michael Bloomberg",
   "worth": 109.0,
   "rank": 18,
   "source": "Bloomberg LP",
   "photo": "//specials-images.forbesimg.com/imageserve/5c76b4104bbe6f24ad99c35d/416x416.jpg?background=000000&cropX1=165&cropX2=5613&cropY1=321&cropY2=5769"
  },
  {
   "name": "Bill Gates",
   "worth": 108.0,
   "rank": 19,
   "source": "Microsoft",
   "photo": "https://specials-images.forbesimg.com/imageserve/62d599ede3ff49f348f9b9b4/416x416.jpg?background=000000&cropX1=155&cropX2=976&cropY1=340&cropY2=1161"
  },
  {
   "name": "Thomas Peterffy",
   "worth": 82.9,
   "rank": 23,
   "source": "Discount brokerage",
   "photo": "//specials-images.forbesimg.com/imageserve/5d8a5c6218444200084e6532/416x416.jpg?background=000000&cropX1=466&cropX2=1132&cropY1=297&cropY2=962"
  },
  {
   "name": "Julia Koch & family",
   "worth": 81.2,
   "rank": 24,
   "source": "Koch, Inc.",
   "photo": "https://specials-images.forbesimg.com/imageserve/6601ce61b79552a97c9e786c/416x416.jpg?background=000000&cropX1=0&cropX2=2583&cropY1=522&cropY2=3106"
  },
  {
   "name": "Charles Koch & family",
   "worth": 73.8,
   "rank": 25,
   "source": "Koch, Inc.",
   "photo": "https://specials-images.forbesimg.com/imageserve/615c94bd2aac2936a52682d1/416x416.jpg?background=000000&cropX1=286&cropX2=848&cropY1=110&cropY2=672"
  },
  {
   "name": "Jeff Yass",
   "worth": 67.4,
   "rank": 28,
   "source": "Trading, investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/60649a21472ae5b09dad20b1/416x416.jpg?background=000000&cropX1=3&cropX2=819&cropY1=0&cropY2=816"
  },
  {
   "name": "Ken Griffin",
   "worth": 49.8,
   "rank": 37,
   "source": "Hedge funds",
   "photo": "https://specials-images.forbesimg.com/imageserve/6247575a5af6af682d503f2f/416x416.jpg?background=000000&cropX1=0&cropX2=1966&cropY1=0&cropY2=1966"
  }
 ],
 "cn": [
  {
   "name": "Zhang Yiming",
   "worth": 69.3,
   "rank": 26,
   "source": "TikTok",
   "photo": "https://specials-images.forbesimg.com/imageserve/618e91e427fcd6441f93c0c6/416x416.jpg?background=000000&cropX1=227&cropX2=1294&cropY1=14&cropY2=1080"
  },
  {
   "name": "Zhong Shanshan",
   "worth": 68.1,
   "rank": 27,
   "source": "Beverages, pharmaceuticals",
   "photo": "https://specials-images.forbesimg.com/imageserve/60380e390357bc1fbfc0bc32/416x416.jpg?background=000000&cropX1=116&cropX2=1327&cropY1=201&cropY2=1413"
  },
  {
   "name": "Ma Huateng",
   "worth": 53.8,
   "rank": 33,
   "source": "Online games",
   "photo": "https://specials-images.forbesimg.com/imageserve/605e23c0f0986f688fbd3e15/416x416.jpg?background=000000&cropX1=0&cropX2=1080&cropY1=0&cropY2=1080"
  },
  {
   "name": "William Ding",
   "worth": 37.9,
   "rank": 55,
   "source": "Online games",
   "photo": "https://specials-images.forbesimg.com/imageserve/65496210455fdb2807b461fc/416x416.jpg?background=000000&cropX1=376&cropX2=1713&cropY1=341&cropY2=1679"
  },
  {
   "name": "Colin Huang",
   "worth": 36.6,
   "rank": 58,
   "source": "E-commerce",
   "photo": "https://specials-images.forbesimg.com/imageserve/5dc0500b3195ed0007eab3f7/416x416.jpg?background=000000&cropX1=1059&cropX2=3699&cropY1=45&cropY2=2683"
  },
  {
   "name": "He Xiangjian & family",
   "worth": 33.2,
   "rank": 63,
   "source": "Home appliances",
   "photo": "https://specials-images.forbesimg.com/imageserve/5f88aa3c6e0f7a6ca036fc64/416x416.jpg?background=000000&cropX1=1462&cropX2=2567&cropY1=1200&cropY2=2305"
  },
  {
   "name": "Zheng Shuliang & family",
   "worth": 33.2,
   "rank": 63,
   "source": "Aluminum products",
   "photo": "https://specials-images.forbesimg.com/imageserve/6724f9cdf203631b720a86fe/416x416.jpg?background=000000&cropX1=2&cropX2=800&cropY1=1&cropY2=799"
  },
  {
   "name": "Jack Ma",
   "worth": 29.1,
   "rank": 83,
   "source": "E-commerce",
   "photo": "https://specials-images.forbesimg.com/imageserve/69023fd7dbc29e6c2ee6b085/416x416.jpg?background=000000&cropX1=151&cropX2=1610&cropY1=279&cropY2=1737"
  },
  {
   "name": "Lei Jun",
   "worth": 27.9,
   "rank": 90,
   "source": "Smartphones, automobiles",
   "photo": "https://specials-images.forbesimg.com/imageserve/6aeb4b249cbb97a405694342/416x416.jpg?background=000000&cropX1=671&cropX2=1272&cropY1=246&cropY2=848"
  },
  {
   "name": "Yu Yong",
   "worth": 25.4,
   "rank": 103,
   "source": "Mining",
   "photo": "https://specials-images.forbesimg.com/imageserve/6724fbb693c9f0eb0822547c/416x416.jpg?background=000000&cropX1=2&cropX2=797&cropY1=5&cropY2=800"
  },
  {
   "name": "Huang Shilin",
   "worth": 24.4,
   "rank": 105,
   "source": "Batteries",
   "photo": "https://specials-images.forbesimg.com/imageserve/6724f66a677dfa37e85e605f/416x416.jpg?background=000000&cropX1=2&cropX2=800&cropY1=2&cropY2=800"
  },
  {
   "name": "Wang Chuanfu",
   "worth": 21.5,
   "rank": 116,
   "source": "Batteries, automobiles",
   "photo": "https://specials-images.forbesimg.com/imageserve/6902404b2ffc12e03e0d702e/416x416.jpg?background=000000&cropX1=201&cropX2=1643&cropY1=58&cropY2=1500"
  },
  {
   "name": "Qin Yinglin",
   "worth": 20.8,
   "rank": 121,
   "source": "Pig breeding",
   "photo": "https://specials-images.forbesimg.com/imageserve/6aeb4d7a1d38561eac0634a4/416x416.jpg?background=000000&cropX1=559&cropX2=1499&cropY1=0&cropY2=939"
  },
  {
   "name": "Chen Tianshi",
   "worth": 20.7,
   "rank": 123,
   "source": "Semiconductors",
   "photo": "https://specials-images.forbesimg.com/imageserve/690240ad85f168b25a40e248/416x416.jpg?background=000000&cropX1=316&cropX2=1020&cropY1=54&cropY2=758"
  },
  {
   "name": "Dang Yanbao",
   "worth": 20.7,
   "rank": 123,
   "source": "Coal",
   "photo": "https://specials-images.forbesimg.com/imageserve/6182bfc1fb85e417104d179a/416x416.jpg?background=000000&cropX1=1515&cropX2=2926&cropY1=166&cropY2=1576"
  },
  {
   "name": "Chen Jianhua",
   "worth": 19.3,
   "rank": 143,
   "source": "Chemicals",
   "photo": "https://specials-images.forbesimg.com/imageserve/6050f48ca1ab099ed6e290cc/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  },
  {
   "name": "Eric Li",
   "worth": 18.7,
   "rank": 151,
   "source": "Automobiles",
   "photo": "https://specials-images.forbesimg.com/imageserve/69024198a0a2a4f9d2933da7/416x416.jpg?background=000000&cropX1=129&cropX2=1047&cropY1=7&cropY2=925"
  },
  {
   "name": "Zhong Huijuan",
   "worth": 18.7,
   "rank": 151,
   "source": "Pharmaceuticals",
   "photo": "//specials-images.forbesimg.com/imageserve/5e9f5b3df0b8cf0006295fec/416x416.jpg?background=000000&cropX1=1080&cropX2=1674&cropY1=936&cropY2=1530"
  },
  {
   "name": "Wang Ning & family",
   "worth": 18.4,
   "rank": 153,
   "source": "Toys",
   "photo": "https://specials-images.forbesimg.com/imageserve/606c82db99e962b0d731e4a3/416x416.jpg?background=000000&cropX1=585&cropX2=2019&cropY1=265&cropY2=1700"
  },
  {
   "name": "Lu Xiangyang",
   "worth": 17.0,
   "rank": 169,
   "source": "Automobiles, batteries",
   "photo": "https://specials-images.forbesimg.com/imageserve/6050f48ca1ab099ed6e290cc/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  }
 ],
 "jp": [
  {
   "name": "Tadashi Yanai & family",
   "worth": 61.8,
   "rank": 32,
   "source": "Fashion retail",
   "photo": "https://specials-images.forbesimg.com/imageserve/6a270dc0b83c3d14714e1f9e/416x416.jpg?background=000000&cropX1=1405&cropX2=3346&cropY1=84&cropY2=2024"
  },
  {
   "name": "Masayoshi Son",
   "worth": 51.5,
   "rank": 36,
   "source": "Telecom, Investments",
   "photo": "//specials-images.forbesimg.com/imageserve/5e8b632801879f000703e485/416x416.jpg?background=000000&cropX1=0&cropX2=4500&cropY1=833&cropY2=5330"
  },
  {
   "name": "Takemitsu Takizaki",
   "worth": 20.3,
   "rank": 128,
   "source": "Sensors",
   "photo": "//specials-images.forbesimg.com/imageserve/5eaa4141ed706b0007e62bd7/416x416.jpg?background=000000&cropX1=1310&cropX2=2754&cropY1=224&cropY2=1667"
  },
  {
   "name": "Yasumitsu Shigeta",
   "worth": 7.0,
   "rank": 567,
   "source": "Mobile phone retailer",
   "photo": "//specials-images.forbesimg.com/imageserve/5ea6e308be3b7600063987a7/416x416.jpg?background=000000&cropX1=893&cropX2=1720&cropY1=109&cropY2=935"
  },
  {
   "name": "Takao Yasuda",
   "worth": 5.8,
   "rank": 720,
   "source": "Retail",
   "photo": "https://specials-images.forbesimg.com/imageserve/6470cf2b0a8be109c19d86b2/416x416.jpg?background=000000&cropX1=1135&cropX2=1924&cropY1=333&cropY2=1122"
  },
  {
   "name": "Akira Mori & family",
   "worth": 5.1,
   "rank": 837,
   "source": "Real estate",
   "photo": "//specials-images.forbesimg.com/imageserve/5a7fadfb4bbe6f2652f53485/416x416.jpg?background=000000&cropX1=217&cropX2=2212&cropY1=0&cropY2=1995"
  },
  {
   "name": "Takahisa Takahara",
   "worth": 4.2,
   "rank": 1011,
   "source": "Personal care goods",
   "photo": "https://specials-images.forbesimg.com/imageserve/6470ce1407a56c6c2c03a6f8/416x416.jpg?background=000000&cropX1=254&cropX2=1369&cropY1=546&cropY2=1661"
  },
  {
   "name": "Kentaro Ogawa",
   "worth": 4.0,
   "rank": 1074,
   "source": "Restaurants",
   "photo": "//specials-images.forbesimg.com/imageserve/5ea6e780f2e611000641c2e0/416x416.jpg?background=000000&cropX1=329&cropX2=2103&cropY1=381&cropY2=2155"
  },
  {
   "name": "Hiroshi Mikitani",
   "worth": 3.9,
   "rank": 1108,
   "source": "Online retail",
   "photo": "https://specials-images.forbesimg.com/imageserve/683dc7c62c5b401ae09ec4ce/416x416.jpg?background=000000&cropX1=1389&cropX2=2542&cropY1=5&cropY2=1158"
  },
  {
   "name": "Masahiro Miki",
   "worth": 3.7,
   "rank": 1163,
   "source": "Shoes",
   "photo": "//specials-images.forbesimg.com/imageserve/4b326a448b4132675e2cb6e3202fa061/416x416.jpg?background=000000&cropX1=0&cropX2=372&cropY1=2&cropY2=374"
  },
  {
   "name": "Yoshiko Mori",
   "worth": 3.5,
   "rank": 1223,
   "source": "Real estate",
   "photo": "//specials-images.forbesimg.com/imageserve/5ca6813f31358e76a32f7d32/416x416.jpg?background=000000&cropX1=2098&cropX2=4007&cropY1=1776&cropY2=3684"
  },
  {
   "name": "Kagemasa Kozuki",
   "worth": 3.4,
   "rank": 1251,
   "source": "Video games",
   "photo": "https://specials-images.forbesimg.com/imageserve/683dc88101403700a41237bf/416x416.jpg?background=000000&cropX1=449&cropX2=1322&cropY1=151&cropY2=1024"
  },
  {
   "name": "Masahiro Noda",
   "worth": 3.4,
   "rank": 1251,
   "source": "Software",
   "photo": "//specials-images.forbesimg.com/imageserve/5e76e18b10380d0006fbb8d3/416x416.jpg?background=000000&cropX1=206&cropX2=797&cropY1=58&cropY2=648"
  },
  {
   "name": "Yuji Otsuka",
   "worth": 3.2,
   "rank": 1325,
   "source": "Copy machines, software",
   "photo": ""
  },
  {
   "name": "Masaaki Arai",
   "worth": 3.1,
   "rank": 1376,
   "source": "Real estate",
   "photo": "https://specials-images.forbesimg.com/imageserve/683dc99afa96ead8ed79c5b2/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  },
  {
   "name": "Akio Nitori",
   "worth": 2.9,
   "rank": 1440,
   "source": "Home furnishings",
   "photo": "https://specials-images.forbesimg.com/imageserve/6a270c1ddca6f364c5537cd6/416x416.jpg?background=000000&cropX1=1202&cropX2=2320&cropY1=47&cropY2=1165"
  },
  {
   "name": "Shigenobu Nagamori",
   "worth": 2.5,
   "rank": 1676,
   "source": "Motors",
   "photo": "https://specials-images.forbesimg.com/imageserve/66560b25b150172000f44a93/416x416.jpg?background=000000&cropX1=140&cropX2=1033&cropY1=113&cropY2=1008"
  },
  {
   "name": "Hisao Nagata",
   "worth": 2.3,
   "rank": 1834,
   "source": "Retail",
   "photo": "https://specials-images.forbesimg.com/imageserve/683dd6ca91a0174946bfafe6/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  },
  {
   "name": "Katsumi Tada",
   "worth": 2.3,
   "rank": 1834,
   "source": "Real estate",
   "photo": "//specials-images.forbesimg.com/imageserve/10c5ecbe5c4b5ce4febd3e3afc9a5196/416x416.jpg?background=000000&cropX1=0&cropX2=372&cropY1=46&cropY2=418"
  },
  {
   "name": "Hiroshi Ishibashi",
   "worth": 2.2,
   "rank": 1913,
   "source": "Tires",
   "photo": "//specials-images.forbesimg.com/imageserve/551ad26fe4b0ffa93fd26764/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=48&cropY2=792"
  }
 ],
 "de": [
  {
   "name": "Dieter Schwarz",
   "worth": 67.2,
   "rank": 29,
   "source": "Retail",
   "photo": "https://specials-images.forbesimg.com/imageserve/6050f48ca1ab099ed6e290cc/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  },
  {
   "name": "Klaus-Michael Kuehne",
   "worth": 41.9,
   "rank": 47,
   "source": "Shipping",
   "photo": "//specials-images.forbesimg.com/imageserve/5e762e4fc7b02d000666c89b/416x416.jpg?background=000000&cropX1=792&cropX2=4141&cropY1=0&cropY2=3347"
  },
  {
   "name": "Stefan Quandt",
   "worth": 30.1,
   "rank": 75,
   "source": "BMW",
   "photo": "https://specials-images.forbesimg.com/imageserve/f257c2f96ce1171be43e685e6d8f9fa3/416x416.jpg?background=000000&cropX1=124&cropX2=725&cropY1=92&cropY2=693"
  },
  {
   "name": "Reinhold Wuerth & family",
   "worth": 30.1,
   "rank": 75,
   "source": "Fasteners",
   "photo": "//specials-images.forbesimg.com/imageserve/5e76350710380d0006fbadf8/416x416.jpg?background=000000&cropX1=2132&cropX2=5568&cropY1=0&cropY2=3434"
  },
  {
   "name": "Susanne Klatten",
   "worth": 29.7,
   "rank": 79,
   "source": "BMW, pharmaceuticals",
   "photo": "https://specials-images.forbesimg.com/imageserve/605e281e4f49584f571c9c42/416x416.jpg?background=000000&cropX1=0&cropX2=1080&cropY1=0&cropY2=1080"
  },
  {
   "name": "Andreas von Bechtolsheim & family",
   "worth": 27.9,
   "rank": 90,
   "source": "Google",
   "photo": "//specials-images.forbesimg.com/imageserve/5e761636d8e1ae0007b718e0/416x416.jpg?background=000000&cropX1=240&cropX2=1726&cropY1=407&cropY2=1894"
  },
  {
   "name": "Georg Schaeffler",
   "worth": 19.2,
   "rank": 144,
   "source": "Auto parts",
   "photo": "//specials-images.forbesimg.com/imageserve/5e762609c7b02d000666c810/416x416.jpg?background=000000&cropX1=605&cropX2=1884&cropY1=0&cropY2=1279"
  },
  {
   "name": "Karl Albrecht Jr. & family",
   "worth": 19.1,
   "rank": 146,
   "source": "Supermarkets",
   "photo": "https://specials-images.forbesimg.com/imageserve/6050f48ca1ab099ed6e290cc/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  },
  {
   "name": "Beate Heister",
   "worth": 19.1,
   "rank": 146,
   "source": "Supermarkets",
   "photo": ""
  },
  {
   "name": "Ludwig Merckle",
   "worth": 18.3,
   "rank": 156,
   "source": "Pharmaceuticals",
   "photo": "//specials-images.forbesimg.com/imageserve/58a1dd824bbe6f0e5586a942/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=256&cropY2=1000"
  },
  {
   "name": "Theo Albrecht, Jr. & family",
   "worth": 18.0,
   "rank": 158,
   "source": "Aldi, Trader Joe's",
   "photo": "https://specials-images.forbesimg.com/imageserve/6050f48ca1ab099ed6e290cc/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  },
  {
   "name": "Friedhelm Loh",
   "worth": 15.5,
   "rank": 186,
   "source": "Manufacturing",
   "photo": "//specials-images.forbesimg.com/imageserve/5e76256710380d0006fbacf3/416x416.jpg?background=000000&cropX1=359&cropX2=1453&cropY1=0&cropY2=1092"
  },
  {
   "name": "Hasso Plattner & family",
   "worth": 13.8,
   "rank": 210,
   "source": "Software",
   "photo": "//specials-images.forbesimg.com/imageserve/5e762726d8e1ae0007b71a6b/416x416.jpg?background=000000&cropX1=1757&cropX2=3583&cropY1=0&cropY2=1827"
  },
  {
   "name": "Francine von Finck & family",
   "worth": 12.3,
   "rank": 245,
   "source": "Investments",
   "photo": ""
  },
  {
   "name": "Andreas Struengmann & family",
   "worth": 12.0,
   "rank": 255,
   "source": "Pharmaceuticals",
   "photo": "//specials-images.forbesimg.com/imageserve/6a78176d9c8ceafa3994533f92281f82/416x416.jpg?background=000000&cropX1=61&cropX2=553&cropY1=4&cropY2=496"
  },
  {
   "name": "Thomas Struengmann & family",
   "worth": 12.0,
   "rank": 255,
   "source": "Pharmaceuticals",
   "photo": "//specials-images.forbesimg.com/imageserve/5a7e557831358e4955ad137a/416x416.jpg?background=000000&cropX1=0&cropX2=2573&cropY1=5&cropY2=2580"
  },
  {
   "name": "Nadia Thiele & family",
   "worth": 11.9,
   "rank": 260,
   "source": "Investments",
   "photo": ""
  },
  {
   "name": "Theo Mueller",
   "worth": 10.4,
   "rank": 313,
   "source": "Dairy",
   "photo": "//specials-images.forbesimg.com/imageserve/56c9c404e4b062f6b59a2a66/416x416.jpg?background=000000&cropX1=45&cropX2=601&cropY1=29&cropY2=585"
  },
  {
   "name": "Alexandra Schoerghuber & family",
   "worth": 9.1,
   "rank": 383,
   "source": "Real estate",
   "photo": "//specials-images.forbesimg.com/imageserve/5e76149cc7b02d000666c682/416x416.jpg?background=000000&cropX1=0&cropX2=1878&cropY1=139&cropY2=2017"
  },
  {
   "name": "Michael Herz",
   "worth": 8.1,
   "rank": 444,
   "source": "Coffee",
   "photo": "https://specials-images.forbesimg.com/imageserve/6050f48ca1ab099ed6e290cc/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  }
 ],
 "gb": [
  {
   "name": "Michael Platt",
   "worth": 20.9,
   "rank": 120,
   "source": "Hedge funds",
   "photo": "https://specials-images.forbesimg.com/imageserve/5c726aa34bbe6f51818abcd5/416x416.jpg?background=000000&cropX1=1450&cropX2=3510&cropY1=309&cropY2=2368"
  },
  {
   "name": "Nik Storonsky",
   "worth": 18.8,
   "rank": 150,
   "source": "Fintech",
   "photo": "//specials-images.forbesimg.com/imageserve/5e7781e910380d0006fbbec0/416x416.jpg?background=000000&cropX1=565&cropX2=3221&cropY1=11&cropY2=2667"
  },
  {
   "name": "James Ratcliffe",
   "worth": 18.4,
   "rank": 153,
   "source": "Chemicals",
   "photo": "https://specials-images.forbesimg.com/imageserve/5c726a0f31358e35dd2701e3/416x416.jpg?background=000000&cropX1=715&cropX2=2215&cropY1=115&cropY2=1614"
  },
  {
   "name": "James Dyson",
   "worth": 15.0,
   "rank": 193,
   "source": "Vacuums",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77f331d8e1ae0007b738e9/416x416.jpg?background=000000&cropX1=477&cropX2=2227&cropY1=59&cropY2=1808"
  },
  {
   "name": "Dmitri Bukhman",
   "worth": 13.6,
   "rank": 216,
   "source": "Online games",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77f0e6c7b02d000666e1b2/416x416.jpg?background=000000&cropX1=64&cropX2=671&cropY1=19&cropY2=626"
  },
  {
   "name": "Igor Bukhman",
   "worth": 13.6,
   "rank": 216,
   "source": "Online games",
   "photo": "https://specials-images.forbesimg.com/imageserve/62475447958a861c14859098/416x416.jpg?background=000000&cropX1=0&cropX2=1743&cropY1=0&cropY2=1743"
  },
  {
   "name": "David Reuben",
   "worth": 13.3,
   "rank": 223,
   "source": "Investments, real estate",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77ef2bc7b02d000666e18c/416x416.jpg?background=000000&cropX1=67&cropX2=1744&cropY1=3&cropY2=1680"
  },
  {
   "name": "Simon Reuben",
   "worth": 13.3,
   "rank": 223,
   "source": "Real estate, investments",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77f9a510380d0006fbc995/416x416.jpg?background=000000&cropX1=922&cropX2=2645&cropY1=72&cropY2=1796"
  },
  {
   "name": "Alexander Gerko",
   "worth": 12.0,
   "rank": 255,
   "source": "Trading",
   "photo": ""
  },
  {
   "name": "Christopher Hohn",
   "worth": 11.8,
   "rank": 262,
   "source": "Hedge funds",
   "photo": "//specials-images.forbesimg.com/imageserve/5c7273624bbe6f51818abd52/416x416.jpg?background=000000&cropX1=263&cropX2=1878&cropY1=304&cropY2=1921"
  },
  {
   "name": "Anthony Bamford & family",
   "worth": 10.0,
   "rank": 341,
   "source": "Construction equipment",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77eb8e10380d0006fbc8c3/416x416.jpg?background=000000&cropX1=18&cropX2=210&cropY1=5&cropY2=197"
  },
  {
   "name": "Denise Coates",
   "worth": 8.1,
   "rank": 444,
   "source": "Online gambling",
   "photo": "//specials-images.forbesimg.com/imageserve/5a8157de4bbe6f2652f547d0/416x416.jpg?background=000000&cropX1=360&cropX2=1255&cropY1=134&cropY2=1029"
  },
  {
   "name": "Joe Lewis",
   "worth": 7.0,
   "rank": 567,
   "source": "Investments",
   "photo": "//specials-images.forbesimg.com/imageserve/2d5e4df45e57233fed043051652af0b8/416x416.jpg?background=000000&cropX1=124&cropX2=2188&cropY1=0&cropY2=2066"
  },
  {
   "name": "Clive Calder",
   "worth": 6.9,
   "rank": 588,
   "source": "Record label",
   "photo": "//specials-images.forbesimg.com/imageserve/5c726e2131358e35dd270216/416x416.jpg?background=000000&cropX1=159&cropX2=978&cropY1=59&cropY2=878"
  },
  {
   "name": "Andrew Currie",
   "worth": 6.1,
   "rank": 684,
   "source": "Chemicals",
   "photo": "//specials-images.forbesimg.com/imageserve/58a0ae994bbe6f0e55869b78/416x416.jpg?background=000000&cropX1=2&cropX2=744&cropY1=24&cropY2=767"
  },
  {
   "name": "Tom Morris",
   "worth": 6.1,
   "rank": 684,
   "source": "Retail",
   "photo": ""
  },
  {
   "name": "John Reece",
   "worth": 6.1,
   "rank": 684,
   "source": "Chemicals",
   "photo": "//specials-images.forbesimg.com/imageserve/58a0baa54bbe6f0e55869bfa/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=77&cropY2=821"
  },
  {
   "name": "Michael Ashley",
   "worth": 5.7,
   "rank": 730,
   "source": "Sports retailing",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77f678c7b02d000666e20c/416x416.jpg?background=000000&cropX1=241&cropX2=1618&cropY1=37&cropY2=1413"
  },
  {
   "name": "Ian Livingstone",
   "worth": 5.3,
   "rank": 806,
   "source": "Real estate",
   "photo": ""
  },
  {
   "name": "Richard Livingstone",
   "worth": 5.3,
   "rank": 806,
   "source": "Real estate",
   "photo": ""
  }
 ],
 "fr": [
  {
   "name": "Bernard Arnault & family",
   "worth": 171.0,
   "rank": 7,
   "source": "LVMH",
   "photo": "//specials-images.forbesimg.com/imageserve/5dc05518ca425400079c659f/416x416.jpg?background=000000&cropX1=0&cropX2=4000&cropY1=1209&cropY2=5212"
  },
  {
   "name": "Francoise Bettencourt Meyers & family",
   "worth": 100.0,
   "rank": 20,
   "source": "L'Oréal",
   "photo": "https://specials-images.forbesimg.com/imageserve/605e26e3c65f7c2596bd3e15/416x416.jpg?background=000000&cropX1=0&cropX2=1080&cropY1=0&cropY2=1080"
  },
  {
   "name": "Alain Wertheimer",
   "worth": 39.4,
   "rank": 49,
   "source": "Chanel",
   "photo": "https://specials-images.forbesimg.com/imageserve/645d0add2a0a83a54a9aa149/416x416.jpg?background=000000&cropX1=0&cropX2=2730&cropY1=100&cropY2=2831"
  },
  {
   "name": "Gerard Wertheimer",
   "worth": 39.4,
   "rank": 49,
   "source": "Chanel",
   "photo": "https://specials-images.forbesimg.com/imageserve/645d02e2c7d39022642796dd/416x416.jpg?background=000000&cropX1=1150&cropX2=4216&cropY1=0&cropY2=3068"
  },
  {
   "name": "François Pinault & family",
   "worth": 29.5,
   "rank": 81,
   "source": "Luxury goods",
   "photo": "//specials-images.forbesimg.com/imageserve/5f1eeca8e77f92a058fb1a81/416x416.jpg?background=000000&cropX1=1806&cropX2=3901&cropY1=36&cropY2=2133"
  },
  {
   "name": "Emmanuel Besnier",
   "worth": 28.3,
   "rank": 88,
   "source": "Cheese",
   "photo": "https://specials-images.forbesimg.com/imageserve/5e759e31c7b02d000666c445/416x416.jpg?background=000000&cropX1=283&cropX2=1696&cropY1=1002&cropY2=2414"
  },
  {
   "name": "Xavier Niel & family",
   "worth": 14.6,
   "rank": 197,
   "source": "Internet, telecom",
   "photo": "//specials-images.forbesimg.com/imageserve/5e75a6c2d8e1ae0007b716d8/416x416.jpg?background=000000&cropX1=1022&cropX2=3225&cropY1=122&cropY2=2324"
  },
  {
   "name": "Carrie Perrodo & family",
   "worth": 10.2,
   "rank": 323,
   "source": "Oil",
   "photo": "//specials-images.forbesimg.com/imageserve/5ed4563bce65aef57ded29dc3a87eea7/416x416.jpg?background=000000&cropX1=2&cropX2=709&cropY1=5&cropY2=712"
  },
  {
   "name": "Jean-Michel Besnier",
   "worth": 9.9,
   "rank": 346,
   "source": "Cheese",
   "photo": "//specials-images.forbesimg.com/imageserve/5a953ea1a7ea434a0c275f32/416x416.jpg?background=000000&cropX1=756&cropX2=2664&cropY1=0&cropY2=1906"
  },
  {
   "name": "Marie Besnier Beauvalot",
   "worth": 9.9,
   "rank": 346,
   "source": "Cheese",
   "photo": ""
  },
  {
   "name": "Vincent Bolloré & family",
   "worth": 9.8,
   "rank": 353,
   "source": "Investments",
   "photo": "//specials-images.forbesimg.com/imageserve/5e75a67c10380d0006fbaa27/416x416.jpg?background=000000&cropX1=71&cropX2=963&cropY1=65&cropY2=958"
  },
  {
   "name": "Laurent Dassault",
   "worth": 9.0,
   "rank": 392,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5e75a0c1d8e1ae0007b716a3/416x416.jpg?background=000000&cropX1=1483&cropX2=4389&cropY1=26&cropY2=2930"
  },
  {
   "name": "Thierry Dassault",
   "worth": 9.0,
   "rank": 392,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5e75a62ac7b02d000666c473/416x416.jpg?background=000000&cropX1=0&cropX2=3712&cropY1=382&cropY2=4097"
  },
  {
   "name": "Marie-Hélène Habert-Dassault",
   "worth": 9.0,
   "rank": 392,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5c6f874da7ea431000431feb/416x416.jpg?background=000000&cropX1=116&cropX2=628&cropY1=96&cropY2=609"
  },
  {
   "name": "Patrick Drahi",
   "worth": 8.4,
   "rank": 422,
   "source": "Telecom",
   "photo": "//specials-images.forbesimg.com/imageserve/5e75a44c10380d0006fbaa17/416x416.jpg?background=000000&cropX1=860&cropX2=2080&cropY1=61&cropY2=1280"
  },
  {
   "name": "Jacques Saadé, Jr.",
   "worth": 7.9,
   "rank": 461,
   "source": "Shipping",
   "photo": ""
  },
  {
   "name": "Rodolphe Saadé",
   "worth": 7.9,
   "rank": 461,
   "source": "Shipping",
   "photo": "//specials-images.forbesimg.com/imageserve/5e75a5ce10380d0006fbaa1b/416x416.jpg?background=000000&cropX1=249&cropX2=1628&cropY1=16&cropY2=1394"
  },
  {
   "name": "Tanya Saadé Zeenny",
   "worth": 7.9,
   "rank": 461,
   "source": "Shipping",
   "photo": ""
  },
  {
   "name": "Alain Merieux & family",
   "worth": 7.3,
   "rank": 528,
   "source": "Pharmaceuticals",
   "photo": "//specials-images.forbesimg.com/imageserve/5e75984410380d0006fba986/416x416.jpg?background=000000&cropX1=1530&cropX2=3561&cropY1=296&cropY2=2326"
  },
  {
   "name": "Mohed Altrad",
   "worth": 6.7,
   "rank": 612,
   "source": "Scaffolding, cement mixers",
   "photo": "//specials-images.forbesimg.com/imageserve/5e75a303d8e1ae0007b716c9/416x416.jpg?background=000000&cropX1=794&cropX2=3137&cropY1=6&cropY2=2348"
  }
 ],
 "ca": [
  {
   "name": "Changpeng Zhao",
   "worth": 110.0,
   "rank": 17,
   "source": "Cryptocurrency exchange",
   "photo": "https://specials-images.forbesimg.com/imageserve/61115ac5b4c5d23845419c4e/416x416.jpg?background=000000&cropX1=0&cropX2=911&cropY1=0&cropY2=911"
  },
  {
   "name": "Stuart Hoegner",
   "worth": 24.7,
   "rank": 104,
   "source": "Cryptocurrency",
   "photo": ""
  },
  {
   "name": "Joseph Tsai",
   "worth": 13.3,
   "rank": 223,
   "source": "E-commerce",
   "photo": "https://specials-images.forbesimg.com/imageserve/67be4bab704990dc451c69cc/416x416.jpg?background=000000&cropX1=115&cropX2=1006&cropY1=637&cropY2=1529"
  },
  {
   "name": "Jim Pattison",
   "worth": 12.0,
   "rank": 255,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5e74463d2a573300068fcd8d/416x416.jpg?background=000000&cropX1=411&cropX2=2016&cropY1=97&cropY2=1702"
  },
  {
   "name": "Sherry Brydson",
   "worth": 11.5,
   "rank": 275,
   "source": "Thomson Reuters",
   "photo": ""
  },
  {
   "name": "Tobi Lutke",
   "worth": 10.7,
   "rank": 302,
   "source": "E-commerce",
   "photo": "https://specials-images.forbesimg.com/imageserve/65e8c56a05c1e4c93a490920/416x416.jpg?background=000000&cropX1=451&cropX2=2685&cropY1=297&cropY2=2530"
  },
  {
   "name": "David Cheriton",
   "worth": 9.8,
   "rank": 353,
   "source": "Google",
   "photo": "//specials-images.forbesimg.com/imageserve/5a676a6331358e4955ab6cf1/416x416.jpg?background=000000&cropX1=67&cropX2=347&cropY1=0&cropY2=280"
  },
  {
   "name": "Alain Bouchard",
   "worth": 7.9,
   "rank": 461,
   "source": "Convinience stores",
   "photo": "https://specials-images.forbesimg.com/imageserve/6050f48ca1ab099ed6e290cc/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  },
  {
   "name": "Ling Tang",
   "worth": 7.9,
   "rank": 461,
   "source": "advertising technology",
   "photo": ""
  },
  {
   "name": "Peter Gilgan",
   "worth": 7.7,
   "rank": 487,
   "source": "Homebuilding",
   "photo": "//specials-images.forbesimg.com/imageserve/5e74493a10380d0006bdad62/416x416.jpg?background=000000&cropX1=1639&cropX2=2929&cropY1=842&cropY2=2131"
  },
  {
   "name": "Daniel Nadler",
   "worth": 7.6,
   "rank": 498,
   "source": "AI software",
   "photo": "https://specials-images.forbesimg.com/imageserve/6878542c5496a2a20de92b05/416x416.jpg?background=000000&cropX1=260&cropX2=2374&cropY1=51&cropY2=2165"
  },
  {
   "name": "Daryl Katz",
   "worth": 7.2,
   "rank": 542,
   "source": "Pharmacies",
   "photo": "https://specials-images.forbesimg.com/imageserve/647dea5e9ae0b2118ad81907/416x416.jpg?background=000000&cropX1=313&cropX2=2067&cropY1=206&cropY2=1961"
  },
  {
   "name": "Christopher Olah",
   "worth": 7.0,
   "rank": 567,
   "source": "Artificial intelligence",
   "photo": ""
  },
  {
   "name": "Stephen Smith",
   "worth": 7.0,
   "rank": 567,
   "source": "Finance and investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/5fbe6669879eb794e10b9aeb/416x416.jpg?background=000000&cropX1=0&cropX2=1920&cropY1=117&cropY2=2038"
  },
  {
   "name": "David Thomson",
   "worth": 7.0,
   "rank": 567,
   "source": "Thomson Reuters",
   "photo": "https://specials-images.forbesimg.com/imageserve/5a7ba72aa7ea43169012f1b4/416x416.jpg?background=000000&cropX1=1065&cropX2=3315&cropY1=60&cropY2=2310"
  },
  {
   "name": "Peter Thomson",
   "worth": 7.0,
   "rank": 567,
   "source": "Thomson Reuters",
   "photo": ""
  },
  {
   "name": "Taylor Thomson",
   "worth": 7.0,
   "rank": 567,
   "source": "Thomson Reuters",
   "photo": ""
  },
  {
   "name": "Bruce Flatt",
   "worth": 6.7,
   "rank": 612,
   "source": "Money management",
   "photo": "//specials-images.forbesimg.com/imageserve/5e743fc207adf00006db9faf/416x416.jpg?background=000000&cropX1=817&cropX2=3451&cropY1=34&cropY2=2667"
  },
  {
   "name": "Chip Wilson",
   "worth": 6.5,
   "rank": 645,
   "source": "Lululemon",
   "photo": "https://specials-images.forbesimg.com/imageserve/67c88163df46513c03549695/416x416.jpg?background=000000&cropX1=617&cropX2=2113&cropY1=1152&cropY2=2649"
  },
  {
   "name": "Emanuele (Lino) Saputo & family",
   "worth": 6.4,
   "rank": 653,
   "source": "Cheese",
   "photo": "//specials-images.forbesimg.com/imageserve/5e74437e2a573300068fcd76/416x416.jpg?background=000000&cropX1=0&cropX2=1092&cropY1=284&cropY2=1376"
  }
 ],
 "au": [
  {
   "name": "Gina Rinehart",
   "worth": 25.5,
   "rank": 101,
   "source": "Mining",
   "photo": "https://specials-images.forbesimg.com/imageserve/67aa659166c227f5f4d5062f/416x416.jpg?background=000000&cropX1=102&cropX2=1428&cropY1=416&cropY2=1744"
  },
  {
   "name": "Harry Triguboff",
   "worth": 23.4,
   "rank": 110,
   "source": "Real estate",
   "photo": "https://specials-images.forbesimg.com/imageserve/63ea5408a2141a8698e3c457/416x416.jpg?background=000000&cropX1=0&cropX2=1080&cropY1=0&cropY2=1079"
  },
  {
   "name": "Andrew Forrest & family",
   "worth": 20.3,
   "rank": 128,
   "source": "Mining",
   "photo": "https://specials-images.forbesimg.com/imageserve/65ca49b8ad26e48437eb62c6/416x416.jpg?background=000000&cropX1=224&cropX2=890&cropY1=0&cropY2=666"
  },
  {
   "name": "Anthony Pratt",
   "worth": 12.8,
   "rank": 234,
   "source": "Manufacturing",
   "photo": "https://specials-images.forbesimg.com/imageserve/65ca4afebb8e952eca596533/416x416.jpg?background=000000&cropX1=160&cropX2=729&cropY1=34&cropY2=602"
  },
  {
   "name": "Frank Lowy",
   "worth": 8.8,
   "rank": 402,
   "source": "Investments",
   "photo": "//specials-images.forbesimg.com/imageserve/5e73f5382a573300068fc875/416x416.jpg?background=000000&cropX1=0&cropX2=3271&cropY1=6&cropY2=3280"
  },
  {
   "name": "Kerry Stokes",
   "worth": 8.1,
   "rank": 444,
   "source": "Construction equipment, media",
   "photo": "https://specials-images.forbesimg.com/imageserve/69823dd8c13c292a8bce2a11/416x416.jpg?background=000000&cropX1=6&cropX2=1970&cropY1=0&cropY2=1964"
  },
  {
   "name": "Cliff Obrecht",
   "worth": 7.6,
   "rank": 498,
   "source": "Software",
   "photo": "https://specials-images.forbesimg.com/imageserve/624430fcba07b141424ab6ab/416x416.jpg?background=000000&cropX1=543&cropX2=1057&cropY1=149&cropY2=663"
  },
  {
   "name": "Melanie Perkins",
   "worth": 7.6,
   "rank": 498,
   "source": "Software",
   "photo": "https://specials-images.forbesimg.com/imageserve/61a4f746e844c5c50c06c32e/416x416.jpg?background=000000&cropX1=0&cropX2=2221&cropY1=268&cropY2=2491"
  },
  {
   "name": "Vivek Chaand Sehgal",
   "worth": 7.5,
   "rank": 509,
   "source": "Auto parts",
   "photo": "https://specials-images.forbesimg.com/imageserve/603eab25a5f320822476aba3/416x416.jpg?background=000000&cropX1=1222&cropX2=2117&cropY1=106&cropY2=1001"
  },
  {
   "name": "Mike Cannon-Brookes",
   "worth": 7.4,
   "rank": 520,
   "source": "Software",
   "photo": "https://specials-images.forbesimg.com/imageserve/67aa660c09e22c40be7575fa/416x416.jpg?background=000000&cropX1=871&cropX2=3260&cropY1=5&cropY2=2392"
  },
  {
   "name": "Scott Farquhar",
   "worth": 7.0,
   "rank": 567,
   "source": "Software",
   "photo": "https://specials-images.forbesimg.com/imageserve/69822bd24b585c1fee62410d/416x416.jpg?background=000000&cropX1=3&cropX2=2354&cropY1=3&cropY2=2354"
  },
  {
   "name": "Mario Verrocchi",
   "worth": 5.7,
   "rank": 730,
   "source": "Pharmacies",
   "photo": "https://specials-images.forbesimg.com/imageserve/698242080b968b21be334fc5/416x416.jpg?background=000000&cropX1=6&cropX2=1407&cropY1=2&cropY2=1404"
  },
  {
   "name": "Richard White",
   "worth": 4.7,
   "rank": 908,
   "source": "Software",
   "photo": "https://specials-images.forbesimg.com/imageserve/698242a210c7876dd90b2ed4/416x416.jpg?background=000000&cropX1=3&cropX2=1912&cropY1=0&cropY2=1909"
  },
  {
   "name": "John Gandel",
   "worth": 4.6,
   "rank": 934,
   "source": "Shopping malls",
   "photo": "https://specials-images.forbesimg.com/imageserve/63ea5d473566dd44e5ffa61e/416x416.jpg?background=000000&cropX1=0&cropX2=1080&cropY1=0&cropY2=1080"
  },
  {
   "name": "Angela Bennett",
   "worth": 4.4,
   "rank": 972,
   "source": "Mining",
   "photo": "https://specials-images.forbesimg.com/imageserve/6050f48ca1ab099ed6e290cc/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  },
  {
   "name": "Clive Palmer",
   "worth": 4.0,
   "rank": 1074,
   "source": "Mining",
   "photo": "https://specials-images.forbesimg.com/imageserve/698243194d2bed503c9e8798/416x416.jpg?background=000000&cropX1=0&cropX2=2811&cropY1=0&cropY2=2812"
  },
  {
   "name": "Cameron Adams",
   "worth": 3.8,
   "rank": 1137,
   "source": "Software",
   "photo": "https://specials-images.forbesimg.com/imageserve/63ea7154b1bfdd47b1d77e9c/416x416.jpg?background=000000&cropX1=0&cropX2=1080&cropY1=0&cropY2=1080"
  },
  {
   "name": "Dennis Bastas",
   "worth": 3.8,
   "rank": 1137,
   "source": "pharmaceuticals",
   "photo": "https://specials-images.forbesimg.com/imageserve/6982440058c9d3f738624cae/416x416.jpg?background=000000&cropX1=184&cropX2=981&cropY1=84&cropY2=881"
  },
  {
   "name": "Gerry Harvey",
   "worth": 3.7,
   "rank": 1163,
   "source": "Retail",
   "photo": "https://specials-images.forbesimg.com/imageserve/698243860b968b21be334fc9/416x416.jpg?background=000000&cropX1=0&cropX2=2992&cropY1=52&cropY2=3045"
  },
  {
   "name": "James Packer",
   "worth": 3.7,
   "rank": 1163,
   "source": "Investments",
   "photo": "//specials-images.forbesimg.com/imageserve/5e73f78c07adf00006db9b99/416x416.jpg?background=000000&cropX1=1097&cropX2=3748&cropY1=0&cropY2=2654"
  }
 ],
 "kr": [
  {
   "name": "Jay Y. Lee",
   "worth": 27.0,
   "rank": 95,
   "source": "Samsung",
   "photo": "https://specials-images.forbesimg.com/imageserve/69d92071f818bcd1553283ed/416x416.jpg?background=000000&cropX1=141&cropX2=1440&cropY1=78&cropY2=1378"
  },
  {
   "name": "Chung Yong-ji",
   "worth": 11.7,
   "rank": 268,
   "source": "Biotech",
   "photo": ""
  },
  {
   "name": "Seo Jung-jin",
   "worth": 9.9,
   "rank": 346,
   "source": "Biotech",
   "photo": "https://specials-images.forbesimg.com/imageserve/69d92194910c9d357f5cd980/416x416.jpg?background=000000&cropX1=434&cropX2=1781&cropY1=143&cropY2=1490"
  },
  {
   "name": "Lee Boo-jin",
   "worth": 9.8,
   "rank": 353,
   "source": "Samsung",
   "photo": "https://specials-images.forbesimg.com/imageserve/69d921f73dac12a59d55c038/416x416.jpg?background=000000&cropX1=474&cropX2=2035&cropY1=181&cropY2=1743"
  },
  {
   "name": "Mong-Koo Chung",
   "worth": 9.7,
   "rank": 359,
   "source": "Hyundai",
   "photo": "https://specials-images.forbesimg.com/imageserve/625f1307e00af37ba126f9f0/416x416.jpg?background=000000&cropX1=37&cropX2=578&cropY1=7&cropY2=548"
  },
  {
   "name": "Lee Seo-hyun",
   "worth": 9.5,
   "rank": 364,
   "source": "Samsung",
   "photo": "https://specials-images.forbesimg.com/imageserve/643e99ad9a44d7e60d1e5605/416x416.jpg?background=000000&cropX1=101&cropX2=676&cropY1=195&cropY2=770"
  },
  {
   "name": "Cho Jung-ho",
   "worth": 9.1,
   "rank": 383,
   "source": "Finance",
   "photo": "https://specials-images.forbesimg.com/imageserve/60b1254d310af4072bd1fb5d/416x416.jpg?background=000000&cropX1=135&cropX2=1128&cropY1=247&cropY2=1239"
  },
  {
   "name": "Hong Ra-hee",
   "worth": 8.8,
   "rank": 402,
   "source": "Samsung",
   "photo": "https://specials-images.forbesimg.com/imageserve/60b1218c43df2efd65e1625c/416x416.jpg?background=000000&cropX1=26&cropX2=744&cropY1=55&cropY2=774"
  },
  {
   "name": "Euisun Chung",
   "worth": 8.3,
   "rank": 430,
   "source": "Hyundai",
   "photo": "https://specials-images.forbesimg.com/imageserve/69d922569cfaa2ede9b910a0/416x416.jpg?background=000000&cropX1=357&cropX2=2174&cropY1=249&cropY2=2066"
  },
  {
   "name": "Kwak Dong-shin",
   "worth": 7.0,
   "rank": 567,
   "source": "Semiconductors",
   "photo": "https://specials-images.forbesimg.com/imageserve/6672e76e71069e9fd6c68a0a/416x416.jpg?background=000000&cropX1=0&cropX2=354&cropY1=17&cropY2=372"
  },
  {
   "name": "Park Hyeon-joo",
   "worth": 5.7,
   "rank": 730,
   "source": "mutual funds",
   "photo": "https://specials-images.forbesimg.com/imageserve/67c9c6762c40f79a1c31798d/416x416.jpg?background=000000&cropX1=22&cropX2=494&cropY1=19&cropY2=491"
  },
  {
   "name": "Kim Beom-su",
   "worth": 5.0,
   "rank": 852,
   "source": "Online services",
   "photo": "https://specials-images.forbesimg.com/imageserve/69d9245f9f14fa2e40c70736/416x416.jpg?background=000000&cropX1=206&cropX2=925&cropY1=151&cropY2=870"
  },
  {
   "name": "Chey Tae-won",
   "worth": 3.6,
   "rank": 1189,
   "source": "Oil, semiconductor",
   "photo": "https://specials-images.forbesimg.com/imageserve/69d924dec9d3bdffdddf82ef/416x416.jpg?background=000000&cropX1=392&cropX2=1796&cropY1=392&cropY2=1796"
  },
  {
   "name": "Chung Mong-joon",
   "worth": 3.4,
   "rank": 1251,
   "source": "Shipbuilding, industrial machines",
   "photo": "https://specials-images.forbesimg.com/imageserve/69d9255a882041208af195ee/416x416.jpg?background=000000&cropX1=355&cropX2=1227&cropY1=50&cropY2=922"
  },
  {
   "name": "Cho Hyun-joon",
   "worth": 3.3,
   "rank": 1285,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5b69f81e31358e0429c55cb8/416x416.jpg?background=000000&cropX1=88&cropX2=617&cropY1=131&cropY2=660"
  },
  {
   "name": "Kwon Hyuk-bin",
   "worth": 3.3,
   "rank": 1285,
   "source": "Online games",
   "photo": "https://specials-images.forbesimg.com/imageserve/60b11d466e6a8a5ae8e1625a/416x416.jpg?background=000000&cropX1=58&cropX2=799&cropY1=99&cropY2=840"
  },
  {
   "name": "Kim Jun-ki",
   "worth": 3.1,
   "rank": 1376,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77b38bc7b02d000666dbb1/416x416.jpg?background=000000&cropX1=1005&cropX2=2302&cropY1=4&cropY2=1302"
  },
  {
   "name": "Lee Dong-chae",
   "worth": 3.1,
   "rank": 1376,
   "source": "Chemicals",
   "photo": "https://specials-images.forbesimg.com/imageserve/643e9a0d49b49c127e1e5605/416x416.jpg?background=000000&cropX1=0&cropX2=923&cropY1=145&cropY2=1068"
  },
  {
   "name": "Park Soon-jae",
   "worth": 2.9,
   "rank": 1440,
   "source": "Biopharmaceuticals",
   "photo": "https://specials-images.forbesimg.com/imageserve/67fd3c5f25e996bda906eeba/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  },
  {
   "name": "Yoo Jung-hyun",
   "worth": 2.8,
   "rank": 1504,
   "source": "Online games",
   "photo": "https://specials-images.forbesimg.com/imageserve/67fd3c9532aa474a801ef224/416x416.jpg?background=000000&cropX1=0&cropX2=799&cropY1=1&cropY2=800"
  }
 ],
 "nl": [
  {
   "name": "Jean-Louis van der Velde",
   "worth": 38.0,
   "rank": 53,
   "source": "Cryptocurrency",
   "photo": ""
  },
  {
   "name": "Charlene de Carvalho-Heineken & family",
   "worth": 17.9,
   "rank": 160,
   "source": "Heineken",
   "photo": "//specials-images.forbesimg.com/imageserve/5e76fd5fd8e1ae0007b72836/416x416.jpg?background=000000&cropX1=40&cropX2=1122&cropY1=61&cropY2=1144"
  },
  {
   "name": "Remon Vos",
   "worth": 7.4,
   "rank": 520,
   "source": "Logistics real estate",
   "photo": "https://specials-images.forbesimg.com/imageserve/67e43944de34e39d60cba3d9/416x416.jpg?background=000000&cropX1=144&cropX2=933&cropY1=2&cropY2=791"
  },
  {
   "name": "Kommer Damen",
   "worth": 4.0,
   "rank": 1074,
   "source": "Shipbuilding",
   "photo": "//specials-images.forbesimg.com/imageserve/58a241e3a7ea431f321972d9/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=356&cropY2=1100"
  },
  {
   "name": "Arnout Schuijff",
   "worth": 2.5,
   "rank": 1676,
   "source": "Payments software",
   "photo": ""
  },
  {
   "name": "John de Mol",
   "worth": 2.4,
   "rank": 1755,
   "source": "TV programs",
   "photo": "//specials-images.forbesimg.com/imageserve/58a241814bbe6f0e5586b932/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=327&cropY2=1071"
  },
  {
   "name": "Lesley Bamberger",
   "worth": 1.9,
   "rank": 2177,
   "source": "Real estate",
   "photo": "//specials-images.forbesimg.com/imageserve/58a380994bbe6f0e5586cf65/416x416.jpg?background=000000&cropX1=129&cropX2=712&cropY1=135&cropY2=718"
  },
  {
   "name": "Joop van den Ende",
   "worth": 1.9,
   "rank": 2177,
   "source": "TV shows",
   "photo": ""
  },
  {
   "name": "Pieter van der Does",
   "worth": 1.8,
   "rank": 2274,
   "source": "Payments software",
   "photo": "//specials-images.forbesimg.com/imageserve/5c7156744bbe6f79c54746ce/416x416.jpg?background=000000&cropX1=494&cropX2=2752&cropY1=77&cropY2=2333"
  },
  {
   "name": "Rolly van Rappard",
   "worth": 1.6,
   "rank": 2481,
   "source": "Private Equity",
   "photo": ""
  },
  {
   "name": "Adriaan Mol",
   "worth": 1.4,
   "rank": 2712,
   "source": "Fintech",
   "photo": ""
  },
  {
   "name": "Martin Lavoo",
   "worth": 1.3,
   "rank": 2858,
   "source": "Paints",
   "photo": ""
  },
  {
   "name": "Steven Schuurman",
   "worth": 1.2,
   "rank": 3017,
   "source": "software",
   "photo": "//specials-images.forbesimg.com/imageserve/5c71560e31358e35dd26f1da/416x416.jpg?background=000000&cropX1=931&cropX2=3320&cropY1=246&cropY2=2633"
  }
 ],
 "it": [
  {
   "name": "Giancarlo Devasini",
   "worth": 89.3,
   "rank": 22,
   "source": "Cryptocurrency",
   "photo": ""
  },
  {
   "name": "Giovanni Ferrero",
   "worth": 48.8,
   "rank": 41,
   "source": "Nutella, chocolates",
   "photo": "https://specials-images.forbesimg.com/imageserve/5b11bc5ca7ea436b547f29cb/416x416.jpg?background=000000&cropX1=622&cropX2=1844&cropY1=361&cropY2=1582"
  },
  {
   "name": "Andrea Pignataro",
   "worth": 42.6,
   "rank": 46,
   "source": "Financial software",
   "photo": "https://specials-images.forbesimg.com/imageserve/660c251294ad0b108cfcdf06/416x416.jpg?background=000000&cropX1=711&cropX2=2015&cropY1=56&cropY2=1360"
  },
  {
   "name": "Paolo Ardoino",
   "worth": 38.0,
   "rank": 53,
   "source": "Cryptocurrency",
   "photo": "https://specials-images.forbesimg.com/imageserve/661827e969e40f255f3c6d0a/416x416.jpg?background=000000&cropX1=941&cropX2=1761&cropY1=336&cropY2=1156"
  },
  {
   "name": "Francesco Gaetano Caltagirone",
   "worth": 11.1,
   "rank": 289,
   "source": "Cement, diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5e76d3f1c7b02d000666d2fc/416x416.jpg?background=000000&cropX1=865&cropX2=2685&cropY1=125&cropY2=1946"
  },
  {
   "name": "Massimiliana Landini Aleotti & family",
   "worth": 9.2,
   "rank": 381,
   "source": "Pharmaceuticals",
   "photo": ""
  },
  {
   "name": "Piero Ferrari & family",
   "worth": 7.9,
   "rank": 461,
   "source": "Automobiles",
   "photo": "//specials-images.forbesimg.com/imageserve/5e76d9e2d8e1ae0007b7266c/416x416.jpg?background=000000&cropX1=1231&cropX2=4241&cropY1=0&cropY2=3008"
  },
  {
   "name": "Gianfelice Rocca",
   "worth": 7.3,
   "rank": 528,
   "source": "Pipe Manufacturing",
   "photo": ""
  },
  {
   "name": "Paolo Rocca",
   "worth": 7.3,
   "rank": 528,
   "source": "Pipe Manufacturing",
   "photo": ""
  },
  {
   "name": "Leonardo Maria Del Vecchio",
   "worth": 7.0,
   "rank": 567,
   "source": "Eyeglasses",
   "photo": "https://specials-images.forbesimg.com/imageserve/642b2dec3f6bbdcb48e1c15d/416x416.jpg?background=000000&cropX1=798&cropX2=3319&cropY1=169&cropY2=2689"
  },
  {
   "name": "Rocco Basilico",
   "worth": 6.8,
   "rank": 595,
   "source": "Eyeglasses",
   "photo": "https://specials-images.forbesimg.com/imageserve/642b2f7be1a7be2823eb4792/416x416.jpg?background=000000&cropX1=265&cropX2=1424&cropY1=129&cropY2=1288"
  },
  {
   "name": "Claudio Del Vecchio",
   "worth": 6.8,
   "rank": 595,
   "source": "Eyeglasses",
   "photo": "https://specials-images.forbesimg.com/imageserve/642b2d3d240725d2a7eb479e/416x416.jpg?background=000000&cropX1=310&cropX2=1086&cropY1=145&cropY2=922"
  },
  {
   "name": "Clemente Del Vecchio",
   "worth": 6.8,
   "rank": 595,
   "source": "Eyeglasses",
   "photo": ""
  },
  {
   "name": "Luca Del Vecchio",
   "worth": 6.8,
   "rank": 595,
   "source": "Eyeglasses",
   "photo": ""
  },
  {
   "name": "Marisa Del Vecchio",
   "worth": 6.8,
   "rank": 595,
   "source": "Eyeglasses",
   "photo": ""
  },
  {
   "name": "Paola Del Vecchio",
   "worth": 6.8,
   "rank": 595,
   "source": "Eyeglasses",
   "photo": ""
  },
  {
   "name": "Nicoletta Zampillo",
   "worth": 6.8,
   "rank": 595,
   "source": "Eyeglasses",
   "photo": "https://specials-images.forbesimg.com/imageserve/642b2ed4c3eb76d979e1c15c/416x416.jpg?background=000000&cropX1=116&cropX2=1020&cropY1=266&cropY2=1170"
  },
  {
   "name": "Giuseppe De'Longhi & family",
   "worth": 6.3,
   "rank": 664,
   "source": "Coffee makers",
   "photo": "//specials-images.forbesimg.com/imageserve/5c70d0534bbe6f79c547410d/416x416.jpg?background=000000&cropX1=6&cropX2=800&cropY1=13&cropY2=808"
  },
  {
   "name": "Patrizio Bertelli",
   "worth": 4.8,
   "rank": 891,
   "source": "Luxury goods",
   "photo": "//specials-images.forbesimg.com/imageserve/5e76d9a3d8e1ae0007b72654/416x416.jpg?background=000000&cropX1=236&cropX2=3184&cropY1=214&cropY2=3164"
  },
  {
   "name": "Miuccia Prada",
   "worth": 4.8,
   "rank": 891,
   "source": "Luxury goods",
   "photo": "//specials-images.forbesimg.com/imageserve/5e76d828d8e1ae0007b7263e/416x416.jpg?background=000000&cropX1=808&cropX2=2296&cropY1=681&cropY2=2171"
  }
 ],
 "es": [
  {
   "name": "Amancio Ortega",
   "worth": 148.0,
   "rank": 10,
   "source": "Zara",
   "photo": "//specials-images.forbesimg.com/imageserve/5c76b94131358e35dd27748e/416x416.jpg?background=000000&cropX1=179&cropX2=2232&cropY1=216&cropY2=2269"
  },
  {
   "name": "Sandra Ortega Mera",
   "worth": 13.2,
   "rank": 226,
   "source": "Zara",
   "photo": "//specials-images.forbesimg.com/imageserve/cf7804ae82275751814f94dc5378387a/416x416.jpg?background=000000&cropX1=31&cropX2=648&cropY1=15&cropY2=632"
  },
  {
   "name": "Rafael Del Pino",
   "worth": 11.8,
   "rank": 262,
   "source": "Construction",
   "photo": "//specials-images.forbesimg.com/imageserve/5c720d0d4bbe6f51818ab7e5/416x416.jpg?background=000000&cropX1=206&cropX2=2875&cropY1=0&cropY2=2667"
  },
  {
   "name": "Juan Roig",
   "worth": 10.1,
   "rank": 332,
   "source": "Supermarkets",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77be9b10380d0006fbc5c4/416x416.jpg?background=000000&cropX1=483&cropX2=2323&cropY1=258&cropY2=2097"
  },
  {
   "name": "Florentino Perez",
   "worth": 6.3,
   "rank": 664,
   "source": "Construction",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77bd25d8e1ae0007b734e1/416x416.jpg?background=000000&cropX1=775&cropX2=2638&cropY1=0&cropY2=1861"
  },
  {
   "name": "Maria Del Pino",
   "worth": 6.0,
   "rank": 694,
   "source": "Construction",
   "photo": "//specials-images.forbesimg.com/imageserve/e16f32e7a5efbd4ac1b94e727f0b236f/416x416.jpg?background=000000&cropX1=2&cropX2=744&cropY1=0&cropY2=743"
  },
  {
   "name": "Tomas Olivo Lopez",
   "worth": 5.8,
   "rank": 720,
   "source": "Shopping centers",
   "photo": "//specials-images.forbesimg.com/imageserve/5a8115e1a7ea43169013404b/416x416.jpg?background=000000&cropX1=714&cropX2=1463&cropY1=120&cropY2=868"
  },
  {
   "name": "Hortensia Herrero",
   "worth": 5.6,
   "rank": 749,
   "source": "Supermarkets",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77bd9ed8e1ae0007b734f3/416x416.jpg?background=000000&cropX1=2210&cropX2=3399&cropY1=414&cropY2=1604"
  },
  {
   "name": "Miguel Fluxa Rossello",
   "worth": 4.3,
   "rank": 984,
   "source": "Hotels",
   "photo": "//specials-images.forbesimg.com/imageserve/5c720c9fa7ea4310004350f1/416x416.jpg?background=000000&cropX1=63&cropX2=480&cropY1=0&cropY2=417"
  },
  {
   "name": "Sol Daurella",
   "worth": 4.1,
   "rank": 1044,
   "source": "Coca-Cola bottler",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77bfc4d8e1ae0007b7351b/416x416.jpg?background=000000&cropX1=1114&cropX2=3885&cropY1=121&cropY2=2893"
  },
  {
   "name": "Daniel Mate",
   "worth": 3.9,
   "rank": 1108,
   "source": "Mining, commodities",
   "photo": ""
  },
  {
   "name": "Juan Abello",
   "worth": 3.6,
   "rank": 1189,
   "source": "Investments",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77be54c7b02d000666dccc/416x416.jpg?background=000000&cropX1=1222&cropX2=2893&cropY1=11&cropY2=1681"
  },
  {
   "name": "Alberto Palatchi",
   "worth": 3.0,
   "rank": 1406,
   "source": "Wedding dresses",
   "photo": "//specials-images.forbesimg.com/imageserve/5c7218a6a7ea431000435138/416x416.jpg?background=000000&cropX1=399&cropX2=2379&cropY1=21&cropY2=2003"
  },
  {
   "name": "D. Leopoldo Del Pino",
   "worth": 2.6,
   "rank": 1611,
   "source": "Construction",
   "photo": ""
  },
  {
   "name": "Fernando Roig",
   "worth": 2.6,
   "rank": 1611,
   "source": "Supermarkets",
   "photo": "//specials-images.forbesimg.com/imageserve/5a810d5b4bbe6f2652f54498/416x416.jpg?background=000000&cropX1=297&cropX2=1859&cropY1=173&cropY2=1734"
  },
  {
   "name": "Joaquin del Pino y Calvo-Sotelo",
   "worth": 2.4,
   "rank": 1755,
   "source": "Construction",
   "photo": ""
  },
  {
   "name": "Manuel Puig Rocha",
   "worth": 2.4,
   "rank": 1755,
   "source": "Beauty retail",
   "photo": ""
  },
  {
   "name": "Carmen Daurella Aguilera",
   "worth": 2.3,
   "rank": 1834,
   "source": "Coca-Cola bottler",
   "photo": ""
  },
  {
   "name": "Alicia Koplowitz",
   "worth": 2.3,
   "rank": 1834,
   "source": "Construction, investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/66fc122ebc26dbb877a81e72/416x416.jpg?background=000000&cropX1=4&cropX2=2477&cropY1=0&cropY2=2472"
  },
  {
   "name": "Carlos March Delgado",
   "worth": 2.3,
   "rank": 1834,
   "source": "Banking",
   "photo": ""
  }
 ],
 "ch": [
  {
   "name": "Gianluigi Aponte",
   "worth": 44.5,
   "rank": 44,
   "source": "Shipping",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77ceeac7b02d000666de20/416x416.jpg?background=000000&cropX1=1096&cropX2=5302&cropY1=46&cropY2=4249"
  },
  {
   "name": "Rafaela Aponte-Diamant",
   "worth": 44.5,
   "rank": 44,
   "source": "Shipping",
   "photo": ""
  },
  {
   "name": "Ivan Glasenberg",
   "worth": 13.4,
   "rank": 221,
   "source": "Mining",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77d02310380d0006fbc6b6/416x416.jpg?background=000000&cropX1=1345&cropX2=4926&cropY1=255&cropY2=3840"
  },
  {
   "name": "Ernesto Bertarelli",
   "worth": 11.6,
   "rank": 271,
   "source": "Biotech, investments",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77cdaad8e1ae0007b7364f/416x416.jpg?background=000000&cropX1=906&cropX2=2274&cropY1=354&cropY2=1721"
  },
  {
   "name": "Thomas Schmidheiny",
   "worth": 11.1,
   "rank": 289,
   "source": "Cement",
   "photo": "//specials-images.forbesimg.com/imageserve/5c723437a7ea431000435227/416x416.jpg?background=000000&cropX1=1427&cropX2=2405&cropY1=14&cropY2=991"
  },
  {
   "name": "Magdalena Martullo-Blocher",
   "worth": 10.3,
   "rank": 316,
   "source": "Chemicals",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77d0b2d8e1ae0007b73689/416x416.jpg?background=000000&cropX1=786&cropX2=3139&cropY1=195&cropY2=2549"
  },
  {
   "name": "Guillaume Pousaz",
   "worth": 7.8,
   "rank": 477,
   "source": "Fintech",
   "photo": "https://specials-images.forbesimg.com/imageserve/6063905ac98d8bbfdbce7e1c/416x416.jpg?background=000000&cropX1=40&cropX2=2632&cropY1=467&cropY2=3058"
  },
  {
   "name": "Rahel Blocher",
   "worth": 7.7,
   "rank": 487,
   "source": "Chemicals",
   "photo": "//specials-images.forbesimg.com/imageserve/5c72351a31358e35dd26ff8a/416x416.jpg?background=000000&cropX1=41&cropX2=532&cropY1=34&cropY2=525"
  },
  {
   "name": "Dona Bertarelli",
   "worth": 7.5,
   "rank": 509,
   "source": "Biotech and investments",
   "photo": "//specials-images.forbesimg.com/imageserve/c1dbd4fa31b702a401ff195c647b54e4/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=73&cropY2=817"
  },
  {
   "name": "Rudolf Maag",
   "worth": 6.8,
   "rank": 595,
   "source": "Medical devices",
   "photo": ""
  },
  {
   "name": "Matthias Reinhart",
   "worth": 5.5,
   "rank": 762,
   "source": "Financial services",
   "photo": "//specials-images.forbesimg.com/imageserve/58a1dfaa4bbe6f0e5586a999/416x416.jpg?background=000000&cropX1=3&cropX2=744&cropY1=97&cropY2=838"
  },
  {
   "name": "Peter Spuhler",
   "worth": 5.5,
   "rank": 762,
   "source": "Train cars",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77d285d8e1ae0007b73696/416x416.jpg?background=000000&cropX1=2084&cropX2=4053&cropY1=23&cropY2=1990"
  },
  {
   "name": "Margarita Louis-Dreyfus & family",
   "worth": 5.4,
   "rank": 780,
   "source": "Commodities",
   "photo": "//specials-images.forbesimg.com/imageserve/5deed561b269e900075dc2bd/416x416.jpg?background=000000&cropX1=6&cropX2=1223&cropY1=49&cropY2=1266"
  },
  {
   "name": "Martin Haefner",
   "worth": 5.3,
   "rank": 806,
   "source": "Software, investments",
   "photo": "//specials-images.forbesimg.com/imageserve/5c72358ea7ea43100043522e/416x416.jpg?background=000000&cropX1=84&cropX2=455&cropY1=2&cropY2=373"
  },
  {
   "name": "Thomas Straumann",
   "worth": 5.3,
   "rank": 806,
   "source": "Dental implants",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77d3b6d8e1ae0007b736a4/416x416.jpg?background=000000&cropX1=1902&cropX2=5027&cropY1=82&cropY2=3208"
  },
  {
   "name": "Markus Blocher",
   "worth": 5.2,
   "rank": 823,
   "source": "Chemicals",
   "photo": "//specials-images.forbesimg.com/imageserve/58a65e8b4bbe6f0e55870188/416x416.jpg?background=000000&cropX1=3&cropX2=744&cropY1=87&cropY2=828"
  },
  {
   "name": "Michael Pieper",
   "worth": 5.1,
   "rank": 837,
   "source": "Kitchen appliances",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77d1efc7b02d000666de67/416x416.jpg?background=000000&cropX1=482&cropX2=2570&cropY1=154&cropY2=2243"
  },
  {
   "name": "Walter Frey",
   "worth": 4.8,
   "rank": 891,
   "source": "Car dealerships",
   "photo": ""
  },
  {
   "name": "Hans Peter Wild",
   "worth": 4.8,
   "rank": 891,
   "source": "Flavorings",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77cf7ed8e1ae0007b7365e/416x416.jpg?background=000000&cropX1=1552&cropX2=3419&cropY1=63&cropY2=1929"
  },
  {
   "name": "Hansjoerg Wyss",
   "worth": 4.7,
   "rank": 908,
   "source": "Medical devices",
   "photo": "//specials-images.forbesimg.com/imageserve/5a81269031358e4955ad311c/416x416.jpg?background=000000&cropX1=221&cropX2=987&cropY1=38&cropY2=803"
  }
 ],
 "in": [
  {
   "name": "Mukesh Ambani",
   "worth": 99.7,
   "rank": 21,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5c7d7829a7ea434b351ba0b6/416x416.jpg?background=000000&cropX1=206&cropX2=2043&cropY1=250&cropY2=2089"
  },
  {
   "name": "Gautam Adani",
   "worth": 63.8,
   "rank": 31,
   "source": "Infrastructure, commodities",
   "photo": "https://specials-images.forbesimg.com/imageserve/6abbd46a51031ac7abc9fe4f/416x416.jpg?background=000000&cropX1=222&cropX2=1242&cropY1=177&cropY2=1197"
  },
  {
   "name": "Savitri Jindal & family",
   "worth": 39.1,
   "rank": 51,
   "source": "Steel",
   "photo": "//specials-images.forbesimg.com/imageserve/55f77874e4b0ffa7afe4940e/416x416.jpg?background=000000&cropX1=90&cropX2=676&cropY1=53&cropY2=640"
  },
  {
   "name": "Lakshmi Mittal",
   "worth": 31.0,
   "rank": 70,
   "source": "Steel",
   "photo": "https://specials-images.forbesimg.com/imageserve/6abbd414daffc98555d7deb1/416x416.jpg?background=000000&cropX1=223&cropX2=1091&cropY1=32&cropY2=901"
  },
  {
   "name": "Shiv Nadar",
   "worth": 30.9,
   "rank": 71,
   "source": "Software services",
   "photo": "https://specials-images.forbesimg.com/imageserve/68e696c624e6cebf6aa2b00a/416x416.jpg?background=000000&cropX1=693&cropX2=1633&cropY1=144&cropY2=1083"
  },
  {
   "name": "Cyrus Poonawalla",
   "worth": 27.0,
   "rank": 95,
   "source": "Vaccines",
   "photo": "https://specials-images.forbesimg.com/imageserve/6345b0f307bca24e9e6bc226/416x416.jpg?background=000000&cropX1=303&cropX2=2284&cropY1=451&cropY2=2434"
  },
  {
   "name": "Dilip Shanghvi",
   "worth": 25.6,
   "rank": 100,
   "source": "Pharmaceuticals",
   "photo": "https://specials-images.forbesimg.com/imageserve/68e6977871d3d968e2192572/416x416.jpg?background=000000&cropX1=441&cropX2=1576&cropY1=630&cropY2=1766"
  },
  {
   "name": "Kumar Birla",
   "worth": 21.1,
   "rank": 119,
   "source": "Diversified",
   "photo": "https://specials-images.forbesimg.com/imageserve/6abbd4dced554e226061ee34/416x416.jpg?background=000000&cropX1=326&cropX2=1250&cropY1=32&cropY2=957"
  },
  {
   "name": "Radhakishan Damani",
   "worth": 15.7,
   "rank": 185,
   "source": "Retail, investments",
   "photo": ""
  },
  {
   "name": "Uday Kotak",
   "worth": 14.4,
   "rank": 201,
   "source": "Banking",
   "photo": "https://specials-images.forbesimg.com/imageserve/652572b911abb7271c0656fe/416x416.jpg?background=000000&cropX1=1401&cropX2=3921&cropY1=88&cropY2=2607"
  },
  {
   "name": "Sunil Mittal",
   "worth": 14.2,
   "rank": 204,
   "source": "Telecom",
   "photo": "https://specials-images.forbesimg.com/imageserve/68e69504d678f93a6fd3b32e/416x416.jpg?background=000000&cropX1=343&cropX2=2458&cropY1=259&cropY2=2374"
  },
  {
   "name": "Kushal Pal Singh",
   "worth": 12.7,
   "rank": 237,
   "source": "Real estate",
   "photo": "//specials-images.forbesimg.com/imageserve/56ca6a42e4b062f6b59a3447/416x416.jpg?background=000000&cropX1=8&cropX2=744&cropY1=232&cropY2=968"
  },
  {
   "name": "Vikram Lal & family",
   "worth": 12.6,
   "rank": 238,
   "source": "Motorcycles",
   "photo": "https://specials-images.forbesimg.com/imageserve/652573bee77af2ae13ff5846/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=48&cropY2=792"
  },
  {
   "name": "Ravi Jaipuria",
   "worth": 11.9,
   "rank": 260,
   "source": "Soft drinks, fast food",
   "photo": "https://specials-images.forbesimg.com/imageserve/68e6994fbd67526e968398eb/416x416.jpg?background=000000&cropX1=300&cropX2=1740&cropY1=74&cropY2=1515"
  },
  {
   "name": "Murali Divi & family",
   "worth": 10.1,
   "rank": 332,
   "source": "Pharmaceuticals",
   "photo": "//specials-images.forbesimg.com/imageserve/5c79ad2d31358e35dd27cd1a/416x416.jpg?background=000000&cropX1=1161&cropX2=2628&cropY1=804&cropY2=2271"
  },
  {
   "name": "Rajan Mittal",
   "worth": 9.3,
   "rank": 372,
   "source": "Telecom",
   "photo": ""
  },
  {
   "name": "Rakesh Mittal",
   "worth": 9.3,
   "rank": 372,
   "source": "Telecom",
   "photo": ""
  },
  {
   "name": "Azim Premji",
   "worth": 8.7,
   "rank": 407,
   "source": "Software services",
   "photo": "https://specials-images.forbesimg.com/imageserve/67047aef73a93397265261ff/416x416.jpg?background=000000&cropX1=202&cropX2=3328&cropY1=10&cropY2=3134"
  },
  {
   "name": "Rekha Jhunjhunwala",
   "worth": 8.3,
   "rank": 430,
   "source": "Investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/6abbd59e333fe05a0f2e35dc/416x416.jpg?background=000000&cropX1=633&cropX2=1732&cropY1=233&cropY2=1332"
  },
  {
   "name": "Pankaj Patel",
   "worth": 8.2,
   "rank": 440,
   "source": "Pharmaceuticals",
   "photo": "https://specials-images.forbesimg.com/imageserve/6afdb51b4323e278af7b4696/416x416.jpg?background=000000&cropX1=470&cropX2=1363&cropY1=32&cropY2=924"
  }
 ],
 "tw": [
  {
   "name": "Terry Gou",
   "worth": 15.3,
   "rank": 190,
   "source": "Electronics",
   "photo": "https://specials-images.forbesimg.com/imageserve/6a270f34920dee4b3aa63c49/416x416.jpg?background=000000&cropX1=564&cropX2=1506&cropY1=168&cropY2=1110"
  },
  {
   "name": "Barry Lam",
   "worth": 14.2,
   "rank": 204,
   "source": "Electronics",
   "photo": "https://specials-images.forbesimg.com/imageserve/56cc32c1e4b062f6b59a4fdd/416x416.jpg?background=000000&cropX1=81&cropX2=596&cropY1=118&cropY2=634"
  },
  {
   "name": "Pierre Chen",
   "worth": 10.5,
   "rank": 308,
   "source": "Electronics",
   "photo": "https://specials-images.forbesimg.com/imageserve/56cc361be4b062f6b59a4fe9/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=211&cropY2=955"
  },
  {
   "name": "Bruce Cheng",
   "worth": 10.1,
   "rank": 332,
   "source": "Electronics",
   "photo": "//specials-images.forbesimg.com/imageserve/5e1e4ee9735f8c000799df1d/416x416.jpg?background=000000&cropX1=510&cropX2=1775&cropY1=299&cropY2=1564"
  },
  {
   "name": "Morris Chang",
   "worth": 8.4,
   "rank": 422,
   "source": "Semiconductors",
   "photo": "https://specials-images.forbesimg.com/imageserve/683dc047fe62b9a6de1ae2ed/416x416.jpg?background=000000&cropX1=722&cropX2=1386&cropY1=175&cropY2=840"
  },
  {
   "name": "Zhang Congyuan",
   "worth": 8.3,
   "rank": 430,
   "source": "Shoes",
   "photo": "https://specials-images.forbesimg.com/imageserve/683db81e216e72c04fed0eed/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  },
  {
   "name": "Daniel Tsai",
   "worth": 8.2,
   "rank": 440,
   "source": "Finance",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77d66a10380d0006fbc748/416x416.jpg?background=000000&cropX1=398&cropX2=3648&cropY1=821&cropY2=4073"
  },
  {
   "name": "Richard Tsai",
   "worth": 7.9,
   "rank": 461,
   "source": "Finance",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77d797d8e1ae0007b73737/416x416.jpg?background=000000&cropX1=70&cropX2=635&cropY1=31&cropY2=596"
  },
  {
   "name": "Tsai Eng-meng",
   "worth": 7.1,
   "rank": 557,
   "source": "Food, beverages",
   "photo": "https://specials-images.forbesimg.com/imageserve/58a0a4eda7ea431f321958b6/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=69&cropY2=813"
  },
  {
   "name": "Tsai Hong-tu",
   "worth": 7.1,
   "rank": 557,
   "source": "Finance",
   "photo": "https://specials-images.forbesimg.com/imageserve/6091b9de18caf49a8ffbc40f/416x416.jpg?background=000000&cropX1=0&cropX2=1014&cropY1=0&cropY2=1014"
  },
  {
   "name": "Tsai Cheng-ta",
   "worth": 6.9,
   "rank": 588,
   "source": "Finance",
   "photo": ""
  },
  {
   "name": "Jeffrey Koo, Jr.",
   "worth": 6.2,
   "rank": 677,
   "source": "Finance",
   "photo": "https://specials-images.forbesimg.com/imageserve/6a270ec0920dee4b3aa63c47/416x416.jpg?background=000000&cropX1=53&cropX2=707&cropY1=62&cropY2=716"
  },
  {
   "name": "Tsai Ming-kai",
   "worth": 6.0,
   "rank": 694,
   "source": "Semiconductors",
   "photo": "https://specials-images.forbesimg.com/imageserve/6091c61237664457e5a65df5/416x416.jpg?background=000000&cropX1=4&cropX2=318&cropY1=0&cropY2=314"
  },
  {
   "name": "Samuel Yin",
   "worth": 5.9,
   "rank": 712,
   "source": "Retail",
   "photo": "https://specials-images.forbesimg.com/imageserve/79f9f719edb1a954ae3fd1229a2f9924/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=63&cropY2=807"
  },
  {
   "name": "Andre Koo",
   "worth": 5.5,
   "rank": 762,
   "source": "Financial services",
   "photo": "https://specials-images.forbesimg.com/imageserve/6091bac098a99aea07723c48/416x416.jpg?background=000000&cropX1=2&cropX2=1572&cropY1=7&cropY2=1577"
  },
  {
   "name": "Lin Shu-hong",
   "worth": 5.4,
   "rank": 780,
   "source": "Petrochemicals",
   "photo": "https://specials-images.forbesimg.com/imageserve/63a0cb09c894b4f0c7e821a2/416x416.jpg?background=000000&cropX1=20&cropX2=3408&cropY1=64&cropY2=3456"
  },
  {
   "name": "Lin Tsung-Chi",
   "worth": 5.1,
   "rank": 837,
   "source": "Furniture rails",
   "photo": "https://specials-images.forbesimg.com/imageserve/683dc2beb9a23aff04049976/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  },
  {
   "name": "Lin Chen-hai",
   "worth": 4.8,
   "rank": 891,
   "source": "Real estate",
   "photo": "https://specials-images.forbesimg.com/imageserve/63a0ca7549b4b4d012f318fb/416x416.jpg?background=000000&cropX1=272&cropX2=959&cropY1=178&cropY2=866"
  },
  {
   "name": "Hsieh Wen-Ta",
   "worth": 4.6,
   "rank": 934,
   "source": "Semiconductor testing equipment",
   "photo": ""
  },
  {
   "name": "Yang Chang-Chih",
   "worth": 4.3,
   "rank": 984,
   "source": "Printed circuit board",
   "photo": ""
  }
 ],
 "hk": [
  {
   "name": "Robin Zeng",
   "worth": 53.2,
   "rank": 34,
   "source": "Batteries",
   "photo": "https://specials-images.forbesimg.com/imageserve/6aeb4a9e7fc7be74f67ddca0/416x416.jpg?background=000000&cropX1=1174&cropX2=2760&cropY1=71&cropY2=1656"
  },
  {
   "name": "Li Ka-shing",
   "worth": 47.0,
   "rank": 42,
   "source": "Diversified",
   "photo": "https://specials-images.forbesimg.com/imageserve/65d4c4432a6eece8368e841b/416x416.jpg?background=000000&cropX1=250&cropX2=1494&cropY1=226&cropY2=1471"
  },
  {
   "name": "Kwong Siu-hing",
   "worth": 20.7,
   "rank": 123,
   "source": "Real estate",
   "photo": "https://specials-images.forbesimg.com/imageserve/603522f7a9db4e55a215df75/416x416.jpg?background=000000&cropX1=144&cropX2=656&cropY1=1&cropY2=513"
  },
  {
   "name": "Zhou Qunfei & family",
   "worth": 17.1,
   "rank": 166,
   "source": "Smartphone screens",
   "photo": "https://specials-images.forbesimg.com/imageserve/6aeb51017fc7be74f67ddca2/416x416.jpg?background=000000&cropX1=322&cropX2=1484&cropY1=5&cropY2=1166"
  },
  {
   "name": "Peter Woo",
   "worth": 15.5,
   "rank": 186,
   "source": "Real estate",
   "photo": "https://specials-images.forbesimg.com/imageserve/620d2693995b45d70b8590b0/416x416.jpg?background=000000&cropX1=806&cropX2=1851&cropY1=642&cropY2=1687"
  },
  {
   "name": "Joseph Lau",
   "worth": 14.3,
   "rank": 202,
   "source": "Real estate",
   "photo": "https://specials-images.forbesimg.com/imageserve/65d4c5dda401ff9cf4b74438/416x416.jpg?background=000000&cropX1=583&cropX2=1313&cropY1=100&cropY2=830"
  },
  {
   "name": "Wang Laisheng",
   "worth": 11.5,
   "rank": 275,
   "source": "Electronics components",
   "photo": "https://specials-images.forbesimg.com/imageserve/6050f48ca1ab099ed6e290cc/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  },
  {
   "name": "Wang Laichun",
   "worth": 11.3,
   "rank": 281,
   "source": "Electronics components",
   "photo": "https://specials-images.forbesimg.com/imageserve/6aeb524350dd17c9fcb8e43c/416x416.jpg?background=000000&cropX1=61&cropX2=578&cropY1=37&cropY2=554"
  },
  {
   "name": "Gong Hongjia & family",
   "worth": 11.0,
   "rank": 293,
   "source": "Video surveillance",
   "photo": "https://specials-images.forbesimg.com/imageserve/5f89c0f2bea0bbe373992b7f/416x416.jpg?background=000000&cropX1=820&cropX2=1800&cropY1=631&cropY2=1612"
  },
  {
   "name": "Wu Jianshu",
   "worth": 10.5,
   "rank": 308,
   "source": "Auto parts",
   "photo": "https://specials-images.forbesimg.com/imageserve/67250326aa071f910ea5495b/416x416.jpg?background=000000&cropX1=1&cropX2=800&cropY1=1&cropY2=800"
  },
  {
   "name": "Li Ping",
   "worth": 10.2,
   "rank": 323,
   "source": "Batteries",
   "photo": "https://specials-images.forbesimg.com/imageserve/6182c14679844b6688e9678e/416x416.jpg?background=000000&cropX1=1460&cropX2=2555&cropY1=493&cropY2=1587"
  },
  {
   "name": "Zeng Fangqin",
   "worth": 9.8,
   "rank": 353,
   "source": "Smartphone components",
   "photo": "https://specials-images.forbesimg.com/imageserve/672507afcd0a31fe0c9be723/416x416.jpg?background=000000&cropX1=1&cropX2=800&cropY1=1&cropY2=800"
  },
  {
   "name": "Law Kar Po",
   "worth": 9.4,
   "rank": 370,
   "source": "Real estate",
   "photo": "https://specials-images.forbesimg.com/imageserve/60352d6353fe983e44f83a36/416x416.jpg?background=000000&cropX1=93&cropX2=909&cropY1=78&cropY2=894"
  },
  {
   "name": "Francis Choi",
   "worth": 8.0,
   "rank": 455,
   "source": "Real estate",
   "photo": "https://specials-images.forbesimg.com/imageserve/60352c8173054c64f4f83a36/416x416.jpg?background=000000&cropX1=0&cropX2=1638&cropY1=98&cropY2=1736"
  },
  {
   "name": "Michael Kadoorie",
   "worth": 7.7,
   "rank": 487,
   "source": "Hotels, energy",
   "photo": "https://specials-images.forbesimg.com/imageserve/63efa22f9c825f3107b8d5ae/416x416.jpg?background=000000&cropX1=784&cropX2=1174&cropY1=423&cropY2=813"
  },
  {
   "name": "Xu Hang",
   "worth": 7.3,
   "rank": 528,
   "source": "Medical devices",
   "photo": "https://specials-images.forbesimg.com/imageserve/6182bb73ac4ca523bf1e3a2c/416x416.jpg?background=000000&cropX1=304&cropX2=1307&cropY1=62&cropY2=1064"
  },
  {
   "name": "Richard Li",
   "worth": 6.9,
   "rank": 588,
   "source": "Insurance, telecom",
   "photo": "https://specials-images.forbesimg.com/imageserve/65d4c7bbf37542227f60948b/416x416.jpg?background=000000&cropX1=171&cropX2=812&cropY1=47&cropY2=689"
  },
  {
   "name": "Ruan Liping",
   "worth": 5.3,
   "rank": 806,
   "source": "Power strips",
   "photo": "https://specials-images.forbesimg.com/imageserve/654a5403d2b82a2d2ec91c50/416x416.jpg?background=000000&cropX1=1259&cropX2=4717&cropY1=0&cropY2=3456"
  },
  {
   "name": "Ruan Xueping",
   "worth": 5.3,
   "rank": 806,
   "source": "Power strip",
   "photo": "https://specials-images.forbesimg.com/imageserve/6725059b6ee6acdbddb85f6d/416x416.jpg?background=000000&cropX1=2&cropX2=800&cropY1=0&cropY2=798"
  },
  {
   "name": "Cho Tak Wong",
   "worth": 5.1,
   "rank": 837,
   "source": "Auto parts",
   "photo": "https://specials-images.forbesimg.com/imageserve/67250a3a94dde50120f79609/416x416.jpg?background=000000&cropX1=1314&cropX2=2725&cropY1=360&cropY2=1771"
  }
 ],
 "be": [
  {
   "name": "Eric Wittouck",
   "worth": 9.0,
   "rank": 392,
   "source": "Investments",
   "photo": ""
  },
  {
   "name": "Nicolas D'Ieteren",
   "worth": 5.5,
   "rank": 762,
   "source": "Auto parts, distribution",
   "photo": ""
  },
  {
   "name": "Fernand Huts",
   "worth": 5.1,
   "rank": 837,
   "source": "Logistics, transportation",
   "photo": "https://specials-images.forbesimg.com/imageserve/66182fd5bdb6d7f87f66c8fe/416x416.jpg?background=000000&cropX1=426&cropX2=1431&cropY1=207&cropY2=1212"
  },
  {
   "name": "Fabien Pinckaers",
   "worth": 4.5,
   "rank": 954,
   "source": "Software",
   "photo": "https://specials-images.forbesimg.com/imageserve/6619bd484f5aec5d9536ce3b/416x416.jpg?background=000000&cropX1=1811&cropX2=2807&cropY1=45&cropY2=1040"
  },
  {
   "name": "Alexandre Van Damme",
   "worth": 4.5,
   "rank": 954,
   "source": "ABInBev",
   "photo": ""
  },
  {
   "name": "Catheline Perier D'Ieteren",
   "worth": 3.6,
   "rank": 1189,
   "source": "Auto parts, distribution",
   "photo": ""
  },
  {
   "name": "Segolene Gallienne",
   "worth": 3.4,
   "rank": 1251,
   "source": "Steel, Investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/661959b1ca31f6927392a29d/416x416.jpg?background=000000&cropX1=189&cropX2=676&cropY1=116&cropY2=603"
  },
  {
   "name": "Theo Roussis",
   "worth": 3.3,
   "rank": 1285,
   "source": "Plastic",
   "photo": ""
  },
  {
   "name": "Gerald Frere",
   "worth": 3.0,
   "rank": 1406,
   "source": "Steel, investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/66183d02442da35bf4216379/416x416.jpg?background=000000&cropX1=0&cropX2=1696&cropY1=109&cropY2=1807"
  },
  {
   "name": "Pierre van der Mersch & family",
   "worth": 2.5,
   "rank": 1676,
   "source": "Investing",
   "photo": ""
  },
  {
   "name": "Pacal Vanhalst & family",
   "worth": 1.7,
   "rank": 2386,
   "source": "Industrial and agricultural equipment parts",
   "photo": ""
  },
  {
   "name": "Filip Balcaen & family",
   "worth": 1.5,
   "rank": 2600,
   "source": "Textiles",
   "photo": ""
  },
  {
   "name": "Roland Duchatelet & family",
   "worth": 1.5,
   "rank": 2600,
   "source": "Semiconductors",
   "photo": ""
  },
  {
   "name": "Luc Tack",
   "worth": 1.3,
   "rank": 2858,
   "source": "Textile, chemicals",
   "photo": "//specials-images.forbesimg.com/imageserve/5e741f3b2a573300068fcb31/416x416.jpg?background=000000&cropX1=22&cropX2=3430&cropY1=0&cropY2=3405"
  },
  {
   "name": "Charles Beauduin",
   "worth": 1.2,
   "rank": 3017,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "Phillippe Van de Vyvere",
   "worth": 1.2,
   "rank": 3017,
   "source": "Shipping Terminals",
   "photo": ""
  },
  {
   "name": "Bart van Malderen",
   "worth": 1.2,
   "rank": 3017,
   "source": "diapers",
   "photo": ""
  },
  {
   "name": "Jan Van Geet",
   "worth": 1.1,
   "rank": 3185,
   "source": "real estate developer",
   "photo": ""
  }
 ],
 "se": [
  {
   "name": "Stefan Persson",
   "worth": 24.2,
   "rank": 107,
   "source": "H&M",
   "photo": "https://specials-images.forbesimg.com/imageserve/5c721cd64bbe6f51818ab844/416x416.jpg?background=000000&cropX1=1176&cropX2=2731&cropY1=522&cropY2=2076"
  },
  {
   "name": "Antonia Ax:son Johnson & family",
   "worth": 14.8,
   "rank": 195,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5c721c55a7ea431000435142/416x416.jpg?background=000000&cropX1=624&cropX2=2349&cropY1=0&cropY2=1724"
  },
  {
   "name": "Finn Rausing",
   "worth": 11.8,
   "rank": 262,
   "source": "Packaging",
   "photo": "//specials-images.forbesimg.com/imageserve/58a285984bbe6f0e5586bbff/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=61&cropY2=805"
  },
  {
   "name": "Jorn Rausing",
   "worth": 11.8,
   "rank": 262,
   "source": "Packaging",
   "photo": "//specials-images.forbesimg.com/imageserve/58a2883b31358e1a35ab540d/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=50&cropY2=794"
  },
  {
   "name": "Kirsten Rausing",
   "worth": 11.8,
   "rank": 262,
   "source": "Packaging",
   "photo": "//specials-images.forbesimg.com/imageserve/58a2898531358e1a35ab5427/416x416.jpg?background=000000&cropX1=2&cropX2=744&cropY1=0&cropY2=743"
  },
  {
   "name": "Martin Lorentzon",
   "worth": 11.2,
   "rank": 284,
   "source": "Spotify",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77c832c7b02d000666ddee/416x416.jpg?background=000000&cropX1=337&cropX2=4121&cropY1=242&cropY2=4024"
  },
  {
   "name": "Carl Bennet",
   "worth": 10.7,
   "rank": 302,
   "source": "Investments",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77c36f10380d0006fbc5ec/416x416.jpg?background=000000&cropX1=560&cropX2=2262&cropY1=63&cropY2=1766"
  },
  {
   "name": "Fredrik Lundberg",
   "worth": 10.4,
   "rank": 313,
   "source": "Real estate, investments",
   "photo": "//specials-images.forbesimg.com/imageserve/5c7221af4bbe6f51818ab8bd/416x416.jpg?background=000000&cropX1=8&cropX2=2047&cropY1=0&cropY2=2040"
  },
  {
   "name": "Daniel Ek",
   "worth": 9.9,
   "rank": 346,
   "source": "Spotify",
   "photo": "https://specials-images.forbesimg.com/imageserve/619e6309d734b7239959f54f/416x416.jpg?background=000000&cropX1=607&cropX2=2136&cropY1=186&cropY2=1716"
  },
  {
   "name": "Frederik Paulsen",
   "worth": 7.7,
   "rank": 487,
   "source": "Health care",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77c610c7b02d000666ddb2/416x416.jpg?background=000000&cropX1=89&cropX2=1228&cropY1=40&cropY2=1178"
  },
  {
   "name": "Carl Douglas",
   "worth": 6.7,
   "rank": 612,
   "source": "Investments",
   "photo": "//specials-images.forbesimg.com/imageserve/5c72265e4bbe6f51818ab98c/416x416.jpg?background=000000&cropX1=17&cropX2=4690&cropY1=33&cropY2=4709"
  },
  {
   "name": "Eric Douglas",
   "worth": 6.5,
   "rank": 645,
   "source": "Investments",
   "photo": ""
  },
  {
   "name": "Sofia Högberg Schörling",
   "worth": 6.0,
   "rank": 694,
   "source": "Investments",
   "photo": ""
  },
  {
   "name": "Märta Schörling Andreen",
   "worth": 6.0,
   "rank": 694,
   "source": "Investments",
   "photo": ""
  },
  {
   "name": "Torbjorn Tornqvist",
   "worth": 5.4,
   "rank": 780,
   "source": "Oil trading",
   "photo": "//specials-images.forbesimg.com/imageserve/5c7223b031358e35dd26febc/416x416.jpg?background=000000&cropX1=34&cropX2=5639&cropY1=34&cropY2=5636"
  },
  {
   "name": "Erik Selin",
   "worth": 4.9,
   "rank": 869,
   "source": "Real estate",
   "photo": "//specials-images.forbesimg.com/imageserve/5c72233e31358e35dd26feb8/416x416.jpg?background=000000&cropX1=162&cropX2=679&cropY1=2&cropY2=520"
  },
  {
   "name": "Dan Olsson",
   "worth": 4.2,
   "rank": 1011,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77c453c7b02d000666dd7e/416x416.jpg?background=000000&cropX1=18&cropX2=1836&cropY1=188&cropY2=2007"
  },
  {
   "name": "Roger Samuelsson",
   "worth": 4.1,
   "rank": 1044,
   "source": "Drug delivery devices",
   "photo": "https://specials-images.forbesimg.com/imageserve/6619652775b5871001c1d75f/416x416.jpg?background=000000&cropX1=319&cropX2=2156&cropY1=601&cropY2=2440"
  },
  {
   "name": "Lottie Tham & family",
   "worth": 3.4,
   "rank": 1251,
   "source": "H&M",
   "photo": "//specials-images.forbesimg.com/imageserve/5c722543a7ea43100043518e/416x416.jpg?background=000000&cropX1=135&cropX2=1001&cropY1=63&cropY2=930"
  },
  {
   "name": "Katarina Martinson",
   "worth": 3.1,
   "rank": 1376,
   "source": "Investments",
   "photo": "//specials-images.forbesimg.com/imageserve/5c722b8b4bbe6f51818aba2b/416x416.jpg?background=000000&cropX1=182&cropX2=1014&cropY1=2&cropY2=833"
  }
 ],
 "ru": [
  {
   "name": "Alexey Mordashov & family",
   "worth": 37.0,
   "rank": 57,
   "source": "Steel, investments",
   "photo": "//specials-images.forbesimg.com/imageserve/5e87b07fbf94c200067fcf57/416x416.jpg?background=000000&cropX1=1002&cropX2=4157&cropY1=163&cropY2=3318"
  },
  {
   "name": "Vladimir Potanin",
   "worth": 29.7,
   "rank": 79,
   "source": "Metals",
   "photo": "//specials-images.forbesimg.com/imageserve/5e87ae86582b5d00068ce78c/416x416.jpg?background=000000&cropX1=1187&cropX2=4259&cropY1=272&cropY2=3347"
  },
  {
   "name": "Vagit Alekperov",
   "worth": 29.5,
   "rank": 81,
   "source": "Oil",
   "photo": "https://specials-images.forbesimg.com/imageserve/62291dbe5c22ffeaf37a7528/416x416.jpg?background=000000&cropX1=232&cropX2=1762&cropY1=83&cropY2=1614"
  },
  {
   "name": "Leonid Mikhelson & family",
   "worth": 28.3,
   "rank": 88,
   "source": "Gas, chemicals",
   "photo": "https://specials-images.forbesimg.com/imageserve/6229141941920264022edc8a/416x416.jpg?background=000000&cropX1=81&cropX2=3456&cropY1=941&cropY2=4318"
  },
  {
   "name": "Suleiman Kerimov & family",
   "worth": 25.7,
   "rank": 99,
   "source": "Gold",
   "photo": "https://specials-images.forbesimg.com/imageserve/62471d5c3ff014e6ce2b15f6/416x416.jpg?background=000000&cropX1=146&cropX2=2785&cropY1=0&cropY2=2639"
  },
  {
   "name": "Vladimir Lisin",
   "worth": 25.5,
   "rank": 101,
   "source": "Steel, transport",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77914ec7b02d000666d900/416x416.jpg?background=000000&cropX1=825&cropX2=3235&cropY1=50&cropY2=2459"
  },
  {
   "name": "Gennady Timchenko",
   "worth": 24.2,
   "rank": 107,
   "source": "Oil, gas",
   "photo": "https://specials-images.forbesimg.com/imageserve/622b778d7c4aefebd5cbea11/416x416.jpg?background=000000&cropX1=0&cropX2=2317&cropY1=426&cropY2=2744"
  },
  {
   "name": "Andrey Melnichenko & family",
   "worth": 20.4,
   "rank": 127,
   "source": "Fertilizers, coal",
   "photo": "//specials-images.forbesimg.com/imageserve/5c7eb6524bbe6f42abffe4ca/416x416.jpg?background=000000&cropX1=665&cropX2=2917&cropY1=100&cropY2=2353"
  },
  {
   "name": "Mikhail Fridman",
   "worth": 16.5,
   "rank": 175,
   "source": "Oil, banking, telecom",
   "photo": "https://specials-images.forbesimg.com/imageserve/622a4eacebc226db357a752a/416x416.jpg?background=000000&cropX1=228&cropX2=1253&cropY1=0&cropY2=1025"
  },
  {
   "name": "Alisher Usmanov",
   "worth": 14.5,
   "rank": 199,
   "source": "Steel, telecom, investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/607a044ee9910fe868a69505/416x416.jpg?background=000000&cropX1=183&cropX2=812&cropY1=23&cropY2=651"
  },
  {
   "name": "Viatcheslav Kantor",
   "worth": 12.0,
   "rank": 255,
   "source": "Fertilizer, real estate",
   "photo": "https://specials-images.forbesimg.com/imageserve/62471e214fd8b86f962b15f6/416x416.jpg?background=000000&cropX1=0&cropX2=1018&cropY1=516&cropY2=1534"
  },
  {
   "name": "Mikhail Prokhorov",
   "worth": 11.0,
   "rank": 293,
   "source": "Investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/6229148ba4b9db39c42edc8a/416x416.jpg?background=000000&cropX1=965&cropX2=3404&cropY1=200&cropY2=2639"
  },
  {
   "name": "Andrei Guryev & family",
   "worth": 10.8,
   "rank": 298,
   "source": "Fertilizers",
   "photo": "https://specials-images.forbesimg.com/imageserve/606c75e71798092c29d2e4c2/416x416.jpg?background=000000&cropX1=437&cropX2=3273&cropY1=67&cropY2=2902"
  },
  {
   "name": "German Khan",
   "worth": 10.6,
   "rank": 304,
   "source": "Oil, banking, telecom",
   "photo": "https://specials-images.forbesimg.com/imageserve/62471c96d9d016541f503f31/416x416.jpg?background=000000&cropX1=640&cropX2=3303&cropY1=0&cropY2=2660"
  },
  {
   "name": "Leonid Fedun",
   "worth": 10.3,
   "rank": 316,
   "source": "Oil",
   "photo": "//specials-images.forbesimg.com/imageserve/5e777f8cd8e1ae0007b72d4b/416x416.jpg?background=000000&cropX1=813&cropX2=4013&cropY1=22&cropY2=3225"
  },
  {
   "name": "Viktor Vekselberg",
   "worth": 10.2,
   "rank": 323,
   "source": "Metals, investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/62471db4daae70f1df2b15f6/416x416.jpg?background=000000&cropX1=537&cropX2=2441&cropY1=13&cropY2=1917"
  },
  {
   "name": "Iskander Makhmudov",
   "worth": 9.7,
   "rank": 359,
   "source": "Mining, metals, machinery",
   "photo": "//specials-images.forbesimg.com/imageserve/5c71a2faa7ea4310004348d4/416x416.jpg?background=000000&cropX1=457&cropX2=1515&cropY1=80&cropY2=1139"
  },
  {
   "name": "Roman Abramovich & family",
   "worth": 9.3,
   "rank": 372,
   "source": "Steel, investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/62291a5d0ec641a4c77a7528/416x416.jpg?background=000000&cropX1=615&cropX2=2814&cropY1=7&cropY2=2205"
  },
  {
   "name": "Viktor Rashnikov",
   "worth": 9.3,
   "rank": 372,
   "source": "Steel",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77906c10380d0006fbc0ec/416x416.jpg?background=000000&cropX1=534&cropX2=1689&cropY1=53&cropY2=1208"
  },
  {
   "name": "Alexei Kuzmichev",
   "worth": 8.3,
   "rank": 430,
   "source": "Oil, banking, telecom",
   "photo": "https://specials-images.forbesimg.com/imageserve/6230aa328e8bff4b3673de07/416x416.jpg?background=000000&cropX1=594&cropX2=3042&cropY1=0&cropY2=2450"
  }
 ],
 "br": [
  {
   "name": "Eduardo Saverin",
   "worth": 35.9,
   "rank": 59,
   "source": "Facebook",
   "photo": "https://specials-images.forbesimg.com/imageserve/6a959a19913f49fe85cf28ad/416x416.jpg?background=000000&cropX1=1245&cropX2=2479&cropY1=149&cropY2=1382"
  },
  {
   "name": "Andre Esteves",
   "worth": 20.2,
   "rank": 131,
   "source": "Banking",
   "photo": "https://specials-images.forbesimg.com/imageserve/6a8de3ab5d82d150e4f5009d/416x416.jpg?background=000000&cropX1=291&cropX2=791&cropY1=137&cropY2=638"
  },
  {
   "name": "Jorge Paulo Lemann & family",
   "worth": 19.8,
   "rank": 137,
   "source": "Beer",
   "photo": "https://specials-images.forbesimg.com/imageserve/5c6cc0bfa7ea437e33f375c1/416x416.jpg?background=000000&cropX1=1589&cropX2=3189&cropY1=0&cropY2=1599"
  },
  {
   "name": "Fernando Roberto Moreira Salles",
   "worth": 9.9,
   "rank": 346,
   "source": "Banking, minerals",
   "photo": "https://specials-images.forbesimg.com/imageserve/61a52212402ed8086d7a1ac9/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  },
  {
   "name": "Pedro Moreira Salles",
   "worth": 9.1,
   "rank": 383,
   "source": "Banking, minerals",
   "photo": "//specials-images.forbesimg.com/imageserve/5e7437fd2a573300068fccbf/416x416.jpg?background=000000&cropX1=1022&cropX2=2667&cropY1=0&cropY2=1644"
  },
  {
   "name": "Jorge Moll Filho & family",
   "worth": 7.5,
   "rank": 509,
   "source": "Hospitals",
   "photo": "//specials-images.forbesimg.com/imageserve/5c6ccd99a7ea437e33f37640/416x416.jpg?background=000000&cropX1=304&cropX2=987&cropY1=0&cropY2=683"
  },
  {
   "name": "Max Van Hoegaerden Herrmann Telles",
   "worth": 7.4,
   "rank": 520,
   "source": "Beer",
   "photo": ""
  },
  {
   "name": "Carlos Alberto Sicupira & family",
   "worth": 6.9,
   "rank": 588,
   "source": "Beer",
   "photo": "//specials-images.forbesimg.com/imageserve/5a8ddcfd4bbe6f2652f6287e/416x416.jpg?background=000000&cropX1=124&cropX2=661&cropY1=0&cropY2=537"
  },
  {
   "name": "Miguel Krigsner",
   "worth": 6.8,
   "rank": 595,
   "source": "Cosmetics",
   "photo": "//specials-images.forbesimg.com/imageserve/b9ab1ce76ad01ef77189b9172be31aa1/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=60&cropY2=804"
  },
  {
   "name": "Alex Behring",
   "worth": 5.8,
   "rank": 720,
   "source": "Investments",
   "photo": ""
  },
  {
   "name": "Joesley Batista",
   "worth": 5.4,
   "rank": 780,
   "source": "Beef processing",
   "photo": "//specials-images.forbesimg.com/imageserve/5e74298e07adf00006db9ec0/416x416.jpg?background=000000&cropX1=913&cropX2=4756&cropY1=0&cropY2=3840"
  },
  {
   "name": "Wesley Batista",
   "worth": 5.4,
   "rank": 780,
   "source": "Beef packing",
   "photo": "//specials-images.forbesimg.com/imageserve/5e743b6610380d0006bdaccf/416x416.jpg?background=000000&cropX1=417&cropX2=3079&cropY1=6&cropY2=2667"
  },
  {
   "name": "Joao Moreira Salles",
   "worth": 5.1,
   "rank": 837,
   "source": "Banking, minerals",
   "photo": "//specials-images.forbesimg.com/imageserve/5c6cc5aa31358e1c187f10b2/416x416.jpg?background=000000&cropX1=1638&cropX2=5117&cropY1=7&cropY2=3488"
  },
  {
   "name": "Walther Moreira Salles Junior",
   "worth": 5.1,
   "rank": 837,
   "source": "Banking, minerals",
   "photo": "//specials-images.forbesimg.com/imageserve/5c6cc6b34bbe6f3a74231da2/416x416.jpg?background=000000&cropX1=266&cropX2=1269&cropY1=2&cropY2=1005"
  },
  {
   "name": "Roberto Sallouti",
   "worth": 4.7,
   "rank": 908,
   "source": "banking",
   "photo": "https://specials-images.forbesimg.com/imageserve/69af276a488b00594d8f870c/416x416.jpg?background=000000&cropX1=219&cropX2=1426&cropY1=278&cropY2=1486"
  },
  {
   "name": "Jose Joao Abdalla Filho",
   "worth": 4.2,
   "rank": 1011,
   "source": "Investments",
   "photo": ""
  },
  {
   "name": "Maurizio Billi",
   "worth": 4.2,
   "rank": 1011,
   "source": "Generic drugs",
   "photo": "//specials-images.forbesimg.com/imageserve/5a7b8e8ea7ea43169012f07e/416x416.jpg?background=000000&cropX1=307&cropX2=843&cropY1=812&cropY2=1349"
  },
  {
   "name": "Joao Roberto Marinho",
   "worth": 4.1,
   "rank": 1044,
   "source": "Media",
   "photo": "//specials-images.forbesimg.com/imageserve/5a7b7fd231358e4955acddb8/416x416.jpg?background=000000&cropX1=234&cropX2=1084&cropY1=2&cropY2=853"
  },
  {
   "name": "Jose Roberto Marinho",
   "worth": 4.1,
   "rank": 1044,
   "source": "Media",
   "photo": "https://specials-images.forbesimg.com/imageserve/603e8f5d4a2df75cef4fb25a/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  },
  {
   "name": "Alceu Elias Feldmann & family",
   "worth": 3.7,
   "rank": 1163,
   "source": "Fertilizer",
   "photo": "//specials-images.forbesimg.com/imageserve/5c6ccb8631358e1c187f1105/416x416.jpg?background=000000&cropX1=19&cropX2=617&cropY1=5&cropY2=603"
  }
 ],
 "sa": [
  {
   "name": "Prince Alwaleed Bin Talal Alsaud",
   "worth": 19.9,
   "rank": 135,
   "source": "investments",
   "photo": "//specials-images.forbesimg.com/imageserve/5e779508d8e1ae0007b72f3e/416x416.jpg?background=000000&cropX1=950&cropX2=4271&cropY1=14&cropY2=3334"
  },
  {
   "name": "Sulaiman Al Habib",
   "worth": 10.2,
   "rank": 323,
   "source": "Hospital group",
   "photo": ""
  },
  {
   "name": "Abdullah bin Sulaiman Al Rajhi",
   "worth": 2.6,
   "rank": 1611,
   "source": "Banking",
   "photo": ""
  },
  {
   "name": "Emad Al Muhaidib",
   "worth": 2.5,
   "rank": 1676,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "Essam Al Muhaidib",
   "worth": 2.3,
   "rank": 1834,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "Sulaiman Al Muhaidib",
   "worth": 2.3,
   "rank": 1834,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "Abdullah Al Othaim",
   "worth": 2.2,
   "rank": 1913,
   "source": "Grocery stores, malls",
   "photo": "https://specials-images.forbesimg.com/imageserve/67eebd8a282bc5a5c4376022/416x416.jpg?background=000000&cropX1=5&cropX2=1408&cropY1=39&cropY2=1442"
  },
  {
   "name": "Ibrahim Al Muhaidib",
   "worth": 2.1,
   "rank": 1982,
   "source": "Real estate, investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/69b093f1365b72fddb662ffc/416x416.jpg?background=000000&cropX1=0&cropX2=889&cropY1=135&cropY2=1024"
  },
  {
   "name": "Abdullah Amer Al Nahdi",
   "worth": 2.0,
   "rank": 2052,
   "source": "Pharmacies",
   "photo": ""
  },
  {
   "name": "Mohammad Abunayyan",
   "worth": 1.6,
   "rank": 2481,
   "source": "Diversified",
   "photo": "https://specials-images.forbesimg.com/imageserve/67e459c39da6d4016563b5ad/416x416.jpg?background=000000&cropX1=1371&cropX2=2297&cropY1=188&cropY2=1113"
  },
  {
   "name": "Yousuf Mohammad Jamjoom",
   "worth": 1.4,
   "rank": 2712,
   "source": "Pharmaceuticals",
   "photo": ""
  },
  {
   "name": "Ajlan bin Abdulaziz Al-Ajlan",
   "worth": 1.3,
   "rank": 2858,
   "source": "Real estate, investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/69b092f00eac90eae22b92ba/416x416.jpg?background=000000&cropX1=0&cropX2=992&cropY1=53&cropY2=1045"
  }
 ],
 "mx": [
  {
   "name": "Carlos Slim Helu & family",
   "worth": 125.0,
   "rank": 16,
   "source": "Telecom",
   "photo": "//specials-images.forbesimg.com/imageserve/5c76ba144bbe6f24ad99c613/416x416.jpg?background=000000&cropX1=0&cropX2=3005&cropY1=389&cropY2=3395"
  },
  {
   "name": "Germán Larrea Mota Velasco & family",
   "worth": 67.1,
   "rank": 30,
   "source": "Mining",
   "photo": "//specials-images.forbesimg.com/imageserve/597a47174bbe6f3eb800b6b8/416x416.jpg?background=000000&cropX1=1901&cropX2=3603&cropY1=368&cropY2=2069"
  },
  {
   "name": "Alejandro Baillères Gual & family",
   "worth": 19.5,
   "rank": 140,
   "source": "Diversified",
   "photo": "https://specials-images.forbesimg.com/imageserve/62443652a45fa465e7b19281/416x416.jpg?background=000000&cropX1=1765&cropX2=2862&cropY1=434&cropY2=1530"
  },
  {
   "name": "Maria Asuncion Aramburuzabala & family",
   "worth": 9.3,
   "rank": 372,
   "source": "Beer, investments",
   "photo": "//specials-images.forbesimg.com/imageserve/5e76f7b2d8e1ae0007b727e2/416x416.jpg?background=000000&cropX1=1710&cropX2=3155&cropY1=282&cropY2=1726"
  },
  {
   "name": "Carlos Hank Rhon & family",
   "worth": 4.6,
   "rank": 934,
   "source": "Banking",
   "photo": "//specials-images.forbesimg.com/imageserve/5a7fcbf031358e4955ad2203/416x416.jpg?background=000000&cropX1=221&cropX2=1028&cropY1=88&cropY2=895"
  },
  {
   "name": "Fernando Chico Pardo",
   "worth": 3.8,
   "rank": 1137,
   "source": "Airport management",
   "photo": "//specials-images.forbesimg.com/imageserve/5c7850314bbe6f0583123c77/416x416.jpg?background=000000&cropX1=154&cropX2=858&cropY1=16&cropY2=720"
  },
  {
   "name": "Ricardo Salinas Pliego & family",
   "worth": 3.7,
   "rank": 1163,
   "source": "Retail, media",
   "photo": "//specials-images.forbesimg.com/imageserve/5e76f7eed8e1ae0007b727e6/416x416.jpg?background=000000&cropX1=704&cropX2=1950&cropY1=125&cropY2=1371"
  },
  {
   "name": "Antonio Del Valle Ruiz & family",
   "worth": 3.6,
   "rank": 1189,
   "source": "Chemicals",
   "photo": "//specials-images.forbesimg.com/imageserve/5a7fca614bbe6f2652f53674/416x416.jpg?background=000000&cropX1=364&cropX2=2631&cropY1=4&cropY2=2272"
  },
  {
   "name": "Rufino Vigil Gonzalez",
   "worth": 3.1,
   "rank": 1376,
   "source": "Steel",
   "photo": "//specials-images.forbesimg.com/imageserve/442e1e3ce8c058cb0c8d31e6555c38df/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=110&cropY2=854"
  },
  {
   "name": "David Peñaloza Alanís",
   "worth": 2.7,
   "rank": 1560,
   "source": "Toll roads",
   "photo": ""
  },
  {
   "name": "Enrique Coppel Luken",
   "worth": 2.4,
   "rank": 1755,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "Cynthia Helena Grossman Fleishman",
   "worth": 2.2,
   "rank": 1913,
   "source": "Arca Continental",
   "photo": ""
  },
  {
   "name": "Manuel Arango Arias",
   "worth": 2.1,
   "rank": 1982,
   "source": "Walmart Mexico",
   "photo": ""
  },
  {
   "name": "Roberto Hernandez Ramirez",
   "worth": 2.1,
   "rank": 1982,
   "source": "Banking, investments",
   "photo": "//specials-images.forbesimg.com/imageserve/5e76f83c10380d0006fbb96f/416x416.jpg?background=000000&cropX1=495&cropX2=1411&cropY1=178&cropY2=1093"
  },
  {
   "name": "Juan Domingo Beckmann Legorreta & family",
   "worth": 2.0,
   "rank": 2052,
   "source": "Tequila",
   "photo": "https://specials-images.forbesimg.com/imageserve/624439ba862ca3a399859094/416x416.jpg?background=000000&cropX1=651&cropX2=1461&cropY1=111&cropY2=921"
  },
  {
   "name": "Rubén Coppel Luken",
   "worth": 1.9,
   "rank": 2177,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "Alberto Coppel Luken",
   "worth": 1.8,
   "rank": 2274,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "José Coppel Luken",
   "worth": 1.8,
   "rank": 2274,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "Agustín Coppel Luken",
   "worth": 1.6,
   "rank": 2481,
   "source": "Diversified",
   "photo": "https://specials-images.forbesimg.com/imageserve/661d649009c7f89309117c9d/416x416.jpg?background=000000&cropX1=468&cropX2=1145&cropY1=13&cropY2=690"
  },
  {
   "name": "Fernando Espinosa Abdalá",
   "worth": 1.6,
   "rank": 2481,
   "source": "Pharmaceuticals",
   "photo": ""
  }
 ],
 "sg": [
  {
   "name": "Jason Chang",
   "worth": 14.2,
   "rank": 204,
   "source": "Semiconductors",
   "photo": "//specials-images.forbesimg.com/imageserve/5fc2a1468e3fa5f7e688c992791f5e72/416x416.jpg?background=000000&cropX1=26&cropX2=698&cropY1=102&cropY2=774"
  },
  {
   "name": "Li Xiting",
   "worth": 11.2,
   "rank": 284,
   "source": "Medical devices",
   "photo": "https://specials-images.forbesimg.com/imageserve/61114d1ee2a2505345419c4e/416x416.jpg?background=000000&cropX1=0&cropX2=949&cropY1=0&cropY2=950"
  },
  {
   "name": "Philip Ng",
   "worth": 7.2,
   "rank": 542,
   "source": "Real Estate",
   "photo": ""
  },
  {
   "name": "Robert Ng",
   "worth": 7.1,
   "rank": 557,
   "source": "Real estate",
   "photo": ""
  },
  {
   "name": "Forrest Li",
   "worth": 6.8,
   "rank": 595,
   "source": "Online gaming, e-commerce",
   "photo": "https://specials-images.forbesimg.com/imageserve/6a959bee94a20e7d408a5cce/416x416.jpg?background=000000&cropX1=15&cropX2=2700&cropY1=108&cropY2=2793"
  },
  {
   "name": "Zhang Yong",
   "worth": 6.7,
   "rank": 612,
   "source": "Restaurants",
   "photo": "https://specials-images.forbesimg.com/imageserve/636e8e0841270345dafa6443/416x416.jpg?background=000000&cropX1=27&cropX2=412&cropY1=31&cropY2=416"
  },
  {
   "name": "Jason Jiang",
   "worth": 4.7,
   "rank": 908,
   "source": "Advertising",
   "photo": "//specials-images.forbesimg.com/imageserve/5e7546f92a573300068feaf6/416x416.jpg?background=000000&cropX1=1128&cropX2=2758&cropY1=55&cropY2=1684"
  },
  {
   "name": "Ji Qi",
   "worth": 4.2,
   "rank": 1011,
   "source": "Hotels, motels",
   "photo": "https://specials-images.forbesimg.com/imageserve/5c6e98b7a7ea431000430481/416x416.jpg?background=000000&cropX1=16&cropX2=3648&cropY1=164&cropY2=3799"
  },
  {
   "name": "Kuok Khoon Hong",
   "worth": 4.1,
   "rank": 1044,
   "source": "Palm oil",
   "photo": ""
  },
  {
   "name": "April Goh",
   "worth": 4.0,
   "rank": 1074,
   "source": "Paints",
   "photo": ""
  },
  {
   "name": "Gang Ye",
   "worth": 4.0,
   "rank": 1074,
   "source": "Online gaming, e-commerce",
   "photo": "//specials-images.forbesimg.com/imageserve/5d6005f595808800097db1c4/416x416.jpg?background=000000&cropX1=610&cropX2=4182&cropY1=168&cropY2=3740"
  },
  {
   "name": "Kwek Leng Beng",
   "worth": 3.9,
   "rank": 1108,
   "source": "Diversified",
   "photo": "https://specials-images.forbesimg.com/imageserve/68b7311fe3ee124b7051ca4a/416x416.jpg?background=000000&cropX1=603&cropX2=1561&cropY1=135&cropY2=1092"
  },
  {
   "name": "Choo Chong Ngen",
   "worth": 3.0,
   "rank": 1406,
   "source": "Hotels",
   "photo": "https://specials-images.forbesimg.com/imageserve/631761ff8417e4652b8c36ad/416x416.jpg?background=000000&cropX1=915&cropX2=2708&cropY1=38&cropY2=1831"
  },
  {
   "name": "Zhang Lei",
   "worth": 3.0,
   "rank": 1406,
   "source": "Investments",
   "photo": ""
  },
  {
   "name": "Kwek Leng Kee",
   "worth": 2.8,
   "rank": 1504,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "Sam Goi",
   "worth": 2.7,
   "rank": 1560,
   "source": "Frozen foods",
   "photo": "https://specials-images.forbesimg.com/imageserve/6a959f94ac984bb78e1b4af8/416x416.jpg?background=000000&cropX1=1257&cropX2=1860&cropY1=59&cropY2=662"
  },
  {
   "name": "Wee Ee Cheong",
   "worth": 2.7,
   "rank": 1560,
   "source": "Banking",
   "photo": "https://specials-images.forbesimg.com/imageserve/661d6ca3f1828e88cf5ce9bb/416x416.jpg?background=000000&cropX1=1450&cropX2=3900&cropY1=179&cropY2=2632"
  },
  {
   "name": "Liang Xinjun",
   "worth": 2.6,
   "rank": 1611,
   "source": "Investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/66d73081bf253330068fdfc4/416x416.jpg?background=000000&cropX1=36&cropX2=872&cropY1=155&cropY2=990"
  },
  {
   "name": "Shu Ping",
   "worth": 2.6,
   "rank": 1611,
   "source": "Restaurants",
   "photo": "https://specials-images.forbesimg.com/imageserve/6050f48ca1ab099ed6e290cc/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  },
  {
   "name": "Oei Hong Leong",
   "worth": 2.5,
   "rank": 1676,
   "source": "Investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/61115a5bd5d51f7f93419c4e/416x416.jpg?background=000000&cropX1=0&cropX2=671&cropY1=0&cropY2=671"
  }
 ],
 "il": [
  {
   "name": "Idan Ofer",
   "worth": 34.6,
   "rank": 61,
   "source": "Shipping",
   "photo": "//specials-images.forbesimg.com/imageserve/5e76cd8010380d0006fbb808/416x416.jpg?background=000000&cropX1=25&cropX2=1096&cropY1=93&cropY2=1164"
  },
  {
   "name": "Eyal Ofer",
   "worth": 33.6,
   "rank": 62,
   "source": "Real estate, shipping",
   "photo": "https://specials-images.forbesimg.com/imageserve/660c1a1c7931863e499fb8c4/416x416.jpg?background=000000&cropX1=137&cropX2=1211&cropY1=52&cropY2=1127"
  },
  {
   "name": "Michael Federmann & family",
   "worth": 10.1,
   "rank": 332,
   "source": "Defense, hotels",
   "photo": "//specials-images.forbesimg.com/imageserve/5c70c75931358e35dd26ecc7/416x416.jpg?background=000000&cropX1=378&cropX2=1419&cropY1=97&cropY2=1138"
  },
  {
   "name": "Yuri Milner",
   "worth": 8.7,
   "rank": 407,
   "source": "Tech investments",
   "photo": "//specials-images.forbesimg.com/imageserve/5e7792c5c7b02d000666d919/416x416.jpg?background=000000&cropX1=288&cropX2=2738&cropY1=20&cropY2=2468"
  },
  {
   "name": "Yitzhak Tshuva",
   "worth": 8.3,
   "rank": 430,
   "source": "Real estate",
   "photo": "//specials-images.forbesimg.com/imageserve/5c70c47831358e35dd26ecba/416x416.jpg?background=000000&cropX1=2&cropX2=932&cropY1=7&cropY2=936"
  },
  {
   "name": "Teddy Sagi",
   "worth": 7.1,
   "rank": 557,
   "source": "Gambling software",
   "photo": "//specials-images.forbesimg.com/imageserve/58a2357231358e1a35ab4fc2/416x416.jpg?background=000000&cropX1=81&cropX2=566&cropY1=77&cropY2=562"
  },
  {
   "name": "Arnon Milchan",
   "worth": 6.4,
   "rank": 653,
   "source": "Movie making",
   "photo": "//specials-images.forbesimg.com/imageserve/5e76cb7e10380d0006fbb7f7/416x416.jpg?background=000000&cropX1=760&cropX2=3509&cropY1=84&cropY2=2831"
  },
  {
   "name": "Shari Arison",
   "worth": 6.0,
   "rank": 694,
   "source": "Carnival Cruises",
   "photo": "//specials-images.forbesimg.com/imageserve/3eda39cc3957e62baacfa44070afb0e0/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=16&cropY2=760"
  },
  {
   "name": "Shaul Shani",
   "worth": 5.2,
   "rank": 823,
   "source": "Telecom",
   "photo": "//specials-images.forbesimg.com/imageserve/5c70c53fa7ea431000433e99/416x416.jpg?background=000000&cropX1=0&cropX2=600&cropY1=24&cropY2=624"
  },
  {
   "name": "Gil Shwed",
   "worth": 4.5,
   "rank": 954,
   "source": "Software",
   "photo": "//specials-images.forbesimg.com/imageserve/5c70c5fa4bbe6f79c5474086/416x416.jpg?background=000000&cropX1=3541&cropX2=5409&cropY1=1250&cropY2=3117"
  },
  {
   "name": "David Wertheim",
   "worth": 3.7,
   "rank": 1163,
   "source": "Coca-Cola Israel",
   "photo": ""
  },
  {
   "name": "Liora Ofer",
   "worth": 3.4,
   "rank": 1251,
   "source": "Investments",
   "photo": "//specials-images.forbesimg.com/imageserve/58b87439a7ea431f321a7a5f/416x416.jpg?background=000000&cropX1=111&cropX2=681&cropY1=15&cropY2=585"
  },
  {
   "name": "Shlomo Eliahu",
   "worth": 3.2,
   "rank": 1325,
   "source": "Insurance",
   "photo": ""
  },
  {
   "name": "Arkady Volozh",
   "worth": 3.2,
   "rank": 1325,
   "source": "Search engine",
   "photo": "//specials-images.forbesimg.com/imageserve/5e777950c7b02d000666d736/416x416.jpg?background=000000&cropX1=665&cropX2=3862&cropY1=7&cropY2=3201"
  },
  {
   "name": "Shmuel Harlap",
   "worth": 3.0,
   "rank": 1406,
   "source": "Automotive",
   "photo": "//specials-images.forbesimg.com/imageserve/5a90cc2ca7ea434a0c272532/416x416.jpg?background=000000&cropX1=27&cropX2=4254&cropY1=528&cropY2=4757"
  },
  {
   "name": "Danna Azrieli",
   "worth": 2.9,
   "rank": 1440,
   "source": "Real estate",
   "photo": ""
  },
  {
   "name": "Tali Griffel",
   "worth": 2.9,
   "rank": 1440,
   "source": "Financial Services",
   "photo": ""
  },
  {
   "name": "Niva Gurevitch",
   "worth": 2.9,
   "rank": 1440,
   "source": "FInancial Services",
   "photo": ""
  },
  {
   "name": "Sylvan Adams",
   "worth": 2.8,
   "rank": 1504,
   "source": "Real Estate",
   "photo": "https://specials-images.forbesimg.com/imageserve/67e46520af9b4b964ea4d0d5/416x416.jpg?background=000000&cropX1=1344&cropX2=5051&cropY1=200&cropY2=3906"
  },
  {
   "name": "Adam Neumann",
   "worth": 2.8,
   "rank": 1504,
   "source": "WeWork",
   "photo": "https://specials-images.forbesimg.com/imageserve/640f9728b347b28105216409/416x416.jpg?background=000000&cropX1=0&cropX2=1017&cropY1=150&cropY2=1168"
  }
 ],
 "ie": [
  {
   "name": "John Collison",
   "worth": 17.5,
   "rank": 162,
   "source": "Payment software",
   "photo": "//specials-images.forbesimg.com/imageserve/5e76c91ed8e1ae0007b725d7/416x416.jpg?background=000000&cropX1=389&cropX2=1167&cropY1=132&cropY2=910"
  },
  {
   "name": "Patrick Collison",
   "worth": 17.5,
   "rank": 162,
   "source": "Payment software",
   "photo": "https://specials-images.forbesimg.com/imageserve/619e651e6b47f0c29e025b72/416x416.jpg?background=000000&cropX1=0&cropX2=1080&cropY1=0&cropY2=1080"
  },
  {
   "name": "John Grayken",
   "worth": 7.5,
   "rank": 509,
   "source": "Private equity",
   "photo": "//specials-images.forbesimg.com/imageserve/56cb6be7e4b062f6b59a3d38/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=5&cropY2=749"
  },
  {
   "name": "Shapoor Mistry",
   "worth": 6.3,
   "rank": 664,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "John Dorrance, III.",
   "worth": 3.2,
   "rank": 1325,
   "source": "Campbell Soup",
   "photo": "//specials-images.forbesimg.com/imageserve/5ab944eda7ea432fbc1d2d9c/416x416.jpg?background=000000&cropX1=0&cropX2=400&cropY1=0&cropY2=400"
  },
  {
   "name": "Firoz Mistry",
   "worth": 3.1,
   "rank": 1376,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "Zahan Mistry",
   "worth": 3.1,
   "rank": 1376,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "Denis O'Brien",
   "worth": 3.1,
   "rank": 1376,
   "source": "Telecom",
   "photo": "//specials-images.forbesimg.com/imageserve/5e76c70fc7b02d000666d2ae/416x416.jpg?background=000000&cropX1=220&cropX2=1482&cropY1=50&cropY2=1311"
  },
  {
   "name": "Eugene Murtagh",
   "worth": 2.9,
   "rank": 1440,
   "source": "Building materials",
   "photo": ""
  },
  {
   "name": "Dermot Desmond",
   "worth": 2.3,
   "rank": 1834,
   "source": "Finance",
   "photo": "//specials-images.forbesimg.com/imageserve/5e76c7dc10380d0006fbb7db/416x416.jpg?background=000000&cropX1=79&cropX2=695&cropY1=2&cropY2=619"
  },
  {
   "name": "Jim Thompson & family",
   "worth": 2.3,
   "rank": 1834,
   "source": "Logistics",
   "photo": "https://specials-images.forbesimg.com/imageserve/63efec1272d392a076ed2987/416x416.jpg?background=000000&cropX1=537&cropX2=1495&cropY1=77&cropY2=1034"
  },
  {
   "name": "John Armitage",
   "worth": 2.2,
   "rank": 1913,
   "source": "Hedge funds",
   "photo": "//specials-images.forbesimg.com/imageserve/5c70c20631358e35dd26ec94/416x416.jpg?background=000000&cropX1=314&cropX2=1628&cropY1=1224&cropY2=2537"
  },
  {
   "name": "Philip O'Doherty",
   "worth": 1.9,
   "rank": 2177,
   "source": "Information technology",
   "photo": ""
  }
 ],
 "ae": [
  {
   "name": "Hussain Sajwani",
   "worth": 15.3,
   "rank": 190,
   "source": "Real estate",
   "photo": "https://specials-images.forbesimg.com/imageserve/603d60e6d1100129fa70b050/416x416.jpg?background=000000&cropX1=382&cropX2=1181&cropY1=216&cropY2=1015"
  },
  {
   "name": "Pavel Durov",
   "worth": 6.6,
   "rank": 623,
   "source": "Messaging app",
   "photo": "https://specials-images.forbesimg.com/imageserve/605e44a746821557fdbd3e15/416x416.jpg?background=000000&cropX1=0&cropX2=1080&cropY1=0&cropY2=1080"
  },
  {
   "name": "Abdulla Al Futtaim & family",
   "worth": 4.8,
   "rank": 891,
   "source": "Auto dealers, investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/62fa59a265f7542457fe6376/416x416.jpg?background=000000&cropX1=1147&cropX2=2946&cropY1=87&cropY2=1885"
  },
  {
   "name": "Abdulla bin Ahmad Al Ghurair & family",
   "worth": 4.5,
   "rank": 954,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5a988f2e4bbe6f0fa8271657/416x416.jpg?background=000000&cropX1=648&cropX2=1589&cropY1=256&cropY2=1197"
  },
  {
   "name": "Waleed Mohammad Al Zaabi",
   "worth": 3.4,
   "rank": 1251,
   "source": "Real estate",
   "photo": "https://specials-images.forbesimg.com/imageserve/6890ee7b0270960ce29921f5/416x416.jpg?background=000000&cropX1=135&cropX2=723&cropY1=150&cropY2=738"
  },
  {
   "name": "Mohamed Alabbar",
   "worth": 3.0,
   "rank": 1406,
   "source": "Real estate, restaurants",
   "photo": "https://specials-images.forbesimg.com/imageserve/67e472c49fb76013b0e6eaa9/416x416.jpg?background=000000&cropX1=1451&cropX2=2880&cropY1=297&cropY2=1724"
  },
  {
   "name": "Hussain Binghatti Aljbori",
   "worth": 2.5,
   "rank": 1676,
   "source": "Real estate",
   "photo": ""
  },
  {
   "name": "Abbas Sajwani",
   "worth": 1.9,
   "rank": 2177,
   "source": "Real estate",
   "photo": "https://specials-images.forbesimg.com/imageserve/69b0938fb68c7f9a720047a2/416x416.jpg?background=000000&cropX1=474&cropX2=1971&cropY1=435&cropY2=1933"
  }
 ],
 "pt": [
  {
   "name": "Maria Fernanda Amorim & family",
   "worth": 7.6,
   "rank": 498,
   "source": "Energy, investments",
   "photo": ""
  }
 ],
 "pl": [
  {
   "name": "Michal Solowow",
   "worth": 5.9,
   "rank": 712,
   "source": "Investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/6426ed3a2dc404c9e8217d97/416x416.jpg?background=000000&cropX1=0&cropX2=1784&cropY1=102&cropY2=1888"
  },
  {
   "name": "Tomasz Biernacki",
   "worth": 5.7,
   "rank": 730,
   "source": "Supermarkets",
   "photo": "https://specials-images.forbesimg.com/imageserve/61a52212402ed8086d7a1ac9/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  },
  {
   "name": "Jerzy Starak",
   "worth": 5.5,
   "rank": 762,
   "source": "Pharmaceuticals",
   "photo": "//specials-images.forbesimg.com/imageserve/5c717efe4bbe6f24567ae7f7/416x416.jpg?background=000000&cropX1=109&cropX2=977&cropY1=3&cropY2=872"
  },
  {
   "name": "Zygmunt Solorz & family",
   "worth": 2.6,
   "rank": 1611,
   "source": "TV broadcasting",
   "photo": "//specials-images.forbesimg.com/imageserve/56cbd399e4b062f6b59a4865/416x416.jpg?background=000000&cropX1=0&cropX2=720&cropY1=3&cropY2=723"
  },
  {
   "name": "Pawel Marchewka",
   "worth": 2.2,
   "rank": 1913,
   "source": "Videogames",
   "photo": ""
  },
  {
   "name": "Dominika Kulczyk",
   "worth": 2.1,
   "rank": 1982,
   "source": "Diversified",
   "photo": "https://specials-images.forbesimg.com/imageserve/642b3599641e50b0dfdeb16e/416x416.jpg?background=000000&cropX1=729&cropX2=1209&cropY1=1132&cropY2=1612"
  },
  {
   "name": "Zbigniew Juroszek & family",
   "worth": 1.9,
   "rank": 2177,
   "source": "Real estate, gambling",
   "photo": "https://specials-images.forbesimg.com/imageserve/606dd027c57d33c71827fbec/416x416.jpg?background=000000&cropX1=1216&cropX2=2021&cropY1=198&cropY2=1003"
  },
  {
   "name": "Piotr Dabkowski",
   "worth": 1.8,
   "rank": 2274,
   "source": "AI voice cloning",
   "photo": ""
  },
  {
   "name": "Sebastian Kulczyk",
   "worth": 1.8,
   "rank": 2274,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5e770c39c7b02d000666d431/416x416.jpg?background=000000&cropX1=1829&cropX2=3974&cropY1=771&cropY2=2917"
  },
  {
   "name": "Mati Staniszewski",
   "worth": 1.8,
   "rank": 2274,
   "source": "AI voice cloning",
   "photo": ""
  },
  {
   "name": "Rafal Brzoska",
   "worth": 1.1,
   "rank": 3185,
   "source": "parcel lockers",
   "photo": ""
  },
  {
   "name": "Dariusz Milek",
   "worth": 1.1,
   "rank": 3185,
   "source": "real estate, retail",
   "photo": ""
  }
 ],
 "za": [
  {
   "name": "Johann Rupert & family",
   "worth": 16.1,
   "rank": 178,
   "source": "Luxury goods",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77abf210380d0006fbc437/416x416.jpg?background=000000&cropX1=69&cropX2=901&cropY1=177&cropY2=1009"
  },
  {
   "name": "Nicky Oppenheimer & family",
   "worth": 10.6,
   "rank": 304,
   "source": "Diamonds",
   "photo": "https://specials-images.forbesimg.com/imageserve/6009d4608122193e45aeabc9/416x416.jpg?background=000000&cropX1=314&cropX2=2176&cropY1=1006&cropY2=2869"
  },
  {
   "name": "Patrice Motsepe",
   "worth": 4.3,
   "rank": 984,
   "source": "Mining",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77ad2cd8e1ae0007b73263/416x416.jpg?background=000000&cropX1=1014&cropX2=3703&cropY1=21&cropY2=2710"
  },
  {
   "name": "Michiel Le Roux",
   "worth": 3.8,
   "rank": 1137,
   "source": "Banking",
   "photo": "//specials-images.forbesimg.com/imageserve/5a80fc894bbe6f2652f543fb/416x416.jpg?background=000000&cropX1=87&cropX2=542&cropY1=0&cropY2=455"
  },
  {
   "name": "Koos Bekker",
   "worth": 3.6,
   "rank": 1189,
   "source": "Media, investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/600ae661a8213429e2ca1f4e/416x416.jpg?background=000000&cropX1=497&cropX2=1828&cropY1=0&cropY2=1332"
  },
  {
   "name": "Jannie Mouton & family",
   "worth": 2.7,
   "rank": 1560,
   "source": "financial services",
   "photo": "//specials-images.forbesimg.com/imageserve/8ab9cfd81c126830ba99bde49a2fdc07/416x416.jpg?background=000000&cropX1=105&cropX2=636&cropY1=16&cropY2=548"
  },
  {
   "name": "Christoffel Wiese",
   "worth": 1.9,
   "rank": 2177,
   "source": "retail",
   "photo": "//specials-images.forbesimg.com/imageserve/5a80fb33a7ea431690133f0a/416x416.jpg?background=000000&cropX1=1537&cropX2=3611&cropY1=0&cropY2=2074"
  },
  {
   "name": "Paul Van Zuydam",
   "worth": 1.7,
   "rank": 2386,
   "source": "Le Creuset",
   "photo": ""
  }
 ],
 "tr": [
  {
   "name": "Hamdi Ulukaya",
   "worth": 13.5,
   "rank": 219,
   "source": "Greek yogurt",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77e12210380d0006fbc828/416x416.jpg?background=000000&cropX1=303&cropX2=2947&cropY1=23&cropY2=2667"
  },
  {
   "name": "Murat Ulker",
   "worth": 5.3,
   "rank": 806,
   "source": "Food",
   "photo": "//specials-images.forbesimg.com/imageserve/97fc228669c9fca0e18d1de9ab1f9021/416x416.jpg?background=000000&cropX1=47&cropX2=683&cropY1=82&cropY2=719"
  },
  {
   "name": "Saban Cemil Kazanci",
   "worth": 4.9,
   "rank": 869,
   "source": "Energy",
   "photo": ""
  },
  {
   "name": "Erman Ilicak",
   "worth": 3.8,
   "rank": 1137,
   "source": "Construction",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77e041c7b02d000666e08f/416x416.jpg?background=000000&cropX1=1180&cropX2=2828&cropY1=33&cropY2=1679"
  },
  {
   "name": "Ferit Faik Sahenk",
   "worth": 3.2,
   "rank": 1325,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77e0be10380d0006fbc815/416x416.jpg?background=000000&cropX1=139&cropX2=727&cropY1=5&cropY2=592"
  },
  {
   "name": "Semahat Sevim Arsel",
   "worth": 2.9,
   "rank": 1440,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5c725a27a7ea4310004353c6/416x416.jpg?background=000000&cropX1=164&cropX2=600&cropY1=31&cropY2=467"
  },
  {
   "name": "Filiz Sahenk",
   "worth": 2.9,
   "rank": 1440,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5a70dd074bbe6f2652f40843/416x416.jpg?background=000000&cropX1=101&cropX2=1676&cropY1=0&cropY2=1577"
  },
  {
   "name": "Selçuk Bayraktar",
   "worth": 2.7,
   "rank": 1560,
   "source": "Military drones",
   "photo": "https://specials-images.forbesimg.com/imageserve/661ea5cefe9ab31215bc04a7/416x416.jpg?background=000000&cropX1=584&cropX2=1299&cropY1=38&cropY2=754"
  },
  {
   "name": "Feridun Gecgel",
   "worth": 2.7,
   "rank": 1560,
   "source": "Utility Equipment",
   "photo": ""
  },
  {
   "name": "Ipek Kirac",
   "worth": 2.7,
   "rank": 1560,
   "source": "Diversified",
   "photo": "https://specials-images.forbesimg.com/imageserve/606b34b786f364150d7361ff/416x416.jpg?background=000000&cropX1=85&cropX2=575&cropY1=1&cropY2=491"
  },
  {
   "name": "Mustafa Rahmi Koc",
   "worth": 2.6,
   "rank": 1611,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/56cc5097e4b062f6b59a505c/416x416.jpg?background=000000&cropX1=2&cropX2=738&cropY1=95&cropY2=831"
  },
  {
   "name": "Mehmet Sinan & Family Tara",
   "worth": 2.5,
   "rank": 1676,
   "source": "Construction",
   "photo": "//specials-images.forbesimg.com/imageserve/58b7569ba7ea431f321a6ff9/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=39&cropY2=783"
  },
  {
   "name": "Haluk Bayraktar",
   "worth": 2.4,
   "rank": 1755,
   "source": "Military drones",
   "photo": "https://specials-images.forbesimg.com/imageserve/661f01a4c838cac5a19a895c/416x416.jpg?background=000000&cropX1=480&cropX2=957&cropY1=193&cropY2=669"
  },
  {
   "name": "Ahmet Calik",
   "worth": 2.3,
   "rank": 1834,
   "source": "Energy, banking, construction",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77de68d8e1ae0007b73860/416x416.jpg?background=000000&cropX1=1616&cropX2=2709&cropY1=60&cropY2=1152"
  },
  {
   "name": "Mustafa Kucuk",
   "worth": 2.2,
   "rank": 1913,
   "source": "Fashion retail",
   "photo": "//specials-images.forbesimg.com/imageserve/5a70e937a7ea43169012254c/416x416.jpg?background=000000&cropX1=81&cropX2=946&cropY1=460&cropY2=1325"
  },
  {
   "name": "Mehmet Ali Aydinlar",
   "worth": 2.1,
   "rank": 1982,
   "source": "Hospitals",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77e1f010380d0006fbc836/416x416.jpg?background=000000&cropX1=157&cropX2=1201&cropY1=35&cropY2=1080"
  },
  {
   "name": "Sezai Bacaksiz",
   "worth": 2.0,
   "rank": 2052,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5a70d3e631358e4955ac0a68/416x416.jpg?background=000000&cropX1=117&cropX2=1154&cropY1=325&cropY2=1362"
  },
  {
   "name": "Sefik Yilmaz Dizdar",
   "worth": 2.0,
   "rank": 2052,
   "source": "Fashion retail",
   "photo": "//specials-images.forbesimg.com/imageserve/58b75117a7ea431f321a6fd6/416x416.jpg?background=000000&cropX1=11&cropX2=697&cropY1=73&cropY2=759"
  },
  {
   "name": "Nihat Ozdemir",
   "worth": 2.0,
   "rank": 2052,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77e30e10380d0006fbc84b/416x416.jpg?background=000000&cropX1=805&cropX2=2976&cropY1=76&cropY2=2246"
  },
  {
   "name": "Husnu Ozyegin",
   "worth": 2.0,
   "rank": 2052,
   "source": "finance, diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5e77e1a8d8e1ae0007b7386e/416x416.jpg?background=000000&cropX1=1035&cropX2=2696&cropY1=135&cropY2=1797"
  }
 ],
 "dk": [
  {
   "name": "Anders Holch Povlsen",
   "worth": 16.9,
   "rank": 171,
   "source": "Fashion retail",
   "photo": "//specials-images.forbesimg.com/imageserve/5e75908fc7b02d000666c3be/416x416.jpg?background=000000&cropX1=329&cropX2=1870&cropY1=44&cropY2=1585"
  },
  {
   "name": "Sofie Kirk Kristiansen",
   "worth": 8.3,
   "rank": 430,
   "source": "Lego",
   "photo": "https://specials-images.forbesimg.com/imageserve/5b968f964bbe6f30c1b16dd2/416x416.jpg?background=000000&cropX1=0&cropX2=416&cropY1=0&cropY2=416"
  },
  {
   "name": "Thomas Kirk Kristiansen",
   "worth": 8.3,
   "rank": 430,
   "source": "Lego",
   "photo": "//specials-images.forbesimg.com/imageserve/5a8709334bbe6f2652f5bfdb/416x416.jpg?background=000000&cropX1=86&cropX2=713&cropY1=111&cropY2=737"
  },
  {
   "name": "Agnete Kirk Thinggaard",
   "worth": 8.3,
   "rank": 430,
   "source": "Lego",
   "photo": "//specials-images.forbesimg.com/imageserve/5e759038c7b02d000666c3bb/416x416.jpg?background=000000&cropX1=326&cropX2=548&cropY1=107&cropY2=329"
  },
  {
   "name": "Kjeld Kirk Kristiansen",
   "worth": 7.4,
   "rank": 520,
   "source": "Lego",
   "photo": "//specials-images.forbesimg.com/imageserve/5e75910010380d0006fba934/416x416.jpg?background=000000&cropX1=1367&cropX2=2999&cropY1=0&cropY2=1634"
  },
  {
   "name": "Niels Peter Louis-Hansen",
   "worth": 4.7,
   "rank": 908,
   "source": "Medical devices",
   "photo": "//specials-images.forbesimg.com/imageserve/d0b9926c84cb83dc19638faf3e09ff04/416x416.jpg?background=000000&cropX1=2&cropX2=744&cropY1=11&cropY2=754"
  },
  {
   "name": "Bent Jensen & Family",
   "worth": 2.5,
   "rank": 1676,
   "source": "electric systems",
   "photo": ""
  },
  {
   "name": "Martin Moller Nielsen",
   "worth": 1.3,
   "rank": 2858,
   "source": "Aircraft leasing",
   "photo": "https://specials-images.forbesimg.com/imageserve/632b491b3265f4d9da44b124/416x416.jpg?background=000000&cropX1=18&cropX2=1000&cropY1=199&cropY2=1181"
  }
 ],
 "at": [
  {
   "name": "Mark Mateschitz",
   "worth": 45.8,
   "rank": 43,
   "source": "Red Bull",
   "photo": "https://specials-images.forbesimg.com/imageserve/642b2ae09caa113a6ce1c15e/416x416.jpg?background=000000&cropX1=898&cropX2=3376&cropY1=239&cropY2=2714"
  },
  {
   "name": "Johann Graf",
   "worth": 11.0,
   "rank": 293,
   "source": "Gambling",
   "photo": "//specials-images.forbesimg.com/imageserve/957d0594c392bd2f95bec45493d2be9c/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=97&cropY2=841"
  },
  {
   "name": "Georg Stumpf",
   "worth": 9.7,
   "rank": 359,
   "source": "Real estate, construction",
   "photo": "https://specials-images.forbesimg.com/imageserve/624cbc33807cbaccbcea5453/416x416.jpg?background=000000&cropX1=568&cropX2=1380&cropY1=224&cropY2=1037"
  },
  {
   "name": "Reinold Geiger",
   "worth": 4.0,
   "rank": 1074,
   "source": "Beauty products",
   "photo": "//specials-images.forbesimg.com/imageserve/5e741c9807adf00006db9df9/416x416.jpg?background=000000&cropX1=287&cropX2=563&cropY1=98&cropY2=374"
  },
  {
   "name": "Wolfgang Leitner",
   "worth": 3.8,
   "rank": 1137,
   "source": "Engineering",
   "photo": "https://specials-images.forbesimg.com/imageserve/603e8f5d4a2df75cef4fb25a/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  },
  {
   "name": "Toto Wolff",
   "worth": 2.7,
   "rank": 1560,
   "source": "Sports",
   "photo": "https://specials-images.forbesimg.com/imageserve/642c344503d1b87a1be1c15b/416x416.jpg?background=000000&cropX1=1035&cropX2=2344&cropY1=146&cropY2=1455"
  },
  {
   "name": "Ulrich Mommert & family",
   "worth": 1.7,
   "rank": 2386,
   "source": "Lighting",
   "photo": ""
  },
  {
   "name": "Michael Tojner",
   "worth": 1.6,
   "rank": 2481,
   "source": "Batteries, investments",
   "photo": "//specials-images.forbesimg.com/imageserve/5e8b669213f3c100062748e6/416x416.jpg?background=000000&cropX1=0&cropX2=4000&cropY1=720&cropY2=4723"
  }
 ],
 "id": [
  {
   "name": "Prajogo Pangestu",
   "worth": 28.6,
   "rank": 84,
   "source": "Petrochemicals, energy",
   "photo": "https://specials-images.forbesimg.com/imageserve/6b196c3a22a9d031aa3728cf/416x416.jpg?background=000000&cropX1=367&cropX2=1825&cropY1=259&cropY2=1717"
  },
  {
   "name": "Low Tuck Kwong",
   "worth": 20.2,
   "rank": 131,
   "source": "Coal",
   "photo": "https://specials-images.forbesimg.com/imageserve/638e24ef7ed4f1a8cd55d457/416x416.jpg?background=000000&cropX1=0&cropX2=1080&cropY1=212&cropY2=1292"
  },
  {
   "name": "R. Budi Hartono",
   "worth": 19.6,
   "rank": 139,
   "source": "Banking, tobacco",
   "photo": "https://specials-images.forbesimg.com/imageserve/6b196b6ea3a2cb5d5fc07009/416x416.jpg?background=000000&cropX1=207&cropX2=737&cropY1=210&cropY2=740"
  },
  {
   "name": "Michael Hartono",
   "worth": 18.9,
   "rank": 149,
   "source": "Banking, tobacco",
   "photo": "https://specials-images.forbesimg.com/imageserve/5c70b46c4bbe6f79c5473f84/416x416.jpg?background=000000&cropX1=286&cropX2=2548&cropY1=78&cropY2=2340"
  },
  {
   "name": "Anthoni Salim",
   "worth": 13.1,
   "rank": 228,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "Tahir & family",
   "worth": 10.6,
   "rank": 304,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5c70b5384bbe6f79c5473f96/416x416.jpg?background=000000&cropX1=247&cropX2=3585&cropY1=469&cropY2=3810"
  },
  {
   "name": "Otto Toto Sugiri",
   "worth": 9.4,
   "rank": 370,
   "source": "Data centers",
   "photo": "https://specials-images.forbesimg.com/imageserve/61ae60d615d0f02296b90539/416x416.jpg?background=000000&cropX1=0&cropX2=1438&cropY1=265&cropY2=1704"
  },
  {
   "name": "Sri Prakash Lohia",
   "worth": 8.6,
   "rank": 412,
   "source": "Petrochemicals",
   "photo": "https://specials-images.forbesimg.com/imageserve/656f85d85e83bdf14a2797cd/416x416.jpg?background=000000&cropX1=0&cropX2=647&cropY1=0&cropY2=647"
  },
  {
   "name": "Marina Budiman",
   "worth": 6.7,
   "rank": 612,
   "source": "Data centers",
   "photo": "https://specials-images.forbesimg.com/imageserve/61ae5ff33e1e9250c36c19fd/416x416.jpg?background=000000&cropX1=214&cropX2=1767&cropY1=366&cropY2=1920"
  },
  {
   "name": "Lim Hariyanto Wijaya Sarwono",
   "worth": 6.4,
   "rank": 653,
   "source": "Palm oil, nickel mining",
   "photo": "https://specials-images.forbesimg.com/imageserve/1d675e162263166f77c91af6452294de/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=37&cropY2=781"
  },
  {
   "name": "Agoes Projosasmito",
   "worth": 5.9,
   "rank": 712,
   "source": "Mining, investment",
   "photo": "https://specials-images.forbesimg.com/imageserve/6938a44ea6c61fb34d70e8d0/416x416.jpg?background=000000&cropX1=106&cropX2=1102&cropY1=24&cropY2=1020"
  },
  {
   "name": "Haryanto Tjiptodihardjo",
   "worth": 5.0,
   "rank": 852,
   "source": "Manufacturing",
   "photo": "https://specials-images.forbesimg.com/imageserve/638e27dc70b0a050c9570670/416x416.jpg?background=000000&cropX1=150&cropX2=968&cropY1=17&cropY2=835"
  },
  {
   "name": "Chairul Tanjung",
   "worth": 4.9,
   "rank": 869,
   "source": "Diversified",
   "photo": "https://specials-images.forbesimg.com/imageserve/656f867568dbeddfe3ae0624/416x416.jpg?background=000000&cropX1=210&cropX2=1019&cropY1=242&cropY2=1052"
  },
  {
   "name": "Theodore Rachmat",
   "worth": 4.5,
   "rank": 954,
   "source": "Diversified",
   "photo": "https://specials-images.forbesimg.com/imageserve/61b1119cf67a29909ad56fb4/416x416.jpg?background=000000&cropX1=68&cropX2=2155&cropY1=41&cropY2=2129"
  },
  {
   "name": "Han Arming Hanafia",
   "worth": 4.4,
   "rank": 972,
   "source": "Data centers",
   "photo": ""
  },
  {
   "name": "Sukanto Tanoto",
   "worth": 4.3,
   "rank": 984,
   "source": "Diversified",
   "photo": "https://specials-images.forbesimg.com/imageserve/61b1136780aff2711dd56fb4/416x416.jpg?background=000000&cropX1=489&cropX2=3226&cropY1=308&cropY2=3045"
  },
  {
   "name": "Peter Sondakh",
   "worth": 3.8,
   "rank": 1137,
   "source": "Investments",
   "photo": "//specials-images.forbesimg.com/imageserve/5c09702ca7ea437059198481/416x416.jpg?background=000000&cropX1=40&cropX2=1486&cropY1=463&cropY2=1908"
  },
  {
   "name": "Dewi Kam",
   "worth": 3.6,
   "rank": 1189,
   "source": "Coal",
   "photo": ""
  },
  {
   "name": "Martua Sitorus",
   "worth": 3.6,
   "rank": 1189,
   "source": "Palm oil",
   "photo": "//specials-images.forbesimg.com/imageserve/5834b29931358e698ada7d4b/416x416.jpg?background=000000&cropX1=50&cropX2=668&cropY1=53&cropY2=672"
  },
  {
   "name": "Manoj Punjabi",
   "worth": 3.3,
   "rank": 1285,
   "source": "Movies",
   "photo": "https://specials-images.forbesimg.com/imageserve/6938a4bfaed1f54b69fb6547/416x416.jpg?background=000000&cropX1=433&cropX2=1691&cropY1=383&cropY2=1642"
  }
 ],
 "th": [
  {
   "name": "Dhanin Chearavanont",
   "worth": 19.9,
   "rank": 135,
   "source": "Diversified",
   "photo": "https://specials-images.forbesimg.com/imageserve/64a6e56a5b21dc15ce4c321c/416x416.jpg?background=000000&cropX1=5&cropX2=1894&cropY1=0&cropY2=1889"
  },
  {
   "name": "Sarath Ratanavadi",
   "worth": 18.1,
   "rank": 157,
   "source": "Energy",
   "photo": "https://specials-images.forbesimg.com/imageserve/6863fb67c048d4c3b9daafa2/416x416.jpg?background=000000&cropX1=348&cropX2=994&cropY1=298&cropY2=945"
  },
  {
   "name": "Charoen Sirivadhanabhakdi & family",
   "worth": 12.2,
   "rank": 251,
   "source": "Beverage, Real Estate",
   "photo": "https://specials-images.forbesimg.com/imageserve/60d9ed504bb9397d72570f0a/416x416.jpg?background=000000&cropX1=0&cropX2=600&cropY1=0&cropY2=600"
  },
  {
   "name": "Sumet Jiaravanon",
   "worth": 7.3,
   "rank": 528,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5c724fe5a7ea43100043538d/416x416.jpg?background=000000&cropX1=4&cropX2=473&cropY1=61&cropY2=530"
  },
  {
   "name": "Jaran Chiaravanont",
   "worth": 7.2,
   "rank": 542,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5c7250454bbe6f51818abbbd/416x416.jpg?background=000000&cropX1=64&cropX2=475&cropY1=70&cropY2=481"
  },
  {
   "name": "Somurai Jaruphnit",
   "worth": 4.7,
   "rank": 908,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "Prasert Prasarttong-Osoth",
   "worth": 3.9,
   "rank": 1108,
   "source": "Hospitals, airline",
   "photo": "https://specials-images.forbesimg.com/imageserve/6a4d152150135ad7b70b456d/416x416.jpg?background=000000&cropX1=297&cropX2=1077&cropY1=129&cropY2=909"
  },
  {
   "name": "Sathien Sathientham",
   "worth": 3.2,
   "rank": 1325,
   "source": "Energy drinks",
   "photo": "https://specials-images.forbesimg.com/imageserve/64a6eaf0627c310e348aa487/416x416.jpg?background=000000&cropX1=181&cropX2=591&cropY1=62&cropY2=473"
  },
  {
   "name": "Manas Chiaravanond",
   "worth": 2.4,
   "rank": 1755,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "Phongthep Chiaravanont",
   "worth": 2.4,
   "rank": 1755,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "Prathip Chiravanond",
   "worth": 2.4,
   "rank": 1755,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "Somsri Lamsam",
   "worth": 2.4,
   "rank": 1755,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "Wichai Thongtang",
   "worth": 2.2,
   "rank": 1913,
   "source": "Healthcare, Investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/60d9f1892014462fc79cb54d/416x416.jpg?background=000000&cropX1=0&cropX2=844&cropY1=0&cropY2=844"
  },
  {
   "name": "Harald Link",
   "worth": 1.6,
   "rank": 2481,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5e78c6e2d8e1ae0007b74175/416x416.jpg?background=000000&cropX1=875&cropX2=2263&cropY1=1435&cropY2=2824"
  },
  {
   "name": "Thaksin Shinawatra",
   "worth": 1.6,
   "rank": 2481,
   "source": "Investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/6a4d15ca30472d05b806b0ed/416x416.jpg?background=000000&cropX1=266&cropX2=1766&cropY1=20&cropY2=1519"
  },
  {
   "name": "Surin Upatkoon",
   "worth": 1.6,
   "rank": 2481,
   "source": "Telecom, lotteries, insurance",
   "photo": "//specials-images.forbesimg.com/imageserve/58a783104bbe6f0e5587106d/416x416.jpg?background=000000&cropX1=0&cropX2=744&cropY1=248&cropY2=992"
  },
  {
   "name": "William Heinecke",
   "worth": 1.5,
   "rank": 2600,
   "source": "Hotels",
   "photo": "https://specials-images.forbesimg.com/imageserve/667c40402fed21058fa21218/416x416.jpg?background=000000&cropX1=52&cropX2=964&cropY1=27&cropY2=939"
  },
  {
   "name": "Winai Teawsomboonkij",
   "worth": 1.2,
   "rank": 3017,
   "source": "Food",
   "photo": "https://specials-images.forbesimg.com/imageserve/667c41c9ad393c0fe011e625/416x416.jpg?background=000000&cropX1=706&cropX2=1289&cropY1=3&cropY2=587"
  },
  {
   "name": "Nutchamai Thanombooncharoen",
   "worth": 1.2,
   "rank": 3017,
   "source": "Energy drinks",
   "photo": "//specials-images.forbesimg.com/imageserve/59272a0231358e03e5598181/416x416.jpg?background=000000&cropX1=135&cropX2=526&cropY1=100&cropY2=492"
  },
  {
   "name": "Prayudh Mahagitsiri",
   "worth": 1.1,
   "rank": 3185,
   "source": "Coffee, shipping",
   "photo": "https://specials-images.forbesimg.com/imageserve/64a6ea43ad19f93be68aa488/416x416.jpg?background=000000&cropX1=380&cropX2=1799&cropY1=380&cropY2=1800"
  }
 ],
 "my": [
  {
   "name": "Robert Kuok",
   "worth": 14.2,
   "rank": 204,
   "source": "Palm oil, shipping, property",
   "photo": "//specials-images.forbesimg.com/imageserve/5c70f2834bbe6f79c547439c/416x416.jpg?background=000000&cropX1=86&cropX2=2585&cropY1=350&cropY2=2851"
  },
  {
   "name": "Quek Leng Chan",
   "worth": 7.6,
   "rank": 498,
   "source": "Banking, property",
   "photo": "//specials-images.forbesimg.com/imageserve/9bbc3bf3ec43d1372354224b2f0c3ae6/416x416.jpg?background=000000&cropX1=2&cropX2=744&cropY1=44&cropY2=787"
  },
  {
   "name": "Lee Thiam Wah",
   "worth": 6.8,
   "rank": 595,
   "source": "Retailing",
   "photo": "https://specials-images.forbesimg.com/imageserve/67e4553ddd8c5ee9074efa95/416x416.jpg?background=000000&cropX1=461&cropX2=924&cropY1=177&cropY2=640"
  },
  {
   "name": "Koon Poh Keong",
   "worth": 6.5,
   "rank": 645,
   "source": "Aluminum",
   "photo": "//specials-images.forbesimg.com/imageserve/5e76f19110380d0006fbb941/416x416.jpg?background=000000&cropX1=1353&cropX2=3563&cropY1=471&cropY2=2682"
  },
  {
   "name": "Jeffrey Cheah",
   "worth": 5.6,
   "rank": 749,
   "source": "Property, healthcare",
   "photo": "https://specials-images.forbesimg.com/imageserve/60b1347251f17bebdaec4356/416x416.jpg?background=000000&cropX1=567&cropX2=1266&cropY1=122&cropY2=821"
  },
  {
   "name": "Lee Yeow Chor",
   "worth": 4.6,
   "rank": 934,
   "source": "Palm oil, property",
   "photo": ""
  },
  {
   "name": "Lee Yeow Seng",
   "worth": 4.0,
   "rank": 1074,
   "source": "Palm oil, property",
   "photo": ""
  },
  {
   "name": "Syed Mokhtar AlBukhary",
   "worth": 3.7,
   "rank": 1163,
   "source": "Engineering, automotive",
   "photo": "//specials-images.forbesimg.com/imageserve/5e5fd978e1e617000758d5f3/416x416.jpg?background=000000&cropX1=304&cropX2=1210&cropY1=208&cropY2=1114"
  },
  {
   "name": "Kie Chie Wong",
   "worth": 2.5,
   "rank": 1676,
   "source": "Investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/67aa6194ec9eb460c0ac3f5e/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  },
  {
   "name": "Diona Teh Li Shian",
   "worth": 2.0,
   "rank": 2052,
   "source": "Banking",
   "photo": ""
  },
  {
   "name": "Lillian Teh Li Ming",
   "worth": 2.0,
   "rank": 2052,
   "source": "Banking",
   "photo": ""
  },
  {
   "name": "Lillyn Teh Li Hua",
   "worth": 2.0,
   "rank": 2052,
   "source": "Finance",
   "photo": ""
  },
  {
   "name": "William Teh Lee Pang",
   "worth": 2.0,
   "rank": 2052,
   "source": "Banking",
   "photo": ""
  },
  {
   "name": "Lim Kok Thay",
   "worth": 1.9,
   "rank": 2177,
   "source": "Casinos",
   "photo": "https://specials-images.forbesimg.com/imageserve/67fd4f4c81732c414f26cade/416x416.jpg?background=000000&cropX1=0&cropX2=832&cropY1=59&cropY2=892"
  },
  {
   "name": "Lee Kar Whatt",
   "worth": 1.8,
   "rank": 2274,
   "source": "Dollar store",
   "photo": "https://specials-images.forbesimg.com/imageserve/69dd7a9391a04ae769ccd9e3/416x416.jpg?background=000000&cropX1=208&cropX2=1119&cropY1=128&cropY2=1040"
  },
  {
   "name": "Lau Cho Kun",
   "worth": 1.7,
   "rank": 2386,
   "source": "Palm oil, property",
   "photo": "https://specials-images.forbesimg.com/imageserve/6050f48ca1ab099ed6e290cc/416x416.jpg?background=000000&cropX1=0&cropX2=800&cropY1=0&cropY2=800"
  },
  {
   "name": "Tan Yu Yeh",
   "worth": 1.6,
   "rank": 2481,
   "source": "Retail",
   "photo": ""
  },
  {
   "name": "Koon Poh Ming",
   "worth": 1.4,
   "rank": 2712,
   "source": "aluminum",
   "photo": "//specials-images.forbesimg.com/imageserve/5e5e7ae144b78400068be27e/416x416.jpg?background=000000&cropX1=1838&cropX2=3940&cropY1=461&cropY2=2562"
  },
  {
   "name": "Cheah Cheng Hye",
   "worth": 1.3,
   "rank": 2858,
   "source": "Investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/69dd7b2eae75f22c18dde625/416x416.jpg?background=000000&cropX1=1020&cropX2=2408&cropY1=176&cropY2=1564"
  },
  {
   "name": "David Kong",
   "worth": 1.3,
   "rank": 2858,
   "source": "Funeral services",
   "photo": "https://specials-images.forbesimg.com/imageserve/6470d84bf3e7ccee779d86b2/416x416.jpg?background=000000&cropX1=220&cropX2=1207&cropY1=31&cropY2=1018"
  }
 ],
 "no": [
  {
   "name": "Torstein Hagen",
   "worth": 18.4,
   "rank": 153,
   "source": "Cruises",
   "photo": "//specials-images.forbesimg.com/imageserve/5e7b9a2c15b23e00065239fc/416x416.jpg?background=000000&cropX1=735&cropX2=2850&cropY1=0&cropY2=2114"
  },
  {
   "name": "Odd Reitan & family",
   "worth": 9.1,
   "rank": 383,
   "source": "Retail, real estate",
   "photo": "//specials-images.forbesimg.com/imageserve/5c715d574bbe6f79c54746f9/416x416.jpg?background=000000&cropX1=2485&cropX2=4872&cropY1=21&cropY2=2407"
  },
  {
   "name": "Andreas Halvorsen",
   "worth": 8.0,
   "rank": 455,
   "source": "Hedge funds",
   "photo": "//specials-images.forbesimg.com/imageserve/5e770248d8e1ae0007b72880/416x416.jpg?background=000000&cropX1=57&cropX2=2601&cropY1=0&cropY2=2543"
  },
  {
   "name": "Kjell Inge Rokke",
   "worth": 7.7,
   "rank": 487,
   "source": "Shipping, seafood",
   "photo": "//specials-images.forbesimg.com/imageserve/58a244daa7ea431f32197300/416x416.jpg?background=000000&cropX1=167&cropX2=573&cropY1=55&cropY2=461"
  },
  {
   "name": "Gustav Magnar Witzoe",
   "worth": 4.4,
   "rank": 972,
   "source": "Fish farming",
   "photo": "//specials-images.forbesimg.com/imageserve/5e9f5e1092076f000700e668/416x416.jpg?background=000000&cropX1=2108&cropX2=3710&cropY1=729&cropY2=2332"
  },
  {
   "name": "Ivar Tollefsen",
   "worth": 4.2,
   "rank": 1011,
   "source": "Real estate",
   "photo": "//specials-images.forbesimg.com/imageserve/5a9058534bbe6f0fa8266031/416x416.jpg?background=000000&cropX1=46&cropX2=1031&cropY1=78&cropY2=1064"
  },
  {
   "name": "Caroline Hagen Kjos",
   "worth": 3.3,
   "rank": 1285,
   "source": "Conglomerate",
   "photo": "//specials-images.forbesimg.com/imageserve/58a388ad31358e1a35ab6393/416x416.jpg?background=000000&cropX1=0&cropX2=736&cropY1=35&cropY2=771"
  },
  {
   "name": "Stein Erik Hagen",
   "worth": 2.8,
   "rank": 1504,
   "source": "Consumer goods",
   "photo": "//specials-images.forbesimg.com/imageserve/5e770410c7b02d000666d40d/416x416.jpg?background=000000&cropX1=49&cropX2=880&cropY1=38&cropY2=870"
  },
  {
   "name": "Arne Alexander Wilhelmsen",
   "worth": 2.7,
   "rank": 1560,
   "source": "cruise ships",
   "photo": ""
  },
  {
   "name": "Bent Wilhelmsen",
   "worth": 2.7,
   "rank": 1560,
   "source": "cruise ships",
   "photo": ""
  },
  {
   "name": "Peter Preben Wilhelmsen",
   "worth": 2.7,
   "rank": 1560,
   "source": "cruise ships",
   "photo": ""
  },
  {
   "name": "Alexandra Andresen",
   "worth": 2.5,
   "rank": 1676,
   "source": "Investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/642b3f6fc851e4c17fbbf2c7/416x416.jpg?background=000000&cropX1=742&cropX2=2391&cropY1=59&cropY2=1708"
  },
  {
   "name": "Katharina Andresen",
   "worth": 2.5,
   "rank": 1676,
   "source": "Investments",
   "photo": "https://specials-images.forbesimg.com/imageserve/642b3ee9c851e4c17fbbf2c3/416x416.jpg?background=000000&cropX1=1276&cropX2=2081&cropY1=0&cropY2=805"
  },
  {
   "name": "Petter Stordalen & family",
   "worth": 2.2,
   "rank": 1913,
   "source": "Hotels",
   "photo": "//specials-images.forbesimg.com/imageserve/5e7703cbd8e1ae0007b7288a/416x416.jpg?background=000000&cropX1=142&cropX2=2997&cropY1=83&cropY2=2936"
  },
  {
   "name": "Wenaas Lars",
   "worth": 2.0,
   "rank": 2052,
   "source": "hotels",
   "photo": ""
  },
  {
   "name": "Helene Odfjell",
   "worth": 1.7,
   "rank": 2386,
   "source": "Drilling",
   "photo": ""
  },
  {
   "name": "Erik Must",
   "worth": 1.5,
   "rank": 2600,
   "source": "stock brokerage",
   "photo": "https://specials-images.forbesimg.com/imageserve/6245f23b580ccff7731e17a4/416x416.jpg?background=000000&cropX1=18&cropX2=428&cropY1=34&cropY2=444"
  },
  {
   "name": "Christian Sinding",
   "worth": 1.1,
   "rank": 3185,
   "source": "Private equity",
   "photo": ""
  }
 ],
 "gr": [
  {
   "name": "Vicky Safra & family",
   "worth": 27.1,
   "rank": 94,
   "source": "Banking",
   "photo": ""
  },
  {
   "name": "Maria Angelicoussis",
   "worth": 7.5,
   "rank": 509,
   "source": "Shipping",
   "photo": ""
  },
  {
   "name": "Evangelos Marinakis & family",
   "worth": 7.0,
   "rank": 567,
   "source": "Shipping, soccer",
   "photo": "https://specials-images.forbesimg.com/imageserve/6a0b1fc4c8f2579d6009fc3f/416x416.jpg?background=000000&cropX1=181&cropX2=797&cropY1=13&cropY2=629"
  },
  {
   "name": "George Economou",
   "worth": 5.3,
   "rank": 806,
   "source": "Shipping",
   "photo": ""
  },
  {
   "name": "George Prokopiou & family",
   "worth": 4.7,
   "rank": 908,
   "source": "Shipping",
   "photo": ""
  },
  {
   "name": "Andreas Martinos & family",
   "worth": 4.4,
   "rank": 972,
   "source": "Shipping",
   "photo": ""
  },
  {
   "name": "Aristotelis Mistakidis",
   "worth": 4.2,
   "rank": 1011,
   "source": "Mining, commodities",
   "photo": "//specials-images.forbesimg.com/imageserve/5e763d5210380d0006fbae9e/416x416.jpg?background=000000&cropX1=3&cropX2=1200&cropY1=118&cropY2=1316"
  },
  {
   "name": "Spiro Latsis & family",
   "worth": 3.9,
   "rank": 1108,
   "source": "Banking, shipping",
   "photo": "//specials-images.forbesimg.com/imageserve/56ca07f8e4b062f6b59a2de6/416x416.jpg?background=000000&cropX1=2&cropX2=703&cropY1=35&cropY2=736"
  },
  {
   "name": "Panagiotis Tsakos & family",
   "worth": 3.6,
   "rank": 1189,
   "source": "Shipping",
   "photo": ""
  },
  {
   "name": "Philip Niarchos",
   "worth": 2.8,
   "rank": 1504,
   "source": "Art collection",
   "photo": "//specials-images.forbesimg.com/imageserve/5c7041514bbe6f79679f066d/416x416.jpg?background=000000&cropX1=431&cropX2=1334&cropY1=22&cropY2=925"
  },
  {
   "name": "Anna Angelicoussis & family",
   "worth": 2.6,
   "rank": 1611,
   "source": "Shipping",
   "photo": ""
  },
  {
   "name": "Marianna Latsis & family",
   "worth": 2.4,
   "rank": 1755,
   "source": "Banking, shipping",
   "photo": ""
  },
  {
   "name": "Ioannis Papalekas",
   "worth": 2.4,
   "rank": 1755,
   "source": "Real estate",
   "photo": ""
  },
  {
   "name": "Constantinos Martinos & family",
   "worth": 2.2,
   "rank": 1913,
   "source": "Shipping",
   "photo": ""
  },
  {
   "name": "Athanasios Martinos & family",
   "worth": 2.1,
   "rank": 1982,
   "source": "Shipping, real estate",
   "photo": ""
  },
  {
   "name": "Margarita Latsis Catsiapis & family",
   "worth": 1.7,
   "rank": 2386,
   "source": "banking, shipping",
   "photo": ""
  },
  {
   "name": "Evangelos Mytilineos",
   "worth": 1.4,
   "rank": 2712,
   "source": "Energy, metals",
   "photo": "https://specials-images.forbesimg.com/imageserve/67e59882887d07476ae232f7/416x416.jpg?background=000000&cropX1=295&cropX2=2510&cropY1=10&cropY2=2223"
  },
  {
   "name": "Georgios Peristeris",
   "worth": 1.4,
   "rank": 2712,
   "source": "Real estate",
   "photo": ""
  },
  {
   "name": "John Coustas",
   "worth": 1.3,
   "rank": 2858,
   "source": "shipping",
   "photo": ""
  },
  {
   "name": "Giannis Alafouzos & family",
   "worth": 1.1,
   "rank": 3185,
   "source": "Shipping",
   "photo": ""
  }
 ],
 "ph": [
  {
   "name": "Enrique Razon Jr.",
   "worth": 16.5,
   "rank": 175,
   "source": "Ports",
   "photo": "https://specials-images.forbesimg.com/imageserve/64cbd17ca2ba31d32cc6f9a3/416x416.jpg?background=000000&cropX1=531&cropX2=1354&cropY1=17&cropY2=840"
  },
  {
   "name": "Ramon Ang",
   "worth": 3.6,
   "rank": 1189,
   "source": "Diversified",
   "photo": "https://specials-images.forbesimg.com/imageserve/66abb0ec818075c11bf50c60/416x416.jpg?background=000000&cropX1=32&cropX2=822&cropY1=111&cropY2=902"
  },
  {
   "name": "Lucio Tan",
   "worth": 3.5,
   "rank": 1223,
   "source": "Diversified",
   "photo": "https://specials-images.forbesimg.com/imageserve/62f2d81178fba0f6ef60c8b6/416x416.jpg?background=000000&cropX1=0&cropX2=921&cropY1=1&cropY2=922"
  },
  {
   "name": "Manuel Villar",
   "worth": 3.1,
   "rank": 1376,
   "source": "Real estate",
   "photo": "https://specials-images.forbesimg.com/imageserve/62f2d4d87945f4d41f1d9c76/416x416.jpg?background=000000&cropX1=0&cropX2=880&cropY1=0&cropY2=880"
  },
  {
   "name": "Henry Sy, Jr.",
   "worth": 2.5,
   "rank": 1676,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5e7708bd10380d0006fbba3f/416x416.jpg?background=000000&cropX1=0&cropX2=2100&cropY1=52&cropY2=2153"
  },
  {
   "name": "Hans Sy",
   "worth": 1.8,
   "rank": 2274,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5e770874d8e1ae0007b728b1/416x416.jpg?background=000000&cropX1=1086&cropX2=5413&cropY1=9&cropY2=4339"
  },
  {
   "name": "Herbert Sy",
   "worth": 1.8,
   "rank": 2274,
   "source": "Diversified",
   "photo": "//specials-images.forbesimg.com/imageserve/5c716f494bbe6f79c5474858/416x416.jpg?background=000000&cropX1=5&cropX2=927&cropY1=5&cropY2=927"
  },
  {
   "name": "Harley Sy",
   "worth": 1.7,
   "rank": 2386,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "Andrew Tan",
   "worth": 1.7,
   "rank": 2386,
   "source": "Diversified",
   "photo": "https://specials-images.forbesimg.com/imageserve/612e4661a7757a542e4e4bdc/416x416.jpg?background=000000&cropX1=0&cropX2=1094&cropY1=0&cropY2=1094"
  },
  {
   "name": "Lucio Co",
   "worth": 1.6,
   "rank": 2481,
   "source": "Retail",
   "photo": ""
  },
  {
   "name": "Teresita Sy-Coson",
   "worth": 1.6,
   "rank": 2481,
   "source": "Diversified",
   "photo": "https://specials-images.forbesimg.com/imageserve/66abb06b3592e52d53f85eb1/416x416.jpg?background=000000&cropX1=338&cropX2=1271&cropY1=216&cropY2=1151"
  },
  {
   "name": "Susan Co",
   "worth": 1.5,
   "rank": 2600,
   "source": "Retail",
   "photo": ""
  },
  {
   "name": "Elizabeth Sy",
   "worth": 1.5,
   "rank": 2600,
   "source": "Diversified",
   "photo": ""
  },
  {
   "name": "Tony Tan Caktiong",
   "worth": 1.1,
   "rank": 3185,
   "source": "Food",
   "photo": "https://specials-images.forbesimg.com/imageserve/6a70adabb7a2e184acf1df76/416x416.jpg?background=000000&cropX1=555&cropX2=1902&cropY1=48&cropY2=1395"
  },
  {
   "name": "Eusebio Tanco",
   "worth": 1.0,
   "rank": 3332,
   "source": "Digital entertainment, ports, education",
   "photo": "https://specials-images.forbesimg.com/imageserve/6a70adedb057160b42dc486d/416x416.jpg?background=000000&cropX1=429&cropX2=851&cropY1=425&cropY2=847"
  }
 ]
};
