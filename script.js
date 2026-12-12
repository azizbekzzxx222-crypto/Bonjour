/**
 * SWEET HOUSE — Professional Shirinliklar Internet-Do'koni
 * 72 ta noyob shirinlik mahsuloti, internet rasmlari,
 * localStorage savatcha/sevimlilar/solishtirish, maxsus tort konstruktori va buyurtma tizimi.
 */

const SWEET_INTEGRATION_CONFIG = {
  backendConnected: false, // Server ishga tushganda true qiling
  apiEndpoint: "http://localhost:3000/api/orders",
  telegramBotToken: "",
  telegramChatId: ""
};

const CATEGORIES = [
  { id: "tortlar", name: "Tortlar", artType: "cake_choco" },
  { id: "pirojniylar", name: "Pirojniylar", artType: "eclair" },
  { id: "donutlar", name: "Donutlar", artType: "donut_pink" },
  { id: "pechenyelar", name: "Pechenyelar", artType: "cookie" },
  { id: "shokoladlar", name: "Shokoladlar", artType: "chocolate" },
  { id: "pishiriqlar", name: "Pishiriqlar", artType: "croissant" },
  { id: "maxsus", name: "Maxsus shirinliklar", artType: "choco_strawberry" }
];

const INTERNET_PHOTO_GALLERY = {
  cake_choco: [
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=600&q=80"
  ],
  cake_berry: [
    "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=600&q=80"
  ],
  cheesecake: [
    "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1524351199678-941a58a3df50?auto=format&fit=crop&w=600&q=80"
  ],
  eclair: [
    "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=80"
  ],
  cupcake: [
    "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=600&q=80"
  ],
  macaron: [
    "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=600&q=80"
  ],
  donut_pink: [
    "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=600&q=80"
  ],
  cookie: [
    "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80"
  ],
  chocolate: [
    "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=600&q=80"
  ],
  croissant: [
    "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80"
  ],
  choco_strawberry: [
    "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80"
  ],
  icecream: [
    "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=600&q=80"
  ]
};

function getInternetDessertImage(artType, variant = 0) {
  const list = INTERNET_PHOTO_GALLERY[artType] || INTERNET_PHOTO_GALLERY.cake_choco;
  return list[variant % list.length];
}

