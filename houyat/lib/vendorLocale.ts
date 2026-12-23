import type { Lang } from "@houyat/lib/i18n";
import { toHans } from "@houyat/lib/toHans";
import type { Vendor } from "@houyat/lib/types";

const CJK = /[\u3400-\u9fff\uf900-\ufaff]/;

const CITY_ZH: [string, string][] = [
  ["Toronto, mobile across GTA incl. Scarborough, Markham, Richmond Hill", "多倫多，上門服務大多倫多，包括士嘉堡、萬錦、列治文山"],
  ["Markham and Richmond Hill (328 Hwy 7), plus other GTA stores", "萬錦及列治文山（7 號公路 328 號），以及其他大多倫多分店"],
  ["Markham (First Markham Place), Richmond Hill, North York", "萬錦（第一萬錦廣場）、列治文山、北約克"],
  ["Toronto (delivers York Region, Scarborough, Don Valley North)", "多倫多（送貨至約克區、士嘉堡、北當河谷）"],
  ["Toronto venues (also lists Caledon and other cities)", "多倫多場地（亦列有卡利登及其他城市）"],
  ["Markham studio (15 Heritage Road), mobile across GTA", "萬錦工作室（傳統路 15 號），上門服務大多倫多"],
  ["Vaughan studio; mobile across Toronto / GTA", "旺市工作室；上門服務多倫多及大多倫多"],
  ["Pickering / Ajax, serving GTA", "皮克靈／亞積士，服務大多倫多"],
  ["Mississauga (Chinese Centre, 223 Ceremonial Dr)", "密西沙加（華人中心，典禮徑 223 號）"],
  ["Toronto East Chinatown (613 Gerrard St E)", "多倫多東區華埠（謝拉德東街 613 號）"],
  ["Markham (Pacific Mall 2/F M19-M20, M11)", "萬錦（太古廣場二樓）"],
  ["Markham (391 Steelcase Road West, Unit 23)", "萬錦（斯蒂爾凱斯西路 391 號 23 室）"],
  ["Markham (CF Markville, 5000 Hwy 7 E)", "萬錦（萬錦廣場，7 號公路東 5000 號）"],
  ["Markham (15 Cathedral High St)", "萬錦（教堂高街 15 號）"],
  ["Markham (401 Alden Rd)", "萬錦（奧爾登路 401 號）"],
  ["North York (3818 Victoria Park Ave)", "北約克（維多利亞公園大道 3818 號）"],
  ["North York (1230 Sheppard Ave W)", "北約克（薛柏西大道 1230 號）"],
  ["Scarborough (2900 Warden Ave #202b)", "士嘉堡（華登大道 2900 號 202B）"],
  ["Scarborough (4188 Finch Ave E)", "士嘉堡（芬治東路 4188 號）"],
  ["Scarborough (11 Glen Watford Dr)", "士嘉堡（景蘭徑 11 號）"],
  ["Richmond Hill (1550 16th Ave)", "列治文山（16 大道 1550 號）"],
  ["Mississauga (215 Meyerside Dr)", "密西沙加（梅耶賽德路 215 號）"],
  ["Vaughan (9131 Keele St)", "旺市（基爾街 9131 號）"],
  ["North Markham, serving GTA", "北萬錦，服務大多倫多"],
  ["Markham and North York", "萬錦及北約克"],
  ["Markham / Toronto", "萬錦／多倫多"],
  ["Toronto and Hong Kong", "多倫多及香港"],
  ["North York, Toronto", "北約克，多倫多"],
  ["Toronto / Hong Kong", "多倫多／香港"],
  ["Markham / GTA", "萬錦／大多倫多"],
  ["CF Markville area", "萬錦廣場一帶"],
  ["Sandhurst Circle", "桑德赫斯特坊"],
  ["Chestnut St", "車斯特街"],
  ["Ferrier St", "費里爾街"],
  ["Woodbine Ave", "活拜大道"],
  ["Downtown Toronto", "多倫多市中心"],
  ["Queen's Quay Terminal", "皇后碼頭"],
  ["Southern Ontario", "南安省"],
  ["Pacific Mall", "太古廣場"],
  ["Richmond Hill", "列治文山"],
  ["North York", "北約克"],
  ["Scarborough", "士嘉堡"],
  ["Unionville", "聯合村"],
  ["Pickering", "皮克靈"],
  ["Markham", "萬錦"],
  ["Vaughan", "旺市"],
  ["Milton", "米爾頓"],
  ["Mississauga", "密西沙加"],
  ["Ajax", "亞積士"],
  ["Oakville", "奧克維爾"],
  ["Hamilton", "哈密爾頓"],
  ["Niagara", "尼亞加拉"],
  ["Woodbridge", "活橋"],
  ["Hong Kong", "香港"],
  ["Toronto", "多倫多"],
  ["Keele & Finch", "基爾街及芬治大道"],
  ["Steeles Ave E", "士刁士東路"],
  ["Steeles Ave W", "士刁士西路"],
  ["serves GTA & beyond", "服務大多倫多及以外"],
  ["serves GTA", "服務大多倫多"],
  ["company address", "公司地址"],
  ["online, ships across Canada", "網上商店，寄送全加拿大"],
  ["GTA", "大多倫多"],
];

