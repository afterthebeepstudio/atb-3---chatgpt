export type LeadTimeRow = {
  en: string;
  zh: string;
  hans: string;
  whenEn: string;
  whenZh: string;
  whenHans: string;
};

export type RitualStep = {
  en: string;
  zh: string;
  hans: string;
  detailEn: string;
  detailZh: string;
  detailHans: string;
};

export type AddonBox = {
  id: string;
  titleEn: string;
  titleZh: string;
  titleHans: string;
  includedEn: string[];
  includedZh: string[];
  includedHans: string[];
  addonsEn: string[];
  addonsZh: string[];
  addonsHans: string[];
};

export const LEAD_TIME_ROWS: LeadTimeRow[] = [
  {
    en: "Traditional Cantonese banquet, estate venue, and top photo and video teams",
    zh: "傳統廣東婚宴、莊園場地，以及熱門攝影及攝錄團隊",
    hans: "传统广东婚宴、庄园场地，以及热门摄影及摄录团队",
    whenEn: "12–18 months ahead, especially May–October Saturdays in the GTA",
    whenZh: "提前 12 至 18 個月，大多倫多五至十月星期六尤其要早",
    whenHans: "提前 12 至 18 个月，大多伦多五至十月星期六尤其要早",
  },
  {
    en: "Cantonese MC, Dai Kam Jie, bridal hair and makeup, florals and decor",
    zh: "廣東話司儀、大妗姐、新娘化妝、花藝及佈置",
    hans: "粤语主持人、大妗姐、新娘跟妆、花艺及布置",
    whenEn: "6–12 months ahead",
    whenZh: "提前 6 至 12 個月",
    whenHans: "提前 6 至 12 个月",
  },
  {
    en: "Kwa or gown rental, Chinese wedding cakes and pastry boxes, photo booth or audio guestbook",
    zh: "裙褂或婚紗租借、結婚蛋糕及嫁喜禮餅、即影即有或電話留言",
    hans: "裙褂或婚纱租借、结婚蛋糕及喜饼、拍立得或电话留言",
    whenEn: "3–6 months ahead",
    whenZh: "提前 3 至 6 個月",
    whenHans: "提前 3 至 6 个月",
  },
  {
    en: "Simple City Hall and dim sum micro-wedding",
    zh: "市政府加點心的輕婚禮",
    hans: "市政府加点心的轻婚礼",
    whenEn: "2–4 months ahead",
    whenZh: "提前 2 至 4 個月",
    whenHans: "提前 2 至 4 个月",
  },
  {
    en: "Ontario marriage licence",
    zh: "安省婚姻註冊紙",
    hans: "安大略省结婚许可证",
    whenEn: "Valid for 90 days from issue. Apply 3–6 weeks before the wedding date.",
    whenZh: "由簽發日起計有效 90 日。宜在婚期前 3 至 6 星期申請。",
    whenHans: "由签发日起计有效 90 天。宜在婚期前 3 至 6 周申请。",
  },
];

export const LEGAL_STEPS: RitualStep[] = [
  {
    en: "Apply for an Ontario marriage licence",
    zh: "申請安省婚姻註冊紙",
    hans: "申请安大略省结婚许可证",
    detailEn:
      "Both partners need accepted ID. The licence is valid for 90 days. Published 2026 fees include Toronto $180, Markham $200, Richmond Hill $179, and Mississauga $165. Other cities set their own fee, so confirm before you go.",
    detailZh:
      "兩位新人都要帶備認可證件。註冊紙有效 90 日。2026 年已公布收費包括多倫多 $180、萬錦 $200、列治文山 $179、密西沙加 $165。其他城市自行收費，出發前請再確認。",
    detailHans:
      "两位新人都要带上认可证件。结婚许可证有效 90 天。2026 年已公布收费包括多伦多 $180、万锦 $200、列治文山 $179、密西沙加 $165。其他城市自行收费，出发前请再确认。",
  },
  {
    en: "Book a registered Ontario officiant or a City Hall ceremony, and arrange two witnesses",
    zh: "預約安省註冊證婚人或市政府儀式，並安排兩位證人",
    hans: "预约安大略省注册证婚人或市政府仪式，并安排两位证人",
    detailEn:
      "Only a registered officiant can solemnize the marriage. Two witnesses must be physically present, understand the ceremony, and sign. Ontario’s Marriage Act does not set a witness age. Many officiants and city halls still ask witnesses to be 18 or older, so confirm with yours.",
    detailZh:
      "只有註冊證婚人可以主持合法婚禮。兩位證人必須親身在場、理解儀式並簽署。安省《婚姻法》沒有規定證人年齡。不少證婚人和市政府仍要求證人年滿 18 歲，出發前請先確認。",
    detailHans:
      "只有注册证婚人可以主持合法婚礼。两位证人必须亲自在场、理解仪式并签署。安大略省《婚姻法》没有规定证人年龄。不少证婚人和市政府仍要求证人年满 18 岁，出发前请先确认。",
  },
  {
    en: "Complete the legal ceremony and sign the Record of Solemnization",
    zh: "完成合法儀式，並簽署婚姻儀式紀錄",
    hans: "完成合法仪式，并签署婚姻仪式记录",
    detailEn:
      "On the wedding day the couple, the officiant, and the witnesses sign. The officiant files the licence so the marriage can be registered.",
    detailZh:
      "婚禮當日，新人、證婚人和證人簽署。證婚人負責遞交註冊紙，婚姻才可以正式註冊。",
    detailHans:
      "婚礼当日，新人、证婚人和证人签署。证婚人负责递交结婚许可证，婚姻才可以正式注册。",
  },
  {
    en: "Order the official Ontario marriage certificate",
    zh: "申請正式安省結婚證書",
    hans: "申请正式安大略省结婚证书",
    detailEn:
      "The certificate is a separate order after the marriage is registered. The City of Toronto says to allow about 10 to 12 weeks. Apply through ServiceOntario when you need the certificate for a name change or travel.",
    detailZh:
      "結婚證書要在婚姻註冊後另行申請。多倫多市政府表示約需 10 至 12 星期。如果要改名或外遊，可經安省網上服務申請。",
    detailHans:
      "结婚证书要在婚姻注册后另行申请。多伦多市政府表示约需 10 至 12 周。如果要改名或出行，可通过安大略省网上服务申请。",
  },
];