const RAW_SWEETS = [
  ["Shokoladli tort 'Belgiya Tungi'", "tortlar", 185000, 220000, "1.3 kg", "cake_choco", ["bestseller", "birthday"], "Qora Belgiya shokoladi, nam shokoladli biskvit va mayin shokolad ganashi.", "Belgiya shokoladi 70%, qaymoq 33%, sariyog', tuxum, kakao."],
  ["Klassik Asalli Medovik torti", "tortlar", 155000, 180000, "1.2 kg", "cake_choco", ["bestseller"], "Tog' gul asali bilan pishirilgan 10 qavatli yupqa korjlar va smetanali krem.", "Tabiiy asal, smetana 25%, sariyog', oliy navli un, tuxum."],
  ["Napoleon qarsildoq qaymoqli torti", "tortlar", 165000, 195000, "1.25 kg", "cheesecake", ["bestseller"], "Ko'p qavatli sariyog'li xamir va tabiiy Madagaskar vanilli zavarnoy krem.", "Sariyog' 82.5%, sut, tuxum sarig'i, tabiiy vanil, un."],
  ["Nyu-York klassik Cheesecake torti", "tortlar", 210000, 245000, "1.4 kg", "cheesecake", ["bestseller"], "Cremette pishlog'i asosidagi mayin pishirilgan chizkeyk va qarsildoq asos.", "Tvorogli pishloq Cremette, qaymoq, pechenye, sariyog', vanil."],
  ["Red Velvet (Qizil Baxmal) torti", "tortlar", 190000, 225000, "1.35 kg", "cake_berry", ["birthday", "bestseller"], "Baxmaldek mayin qizil biskvit va qor-oq krem-chiz qatlamlari.", "Tvorogli pishloq, qaymoq, kefir, kakao, tabiiy lavlagi bo'yog'i."],
  ["Italyancha Tiramisu torti", "tortlar", 195000, 230000, "1.2 kg", "cake_choco", ["new"], "Mascarpone pishlog'i, yangi damlangan espresso va savoyardi pechenyesi.", "Mascarpone, espresso qahva, tuxum, savoyardi, kakao."],
  ["Yozgi Mevali assorti torti", "tortlar", 175000, 205000, "1.3 kg", "cake_berry", ["birthday"], "Vanilli biskvit, yengil yogurtli krem hamda kivi, mango va rezavorlar.", "Yangi mevalar, qaymoq, yunon yogurti, tuxum, un."],
  ["Qulupnayli qaymoqli tort 'Strawberry Dream'", "tortlar", 195000, 230000, "1.35 kg", "cake_berry", ["birthday", "bestseller"], "Sarxil qulupnay bo'laklari, qulupnay konfisi va mayin qaymoqli krem.", "Yangi qulupnay, qaymoq 33%, mascarpone, vanilli biskvit."],
  ["Kinder Bueno shokoladli torti", "tortlar", 215000, 250000, "1.45 kg", "cake_choco", ["birthday", "new"], "Bolalar va kattalar sevimlisi — funduk kremli va Kinder shokoladli tort.", "Kinder shokoladlari, funduk pastasi, sutli shokolad, qaymoq."],
  ["Oreo krem-chiz torti", "tortlar", 180000, 210000, "1.3 kg", "cake_choco", ["birthday"], "Shokoladli korjlar, Oreo uvoqlari bilan boyitilgan oq krem va ganash.", "Oreo pechenyesi, tvorogli pishloq, qaymoq, shokolad."],
  ["Uch shokoladli Mousse torti", "tortlar", 225000, 260000, "1.3 kg", "cake_choco", ["gift", "new"], "Qora, sutli va oq Belgiya shokoladidan tayyorlangan uch qavatli nozik muss.", "Qora, sutli va oq Belgiya shokoladi, qaymoq 33%."],
  ["Yangi yil bayram torti 'Qishki Ertak'", "tortlar", 235000, 275000, "1.6 kg", "cake_berry", ["newyear", "gift"], "Mandarin, dolchin va zanjabil hidli bayramona bezatilgan Yangi yil torti.", "Mandarin, dolchin, krem-chiz, rozmarin va shokolad bezaklari."],
  ["Pistali va malinali mualliflik torti", "tortlar", 245000, 285000, "1.4 kg", "cake_berry", ["new", "gift"], "Eron pistasi pastasi va nordon-shirin malina konfisi uyg'unligi.", "Eron pistasi, yangi malina, mascarpone, qaymoq."],
  ["Karamelli Snickers torti", "tortlar", 195000, 225000, "1.4 kg", "cake_choco", ["bestseller"], "Qovurilgan yeryong'oq, uy karameli va shokoladli krem bilan to'yingan tort.", "Yeryong'oq, uy karameli, sutli shokolad, qaymoq."],

  ["Fransuzcha vanilli Ekler (4 dona)", "pirojniylar", 56000, 68000, "320 g", "eclair", ["bestseller"], "Choux xamiridan pishirilgan, ichi vanilli zavarnoy kremga to'la eklerlar.", "Sariyog', sut, tuxum, tabiiy vanil, oq shokolad glazuri."],
  ["Shokoladli va karamelli Eklerlar to'plami (4 dona)", "pirojniylar", 62000, 74000, "340 g", "eclair", ["new"], "2 ta quyuq shokoladli va 2 ta tuzli karamelli mualliflik eklerlari.", "Belgiya shokoladi, tuzli karamel, qaymoq, sariyog'."],
  ["Profiterol qaymoqli krem va shokolad bilan (6 dona)", "pirojniylar", 52000, 62000, "300 g", "cupcake", ["bestseller"], "Mayin qaymoq bilan to'ldirilgan va issiq shokolad quyilgan profiterollar.", "Qaymoq 33%, sariyog', tuxum, qora shokolad."],
  ["Qulupnayli va malinali Tartaletka (3 dona)", "pirojniylar", 58000, 68000, "330 g", "cupcake", ["new"], "Qarsildoq savatcha ichida mascarpone kremi va yangi rezavor mevalar.", "Mascarpone, qulupnay, malina, sariyog'li xamir."],
  ["Issiq shokoladli Brauni yong'oq bilan (2 bo'lak)", "pirojniylar", 44000, 52000, "260 g", "cheesecake", ["bestseller"], "Nam, quyuq shokoladli markazga ega amerika klassik braunisi.", "Qora shokolad 72%, grek yong'og'i, sariyog', kakao."],
  ["Red Velvet va Vanilli Kapkeyklar (4 dona)", "pirojniylar", 64000, 76000, "360 g", "cupcake", ["birthday"], "Yuqori krem-chiz shapkali va rezavor mevalar bilan bezatilgan kapkeyklar.", "Tvorogli pishloq, qaymoq, sariyog', vanil, mevalar."],
  ["Fransuzcha Makaronlar sovg'a qutisi (8 dona)", "pirojniylar", 88000, 105000, "200 g", "macaron", ["gift", "bestseller"], "Pista, malina, mango, shokolad va tuzli karamel ta'mli bodomli makaronlar.", "Bodom uni, tuxum oqi, shokolad ganashi, meva pyuresi."],
  ["Klassik shokoladli Kartoshka pirojniysi (4 dona)", "pirojniylar", 42000, 50000, "320 g", "eclair", [], "Kakao, quyultirilgan sut va sariyog'dan tayyorlangan sevimli bolalik ta'mi.", "Biskvit uvoqlari, sariyog', quyultirilgan sut, kakao."],
  ["Kremli 'Leningrad' pirojniysi (3 dona)", "pirojniylar", 48000, 56000, "330 g", "cheesecake", [], "Qarsildoq pesochniy korjlar va shokoladli-sariyog'li krem qatlamlari.", "Sariyog' 82.5%, kakao, murabbo, oliy navli un."],
  ["Malinali Chizkeyk bo'lagi (2 porsiya)", "pirojniylar", 54000, 64000, "300 g", "cheesecake", ["bestseller"], "Alohida qadoqlangan 2 ta katta chizkeyk bo'lagi malina sousi bilan.", "Cremette pishlog'i, malina pyuresi, qaymoq, pechenye."],

  ["Shokoladli glazurli Donut (3 dona)", "donutlar", 39000, 46000, "240 g", "donut_pink", ["bestseller"], "Yumshoq xamir va usti quyuq Belgiya shokoladi bilan qoplangan donutlar.", "Sut, sariyog', Belgiya shokoladi, shakar, xamirturush."],
  ["Qulupnayli pushti Donut (3 dona)", "donutlar", 39000, 46000, "240 g", "donut_pink", ["bestseller"], "Tabiiy qulupnay glazuri va rangli qandolat sepilmalari bilan bezatilgan.", "Qulupnay pyuresi, oq shokolad, sut, sariyog'."],
  ["Vanilli krem to'ldirilgan Donut (3 dona)", "donutlar", 42000, 49000, "270 g", "donut_pink", [], "Ichki qismi mayin vanilli krem bilan to'ldirilgan Boston krem donuti.", "Vanilli krem, shokolad glazuri, sutli xamir."],
  ["Tuzli Karamelli Donut (3 dona)", "donutlar", 44000, 52000, "255 g", "donut_pink", ["new"], "Oltin rangli uy karameli va qovurilgan yeryong'oq bo'laklari bilan.", "Uy karameli, yeryong'oq, qaymoq, sariyog'."],
  ["Oreo pechenyeli Donut (3 dona)", "donutlar", 45000, 54000, "260 g", "donut_pink", ["bestseller"], "Oq shokolad glazuri ustida maydalangan Oreo pechenyesi.", "Oreo pechenyesi, oq shokolad, sut, sariyog'."],
  ["Rangli bayramona Donutlar boksi (6 dona)", "donutlar", 75000, 89000, "480 g", "donut_pink", ["birthday", "gift"], "6 xil rang va ta'mdagi assorti donutlar bayramona qutida.", "Shokolad, qulupnay, banan, pista va karamel glazurlari."],
  ["Pistali shokoladli Donut (3 dona)", "donutlar", 48000, 56000, "255 g", "donut_pink", ["new"], "Eron pistasi glazuri va maydalangan pista yong'oqlari sepilgan donut.", "Pista pastasi, oq shokolad, maydalangan pista."],
  ["Dolchin va shakarli klassik Donut (4 dona)", "donutlar", 36000, 42000, "280 g", "donut_pink", [], "Issiq qahva bilan ideal ketadigan xushbo'y dolchinli donutlar.", "Seylon dolchini, shakar, sariyog', sut."],

  ["Shokolad tomchili yumshoq pechenye (6 dona)", "pechenyelar", 42000, 50000, "300 g", "cookie", ["bestseller"], "Tashi biroz qarsildoq, ichi yumshoq va yirik shokolad bo'lakli pechenye.", "Qora va sutli shokolad tomchilari, sariyog', jigarrang shakar."],
  ["Uy uslubidagi Oreo sendvich pechenyesi (6 dona)", "pechenyelar", 46000, 54000, "320 g", "cookie", ["bestseller"], "To'q kakao pechenyelari orasida vanilli krem-chiz qatlami.", "Qora kakao, tvorogli pishloq, sariyog', vanil."],
  ["Suli yormasi va mayizli foydali pechenye (8 dona)", "pechenyelar", 35000, 42000, "320 g", "cookie", [], "Suli yormasi, asal, yong'oq va sariq mayizdan tayyorlangan to'yimli pechenye.", "Suli yormasi, asal, grek yong'og'i, mayiz, sariyog'."],
  ["Grek yong'oqli va karamelli pechenye (6 dona)", "pechenyelar", 45000, 53000, "300 g", "cookie", ["new"], "Qovurilgan grek yong'og'i va yumshoq karamel bo'laklari bilan.", "Grek yong'og'i, karamel, sariyog', tuxum."],
  ["Vanilli qarsildoq sariyog'li pechenye (10 dona)", "pechenyelar", 38000, 45000, "300 g", "cookie", [], "Og'izda eriydigan klassik daniyacha sariyog'li pechenyelar.", "Sariyog' 82.5%, tabiiy vanil, shakar upasi, un."],
  ["Zanjabilli Yangi yil pryaniklari to'plami (6 dona)", "pechenyelar", 55000, 65000, "270 g", "cookie", ["newyear", "gift"], "Zanjabil, dolchin va asal ta'mli, oq glazir bilan bezatilgan pryaniklar.", "Zanjabil, dolchin, tabiiy asal, sariyog', shakar glazuri."],
  ["Pistali va oq shokoladli yumshoq pechenye (5 dona)", "pechenyelar", 52000, 62000, "280 g", "cookie", ["new"], "Yashil pista pastasi o'zakli va oq shokolad bo'lakli premium pechenye.", "Pista pastasi, oq Belgiya shokoladi, sariyog'."],
  ["Bodomli italyan Kantuchchi pechenyesi (250 g)", "pechenyelar", 44000, 52000, "250 g", "cookie", [], "Butun qovurilgan bodom va apelsin qobig'i qo'shilgan qarsildoq biskvit.", "Butun bodom, tuxum, apelsin sedrasi, un."],
  ["Kokosli mayin pechenye 'Kokosanka' (8 dona)", "pechenyelar", 42000, 50000, "280 g", "cookie", [], "Tabiiy kokos qirindisi va oq shokoladdan tayyorlangan xushbo'y pechenye.", "Kokos qirindisi, tuxum oqi, oq shokolad."],
  ["Sovg'a tunuka qutisidagi assorbi pechenye to'plami", "pechenyelar", 115000, 135000, "500 g", "cookie", ["gift", "newyear"], "5 xil eng sara pechenyelardan iborat hashamatli sovg'a qutisi.", "Sariyog'li, shokoladli, bodomli va kokosli pechenyelar."],

  ["Sutli Belgiya shokoladi plitkasi (150 g)", "shokoladlar", 45000, 52000, "150 g", "chocolate", ["bestseller"], "36% kakaoli, mayin sutli ta'mga ega qo'l mehnati shokoladi.", "Kakao moyi, quruq sut, kakao massasi, tabiiy vanil."],
  ["Qora achchiq shokolad 75% kakao (150 g)", "shokoladlar", 48000, 56000, "150 g", "chocolate", [], "Haqiqiy shokolad shinavandalari uchun to'yingan achchiq shokolad.", "Kakao massasi 75%, kakao moyi, qamish shakari."],
  ["Oq shokolad malina va pista bo'laklari bilan (150 g)", "shokoladlar", 52000, 60000, "150 g", "chocolate", ["new", "gift"], "Sublimatsiya qilingan qizil malina va Eron pistasi bezakli oq shokolad.", "Oq Belgiya shokoladi, quritilgan malina, pista."],
  ["Butun o'rmon yong'oqli (Funduk) sutli shokolad", "shokoladlar", 54000, 64000, "180 g", "chocolate", ["bestseller"], "Har bir bo'lakda qovurilgan butun funduk yong'oqlari.", "Sutli shokolad, qovurilgan funduk 30%, kakao moyi."],
  ["Qo'l mehnati shokoladli Trufellar (9 dona)", "shokoladlar", 89000, 105000, "180 g", "chocolate", ["gift", "bestseller"], "Qora ganashli, konyak-qahvali va kakao kukuniga belangan trufellar.", "Belgiya shokoladi, qaymoq 33%, sariyog', kakao."],
  ["Hashamatli shokoladli konfetlar qutisi (16 dona)", "shokoladlar", 145000, 175000, "280 g", "chocolate", ["gift", "newyear"], "Praline, karamel, pista va mevali nachinkali mualliflik konfetlari.", "Qora, sutli va oq shokolad, yong'oq pastalari."],
  ["Dubay shokoladi (Pista kremi va kataifi xamiri)", "shokoladlar", 95000, 115000, "200 g", "chocolate", ["new", "bestseller"], "Mashhur qarsildoq kataifi xamiri va Eron pistasi pastali shokolad.", "Belgiya sutli shokoladi, pista pastasi, kataifi."],
  ["Bodom va dengiz tuzli qora shokolad (150 g)", "shokoladlar", 50000, 58000, "150 g", "chocolate", [], "Qovurilgan bodom va yengil tuz kristallari bilan boyitilgan ta'm.", "Qora shokolad 70%, bodom, dengiz tuzi."],
  ["Bolalar uchun shokoladli figuralar to'plami", "shokoladlar", 68000, 80000, "160 g", "chocolate", ["birthday", "newyear"], "Ayiqcha va yulduzcha shaklidagi sof sutli shokoladlar.", "Sutli Belgiya shokoladi, oq shokolad bezagi."],
  ["Shokoladli medalyonlar yong'oq va quritilgan mevalar", "shokoladlar", 62000, 74000, "170 g", "chocolate", ["gift"], "Funduk, bodom, mayiz va o'rik qoqi bilan bezatilgan shokolad disklar.", "Qora va sutli shokolad, yong'oqlar, quritilgan mevalar."],

  ["Klassik fransuzcha sariyog'li Kruassan (2 dona)", "pishiriqlar", 32000, 38000, "180 g", "croissant", ["bestseller"], "27 qavatli qarsildoq xamir va 82.5% tabiiy sariyog' hidi.", "Sariyog' 82.5%, oliy navli un, sut, xamirturush."],
  ["Shokoladli Kruassan (Pain au Chocolat, 2 dona)", "pishiriqlar", 38000, 44000, "200 g", "croissant", ["bestseller"], "Ichida ikki qator erigan Belgiya shokoladi bo'lgan issiq kruassan.", "Sariyog'li xamir, qora Belgiya shokoladi."],
  ["Pistali krem bilan to'ldirilgan Kruassan", "pishiriqlar", 34000, 40000, "140 g", "croissant", ["new"], "Ichki qismi mayin pista kremi bilan to'ldirilgan mualliflik kruassani.", "Pista kremi, sariyog'li kruassan, maydalangan pista."],
  ["Sinabon dolchinli bulochka krem-chiz bilan (2 dona)", "pishiriqlar", 46000, 54000, "280 g", "croissant", ["bestseller"], "Seylon dolchini, jigarrang shakar va issiq tvorogli krem glazuri.", "Seylon dolchini, tvorogli pishloq, sariyog', sut."],
  ["Yong'oqli va karamelli Sinabon (2 dona)", "pishiriqlar", 52000, 62000, "300 g", "croissant", [], "Pekan yong'og'i va quyuq karamel sousi bilan qoplangan sinabon.", "Pekan yong'og'i, karamel, dolchin, krem-chiz."],
  ["Mayizli yumshoq sutli Bulochka (3 dona)", "pishiriqlar", 27000, 32000, "270 g", "croissant", [], "Ertalabki choy va qahva uchun mayin, xushbo'y mayizli bulochkalar.", "Sut, sariyog', sariq mayiz, vanilin, tuxum."],
  ["Sharqona asalli va yong'oqli Pahlava (4 bo'lak)", "pishiriqlar", 58000, 68000, "320 g", "cheesecake", ["bestseller", "gift"], "Ko'p qavatli yupqa xamir, grek yong'og'i va tabiiy gul asali.", "Grek yong'og'i, tabiiy asal, sariyog', un."],
  ["Qulupnayli biskvit Rulet qaymoqli krem bilan", "pishiriqlar", 65000, 76000, "450 g", "eclair", [], "Mayin vanilli biskvit ichida qaymoqli krem va yangi qulupnay bo'laklari.", "Tuxum, qaymoq, qulupnay, shakar upasi."],
  ["Shokoladli ponchik (Berliner) krem bilan (3 dona)", "pishiriqlar", 39000, 46000, "270 g", "donut_pink", [], "Shakar upasiga belangan, ichi shokoladli kremga to'la ponchiklar.", "Sutli xamir, shokoladli krem, shakar upasi."],
  ["Tvorogli klassik Vatrushka (3 dona)", "pishiriqlar", 33000, 39000, "300 g", "cupcake", [], "Yumshoq xamir o'rtasida vanilli tabiiy tvorog nachinkasi.", "Tabiiy tvorog, smetana, vanilin, sariyog'."],

  ["Shokoladli qulupnay sovg'a qutisi (12 dona)", "maxsus", 125000, 148000, "360 g", "choco_strawberry", ["gift", "bestseller"], "Sarxil yirik qulupnaylar sutli, oq va pushti Belgiya shokoladida.", "Yangi qulupnay, Belgiya shokoladi, kokos va yong'oq bezagi."],
  ["Shokoladli qulupnay va banan boksi (16 dona)", "maxsus", 155000, 185000, "480 g", "choco_strawberry", ["gift", "birthday"], "Tug'ilgan kun va romantik kechalar uchun hashamatli meva-shokolad to'plami.", "Qulupnay, banan, 3 xil Belgiya shokoladi."],
  ["Mevali vitaminli desert 'Tropic' (2 stakan)", "maxsus", 48000, 56000, "340 g", "icecream", ["new"], "Mango, kivi, qulupnay va yengil yogurt-qaymoqli muss.", "Mango, kivi, qulupnay, yunon yogurti, asal."],
  ["Tabiiy qaymoqli Muzqaymoq 'Plombir' (500 g)", "maxsus", 55000, 65000, "500 g", "icecream", ["bestseller"], "Haqiqiy qaymoq va tabiiy vanildan tayyorlangan uy muzqaymog'i.", "Qaymoq 33%, sut, tuxum sarig'i, tabiiy vanil."],
  ["Shokoladli va pistali Gelato muzqaymog'i (500 g)", "maxsus", 68000, 80000, "500 g", "icecream", ["new"], "Italyancha retsept bo'yicha quyuq shokolad va pista ta'mli muzqaymoq.", "Eron pistasi, qora shokolad, sut, qaymoq."],
  ["Qulupnayli quyuq Milkshake (400 ml)", "maxsus", 32000, 38000, "400 ml", "icecream", [], "Muzqaymoq, yangi qulupnay va sovuq sutdan tayyorlangan ichimlik.", "Plombir muzqaymog'i, qulupnay, sut, qaymoq."],
  ["Oreo shokoladli Milkshake (400 ml)", "maxsus", 35000, 42000, "400 ml", "icecream", ["bestseller"], "Shokoladli muzqaymoq, Oreo pechenyesi va qaymoqli shapka bilan.", "Shokoladli muzqaymoq, Oreo, sut, shokolad sousi."],
  ["Rezavorli tabiiy mevali Jelly (3 porsiya)", "maxsus", 36000, 42000, "390 g", "choco_strawberry", [], "Olcha, malina va qulupnay sharbatidan tayyorlangan yengil shaffof jele.", "Tabiiy meva sharbati, rezavorlar, jelatin, shakar."],
  ["Italyancha Panna Cotta malinali sous bilan (2 dona)", "maxsus", 54000, 64000, "300 g", "cupcake", ["bestseller"], "Vanilli qaymoqli nozik italyan deserti va nordon-shirin malina pyuresi.", "Qaymoq 33%, tabiiy vanil, yangi malina, shakar."],
  ["Yangi yil maxsus shirinliklar savatchasi 'VIP'", "maxsus", 340000, 395000, "1.8 kg", "choco_strawberry", ["newyear", "gift"], "Zanjabilli pryaniklar, trufellar, makaronlar va shokoladli qulupnay to'plami.", "Belgiya shokoladi, makaronlar, pryaniklar, qulupnay."]
];