const LANGUAGE_ZH: Record<string, string> = {
  English: "英文",
  Cantonese: "廣東話",
  Mandarin: "普通話",
  French: "法文",
  Bahasa: "馬來語",
  Chinese: "中文",
  "Mandarin (conversational)": "普通話（日常會話）",
  "Chinese (dialect not specified)": "中文（方言未註明）",
  "Chinese site title; dialect not stated": "網站以中文為主，方言未註明",
  Taiwanese: "台語",
};

const LANGUAGE_HANS: Record<string, string> = {
  English: "英语",
  Cantonese: "粤语",
  Mandarin: "普通话",
  French: "法语",
  Bahasa: "马来语",
  Chinese: "中文",
  "Mandarin (conversational)": "普通话（日常会话）",
  "Chinese (dialect not specified)": "中文（方言未注明）",
  "Chinese site title; dialect not stated": "网站以中文为主，方言未注明",
  Taiwanese: "台语",
};

const SUBCATEGORY_ZH: Record<string, string> = {
  "Chinese banquet hall": "中式酒樓",
  "Dim sum": "點心",
  "Cantonese cuisine": "粵菜",
  "Chinese banquet": "中式婚宴",
  "Hong Kong-style dim sum": "港式點心",
  "Chinese restaurant": "中菜館",
  "Banquet / wedding": "酒席／婚禮",
  "Wedding & event venue": "婚禮及活動場地",
  "Cantonese restaurant": "粵菜館",
  "Private dining / intimate receptions": "私人宴會／小型接待",
  "Banquet hall": "宴會廳",
  "Chinese wedding catering": "中式婚宴到會",
  "Banquet menu planning": "酒席菜單安排",
  "Bilingual MCs / Emcees (廣東話司儀/主持)": "雙語司儀",
  DJ: "音樂主持",
  "Photo booth": "即影即有",
  "Day-of coordination": "婚禮當日統籌",
  "Wedding Planners & Coordinators (婚禮統籌)": "婚禮統籌",
  "Dai Kam Jie & Tea Ceremony (大妗姐 / 敬茶)": "大妗姐／敬茶",
  Photobooth: "即影即有",
  "Wedding MC": "婚禮司儀",
  "Bridal chaperone": "大妗姐",
  "Day/month-of coordination": "當月／當日統籌",
  "Planning coach": "籌備指導",
  "Full / partial planning": "全程／部分籌備",
  "Wedding planning & design": "婚禮籌備及設計",
  "Chinese wedding photography": "中式婚禮攝影",
  "Candid wedding photography": "自然風格婚禮攝影",
  "Chinese weddings": "中式婚禮",
  "Wedding videography": "婚禮影片",
  "Bridal hair": "新娘髮型",
  "Bridal makeup": "新娘化妝",
  Accessories: "配飾",
  "Custom qipao / cheongsam": "訂製旗袍",
  "Suits & tuxedos": "西裝及禮服",
  "Chinese wedding floral & decor rentals": "中式婚禮花藝及佈置租借",
  "Hong Kong-style bakery": "港式餅店",
  "Custom cakes": "訂製蛋糕",
  "Asian-inspired cakes": "亞洲風蛋糕",
  "Wedding cakes": "結婚蛋糕",
  "Custom wedding cakes": "訂製結婚蛋糕",
  Pastries: "糕點",
  "Video message guestbook": "影片留言",
  "Retro phone": "復古電話",
  "Wedding DJ": "婚禮音樂主持",
  "Audio guestbook": "電話留言",
  "Video guestbook": "影片留言簿",
  "Dried seafood 海味": "海味",
  "過大禮 gifts": "過大禮禮品",
  "Micro and destination weddings": "小型及海外婚禮",
  "Hanfu sale and rental": "漢服出售及租借",
  "Chinese mini wedding package": "中式輕婚禮套餐",
  "Chinese wedding decor": "中式婚禮佈置",
  "Micro / simple wedding package": "輕婚禮／簡約婚禮套餐",
  "All-inclusive elopement": "全包私奔婚禮",
  Tea: "敬茶",
  "Tea ceremony": "敬茶",
  "Micro wedding venue": "輕婚禮場地",
  "Chinese tea ceremony venue": "中式敬茶場地",
  "All-inclusive packages": "全包套餐",
  "Airbrush makeup": "噴槍化妝",
  Albums: "相簿",
  "Arch rental": "拱門租借",
  "Asian bridal hair": "亞裔新娘髮型",
  "Asian bridal makeup": "亞裔新娘化妝",
  "Asian-inspired bakery": "亞洲風餅店",
  Backdrops: "背景板",
  "Boutique wedding planning": "精品婚禮策劃",
  "Bridal florals": "新娘花藝",
  "Bridal makeup course": "新娘化妝課程",
  "Buns and egg tarts": "包點及蛋撻",
  "Buns and pastries": "包點及糕餅",
  Cakes: "蛋糕",
  "Chinese / Asian wedding photography": "中式／亞洲婚禮攝影",
  "Chinese and French bakery": "中式及法式餅店",
  "Chinese bakery": "中式餅店",
  "Wedding officiant": "婚禮證婚人",
  "Chinese wedding pastries": "嫁喜禮餅",
  "Chinese pastries": "中式糕餅",
  "Chinese tea ceremony": "中式敬茶",
  "Chinese tea ceremony decor": "中式敬茶佈置",
  "Chinese wedding attire": "中式婚禮服飾",
  "Chinese wedding planning": "中式婚禮策劃",
  "Cultural wedding photography": "文化婚禮攝影",
  "Custom celebration cakes": "訂製慶祝蛋糕",
  "Decor rentals": "佈置租借",
  Editorial: "雜誌感",
  "Event decor": "活動佈置",
  "Event design": "活動設計",
  "Event florals": "活動花藝",
  Florals: "花藝",
  "Full / partial / month-of": "全程／部分／當月",
  "Full wedding planning": "全程婚禮策劃",
  "Hong Kong bakery": "港式餅店",
  "Hong Kong egg tarts": "港式蛋撻",
  "Hong Kong family bakery": "港式家庭餅店",
  "Korean-style bridal makeup": "韓式新娘化妝",
  "Kwa sale and rental 裙褂": "裙褂出售及租借",
  "Luxury wedding design": "豪華婚禮設計",
  "Luxury wedding planning": "豪華婚禮策劃",
  "Makeup lessons": "化妝課程",
  Mobile: "上門服務",
  "Month-of coordination": "當月統籌",
  "Multicultural decor": "多元文化佈置",
  "Pastries and cakes": "糕餅及蛋糕",
  "Stages and backdrops": "舞台及背景",
  "Super 8 film": "八米厘菲林",
  "Tea ceremony coverage": "敬茶拍攝",
  "Tea ceremony decor rental": "敬茶佈置租借",
  "Tea ceremony inserts": "敬茶流程",
  "Wedding decor": "婚禮佈置",
  "Wedding floral design": "婚禮花藝設計",
  "Wedding florals": "婚禮花藝",
  "Wedding flowers": "婚禮鮮花",
  "Wedding makeup": "婚禮化妝",
  "Wedding photography": "婚禮攝影",
  "Wedding planning": "婚禮策劃",
  "Wedding planning and design": "婚禮策劃及設計",
  "Wedding supplies and decor": "婚禮用品及佈置",
  "Wife cakes 老婆餅": "老婆餅",
  "Marriage pie (嫁囍餅)": "嫁囍餅",
  "過大禮 & Chinese Wedding Essentials (過大禮 / 喜帖 / 傳統禮品)": "過大禮用品",
  "過大禮 decor rental": "過大禮佈置租借",
  "Chinese wedding invitations 中式喜帖": "中式喜帖",
};

