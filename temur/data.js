
// Amir Temur: 1370 — Buyuk Imperiya (Tarixiy ma'lumotlar bazasi)
window.TEMUR_DATA = {
  startYear: 1370,
  endYearAmir: 1405,

  // 1370-yilgacha bo'lgan qisqa tarixiy kirish
  introSlides: [
    {
      year: "1336–1360",
      title: "Chig‘atoy ulusidagi bo‘linish",
      text: "Movarounnahr tarqoq bekliklarga bo‘linib, Mo‘g‘uliston xonlari hujumlari va ichki nizolar avj olgan davr edi. Kesh hokimining o‘g‘li Temur yoshligidan jang san’atini egallab, elni birlashtirish yo‘lini qidirdi."
    },
    {
      year: "1361–1369",
      title: "Kuch to‘plash va kurashlar",
      text: "Amir Temur ko‘p sinovlardan o‘tdi, jangda yaralanib Sohibqiron sifatida yanada qat’iyatli bo‘ldi. U Balx va Kesh atrofida sodiq lashkar yig‘ib, Movarounnahrda tartib o‘rnatishga kirishdi."
    },
    {
      year: "1370",
      title: "Samarqand — Buyuk Imperiya poytaxti",
      text: "1370-yil Balxdagi g‘alabadan so‘ng Amir Temur Samarqandni poytaxt qildi. Endi sizning navbatingiz: Xorazm, Mo‘g‘uliston va ulkan raqiblar orasida Buyuk Imperiya quring!"
    }
  ],

  // Tarixiy davlatlar (1370-yil atrofida)
  factions: {
    temur: {
      id: "temur",
      name: "Temuriylar davlati",
      leader: "Amir Temur",
      color: "#1e9db8", // Feruza (Temur bayrog'i)
      accent: "#e6b84d", // Oltin 3 halqa
      isPlayer: true
    },
    xorazm: {
      id: "xorazm",
      name: "Xorazm (So‘fiylar sulolasi)",
      leader: "Husayn So‘fi",
      color: "#b85d1e",
      accent: "#f3c68f"
    },
    moguliston: {
      id: "moguliston",
      name: "Mo‘g‘uliston xonligi",
      leader: "Qamariddin",
      color: "#6b4c9a",
      accent: "#d1c1e8"
    },
    oltinorda: {
      id: "oltinorda",
      name: "Oltin O‘rda (Jo‘ji ulusi)",
      leader: "O‘rusxon / To‘xtamish",
      color: "#a83232",
      accent: "#f0a8a8"
    },
    kart: {
      id: "kart",
      name: "Xuroson (Kartlar davlati)",
      leader: "G‘iyosiddin Pir Ali",
      color: "#3f7d4c",
      accent: "#b5e0be"
    },
    muzaffar: {
      id: "muzaffar",
      name: "Eron (Muzaffariylar)",
      leader: "Shoh Shujo",
      color: "#b88a1e",
      accent: "#f5df98"
    },
    jaloyir: {
      id: "jaloyir",
      name: "Jaloyiriylar davlati",
      leader: "Shayx Uvays",
      color: "#2b5b84",
      accent: "#9ec5e6"
    },
    dehli: {
      id: "dehli",
      name: "Dehli sultonligi",
      leader: "Feruzshoh Tug‘luq",
      color: "#8c3b63",
      accent: "#e3b3ca"
    },
    usmonli: {
      id: "usmonli",
      name: "Usmonli bekligi",
      leader: "Murod I / Boyazid I",
      color: "#9e2a2b",
      accent: "#e09f3e"
    }
  },

  // Shaharlar (x/y: 0..1000 xarita koordinatalari, gurur: 1..100 taslim bo'lmaslik ehtimoli)
  cities: [
    // O'zbekiston hududidagi tarixiy shaharlar
    { id: "samarqand", name: "Samarqand", owner: "temur", x: 540, y: 420, isCapital: true, garrison: 2400, cavalry: 900, archers: 600, siege: 12, foodDays: 90, wall: 85, gurur: 100, terrain: "Voha", incomeGold: 120, incomeFood: 140 },
    { id: "kesh", name: "Kesh", owner: "temur", x: 530, y: 455, garrison: 1100, cavalry: 450, archers: 250, siege: 4, foodDays: 60, wall: 60, gurur: 95, terrain: "Tog‘oldi", incomeGold: 65, incomeFood: 90 },
    { id: "buxoro", name: "Buxoro", owner: "temur", x: 485, y: 420, garrison: 1500, cavalry: 500, archers: 350, siege: 6, foodDays: 75, wall: 75, gurur: 85, terrain: "Voha", incomeGold: 110, incomeFood: 100 },
    { id: "nasaf", name: "Nasaf", owner: "temur", x: 515, y: 465, garrison: 800, cavalry: 250, archers: 200, siege: 2, foodDays: 50, wall: 55, gurur: 80, terrain: "Dasht", incomeGold: 55, incomeFood: 85 },
    { id: "termiz", name: "Termiz", owner: "temur", x: 535, y: 505, garrison: 1000, cavalry: 350, archers: 300, siege: 3, foodDays: 65, wall: 68, gurur: 82, terrain: "Daryo bo‘yi", incomeGold: 70, incomeFood: 80 },
    { id: "shosh", name: "Shosh (Binkat)", owner: "moguliston", x: 590, y: 365, garrison: 1200, cavalry: 450, archers: 300, siege: 2, foodDays: 55, wall: 58, gurur: 72, terrain: "Tog‘oldi", incomeGold: 85, incomeFood: 90 },
    { id: "axsikent", name: "Axsikent", owner: "moguliston", x: 635, y: 385, garrison: 900, cavalry: 350, archers: 200, siege: 2, foodDays: 50, wall: 54, gurur: 76, terrain: "Voha", incomeGold: 70, incomeFood: 95 },
    { id: "andijon", name: "Andijon", owner: "moguliston", x: 660, y: 395, garrison: 1100, cavalry: 450, archers: 250, siege: 2, foodDays: 60, wall: 60, gurur: 84, terrain: "Tog‘oldi", incomeGold: 80, incomeFood: 110 },
    { id: "qoqon", name: "Xo‘qand", owner: "moguliston", x: 625, y: 405, garrison: 750, cavalry: 250, archers: 200, siege: 1, foodDays: 45, wall: 48, gurur: 65, terrain: "Voha", incomeGold: 60, incomeFood: 85 },
    { id: "margilon", name: "Marg‘ilon", owner: "moguliston", x: 645, y: 410, garrison: 700, cavalry: 200, archers: 200, siege: 1, foodDays: 45, wall: 46, gurur: 68, terrain: "Voha", incomeGold: 65, incomeFood: 80 },
    { id: "urganch", name: "Urganch (Gurganj)", owner: "xorazm", x: 405, y: 360, garrison: 2200, cavalry: 850, archers: 500, siege: 6, foodDays: 80, wall: 80, gurur: 96, terrain: "Cho‘l voha", incomeGold: 115, incomeFood: 95 },
    { id: "xiva", name: "Xiva", owner: "xorazm", x: 415, y: 390, garrison: 1100, cavalry: 350, archers: 300, siege: 2, foodDays: 60, wall: 64, gurur: 88, terrain: "Cho‘l voha", incomeGold: 75, incomeFood: 75 },
    { id: "kat", name: "Kat", owner: "xorazm", x: 430, y: 375, garrison: 850, cavalry: 300, archers: 200, siege: 1, foodDays: 45, wall: 52, gurur: 74, terrain: "Daryo bo‘yi", incomeGold: 55, incomeFood: 70 },

    // Qo'shni hududlar va tarixiy davlatlar shaharlari
    { id: "hirot", name: "Hirot", owner: "kart", x: 470, y: 530, garrison: 2000, cavalry: 650, archers: 550, siege: 5, foodDays: 85, wall: 78, gurur: 82, terrain: "Voha", incomeGold: 120, incomeFood: 110 },
    { id: "balx", name: "Balx", owner: "temur", x: 540, y: 530, garrison: 1300, cavalry: 500, archers: 350, siege: 4, foodDays: 65, wall: 65, gurur: 75, terrain: "Dasht", incomeGold: 80, incomeFood: 95 },
    { id: "olmalig", name: "Olmaliq (Mo‘g‘uliston)", owner: "moguliston", x: 715, y: 325, garrison: 1900, cavalry: 950, archers: 450, siege: 3, foodDays: 70, wall: 60, gurur: 90, terrain: "Dasht-tog‘", incomeGold: 95, incomeFood: 100 },
    { id: "saroy", name: "Saroy-Berka", owner: "oltinorda", x: 290, y: 240, garrison: 3400, cavalry: 1800, archers: 800, siege: 10, foodDays: 95, wall: 76, gurur: 94, terrain: "Dasht", incomeGold: 150, incomeFood: 130 },
    { id: "sheroz", name: "Sheroz", owner: "muzaffar", x: 350, y: 600, garrison: 2300, cavalry: 750, archers: 600, siege: 7, foodDays: 80, wall: 78, gurur: 86, terrain: "Tog‘oldi", incomeGold: 135, incomeFood: 105 },
    { id: "bagdod", name: "Bag‘dod", owner: "jaloyir", x: 255, y: 525, garrison: 2900, cavalry: 950, archers: 750, siege: 10, foodDays: 90, wall: 84, gurur: 92, terrain: "Daryo bo‘yi", incomeGold: 160, incomeFood: 120 },
    { id: "tabriz", name: "Tabriz", owner: "jaloyir", x: 245, y: 425, garrison: 2200, cavalry: 850, archers: 550, siege: 8, foodDays: 75, wall: 74, gurur: 80, terrain: "Tog‘li", incomeGold: 140, incomeFood: 95 },
    { id: "dehli", name: "Dehli", owner: "dehli", x: 695, y: 650, garrison: 4200, cavalry: 1400, archers: 1100, siege: 16, foodDays: 110, wall: 88, gurur: 93, terrain: "Tekislik", incomeGold: 220, incomeFood: 180 },
    { id: "anqara", name: "Anqara", owner: "usmonli", x: 135, y: 405, garrison: 3800, cavalry: 1350, archers: 950, siege: 14, foodDays: 95, wall: 82, gurur: 98, terrain: "Tog‘oldi", incomeGold: 175, incomeFood: 135 }
  ],

  // Qo'shin turlari
  units: [
    { id: "horse_archer", name: "Yengil otliq kamonchi", attack: 16, defense: 8, speed: 95, gold: 45, food: 25, desc: "Tezkor qanot hujumi va pistirma uchun ideal." },
    { id: "heavy_lancer", name: "Og‘ir otliq nayzador", attack: 26, defense: 18, speed: 70, gold: 75, food: 35, desc: "Dushman safini yorib o‘tuvchi zarba kuchi." },
    { id: "foot_archer", name: "Piyoda kamonchi", attack: 14, defense: 7, speed: 45, gold: 25, food: 15, desc: "Devor ustidan va orqa safdan o‘q yog‘diradi." },
    { id: "spearman", name: "Og‘ir piyoda nayzador", attack: 18, defense: 22, speed: 40, gold: 30, food: 20, desc: "Otliqlarga qarshi eng mustahkam mudofaa." },
    { id: "war_elephant", name: "Jangovar fil", attack: 48, defense: 38, speed: 30, gold: 180, food: 90, desc: "Dushman ruhiyatini tushiruvchi kuchli vosita." },
    { id: "trebuchet", name: "Manjaniq (Qamal quroli)", attack: 55, defense: 6, speed: 20, gold: 130, food: 30, desc: "Qal’a devorlarini buzish uchun maxsus qurol." }
  ],

  // "Generals" uslubidagi baza binolari
  buildings: [
    { id: "farm", name: "Chorvachilik va dala", costGold: 80, costWood: 40, desc: "Oziq-ovqat va oddiy xalq ishlab chiqaradi (+35/kun).", bonusFood: 35 },
    { id: "market", name: "Karvon bozori", costGold: 110, costWood: 50, desc: "Savdo karvonlaridan oltin olib keladi (+40/kun).", bonusGold: 40 },
    { id: "stable", name: "Otliqlar maydoni", costGold: 150, costWood: 80, desc: "Yengil kamonchi va og‘ir nayzador otliqlarni chiqaradi." },
    { id: "barracks", name: "Piyodalar kazarmasi", costGold: 120, costWood: 70, desc: "Piyoda kamonchi va nayzadorlarni yetishtiradi." },
    { id: "workshop", name: "Qamal ustaxonasi", costGold: 180, costWood: 120, desc: "Manjaniq va devorbuzar qurollarni yasaydi." },
    { id: "tower", name: "Mudofaa minorasi", costGold: 95, costWood: 65, desc: "Baza atrofini dushman hujumidan himoya qiladi." }
  ],

  // Askarlar va voqealar uchun o'zbekcha nutq iboralari
  voiceLines: {
    select: "Buyrug‘ingizni kutaman, Amir!",
    move: "Yo‘lga chiqdik! Olg‘a!",
    attack: "Hujumga! Temuriylar bayrog‘i baland ko‘tarilsin!",
    build: "Bino qurilishi boshlandi.",
    spySent: "Sohibxabar yashirincha yo‘lga chiqdi.",
    envoySent: "Elchi tinchlik taklifi bilan jo‘natildi.",
    cityCaptured: "Shahar egallandi! Imperiya kengaymoqda!",
    defeat: "Qo‘shin chekinishga majbur bo‘ldi, Amir..."
  },

  // 1405-yilgi gibrid yakun vorislari
  dynastyEras: [
    { year: 1405, ruler: "Shohruh Mirzo", title: "Barqarorlik va ilm-fan davri", bonus: "Savdo va diplomatik kelishuvlar +25% samarali." },
    { year: 1447, ruler: "Mirzo Ulug‘bek", title: "Yulduzlar va ma’rifat davri", bonus: "Madrasa, observatoriya va shahar daromadi +35%." }
  ]
};