const SWEETS_DB = RAW_SWEETS.map((item, index) => {
  const [name, category, price, oldPrice, weight, artType, tags, description, ingredients] = item;
  const discount = oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;
  const id = `SH-${2001 + index}`;
  return {
    id,
    name,
    category,
    price,
    oldPrice,
    discount,
    weight,
    rating: Number((4.6 + ((index * 3) % 5) * 0.1).toFixed(1)),
    reviews: 18 + ((index * 11) % 94),
    isNew: tags.includes("new"),
    isBestseller: tags.includes("bestseller"),
    isBirthday: tags.includes("birthday"),
    isGift: tags.includes("gift"),
    isNewYear: tags.includes("newyear"),
    description,
    ingredients,
    image: getInternetDessertImage(artType, index)
  };
});

let state = {
  currentView: "home",
  activeCategory: "all",
  searchQuery: "",
  minPrice: null,
  maxPrice: null,
  onlyDiscount: false,
  onlyBestseller: false,
  onlyNew: false,
  onlyBirthday: false,
  onlyGift: false,
  onlyNewYear: false,
  sortBy: "default",
  cart: JSON.parse(localStorage.getItem("sweethouse_cart") || "[]"),
  favorites: JSON.parse(localStorage.getItem("sweethouse_favorites") || "[]"),
  compare: JSON.parse(localStorage.getItem("sweethouse_compare") || "[]")
};