type VendorCopy = {
  priceZh?: string;
  highlightsEn: string[];
  highlightsZh: string[];
};

const COPY: Record<string, VendorCopy> = {
  "golden-palace-banquet-hall": {
    highlightsEn: [
      "Chinese banquet hall and dim sum",
      "Site cites chefs with Hong Kong and Guangzhou style experience",
      "Guest testimonial describes a wedding banquet",
    ],
    highlightsZh: ["中式酒樓及點心", "網站指廚師有香港及廣州菜經驗", "賓客評語提到婚宴"],
  },
  "casa-victoria-fine-dining-and-banquet": {
    highlightsEn: [
      "Fine Cantonese cuisine and dim sum",
      "Hosts wedding banquets",
      "Banqueting hall listed at 220 seats or 350 standing",
    ],
    highlightsZh: ["高級粵菜及點心", "承接婚宴", "宴會廳列明 220 個座位或 350 位企位"],
  },
  "crown-prince-fine-dining-banquet": {
    highlightsEn: ["Website lists a wedding party enquiry line, 416-490-8893", "Official site shows 2026"],
    highlightsZh: ["網站列有婚宴查詢電話 416-490-8893", "官方網站顯示 2026"],
  },
  "casa-imperial": {
    highlightsEn: [
      "Classic Cantonese cuisine and Hong Kong-style dim sum",
      "Can host wedding banquets upon request",
      "In a historic 1850 castle-style mansion",
    ],
    highlightsZh: ["傳統粵菜及港式點心", "可按要求承接婚宴", "位於 1850 年城堡式古宅"],
  },
  "casa-deluz-banquet-hall": {
    highlightsEn: ["Cantonese and Chinese cuisine, dim sum, banquet menu", "Bilingual English and Chinese website"],
    highlightsZh: ["粵菜及中菜、點心、酒席菜單", "網站有英文及中文"],
  },
  "new-century-restaurant": {
    highlightsEn: ["Site header lists weddings", "Chiuchow and Cantonese fusion, dim sum, VIP rooms"],
    highlightsZh: ["網站標示婚禮", "潮州及粵菜融合、點心、貴賓房"],
  },
  "pearl-harbourfront-chinese-cuisine": {
    highlightsEn: [
      "Events page lists weddings, up to 250 seated guests",
      "Waterfront views; open daily 11am to 9pm",
    ],
    highlightsZh: ["活動頁列明婚禮，最多 250 位坐席", "海旁景觀；每日上午 11 時至晚上 9 時"],
  },
  "lai-wah-heen": {
    highlightsEn: [
      "Modern Cantonese cuisine and Hong Kong-style dim sum",
      "Private dining rooms up to 25 seated, suited to intimate celebrations",
    ],
    highlightsZh: ["現代粵菜及港式點心", "私人房間最多 25 位，適合小型慶祝"],
  },
  "the-avenue-banquet-hall": {
    priceZh: "列有最多 150 位的全包婚禮套餐（未顯示價錢）",
    highlightsEn: [
      "Separate ceremony room and private bridal suite",
      "150 to 385 guests",
      "Listed among Chinese wedding venues in 2021; not confirmed as a Chinese specialist",
    ],
    highlightsZh: [
      "獨立儀式廳及私人新娘套房",
      "可容納 150 至 385 位",
      "2021 年被列入中式婚禮場地；未確認為中式專門場地",
    ],
  },
  "rovey-chinese-catering-private-dinner": {
    highlightsEn: [
      "Chinese wedding catering with banquet menu planning",
      "Helps with venue recommendations, seating, budget and agenda",
    ],
    highlightsZh: ["中式婚宴到會及酒席菜單安排", "協助場地建議、座位、預算及流程"],
  },
  "mc-hollie-events-weddings-mc-hollie": {
    highlightsEn: ["Registered marriage officiant and professional MC", "Bilingual or trilingual MC, including speech translation"],
    highlightsZh: ["註冊證婚人及專業司儀", "雙語或三語司儀，包括致辭翻譯"],
  },
  "roy-pro-officiant-roy-pro-mc-roy-wong": {
    priceZh: "證婚服務由 $300 起，最受歡迎套餐 $500。司儀／娛樂由 $850 起",
    highlightsEn: ["Licensed Ontario officiant", "Most popular package: full legal ceremony and wedding MC"],
    highlightsZh: ["安省持牌證婚人", "最受歡迎套餐：完整合法儀式及婚禮司儀"],
  },
  "toronto-event-hub-weddings-andrea-lo": {
    priceZh: "按需要報價",
    highlightsEn: ["Licensed Ontario officiant, emcee and planner", "Vendor recommendation network"],
    highlightsZh: ["安省持牌證婚人、司儀及統籌", "有商戶推薦網絡"],
  },
  denise: {
    highlightsEn: [
      "Ontario registered wedding officiant",
      "Wedding MC in Cantonese, Mandarin and English",
      "Describes herself as a Toronto bridal chaperone",
    ],
    highlightsZh: ["安省註冊證婚人", "廣東話、普通話及英文婚禮司儀", "自稱多倫多大妗姐"],
  },
  "weddings-mc-anthony-choi": {
    highlightsEn: [
      "MC, wedding officiant, photo booth, DJ and sound",
      "2026 schedule lists GTA venues including Casa Deluz and Shangri-La",
      "Cantonese stated in a partner post, not on the official site",
    ],
    highlightsZh: [
      "司儀、證婚人、即影即有、音樂主持及音響",
      "2026 檔期列有大多倫多場地，包括 Casa Deluz 及 Shangri-La",
      "廣東話見於合作帖文，官方網站未註明",
    ],
  },
  "ken-cheung-my-wedding-officiant": {
    highlightsEn: [
      "Trilingual officiant; MC and wedding planner in the Chinese community",
      "Company profile updated July 2026 with 2026 reviews",
    ],
    highlightsZh: ["三語證婚人；華人社區司儀及婚禮統籌", "公司資料 2026 年 7 月更新，並有 2026 年評價"],
  },
  "victor-hung-officiant-emcee-callie-pak-weddings-events": {
    highlightsEn: ["Officiant and emcee on the Callie Pak team", "Officiating and hosting since 2024"],
    highlightsZh: ["Callie Pak 團隊的證婚人及司儀", "2024 年起證婚及主持"],
  },
  "anto-chan-pure-mc-s": {
    highlightsEn: [
      "Trilingual MC, interactive games, itinerary building, speech coaching",
      "2026 reviews mention English and Cantonese weddings",
    ],
    highlightsZh: ["三語司儀、互動遊戲、流程編排、致辭指導", "2026 年評價提到英文及廣東話婚禮"],
  },
  "callie-pak-weddings-events": {
    highlightsEn: [
      "Founder fluent in Cantonese and English",
      "Bridal chaperone and tea ceremony planning",
      "Officiant and emcee options via the team",
    ],
    highlightsZh: ["創辦人能操廣東話及英文", "大妗姐及敬茶安排", "團隊可提供證婚人及司儀"],
  },
  "karin-wu-co": {
    priceZh: "當日／當月統籌 $500 加元不退還訂金",
    highlightsEn: [
      "Founder born in Hong Kong; fluent in English and Cantonese",
      "Day or month-of coordination for Toronto and GTA couples",
    ],
    highlightsZh: ["創辦人在香港出生，能操英文及廣東話", "為多倫多及大多倫多新人提供當日或當月統籌"],
  },
  "devoted-to-you-inc-carmen": {
    priceZh: "當日統籌由 $1,700 起；部分籌備 $3,500；全程 $6,000",
    highlightsEn: [
      "Team described as fluent in Cantonese and Mandarin",
      "Largest tea ceremony facilitated: 70 guests",
    ],
    highlightsZh: ["團隊被形容為能操廣東話及普通話", "曾統籌最多 70 位賓客的敬茶"],
  },
  "rainbow-chan-weddings-and-events": {
    priceZh: "當月統籌由 $2,100 起",
    highlightsEn: ["Certified wedding planner and bilingual wedding emcee", "Month-of coordination to full planning"],
    highlightsZh: ["認可婚禮統籌及雙語婚禮司儀", "由當月統籌到全程籌備"],
  },
  "destiny-weddings": {
    priceZh: "統籌由 $1,800 起",
    highlightsEn: ["Blends Western and Eastern wedding traditions", "Established 2018; profile updated October 2026"],
    highlightsZh: ["融合中西婚禮傳統", "2018 年成立；資料 2026 年 10 月更新"],
  },
  "orchid-photo-orchid-photography": {
    priceZh: "按套餐訂定",
    highlightsEn: [
      "Team communicates in Mandarin and Cantonese",
      "Tea ceremony, door games and banquet coverage",
      "Serving Toronto since 2011",
    ],
    highlightsZh: ["團隊以普通話及廣東話溝通", "涵蓋敬茶、玩門及酒席", "2011 年起服務多倫多"],
  },
  "cedarwood-photography": {
    highlightsEn: ["Published Chinese wedding galleries, including a Richmond Hill tea ceremony and Vaughan"],
    highlightsZh: ["已刊登中式婚禮作品，包括列治文山敬茶及旺市場次"],
  },
  "ray-kwok-films": {
    priceZh: "查詢後提供套餐及價目",
    highlightsEn: ["Two shooters; same-day edits", "Booking 2027 weddings"],
    highlightsZh: ["兩位攝影師；即日剪接", "接受 2027 年婚禮預約"],
  },
  "satine-studio": {
    priceZh: "試妝收費；價錢請查詢",
    highlightsEn: ["Asian and Western bridal styles, including Chinese wedding looks", "Travels across the GTA"],
    highlightsZh: ["亞洲及西式新娘造型，包括中式婚禮造型", "服務整個大多倫多"],
  },
  "sabrina-lo-makeup-studio": {
    highlightsEn: [
      "Wedding makeup artist with a Chinese-language page",
      "Reviews dated 2026",
      "Cantonese fluency seen only in a search snippet; confirm directly",
    ],
    highlightsZh: ["婚禮化妝師，並有中文頁面", "評價日期為 2026 年", "廣東話只見於搜尋摘要，請直接確認"],
  },
  "leeyonge-bespoke-tailor-alterations": {
    highlightsEn: [
      "Custom cheongsam and tangzhuang",
      "Authorized operator of Shanghai Maoshenglong Qipao in Canada",
    ],
    highlightsZh: ["訂製旗袍及唐裝", "上海茂盛隆旗袍加拿大授權經營"],
  },
  "vintagebash-double-happiness-wedding-collection": {
    priceZh: "租借由 $75 起（絲花枱花）；背景一件 $250",
    highlightsEn: ["Collection designed specifically for Chinese weddings", "Silk florals, cherry blossoms, backdrops"],
    highlightsZh: ["專為中式婚禮設計的系列", "絲花、櫻花、背景板"],
  },
  "bon-cake": {
    priceZh: "招牌蛋糕由 $78 起",
    highlightsEn: ["Described as a Toronto Hong Kong-style bakery", "Custom cakes and desserts"],
    highlightsZh: ["被形容為多倫多港式餅店", "訂製蛋糕及甜品"],
  },
  "baketu-cakery": {
    priceZh: "日常蛋糕由 $26 起",
    highlightsEn: ["Cake names in English and Chinese", "Fresh cream and custom cakes"],
    highlightsZh: ["蛋糕名稱有英文及中文", "忌廉及訂製蛋糕"],
  },
  "bakes-cakes": {
    highlightsEn: ["Asian-inspired designer cakes", "Offers wedding cakes"],
    highlightsZh: ["亞洲風設計蛋糕", "提供結婚蛋糕"],
  },
  "guerdoo-cakes": {
    priceZh: "試味需預約",
    highlightsEn: ["Custom wedding cakes, confections and sweet tables"],
    highlightsZh: ["訂製結婚蛋糕、甜點及甜品枱"],
  },
  "after-the-beep-studio": {
    highlightsEn: [
      "Vintage-phone video message experience for weddings, brand activations, and celebrations",
      "Operated by the team behind this directory, disclosed",
    ],
    highlightsZh: ["復古電話影片留言，適用於婚禮、品牌活動及慶祝", "由平台創辦人營運，已披露"],
  },
  "3-owls-entertainment": {
    highlightsEn: ["DJ plus interactive multilingual MC, sound and lighting"],
    highlightsZh: ["音樂主持連互動多語司儀、音響及燈光"],
  },
  "roger-feng-entertainment": {
    priceZh: "資料指不收超時費",
    highlightsEn: ["DJ agency, bilingual MC, karaoke, mirror photo booth option"],
    highlightsZh: ["音樂主持團隊、雙語司儀、卡拉 OK、可選鏡面即影即有"],
  },
  "selfiebooth-toronto-phone-guestbooks": {
    priceZh: "電話留言由 $275 起另加銷售稅；影片留言由 $375 起另加銷售稅",
    highlightsEn: ["Vintage phone guestbook rentals"],
    highlightsZh: ["復古電話留言租借"],
  },
  "the-love-line-audio-guestbook-rental-service": {
    highlightsEn: ["Retro audio guestbook and phone booth rentals", "12 reviews on the public listing"],
    highlightsZh: ["復古電話留言及電話亭租借", "公開資料有 12 則評價"],
  },
  lingsmart: {
    highlightsEn: ["Online dried seafood shop", "Lists betrothal gifts and gift giving among uses"],
    highlightsZh: ["網上海味店", "列明過大禮及送禮用途"],
  },
};

