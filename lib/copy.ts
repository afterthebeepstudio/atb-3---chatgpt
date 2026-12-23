import type { Lang } from "@/lib/language";
import type { EventType, PackageInterest } from "@/lib/quote";

export type PackageCopy = {
  name: string;
  price: string;
  range: string;
  blurb: string;
  detail: string;
  image: string;
  imageAlt: string;
};

export type FaqCopy = { q: string; a: string };

export type SiteCopy = {
  skip: string;
  menu: string;
  close: string;
  menuOpen: string;
  menuClose: string;
  packageTrack: string;
  navLabel: string;
  honeypot: string;
  logoAlt: string;
  metaTitle: string;
  metaDescription: string;
  nav: {
    phone: string;
    how: string;
    experiences: string;
    packages: string;
    brands: string;
    weddings: string;
    faq: string;
    houyat: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    titleLead: string;
    titleEm: string;
    kicker: string;
    body: string;
    exclusivity: string;
    primaryCta: string;
    secondaryCta: string;
    photoAlt: string;
    photoCaption: string;
  };
  meet: {
    eyebrow: string;
    titleLead: string;
    titleEm: string;
    body: string;
    photoAlt: string;
    stepsLine: string;
    steps: { n: string; title: string; body: string }[];
  };
  statement: {
    eyebrow: string;
    line1: string;
    line2: string;
    body: string;
  };
  marquee: string;
  how: {
    eyebrow: string;
    titleLead: string;
    titleEm: string;
    body: string;
    steps: { n: string; title: string; body: string }[];
  };
  experiences: {
    eyebrow: string;
    titleLead: string;
    titleEm: string;
    cards: { n: string; title: string; body: string; cta: string; href: string }[];
  };
  packages: {
    eyebrow: string;
    titleLead: string;
    titleEm: string;
    body: string;
    weddingTab: string;
    brandTab: string;
    experienceCol: string;
    priceCol: string;
    weddingCta: string;
    brandCta: string;
    wedding: PackageCopy[];
    brand: PackageCopy[];
  };
  brands: {
    eyebrow: string;
    titleLead: string;
    titleEm: string;
    bodyBefore: string;
    bodyEm: string;
    bodyAfter: string;
    points: { title: string; body: string }[];
    cta: string;
    cardEyebrow: string;
    cardTitle: string;
    cardBody: string;
  };
  weddings: {
    eyebrow: string;
    titleLead: string;
    titleEm: string;
    sub: string;
    body: string;
    perfect: string;
    places: string[];
    cta: string;
    cardEyebrow: string;
    cardTitle: string;
    cardBody: string;
  };
  houyatBanner: {
    eyebrow: string;
    titleLead: string;
    titleEm: string;
    body: string;
    directoryCta: string;
    datesCta: string;
  };
  inquire: {
    eyebrow: string;
    titleLead: string;
    titleEm: string;
    body: string;
    notes: string[];
    name: string;
    email: string;
    date: string;
    guests: string;
    guestsPlaceholder: string;
    eventType: string;
    packageInterest: string;
    venue: string;
    venuePlaceholder: string;
    bilingual: string;
    notesLabel: string;
    notesPlaceholder: string;
    submit: string;
    sending: string;
    missing: string;
    saveFailed: string;
    received: string;
    estimate: string;
    thanks: (name: string, date: string) => string;
  };
  faq: {
    eyebrow: string;
    titleLead: string;
    titleEm: string;
    items: FaqCopy[];
  };
  closing: {
    eyebrow: string;
    titleLead: string;
    titleEnd: string;
    cta: string;
  };
  footer: {
    line1: string;
    line2: string;
    place: string;
    phone: string;
    how: string;
    packages: string;
    brands: string;
    weddings: string;
    inquire: string;
    instagram: string;
    houyat: string;
    houyatDates: string;
  };
  events: { value: EventType; label: string }[];
  packageOptions: {
    wedding: { value: PackageInterest; label: string }[];
    brand: { value: PackageInterest; label: string }[];
  };
};