function saveState() {
  localStorage.setItem("sweethouse_cart", JSON.stringify(state.cart));
  localStorage.setItem("sweethouse_favorites", JSON.stringify(state.favorites));
  localStorage.setItem("sweethouse_compare", JSON.stringify(state.compare));
  updateBadges();
}

function formatPrice(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

function showToast(msg) {
  const box = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

window.handleSweetImgError = function(imgEl) {
  imgEl.onerror = null;
  imgEl.src = "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80";
};

function navigateTo(target) {
  document.getElementById("mainNav").classList.remove("open");

  document.querySelectorAll(".nav-link").forEach(a => {
    a.classList.toggle("active", a.dataset.nav === target);
  });

  document.querySelectorAll(".page-view").forEach(sec => sec.classList.remove("active"));

  const catIds = CATEGORIES.map(c => c.id);

  if (target === "home") {
    state.currentView = "home";
    document.getElementById("view-home").classList.add("active");
    renderHome();
  } else if (target === "all" || catIds.includes(target) || target === "discounts") {
    state.currentView = "catalog";
    document.getElementById("view-catalog").classList.add("active");

    if (target === "discounts") {
      state.activeCategory = "all";
      state.onlyDiscount = true;
      document.getElementById("chkDiscount").checked = true;
    } else {
      state.activeCategory = target;
      if (target !== "all") {
        state.onlyDiscount = false;
        document.getElementById("chkDiscount").checked = false;
      }
    }
    syncCategoryRadios();
    renderCatalog();
  } else if (target === "favorites") {
    state.currentView = "favorites";
    document.getElementById("view-favorites").classList.add("active");
    renderFavorites();
  } else if (target === "compare") {
    state.currentView = "compare";
    document.getElementById("view-compare").classList.add("active");
    renderCompare();
  } else if (target === "cart") {
    state.currentView = "cart";
    document.getElementById("view-cart").classList.add("active");
    renderCart();
  } else if (target === "checkout") {
    state.currentView = "checkout";
    document.getElementById("view-checkout").classList.add("active");
    if (state.cart.length === 0) {
      document.getElementById("includeCustomCake").checked = true;
      document.getElementById("customCakeFields").classList.remove("hidden");
    }
    renderCheckout();
  } else if (target === "about") {
    state.currentView = "about";
    document.getElementById("view-about").classList.add("active");
  } else if (target === "contact") {
    state.currentView = "contact";
    document.getElementById("view-contact").classList.add("active");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function filterSpecialTag(tag) {
  resetAllFilters(false);
  if (tag === "birthday") {
    state.onlyBirthday = true;
    document.getElementById("chkBirthday").checked = true;
  } else if (tag === "gift") {
    state.onlyGift = true;
    document.getElementById("chkGift").checked = true;
  } else if (tag === "newyear") {
    state.onlyNewYear = true;
    document.getElementById("chkNewYear").checked = true;
  }
  navigateTo("all");
  renderCatalog();
}

function openProductDetail(id) {
  const item = SWEETS_DB.find(p => p.id === id);
  if (!item) return;

  document.querySelectorAll(".page-view").forEach(sec => sec.classList.remove("active"));
  document.getElementById("view-detail").classList.add("active");
  document.getElementById("detailCrumbTitle").textContent = item.name;

  const isFav = state.favorites.includes(item.id);
  const isCmp = state.compare.includes(item.id);
  const catName = CATEGORIES.find(c => c.id === item.category)?.name || item.category;

  document.getElementById("productDetailCard").innerHTML = `
    <div class="detail-grid">
      <div class="detail-img-stage">
        <img src="${item.image}" alt="${item.name}" onerror="handleSweetImgError(this)" />
      </div>
      <div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
          <span class="weight-pill">${catName}</span>
          <span class="weight-pill">⚖️ ${item.weight}</span>
          <span class="rating-pill">⭐ ${item.rating} (${item.reviews} ta baho)</span>
          ${item.discount > 0 ? `<span class="badge-sale">-${item.discount}% CHEGIRMA</span>` : ""}
        </div>

        <h1 style="font-size:32px; margin-bottom:10px;">${item.name}</h1>
        <p style="color:#5d4037; font-size:15px; margin-bottom:14px;">${item.description}</p>

        <div class="product-ingredients" style="font-size:13px; padding:12px; margin-bottom:18px;">
          <strong>🥄 Tarkibi:</strong> ${item.ingredients}
        </div>

        <div style="background:#fff1f2; padding:16px; border-radius:12px; margin-bottom:18px;">
          ${item.oldPrice > item.price ? `<span class="old-price">${formatPrice(item.oldPrice)}</span>` : ""}
          <div style="font-size:28px; font-weight:800; color:#e11d48;">${formatPrice(item.price)}</div>
          <small style="color:#059669; font-weight:700;">✔ Har kuni yangi tayyorlanadi</small>
        </div>

        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn btn-primary btn-lg" onclick="addToCart('${item.id}')">🛍️ SAVATGA QO‘SHISH</button>
          <button class="btn btn-gold btn-lg" onclick="quickBuy('${item.id}')">⚡ Hoziroq buyurtma</button>
          <button class="btn btn-outline-choco" onclick="toggleFavorite('${item.id}'); openProductDetail('${item.id}')">
            ${isFav ? "💖 Sevimlilarda" : "🤍 Sevimlilarga"}
          </button>
          <button class="btn btn-outline-choco" onclick="toggleCompare('${item.id}'); openProductDetail('${item.id}')">
            ${isCmp ? "⚖️ Solishtirishda" : "⚖️ Solishtirish"}
          </button>
        </div>
      </div>
    </div>
  `;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function buildProductCard(p) {
  const isFav = state.favorites.includes(p.id);
  const isCmp = state.compare.includes(p.id);

  return `
    <article class="product-card">
      <div class="card-badges">
        ${p.discount > 0 ? `<span class="badge-sale">-${p.discount}%</span>` : ""}
        ${p.isNew ? `<span class="badge-new">YANGI</span>` : ""}
        ${p.isBestseller ? `<span class="badge-hit">XIT</span>` : ""}
      </div>

      <div class="card-floating-icons">
        <button class="circle-icon-btn ${isFav ? "fav-active" : ""}" onclick="toggleFavorite('${p.id}')" title="Sevimlilarga">
          ${isFav ? "💖" : "🤍"}
        </button>
        <button class="circle-icon-btn ${isCmp ? "cmp-active" : ""}" onclick="toggleCompare('${p.id}')" title="Solishtirish">
          ⚖️
        </button>
      </div>

      <div class="product-img-box" onclick="openProductDetail('${p.id}')">
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="handleSweetImgError(this)" />
      </div>

      <div class="product-content">
        <div class="product-top-meta">
          <span class="weight-pill">⚖️ ${p.weight}</span>
          <span class="rating-pill">⭐ ${p.rating} (${p.reviews})</span>
        </div>

        <h3 class="product-name" onclick="openProductDetail('${p.id}')">${p.name}</h3>
        <p class="product-desc">${p.description}</p>
        <div class="product-ingredients"><strong>Tarkibi:</strong> ${p.ingredients}</div>

        <div class="price-row">
          ${p.oldPrice > p.price ? `<span class="old-price">${formatPrice(p.oldPrice)}</span>` : ""}
          <span class="current-price">${formatPrice(p.price)}</span>
        </div>

        <div class="card-actions-row">
          <button class="btn btn-primary btn-sm" onclick="addToCart('${p.id}')">🛍️ SAVATGA QO‘SHISH</button>
          <button class="btn btn-outline-choco btn-sm" onclick="openProductDetail('${p.id}')">BATAFSIL KO‘RISH</button>
        </div>
      </div>
    </article>
  `;
}

function renderHome() {
  const heroItems = [SWEETS_DB[0], SWEETS_DB[4], SWEETS_DB[21], SWEETS_DB[62]];
  document.getElementById("heroCollageGrid").innerHTML = heroItems.map(p => `
    <div class="collage-card" onclick="openProductDetail('${p.id}')">
      <img src="${p.image}" alt="${p.name}" onerror="handleSweetImgError(this)" />
      <span>${p.name.split(" ").slice(0, 2).join(" ")}</span>
    </div>
  `).join("");

  document.getElementById("homeCategoriesGrid").innerHTML = CATEGORIES.map(cat => {
    const count = SWEETS_DB.filter(p => p.category === cat.id).length;
    const img = getInternetDessertImage(cat.artType, 0);
    return `
      <div class="cat-card" onclick="navigateTo('${cat.id}')">
        <div class="cat-img-circle"><img src="${img}" alt="${cat.name}" onerror="handleSweetImgError(this)" /></div>
        <h3>${cat.name}</h3>
        <span>${count} xil shirinlik</span>
      </div>
    `;
  }).join("");

  const discounted = SWEETS_DB.filter(p => p.discount > 0).slice(0, 8);
  document.getElementById("homeDiscountGrid").innerHTML = discounted.map(buildProductCard).join("");

  const newest = SWEETS_DB.filter(p => p.isNew || p.isBestseller).slice(0, 8);
  document.getElementById("homeNewGrid").innerHTML = newest.map(buildProductCard).join("");
}

function renderSidebarCategories() {
  const list = document.getElementById("sidebarCategoryList");
  list.innerHTML = `
    <label class="check-row">
      <input type="radio" name="sweetCat" value="all" ${state.activeCategory === "all" ? "checked" : ""} /> Barcha shirinliklar (${SWEETS_DB.length})
    </label>
  ` + CATEGORIES.map(c => {
    const cnt = SWEETS_DB.filter(p => p.category === c.id).length;
    return `
      <label class="check-row">
        <input type="radio" name="sweetCat" value="${c.id}" ${state.activeCategory === c.id ? "checked" : ""} /> ${c.name} (${cnt})
      </label>
    `;
  }).join("");

  list.querySelectorAll("input[name='sweetCat']").forEach(r => {
    r.addEventListener("change", (e) => {
      state.activeCategory = e.target.value;
      renderCatalog();
    });
  });
}

function syncCategoryRadios() {
  document.querySelectorAll("input[name='sweetCat']").forEach(r => {
    r.checked = r.value === state.activeCategory;
  });
}

function renderCatalog() {
  let list = [...SWEETS_DB];

  if (state.activeCategory !== "all") {
    list = list.filter(p => p.category === state.activeCategory);
  }

  if (state.searchQuery.trim() !== "") {
    const q = state.searchQuery.toLowerCase().trim();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.ingredients.toLowerCase().includes(q)
    );
  }

  if (state.minPrice !== null && !isNaN(state.minPrice)) {
    list = list.filter(p => p.price >= state.minPrice);
  }
  if (state.maxPrice !== null && !isNaN(state.maxPrice)) {
    list = list.filter(p => p.price <= state.maxPrice);
  }

  if (state.onlyDiscount) list = list.filter(p => p.discount > 0);
  if (state.onlyBestseller) list = list.filter(p => p.isBestseller);
  if (state.onlyNew) list = list.filter(p => p.isNew);
  if (state.onlyBirthday) list = list.filter(p => p.isBirthday);
  if (state.onlyGift) list = list.filter(p => p.isGift);
  if (state.onlyNewYear) list = list.filter(p => p.isNewYear);

  switch (state.sortBy) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "discount":
      list.sort((a, b) => b.discount - a.discount);
      break;
    case "bestseller":
      list.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
      break;
    case "newest":
      list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      break;
    case "rating":
      list.sort((a, b) => b.rating - a.rating);
      break;
  }

  let heading = "Barcha shirinliklar";
  if (state.onlyDiscount && state.activeCategory === "all") heading = "✨ Chegirmadagi shirinliklar";
  else if (state.activeCategory !== "all") heading = CATEGORIES.find(c => c.id === state.activeCategory)?.name || "Katalog";
  if (state.searchQuery.trim() !== "") heading = `Qidiruv: "${state.searchQuery}"`;

  document.getElementById("catalogHeading").textContent = heading;
  document.getElementById("catalogCount").textContent = list.length;

  const grid = document.getElementById("catalogProductsGrid");
  const empty = document.getElementById("emptyCatalogBox");

  if (list.length === 0) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
  } else {
    empty.classList.add("hidden");
    grid.innerHTML = list.map(buildProductCard).join("");
  }
}

function addToCart(id) {
  const item = SWEETS_DB.find(p => p.id === id);
  if (!item) return;

  const existing = state.cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
    showToast(`"${item.name}" soni oshirildi (${existing.qty} dona)`);
  } else {
    state.cart.push({ id, qty: 1 });
    showToast(`🛍️ "${item.name}" savatchaga qo'shildi`);
  }
  saveState();
  if (state.currentView === "cart") renderCart();
}

function quickBuy(id) {
  if (!state.cart.find(c => c.id === id)) {
    state.cart.push({ id, qty: 1 });
    saveState();
  }
  navigateTo("checkout");
}

function changeCartQty(id, delta) {
  const row = state.cart.find(c => c.id === id);
  if (!row) return;
  row.qty += delta;
  if (row.qty <= 0) {
    removeCartItem(id);
    return;
  }
  saveState();
  renderCart();
}

function removeCartItem(id) {
  state.cart = state.cart.filter(c => c.id !== id);
  saveState();
  renderCart();
  showToast("Shirinlik savatchadan olib tashlandi");
}

function toggleFavorite(id) {
  const idx = state.favorites.indexOf(id);
  if (idx > -1) {
    state.favorites.splice(idx, 1);
    showToast("Sevimlilardan olib tashlandi");
  } else {
    state.favorites.push(id);
    showToast("💖 Sevimlilar ro'yxatiga qo'shildi");
  }
  saveState();

  if (state.currentView === "home") renderHome();
  if (state.currentView === "catalog") renderCatalog();
  if (state.currentView === "favorites") renderFavorites();
}

function toggleCompare(id) {
  const idx = state.compare.indexOf(id);
  if (idx > -1) {
    state.compare.splice(idx, 1);
    showToast("Solishtirishdan olib tashlandi");
  } else {
    if (state.compare.length >= 4) {
      showToast("Maksimal 4 ta shirinlikni solishtirish mumkin!");
      return;
    }
    state.compare.push(id);
    showToast("⚖️ Solishtirish ro'yxatiga qo'shildi");
  }
  saveState();

  if (state.currentView === "home") renderHome();
  if (state.currentView === "catalog") renderCatalog();
  if (state.currentView === "compare") renderCompare();
}

function updateBadges() {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  const sum = state.cart.reduce((s, i) => {
    const p = SWEETS_DB.find(x => x.id === i.id);
    return s + (p ? p.price * i.qty : 0);
  }, 0);

  document.getElementById("cartCount").textContent = count;
  document.getElementById("headerCartTotal").textContent = formatPrice(sum);
  document.getElementById("favCount").textContent = state.favorites.length;
  document.getElementById("compareCount").textContent = state.compare.length;
}

function renderCart() {
  const layout = document.getElementById("cartLayout");
  const empty = document.getElementById("emptyCartBox");

  if (state.cart.length === 0) {
    layout.classList.add("hidden");
    empty.classList.remove("hidden");
    return;
  }

  layout.classList.remove("hidden");
  empty.classList.add("hidden");

  let subtotal = 0;
  let saved = 0;

  document.getElementById("cartItemsContainer").innerHTML = state.cart.map(c => {
    const p = SWEETS_DB.find(x => x.id === c.id);
    if (!p) return "";
    const rowSum = p.price * c.qty;
    subtotal += rowSum;
    saved += (p.oldPrice - p.price) * c.qty;

    return `
      <div class="cart-row">
        <img src="${p.image}" alt="${p.name}" onerror="handleSweetImgError(this)" />
        <div>
          <span class="weight-pill">${p.weight}</span>
          <h4 style="margin:4px 0; cursor:pointer;" onclick="openProductDetail('${p.id}')">${p.name}</h4>
          <small style="color:#795548;">${formatPrice(p.price)} / dona</small>
        </div>
        <div class="qty-box">
          <button onclick="changeCartQty('${p.id}', -1)">−</button>
          <span>${c.qty}</span>
          <button onclick="changeCartQty('${p.id}', 1)">+</button>
        </div>
        <div style="text-align:right;">
          <div style="font-weight:800; color:#e11d48;">${formatPrice(rowSum)}</div>
          <button class="btn-link-danger" onclick="removeCartItem('${p.id}')" style="margin-top:4px;">🗑 O'chirish</button>
        </div>
      </div>
    `;
  }).join("");

  const deliveryFee = subtotal >= 300000 ? 0 : 25000;
  const total = subtotal + deliveryFee;

  document.getElementById("cartSummaryContainer").innerHTML = `
    <h3 style="margin-bottom:14px;">Buyurtma hisobi</h3>
    <div class="sum-row"><span>Mahsulotlar:</span><strong>${formatPrice(subtotal)}</strong></div>
    ${saved > 0 ? `<div class="sum-row" style="color:#059669;"><span>Chegirma tejaldi:</span><strong>-${formatPrice(saved)}</strong></div>` : ""}
    <div class="sum-row"><span>Yetkazib berish:</span><strong>${deliveryFee === 0 ? "BEPUL (300 mingdan oshdi)" : formatPrice(deliveryFee)}</strong></div>
    <div class="sum-row sum-total"><span>Jami summa:</span><span>${formatPrice(total)}</span></div>
    <button class="btn btn-primary btn-lg btn-block" onclick="navigateTo('checkout')">Buyurtma berish →</button>
  `;
}

function renderFavorites() {
  const grid = document.getElementById("favoritesGrid");
  const empty = document.getElementById("emptyFavoritesBox");
  const items = SWEETS_DB.filter(p => state.favorites.includes(p.id));

  if (items.length === 0) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
  } else {
    empty.classList.add("hidden");
    grid.innerHTML = items.map(buildProductCard).join("");
  }
}