export function englishVendorName(name: string): string {
  const stripped = name
    .replace(/[\u3400-\u9fff\uf900-\ufaff]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
  const cleaned = stripped.replace(/\(([^)]*)\)/g, (_, inner: string) => {
    const label = inner.replace(/[\/|·–-]+/g, " ").replace(/\s{2,}/g, " ").trim();
    return label ? ` (${label})` : "";
  });
  const base = cleaned.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const paren = cleaned.match(/\(([^)]*)\)\s*$/)?.[1]?.trim() ?? "";
  const withoutRepeat = paren && base.toLowerCase().endsWith(paren.toLowerCase()) ? base : cleaned;
  return withoutRepeat
    .replace(/\s{2,}/g, " ")
    .replace(/\s+,/g, ",")
    .trim()
    .replace(/^[\s|–-]+|[\s|–-]+$/g, "");
}

export function vendorName(vendor: Vendor, lang: Lang): string {
  if (lang === "en") return englishVendorName(vendor.name);
  const chunks = vendor.name.match(/[\u3400-\u9fff\uf900-\ufaff]+/g);
  if (chunks?.length) {
    const name = chunks.join("");
    return lang === "zh-Hans" ? toHans(name) : name;
  }
  return englishVendorName(vendor.name)
    .replace(/\s*\([^)]*(?:Officiant|Emcee|Wedding)[^)]*\)/gi, "")
    .trim();
}