const en: SiteCopy = {
  skip: "Skip to content",
  menu: "Menu",
  close: "Close",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  packageTrack: "Package track",
  navLabel: "Primary",
  honeypot: "Company website",
  logoAlt: "After the Beep Studio",
  metaTitle: "After the Beep Studio | One White Retro Video Phone in Toronto & the GTA",
  metaDescription:
    "One bespoke white retro video phone for weddings, brand activations, and celebrations across Toronto and the GTA. Only one event booked per date. Starting from $280 CAD.",
  nav: {
    phone: "The phone",
    how: "How it works",
    experiences: "Experiences",
    packages: "Packages",
    brands: "Brands",
    weddings: "Weddings",
    faq: "FAQ",
    houyat: "GTA Wedding Guide",
    cta: "Check Date & Pricing",
  },
  hero: {
    eyebrow: "TORONTO / GTA · ONE WHITE RETRO VIDEO PHONE",
    titleLead: "The words parents and elders",
    titleEm: "might never say to your face.",
    kicker: "Some calls are worth keeping.",
    body: "One bespoke white retro video phone turns a room full of people into a collection of voices, stories, laughs, and little things you’ll want to hear again.",
    exclusivity:
      "One bespoke white retro video phone · Only one event booked per date across Toronto & the GTA.",
    primaryCta: "Check Date & Pricing",
    secondaryCta: "Book a Call",
    photoAlt:
      "Two guests laughing at a banquet table as one leaves a message on After the Beep Studio’s white retro video phone.",
    photoCaption: "Guests pick up the white retro video phone, wait for the beep, and leave the words they might never say out loud.",
  },
  meet: {
    eyebrow: "THE PHONE",
    titleLead: "Meet our",
    titleEm: "one-of-a-kind video phone.",
    body: "This is the only phone After the Beep Studio brings to an event: a bespoke white retro video phone with a built-in screen, a small camera, and a coiled handset. Guests pick it up, speak after the beep, and leave a message you can keep.",
    photoAlt:
      "A guest holding the white retro video phone handset beside a brick wall, leaving a message after the beep.",
    stepsLine: "Pick up · Speak · Hang up · Keep forever",
    steps: [
      { n: "01", title: "Pick up", body: "Lift the coiled handset. Guests hear your voice, not a camera cue." },
      { n: "02", title: "Speak", body: "Your greeting plays, the familiar beep sounds, and they leave the message." },
      { n: "03", title: "Hang up", body: "The handset goes back on the cradle. The clip is already saved." },
      { n: "04", title: "Keep forever", body: "You receive the voices, faces, and laughs from that one phone." },
    ],
  },
  statement: {
    eyebrow: "NOT JUST A GUESTBOOK",
    line1: "Less “look at the camera.”",
    line2: "More “tell me what you really think.”",
    body: "There’s something about talking into this white retro handset that makes people relax. The screen and camera stay on the phone. Guests have a conversation.",
  },
  marquee:
    "WEDDINGS · BRAND ACTIVATIONS · CORPORATE · BIRTHDAYS · BABY SHOWERS · PARTIES · WEDDINGS · BRAND ACTIVATIONS · CORPORATE · BIRTHDAYS · BABY SHOWERS · PARTIES ·",
  how: {
    eyebrow: "HOW IT WORKS",
    titleLead: "Pick up. Speak. Hang up.",
    titleEm: "Keep it forever.",
    body: "We set up our one white retro video phone, personalize the greeting, and let your guests do the rest. Depending on your package, we can handle setup, on-site assistance, editing, and delivery.",
    steps: [
      { n: "01", title: "Pick up", body: "Lift the handset. Guests hear your voice, not a camera cue." },
      { n: "02", title: "Speak", body: "Your 10–15 second greeting plays, then the familiar beep. They leave the message." },
      { n: "03", title: "Hang up", body: "The message is saved — voice, face, laugh, and all." },
      { n: "04", title: "Keep forever", body: "Every clip from this one phone comes back to you as a keepsake." },
    ],
  },
  experiences: {
    eyebrow: "THREE WAYS IN",
    titleLead: "One phone.",
    titleEm: "Three kinds of rooms.",
    cards: [
      {
        n: "01",
        title: "Brand Activations",
        body: "Create a low-pressure, highly shareable way for people to talk about your brand.",
        cta: "Explore activations →",
        href: "#brands",
      },
      {
        n: "02",
        title: "Weddings",
        body: "Collect the things your guests would say when the couple isn’t standing right in front of them.",
        cta: "Explore weddings →",
        href: "#weddings",
      },
      {
        n: "03",
        title: "Celebrations",
        body: "Birthdays, baby showers, anniversaries, parties and everything worth gathering for.",
        cta: "Plan a celebration →",
        href: "#inquire",
      },
    ],
  },
  packages: {
    eyebrow: "PACKAGES & EXPERIENCES",
    titleLead: "Built for the room",
    titleEm: "you’re hosting.",
    body: "Every package is built around the same one bespoke white retro video phone. Whether you want it on a welcome table or inside a staffed phone booth for a brand launch, each experience includes your custom greeting, high-definition video keepsakes, and digital delivery. Only one event is booked per date.",
    weddingTab: "Weddings & Celebrations",
    brandTab: "Brand Activations & Corporate",
    experienceCol: "Experience",
    priceCol: "Starting from",
    weddingCta: "Check Date & Pricing →",
    brandCta: "Check Your Date & Request a Custom Quote →",
    wedding: [
      {
        name: "Self-Service Drop-Off",
        price: "Starting from $280 CAD",
        range: "Ranges $280–$380 CAD depending on rental window",
        blurb: "For intimate dinners, bridal showers, birthdays & DIY hosts.",
        detail:
          "Includes our one white retro video phone, custom recorded greeting, setup instructions, and digital delivery of all raw guest video messages. Add Setup & On-Site Assist for $120–$150 CAD.",
        image: "/images/packages/self-service.jpg",
        imageAlt: "White retro video phone on a banquet welcome table with florals, candles, and a blank sign for Self-Service Drop-Off.",
      },
      {
        name: "Tabletop Experience",
        price: "Starting from $550 CAD",
        range: "Ranges $550–$650 CAD",
        blurb: "Clean, editorial, and effortless for cocktail hours and receptions.",
        detail:
          "Includes tabletop styling for our one white retro video phone, custom greeting and signage, delivery, setup, and pickup across the GTA, and edited highlight delivery.",
        image: "/images/packages/tabletop.jpg",
        imageAlt: "A guest leaving a message on the white retro video phone at a rustic table for the Tabletop Experience.",
      },
      {
        name: "Backdrop Experience",
        price: "Starting from $800 CAD",
        range: "Ranges $800–$950 CAD",
        blurb: "A dedicated corner guests naturally gravitate toward all night.",
        detail:
          "Includes our one white retro video phone with a curated editorial backdrop and lighting, custom welcome signage, GTA delivery and teardown, and both full individual clips and an edited highlight reel.",
        image: "/images/packages/backdrop.jpg",
        imageAlt: "Guests laughing as one records a message on the white retro video phone in front of a cream backdrop.",
      },
      {
        name: "Immersive Phone Booth",
        price: "Starting from $1,200 CAD",
        range: "Staffed, 4–6 hours · Ranges $1,200–$1,600 CAD",
        blurb: "Our signature showstopper for full-scale weddings and milestone galas.",
        detail:
          "Includes a phone-booth installation built around our one white retro video phone, a dedicated on-site attendant to guide guests and keep the queue moving, custom lighting and audio capture, a full clip gallery, and a social-ready highlight edit.",
        image: "/images/packages/phone-booth.jpg",
        imageAlt: "A guest laughing inside a white phone booth while using the white retro video phone.",
      },
      {
        name: "Flexible Hourly Rental",
        price: "Starting from $390 CAD",
        range: "2 hours · 3 hours $400+ · 4 hours $500+",
        blurb: "Short and sweet for showers, cocktail receptions, and intimate parties.",
        detail:
          "Our one white retro video phone for 2 hours: $390 CAD · 3 hours: $400+ CAD · 4 hours: $500+ CAD. Optional Setup & On-Site Assist add-on: $120–$150 CAD.",
        image: "/images/packages/self-service.jpg",
        imageAlt: "White retro video phone set on a welcome table, ready for a short hourly rental.",
      },
    ],
    brand: [
      {
        name: "Half-Day Brand Activation",
        price: "Starting from $800 CAD",
        range: "Half-day capture for pop-ups, previews, and launches",
        blurb: "Turn foot traffic into unscripted, high-trust video messages.",
        detail:
          "Includes our one white retro video phone with custom-branded booth or backdrop signage, a tailored brand prompt, live-event capture, and 48-hour turnaround on vertical social edits.",
        image: "/images/packages/brand-activation.jpg",
        imageAlt: "Guests using the white retro video phone at a brand-event counter during a launch.",
      },
      {
        name: "Full Staffed Booth",
        price: "Starting from $1,200+ CAD",
        range: "Dedicated attendant for a full activation window",
        blurb: "A staffed phone-booth moment built for agencies and consumer brands.",
        detail:
          "Includes our one white retro video phone inside a custom-branded booth, a tailored prompt, a dedicated on-site attendant, live-event capture, and 48-hour social cutdowns.",
        image: "/images/packages/phone-booth.jpg",
        imageAlt: "A guest using the white retro video phone inside a staffed phone booth for a brand activation.",
      },
    ],
  },
  brands: {
    eyebrow: "01 · BRAND ACTIVATIONS & POP-UPS",
    titleLead: "Unscripted guest video your audience",
    titleEm: "actually wants to watch.",
    bodyBefore:
      "Pop-up fatigue is real. People walk past step-and-repeats—but they ",
    bodyEm: "stop",
    bodyAfter:
      " for one white retro video phone ringing in the middle of the room. After the Beep Studio gives PR agencies, experiential teams, and consumer brands in Toronto a tactile capture station built around that single phone, turning curious visitors into candid video testimonials, hot takes, and shareable social clips.",
    points: [
      {
        title: "Built for thumb-stopping content:",
        body: "Captures vertical, authentic reactions—not stiff scripted interviews.",
      },
      {
        title: "Turnkey for busy agencies:",
        body: "We handle delivery, custom signage integration, on-site guest prompting, and 48-hour rush cutdowns.",
      },
      {
        title: "Fits any footprint:",
        body: "From an intimate Liberty Village press preview to a weekend Queen West pop-up or corporate gala. One phone, one booking that day.",
      },
    ],
    cta: "Request Our Agency Rate Card & Availability →",
    cardEyebrow: "48-HOUR CUTDOWNS",
    cardTitle:
      "Custom branding, a prompt worth answering, and vertical edits ready for social.",
    cardBody: "Half-day activations from $800 CAD. A full staffed booth from $1,200 CAD.",
  },
  weddings: {
    eyebrow: "BILINGUAL & MULTICULTURAL WEDDINGS",
    titleLead: "The messages your parents and relatives",
    titleEm: "would never say on a stage mic.",
    sub: "No awkward camera stare. Just pick up the white retro video phone and leave the blessing you really mean.",
    body: "At Hong Kong and Chinese-Canadian weddings in the GTA, the most touching moments often come from parents, grandparents, and childhood friends who are shy in front of a videographer’s spotlight. Picking up this one white retro video phone feels natural. Our bilingual English and Cantonese team serving Markham, Richmond Hill and the GTA guides older guests warmly, provides bilingual table signage, and helps you preserve voices and stories your family will treasure for decades.",
    perfect:
      "Perfect for tea ceremony mornings, cocktail hours at Markham and Richmond Hill banquet halls, and modern downtown Toronto receptions.",
    places: ["Markham", "Richmond Hill", "Toronto", "GTA-wide"],
    cta: "Check Your Wedding Date →",
    cardEyebrow: "ENGLISH & CANTONESE SUPPORT",
    cardTitle: "Pick up the phone. Wait for the beep. Leave your blessing.",
    cardBody:
      "Bilingual table signs, Cantonese greeting prompts, and a warm welcome for parents and grandparents.",
  },
  houyatBanner: {
    eyebrow: "STILL PLANNING YOUR GTA WEDDING?",
    titleLead: "Browse 108 checked vendors,",
    titleEm: "free, on our wedding guide.",
    body: "If you are still choosing a hall, photographer, or tea-ceremony team, Hou Yat lists 108 checked Greater Toronto Area wedding vendors at no cost. You can also look up auspicious wedding dates before you lock the day.",
    directoryCta: "Browse the GTA Wedding Guide →",
    datesCta: "Check auspicious wedding dates →",
  },
  inquire: {
    eyebrow: "INSTANT QUOTE",
    titleLead: "Check your date.",
    titleEm: "See a starting range.",
    body: "Tell us the day, the room, and the feeling you want. You’ll see an estimated CAD range right away. This is an inquiry, not a confirmed booking — we’ll follow up to confirm that our one white retro video phone is free that day.",
    notes: [
      "One bespoke white retro video phone. Only one event booked per date across Toronto and the GTA.",
      "30% retainer locks the date after we confirm.",
      "Balance due 14 days before the event.",
      "Interac e-Transfer or card.",
    ],
    name: "Name",
    email: "Email",
    date: "Event date",
    guests: "Guest count",
    guestsPlaceholder: "e.g. 120",
    eventType: "Event type",
    packageInterest: "Package interest",
    venue: "Venue or city",
    venuePlaceholder: "Liberty Grand, Markham banquet hall, Queen West pop-up…",
    bilingual: "Bilingual English / Cantonese support",
    notesLabel: "Anything else we should know?",
    notesPlaceholder: "Timing, indoor/outdoor, brand prompt ideas, tea ceremony morning…",
    submit: "Get my estimated range →",
    sending: "Checking your range…",
    missing: "Please add your name, email, event date, and guest count.",
    saveFailed: "We could not save the inquiry just now. Your estimated range is still below.",
    received: "INQUIRY RECEIVED",
    estimate: "ESTIMATED RANGE",
    thanks: (name, date) =>
      `Thank you, ${name}. We’ll check ${date} and follow up personally. Some calls are worth keeping.`,
  },
  faq: {
    eyebrow: "QUESTIONS, ANSWERED",
    titleLead: "Before you",
    titleEm: "pick up.",
    items: [
      {
        q: "Do you bring more than one phone, or book two events on the same day?",
        a: "After the Beep Studio has one bespoke white retro video phone. We book only one event per date across Toronto and the GTA, so that phone is reserved for your gathering.",
      },
      {
        q: "How is After the Beep Studio different from an audio guestbook or a standard photo booth?",
        a: "Most retro-phone guestbooks in Toronto only record audio. Our one white retro video phone captures video and voice together—so you get the relaxed intimacy of a phone call plus the facial expressions, tears, and laughter that make it unforgettable.",
      },
      {
        q: "Do guests feel awkward on camera?",
        a: "Not at all—that’s the whole point. Guests hold a familiar handset and respond to your personal voice greeting, so they drop the stiff photo-booth pose within seconds. The small screen and camera stay on the phone itself.",
      },
      {
        q: "What areas do you serve?",
        a: "We’re based in Toronto and serve the entire Greater Toronto Area—including Downtown Toronto, North York, Markham, Richmond Hill, Vaughan, Scarborough, Mississauga, Oakville, Brampton, and Pickering. Events outside the GTA are welcome with a simple travel quote.",
      },
      {
        q: "How does the custom greeting work?",
        a: "Before your event, you record a quick 10–15 second voice message. We’ll send easy prompts in English, Cantonese, Mandarin, or bilingual. When guests pick up the handset, they hear your voice, hear the beep, and leave their message.",
      },
      {
        q: "Can you accommodate Cantonese, Mandarin, or bilingual weddings?",
        a: "Yes. Our founder and team are bilingual in English and Cantonese, with Mandarin support. We can prepare bilingual table signage, help parents and older relatives feel comfortable using the phone, and subtitle your highlight reel if requested.",
      },
      {
        q: "How much space and power do you need at the venue?",
        a: "Our Tabletop setup fits on a standard 3–4 ft cocktail or accent table. Our Backdrop and Phone Booth installations need roughly a 6×6 ft to 8×8 ft footprint near a standard 110V wall outlet. Each setup uses the same one white retro video phone. We coordinate directly with your venue or planner.",
      },
      {
        q: "When do we receive our video messages?",
        a: "You’ll receive a private online gallery of every individual guest message—plus your edited highlight reel for eligible packages—within 5 to 7 business days after your event. Need 24–48 hour rush delivery for a brand activation or press launch? Just let us know.",
      },
      {
        q: "How do we reserve our date?",
        a: "Check availability via our quick inquiry form. Once we confirm your date and package, a 30% retainer by Interac e-Transfer or card, plus a simple e-signed agreement, locks in your booking. The remaining balance is due 14 days before your event. Because there is only one phone, a confirmed date is held for you alone.",
      },
      {
        q: "Can brands customize the phone booth, prompt, and video output?",
        a: "Yes. For brand activations, pop-ups, and press previews, we dress the same one white retro video phone with custom booth branding or signage, tailored guest prompts, on-site staffing, and vertical social cutdowns.",
      },
      {
        q: "What if our venue is loud?",
        a: "The handset microphone is tuned for close-range voice capture, so your guests’ voices stay crisp even during a lively cocktail hour or busy pop-up. Our Phone Booth package adds natural acoustic enclosure around that same phone for even cleaner sound.",
      },
    ],
  },
  closing: {
    eyebrow: "PLANNING SOMETHING?",
    titleLead: "Let’s make your event",
    titleEnd: "sound like you.",
    cta: "Check Date & Pricing →",
  },
  footer: {
    line1: "Some calls are worth keeping.",
    line2: "One white retro video phone. One date at a time.",
    place: "Toronto · GTA",
    phone: "The phone",
    how: "How it works",
    packages: "Packages",
    brands: "Brand activations",
    weddings: "Weddings",
    inquire: "Check your date",
    instagram: "Instagram",
    houyat: "GTA Wedding Guide",
    houyatDates: "Auspicious wedding dates",
  },
  events: [
    { value: "wedding", label: "Wedding" },
    { value: "celebration", label: "Celebration / party" },
    { value: "brand", label: "Brand activation" },
    { value: "corporate", label: "Corporate event" },
    { value: "other", label: "Other gathering" },
  ],
  packageOptions: {
    wedding: [
      { value: "unsure", label: "Not sure yet" },
      { value: "self-service", label: "Self-Service · from $280" },
      { value: "tabletop", label: "Tabletop · from $550" },
      { value: "backdrop", label: "Backdrop · from $800" },
      { value: "booth", label: "Phone Booth · from $1,200" },
      { value: "hourly", label: "Hourly rental · from $390" },
    ],
    brand: [
      { value: "unsure", label: "Not sure yet" },
      { value: "brand-half", label: "Half-day activation · from $800" },
      { value: "brand-full", label: "Full staffed booth · from $1,200" },
      { value: "backdrop", label: "Branded backdrop · from $800" },
    ],
  },
};

