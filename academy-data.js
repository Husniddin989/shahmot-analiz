/* ---------- O'zbek tilidagi Shaxmat Akademiyasi ma'lumotlari (Darsliklar va Kitoblar konspekti) ---------- */
const LESSON_CATS = [
  {id:"all", label:"Barchasi (16)"},
  {id:"beg", label:"🌱 Boshlang'ich"},
  {id:"tac", label:"⚡ Taktika"},
  {id:"open", label:"♟️ Debyut"},
  {id:"end", label:"🏁 Endshpil & Klassika"}
];

const LESSONS = [
  {
    id:"scholar", cat:"beg", lvl:"Boshlang'ich", cls:"",
    title:"1. Bolalar mati (Tez mat va himoya)",
    desc:"Eng mashhur 4-yurishli tuzoq: zaif f7 katagi nega xavfli va uni qanday to'sish kerak?",
    white:"O'quvchi (Oq)", black:"Tuzoqqa tushuvchi (Qora)",
    trainSide:"w", trainStart:2,
    hint:"Fil va farzinni zaif f7 katagiga yo'naltirib hal qiluvchi hujum qiling.",
    quiz:{
      q:"3. Qh5 dan keyin qora f7 ni va farzin hujumini bir vaqtda qanday to'g'ri himoya qilishi kerak edi?",
      opts:["3... Nf6?? bilan farzinga hujum qilib", "3... g6! bilan farzinni haydab, f7 yo'lini to'sib", "3... a6 bilan chetdagi piyodani surib"],
      ans:1,
      exp:"3... g6! ham farzinga hujum qiladi, ham f7 katagini qo'riqlaydi (so'ngra 4. Qf3 Nf6 bilan qora ajoyib o'yin oladi)."
    },
    pgn:"1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6 4. Qxf7#",
    notes:[
      "Debyutda shoh oldidagi f7 (oqda f2) piyodasi eng zaif nuqta — uni faqat shoh himoya qiladi.",
      "1. e4 — Oq markazni egallaydi hamda oq katakli fil (f1) va farzin (d1) uchun yo'l ochadi.",
      "1... e5 — Qora ham markaziy katakni egallaydi.",
      "2. Bc4 — Fil f7 zaif nuqtasini nishonga oladi.",
      "2... Nc6 — Ot markazga rivojlanadi va e5 ni himoya qiladi.",
      "3. Qh5 — Farzin f7 va e5 ga qo'shaloq tahdid solmoqda.",
      "3... Nf6?? — Qo'pol xato! Qora farzinni haydayman deb f7 katagini unutdi.",
      "4. Qxf7# — Mat! Bc4 fili farzinni himoya qilgani uchun qora shoh ura olmaydi."
    ]
  },
  {
    id:"italian", cat:"beg", lvl:"Boshlang'ich", cls:"",
    title:"2. Markaz nazorati — Italiya partiyasi",
    desc:"Debyutning 3 oltin qoidasi: markazni egallash, yengil donalarni chiqarish va shohni xavfsizlantirish.",
    white:"Ustoz (Italiya usuli)", black:"Himoyachi",
    trainSide:"w", trainStart:2,
    hint:"Yengil donalarni markazga chiqaring, c3 bilan tayyorlanib d4 markaz zarbasini bering.",
    quiz:{
      q:"Italiya partiyasida oq nima uchun 4. c3 yurishini qiladi?",
      opts:["Chetdagi piyodani surish uchun", "5. d4 bilan markazda ikki kuchli piyoda qurish uchun", "Farzinni a4 ga olib chiqish uchun"],
      ans:1,
      exp:"4. c3 yurishi keyingi yurishda 5. d4 surib, c3xd4 dan keyin kuchli piyoda markaziga ega bo'lishga xizmat qiladi."
    },
    pgn:"1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4 exd4 6. cxd4 Bb4+ 7. Bd2 Bxd2+ 8. Nbxd2 d5",
    notes:[
      "Debyutda 3 asosiy tamoyil bor: markazni egallash, yengil donalarni chiqarish va rokirovka.",
      "1. e4 — Oq e4 bilan markazga chiqib, d5 va f5 kataklarini nazoratga oladi.",
      "1... e5 — Simmetrik javob: qora markazda teng kurash boshlaydi.",
      "2. Nf3 — Ot e5 piyodasiga hujum qilib, tempi bilan rivojlanadi.",
      "2... Nc6 — Qora ot markaziy e5 piyodasini ishonchli himoya qiladi.",
      "3. Bc4 — Italiya partiyasi! Fil f7 ga qaraydi va qisqa rokirovkaga yo'l ochadi.",
      "3... Bc5 — Qora ham f2 ga qarab faol fil rivojlantiradi.",
      "4. c3 — Oq d4 da kuchli piyoda markazini qurishga tayyorlanmoqda.",
      "4... Nf6 — Qora qanotni rivojlantirib e4 ga bosim o'tkazadi.",
      "5. d4 — Markaziy zarba! Ham filga hujum, ham markazni ochish.",
      "5... exd4 — Qora markazda almashadi.",
      "6. cxd4 — Oq d4 va e4 da ideal piyoda juftligiga ega bo'ldi!",
      "6... Bb4+ — Qora fil shoh berib tempo yutadi.",
      "7. Bd2 — Oq fil bilan yopib, almashishni taklif qiladi.",
      "7... Bxd2+ — Fillar almashinuvi.",
      "8. Nbxd2 — Oq b1 otini rivojlantirib qayta uradi va piyodalar tizimini buzmaydi.",
      "8... d5! — Muhim qarshi zarba! Qora markazda tenglikka erishadi."
    ]
  },
  {
    id:"backrank", cat:"beg", lvl:"Boshlang'ich", cls:"",
    title:"3. Oxirgi qator mati (Fortochka qoidasi)",
    desc:"Shoh oldidagi piyodalar devor bo'lib qolganda 8-qatordagi zaiflikdan foydalanish.",
    white:"Oq (Hujum)", black:"Qora",
    trainSide:"w", trainStart:0,
    hint:"c8 katagidagi raqib turasiga kuch bilan kirib, barcha himoyachilarni almashib tashlang.",
    quiz:{
      q:"Oxirgi qator matidan himoyalanish uchun o'yin davomida qanday ehtiyot chorasi ko'riladi?",
      opts:["Shoh oldidagi piyodalardan birini (h7/g7) 1 katak surib 'fortochka' ochish", "Barcha turalarni chetga olish", "Hech qachon rokirovka qilmaslik"],
      ans:0,
      exp:"Rokirovkadan keyin bo'sh vaqtda h3/h6 yoki g3/g6 ('fortochka') ochish shohga nafas olish katagini beradi."
    },
    pgn:'[SetUp "1"]\n[FEN "2r1r1k1/4nppp/8/8/2Q5/7P/2R2PP1/2R3K1 w - - 0 1"]\n\n1. Qxc8 Nxc8 2. Rxc8 Rxc8 3. Rxc8#',
    notes:[
      "Qora shoh f7-g7-h7 piyodalarining ortida qamalgan — oxirgi 8-qator zaif!",
      "1. Qxc8! — Oq c-ustunidagi batareya kuchi bilan farzin qurbon qiladi!",
      "1... Nxc8 — Qora ot majburan oladi.",
      "2. Rxc8 — Oq yana bosimni davom ettiradi!",
      "2... Rxc8 — Qora turasi ham c8 ga tushishga majbur.",
      "3. Rxc8# — Oxirgi qator mati! Shoh chiqadigan birorta katak yo'q."
    ]
  },
  {
    id:"smothered", cat:"beg", lvl:"Boshlang'ich", cls:"",
    title:"4. Bo'g'ma mat — Filidor merosi",
    desc:"Burchakka qamalgan shoh o'z donalari orasida qanday qilib yolg'iz ot tomonidan mat qilinadi?",
    white:"Oq", black:"Qora",
    trainSide:"w", trainStart:0,
    hint:"Ot + farzin hamkorligi: qo'sh shoh (double check) orqali shohni burchakka haydang, so'ng Qg8+!",
    quiz:{
      q:"Nima uchun qora 3. Qg8+ dan keyin 3... Kxg8 bilan farzinni ura olmaydi?",
      opts:["h6 dagi ot g8 katagini himoya qilmoqda", "Qora shoh yurishi taqiqlangan", "a1 turasi g8 ga qarayapti"],
      ans:0,
      exp:"h6 katagidagi ot g8 ni qo'riqlayotgani uchun qora majburan 3... Rxg8 yuradi va o'z shohining yo'lini berkitadi!"
    },
    pgn:'[SetUp "1"]\n[FEN "3r3k/ppp3pp/8/4N3/2Q5/8/PPP2PPP/R4RK1 w - - 0 1"]\n\n1. Nf7+ Kg8 2. Nh6+ Kh8 3. Qg8+ Rxg8 4. Nf7#',
    notes:[
      "Klassik Filidor bo'g'ma mati motivi: shoh h8 burchagida, c4 farzini g8 diagonalida.",
      "1. Nf7+ — Ot shoh beradi va ayni paytda d8 turasiga ham tahdid soladi.",
      "1... Kg8 — Shoh burchakdan chiqadi.",
      "2. Nh6+! — Ikki yoqlama (qo'sh) shoh! Ham ot, ham c4 farzini shoh bermoqda!",
      "2... Kh8 — Qo'sh shohdan faqat qochib qutulish mumkin.",
      "3. Qg8+!! — Ajoyib farzin qurboni! Shoh urolmaydi, chunki Nh6 g8 ni qo'riqlaydi!",
      "3... Rxg8 — Tura olishga majbur va shohning oxirgi chiqish katagini to'sib qo'yadi!",
      "4. Nf7# — Bo'g'ma mat! O'z donalari orasida qamalgan shohga sof ot mati."
    ]
  },
  {
    id:"fork", cat:"tac", lvl:"O'rta", cls:"mid",
    title:"5. Ikki yoqlama zarba — Sanchqi (Vilka)",
    desc:"Qovurilgan jigar hujumi orqali bir vaqtning o'zida ikki nishonga (shoh va dona) zarba berish.",
    white:"Hujumchi", black:"Qora",
    trainSide:"w", trainStart:10,
    hint:"f7 nuqtasidagi qurbonlik bilan shohni chiqarib oling, so'ng Qf3+ sanchqisini bering.",
    quiz:{
      q:"7. Qf3+ yurishi shaxmatda qanday taktika deyiladi?",
      opts:["Bog'lash (Svyazka)", "Ikki yoqlama zarba — Sanchqi (Vilka)", "O'tishda urish"],
      ans:1,
      exp:"Qf3+ bir vaqtning o'zida f7 shohiga shoh beradi va d5 otiga hujum qiladi — bu klassik ikki yoqlama zarba!"
    },
    pgn:"1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Nxd5 6. Nxf7 Kxf7 7. Qf3+ Ke6 8. Nc3 Nb4 9. Qe4 c6 10. a3 Na6 11. d4",
    notes:[
      "Sanchqi (vilka) — bir dona bilan raqibning ikki muhim donasiga bir vaqtda hujum qilish.",
      "1. e4 — Ochiq o'yin boshlanishi.",
      "1... e5 — Markazda teng javob.",
      "2. Nf3 — Ot e5 ga hujum qiladi.",
      "2... Nc6 — e5 himoyalandi.",
      "3. Bc4 — Fil f7 ga nishon oldi.",
      "3... Nf6 — Ikki ot himoyasi.",
      "4. Ng5 — f7 ga qo'shaloq zarba!",
      "4... d5 — Diagonalni kesish.",
      "5. exd5 — Piyodani urib olish.",
      "5... Nxd5? — Xato! (5... Na5 to'g'ri edi). Endi f7 qurbonligi tayyor!",
      "6. Nxf7! — Qovurilgan jigar hujumi (Fried Liver)!",
      "6... Kxf7 — Qora shoh otni urishga majbur.",
      "7. Qf3+! — Ikki yoqlama zarba: ham f7 shohiga, ham d5 otiga hujum!",
      "7... Ke6 — Shoh d5 otini ushlab turishga urinadi.",
      "8. Nc3 — d5 otiga uchinchi hujumchi qo'shildi.",
      "8... Nb4 — Qora c2 ga ot sanchqisi (Nxc2+) bilan qarshi tahdid soladi.",
      "9. Qe4! — Ham c2 ni qo'riqlaydi, ham d5 bosimini ushlaydi.",
      "9... c6 — d5 otini mustahkamlash.",
      "10. a3 — Otni chetga haydash.",
      "10... Na6 — Ot chetga tushdi.",
      "11. d4! — Markazni ochib, e6 dagi ochiq shohga hal qiluvchi hujum!"
    ]
  },
  {
    id:"legal", cat:"tac", lvl:"O'rta", cls:"mid",
    title:"6. Legal mati — Bog'lash (Svyazka) dan chiqish",
    desc:"Bog'langan ot hamisha ham harakatsiz emas: f7 ga mat tahdidi farzin qurbonini oqlaydi!",
    white:"Kermur de Legal", black:"Sen-Bri",
    trainSide:"w", trainStart:8,
    hint:"f3 otidagi bog'lashga qaramasdan markaziy e5 piyodasini urib, mat kombinatsiyasini boshlang!",
    quiz:{
      q:"Legal matida nima uchun 5. Nxe5!! bilan farzinni d1 da himoyasiz qoldirish xavfli emas edi?",
      opts:["Chunki oqda ortiqcha tura bor", "Chunki f7 ga Bxf7+ va Nd5# bilan majburiy mat bor", "Chunki Bg4 d1 ga urolmaydi"],
      ans:1,
      exp:"Nisbiy bog'lash (pin to queen) — agar shohga kuchli mat hujumi bo'lsa, bog'langan dona bilan ham yurish mumkin!"
    },
    pgn:"1. e4 e5 2. Nf3 d6 3. Bc4 Bg4 4. Nc3 g6 5. Nxe5 Bxd1 6. Bxf7+ Ke7 7. Nd5#",
    notes:[
      "1750-yil Parij: nisbiy bog'lash qachon haqiqiy emasligini ko'rsatadigan tarixiy partiya.",
      "1. e4 — Markaziy yurish.",
      "1... e5 — Simmetrik javob.",
      "2. Nf3 — Ot e5 ga hujum qiladi.",
      "2... d6 — Filidor himoyasi.",
      "3. Bc4 — f7 katagiga bosim.",
      "3... Bg4 — Fil f3 otini d1 farziniga bog'lab qo'ydi.",
      "4. Nc3 — Ikkinchi ot rivojlandi.",
      "4... g6? — Rivojlanishni sekinlatgan xato!",
      "5. Nxe5!! — Farzin qurboni! Bog'lash buzildi.",
      "5... Bxd1? — Qora ochko'zlik bilan farzinni urdi.",
      "6. Bxf7+! — Hal qiluvchi zarba: e5 ot filni qo'riqlaydi.",
      "6... Ke7 — Yagona qonuniy yurish.",
      "7. Nd5# — Go'zal ikki ot va fil mati!"
    ]
  },
  {
    id:"skewer", cat:"tac", lvl:"O'rta", cls:"mid",
    title:"7. Sixlash (Rentgen / Skewer) zarbasi",
    desc:"Shoh va uning ortidagi qimmatli donani bir chiziqqa tushirib qo'lga kiritish taktikasi.",
    white:"Oq", black:"Qora",
    trainSide:"w", trainStart:0,
    hint:"e2 filini a8-h1 diagonaliga (Bf3+) olib chiqib, d5 shoh va a8 farzinni bir chiziqda 'sixlang'!",
    quiz:{
      q:"Sixlash (skewer) bilan bog'lash (pin) ning asosiy farqi nimada?",
      opts:["Bog'lashda qimmat dona orqada, sixlashda esa qimmat (yoki shoh) dona OLDINDA turadi", "Sixlash faqat ot bilan qilinadi", "Farqi yo'q, ikkalasi bir xil"],
      ans:0,
      exp:"Sixlashda avval shoh yoki qimmat dona hujumga uchraydi; u chekinganda ortidagi dona yutiladi!"
    },
    pgn:'[SetUp "1"]\n[FEN "q7/5ppp/8/3k4/8/8/4BPPP/6K1 w - - 0 1"]\n\n1. Bf3+ Kd6 2. Bxa8',
    notes:[
      "Qora d5 shohi va a8 farzini a8-h1 diagonalida joylashgan — klassik sixlash (rentgen) imkoni!",
      "1. Bf3+! — Sixlash zarbasi! Fil d5 shohga shoh berib, ortidagi a8 farziningizni nishonga oldi.",
      "1... Kd6 — Qora shoh chekinishga majbur (filni ham urolmaydi, yo'lni ham to'solmaydi).",
      "2. Bxa8 — Fil shoh ortida qolgan farzinni bepul urib oladi!"
    ]
  },
  {
    id:"deflection", cat:"tac", lvl:"O'rta", cls:"mid",
    title:"8. Himoyachini chalg'itish (Deflection)",
    desc:"Ikki vazifani birvarakayiga bajarayotgan himoyachini o'z o'rnidan majburan siljitish san'ati.",
    white:"Oq", black:"Qora",
    trainSide:"w", trainStart:0,
    hint:"b7 piyodasi farzinga chiqishi uchun b8 turasini c8 katagiga chalg'itib (Rc8!) siljiting.",
    quiz:{
      q:"1. Rc8! yurishi nima sababdan 'chalg'itish' (deflection) taktikasi deyiladi?",
      opts:["b8 turasi ham c8 ni qo'riqlashga, ham b7 piyodasini to'sishga ulgurmaydi", "Qora shoh b7 piyodasiga yetib oladi", "c1 turasi a1 ga chekinadi"],
      ans:0,
      exp:"Qora b8 turasi c8 ni ursa b7 piyodasi farzinga aylanadi (2. bxc8=Q+), urmasa 2. Rxb8 bilan yutqazadi!"
    },
    pgn:'[SetUp "1"]\n[FEN "1r6/1P6/K7/8/6k1/8/8/2R5 w - - 0 1"]\n\n1. Rc8 Rxc8 2. bxc8=Q+',
    notes:[
      "Qora b8 turasi b7 piyodasining farzinga chiqishini to'sib turibdi. Uni b8 dan chalg'itish kerak!",
      "1. Rc8!! — Chalg'ituvchi zarba! Tura qurboni bilan b8 turasini o'rnidan qo'zg'atamiz.",
      "1... Rxc8 — Qora tura c8 ni urishga chalg'ib b-ustunini tark etdi (1... Rxb7 ga 2. Kxb7 yutar edi).",
      "2. bxc8=Q+ — Piyoda turani urib shoh bilan farzinga aylanadi va oq oson yutadi!"
    ]
  },
  {
    id:"elephant", cat:"open", lvl:"O'rta", cls:"mid",
    title:"9. Fil tuzog'i (Farzin gambiti)",
    desc:"Farzin gambitida beparvo piyoda yutish qanday jiddiy taktik zarbaga olib kelishini ko'ring.",
    white:"Oq", black:"Qora",
    flipped:true, trainSide:"b", trainStart:11,
    hint:"Oq 6. Nxd5?? deb tuzoqqa tushdi! Farzinni qurbon qilib Bb4+ shohi bilan g'alaba qozoning.",
    quiz:{
      q:"6. Nxd5?? dan keyin oq qanday xato hisob-kitob qilgan edi?",
      opts:["f6 oti d8 farziniga bog'langan va d5 ni urolmaydi deb o'ylagan", "c4 piyodasi d5 ga qaramaydi deb o'ylagan", "e6 da fil bor deb o'ylagan"],
      ans:0,
      exp:"Oq Bg5 ning bog'lashiga ishonib 6. Nxd5?? yurdi, ammo 6... Nxd5! 7. Bxd8 Bb4+! tuzog'ini payqamadi!"
    },
    pgn:"1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Nbd7 5. cxd5 exd5 6. Nxd5 Nxd5 7. Bxd8 Bb4+ 8. Qd2 Bxd2+ 9. Kxd2 Kxd8",
    notes:[
      "Farzin gambitida juda ko'p uchraydigan mashhur 'Fil tuzog'i'!",
      "1. d4 — Yopiq debyut boshlanishi.",
      "1... d5 — Markaziy simmetriya.",
      "2. c4 — Farzin gambiti.",
      "2... e6 — Rad etilgan farzin gambiti.",
      "3. Nc3 — d5 ga bosim.",
      "3... Nf6 — Ot d5 ni himoya qiladi.",
      "4. Bg5 — Fil f6 otini bog'laydi.",
      "4... Nbd7 — Qora tuzoq tayyorlamoqda.",
      "5. cxd5 — Markazda almashinuv.",
      "5... exd5 — Qaytarib olish.",
      "6. Nxd5?? — Tuzoqqa tushish! Oq ot bog'langan deb o'yladi.",
      "6... Nxd5!! — Farzin qurboni bilan bog'lashni buzish!",
      "7. Bxd8 — Oq farzinni oladi.",
      "7... Bb4+! — Kutilmagan shoh!",
      "8. Qd2 — Oq farzin bilan yopishga majbur.",
      "8... Bxd2+ — Fil farzinni urib shoh beradi.",
      "9. Kxd2 — Shoh qaytarib oladi.",
      "9... Kxd8 — Qora d8 filni olib, naqd ortiqcha otga ega bo'ldi!"
    ]
  },
  {
    id:"greekgift", cat:"open", lvl:"O'rta", cls:"mid",
    title:"10. Yunoncha sovg'a — Bxh7+ fil qurboni",
    desc:"Rokirovka qilgan shohga qarshi eng klassik hujum usuli: Bxh7+ qurboni qachon ishlaydi?",
    white:"Hujumchi", black:"Himoyachi",
    trainSide:"w", trainStart:22,
    hint:"f6 da himoyachi ot yo'q! h7 ga filni qurbon qiling, Ng5+ va Qh5 bilan hujum boshlang.",
    quiz:{
      q:"Yunoncha sovg'a (Bxh7+) muvaffaqiyatli ishlashi uchun qaysi himoyachi yo'q bo'lishi eng muhim?",
      opts:["Qoraning f6 katagidagi oti", "Qoraning a8 turasi", "Qoraning b7 piyodasi"],
      ans:0,
      exp:"Agar qora ot f6 da turgan bo'lsa, u ham h7 ni qo'riqlaydi, ham g5 ga kirishga to'sqinlik qiladi!"
    },
    pgn:"1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3 c5 5. c3 Nc6 6. Nbd2 Bd6 7. O-O O-O 8. dxc5 Bxc5 9. e4 dxe4 10. Nxe4 Nxe4 11. Bxe4 Qc7 12. Bxh7+ Kxh7 13. Ng5+ Kg8 14. Qh5",
    notes:[
      "Yunoncha sovg'a (Bxh7+) uch shartda ishlaydi: f6 bo'sh, Ng5+ va Qh5 ochiq.",
      "1. d4 — Kolle tizimi boshlanishi.",
      "1... d5 — Markaziy simmetriya.",
      "2. Nf3 — Markaz nazorati.",
      "2... Nf6 — Rivojlanish.",
      "3. e3 — Filga yo'l ochish.",
      "3... e6 — Qora tuzilma.",
      "4. Bd3 — Fil h7 ga qaraydi.",
      "4... c5 — Qanot qarshi hujumi.",
      "5. c3 — Mustahkam zanjir.",
      "5... Nc6 — Ot markazga chiqadi.",
      "6. Nbd2 — e4 ga tayyorgarlik.",
      "6... Bd6 — Faol fil.",
      "7. O-O — Oq rokirovkasi.",
      "7... O-O — Qora rokirovkasi.",
      "8. dxc5 — Markazni ochish.",
      "8... Bxc5 — Qayta urish.",
      "9. e4 — Markaziy yorish!",
      "9... dxe4 — Almashinuv.",
      "10. Nxe4 — Ot markazga sakradi.",
      "10... Nxe4 — Diqqat! Endi f6 da h7 ni qo'riqlovchi ot yo'q!",
      "11. Bxe4 — Fil h7 ga qaraydi.",
      "11... Qc7? — Xato! Farzin d8 dan ketdi, g5 himoyasiz!",
      "12. Bxh7+!! — Yunoncha sovg'a fil qurboni!",
      "12... Kxh7 — Shoh olishga majbur.",
      "13. Ng5+! — Ot temp bilan shoh beradi.",
      "13... Kg8 — Shoh chekinadi.",
      "14. Qh5! — Hal qiluvchi Qh7# va Qxf7+ tahdidi!"
    ]
  },
  {
    id:"sicilian", cat:"open", lvl:"O'rta", cls:"mid",
    title:"11. Sitsiliya himoyasi — Yugoslaviya hujumi",
    desc:"1. e4 c5 ga qarshi eng keskin reja: Be3, f3, Qd2 va uzun rokirovka (O-O-O) bilan shoh qanotiga hujum.",
    white:"Oq (Yugoslaviya rejasi)", black:"Qora (Ajdarho)",
    trainSide:"w", trainStart:10,
    hint:"e4 piyodasini mustahkamlash va Ng4 dan himoyalanish uchun Be3 + f3 + Qd2 + O-O-O tartibini quring.",
    quiz:{
      q:"Yugoslaviya hujumida (Ajdarho tizimiga qarshi) oq nima uchun 7. f3 yurishini qiladi?",
      opts:["Ng4 orqali Be3 filiga hujumni to'sish va g4 surishini tayyorlash uchun", "Shohni f2 ga chiqarish uchun", "e4 piyodasini almashish uchun"],
      ans:0,
      exp:"7. f3 ham e4 ni mustahkamlaydi, ham qora otning g4 ga kelib Be3 filini almashtirib yuborishini to'xtatadi!"
    },
    pgn:"1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 O-O 8. Qd2 Nc6 9. O-O-O d5",
    notes:[
      "Sitsiliya Ajdarho tizimiga qarshi oqning eng mashhur hujum sxemasi — Yugoslaviya hujumi.",
      "1. e4 — Oq markazni ochadi.",
      "1... c5 — Sitsiliya himoyasi: d4 ga bosim va assimetrik kurash.",
      "2. Nf3 — Rivojlanish.",
      "2... d6 — e5 katagini nazorat qilish.",
      "3. d4 — Markazni ochish.",
      "3... cxd4 — Qora c-ustunini ochadi.",
      "4. Nxd4 — Ot markazni egalladi.",
      "4... Nf6 — e4 ga bosim.",
      "5. Nc3 — e4 ni himoyalash.",
      "5... g6 — Ajdarho varianti: fianketto filiga tayyorgarlik.",
      "6. Be3 — Yugoslaviya hujumining 1-qadami: kuchli markaziy fil.",
      "6... Bg7 — Ajdarho fili a1-h8 diagonaliga chiqdi.",
      "7. f3 — 2-qadam: e4 ni mustahkamlab, Ng4 ga yo'l bermaslik!",
      "7... O-O — Qora shohni yashiradi.",
      "8. Qd2 — 3-qadam: Bh6 bilan kuchli Bg7 filini almashtirishga tayyorgarlik.",
      "8... Nc6 — Qora barcha donalarni rivojlantiradi.",
      "9. O-O-O — Uzun rokirovka! Endi ikki shoh qarama-qarshi qanotlarda — keskin hujum poygasi boshlanadi!",
      "9... d5 — Qora markazda qarshi zarba beradi."
    ]
  },
  {
    id:"friedliver", cat:"open", lvl:"O'rta", cls:"mid",
    title:"12. Ikki ot himoyasi — Polerio qarshi hujumi",
    desc:"4. Ng5 hujumidan qora qanday himoyalanadi? 5... Nxd5? o'rniga to'g'ri 5... Na5! siri.",
    white:"Oq", black:"Qora (Polerio usuli)",
    flipped:true, trainSide:"b", trainStart:9,
    hint:"d5 piyodasini 5... Nxd5?? bilan urmang — 5... Na5! bilan oq filni bezovta qilib tashabbusni oling!",
    quiz:{
      q:"4. Ng5 d5 5. exd5 dan keyin qoraning eng to'g'ri va xavfsiz davomi qaysi?",
      opts:["5... Nxd5?? (ot bilan qayta urish)", "5... Na5! (c4 filiga hujum qilib)", "5... Qxd5 (farzin bilan chiqish)"],
      ans:1,
      exp:"5... Na5! bilan qora vaqtinchalik 1 piyodani qurbon qiladi, lekin c4 filini haydab, markazda katta ustunlik oladi!"
    },
    pgn:"1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Be2 h6 9. Nf3 e4 10. Ne5 Bd6",
    notes:[
      "3... Nf6 4. Ng5 da qorani himoya qiladigan asosiy nazariy reja — 5... Na5!",
      "1. e4 — Markaz.",
      "1... e5 — Javob.",
      "2. Nf3 — Rivojlanish.",
      "2... Nc6 — Himoya.",
      "3. Bc4 — Italiya fili.",
      "3... Nf6 — Ikki ot himoyasi.",
      "4. Ng5 — f7 ga hujum.",
      "4... d5 — Markaziy kesish.",
      "5. exd5 — Oq piyodani oldi.",
      "5... Na5! — Ajoyib nazariy yurish! Qora d5 ni urmasdan c4 filiga hujum qiladi.",
      "6. Bb5+ — Shoh berish bilan oraliq yurish.",
      "6... c6 — Qora b7-c6 ni qurbon qilib faol o'yin oladi.",
      "7. dxc6 — Piyoda olish.",
      "7... bxc6 — Fil yana hujum ostida.",
      "8. Be2 — Fil chekinadi.",
      "8... h6! — Ng5 otini markazdan quvish.",
      "9. Nf3 — Ot f3 ga qaytadi.",
      "9... e4! — Hujumni davom ettirib, otni yana haydash!",
      "10. Ne5 — Ot e5 ga keladi.",
      "10... Bd6 — Qora rivojlanishda ancha oldinda va piyoda qurboni to'liq oqlangan!"
    ]
  },
  {
    id:"opposition", cat:"end", lvl:"Yuqori", cls:"pro",
    title:"13. Piyoda endshpili: Opozitsiya siri",
    desc:"Shohni piyodadan oldinga o'tkazish va to'g'ri opozitsiya orqali piyodani farzinga chiqarish qonuni.",
    white:"Oq (Endshpil)", black:"Qora (Endshpil)",
    trainSide:"w", trainStart:0,
    hint:"Har doim shohni piyodadan OLDINDA tuting va raqib shohi bilan 1 katak masofada opozitsiyani ushlang!",
    quiz:{
      q:"Piyoda endshpilida shoh qachon g'alaba keltiruvchi 'to'g'ri opozitsiya' holatida bo'ladi?",
      opts:["Ikki shoh orasida 1 katak qolib, yurish navbati RAQIBDA bo'lganda", "O'zingizning yurish navbatingiz kelganda", "Shoh piyodaning orqasida turganda"],
      ans:0,
      exp:"Opozitsiyani EGALLASH — raqib shohi qarshisiga 1 katak qoldirib o'tib, navbatni raqibga berish demakdir!"
    },
    pgn:'[SetUp "1"]\n[FEN "8/8/4k3/8/8/4K3/4P3/8 w - - 0 1"]\n\n1. Ke4 Kd6 2. Kf5 Ke7 3. Ke5 Kd7 4. Kf6 Ke8 5. Ke6 Kd8 6. e4 Ke8 7. e5 Kd8 8. Kf7 Kd7 9. e6+ Kd8 10. e7+ Kd7 11. e8=Q+',
    notes:[
      "Piyoda endshpilida oltin qoida: shoh piyodadan OLDINDA yurishi va opozitsiya bilan yo'l ochishi kerak.",
      "1. Ke4! — Opozitsiya! Shohlar orasida e5 katagi va yurish navbati qorada.",
      "1... Kd6 — Qora chekinishga majbur.",
      "2. Kf5! — Bo'sh qolgan o'ng qanotdan oldinga chiqish.",
      "2... Ke7 — Yo'lni to'sish urinishi.",
      "3. Ke5! — Yana to'g'ri opozitsiya!",
      "3... Kd7 — Qora qanot bo'shatishga majbur.",
      "4. Kf6! — 6-qatordagi kalit kataklarga kirish!",
      "4... Ke8 — Qora e8 ga tushadi.",
      "5. Ke6! — 6-qator opozitsiyasi! G'alaba kafolatlangan!",
      "5... Kd8 — Qora d8 ga suriladi.",
      "6. e4 — Endi piyodani surish mumkin!",
      "6... Ke8 — Qora kutishga majbur.",
      "7. e5 — Piyoda oldinga boradi.",
      "7... Kd8 — Oxirgi urinish.",
      "8. Kf7! — Shoh to'g'ridan-to'g'ri e8 chiqish katagini nazoratga oladi!",
      "8... Kd7 — To'xtata olmaydi.",
      "9. e6+ — Shoh bilan oldinga.",
      "9... Kd8 — Majburiy chekinish.",
      "10. e7+ — Yana bir qadam qoldi.",
      "10... Kd7 — Yagona katak.",
      "11. e8=Q+ — Piyoda farzinga aylandi!"
    ]
  },
  {
    id:"lucena", cat:"end", lvl:"Yuqori", cls:"pro",
    title:"14. Tura endshpili: Lyusena ko'prigi",
    desc:"Tura va piyoda vs Tura endshpilining eng asosiy g'alaba texnikasi — 4-qatorda 'ko'prik' qurish!",
    white:"Oq (Lyusena)", black:"Qora",
    trainSide:"w", trainStart:0,
    hint:"Avval turani 4-qatorga (Rd4) chiqarib qo'ying, keyin shohni piyodadan tushirib oxirida Rb4 bilan shohlarni yoping!",
    quiz:{
      q:"Lyusena pozitsiyasida turani nima uchun aynan 4-qatorga (Rd4) olib chiqamiz?",
      opts:["Shoh 4-qatorga tushganda raqib turasining cheksiz shohlarini yopish ('ko'prik') uchun", "b7 piyodasini ortga qaytarish uchun", "Durangga erishish uchun"],
      ans:0,
      exp:"4-qatorga qo'yilgan tura (ko'prik) shohimiz b4/c4 ga tushganda raqib shohlarini yopib, b8=Q ga yo'l ochadi!"
    },
    pgn:'[SetUp "1"]\n[FEN "1K6/1P2k3/8/8/8/8/r7/3R4 w - - 0 1"]\n\n1. Rd4 Rb2 2. Kc7 Rc2+ 3. Kb6 Rb2+ 4. Kc5 Rc2+ 5. Kb5 Rb2+ 6. Rb4',
    notes:[
      "Tura va piyoda endshpilida mashhur 'Lyusena ko'prigi' (tarixan XVII asrda Alessandro Salvio tasvirlagan klassik usul): oq shoh b7 piyodasiga yo'lni bo'shatishi kerak.",
      "1. Rd4! — Ko'prik qurish! Tura 4-qatorga chiqib, keyinroq shohlarni to'sishga tayyor turadi.",
      "1... Rb2 — Qora tura piyodani bog'lab qo'ymoqchi.",
      "2. Kc7 — Oq shoh b8 katagidan chiqib piyodani qo'riqlaydi.",
      "2... Rc2+ — Qora orqadan shoh berib boshlaydi.",
      "3. Kb6 — Shoh pastga tushadi.",
      "3... Rb2+ — Navbatdagi shoh.",
      "4. Kc5 — 5-qatorga o'tish.",
      "4... Rc2+ — Qora shoh berishni to'xtatmaydi.",
      "5. Kb5! — Shoh 5-qatorda turadi, endi 4-qator ko'prik uchun tayyor!",
      "5... Rb2+ — Oxirgi shoh.",
      "6. Rb4! — Lyusena ko'prigi yopildi! Endi shoh berish to'xtadi va b8=Q g'alabani ta'minlaydi!"
    ]
  },
  {
    id:"square", cat:"end", lvl:"Yuqori", cls:"pro",
    title:"15. Kvadrat qoidasi va piyoda yorib o'tishi",
    desc:"Qarama-qarshi 3 ga 3 piyoda pozitsiyasida qanday qilib qurbonlik orqali o'tuvchi piyoda yaratiladi?",
    white:"Oq", black:"Qora",
    trainSide:"w", trainStart:0,
    hint:"O'rtadagi piyodani birinchi surib (1. b6!), keyin qarama-qarshi qanotdan (2. a6!) yorib o'ting!",
    quiz:{
      q:"Piyodaning 'kvadrat qoidasi' nimani tezkor hisoblash uchun ishlatiladi?",
      opts:["Raqib shohi qochayotgan piyodani yetib uroladimi yoki yo'qmi", "Qaysi burchak oq rangdaligini", "Rokirovka mumkinligini"],
      ans:0,
      exp:"Piyodadan chiqish katagigacha chizilgan kvadrat ichiga raqib shohi kira olsa — yetib oladi; kira olmasa — farzin chiqadi!"
    },
    pgn:'[SetUp "1"]\n[FEN "8/ppp5/8/PPP5/8/6k1/8/6K1 w - - 0 1"]\n\n1. b6 cxb6 2. a6 bxa6 3. c6 Kf4 4. c7 Ke5 5. c8=Q',
    notes:[
      "3 ga 3 simmetrik piyodalar: oq shoh uzoqda (g1), biroq a5-b5-c5 piyodalari o'z kuchida yorib o'ta oladi!",
      "1. b6!! — Ajoyib yorib o'tish! Ikki piyodani sindirish uchun markaziy zarba.",
      "1... cxb6 — Agar 1... axb6 bo'lganda 2. c6! yutar edi.",
      "2. a6! — Ikkinchi qurbonlik: c5 piyodasi yo'lini tozalash!",
      "2... bxa6 — Qora urishga majbur.",
      "3. c6 — O'tuvchi c-piyodasi yo'lga chiqdi! Qora shoh kvadratga kira olmaydi.",
      "3... Kf4 — Shoh quvib yetishga urinadi.",
      "4. c7 — Yetib bo'lmaydi!",
      "4... Ke5 — Oxirgi harakat.",
      "5. c8=Q — Farzin chiqdi va oq oson yutadi!"
    ]
  },
  {
    id:"opera", cat:"end", lvl:"Yuqori", cls:"pro",
    title:"16. Opera partiyasi — Pol Morfi durdonasi",
    desc:"1858-yil Parijda: tez rivojlanish, markaziy ustunlik va farzin qurboni bo'yicha eng mashhur saboq.",
    white:"Pol Morfi", black:"Gertsog & Graf",
    trainSide:"w", trainStart:18,
    hint:"Shoh markazda qolib ketgan: b5 ga ot qurboni bilan devorni yoring va 16. Qb8+!! bilan yakunlang.",
    quiz:{
      q:"Opera partiyasida Pol Morfi g'alabasining asosiy strategik siri nima edi?",
      opts:["Barcha donalarni (otlar, fillar, turalar) tezda o'yinga kiritib markazdagi shohga hujum qilish", "Qanot piyodalarini surib himoyada kutish", "Donalarni almashib endshpilga o'tish"],
      ans:0,
      exp:"Qora d8/f8/g8/h8 donalari rivojlanmasdan qolganda, Morfi barcha kuchlarini birlashtirib kombinatsiya qildi."
    },
    pgn:"1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8#",
    notes:[
      "1858-yil Parij operasida Pol Morfi tomonidan o'ynalgan shoh asar.",
      "1. e4 — Markaz.",
      "1... e5 — Javob.",
      "2. Nf3 — Tempi bilan hujum.",
      "2... d6 — Filidor himoyasi.",
      "3. d4 — Markazni yorish.",
      "3... Bg4 — Bog'lash.",
      "4. dxe5 — Almashinuv.",
      "4... Bxf3 — Ot va fil almashinuvi.",
      "5. Qxf3 — Farzin f7 ga ko'z tikadi.",
      "5... dxe5 — Markaz teng.",
      "6. Bc4 — f7 ga kuchli batareya.",
      "6... Nf6 — Yopish.",
      "7. Qb3 — Ham f7, ham b7 ga hujum!",
      "7... Qe7 — Noqulay himoya.",
      "8. Nc3 — Rivojlanish!",
      "8... c6 — b7 ni to'sish.",
      "9. Bg5 — Hamma donalar hujumda!",
      "9... b5? — Xato! Markaz yanada zaiflashdi.",
      "10. Nxb5!! — Ajoyib ot qurboni! Shohni ochiqda qoldirish.",
      "10... cxb5 — Olishga majbur.",
      "11. Bxb5+ — Shoh bilan d7 otini bog'lash!",
      "11... Nbd7 — Yagona yopish.",
      "12. O-O-O! — Tura ham d-ustuniga kiradi!",
      "12... Rd8 — Qo'llab-quvvatlash.",
      "13. Rxd7!! — Chiroyli tura qurboni!",
      "13... Rxd7 — Majburiy javob.",
      "14. Rd1 — Zaxira tura ham jangda!",
      "14... Qe6 — Farzin almashishga urinish.",
      "15. Bxd7+ — Shoh berib almashinuvga yo'l bermaslik.",
      "15... Nxd7 — Ot bilan olish.",
      "16. Qb8+!! — Tarixdagi eng mashhur farzin qurboni!",
      "16... Nxb8 — Ot d8 ni bo'shatishga majbur.",
      "17. Rd8# — Sof tura mati!"
    ]
  }
];