export function vendorCity(city: string, lang: Lang): string {
  if (lang === "en") return city;
  let next = city;
  for (const [from, to] of CITY_ZH) next = next.split(from).join(to);
  return lang === "zh-Hans" ? toHans(next) : next;
}

export function vendorLanguages(vendor: Vendor, lang: Lang, unstated: string): string {
  if (vendor.languages.length === 0) return unstated;
  if (lang === "en") return vendor.languages.join(" · ");
  const map = lang === "zh-Hans" ? LANGUAGE_HANS : LANGUAGE_ZH;
  return vendor.languages.map((item) => map[item] ?? (lang === "zh-Hans" ? toHans(item) : item)).join(" · ");
}

export function vendorSubcategory(label: string, lang: Lang): string {
  if (lang === "en") return label.replace(/[\u3400-\u9fff\uf900-\ufaff]+/g, "").replace(/[()/]/g, " ").replace(/\s{2,}/g, " ").trim();
  const zh = SUBCATEGORY_ZH[label] ?? label;
  return lang === "zh-Hans" ? toHans(zh) : zh;
}

export function vendorHighlights(vendor: Vendor, lang: Lang): string[] {
  const summary =
    lang === "en" ? vendor.summaryEn : lang === "zh-Hans" ? vendor.summaryHans : vendor.summaryZh;
  if (summary?.trim()) return [summary.trim()];
  const copy = COPY[vendor.id];
  if (!copy) {
    if (lang === "en") return vendor.highlights.filter((item) => !CJK.test(item));
    return lang === "zh-Hans" ? vendor.highlights.map((item) => toHans(item)) : vendor.highlights;
  }
  if (lang === "en") return copy.highlightsEn;
  return lang === "zh-Hans" ? copy.highlightsZh.map((item) => toHans(item)) : copy.highlightsZh;
}