function renderCompare() {
  const wrap = document.getElementById("compareTableWrap");
  const empty = document.getElementById("emptyCompareBox");
  const items = SWEETS_DB.filter(p => state.compare.includes(p.id));

  if (items.length === 0) {
    wrap.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }

  empty.classList.add("hidden");
  wrap.innerHTML = `
    <table class="compare-table">
      <tr>
        <th>Shirinlik</th>
        ${items.map(p => `
          <td>
            <img src="${p.image}" alt="${p.name}" style="height:105px; object-fit:cover; border-radius:8px; margin:0 auto 8px;" onerror="handleSweetImgError(this)" />
            <strong style="display:block; margin-bottom:6px;">${p.name}</strong>
            <button class="btn-link-danger" onclick="toggleCompare('${p.id}')">✕ Olib tashlash</button>
          </td>
        `).join("")}
      </tr>
      <tr><th>Narxi</th>${items.map(p => `<td><strong style="color:#e11d48;">${formatPrice(p.price)}</strong></td>`).join("")}</tr>
      <tr><th>Og'irligi</th>${items.map(p => `<td>${p.weight}</td>`).join("")}</tr>
      <tr><th>Reyting</th>${items.map(p => `<td>⭐ ${p.rating} (${p.reviews} baho)</td>`).join("")}</tr>
      <tr><th>Tarkibi</th>${items.map(p => `<td>${p.ingredients}</td>`).join("")}</tr>
      <tr><th>Xarid</th>${items.map(p => `<td><button class="btn btn-primary btn-sm" onclick="addToCart('${p.id}')">🛍️ Savatga</button></td>`).join("")}</tr>
    </table>
  `;
}