const BOOKS = [
  {
    id:"64xona",
    author:"Mamajon Muhitdinov (1975) — Qisqa konspekt",
    title:"64 xona – 32 dona...",
    desc:"O'zbek shaxmatining ustoz murabbiyi Mamajon Muhitdinovning klassik kitobi mavzulari asosida tuzilgan qisqa o'quv konspekti (asl matn nusxasi emas).",
    chapters:[
      {
        title:"1-bob. Shaxmat taxtasi va donalar olami",
        text:"Shaxmat taxtasi 64 ta oq va qora katakdan iborat. Har bir o'yinchi 16 tadan dona — 1 shoh, 1 farzin, 2 tura, 2 fil, 2 ot va 8 piyoda bilan jangga kiradi. Donaning kuchi nafaqat uning moddiy qiymatida (piyoda=1, ot/fil=3, tura=5, farzin=9), balki taxtadagi faolligi va markazni nazorat qilishida ko'rinadi."
      },
      {
        title:"2-bob. O'yin boshlanishi (Debyut) oltin qoidalari",
        text:"Debyutda vaqtdan yutqazmaslik eng muhim tamoyil: 1) Markaziy piyodalarni (e4, d4) oldinga suring; 2) Avval ot va fillarni markaz tomon chiqaring; 3) Bir xil donani sababsiz ikki marta yurmang; 4) Shohni vaqtida rokirovka orqali xavfsiz joyga oling; 5) Farzinni juda erta jangga tashlamang."
      },
      {
        title:"3-bob. Kombinatsiya va taktika elementlari",
        text:"Shaxmatda g'alabani ko'pincha taktik zarbalar hal qiladi: Sanchqi (vilka), Bog'lash (svyazka), Ochiq hujum va Chalg'itish. Har yurish oldidan 'Raqibning oxirgi yurishi menga qanday tahdid soldi?' va 'Menda shoh, urish yoki kuchli hujum bormi?' deb tekshiring."
      }
    ],
    links:[
      {label:"🎓 ZiyoNET Kutubxonasi", url:"https://ziyonet.uz/"},
      {label:"🏛️ Unilibrary.uz (Milliy baza)", url:"https://unilibrary.uz/"}
    ]
  },
  {
    id:"maktab",
    author:"Mamajon Muhitdinov (Sharq, 2007) — Qisqa konspekt",
    title:"Shaxmat (Boshlovchi o'quvchilar uchun qo'llanma)",
    desc:"Shaxmatni endi o'rgana boshlagan o'quvchilar va razryadchilar uchun qoidalar hamda oddiy matlar bo'yicha qisqa o'quv konspekti.",
    chapters:[
      {
        title:"1-bob. Piyoda tarkibi va zaif kataklar",
        text:"Orqaga qaytmaydigan yagona dona — piyoda. Shu sababli har bir piyoda yurishi taxta tuzilmasini abadiy o'zgartiradi. Ikkilangan piyodalar, yakkalangan piyoda (izolyator) va qoloq piyodalar endshpilda zaif nishonga aylanadi."
      },
      {
        title:"2-bob. Oddiy matlar va kombinatsiyalar",
        text:"Farzin va shoh bilan mat qilish, ikki tura bilan chiziqli mat ('narvoncha mati') hamda bitta tura bilan mat qilish texnikasini yoddan bilish shart. Mat qo'yishda raqib shohining chekinish kataklarini bitta-bitta kesib borish tamoyili ishlaydi."
      },
      {
        title:"3-bob. Taktik ko'nikmalarni charxlash",
        text:"Kuniga kamida 15 daqiqa oddiy 1-2 yurishli mat masalalarini yechish o'yinchining ko'rish doirasini keskin kengaytiradi. Akademiyadagi 'Darsliklar' bo'limidan Bolalar mati, Legal mati va Yunoncha sovg'a mashqlarini ishlang."
      }
    ],
    links:[
      {label:"📚 Uzchess.uz akademiyasi", url:"https://uzchess.uz/"},
      {label:"🎓 ZiyoNET Portali", url:"https://ziyonet.uz/"}
    ]
  },
  {
    id:"primqulov",
    author:"Mahmud Primqulov — Qisqa konspekt",
    title:"Shaxmat olami (Mittelshpil asoslari)",
    desc:"Mittelshpil rejalari, pozitsion o'yin tamoyillari va o'z o'yinlarini tahlil qilish bo'yicha qisqa o'quv konspekti.",
    chapters:[
      {
        title:"1-bob. Pozitsion reja tuzish",
        text:"Agar taxtada tezkor taktik zarba bo'lmasa, reja tuzing: eng passiv turgan donangizni toping va uni faolroq katakka ko'chiring. Turalar uchun ochiq yoki yarim ochiq ustunlarni egallang, otlar uchun markazda mustahkam tayanch nuqtasi (forpost) toping."
      },
      {
        title:"2-bob. Oq va qora kataklar strategiyasi",
        text:"Fillardan biri almashib ketgandan keyin bo'sh qolgan rangdagi kataklar zaiflashadi. Agar sizda faqat oq katakli fil qolsa, piyodalaringizni imkon qadar qora kataklarga qo'ying — shunda filingiz yo'li ochiq bo'ladi."
      },
      {
        title:"3-bob. O'z o'yinlaringizni tahlil qilish",
        text:"Xatolarni tuzatishning eng tez yo'li — har bir o'ynagan partiyangizni dvijoksiz (o'z fikringiz bilan), so'ng Stockfish yordamida ko'rib chiqishdir. '⚠️ Faqat xatolar' filtri sizga qayerda ustunlikni boy berganingizni darhol ko'rsatadi."
      }
    ],
    links:[
      {label:"📚 Uzchess.uz", url:"https://uzchess.uz/"},
      {label:"🌐 Lichess O'rganish bo'limi", url:"https://lichess.org/learn"}
    ]
  },
  {
    id:"fide",
    author:"Xalqaro Shaxmat Federatsiyasi (FIDE)",
    title:"FIDE Shaxmat Qoidalari (Qisqa konspekt)",
    desc:"Rokirovka shartlari, o'tishda urish (en passant), piyoda aylanishi, durang turlari (pat, 3 marta takrorlanish, 50 yurish qoidasi).",
    chapters:[
      {
        title:"1-bob. Maxsus yurishlar: Rokirovka va En Passant",
        text:"Rokirovka quyidagi hollarda MUMKIN EMAS: shoh yoki o'sha tura ilgari yurgan bo'lsa; shoh ayni damda shoh ostida (check) bo'lsa; shoh o'tadigan yoki tushadigan katak raqib hujumida bo'lsa. En passant (yo'lda urish): raqib piyodasi birinchi yurishda 2 katak sakrab sizning piyodangiz yoniga tushsa, faqat DARHOL keyingi yurishda uni urib olishingiz mumkin."
      },
      {
        title:"2-bob. Durang qachon qayd etiladi?",
        text:"1) Pat — yurish navbati kelgan tomonda shoh ostida bo'lmasdan qonuniy yurish qolmasa; 2) Pozitsiyaning aynan bir xil tarzda 3 marta takrorlanishi; 3) Ketma-ket 50 yurishda na piyoda yursa, na dona urilsa; 4) Mat qo'yish uchun yetarli material qolmasa (masalan, faqat bitta ot yoki bitta fil)."
      }
    ],
    links:[
      {label:"♟️ Lichess Amaliyot", url:"https://lichess.org/practice"},
      {label:"📚 Uzchess.uz", url:"https://uzchess.uz/"}
    ]
  },
  {
    id:"grandmasters",
    author:"Tahliliy sharh & O'zbekiston Shaxmat Maktabi",
    title:"O'zbekiston shaxmat maktabi saboqlari (Konspekt)",
    desc:"Rustam Qosimjonov (2004-yil FIDE jahon chempioni), Nodirbek Abdusattorov va Javohir Sindarov yutuqlari hamda amaliy tavsiyalar.",
    chapters:[
      {
        title:"1-bob. Temur va Bobur yurtidan jahon shohsupasigacha",
        text:"O'zbekiston shaxmati jahon miqyosida yuksak nufuzga ega: 2004-yilda Rustam Qosimjonov FIDE jahon chempioni bo'lgan bo'lsa, 2021-yilda Nodirbek Abdusattorov rapid bo'yicha jahon chempioni unvonini qo'lga kiritdi va O'zbekiston terma jamoasi 2022-yilgi Jahon Shaxmat Olimpiadasida oltin medal oldi."
      },
      {
        title:"2-bob. Grossmeysterlardan 3 asosiy amaliy maslahat",
        text:"1) Vaqt nazoratini boshqaring — oddiy pozitsiyalarda uzoq o'ylab qolib seytnotga tushmang; 2) Hisob-kitob intizomi: har bir nomzod yurishga raqibning eng kuchli javobini birinchi bo'lib tekshiring; 3) Endshpil texnikasini oshiring — ko'pgina g'alabalar aynan 40-yurishdan keyin qo'lga kiritiladi."
      }
    ],
    links:[
      {label:"🏆 Uzchess.uz", url:"https://uzchess.uz/"},
      {label:"🏛️ Unilibrary.uz", url:"https://unilibrary.uz/"}
    ]
  }
];