export const RITUAL_STEPS: RitualStep[] = [
  {
    en: "Picking an auspicious date",
    zh: "擇日",
    hans: "择日",
    detailEn: "Some families consult a calendar or an elder. Other couples choose the date around venue availability. Both are common in the GTA.",
    detailZh: "有些家庭會查通勝或請長輩擇日。亦有新人按場期決定日子。兩種做法在大多倫多都常見。",
    detailHans: "有些家庭会查黄历或请长辈择日。也有新人按档期决定日子。两种做法在大多伦多都常见。",
  },
  {
    en: "Betrothal gifts, often about 2 to 4 weeks before",
    zh: "過大禮，多數在婚前約兩至四星期",
    hans: "过大礼，多数在婚前约两至四周",
    detailEn: "Families exchange gifts, dried seafood, or jewellery. The list can be full, shortened, or skipped.",
    detailZh: "雙方家庭交換禮品、海味或首飾。清單可以齊全、簡化，或者不做。",
    detailHans: "双方家庭交换礼品、海味或首饰。清单可以齐全、简化，或者不做。",
  },
  {
    en: "Setting the bridal bed",
    zh: "安床",
    hans: "安床",
    detailEn: "A family ritual to prepare the new bed. Many Toronto couples keep a short version at home, or leave it out.",
    detailZh: "為新床做的家庭儀式。不少多倫多新人在家做簡化版，或者不做。",
    detailHans: "为新床做的家庭仪式。不少多伦多新人在家做简化版，或者不做。",
  },
  {
    en: "Hair-combing ceremony the night before",
    zh: "上頭，多數在婚禮前一晚",
    hans: "上头，多数在婚礼前一晚",
    detailEn: "Elders comb the couple’s hair and offer blessings. It can be done with both families, one family, or not at all.",
    detailZh: "長輩為新人梳頭並送上祝福。可以兩邊家庭一起做、只做一邊，或者不做。",
    detailHans: "长辈为新人梳头并送上祝福。可以两边家庭一起做、只做一边，或者不做。",
  },
  {
    en: "Door games and fetching the bride",
    zh: "接新娘及玩新郎",
    hans: "接亲与堵门游戏",
    detailEn: "Friends greet the groom at the bride’s door. Games can be lively, brief, or skipped if the morning is tight.",
    detailZh: "親友在女家門口迎接新郎。遊戲可以熱鬧、簡短；如果早上時間緊，也可以不做。",
    detailHans: "亲友在女方家门口迎接新郎。游戏可以热闹、简短；如果早上时间紧，也可以不做。",
  },
  {
    en: "Tea ceremony for both families",
    zh: "兩邊家庭敬茶",
    hans: "两边家庭敬茶",
    detailEn: "The couple serves tea to elders and receives blessings, red packets, or jewellery. Some couples hold one combined tea ceremony instead of two.",
    detailZh: "新人向長輩奉茶，接受祝福、利是或首飾。亦有新人把兩次敬茶合成一次。",
    detailHans: "新人向长辈奉茶，接受祝福、红包或首饰。也有新人把两次敬茶合成一次。",
  },
  {
    en: "Return visit",
    zh: "三朝回門",
    hans: "三朝回门",
    detailEn: "The traditional visit is on the third day. In Toronto it is often simplified to the same afternoon or the next day.",
    detailZh: "傳統是第三日回門。在多倫多，多數簡化為當日下午或翌日。",
    detailHans: "传统是第三天回门。在多伦多，多数简化为当天下午或第二天。",
  },
];