export function vendorPrice(vendor: Vendor, lang: Lang): string | null {
  const note = vendor.startingPriceNote.trim();
  if (!note || note.toLowerCase() === "not published") return null;
  if (lang === "en") return note;
  if (lang === "zh-Hans") return vendor.startingPriceNoteHans.trim() || null;
  return vendor.startingPriceNoteZh.trim() || null;
}

export function vendorStyleTags(vendor: Vendor, lang: Lang): string[] {
  if (lang === "zh") return vendor.styleTagsZh;
  if (lang === "zh-Hans") return vendor.styleTagsHans;
  return vendor.styleTags;
}

export function vendorDisclosure(disclosure: string, lang: Lang): string {
  if (lang === "en") return disclosure;
  if (disclosure === "Operated by the directory's owner") {
    return lang === "zh-Hans" ? "由平台创办人运营" : "由平台創辦人營運";
  }
  return lang === "zh-Hans" ? toHans(disclosure) : disclosure;
}

export function areaLabel(area: string, lang: Lang): string {
  if (lang === "en") return area === "GTA-wide" ? "GTA-wide" : area;
  const map: Record<string, string> = {
    Markham: "萬錦",
    "Richmond Hill": "列治文山",
    Scarborough: "士嘉堡",
    "North York": "北約克",
    Toronto: "多倫多",
    Vaughan: "旺市",
    Milton: "米爾頓",
    Pickering: "皮克靈",
    Mississauga: "密西沙加",
    Ajax: "亞積士",
    "GTA-wide": "大多倫多",
  };
  const label = map[area] ?? area;
  return lang === "zh-Hans" ? toHans(label) : label;
}
