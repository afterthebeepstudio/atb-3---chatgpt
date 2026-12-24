export type GuidePoint = { en: string; zh: string; hans: string };

export type GuideSection = {
  titleEn: string;
  titleZh: string;
  titleHans: string;
  points: GuidePoint[];
};

export type Guide = {
  slug: string;
  stageId: string;
  en: string;
  zh: string;
  hans: string;
  summaryEn: string;
  summaryZh: string;
  summaryHans: string;
  points: GuidePoint[];
  sections?: GuideSection[];
  budgetRows?: { en: string; zh: string; hans: string; range: string }[];
};

export const FEATURED_GUIDE_SLUGS = [
  "wedding-day-timeline",
  "legal-vs-ritual",
  "ontario-marriage-licence",
  "cantonese-wedding-traditions",
];

export const GUIDES: Guide[] = [
  {
    slug: "wedding-day-timeline",
    stageId: "venues",
    en: "Wedding Day Timeline and What to Expect",
    zh: "婚禮當日時間表與流程須知",
    hans: "婚礼当天时间表与流程须知",
    summaryEn:
      "Switch between a traditional Cantonese full-day wedding and a City Hall plus dim sum half-day. Each stage lists a typical duration, a buffer tip, and what couples, parents, and the wedding party should prepare.",
    summaryZh:
      "可以在傳統廣東全日婚禮，以及市政府加點心的半日輕婚禮之間切換。每個階段都有一般需時、預留時間，以及新人、父母和兄弟姊妹團要準備的事項。",
    summaryHans:
      "可以在传统广东全日婚礼，以及市政府加点心的半日轻婚礼之间切换。每个阶段都有一般用时、预留时间，以及新人、父母和伴郎伴娘团要准备的事项。",
    points: [
      {
        en: "Use the timeline as a planning shape, then confirm call times, travel, and venue end times with each booking.",
        zh: "用這份時間表作為籌備參考，再向每個預約確認開工時間、交通和場地結束時間。",
        hans: "用这份时间表作为筹备参考，再向每个预约确认开工时间、交通和场地结束时间。",
      },
    ],
  },
  {
    slug: "legal-vs-ritual",
    stageId: "officiants",
    en: "Ontario Legal Steps and Cantonese Rituals",
    zh: "安省法律步驟與廣東傳統儀式",
    hans: "安大略省法律步骤与广东传统仪式",
    summaryEn:
      "A side-by-side guide to the Ontario steps a marriage requires, and the Cantonese rituals a couple can keep, shorten, or skip.",
    summaryZh: "並列說明結婚必須完成的安省步驟，以及新人可以保留、簡化或省略的廣東儀式。",
    summaryHans: "并列说明结婚必须完成的安大略省步骤，以及新人可以保留、简化或省略的广东仪式。",
    points: [
      {
        en: "Legal registration and family rituals are separate. A couple can complete the Ontario steps and choose only the rituals that fit both families.",
        zh: "合法註冊和家庭儀式是兩回事。新人可以完成安省步驟，再只揀適合兩邊家庭的儀式。",
        hans: "合法注册和家庭仪式是两回事。新人可以完成安大略省步骤，再只选适合两边家庭的仪式。",
      },
    ],
  },
  {
    slug: "ontario-marriage-licence",
    stageId: "officiants",
    en: "Ontario Marriage Licence and Civil Ceremony Guide",
    zh: "安省註冊結婚攻略",
    hans: "安省注册结婚指南",
    summaryEn:
      "Apply at Toronto, Markham, Richmond Hill, or Mississauga City Hall. Published 2026 licence fees are Toronto $180, Markham $200, Richmond Hill $179, and Mississauga $165. The licence is valid for 90 days, and a civil ceremony still needs two witnesses and a registered officiant.",
    summaryZh:
      "可到多倫多、萬錦、列治文山或密西沙加市政府申請。2026 年已公布註冊紙收費為多倫多 $180、萬錦 $200、列治文山 $179、密西沙加 $165。有效期 90 日。民事儀式仍然需要兩位證人和註冊證婚人。",
    summaryHans:
      "可到多伦多、万锦、列治文山或密西沙加市政府申请。2026 年已公布结婚许可证收费为多伦多 $180、万锦 $200、列治文山 $179、密西沙加 $165。有效期 90 天。民事仪式仍然需要两位证人和注册证婚人。",
    sections: [
      {
        titleEn: "Where to apply in the GTA",
        titleZh: "大多倫多邊度申請",
        titleHans: "大多伦多哪里申请",
        points: [
          {
            en: "Toronto, Markham, Richmond Hill, and Mississauga City Hall all issue Ontario marriage licences. Book an appointment if the city asks for one, and bring both partners unless that office confirms a different rule.",
            zh: "多倫多、萬錦、列治文山和密西沙加市政府都可以簽發安省婚姻註冊紙。如果市政府要求預約，就先預約。除非該辦事處另有規定，否則兩位新人最好一齊去。",
            hans: "多伦多、万锦、列治文山和密西沙加市政府都可以签发安大略省结婚许可证。如果市政府要求预约，就先预约。除非该办事处另有规定，否则两位新人最好一起去。",
          },
          {
            en: "Published 2026 licence fees are Toronto $180, Markham $200, Richmond Hill $179, and Mississauga $165. Other cities set their own fee. Confirm the current amount, accepted payment, and office hours on the city’s own page before you go. City of Toronto civic centre wedding chambers are $136.85 for a 30-minute room booking, and that fee does not include an officiant.",
            zh: "2026 年已公布註冊紙收費為多倫多 $180、萬錦 $200、列治文山 $179、密西沙加 $165。其他城市自行收費。出發前請到市政府自己的網頁確認最新金額、付款方式和辦公時間。多倫多市政中心婚禮室 30 分鐘房間預約為 $136.85，費用不包括證婚人。",
            hans: "2026 年已公布结婚许可证收费为多伦多 $180、万锦 $200、列治文山 $179、密西沙加 $165。其他城市自行收费。出发前请到市政府自己的网页确认最新金额、付款方式和办公时间。多伦多市政中心婚礼室 30 分钟房间预约为 $136.85，费用不包括证婚人。",
          },
        ],
      },
      {
        titleEn: "Documents, validity, and witnesses",
        titleZh: "證件、有效期和證人",
        titleHans: "证件、有效期和证人",
        points: [
          {
            en: "Each person usually needs two pieces of valid government ID, one with a photo. Health cards are not accepted. If either person was married before, bring proof that the previous marriage ended.",
            zh: "每人通常需要兩份有效政府證件，其中一份要有相片。健康卡不獲接受。如果任何一方以前結過婚，要帶備婚姻已經結束的證明。",
            hans: "每人通常需要两份有效政府证件，其中一份要有相片。健康卡不被接受。如果任何一方以前结过婚，要带上婚姻已经结束的证明。",
          },
          {
            en: "The licence is valid for 90 days from the date it is issued, and only for a ceremony in Ontario. Apply close enough to the wedding that it will still be valid on the day.",
            zh: "註冊紙由簽發日起計 90 日內有效，而且只可在安省舉行儀式。申請日期要貼近婚期，確保當日仍然有效。",
            hans: "结婚许可证由签发日起计 90 天内有效，而且只可在安大略省举行仪式。申请日期要贴近婚期，确保当日仍然有效。",
          },
          {
            en: "The ceremony needs two witnesses. Confirm their full names and that they can attend the signing. City hall civil ceremonies and private ceremonies both follow this rule.",
            zh: "儀式需要兩位證人。確認他們的全名，以及能否出席簽署。市政府民事儀式和私人儀式都要跟這條規定。",
            hans: "仪式需要两位证人。确认他们的全名，以及能否出席签署。市政府民事仪式和私人仪式都要跟这条规则。",
          },
        ],
      },
      {
        titleEn: "Registered officiant and the certificate",
        titleZh: "註冊證婚人和結婚證書",
        titleHans: "注册证婚人和结婚证书",
        points: [
          {
            en: "Only a registered Ontario officiant can solemnize the marriage. Confirm the officiant’s registration before you book. Some city halls can also perform a short civil ceremony.",
            zh: "只有安省註冊證婚人可以主持合法婚禮。預約前確認對方的註冊資格。有些市政府也可以主持簡短民事儀式。",
            hans: "只有安大略省注册证婚人可以主持合法婚礼。预约前确认对方的注册资格。有些市政府也可以主持简短民事仪式。",
          },
          {
            en: "After the ceremony, the couple, the officiant, and the two witnesses sign the licence. The officiant files it so the marriage can be registered.",
            zh: "儀式後，新人、證婚人和兩位證人要簽署註冊紙。證婚人負責遞交，婚姻才可以正式註冊。",
            hans: "仪式后，新人、证婚人和两位证人要签署结婚许可证。证婚人负责递交，婚姻才可以正式注册。",
          },
          {
            en: "The official Marriage Certificate is a separate order after the marriage is registered. Apply through ServiceOntario or the Office of the Registrar General, and allow processing time before you need the certificate for a name change or travel.",
            zh: "正式結婚證書要在婚姻註冊之後另行申請。可經安省網上服務或登記總處申請。如果之後要改名或外遊，請預留處理時間。",
            hans: "正式结婚证书要在婚姻注册之后另行申请。可通过安大略省网上服务或登记总处申请。如果之后要改名或出行，请预留处理时间。",
          },
        ],
      },
    ],
    points: [
      {
        en: "Apply for an Ontario marriage licence through a participating municipality or ServiceOntario. The licence is valid for 3 months from the date it is issued, and only for a ceremony in Ontario.",
        zh: "向參與計劃的市政府或安省網上服務申請安省婚姻註冊紙。註冊紙由簽發日起計三個月內有效，而且只可在安省舉行儀式。",
        hans: "向参与计划的市政府或安大略省网上服务申请安大略省结婚许可证。结婚许可证由签发日起计三个月内有效，而且只可在安大略省举行仪式。",
      },
      {
        en: "Each person needs two pieces of valid government ID, one with a photo. Health cards are not accepted. If you were married before, bring proof the previous marriage ended.",
        zh: "每人需要兩份有效政府證件，其中一份要有相片。健康卡不獲接受。如果以前結過婚，要帶備婚姻已經結束的證明。",
        hans: "每人需要两份有效政府证件，其中一份要有相片。健康卡不被接受。如果以前结过婚，要带上婚姻已经结束的证明。",
      },
      {
        en: "Only a registered Ontario officiant can solemnize the marriage. Confirm the officiant’s registration before you book. City hall can also perform a civil ceremony.",
        zh: "只有安省註冊證婚人可以主持合法婚禮。預約前確認對方的註冊資格。市政府也可以主持民事儀式。",
        hans: "只有安大略省注册证婚人可以主持合法婚礼。预约前确认对方的注册资格。市政府也可以主持民事仪式。",
      },
      {
        en: "After the ceremony, the couple, the officiant, and the witnesses sign the licence. The officiant files it so the marriage can be registered. Ask how you will receive the marriage certificate.",
        zh: "儀式後，新人、證婚人和證人要簽署註冊紙。證婚人負責遞交，婚姻才可以正式註冊。記得問清楚結婚證書如何領取。",
        hans: "仪式后，新人、证婚人和证人要签署结婚许可证。证婚人负责递交，婚姻才可以正式注册。记得问清楚结婚证书如何领取。",
      },
      {
        en: "Book the licence close enough to the wedding that it will still be valid on the day. A licence issued too early can expire before the ceremony.",
        zh: "申請日期要貼近婚期，確保當日仍然有效。太早申請，註冊紙可能在儀式前過期。",
        hans: "申请日期要贴近婚期，确保当日仍然有效。太早申请，结婚许可证可能在仪式前过期。",
      },
    ],
  },
  {
    slug: "tea-ceremony",
    stageId: "dai-kam-jie",
    en: "Tea ceremony order",
    zh: "敬茶流程",
    hans: "敬茶流程",
    summaryEn:
      "The tea ceremony is how the couple thanks elders and is welcomed into both families. Agree the order with both sides before the wedding morning.",
    summaryZh:
      "敬茶是新人向長輩致謝，也是兩邊家庭接納新人的儀式。婚禮前與兩邊家長講好次序。",
    summaryHans:
      "敬茶是新人向长辈致谢，也是两边家庭接纳新人的仪式。婚礼前与两边家长说好次序。",
    points: [
      {
        en: "Confirm which family is served first, and whether the ceremony is at home, at the venue, or split across both. Write the elder list with the correct titles.",
        zh: "先確認哪一家先敬，儀式在家中、酒樓，還是兩邊分開。用正確稱呼寫下長輩名單。",
        hans: "先确认哪一家先敬，仪式在家中、酒楼，还是两边分开。用正确称呼写下长辈名单。",
      },
      {
        en: "A common order is grandparents, then parents, then uncles and aunts by seniority, then older married siblings and cousins. Younger relatives often serve tea to the couple instead.",
        zh: "常見次序是祖父母、父母，然後按長幼敬叔伯姑姨，再敬已婚兄姊和表兄姊。後輩多數改為向新人奉茶。",
        hans: "常见次序是祖父母、父母，然后按长幼敬叔伯姑姨，再敬已婚兄姐和表兄姐。后辈多数改为向新人奉茶。",
      },
      {
        en: "Serve with both hands. Fill cups about seven-tenths full. Sweet tea often includes red dates, lotus seeds, and longan.",
        zh: "雙手奉茶。茶倒七分滿。甜茶多數加入紅棗、蓮子和龍眼。",
        hans: "双手奉茶。茶倒七分满。甜茶多数加入红枣、莲子和龙眼。",
      },
      {
        en: "Elders usually return a red packet or jewellery. Prepare enough lai see in advance, and keep a spare set of cups and a tray.",
        zh: "長輩通常回利是或金器。預先準備足夠利是，並預備後備茶杯和茶盤。",
        hans: "长辈通常回红包或金器。预先准备足够红包，并预备后备茶杯和茶盘。",
      },
      {
        en: "If a Dai Kam Jie is hired, send her the elder list and titles at least a week ahead so she can prompt each greeting.",
        zh: "如果聘請大妗姐，最少一個星期前把長輩名單和稱呼交給她，讓她可以逐位提點。",
        hans: "如果聘请大妗姐，最少一个星期前把长辈名单和称呼交给她，让她可以逐位提点。",
      },
    ],
  },
  {
    slug: "dai-kam-jie",
    stageId: "dai-kam-jie",
    en: "What a Dai Kam Jie does",
    zh: "大妗姐的工作",
    hans: "大妗姐的工作",
    summaryEn:
      "A Dai Kam Jie is the bride’s chaperone and ritual guide. She keeps the morning customs moving and prompts the couple through each greeting.",
    summaryZh:
      "大妗姐是新娘陪嫁和禮儀引導。她負責早晨習俗，並提點新人每一個稱呼和步驟。",
    summaryHans:
      "大妗姐是新娘陪嫁和礼仪引导。她负责早晨习俗，并提点新人每一个称呼和步骤。",
    points: [
      {
        en: "Typical duties include door games, the hair-combing or send-off customs the family still keeps, and guiding the tea ceremony order.",
        zh: "常見工作包括玩門、家庭仍然保留的上頭或出門習俗，以及帶領敬茶次序。",
        hans: "常见工作包括玩门、家庭仍然保留的上头或出门习俗，以及带领敬茶次序。",
      },
      {
        en: "She calls the correct kinship titles and the short blessing phrases used when tea and lai see are exchanged.",
        zh: "她會叫出正確親屬稱呼，並在奉茶、收利是時說吉祥說話。",
        hans: "她会叫出正确亲属称呼，并在奉茶、收红包时说吉祥话。",
      },
      {
        en: "Ask what is included: morning only, tea ceremony only, or both homes. Confirm Cantonese, and whether she also covers Mandarin or English for mixed families.",
        zh: "問清楚服務範圍：只限早晨、只限敬茶，還是兩邊住所都跟隨。確認廣東話，混合家庭也要問普通話或英文。",
        hans: "问清楚服务范围：只限早晨、只限敬茶，还是两边住所都跟随。确认粤语，混合家庭也要问普通话或英语。",
      },
      {
        en: "Share the timeline, addresses, parking notes, and the elder list. A good Dai Kam Jie will flag customs that clash with the banquet start time.",
        zh: "提供時間表、地址、泊車資料和長輩名單。稱職的大妗姐會指出哪些習俗會與酒席開始時間衝突。",
        hans: "提供时间表、地址、停车资料和长辈名单。称职的大妗姐会指出哪些习俗会与酒席开始时间冲突。",
      },
      {
        en: "If you skip a Dai Kam Jie, assign one calm relative to hold the elder list and keep the tea ceremony on schedule.",
        zh: "如果不聘請大妗姐，指定一位冷靜的親友保管長輩名單，確保敬茶不會延誤。",
        hans: "如果不聘请大妗姐，指定一位冷静的亲友保管长辈名单，确保敬茶不会延误。",
      },
    ],
  },
  {
    slug: "guo-da-li",
    stageId: "guo-da-li",
    en: "Guo Da Li checklist",
    zh: "過大禮清單",
    hans: "过大礼清单",
    summaryEn:
      "Guo Da Li is the Cantonese betrothal gift ceremony, often held a few weeks before the wedding. Families keep different items, so confirm the list with both sides.",
    summaryZh:
      "過大禮是廣東人的聘禮儀式，多數在婚禮前幾個星期舉行。每家保留的項目不同，要與兩邊家長確認清單。",
    summaryHans:
      "过大礼是广东人的聘礼仪式，多数在婚礼前几个星期举行。每家保留的项目不同，要与两边家长确认清单。",
    points: [
      {
        en: "Common Cantonese items include betrothal lai see, dragon-and-phoenix candles, wedding cakes, wine, oranges, dried seafood, a pair of coconuts, tea leaves, and sesame.",
        zh: "廣東常見項目包括聘金、龍鳳燭、禮餅、酒、橙、海味、一對椰子、茶葉和芝麻。",
        hans: "广东常见项目包括聘金、龙凤烛、礼饼、酒、橙、海味、一对椰子、茶叶和芝麻。",
      },
      {
        en: "The bride’s family often returns part of the gifts, plus clothing or a red packet for the groom. Agree what comes back before the day.",
        zh: "女家多數回一部分禮品，再加新郎衣物或利是。當日之前講好回禮內容。",
        hans: "女家多数回一部分礼品，再加新郎衣物或红包。当日之前说好回礼内容。",
      },
      {
        en: "Even numbers are preferred for many gift sets. Ask elders which items they consider essential and which can be simplified.",
        zh: "很多禮品講求雙數。問長輩哪些一定要有，哪些可以簡化。",
        hans: "很多礼品讲求双数。问长辈哪些一定要有，哪些可以简化。",
      },
      {
        en: "Book dried seafood, cakes, and gift baskets early. December and summer weekends fill quickly in Markham, Scarborough, and Richmond Hill.",
        zh: "海味、禮餅和禮籃要早訂。萬錦、士嘉堡和列治文山的十二月和夏天週末很快額滿。",
        hans: "海味、礼饼和礼篮要早订。万锦、士嘉堡和列治文山的十二月和夏天周末很快额满。",
      },
      {
        en: "Keep receipts and a photo of the packed gifts. If a shop substitutes an item, check it still matches what both families agreed.",
        zh: "保留收據和禮品相片。如果店舖換貨，確認仍然符合兩邊家庭講好的內容。",
        hans: "保留收据和礼品相片。如果店铺换货，确认仍然符合两边家庭说好的内容。",
      },
    ],
  },
  {
    slug: "banquet-hidden-fees",
    stageId: "venues",
    en: "GTA Chinese banquet fee tips",
    zh: "大多倫多中式酒席隱藏收費貼士",
    hans: "大多伦多中式酒席隐藏收费贴士",
    summaryEn:
      "A per-table quote is rarely the all-in cost. Ask for service charge, HST, corkage, cake cutting, and room fees in writing before you compare halls.",
    summaryZh:
      "每席價錢很少等於全包。比較酒樓之前，請以書面問清楚服務費、銷售稅、開瓶費、切餅費和場地費。",
    summaryHans:
      "每桌价格很少等于全包。比较酒楼之前，请以书面问清楚服务费、销售税、开瓶费、切饼费和场地费。",
    points: [
      {
        en: "Ask whether the quoted table price includes soup, shark’s fin alternatives, drinks, and the fruit or dessert course. Menu upgrades change the total quickly.",
        zh: "問清楚每席價是否包括湯、代替魚翅的菜式、飲品，以及生果或甜品。轉換菜單很快改變總數。",
        hans: "问清楚每桌价是否包括汤、代替鱼翅的菜式、饮品，以及水果或甜品。转换菜单很快改变总数。",
      },
      {
        en: "Many GTA banquet halls add a service charge of about 15–18% on food and beverage, then 13% Ontario HST on the subtotal plus service charge.",
        zh: "很多大多倫多酒樓會在飲食上加約 15–18% 服務費，然後在小計加服務費之後再收 13% 安省銷售稅。",
        hans: "很多大多伦多酒楼会在饮食上加约 15–18% 服务费，然后在小计加服务费之后再收 13% 安大略省销售税。",
      },
      {
        en: "Ask about corkage, cake-cutting, tea-ceremony room rental, overtime, extra guest tables, and corkage or cake fees for outside vendors.",
        zh: "問清楚開瓶費、切餅費、敬茶房租金、超時、加席，以及外來供應商的相關費用。",
        hans: "问清楚开瓶费、切饼费、敬茶房租金、超时、加席，以及外来供应商的相关费用。",
      },
      {
        en: "Confirm the minimum table count, deposit, cancellation window, and whether the price is locked or tied to a later menu tasting.",
        zh: "確認最少席數、訂金、取消期限，以及價錢是鎖定，還是要等之後試菜才定。",
        hans: "确认最少席数、订金、取消期限，以及价格是锁定，还是要等之后试菜才定。",
      },
      {
        en: "Use the Hou Yat all-in calculator with the hall’s own quote. Treat every total as an estimate until the contract lists each fee.",
        zh: "用好日全包計算機，輸入酒樓自己的報價。合約未列明每項收費之前，所有總數都只是估算。",
        hans: "用好日全包计算机，输入酒楼自己的报价。合约未列明每项收费之前，所有总数都只是估算。",
      },
    ],
  },
  {
    slug: "bilingual-mc",
    stageId: "mcs",
    en: "Choosing a bilingual MC",
    zh: "選擇雙語司儀",
    hans: "选择双语主持人",
    summaryEn:
      "A Cantonese-English MC keeps both families oriented. The banquet runs on timing, names, and clear cues for tea, speeches, and courses.",
    summaryZh:
      "廣東話加英文司儀可以令兩邊家庭都跟得上。酒席靠時間、人名，以及敬茶、致辭和上菜的清楚提示。",
    summaryHans:
      "粤语加英语主持人可以令两边家庭都跟得上。酒席靠时间、人名，以及敬茶、致辞和上菜的清楚提示。",
    points: [
      {
        en: "Ask for a sample rundown: guest arrival, tea or door customs if held at the hall, speeches, cake, and the last course.",
        zh: "要求一份流程樣本：賓客入場、如果在酒樓舉行的敬茶或玩門、致辭、切餅和最後一道菜。",
        hans: "要求一份流程样本：宾客入场、如果在酒楼举行的敬茶或玩门、致辞、切饼和最后一道菜。",
      },
      {
        en: "Give the MC a phonetic name list. Mixed families often need the same announcement in Cantonese and English.",
        zh: "給司儀一份讀音名單。混合家庭多數需要同一段報告用廣東話和英文各講一次。",
        hans: "给主持人一份读音名单。混合家庭多数需要同一段报告用粤语和英语各讲一次。",
      },
      {
        en: "Confirm whether the MC also officiates, DJs, or runs games. Bundled packages can save coordination, but check each role separately.",
        zh: "確認司儀會否同時證婚、負責音樂或帶領遊戲。套餐可以減少協調，但每個角色都要分開問清楚。",
        hans: "确认主持人会否同时证婚、负责音乐或带领游戏。套餐可以减少协调，但每个角色都要分开问清楚。",
      },
      {
        en: "Share the venue’s microphone rules and curfew. Some halls limit amplified sound after a set hour.",
        zh: "講清楚場地咪高峰規定和完場時間。有些酒樓過了指定時間就限制擴音。",
        hans: "说清楚场地麦克风规定和完场时间。有些酒楼过了指定时间就限制扩音。",
      },
    ],
  },
  {
    slug: "venue-booking",
    stageId: "venues",
    en: "Booking a banquet hall",
    zh: "預訂婚宴場地",
    hans: "预订婚宴场地",
    summaryEn:
      "GTA Chinese banquet dates move early, especially autumn Saturdays. Visit at dinner service, not only at a quiet afternoon tour.",
    summaryZh:
      "大多倫多中式婚宴日子很早滿，尤其秋天星期六。最好在晚市前往，不要只在下午安靜時參觀。",
    summaryHans:
      "大多伦多中式婚宴日子很早满，尤其秋天星期六。最好在晚市前往，不要只在下午安静时参观。",
    points: [
      {
        en: "Check seated capacity against your real guest count, including a head table and any kids’ table. Ask how many guests sit at one table.",
        zh: "用真實賓客人數核對坐席容量，包括主家席和兒童席。問清楚一席坐多少人。",
        hans: "用真实宾客人数核对坐席容量，包括主家席和儿童席。问清楚一席坐多少人。",
      },
      {
        en: "Ask whether a tea ceremony, cake table, or receiving line can happen in the same room without delaying the first course.",
        zh: "問清楚敬茶、禮餅桌或迎賓能否在同一廳進行，而又不會拖慢第一道菜。",
        hans: "问清楚敬茶、礼饼桌或迎宾能否在同一厅进行，而又不会拖慢第一道菜。",
      },
      {
        en: "Confirm parking, TTC or GO access, and a rain plan for photos. Markham and Scarborough halls vary widely on lot size.",
        zh: "確認泊車、公車或火車交通，以及下雨時的拍照安排。萬錦和士嘉堡酒樓的停車場差距很大。",
        hans: "确认停车、公车或火车交通，以及下雨时的拍照安排。万锦和士嘉堡酒楼的停车场差距很大。",
      },
      {
        en: "Get the hold policy in writing: how long a date is reserved, the deposit, and what happens if the guest count drops.",
        zh: "書面確認留位政策：日子保留多久、訂金多少，以及人數減少如何處理。",
        hans: "书面确认留位政策：日子保留多久、订金多少，以及人数减少如何处理。",
      },
    ],
  },
  {
    slug: "photo-video",
    stageId: "photo-video",
    en: "Photo and video coverage",
    zh: "攝影影片安排",
    hans: "婚纱摄影安排",
    summaryEn:
      "A Cantonese wedding day often starts at home and ends at the banquet. Coverage that stops at the ceremony will miss the tea and the door games.",
    summaryZh:
      "中式婚禮很多時由家中開始，在酒席結束。如果只拍攝證婚，會錯過敬茶和玩門。",
    summaryHans:
      "中式婚礼很多时由家中开始，在酒席结束。如果只拍摄证婚，会错过敬茶和玩门。",
    points: [
      {
        en: "List every location: getting ready, Guo Da Li if it falls near the wedding, tea ceremony, portraits, and banquet.",
        zh: "列出每個地點：化妝、如果接近婚期的過大禮、敬茶、外影和酒席。",
        hans: "列出每个地点：化妆、如果接近婚期的过大礼、敬茶、外景拍摄和酒席。",
      },
      {
        en: "Ask whether tea-ceremony audio is recorded, and whether speeches at a loud banquet hall will be usable.",
        zh: "問清楚敬茶有沒有收音，以及嘈吵酒樓內的致辭能否使用。",
        hans: "问清楚敬茶有没有收音，以及嘈吵酒楼内的致辞能否使用。",
      },
      {
        en: "Confirm delivery time for a same-day edit if the banquet MC wants to play a clip.",
        zh: "如果司儀想在酒席播放短片，確認即日剪接的交片時間。",
        hans: "如果主持人想在酒席播放短片，确认即日剪接的交片时间。",
      },
      {
        en: "Share the family photo list before the day. Elders should be photographed early, before the banquet service peaks.",
        zh: "婚禮前交家庭合照名單。長輩合照最好早些拍攝，不要等酒席最忙才拍。",
        hans: "婚礼前交家庭合照名单。长辈合照最好早些拍摄，不要等酒席最忙才拍。",
      },
    ],
  },
  {
    slug: "hair-makeup",
    stageId: "hair-makeup",
    en: "Bridal hair and makeup",
    zh: "新娘化妝髮型",
    hans: "新娘跟妆",
    summaryEn:
      "Chinese wedding days often need more than one look: morning tea or door games, portraits, and the banquet. Trial the look that has to last the longest.",
    summaryZh:
      "中式婚禮日很多時不止一個造型：早晨敬茶或玩門、外影和酒席。試妝要試最需要維持最久的那一個。",
    summaryHans:
      "中式婚礼日很多时不止一个造型：早晨敬茶或玩门、外景拍摄和酒席。试妆要试最需要维持最久的那一个。",
    points: [
      {
        en: "Book a paid trial and bring the qipao or kwa neckline, jewellery, and the hair pieces you plan to wear.",
        zh: "預約付費試妝，並帶同旗袍或裙褂領口、首飾和準備使用的頭飾。",
        hans: "预约付费试妆，并带同旗袍或裙褂领口、首饰和准备使用的头饰。",
      },
      {
        en: "Ask how many looks are included and how long a change takes between tea ceremony and banquet.",
        zh: "問清楚包括幾個造型，以及敬茶轉酒席更換造型需要多久。",
        hans: "问清楚包括几个造型，以及敬茶转酒席更换造型需要多久。",
      },
      {
        en: "Confirm travel fees across the GTA, early call times, and whether mothers or sisters can be added.",
        zh: "確認大多倫多交通費、多早開始，以及媽媽或姊妹可否加妝。",
        hans: "确认大多伦多交通费、多早开始，以及妈妈或姊妹可否加妆。",
      },
      {
        en: "Tell the artist if you will wear a veil, a traditional headpiece, or both. The base style has to hold each one.",
        zh: "講清楚會戴頭紗、傳統頭飾，還是兩樣都戴。底妝和髮型要撐得住。",
        hans: "说清楚会戴头纱、传统头饰，还是两样都戴。底妆和发型要撑得住。",
      },
    ],
  },
  {
    slug: "qipao-kwa",
    stageId: "attire",
    en: "Qipao, kwa, and fittings",
    zh: "裙褂禮服試身",
    hans: "裙褂礼服试穿",
    summaryEn:
      "Kwa and qipao fittings take longer than a western gown appointment. Start early if the piece is custom or needs embroidery checks.",
    summaryZh:
      "裙褂和旗袍試身通常比西式婚紗需時更長。如果是訂製或要檢查刺繡，要早些開始。",
    summaryHans:
      "裙褂和旗袍试穿通常比西式婚纱需时更长。如果是订造或要检查刺绣，要早些开始。",
    points: [
      {
        en: "Decide which looks you need: Guo Da Li or tea ceremony qipao, wedding-day kwa, banquet change, and the western gown if you are having both.",
        zh: "決定需要哪些造型：過大禮或敬茶旗袍、婚禮日裙褂、酒席換裝，以及如果中西都有的婚紗。",
        hans: "决定需要哪些造型：过大礼或敬茶旗袍、婚礼日裙褂、酒席换装，以及如果中西都有的婚纱。",
      },
      {
        en: "Ask whether the price includes alterations, the cape or jacket, and rental versus purchase.",
        zh: "問清楚價錢是否包括改衣、褂裙或外套，以及是租還是買。",
        hans: "问清楚价格是否包括改衣、褂裙或外套，以及是租还是买。",
      },
      {
        en: "Schedule the final fitting after hair and makeup trials so the neckline and sleeve length still work with the finished look.",
        zh: "最後試身最好在試妝之後，確保領口和袖長仍然配合完成造型。",
        hans: "最后试穿最好在试妆之后，确保领口和袖长仍然配合完成造型。",
      },
      {
        en: "Confirm pickup and return times around the wedding weekend. Pacific Mall and Markham shops can be busy on Saturdays.",
        zh: "確認婚禮週末的取衣和還衣時間。太古廣場和萬錦店舖星期六可以很忙。",
        hans: "确认婚礼周末的取衣和还衣时间。太古广场和万锦店铺星期六可以很忙。",
      },
    ],
  },
  {
    slug: "florals-decor",
    stageId: "florals",
    en: "Florals and tea-ceremony decor",
    zh: "花藝和敬茶佈置",
    hans: "花艺和敬茶布置",
    summaryEn:
      "Banquet halls often include a basic stage look. Tea-ceremony tables, double-happiness backdrops, and aisle pieces are usually extra.",
    summaryZh:
      "酒樓多數包括基本舞台。敬茶桌、囍字背景和走道佈置通常要另計。",
    summaryHans:
      "酒楼多数包括基本舞台。敬茶桌、囍字背景和走道布置通常要另计。",
    points: [
      {
        en: "Ask the hall what is already included: stage flowers, table centres, and cake-table linen.",
        zh: "問酒樓已經包括甚麼：舞台花、桌花和禮餅桌布。",
        hans: "问酒楼已经包括什么：舞台花、桌花和礼饼桌布。",
      },
      {
        en: "If the tea ceremony is at home, measure the table and doorway before renting a backdrop or kneeling cushions.",
        zh: "如果敬茶在家中，租背景或跪墊之前先量度桌子和門口。",
        hans: "如果敬茶在家中，租背景或跪垫之前先测量桌子和门口。",
      },
      {
        en: "Confirm delivery, setup, and pickup windows. A hall may only allow decor access before guest arrival.",
        zh: "確認送貨、佈置和收回時間。酒樓可能只准賓客入場前佈置。",
        hans: "确认送货、布置和收回时间。酒楼可能只准宾客入场前布置。",
      },
      {
        en: "Silk or rental pieces can suit a banquet room better than tall fresh arrangements that block sightlines.",
        zh: "絲花或租用佈置有時比高大鮮花更適合酒樓，因為不會阻擋視線。",
        hans: "丝花或租用布置有时比高大鲜花更适合酒楼，因为不会阻挡视线。",
      },
    ],
  },
  {
    slug: "cakes-pastries",
    stageId: "cakes",
    en: "Cakes and wedding pastries",
    zh: "結婚蛋糕和嫁喜禮餅",
    hans: "结婚蛋糕和嫁喜礼饼",
    summaryEn:
      "Many Cantonese families still send wedding pastries after Guo Da Li, then serve a cake at the banquet. These are separate orders.",
    summaryZh:
      "很多廣東家庭過大禮後仍然派禮餅，酒席再切蛋糕。這兩樣是分開的訂單。",
    summaryHans:
      "很多广东家庭过大礼后仍然派礼饼，酒席再切蛋糕。这两样是分开的订单。",
    points: [
      {
        en: "Ask elders how many pastry boxes you need and who receives them. The count is often tied to the guest and relative list.",
        zh: "問長輩需要多少盒禮餅、派給誰。數量多數跟隨賓客和親戚名單。",
        hans: "问长辈需要多少盒礼饼、派给谁。数量多数跟随宾客和亲戚名单。",
      },
      {
        en: "For the banquet cake, confirm the hall’s cutting fee, fridge space, and whether they allow an outside bakery.",
        zh: "酒席蛋糕要確認酒樓切餅費、雪櫃位置，以及是否准許外來餅店。",
        hans: "酒席蛋糕要确认酒楼切饼费、冰箱位置，以及是否准许外来饼店。",
      },
      {
        en: "Book tastings early for autumn dates. Custom cakes and pastry boxes both need lead time.",
        zh: "秋天檔期要早些試味。訂製蛋糕和禮餅盒都需要預備時間。",
        hans: "秋天档期要早些试味。订造蛋糕和礼饼盒都需要预备时间。",
      },
      {
        en: "If you want a Hong Kong-style bakery, ask about pickup in Markham or delivery to the hall on the wedding morning.",
        zh: "如果想要港式餅店，問清楚萬錦自取，還是婚禮早上送到酒樓。",
        hans: "如果想要港式饼店，问清楚万锦自取，还是婚礼早上送到酒楼。",
      },
    ],
  },
  {
    slug: "entertainment-guestbooks",
    stageId: "entertainment",
    en: "DJs, MCs, and guestbooks",
    zh: "音樂、司儀和留聲",
    hans: "音乐、主持人和留声",
    summaryEn:
      "Entertainment has to fit a banquet timeline. Guestbooks work best when guests can leave a message without blocking the receiving line.",
    summaryZh:
      "娛樂要配合酒席時間表。留聲最好放在賓客可以留言、又不會阻礙迎賓的位置。",
    summaryHans:
      "娱乐要配合酒席时间表。留声最好放在宾客可以留言、又不会阻碍迎宾的位置。",
    points: [
      {
        en: "Ask whether the DJ provides ceremony sound, banquet sound, or both. Some halls already include a basic system.",
        zh: "問音樂主持提供儀式音響、酒席音響，還是兩樣都有。有些酒樓已經包括基本系統。",
        hans: "问音乐主持提供仪式音响、酒席音响，还是两样都有。有些酒楼已经包括基本系统。",
      },
      {
        en: "Share the first-dance, cake, and last-course times. Banquet kitchens often run on a fixed clock.",
        zh: "提供第一支舞、切餅和最後一道菜的時間。酒樓廚房多數跟隨固定時間。",
        hans: "提供第一支舞、切饼和最后一道菜的时间。酒楼厨房多数跟随固定时间。",
      },
      {
        en: "For a phone or video guestbook, confirm language prompts, power access, and who receives the recordings after the wedding.",
        zh: "電話或影片留聲要確認語言提示、電源，以及婚禮後由誰收到錄音。",
        hans: "电话或录像留声要确认语言提示、电源，以及婚礼后由谁收到录音。",
      },
      {
        en: "If the MC and DJ are different people, introduce them before the day and agree who cues the speeches.",
        zh: "如果司儀和音樂主持不是同一人，婚禮前介紹他們認識，並講好由誰提示致辭。",
        hans: "如果主持人和音乐主持不是同一人，婚礼前介绍他们认识，并说好由谁提示致辞。",
      },
    ],
  },
  {
    slug: "simple-micro-weddings",
    stageId: "micro-weddings",
    en: "Simple and Micro-Wedding GTA Playbook ($1.5k–$5k CAD)",
    zh: "輕婚禮／簡約婚禮實戰攻略",
    hans: "轻婚礼实操指南",
    summaryEn:
      "Typical GTA 2026 Range (Est. — final quote depends on date, guest count & add-ons). A practical playbook for a City Hall or pop-up chapel ceremony, 2–3 hours of photography, bridal hair and makeup, and an intimate dim sum or private-dining dinner, often around $2,500–$4,500 CAD before extras.",
    summaryZh:
      "GTA 2026 參考價位區間（實際以商戶報價為準）。給大多倫多年輕香港及華人新人的實戰筆記：市政府或臨時禮堂儀式、兩至三小時攝影、新娘化妝，以及親密點心或私人廂房晚飯，未計雜費多數約 $2,500–$4,500 加元。",
    summaryHans:
      "大多伦多 2026 参考价位区间（实际以商家报价为准）。给大多伦多年轻香港及华人新人的实操笔记：市政府或临时礼堂仪式、两至三小时摄影、新娘跟妆，以及亲密点心或包厢晚饭，未计杂费多数约 $2,500–$4,500 加元。",
    budgetRows: [
      { en: "Marriage licence: Toronto $180, Markham $200, Richmond Hill $179, Mississauga $165", zh: "婚姻註冊紙：多倫多 $180、萬錦 $200、列治文山 $179、密西沙加 $165", hans: "结婚许可证：多伦多 $180、万锦 $200、列治文山 $179、密西沙加 $165", range: "$165–$200" },
      { en: "City Hall or pop-up chapel ceremony", zh: "市政府或臨時禮堂儀式", hans: "市政府或临时礼堂仪式", range: "$400–$900" },
      { en: "Registered officiant, if not included", zh: "註冊證婚人（如未包括）", hans: "注册证婚人（如未包括）", range: "$300–$500" },
      { en: "2–3 hour photography", zh: "兩至三小時攝影", hans: "两至三小时摄影", range: "$600–$1,200" },
      { en: "Bridal hair and makeup", zh: "新娘化妝髮型", hans: "新娘跟妆", range: "$250–$500" },
      { en: "Dim sum or private dining for 12–20 guests", zh: "12 至 20 位點心或私人廂房", hans: "12 至 20 位点心或包厢", range: "$600–$1,200" },
      { en: "Small cake", zh: "小型蛋糕", hans: "小型蛋糕", range: "$80–$200" },
      { en: "Sample total before 13% HST and travel", zh: "未計 13% 銷售稅及交通的樣本總數", hans: "未计 13% 销售税及交通的样本总数", range: "$2,500–$4,500" },
    ],
    sections: [
      {
        titleEn: "A sample $2,500–$4,500 day",
        titleZh: "約 $2,500–$4,500 的樣本日子",
        titleHans: "约 $2,500–$4,500 的样本日子",
        points: [
          {
            en: "Start with the legal piece: an Ontario marriage licence and a registered officiant. A light wedding still needs the same registration steps as a banquet wedding.",
            zh: "先處理法律部分：安省婚姻註冊紙和註冊證婚人。輕婚禮仍然需要與酒席婚禮相同的註冊步驟。",
            hans: "先处理法律部分：安大略省结婚许可证和注册证婚人。轻婚礼仍然需要与酒席婚礼相同的注册步骤。",
          },
          {
            en: "A common shape is City Hall or a pop-up chapel, then 2–3 hours of photos, bridal hair and makeup, and a close-family dim sum or private-dining dinner.",
            zh: "常見安排是市政府或臨時禮堂，之後兩至三小時拍照、新娘化妝，再與近親吃點心或私人廂房晚飯。",
            hans: "常见安排是市政府或临时礼堂，之后两至三小时拍照、新娘跟妆，再与近亲吃点心或包厢晚饭。",
          },
          {
            en: "Keep the budget honest. Add 13% Ontario HST, travel fees, and any permit or room minimum before you compare a $2,000 package with a $5,000 package.",
            zh: "預算要計清楚。比較 $2,000 與 $5,000 套餐之前，先加上安省 13% 銷售稅、交通費，以及任何許可證或最低消費。",
            hans: "预算要计清楚。比较 $2,000 与 $5,000 套餐之前，先加上安大略省 13% 销售税、交通费，以及任何许可证或最低消费。",
          },
        ],
      },
      {
        titleEn: "What to book, and what can wait",
        titleZh: "要訂甚麼，甚麼可以遲啲",
        titleHans: "要订什么，什么可以晚点",
        points: [
          {
            en: "Ask what the package includes: officiant time, ceremony location, photo hours, and whether a second shooter or video is extra.",
            zh: "問清楚套餐包括甚麼：證婚時間、儀式地點、攝影時數，以及第二攝影師或影片是否另計。",
            hans: "问清楚套餐包括什么：证婚时间、仪式地点、摄影时数，以及第二摄影师或摄像是否另计。",
          },
          {
            en: "A restaurant private room, a small chapel, or a pop-up ceremony space can replace a banquet hall when the guest list is short.",
            zh: "賓客不多時，餐廳私人房間、小型禮堂或臨時儀式空間，可以代替酒席場地。",
            hans: "宾客不多时，餐厅包厢、小型礼堂或临时仪式空间，可以代替酒席场地。",
          },
          {
            en: "If you still want a tea ceremony or a later banquet, book those as separate pieces. A light-wedding package does not automatically include Cantonese rituals.",
            zh: "如果仍然想要敬茶或稍後的酒席，請分開預訂。輕婚禮套餐不會自動包括廣東儀式。",
            hans: "如果仍然想要敬茶或稍后的酒席，请分开预订。轻婚礼套餐不会自动包括广东仪式。",
          },
        ],
      },
    ],
    points: [
      {
        en: "Start with the legal piece: an Ontario marriage licence and a registered officiant. A micro-wedding still needs the same registration steps as a banquet wedding.",
        zh: "先處理法律部分：安省婚姻註冊紙和註冊證婚人。輕婚禮仍然需要與酒席婚禮相同的註冊步驟。",
        hans: "先处理法律部分：安大略省结婚许可证和注册证婚人。轻婚礼仍然需要与酒席婚礼相同的注册步骤。",
      },
      {
        en: "Ask what the package includes: officiant time, ceremony location, photo hours, and whether a second shooter or video is extra.",
        zh: "問清楚套餐包括甚麼：證婚時間、儀式地點、攝影時數，以及第二攝影師或影片是否另計。",
        hans: "问清楚套餐包括什么：证婚时间、仪式地点、摄影时数，以及第二摄影师或摄录是否另计。",
      },
      {
        en: "A restaurant private room, a small chapel, or a pop-up ceremony space can replace a banquet hall when the guest list is short.",
        zh: "賓客不多時，餐廳私人房間、小型禮堂或臨時儀式空間，可以代替酒席場地。",
        hans: "宾客不多时，餐厅私人房间、小型礼堂或临时仪式空间，可以代替酒席场地。",
      },
      {
        en: "Keep the budget honest. Add 13% Ontario HST, travel fees, and any permit or room minimum before you compare a $2,000 package with a $5,000 package.",
        zh: "預算要計清楚。比較 $2,000 與 $5,000 套餐之前，先加上安省 13% 銷售稅、交通費，以及任何許可證或最低消費。",
        hans: "预算要计清楚。比较 $2,000 与 $5,000 套餐之前，先加上安大略省 13% 销售税、交通费，以及任何许可证或最低消费。",
      },
      {
        en: "If you still want tea ceremony or a later banquet, book those as separate pieces. A micro-wedding package does not automatically include Cantonese rituals.",
        zh: "如果仍然想要敬茶或稍後的酒席，請分開預訂。輕婚禮套餐不會自動包括廣東儀式。",
        hans: "如果仍然想要敬茶或稍后的酒席，请分开预订。轻婚礼套餐不会自动包括广东仪式。",
      },
    ],
  },
];