export const ADDON_BOXES: AddonBox[] = [
  {
    id: "hair-makeup",
    titleEn: "Bridal hair and makeup",
    titleZh: "新娘化妝髮型",
    titleHans: "新娘跟妆发型",
    includedEn: ["Day-of bridal hair and makeup", "One agreed look for the first ceremony or signing"],
    includedZh: ["婚禮當日新娘化妝及髮型", "第一個儀式或簽署的一個議定造型"],
    includedHans: ["婚礼当日新娘跟妆及发型", "第一个仪式或签署的一个约定造型"],
    addonsEn: ["Trial session", "Touch-ups later in the day", "Mum, bridesmaid, or extra looks for tea ceremony, kwa, and evening gown"],
    addonsZh: ["試妝", "其後補妝", "媽媽、姊妹化妝，以及敬茶、裙褂、晚裝的轉造型"],
    addonsHans: ["试妆", "其后补妆", "妈妈、伴娘跟妆，以及敬茶、裙褂、晚装的换造型"],
  },
  {
    id: "photo-video",
    titleEn: "Photo and video",
    titleZh: "攝影及攝錄",
    titleHans: "摄影及摄录",
    includedEn: ["The coverage hours named in the quote", "A delivered gallery or film, as agreed"],
    includedZh: ["報價列明的拍攝時數", "按約定交付的相簿或影片"],
    includedHans: ["报价列明的拍摄时长", "按约定交付的相册或影片"],
    addonsEn: ["Extra hours for the morning tea ceremony", "Same-day edit", "Raw files", "Second shooter, album, or travel outside the agreed area"],
    addonsZh: ["早上敬茶的額外時數", "即日剪輯", "原始檔", "第二攝影師、相簿，或議定範圍以外的交通"],
    addonsHans: ["早上敬茶的额外时长", "即日剪辑", "原始文件", "第二摄影师、相册，或约定范围以外的交通"],
  },
  {
    id: "venues",
    titleEn: "Banquet venues",
    titleZh: "婚宴場地",
    titleHans: "婚宴场地",
    includedEn: ["The quoted 10-course menu, or the menu named in the contract", "The room for the agreed hours"],
    includedZh: ["報價中的十道菜餐單，或合約列明的餐單", "議定時段的場地"],
    includedHans: ["报价中的十道菜菜单，或合同列明的菜单", "约定时段的场地"],
    addonsEn: ["Tea charge", "Corkage", "15–18% gratuity, then 13% HST on the taxable total", "Cake cutting, corkage on outside drinks, or a late finish"],
    addonsZh: ["茶錢", "開瓶費", "15–18% 小費，其後應課稅總額再加 13% 銷售稅", "切餅、自攜飲品開瓶費，或逾時"],
    addonsHans: ["茶位费", "开瓶费", "15–18% 小费，其后应课税总额再加 13% 销售税", "切蛋糕、自带饮品开瓶费，或超时"],
  },
  {
    id: "florals",
    titleEn: "Florals and decor",
    titleZh: "花藝及佈置",
    titleHans: "花艺及布置",
    includedEn: ["The pieces named in the quote", "Setup before the event, if the quote says so"],
    includedZh: ["報價列明的花藝及佈置", "如果報價寫明，包括活動前佈置"],
    includedHans: ["报价列明的花艺及布置", "如果报价写明，包括活动前布置"],
    addonsEn: ["Delivery", "Late-night teardown", "Tea-ceremony backdrop or banquet stage pieces quoted separately", "Fresh-flower upgrades"],
    addonsZh: ["送貨", "深夜拆場", "另行報價的敬茶背景或婚宴舞台", "鮮花升級"],
    addonsHans: ["送货", "深夜拆场", "另行报价的敬茶背景或婚宴舞台", "鲜花升级"],
  },
];

export const PET_TIPS = [
  {
    en: "Outdoor ceremonies are the more realistic place for a dog, and only after the venue confirms in writing. A park visit rule is not the same as a wedding booking rule.",
    zh: "戶外儀式較有機會帶狗出席，但一定要場地書面確認。公園日常入場規則，不等於婚禮預約規則。",
    hans: "户外仪式较有机会带狗出席，但一定要场地书面确认。公园日常入场规则，不等于婚礼预约规则。",
  },
  {
    en: "Indoor banquet dining is different. Many halls do not publish a pet policy, so ask the venue before you promise guests the dog can stay for dinner.",
    zh: "室內婚宴不同。不少酒樓沒有公開寵物政策，答應賓客狗狗可以留下吃飯之前，先問場地。",
    hans: "室内婚宴不同。不少酒楼没有公开宠物政策，答应宾客狗狗可以留下吃饭之前，先问场地。",
  },
  {
    en: "Name a pet attendant who is not in the wedding party. That person holds the leash, carries water, and leaves with the dog before the banquet if the venue says so.",
    zh: "指定一位不在兄弟姊妹團的寵物照顧者。這個人負責拖繩、帶水；如果場地要求，婚宴前就把狗狗帶走。",
    hans: "指定一位不在伴郎伴娘团的宠物照顾者。这个人负责牵绳、带水；如果场地要求，婚宴前就把狗狗带走。",
  },
];