function renderCheckout() {
  let subtotal = 0;
  const rows = state.cart.map(c => {
    const p = SWEETS_DB.find(x => x.id === c.id);
    if (!p) return "";
    const s = p.price * c.qty;
    subtotal += s;
    return `<div class="sum-row" style="border-bottom:1px solid #f5ebe0; padding-bottom:6px;"><span>${p.name} × ${c.qty}</span><strong>${formatPrice(s)}</strong></div>`;
  }).join("");

  let customCakeCost = 0;
  let customCakeLabel = "";
  if (document.getElementById("includeCustomCake").checked) {
    const [sizeText, priceStr] = document.getElementById("cakeSize").value.split("|");
    customCakeCost = parseInt(priceStr, 10) || 0;
    customCakeLabel = sizeText;
  }

  const combined = subtotal + customCakeCost;
  const deliveryFee = combined === 0 ? 0 : (combined >= 300000 ? 0 : 25000);
  const grandTotal = combined + deliveryFee;

  document.getElementById("checkoutSummaryCard").innerHTML = `
    <h3 style="margin-bottom:14px;">Buyurtma tarkibi</h3>
    ${rows || "<p style='font-size:13px; color:#795548; margin-bottom:10px;'>Savatchada tayyor mahsulot yo'q</p>"}
    ${customCakeCost > 0 ? `<div class="sum-row" style="color:#e11d48;"><span>🎂 Maxsus tort (${customCakeLabel}):</span><strong>${formatPrice(customCakeCost)}</strong></div>` : ""}
    <div class="sum-row" style="margin-top:10px;"><span>Yetkazib berish:</span><strong>${deliveryFee === 0 ? "BEPUL" : formatPrice(deliveryFee)}</strong></div>
    <div class="sum-row sum-total"><span>Umumiy summa:</span><span>${formatPrice(grandTotal)}</span></div>
  `;
}