export function guideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}

GUIDES.push(
  {
    slug: "cantonese-wedding-traditions",
    stageId: "guo-da-li",
    en: "Cantonese and Chinese Wedding Traditions Cheatsheet",
    zh: "過大禮、敬茶、嫁喜餅及利是攻略",
    hans: "过大礼、敬茶与红包指南",
    summaryEn:
      "A practical GTA checklist for Guo Da Li two to four weeks before the wedding, tea-ceremony order and blessings, red-packet etiquette for friends, family, and helpers, and local wedding-pastry lead times.",
    summaryZh:
      "大多倫多實用清單：婚禮前兩至四星期過大禮、敬茶次序和吉祥話、親友與幫手的利是禮儀，以及本地嫁喜禮餅的訂購時間。",
    summaryHans:
      "大多伦多实用清单：婚礼前两至四周过大礼、敬茶次序和吉祥话、亲友与帮手的红包礼仪，以及本地喜饼的订购时间。",
    sections: [
      {
        titleEn: "Guo Da Li, two to four weeks prior",
        titleZh: "過大禮，婚禮前兩至四星期",
        titleHans: "过大礼，婚礼前两至四周",
        points: [
          {
            en: "Many GTA Cantonese families hold Guo Da Li two to four weeks before the wedding. Confirm the date with both sets of parents before you book cakes, dried seafood, or a photographer.",
            zh: "很多大多倫多廣東家庭會在婚禮前兩至四星期過大禮。訂禮餅、海味或攝影師之前，先與兩邊家長確認日子。",
            hans: "很多大多伦多广东家庭会在婚礼前两至四周过大礼。订喜饼、海味或摄影师之前，先与两边家长确认日子。",
          },
          {
            en: "Write one shared list: betrothal lai see, candles, wedding pastries, wine, fruit, dried seafood, and anything either family considers essential. Agree what the bride’s family returns.",
            zh: "寫一份兩邊共用的清單：聘金、龍鳳燭、嫁喜禮餅、酒、生果、海味，以及任何一方認為必須有的項目。講好女家回禮。",
            hans: "写一份两边共用的清单：聘金、龙凤烛、喜饼、酒、水果、海味，以及任何一方认为必须有的项目。说好女家回礼。",
          },
        ],
      },
      {
        titleEn: "Tea ceremony order and blessings",
        titleZh: "敬茶次序和吉祥話",
        titleHans: "敬茶次序和吉祥话",
        points: [
          {
            en: "A common order is grandparents, then parents, then uncles and aunts by seniority, then older married siblings. Confirm which family is served first.",
            zh: "常見次序是祖父母、父母，然後按長幼敬叔伯姑姨，再敬已婚兄姊。先確認哪一家先敬。",
            hans: "常见次序是祖父母、父母，然后按长幼敬叔伯姑姨，再敬已婚兄姐。先确认哪一家先敬。",
          },
          {
            en: "Short blessings often wish the couple a harmonious marriage, early children, and health for both families. A Dai Kam Jie or one calm relative can prompt each title.",
            zh: "吉祥話多數祝新人白頭到老、早生貴子，以及兩家身體健康。可由大妗姐或一位冷靜親友提點每個稱呼。",
            hans: "吉祥话多数祝新人白头到老、早生贵子，以及两家身体健康。可由大妗姐或一位冷静亲友提点每个称呼。",
          },
        ],
      },
      {
        titleEn: "Red packets and wedding pastries in the GTA",
        titleZh: "大多倫多利是和嫁喜禮餅",
        titleHans: "大多伦多红包和喜饼",
        points: [
          {
            en: "Friends often give a red packet sized to the banquet meal. Close family may give a larger packet or jewellery. Helpers such as the Dai Kam Jie, drivers, and door-game helpers are usually thanked with a separate packet.",
            zh: "朋友多數按酒席人情給利是。近親可能給較大利是或金器。大妗姐、司機和玩門幫手，通常另備一份利是致謝。",
            hans: "朋友多数按酒席人情给红包。近亲可能给较大红包或金器。大妗姐、司机和玩门帮手，通常另备一份红包致谢。",
          },
          {
            en: "Order GTA wedding pastries early. Markham and Scarborough bakeries often need two to four weeks, and autumn weekends fill faster. Confirm pickup, delivery, and how many boxes the family will send.",
            zh: "大多倫多嫁喜禮餅要早訂。萬錦和士嘉堡餅店多數需要兩至四星期，秋天週末更快滿。確認自取、送貨，以及家庭要派多少盒。",
            hans: "大多伦多喜饼要早订。万锦和士嘉堡饼店多数需要两至四周，秋天周末更快满。确认自取、送货，以及家庭要派多少盒。",
          },
        ],
      },
    ],
    points: [
      {
        en: "Keep one shared checklist for Guo Da Li, tea ceremony, red packets, and wedding pastries, and confirm every custom with both families.",
        zh: "過大禮、敬茶、利是和嫁喜禮餅用同一份清單，每項習俗都要與兩邊家庭確認。",
        hans: "过大礼、敬茶、红包和喜饼用同一份清单，每项习俗都要与两边家庭确认。",
      },
    ],
  },
  {
    slug: "twelve-month-timeline",
    stageId: "planners",
    en: "12-Month GTA Wedding Timeline and Checklist",
    zh: "12 個月籌備時間表",
    hans: "12个月备婚时间表",
    summaryEn:
      "A milestone checklist from venue and planner at 12 months, through photo, makeup, and officiant at 9 months, attire and cakes at 6 months, Guo Da Li and the rundown at 3 months, seating and final payments at 1 month, then the wedding day.",
    summaryZh:
      "由 12 個月訂場地和統籌，到 9 個月攝影、化妝和證婚人，6 個月禮服和禮餅，3 個月過大禮、司儀和流程，1 個月座位和尾數，以至婚禮當日。",
    summaryHans:
      "由 12 个月订场地和统筹，到 9 个月摄影、跟妆和证婚人，6 个月礼服和喜饼，3 个月过大礼、主持人和流程，1 个月座位和尾款，以至婚礼当日。",
    sections: [
      {
        titleEn: "12+ months: venue and planner",
        titleZh: "12 個月或以上：場地和統籌",
        titleHans: "12 个月或以上：场地和统筹",
        points: [
          {
            en: "Hold the banquet date or light-wedding venue first. Ask about minimum tables, deposits, and whether a tea ceremony can happen in the same room.",
            zh: "先留酒席日子或輕婚禮場地。問清楚最少席數、訂金，以及敬茶能否在同一廳舉行。",
            hans: "先留酒席日子或轻婚礼场地。问清楚最少桌数、订金，以及敬茶能否在同一厅举行。",
          },
        ],
      },
      {
        titleEn: "9 months: photo, makeup, and officiant",
        titleZh: "9 個月：攝影、化妝和證婚人",
        titleHans: "9 个月：摄影、跟妆和证婚人",
        points: [
          {
            en: "Book photography, bridal hair and makeup, and a registered officiant. Confirm Cantonese or bilingual coverage if both families need it.",
            zh: "預訂攝影、新娘化妝和註冊證婚人。如果兩邊家庭需要，確認廣東話或雙語服務。",
            hans: "预订摄影、新娘跟妆和注册证婚人。如果两边家庭需要，确认粤语或双语服务。",
          },
        ],
      },
      {
        titleEn: "6 months: attire, kwa, and cakes",
        titleZh: "6 個月：禮服、裙褂和蛋糕",
        titleHans: "6 个月：礼服、裙褂和蛋糕",
        points: [
          {
            en: "Start qipao or kwa fittings, and book the banquet cake plus wedding pastries. Custom pieces need more time than rentals.",
            zh: "開始旗袍或裙褂試身，並預訂酒席蛋糕和嫁喜禮餅。訂製款式比租借需要更多時間。",
            hans: "开始旗袍或裙褂试穿，并预订酒席蛋糕和喜饼。订制款式比租借需要更多时间。",
          },
        ],
      },
      {
        titleEn: "3 months: Guo Da Li, MC, and rundown",
        titleZh: "3 個月：過大禮、司儀和流程",
        titleHans: "3 个月：过大礼、主持人和流程",
        points: [
          {
            en: "Lock the Guo Da Li date, book the MC, and write the day rundown, including tea ceremony, speeches, and banquet courses.",
            zh: "落實過大禮日子，預訂司儀，並寫好當日流程，包括敬茶、致辭和酒席上菜。",
            hans: "落实过大礼日子，预订主持人，并写好当日流程，包括敬茶、致辞和酒席上菜。",
          },
        ],
      },
      {
        titleEn: "1 month: seating and final payments",
        titleZh: "1 個月：座位和尾數",
        titleHans: "1 个月：座位和尾款",
        points: [
          {
            en: "Finish the seating plan, confirm guest numbers with the hall, and pay remaining balances. Recheck vendor arrival times.",
            zh: "完成座位表，向酒樓確認人數，並繳付尾數。再核對商戶到達時間。",
            hans: "完成座位表，向酒楼确认人数，并支付尾款。再核对商家到达时间。",
          },
        ],
      },
      {
        titleEn: "Wedding day",
        titleZh: "婚禮當日",
        titleHans: "婚礼当日",
        points: [
          {
            en: "Keep the licence, rings, red packets, and elder list in one bag. Assign one person to watch the clock between tea ceremony and the banquet.",
            zh: "註冊紙、戒指、利是和長輩名單放在同一個袋。指定一人負責敬茶和酒席之間的時間。",
            hans: "结婚许可证、戒指、红包和长辈名单放在同一个袋。指定一人负责敬茶和酒席之间的时间。",
          },
        ],
      },
    ],
    points: [
      {
        en: "Use this timeline as a planning order, then confirm each booking date with the vendor and both families.",
        zh: "用這份時間表作為籌備次序，再向商戶和兩邊家庭確認每個預約日子。",
        hans: "用这份时间表作为筹备次序，再向商家和两边家庭确认每个预约日子。",
      },
    ],
  },
);