const zh: SiteCopy = {
  skip: "跳至內容",
  menu: "選單",
  close: "關閉",
  menuOpen: "打開選單",
  menuClose: "關閉選單",
  packageTrack: "收費方案類別",
  navLabel: "主要導覽",
  honeypot: "公司網站",
  logoAlt: "After the Beep Studio",
  metaTitle: "After the Beep Studio｜多倫多及大多倫多一部白色復古錄影電話",
  metaDescription:
    "多倫多及大多倫多全場唯一一部白色復古錄影電話，適合婚禮、品牌快閃同慶祝聚會。每日只接一場。由 $280 加元起。",
  nav: {
    phone: "部電話",
    how: "點樣進行",
    experiences: "體驗",
    packages: "收費方案",
    brands: "品牌活動",
    weddings: "婚禮",
    faq: "常見問題",
    houyat: "好日婚禮目錄",
    cta: "查詢檔期",
  },
  hero: {
    eyebrow: "多倫多 · 大多倫多 · 一部白色復古錄影電話",
    titleLead: "「父母同長輩未必會對住你",
    titleEm: "講出口嘅說話。」",
    kicker: "有啲來電，值得留低。",
    body: "一部專屬白色復古錄影電話，將成場賓客嘅聲音、故事同笑聲，變成你之後會想再睇一次嘅片段。",
    exclusivity: "全場唯一專屬白色復古錄影電話 · 每日只接一場，檔期先訂先得。",
    primaryCta: "查詢檔期",
    secondaryCta: "預約傾偈",
    photoAlt:
      "兩位賓客喺婚宴枱邊笑住，其中一位用白色復古錄影電話留低說話。",
    photoCaption: "賓客拎起白色復古錄影電話，等「嗶」一聲，留低平時未必講出口嘅說話。",
  },
  meet: {
    eyebrow: "我哋部電話",
    titleLead: "認識我哋",
    titleEm: "獨一無二嘅白色復古錄影電話",
    body: "呢部係 After the Beep Studio 唯一一部白色復古錄影電話：內置屏幕、鏡頭，同捲線聽筒。賓客拎起聽筒，喺「嗶」一聲之後留低祝福。成個大多倫多，每日只接一場。",
    photoAlt: "一位賓客喺磚牆旁邊，拎住白色復古錄影電話聽筒留低說話。",
    stepsLine: "拎起聽筒 · 留低說話 · 收線 · 永遠留低",
    steps: [
      { n: "01", title: "拎起聽筒", body: "拎起捲線聽筒。賓客聽到嘅係你把聲，唔使對住鏡頭。" },
      { n: "02", title: "留低說話", body: "先播你嘅招呼語，聽到「嗶」一聲，然後留低想講嘅說話。" },
      { n: "03", title: "收線", body: "聽筒放返上座，片段已經收好。" },
      { n: "04", title: "永遠留低", body: "呢一部電話收到嘅聲音、表情同笑聲，之後都可以再睇。" },
    ],
  },
  statement: {
    eyebrow: "唔止係簽名冊",
    line1: "唔使對住鏡頭。",
    line2: "講返你真心想講嘅說話。",
    body: "對住呢部白色復古電話嘅聽筒講嘢，人會自然放鬆。屏幕同鏡頭都喺電話上面，賓客淨係傾一場對話。",
  },
  marquee:
    "婚禮 · 品牌快閃 · 企業活動 · 生日派對 · 迎嬰派對 · 聚會 · 婚禮 · 品牌快閃 · 企業活動 · 生日派對 · 迎嬰派對 · 聚會 ·",
  how: {
    eyebrow: "點樣進行",
    titleLead: "拎起聽筒，留低說話，",
    titleEm: "收線，永遠留低。",
    body: "我哋負責擺好呢一部白色復古錄影電話、錄好專屬招呼語，賓客自己發揮就得。視乎方案，我哋可以包埋佈置、現場協助、剪接同交片。",
    steps: [
      { n: "01", title: "拎起聽筒", body: "拎起聽筒。賓客聽到嘅係你把聲，唔使對住鏡頭。" },
      { n: "02", title: "留低說話", body: "先播你預錄嘅十至十五秒招呼語，聽到熟悉嘅「嗶」聲，然後留低說話。" },
      { n: "03", title: "收線", body: "留言已經收好：聲音、表情、笑聲，全部留低。" },
      { n: "04", title: "永遠留低", body: "呢一部電話收到嘅每一段片段，都會交返俾你珍藏。" },
    ],
  },
  experiences: {
    eyebrow: "三種場合",
    titleLead: "一部電話，",
    titleEm: "三種場合。",
    cards: [
      {
        n: "01",
        title: "品牌活動",
        body: "用輕鬆、易分享嘅方式，等大家講出對品牌嘅真實感受。",
        cta: "睇品牌活動 →",
        href: "#brands",
      },
      {
        n: "02",
        title: "婚禮",
        body: "收集賓客喺新人唔喺面前時，先會講出口嘅說話。",
        cta: "睇婚禮服務 →",
        href: "#weddings",
      },
      {
        n: "03",
        title: "慶祝聚會",
        body: "生日、迎嬰派對、週年紀念，同所有值得聚埋一齊嘅日子。",
        cta: "查詢檔期 →",
        href: "#inquire",
      },
    ],
  },
  packages: {
    eyebrow: "收費方案",
    titleLead: "跟住你嘅場合，",
    titleEm: "揀啱方案。",
    body: "每個方案都係圍繞同一部專屬白色復古錄影電話。無論你想喺婚禮簽到枱／迎賓區放呢一部電話，定係為品牌發佈準備有專人駐場嘅電話亭，都會包括專屬招呼語、高清影片，同網上交片。每日只接一場。",
    weddingTab: "婚禮及慶祝聚會",
    brandTab: "品牌活動及企業活動",
    experienceCol: "方案",
    priceCol: "起步價",
    weddingCta: "查詢檔期 →",
    brandCta: "查詢檔期，拎度身報價 →",
    wedding: [
      {
        name: "自助送到",
        price: "由 $280 加元起",
        range: "視乎租用時段，約 $280–$380 加元",
        blurb: "適合小型晚宴、新娘派對、生日，同想自己安排嘅主人家。",
        detail:
          "包括呢一部白色復古錄影電話、預錄招呼語、擺設說明，同所有賓客原始影片嘅網上交片。可另加現場協助，費用 $120–$150 加元。",
        image: "/images/packages/self-service.jpg",
        imageAlt: "白色復古錄影電話放喺婚宴迎賓枱上，旁邊有鮮花、蠟燭同空白指示牌，屬自助送到方案。",
      },
      {
        name: "枱面體驗",
        price: "由 $550 加元起",
        range: "約 $550–$650 加元",
        blurb: "簡潔、有質感，適合酒會同婚宴。",
        detail:
          "包括呢一部白色復古錄影電話嘅枱面佈置、專屬招呼語同枱卡、大多倫多運送、擺設同收回，以及精華剪接。",
        image: "/images/packages/tabletop.jpg",
        imageAlt: "一位賓客喺磚牆旁邊嘅木枱，用白色復古錄影電話留低說話，屬枱面體驗。",
      },
      {
        name: "背景板體驗",
        price: "由 $800 加元起",
        range: "約 $800–$950 加元",
        blurb: "賓客成晚都會自然行過去嘅角落。",
        detail:
          "包括呢一部白色復古錄影電話、背景板同燈光、迎賓指示牌、大多倫多運送同拆卸，以及每段完整影片同精華短片。",
        image: "/images/packages/backdrop.jpg",
        imageAlt: "賓客喺米白色背景板前笑住，其中一位用白色復古錄影電話留低說話，屬背景板體驗。",
      },
      {
        name: "電話亭體驗",
        price: "由 $1,200 加元起",
        range: "專人駐場四至六小時 · 約 $1,200–$1,600 加元",
        blurb: "大型婚禮同重要晚宴嘅招牌體驗。",
        detail:
          "包括圍繞呢一部白色復古錄影電話嘅電話亭佈置、專人駐場引導賓客同維持隊伍、燈光同收音、完整影片，以及適合社交平台嘅精華剪接。",
        image: "/images/packages/phone-booth.jpg",
        imageAlt: "一位賓客喺白色電話亭入面，笑住用白色復古錄影電話留低說話，屬電話亭體驗。",
      },
      {
        name: "鐘點租用",
        price: "由 $390 加元起",
        range: "兩小時 · 三小時 $400+ · 四小時 $500+",
        blurb: "適合迎嬰派對、酒會同小型聚會，短而完整。",
        detail:
          "呢一部白色復古錄影電話：兩小時 $390 加元 · 三小時 $400+ 加元 · 四小時 $500+ 加元。可另加現場協助：$120–$150 加元。",
        image: "/images/packages/self-service.jpg",
        imageAlt: "白色復古錄影電話放喺迎賓枱上，準備好作短時間鐘點租用。",
      },
    ],
    brand: [
      {
        name: "半日品牌快閃",
        price: "由 $800 加元起",
        range: "適合品牌快閃、預覽會同發佈",
        blurb: "將路過人流，變成未經排練、值得信任嘅影片。",
        detail:
          "包括呢一部白色復古錄影電話、品牌電話亭或背景板、度身訂造提示語、現場錄影，以及四十八小時內交直式短片。",
        image: "/images/packages/brand-activation.jpg",
        imageAlt: "賓客喺品牌活動櫃枱，用白色復古錄影電話留低說話。",
      },
      {
        name: "全日專人電話亭",
        price: "由 $1,200+ 加元起",
        range: "整個活動時段都有專人駐場",
        blurb: "為代理公司同消費品牌而設，成個活動都有人睇住。",
        detail:
          "包括呢一部白色復古錄影電話、品牌設計、度身訂造提示語、專人駐場、現場錄影，以及四十八小時社交平台剪接。",
        image: "/images/packages/phone-booth.jpg",
        imageAlt: "一位賓客喺專人電話亭入面，用白色復古錄影電話留低說話，屬品牌活動。",
      },
    ],
  },
  brands: {
    eyebrow: "01 · 品牌活動及品牌快閃",
    titleLead: "大家真正想睇嘅，",
    titleEm: "係未經排練嘅片段。",
    bodyBefore: "品牌快閃已經令人有啲攰。大家會行過背景板，但一部喺場中央響起嘅白色復古錄影電話，會令人",
    bodyEm: "停低",
    bodyAfter:
      "。After the Beep Studio 為多倫多嘅公關公司、體驗團隊同消費品牌，用呢一部電話整一個自然、唔尷尬嘅錄影角落，將好奇嘅訪客變成真實感想、即時反應，同可以分享嘅短片。",
    points: [
      {
        title: "令人停低嚟睇：",
        body: "收到嘅係直式、真實反應，唔係僵硬訪問。",
      },
      {
        title: "代理公司可以放心交低：",
        body: "我哋負責運送、品牌指示牌、現場引導，同四十八小時內交片。",
      },
      {
        title: "場地大細都得：",
        body: "由小型傳媒預覽，到週末品牌快閃或企業晚宴都得。一部電話，當日只接一場。",
      },
    ],
    cta: "查詢代理價目及檔期 →",
    cardEyebrow: "四十八小時交片",
    cardTitle: "品牌設計、值得回答嘅提示語，同準備好上社交平台嘅直式短片。",
    cardBody: "半日品牌快閃由 $800 加元起。全日專人電話亭由 $1,200 加元起。",
  },
  weddings: {
    eyebrow: "雙語婚禮",
    titleLead: "父母同長輩唔會",
    titleEm: "對住咪高峰講出口嘅說話。",
    sub: "唔使對住鏡頭尷尬。拎起聽筒，喺「嗶」一聲之後留低祝福。",
    body: "喺大多倫多嘅香港同華人婚禮，最打動人嘅時刻，往往來自怕鏡頭嘅父母、祖父母同童年好友。拎起呢一部白色復古錄影電話會自然好多。我哋團隊講英文同廣東話，服務萬錦、列治文山同大多倫多，會溫柔引導長輩、準備雙語枱卡，幫你留低家人會珍藏好多年嘅聲音同故事。",
    perfect: "適合上頭當日早上、萬錦同列治文山酒樓嘅酒會，同埋多倫多市中心嘅現代婚宴。",
    places: ["萬錦", "列治文山", "多倫多", "大多倫多"],
    cta: "查詢婚禮檔期 →",
    cardEyebrow: "英文同廣東話服務",
    cardTitle: "拎起聽筒・等「嗶」一聲・留低祝福",
    cardBody: "雙語枱卡、廣東話招呼提示，長輩同好友都會覺得自在。",
  },
  houyatBanner: {
    eyebrow: "仲籌緊大多倫多婚禮？",
    titleLead: "免費睇一百零八間",
    titleEm: "已查核嘅婚禮商戶。",
    body: "如果仲未揀好酒樓、攝影師或者上頭團隊，可以去好日婚禮目錄，免費睇一百零八間已查核嘅大多倫多婚禮商戶，再揀個好日子。",
    directoryCta: "睇好日婚禮目錄 →",
    datesCta: "擇婚禮好日子 →",
  },
  inquire: {
    eyebrow: "查詢檔期",
    titleLead: "查詢檔期，",
    titleEm: "即時睇收費。",
    body: "話我哋知日子、地點同你想要嘅感覺。你會即時見到加元估算範圍。呢個係查詢，唔係確認預約，我哋會再跟進呢一部白色復古錄影電話嗰日有冇檔。",
    notes: [
      "全場唯一專屬白色復古錄影電話 · 每日只接一場，檔期先訂先得。",
      "確認之後，三成訂金就可以留起檔期。",
      "尾數要喺活動前十四日俾。",
      "可以用電子轉賬或信用卡。",
    ],
    name: "你嘅稱呼",
    email: "聯絡電郵",
    date: "活動日期",
    guests: "大概賓客人數",
    guestsPlaceholder: "例如 120",
    eventType: "活動類型",
    packageInterest: "心儀方案",
    venue: "活動地點（大多倫多）",
    venuePlaceholder: "宴會場地、萬錦酒樓、市中心品牌快閃…",
    bilingual: "需要英文同廣東話支援",
    notesLabel: "講多啲你嘅活動構思",
    notesPlaceholder: "時間、室內定戶外、品牌提示語、上頭當日早上…",
    submit: "睇收費估算 →",
    sending: "計緊收費…",
    missing: "請填寫稱呼、聯絡電郵、活動日期同大概賓客人數。",
    saveFailed: "暫時未能儲存查詢。收費估算仍然顯示喺下面。",
    received: "已收到查詢",
    estimate: "收費估算",
    thanks: (name, date) =>
      `多謝你，${name}。我哋會睇 ${date} 嘅檔期，再親自跟進。有啲來電，值得留低。`,
  },
  faq: {
    eyebrow: "常見問題",
    titleLead: "拎起聽筒之前，",
    titleEm: "可以先睇呢度。",
    items: [
      {
        q: "你哋有冇多過一部電話？同一日可唔可以接兩場？",
        a: "冇。After the Beep Studio 得一部專屬白色復古錄影電話。多倫多同大多倫多，每日只接一場，檔期先訂先得。",
      },
      {
        q: "After the Beep Studio 同一般錄音留言電話，或者傳統影相亭，有咩分別？",
        a: "大多倫多大部分復古電話留言只錄聲。我哋呢一部白色復古錄影電話，同時收錄影片同聲音。你會得到講電話時嘅輕鬆同真實，亦留低表情、眼淚同笑聲，之後想再睇、想分享都得。",
      },
      {
        q: "賓客會唔會怕鏡頭？",
        a: "通常唔會，呢個正正係重點。唔使對住鏡頭，講返你真心想講嘅說話。賓客拎住熟悉嘅聽筒，聽住你嘅招呼語，好快就唔再擺影相亭嗰種姿勢。屏幕同鏡頭都喺電話上面。",
      },
      {
        q: "服務範圍包括邊度？",
        a: "我哋以多倫多為基地，服務整個大多倫多，包括多倫多市中心、北約克、萬錦、列治文山、旺市、士嘉堡、密西沙加、奧克維爾、賓頓同皮克靈。大多倫多以外嘅活動，可以另外報交通安排。",
      },
      {
        q: "專屬招呼語點樣準備？",
        a: "活動前，你錄一段十至十五秒嘅說話。我哋會俾簡單提示，可用英文、廣東話、普通話或雙語。賓客拎起聽筒，會先聽到你把聲，再聽到「嗶」聲，然後留低說話。",
      },
      {
        q: "可唔可以配合廣東話、普通話或雙語婚禮？",
        a: "可以。創辦人同團隊講英文同廣東話，亦支援普通話。我哋可以準備雙語枱卡，陪父母同長輩安心用電話；如有需要，亦可以為精華短片加字幕。",
      },
      {
        q: "場地需要幾多空間同電力？",
        a: "枱面方案只需一張標準三至四呎雞尾酒枱或邊几。背景板同電話亭大約需要六乘六呎至八乘八呎，並靠近標準插座。每個佈置都係用同一部白色復古錄影電話。我哋會直接同場地或婚禮統籌溝通。",
      },
      {
        q: "幾時會收到錄影留言？",
        a: "活動後五至七個工作天內，你會收到每位賓客嘅私人網上影片；合資格方案亦包括精華短片。品牌活動或公關發佈如需二十四至四十八小時內交片，話我哋知就得。",
      },
      {
        q: "點樣留起檔期？",
        a: "先用查詢表格問檔期。我哋確認日子同方案後，用電子轉賬或信用卡俾三成訂金，再簽簡單電子協議，就可以留起預約。尾數要喺活動前十四日俾。因為得一部電話，確認咗嘅日子就只屬於你。",
      },
      {
        q: "品牌可唔可以度身訂造電話亭、提示語同影片？",
        a: "可以。品牌活動、品牌快閃同傳媒預覽，我哋會為同一部白色復古錄影電話加上品牌電話亭或指示牌、度身訂造賓客提示語、現場人手，以及適合社交平台嘅直式短片。",
      },
      {
        q: "如果場地好嘈點算？",
        a: "聽筒咪高峰專為近距離人聲而設，就算酒會或品牌快閃好熱鬧，賓客把聲仍然清楚。電話亭方案會為同一部電話加上天然隔音，收音會更乾淨。",
      },
    ],
  },
  closing: {
    eyebrow: "準備搞活動？",
    titleLead: "等你嘅活動，",
    titleEnd: "聽落似你自己。",
    cta: "查詢檔期 →",
  },
  footer: {
    line1: "有啲來電，值得留低。",
    line2: "一部白色復古錄影電話。每日只接一場。",
    place: "多倫多 · 大多倫多",
    phone: "部電話",
    how: "點樣進行",
    packages: "收費方案",
    brands: "品牌活動",
    weddings: "婚禮",
    inquire: "查詢檔期",
    instagram: "社交專頁",
    houyat: "好日婚禮目錄",
    houyatDates: "擇婚禮好日子",
  },
  events: [
    { value: "wedding", label: "婚禮" },
    { value: "celebration", label: "慶祝聚會" },
    { value: "brand", label: "品牌活動" },
    { value: "corporate", label: "企業活動" },
    { value: "other", label: "其他聚會" },
  ],
  packageOptions: {
    wedding: [
      { value: "unsure", label: "未決定" },
      { value: "self-service", label: "自助送到 · 由 $280 加元起" },
      { value: "tabletop", label: "枱面體驗 · 由 $550 加元起" },
      { value: "backdrop", label: "背景板 · 由 $800 加元起" },
      { value: "booth", label: "電話亭 · 由 $1,200 加元起" },
      { value: "hourly", label: "鐘點租用 · 由 $390 加元起" },
    ],
    brand: [
      { value: "unsure", label: "未決定" },
      { value: "brand-half", label: "半日品牌快閃 · 由 $800 加元起" },
      { value: "brand-full", label: "專人電話亭 · 由 $1,200 加元起" },
      { value: "backdrop", label: "品牌背景板 · 由 $800 加元起" },
    ],
  },
};

export const COPY: Record<Lang, SiteCopy> = { en, zh };

export function getCopy(lang: Lang) {
  return COPY[lang];
}