async function handleCheckoutSubmit(e) {
  e.preventDefault();

  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const date = document.getElementById("deliveryDate").value;
  const time = document.getElementById("deliveryTime").value;
  const address = document.getElementById("custAddress").value.trim();
  const hasCustomCake = document.getElementById("includeCustomCake").checked;

  if (state.cart.length === 0 && !hasCustomCake) {
    showToast("Iltimos, kamida bitta shirinlik yoki maxsus tort tanlang!");
    return;
  }

  let subtotal = 0;
  const items = state.cart.map(c => {
    const p = SWEETS_DB.find(x => x.id === c.id);
    const total = p.price * c.qty;
    subtotal += total;
    return { name: p.name, qty: c.qty, total };
  });

  let customCake = null;
  let customCakePrice = 0;
  if (hasCustomCake) {
    const [sizeLabel, priceStr] = document.getElementById("cakeSize").value.split("|");
    customCakePrice = parseInt(priceStr, 10) || 0;
    customCake = {
      size: sizeLabel,
      flavor: document.getElementById("cakeFlavor").value,
      design: document.getElementById("cakeDesign").value,
      date: document.getElementById("cakeDate").value || date,
      inscription: document.getElementById("cakeInscription").value.trim() || "Yozuvsiz",
      price: customCakePrice
    };
  }

  const combined = subtotal + customCakePrice;
  const deliveryFee = combined >= 300000 ? 0 : 25000;
  const grandTotal = combined + deliveryFee;
  const orderCode = "SH-" + Math.floor(100000 + Math.random() * 900000);

  const tgText =
    `🍰 YANGI BUYURTMA #${orderCode}\n` +
    `👤 Mijoz: ${name}\n` +
    `📞 Tel: ${phone}\n` +
    `📅 Sana va vaqt: ${date} (${time})\n` +
    `📍 Manzil: ${address}\n` +
    (items.length ? `🛍️ Mahsulotlar:\n${items.map((i, idx) => `${idx + 1}. ${i.name} × ${i.qty} — ${formatPrice(i.total)}`).join("\n")}\n` : "") +
    (customCake ? `🎂 MAXSUS TORT:\n- O'lcham: ${customCake.size}\n- Ta'm: ${customCake.flavor}\n- Dizayn: ${customCake.design}\n- Sana: ${customCake.date}\n- Yozuv: "${customCake.inscription}" — ${formatPrice(customCake.price)}\n` : "") +
    `🚚 Yetkazish: ${deliveryFee === 0 ? "Bepul" : formatPrice(deliveryFee)}\n` +
    `💰 JAMI SUMMA: ${formatPrice(grandTotal)}`;

  let sentToServer = false;
  if (SWEET_INTEGRATION_CONFIG.backendConnected && SWEET_INTEGRATION_CONFIG.apiEndpoint) {
    try {
      const resp = await fetch(SWEET_INTEGRATION_CONFIG.apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderCode, name, phone, date, time, address, items, customCake, grandTotal })
      });
      sentToServer = resp.ok;
    } catch (err) {
      console.error("Server xatosi:", err);
    }
  }

  const history = JSON.parse(localStorage.getItem("sweethouse_orders") || "[]");
  history.push({ orderCode, name, phone, date, time, address, items, customCake, grandTotal, sentToServer });
  localStorage.setItem("sweethouse_orders", JSON.stringify(history));

  state.cart = [];
  saveState();

  document.getElementById("orderModalBody").innerHTML = `
    <div style="background:${sentToServer ? "#ecfdf5" : "#fef3c7"}; border:1px solid ${sentToServer ? "#10b981" : "#f59e0b"}; padding:12px; border-radius:10px; margin-bottom:14px; font-size:13px; color:${sentToServer ? "#065f46" : "#78350f"};">
      ${sentToServer
        ? "<strong>Yuborildi:</strong> Buyurtma backend server orqali Telegramga yuborildi."
        : "<strong>Eslatma:</strong> Hozircha server (Backend) yoki Telegram Bot ulanmaganligi sababli buyurtma avtomatik tarzda operator bazasiga yuborilmadi. Buyurtma cheki tayyorlandi — uni bir tugma bilan Telegramga yuborishingiz mumkin:"}
    </div>
    <h3 style="margin-bottom:8px;">Buyurtma cheki #${orderCode}</h3>
    <p style="font-size:13.5px;"><strong>Mijoz:</strong> ${name} (${phone})</p>
    <p style="font-size:13.5px;"><strong>Yetkazish:</strong> ${date}, ${time} — ${address}</p>
    <div style="background:#fdf8f5; padding:12px; border-radius:10px; margin:12px 0; font-size:13px;">
      ${items.map(i => `<div style="display:flex; justify-content:space-between; margin-bottom:4px;"><span>${i.name} × ${i.qty}</span><strong>${formatPrice(i.total)}</strong></div>`).join("")}
      ${customCake ? `<div style="margin-top:6px; padding-top:6px; border-top:1px dashed #fda4af; color:#e11d48;"><strong>🎂 Maxsus tort:</strong> ${customCake.size}, ${customCake.flavor} (Yozuv: "${customCake.inscription}") — ${formatPrice(customCake.price)}</div>` : ""}
      <hr style="margin:8px 0; border:none; border-top:1px solid #eadad2;" />
      <div style="display:flex; justify-content:space-between; font-size:15px;"><strong>Jami to'lov:</strong><strong style="color:#e11d48;">${formatPrice(grandTotal)}</strong></div>
    </div>
    <div style="display:flex; gap:10px; flex-wrap:wrap;">
      <a href="https://t.me/sweethouse_uz?text=${encodeURIComponent(tgText)}" target="_blank" rel="noopener" class="btn btn-primary" style="flex:1;">✈️ Telegramga yuborish</a>
      <button class="btn btn-choco" onclick="closeModalAndHome()">Yopish</button>
    </div>
  `;

  document.getElementById("orderModal").classList.remove("hidden");
}

