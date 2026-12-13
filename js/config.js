/* =====================================================================
   config.js  —  EVERYTHING PERSONAL LIVES HERE  ♡
   Edit the text between the quotes "..." . Keep commas and quotes.
   Write {name} anywhere to insert the recipient's name automatically.
   ===================================================================== */
window.CONFIG = {

  /* ---------- 1) WHO IS IT FOR ---------- */
  recipient: { name: "Rukaoey" },
  signature: "จากคนที่รักเธอ ♡",
  birthday:  { day: 14, month: 12 },

  /* ---------- 2) PASSWORD (decorative lock, NOT real security) ----------
     Any digits work: "1412", "14/12", "14122000"… Non-digits are ignored.
     With a 4-digit PIN the lock opens by itself after the 4th digit.        */
  password: {
    value: "1412",                          // <-- birthday PIN (DDMM)
    alsoAccept: [],
    hint: "วันเกิดของเธอ (วัน + เดือน) ♡",
    placeholder: "• • • •",
    errorMessage: "อุ๊ปส์ ยังไม่ใช่นะ ลองอีกทีน้า 🥺",
    autoSubmit: true                        // submit automatically when the length matches
  },

  /* ---------- 3) FEATURE SWITCHES (true = show, false = hide) ---------- */
  features: {
    envelope: true, birthday: true, memories: true, openWhen: true, reasons: true,
    notes: true, jar: true, gift: true, scratch: true, universe: true, booth: true,
    bucket: true, letter: true, finale: true,
    music: true, floatingHearts: true, butterflies: true, petals: true,
    confetti: true, sfx: true, progressBar: true
  },

  /* ---------- 4) ANIMATION ----------
     intensity: "auto" (lighter on weak phones) | "high" | "normal" | "low" | "off"
     "off" behaves like the device "reduce motion" setting.                */
  animation: { intensity: "auto", parallax: true },

  /* ---------- 5) ORDER OF PAGES (after unlock). Reorder or delete names. ----------
     birthday memories openwhen reasons notes jar gift scratch universe booth bucket letter finale */
  flow: ["birthday", "memories", "openwhen", "reasons", "notes", "jar", "gift", "scratch", "universe", "booth", "bucket", "letter", "finale"],

  /* ---------- 6) ENVELOPE SCREEN ---------- */
  envelope: {
    label: "A special letter for someone special",
    title: "You've Got a Little Surprise!",
    subtitle: "I made something just for you, {name} ♡",
    button: "Open My Letter 💌",
    secret: "psst… มีอะไรรออยู่ข้างในเยอะเลยนะ ♡\nแต่ต้องรู้รหัสก่อนน้า"   // text printed on the letter that slides out
  },

  /* ---------- 7) BIRTHDAY ---------- */
  birth: {
    title: "Happy Birthday, {name}! 🎂",
    message: "วันนี้เป็นวันพิเศษของคนพิเศษที่สุด ♡",
    banner: "HAPPY BIRTHDAY",               // letters on the bunting flags (A–Z / 0–9 / space)
    candles: 3,
    tapHint: "แตะที่เทียนเพื่อเป่าได้เลย 🕯️",
    allBlownTitle: "ขอให้ทุกคำอธิษฐานเป็นจริงนะ {name} ✨",
    allBlownText: "ขอให้ปีนี้เต็มไปด้วยรอยยิ้ม ความสุข และสิ่งดี ๆ ที่เธอสมควรได้รับทั้งหมดเลย",
    wishButton: "Make a Wish ✨",
    partyButton: "Party Mode 🎉",
    wishes: [
      "ขอให้เธอมีความสุขมาก ๆ ในทุกวัน และยิ้มเยอะๆนะ ♡",
      "ขอให้ทุกความฝันของเธอค่อย ๆ เป็นจริงทีละอย่าง ✨",
      "ขอให้ปีนี้ใจดีกับเธอ และมีเรื่องน่ารัก ๆ เข้ามาไม่หยุดเลย 🌸",
      "ขอให้มีเราสองคนสร้างความทรงจำดี ๆ ด้วยกันอีกเยอะ ๆ นะ 💗"
    ],
    nextButton: "เลื่อนลงไปดูความทรงจำของเรา 📸"
  },

  /* ---------- 8) PHOTOS & TIMELINE ----------
     Put files in assets/images/memories/ (jpg, jpeg, png, webp all OK).
     pos (optional) = where to crop, e.g. "50% 20%" keeps faces near the top.   */
  memories: {
    title: "Our Little Memories",
    subtitle: "แตะรูปเพื่อดูแบบใหญ่ ๆ ได้เลย",
    photos: [
      { src: "assets/images/memories/photo1.jpg", caption: "วันแรกที่เจอกัน", date: "", pos: "50% 50%" },
      { src: "assets/images/memories/photo2.jpg", caption: "มื้อโปรดของเรา 🍰", date: "", pos: "50% 50%" },
      { src: "assets/images/memories/photo3.jpg", caption: "วันที่หัวเราะจนปวดท้อง", date: "", pos: "50% 50%" },
      { src: "assets/images/memories/photo4.jpg", caption: "ไปเที่ยวด้วยกัน ✨", date: "", pos: "50% 50%" },
      { src: "assets/images/memories/photo5.jpg", caption: "วันธรรมดาที่พิเศษเพราะเธอ", date: "", pos: "50% 50%" },
      { src: "assets/images/memories/photo6.jpg", caption: "ช่วงเวลาที่ฉันชอบที่สุด ♡", date: "", pos: "50% 50%" }
    ],
    modes: ["wall", "stack", "board", "swipe"],       // gallery views to offer (delete any you don't want)
    modeLabels: { wall: "Photo Wall", stack: "Polaroid Stack", board: "Memory Board", swipe: "Swipe" },
    wallNotes: ["ที่สุดของฉัน ♡", "คิดถึงตรงนี้จัง 🥺", "เก็บไว้ตลอดไปนะ"],   // tiny handwritten notes between photos
    stackHint: "แตะกองรูปเพื่อเปิดทีละใบ",
    scatterButton: "Scatter ✨", gatherButton: "Gather 📥",
    timelineTitle: "Our Timeline",
    timeline: [
      { date: "วันที่เราเจอกันครั้งแรก", text: "วันนั้นเรายังไม่คิดเลยว่าเราจะเจอคนที่เรารักขนาดนี้" },
      { date: "ความทรงดีดีครั้งแรก", text: "จำได้ไหมตอนที่เอยบอกชอบเราเราคิดถึงมันมากๆเลย" },
      { date: "วันครบรอบของเรา", text: "27/11/2024 เราเป็นแฟนกัน เย่" },
      { date: "ช่วงเวลาที่ดีที่สุด", text: "ทุกครั้งที่ได้อยู่ข้าง ๆ เธอ มันคือช่วงเวลาที่ดีที่สุดเสมอ" }
    ],
    nextButton: "มีจดหมายรออยู่ 💌"
  },

  /* ---------- 9) OPEN WHEN LETTERS (add as many as you like) ---------- */
  openWhen: {
    title: "Open When…",
    subtitle: "จดหมายเล็ก ๆ สำหรับวันที่รักเอยต้องการ แตะซองที่ตรงกับความรู้สึกได้เลย",
    closeButton: "ปิดจดหมาย",
    letters: [
      { icon: "🥺", label: "Open when you feel sad", text: "ถ้าวันนี้ใจเอยหนัก ๆ ขอให้รู้ว่าเอยไม่ต้องเข้มแข็งตลอดเวลาก็ได้นะ\nพักก่อน หายใจลึก ๆ แล้วนึกถึงว่ามีเพ้นท์อยู่ตรงนี้เสมอ\nเดี๋ยวมันจะผ่านไป และเราจะอยู่ข้าง ๆ เอยจนถึงตอนนั้น ♡" },
      { icon: "💭", label: "Open when you miss me", text: "เพ้นท์ก็คิดถึงเอยอยู่เหมือนกันนะ\nลองหลับตาแล้วคิดถึงหน้าเราสิ อิอิ\nอีกไม่นานเราจะได้เจอกันแล้ว จุ้บๆ จะกอดแน่น ๆ เลย 🤍" },
      { icon: "💪", label: "Open when you need encouragement", text: "เธอเก่งกว่าที่เธอคิดเยอะเลย\nเรื่องที่ยากที่สุดเธอก็ผ่านมาได้แล้วหลายเรื่อง\nครั้งนี้ก็เหมือนกัน เพ้นท์ชื่อในตัวเธอนะ✨" },
      { icon: "😊", label: "Open when you want to smile", text: "ยิ้มหน่อยเบบี๋555 😚\nนึกถึงตอนที่เราขำสิ\nแล้วจำไว้นะเอยน่ารักมากตอนเอยยิ้ม" },
      { icon: "📷", label: "Open when you want to remember us", text: "ย้อนกลับไปดูรูปเก่าๆ \nแล้วจำไว้ว่าทุกช่วงเวลาที่ผ่านมามันมีค่ามาก\nและเรื่องของเรายังไม่จบหรอก " }
    ]
  },

  /* ---------- 10) LOVE REASONS (flip cards) ---------- */
  reasons: {
    title: "10 Little Things I Love About You",
    subtitle: "แตะการ์ดเพื่อพลิกอ่านนะ",
    list: [
      "ชอบเวลาที่เอยยิ้ม มันดูน่ารักดี",
      "เอยเป็นคนที่ใส่ใจรายละเอียดเล็ก ๆ น้อย ๆ",
      "ชอบเสียงหัวเราะของเอยนะ ฟังแล้วเอ๋อดี",
      "เอยเป็นตัวเองแบบนี้แหละ น่ารักแล้ว",
      "ชอบเวลาที่เอยตั้งใจทำอะไรสักอย่าง ดูแล้วน่ารักดี",
      "อยู่ด้วยแล้วรู้สึกสบายใจ ไม่ต้องคิดอะไรเยอะ",
      "บางทีแค่ได้คุยกับเอย วันนั้นก็ดีขึ้นแล้ว",
      "เวลาเอยเขินนี่น่าแกล้งดีเหมือนกัน 555",
      "ชอบที่เราได้มีเรื่องธรรมดา ๆ ทำด้วยกัน",
      "สุดท้ายก็แค่ดีใจนะที่ได้มาเจอเอย"
    ]
  },
  /* ---------- 11) DRAGGABLE LOVE NOTES ---------- */
  notes: {
    title: "Little Love Notes",
    subtitle: "ลากโน้ตไปวางตรงไหนก็ได้",
    shuffleButton: "Shuffle 🔀",
    list: [
      "อย่าลืมกินข้าวนะ 🍚", "จุ้บมั้วะ ✨", "ส่งกอดไปให้ 🤗",
      "วันนี้เธอน่ารักมาก", "คิดถึงเสมอ ♡", "ขอบคุณที่เป็นแฟนเรานะ 🌸"
    ]
  },

  /* ---------- 12) MEMORY JAR ---------- */
  jar: {
    title: "Memory Jar",
    subtitle: "แตะขวดเพื่อหยิบโน้ตความทรงจำขึ้นมา 1 ใบ",
    againButton: "Draw another note 💌",
    notes: [
      "จำได้ไหม วันที่เราเดินคุยกันข้างคลองจนถึงบ้านเอย",
      "เค้าชอบตอนเราจับมือกันในคาเฟ่เค้าตื่นเต้นมาก",
      "เพ้นท์คิดถึงตอนที่เพ้นท์ร้องไห้นั่งรอเอยจนเช้าเพราะเอยโดนยึดมือถือ",
      "เพ้นท์เกลียดเอยเพราะเอยจะทิ้งเพ้นท์ไปหายู",
      "เอยยัยคนติ๊งต๊องแต่ฉันรักเธอนะอิอิ",
      "อยากได้ยินเธอบอกฝันดีทุกวันเลยยย",
      "ขอโทษสำหรับเรื่องที่ไม่ดีฉันคนนี้จะเลวยังไงก็รักเธอที่สุด",
      "ขอบคุณที่ทำให้วันธรรมดากลายเป็นวันพิเศษ"
    ]
  },

  /* ---------- 13) GIFT BOX ---------- */
  gift: {
    title: "A Little Gift For You",
    hint: "แตะกล่องเพื่อแก้ริบบิ้น 🎀",
    cardTitle: "Surprise! 💗",
    message: "ของขวัญชิ้นนี้คือเราเอง เพ้นท์จะอยู่ข้าง ๆ เอยและจะพยายามดูแลลเอยให้ดีที่สุดนะ",
    photo: ""
  },

  /* ---------- 14) SCRATCH CARD ---------- */
  scratch: {
    title: "Scratch Me!",
    hint: "ขูดตรงนี้เลย",
    coverText: "ขูดเลย ✨",
    secret: "รักรักเอยมากๆรักเยอะมากๆอยากหอมแก้มจัง"
  },

  /* ---------- 15) OUR LITTLE UNIVERSE (each star = one message) ---------- */
  universe: {
    title: "Our Little Universe",
    subtitle: "แตะดาวแต่ละดวง — ทุกดวงคือความทรงจำของเรา",
    stars: [
      { title: "ดวงแรก", text: "ดวงที่ส่องตอนเราเจอกันครั้งแรก ✨" },
      { title: "ดวงแห่งเสียงหัวเราะ", text: "เราจะพยายามให้เอยยิ้มมากว่าทำให้เอยเสียใจนะ" },
      { title: "ดวงของวันฝนตก", text: "วันที่ฟ้าไม่เป็นใจเราจะอยูู่ข้างๆเอยนะ" },
      { title: "ดวงของคำสัญญา", text: "ฉันสัญญาว่าจะรักรักเอยตลอดปุยยยย" },
      { title: "ดวงของวันธรรมดา", text: "วันธรรมดา ๆ ที่มีเอย มันก็ดีมากๆแล้วนะ" },
      { title: "ดวงของความฝัน", text: "ขอให้ทุกความฝันของเอยเป็นจริงนะ 🌙" },
      { title: "ดวงของเรา", text: "ขอให้เรามีกันและซัพพอร์ตกันและกันนะ" }
    ]
  },

  /* ---------- 16) PHOTO BOOTH ----------
     frame: "strip" (4 photos), "grid" (2x2 card), "polaroid" (big single)
     shots: numbers = photo # from memories.photos (1 = first), or file paths.   */
  booth: {
    title: "Our Photo Booth",
    subtitle: "เลือกดูเฟรมต่าง ๆ ได้เลย",
    collections: [
      { name: "Pink Strip", frame: "strip", shots: [1, 2, 3, 4], caption: "photo booth ♡" },
      { name: "Sweet Grid", frame: "grid", shots: [3, 4, 5, 6], caption: "us, always" },
      { name: "Big Polaroid", frame: "polaroid", shots: [6], caption: "my favourite" }
    ]
  },

  /* ---------- 17) BUCKET LIST ---------- */
  bucket: {
    title: "Our Future Bucket List",
    subtitle: "แตะเพื่อติ๊กสิ่งที่เราอยากทำด้วยกัน",
    items: [
      { icon: "🎬", text: "ดูหนังด้วยกัน" },
      { icon: "✈️", text: "ไปเที่ยวที่สวย ๆ ด้วยกัน" },
      { icon: "🍜", text: "ลองร้านอาหารใหม่ ๆ" },
      { icon: "📷", text: "ถ่ายรูปด้วยกันให้เยอะขึ้น" },
      { icon: "💞", text: "สร้างความทรงจำดี ๆ " }
    ]
  },

  /* ---------- 18) LOVE LETTER ---------- */
  letter: {
    title: "A Letter Just For You ♡",
    openButton: "เปิดจดหมาย 💌",
    typingSpeed: 45,
    text:
"ถึง {name},\n\nสุขสันต์วันเกิดนะ ขอให้ปีนี้เป็นปีที่ดีมาก ๆ สำหรับเธอ\nขอบคุณที่เข้ามาเป็นส่วนหนึ่งในชีวิต\nและขอบคุณสำหรับทุกความทรงจำดี ๆ ที่เรามีด้วยกัน\n\nอยากให้เอยมีความสุขในทุก ๆ วัน\nและไม่ว่าจะมีอะไรเกิดขึ้น เพ้นท์จะคอยเป็นกำลังใจให้เสมอ",
    closing: "Happy Birthday,Rukaeoey. รักเธอนะ 💗"
  },

  /* ---------- 19) FINALE ---------- */
  finale: {
    kicker: "the end of this little book… and the start of another year",
    title: "Happy Birthday, {name}!",
    text: "ขอบคุณที่อยู่ตรงนี้\nขอให้ปีนี้เป็นปีที่ดีที่สุดของเธอ",
    button: "Heart Explosion 💥",
    replayButton: "กลับไปเปิดซองอีกครั้ง ✉️"
  },

  /* ---------- 20) MUSIC ----------
     One song: set src/title/artist. Several songs: fill `playlist`.
     Put mp3 files in assets/music/ . Nothing plays until she taps something. */
  music: {
    src: "assets/music/our-song.mp3",
    title: "Our Song ♡",
    artist: "",
    playlist: [],                           // e.g. [{ src:"assets/music/a.mp3", title:"Song A", artist:"X" }, …]
    volume: 0.7,
    startAfterUnlock: true,
    missingMessage: "ยังไม่มีไฟล์เพลง — ใส่ไฟล์ที่ assets/music/our-song.mp3"
  }
};