function closeModalAndHome() {
  document.getElementById("orderModal").classList.add("hidden");
  document.getElementById("checkoutForm").reset();
  document.getElementById("customCakeFields").classList.add("hidden");
  navigateTo("home");
}

function resetAllFilters(shouldRender = true) {
  state.activeCategory = "all";
  state.searchQuery = "";
  state.minPrice = null;
  state.maxPrice = null;
  state.onlyDiscount = false;
  state.onlyBestseller = false;
  state.onlyNew = false;
  state.onlyBirthday = false;
  state.onlyGift = false;
  state.onlyNewYear = false;
  state.sortBy = "default";

  document.getElementById("globalSearchInput").value = "";
  document.getElementById("minPriceInput").value = "";
  document.getElementById("maxPriceInput").value = "";
  document.getElementById("chkDiscount").checked = false;
  document.getElementById("chkBestseller").checked = false;
  document.getElementById("chkNew").checked = false;
  document.getElementById("chkBirthday").checked = false;
  document.getElementById("chkGift").checked = false;
  document.getElementById("chkNewYear").checked = false;
  document.getElementById("sortSelect").value = "default";

  renderSidebarCategories();
  if (shouldRender) renderCatalog();
}

document.addEventListener("DOMContentLoaded", () => {
  document.body.addEventListener("click", (e) => {
    const nav = e.target.closest("[data-nav]");
    if (nav) {
      e.preventDefault();
      navigateTo(nav.dataset.nav);
    }
  });

  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("mainNav").classList.toggle("open");
  });

  document.getElementById("mobileFilterToggle").addEventListener("click", () => {
    document.getElementById("catalogSidebar").classList.toggle("open");
  });

  const searchInput = document.getElementById("globalSearchInput");
  document.getElementById("globalSearchBtn").addEventListener("click", () => {
    state.searchQuery = searchInput.value;
    if (state.currentView !== "catalog") navigateTo("all");
    else renderCatalog();
  });

  searchInput.addEventListener("keyup", (e) => {
    state.searchQuery = searchInput.value;
    if (e.key === "Enter" || state.currentView === "catalog") {
      if (state.currentView !== "catalog") navigateTo("all");
      else renderCatalog();
    }
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderCatalog();
  });

  document.getElementById("applyPriceBtn").addEventListener("click", () => {
    const minV = parseInt(document.getElementById("minPriceInput").value, 10);
    const maxV = parseInt(document.getElementById("maxPriceInput").value, 10);
    state.minPrice = isNaN(minV) ? null : minV;
    state.maxPrice = isNaN(maxV) ? null : maxV;
    renderCatalog();
  });

  const bindCheckbox = (id, key) => {
    document.getElementById(id).addEventListener("change", (e) => {
      state[key] = e.target.checked;
      renderCatalog();
    });
  };
  bindCheckbox("chkDiscount", "onlyDiscount");
  bindCheckbox("chkBestseller", "onlyBestseller");
  bindCheckbox("chkNew", "onlyNew");
  bindCheckbox("chkBirthday", "onlyBirthday");
  bindCheckbox("chkGift", "onlyGift");
  bindCheckbox("chkNewYear", "onlyNewYear");

  document.getElementById("resetFiltersBtn").addEventListener("click", () => resetAllFilters(true));
  document.getElementById("clearAllFiltersBtn").addEventListener("click", () => resetAllFilters(true));

  document.getElementById("clearCartBtn").addEventListener("click", () => {
    state.cart = [];
    saveState();
    renderCart();
    showToast("Savatcha tozalandi");
  });

  document.getElementById("clearFavoritesBtn").addEventListener("click", () => {
    state.favorites = [];
    saveState();
    renderFavorites();
    showToast("Sevimlilar ro'yxati tozalandi");
  });

  document.getElementById("clearCompareBtn").addEventListener("click", () => {
    state.compare = [];
    saveState();
    renderCompare();
    showToast("Solishtirish ro'yxati tozalandi");
  });

  document.getElementById("includeCustomCake").addEventListener("change", (e) => {
    document.getElementById("customCakeFields").classList.toggle("hidden", !e.target.checked);
    renderCheckout();
  });
  document.getElementById("cakeSize").addEventListener("change", renderCheckout);

  document.getElementById("checkoutForm").addEventListener("submit", handleCheckoutSubmit);
  document.getElementById("closeOrderModal").addEventListener("click", closeModalAndHome);

  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const n = document.getElementById("cName").value.trim();
    const p = document.getElementById("cPhone").value.trim();
    const m = document.getElementById("cMsg").value.trim();
    const text = `Assalomu alaykum! Ismim: ${n}, Tel: ${p}. Xabar: ${m}`;
    window.open(`https://t.me/sweethouse_uz?text=${encodeURIComponent(text)}`, "_blank");
    e.target.reset();
  });

  const today = new Date().toISOString().split("T")[0];
  document.getElementById("deliveryDate").value = today;
  document.getElementById("cakeDate").value = today;

  updateBadges();
  renderSidebarCategories();
  renderHome();
});