const booksData = [
  {
    id: 1,
    title: "Atom odatlar",
    author: "Jeyms Klir",
    category: "Psixologiya",
    price: 119000,
    oldPrice: 145000,
    rating: 4.9,
    pages: 320,
    year: 2018,
    lang: "O'zbek / Ingliz",
    badge: "Bestseller",
    tone: "#1C2A3A",
    image: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg?default=false",
    description: "Har kuni atigi 1% yaxshilanish orqali foydali odatlarni shakllantirish, zararli odatlardan voz kechish va katta natijalarga erishish tizimi."
  },
  {
    id: 2,
    title: "Diqqat (Deep Work)",
    author: "Kel Nyuport",
    category: "Psixologiya",
    price: 108000,
    oldPrice: 132000,
    rating: 4.8,
    pages: 304,
    year: 2016,
    lang: "O'zbek tili",
    badge: "Top 10",
    tone: "#152635",
    image: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg?default=false",
    description: "Chalg'ituvchi raqamli dunyoda chuqur diqqatni saqlash va murakkab vazifalarni yuqori sifatda bajarish qoidalari."
  },
  {
    id: 3,
    title: "Tez va sekin fikrlash",
    author: "Daniel Kaneman",
    category: "Psixologiya",
    price: 142000,
    oldPrice: 170000,
    rating: 4.9,
    pages: 512,
    year: 2013,
    lang: "O'zbek / Rus",
    badge: "Nobel",
    tone: "#2E241E",
    image: "https://covers.openlibrary.org/b/isbn/9780374533557-L.jpg?default=false",
    description: "Inson miyasining ikki fikrlash tizimi, qaror qabul qilishdagi kognitiv xatolar va mantiqiy tafakkur haqida fundamental asar."
  },
  {
    id: 4,
    title: "Ikigai",
    author: "Ektor Garsiya",
    category: "Psixologiya",
    price: 94000,
    oldPrice: 115000,
    rating: 4.7,
    pages: 208,
    year: 2017,
    lang: "O'zbek tili",
    badge: "Yapon siri",
    tone: "#163542",
    image: "https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg?default=false",
    description: "Yaponiyaning uzoq umr ko'ruvchi insonlari tajribasiga asoslangan baxtli, mazmunli va muvozanatli hayot falsafasi."
  },
  {
    id: 5,
    title: "Pul psixologiyasi",
    author: "Morgan Hauzel",
    category: "Biznes",
    price: 112000,
    oldPrice: 138000,
    rating: 4.9,
    pages: 256,
    year: 2020,
    lang: "O'zbek tili",
    badge: "Bestseller",
    tone: "#1A2E26",
    image: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg?default=false",
    description: "Boylik, sarmoya va moliyaviy qarorlar ortidagi insoniy xulq-atvor haqida 19 ta hayotiy va o'tkir saboq."
  },
  {
    id: 6,
    title: "Boy ota, kambag'al ota",
    author: "Robert Kiyosaki",
    category: "Biznes",
    price: 98000,
    oldPrice: 120000,
    rating: 4.8,
    pages: 336,
    year: 2017,
    lang: "O'zbek tili",
    badge: "Top 10",
    tone: "#2C1B38",
    image: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg?default=false",
    description: "Moliyaviy savodxonlik, aktiv va passivlar o'rtasidagi farq hamda pulni o'zingiz uchun ishlatish tamoyillari."
  },
  {
    id: 7,
    title: "Noldan birga",
    author: "Piter Til",
    category: "Biznes",
    price: 115000,
    oldPrice: 140000,
    rating: 4.8,
    pages: 224,
    year: 2014,
    lang: "O'zbek / Ingliz",
    badge: "Startap",
    tone: "#12263A",
    image: "https://covers.openlibrary.org/b/isbn/9780804139298-L.jpg?default=false",
    description: "Raqobatdan qochish, noyob texnologik startap yaratish va kelajakni bugundan qurish bo'yicha strategik qo'llanma."
  },
  {
    id: 8,
    title: "Muvaffaqiyatli insonlarning 7 ko'nikmasi",
    author: "Stiven Kovi",
    category: "Biznes",
    price: 128000,
    oldPrice: 155000,
    rating: 4.9,
    pages: 464,
    year: 2020,
    lang: "O'zbek tili",
    badge: "Yubiley",
    tone: "#2F1E1A",
    image: "https://covers.openlibrary.org/b/isbn/9781982137274-L.jpg?default=false",
    description: "Shaxsiy yetakchilik, samarali hamkorlik va ichki barqarorlikni rivojlantiruvchi jahon biznes klassikasi."
  },
  {
    id: 9,
    title: "Jinoyat va jazo",
    author: "Fyodor Dostoyevskiy",
    category: "Badiiy",
    price: 109000,
    oldPrice: 135000,
    rating: 5.0,
    pages: 671,
    year: 2014,
    lang: "O'zbek / Rus",
    badge: "Deluxe",
    tone: "#2C1818",
    image: "https://covers.openlibrary.org/b/isbn/9780143107637-L.jpg?default=false",
    description: "Rodion Raskolnikovning ichki ruhiy iztiroblari, vijdon azobi va inson tabiatining chuqur qatlamlarini ochib beruvchi roman."
  },
  {
    id: 10,
    title: "Urush va tinchlik",
    author: "Lev Tolstoy",
    category: "Badiiy",
    price: 148000,
    oldPrice: 180000,
    rating: 5.0,
    pages: 1225,
    year: 2008,
    lang: "O'zbek / Rus",
    badge: "Epik roman",
    tone: "#1F2633",
    image: "https://covers.openlibrary.org/b/isbn/9781400079988-L.jpg?default=false",
    description: "Tarixiy burilishlar fonida inson taqdiri, muhabbat, sadoqat va hayot ma'nosini tasvirlovchi jahon adabiyoti durdonasi."
  },
  {
    id: 11,
    title: "Alkimyogar",
    author: "Paulo Koelo",
    category: "Badiiy",
    price: 89000,
    oldPrice: 110000,
    rating: 4.8,
    pages: 208,
    year: 2014,
    lang: "O'zbek tili",
    badge: "25 yillik",
    tone: "#452715",
    image: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg?default=false",
    description: "O'z orzusi va taqdiri izidan sahro bo'ylab safarga chiqqan cho'pon Santyagoning ruhiy kashfiyotlar qissasi."
  },
  {
    id: 12,
    title: "Buyuk Getsbi",
    author: "Frensis Skott Fitsjerald",
    category: "Badiiy",
    price: 84000,
    oldPrice: 102000,
    rating: 4.8,
    pages: 180,
    year: 2004,
    lang: "O'zbek / Ingliz",
    badge: "Klassika",
    tone: "#111B33",
    image: "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg?default=false",
    description: "Hashamat, orzu, muhabbat va 1920-yillar Amerika jamiyatining yorqin hamda fojiali manzarasi."
  },
  {
    id: 13,
    title: "Tom Soyerning sarguzashtlari",
    author: "Mark Tven",
    category: "Badiiy",
    price: 76000,
    oldPrice: 95000,
    rating: 4.8,
    pages: 274,
    year: 2008,
    lang: "O'zbek tili",
    badge: "Sarguzasht",
    tone: "#1E3026",
    image: "https://covers.openlibrary.org/b/isbn/9780141321103-L.jpg?default=false",
    description: "Missisipi daryosi bo'yida ulg'aygan zukko bola Tom Soyerning do'stlik, jasorat va kashfiyotlarga to'la sarguzashtlari."
  },
  {
    id: 14,
    title: "Sherlok Xolms sarguzashtlari",
    author: "Artur Konan Doyl",
    category: "Badiiy",
    price: 86000,
    oldPrice: 105000,
    rating: 4.9,
    pages: 352,
    year: 2009,
    lang: "O'zbek tili",
    badge: "Detektiv",
    tone: "#1C1F2A",
    image: "https://covers.openlibrary.org/b/isbn/9780141329390-L.jpg?default=false",
    description: "Afsonaviy izquvar Sherlok Xolms va doktor Vatsonning eng murakkab sirli jinoyatlarni fosh etish tarixi."
  },
  {
    id: 15,
    title: "Kichkina shahzoda",
    author: "Antuan de Sent-Ekzyuperi",
    category: "Badiiy",
    price: 72000,
    oldPrice: 89000,
    rating: 5.0,
    pages: 112,
    year: 2000,
    lang: "O'zbek tili",
    badge: "Sevimli",
    tone: "#182C3C",
    image: "https://covers.openlibrary.org/b/isbn/9780156012195-L.jpg?default=false",
    description: "Do'stlik, mas'uliyat va kattalar unutib qo'ygan eng muhim hayotiy haqiqatlar haqidagi abadiy falsafiy ertak."
  },
  {
    id: 16,
    title: "Robinzon Kruzo",
    author: "Daniel Defo",
    category: "Badiiy",
    price: 79000,
    oldPrice: 98000,
    rating: 4.8,
    pages: 320,
    year: 2008,
    lang: "O'zbek tili",
    badge: "Klassika",
    tone: "#2C2418",
    image: "https://covers.openlibrary.org/b/isbn/9780141321028-L.jpg?default=false",
    description: "Kimsasiz orolda 28 yil yashab, iroda va aql kuchi bilan tabiat sinovlarini yenggan dengizchining mashhur sarguzashti."
  },
  {
    id: 17,
    title: "Toza kod (Clean Code)",
    author: "Robert S. Martin",
    category: "Texnologiya",
    price: 175000,
    oldPrice: 210000,
    rating: 4.9,
    pages: 464,
    year: 2008,
    lang: "Ingliz / Rus",
    badge: "Senior tanlov",
    tone: "#142230",
    image: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg?default=false",
    description: "Professional dasturchilar uchun o'qilishi oson, barqaror va kengaytiriladigan dasturiy kod yozish san'ati."
  },
  {
    id: 18,
    title: "Pragmatik dasturchi",
    author: "Devid Tomas, Endryu Xant",
    category: "Texnologiya",
    price: 184000,
    oldPrice: 220000,
    rating: 4.9,
    pages: 352,
    year: 2019,
    lang: "Ingliz / Rus",
    badge: "20 yillik",
    tone: "#291E1A",
    image: "https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg?default=false",
    description: "Oddiy kod yozuvchidan tizimli muhandislik ustasigacha bo'lgan amaliy yo'l va zamonaviy dasturlash tamoyillari."
  },
  {
    id: 19,
    title: "Algoritmlar grokingi",
    author: "Aditya Bxargava",
    category: "Texnologiya",
    price: 162000,
    oldPrice: 195000,
    rating: 4.9,
    pages: 256,
    year: 2016,
    lang: "O'zbek / Rus",
    badge: "Illyustrativ",
    tone: "#1C2438",
    image: "https://covers.openlibrary.org/b/isbn/9781617292231-L.jpg?default=false",
    description: "Murakkab algoritmlar va ma'lumotlar tuzilmasini yuzlab tushunarli chizmalar orqali oson o'rgatuvchi qo'llanma."
  },
  {
    id: 20,
    title: "Ma'lumotlar tizimi dizayni",
    author: "Martin Kleppman",
    category: "Texnologiya",
    price: 215000,
    oldPrice: 255000,
    rating: 5.0,
    pages: 616,
    year: 2017,
    lang: "Ingliz / Rus",
    badge: "Arxitektura",
    tone: "#2A1B24",
    image: "https://covers.openlibrary.org/b/isbn/9781449373320-L.jpg?default=false",
    description: "Katta yuklamali zamonaviy ilovalar, ma'lumotlar bazalari va taqsimlangan tizimlarni loyihalash bo'yicha eng nufuzli kitob."
  },
  {
    id: 21,
    title: "1984",
    author: "Jorj Oruell",
    category: "Falsafa",
    price: 92000,
    oldPrice: 115000,
    rating: 4.9,
    pages: 328,
    year: 2008,
    lang: "O'zbek tili",
    badge: "Antiutopiya",
    tone: "#331416",
    image: "https://covers.openlibrary.org/b/isbn/9780141036144-L.jpg?default=false",
    description: "Erkin fikr, haqiqat va totalitar nazorat o'rtasidagi keskin kurashni tasvirlovchi XX asrning eng ta'sirli romani."
  },
  {
    id: 22,
    title: "Sapiens: Insoniyat tarixi",
    author: "Yuval Noy Xarari",
    category: "Falsafa",
    price: 136000,
    oldPrice: 165000,
    rating: 4.9,
    pages: 464,
    year: 2015,
    lang: "O'zbek / Ingliz",
    badge: "Global hit",
    tone: "#2B211C",
    image: "https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg?default=false",
    description: "Insoniyatning ibtidoiy davrdan zamonaviy sun'iy intellekt asrigacha bosib o'tgan hayratlanarli evolyutsiyasi."
  },
  {
    id: 23,
    title: "O'z-o'ziga (Meditations)",
    author: "Mark Avreliy",
    category: "Falsafa",
    price: 96000,
    oldPrice: 118000,
    rating: 4.9,
    pages: 254,
    year: 2003,
    lang: "O'zbek / Ingliz",
    badge: "Stoitsizm",
    tone: "#24211B",
    image: "https://covers.openlibrary.org/b/isbn/9780812968255-L.jpg?default=false",
    description: "Rim imperatori Mark Avreliyning ichki xotirjamlik, burch va hayotiy matonat haqidagi shaxsiy falsafiy bitiklari."
  },
  {
    id: 24,
    title: "Inson ma'no izlab",
    author: "Viktor Frankl",
    category: "Falsafa",
    price: 94000,
    oldPrice: 115000,
    rating: 5.0,
    pages: 184,
    year: 2006,
    lang: "O'zbek tili",
    badge: "Ruhiy kuch",
    tone: "#1C232B",
    image: "https://covers.openlibrary.org/b/isbn/9780807014271-L.jpg?default=false",
    description: "Eng og'ir sinovlarda ham yashash ma'nosini saqlab qolish va ruhiy erkinlikni topish haqida unutilmas asar."
  }
];

const bundlesData = [
  {
    id: 101,
    num: "01",
    title: "Rivojlanish va Moliya To'plami",
    save: "22% TEJAM",
    price: 256000,
    oldPrice: 329000,
    image: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg?default=false",
    description: "Zamonaviy odatlar va moliyaviy erkinlik bo'yicha eng kuchli uchta bestseller bitta sovg'abop to'plamda.",
    items: ["Atom odatlar — Jeyms Klir", "Pul psixologiyasi — Morgan Hauzel", "Boy ota, kambag'al ota — Robert Kiyosaki"]
  },
  {
    id: 102,
    num: "02",
    title: "Jahon Klassikasi Oltin To'plami",
    save: "25% TEJAM",
    price: 262000,
    oldPrice: 349000,
    image: "https://covers.openlibrary.org/b/isbn/9780143107637-L.jpg?default=false",
    description: "Har bir shaxsiy kutubxonada bo'lishi shart bo'lgan uchta buyuk falsafiy va badiiy shoh asar.",
    items: ["Jinoyat va jazo — Fyodor Dostoyevskiy", "Urush va tinchlik — Lev Tolstoy", "1984 — Jorj Oruell"]
  },
  {
    id: 103,
    num: "03",
    title: "Senior Dasturchi Kutubxonasi",
    save: "20% TEJAM",
    price: 416000,
    oldPrice: 521000,
    image: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg?default=false",
    description: "Toza kod, algoritmik fikrlash va zamonaviy dasturiy muhandislik uchun uchta fundamental qo'llanma.",
    items: ["Toza kod (Clean Code) — Robert S. Martin", "Pragmatik dasturchi — D. Tomas, E. Xant", "Algoritmlar grokingi — Aditya Bxargava"]
  }
];

const authorsData = [
  {
    name: "Fyodor Dostoyevskiy",
    years: "1821 – 1881",
    genre: "Psixologik Roman",
    booksCount: 15,
    bio: "Inson ruhiyati va falsafiy iztiroblarini teran tahlil qilgan buyuk rus yozuvchisi, 'Jinoyat va jazo' muallifi.",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Vasily_Perov_-_%D0%9F%D0%BE%D1%80%D1%82%D1%80%D0%B5%D1%82_%D0%A4.%D0%9C.%D0%94%D0%BE%D1%81%D1%82%D0%BE%D0%B5%D0%B2%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_-_Google_Art_Project.jpg?width=400"
  },
  {
    name: "Lev Tolstoy",
    years: "1828 – 1910",
    genre: "Jahon Klassikasi",
    booksCount: 18,
    bio: "'Urush va tinchlik' hamda 'Anna Karenina' kabi monumental asarlari bilan jahon adabiyotini boyitgan mutafakkir.",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/L.N.Tolstoy_Prokudin-Gorsky.jpg?width=400"
  },
  {
    name: "Mark Tven",
    years: "1835 – 1910",
    genre: "Sarguzasht va Satira",
    booksCount: 28,
    bio: "Amerika adabiyotining otasi sanalgan yozuvchi, 'Tom Soyerning sarguzashtlari' asari ijodkori.",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Mark_Twain_by_AF_Bradley.jpg?width=400"
  },
  {
    name: "Artur Konan Doyl",
    years: "1859 – 1930",
    genre: "Detektiv Adabiyot",
    booksCount: 22,
    bio: "Afsonaviy izquvar Sherlok Xolms obrazini yaratgan va dunyo detektiv adabiyotiga asos solgan britaniyalik adib.",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Conan_doyle.jpg?width=400"
  },
  {
    name: "Jorj Oruell",
    years: "1903 – 1950",
    genre: "Falsafa va Antiutopiya",
    booksCount: 9,
    bio: "'1984' va 'Molxona' asarlari orqali jamiyat, erkinlik va haqiqat masalalarini o'tkir qalamga olgan yozuvchi.",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/George_Orwell_press_photo.jpg?width=400"
  },
  {
    name: "Robert Kiyosaki",
    years: "1947 – hozirgacha",
    genre: "Biznes va Moliya",
    booksCount: 26,
    bio: "Dunyo bo'ylab 40 milliondan ortiq nusxada sotilgan 'Boy ota, kambag'al ota' kitobining muallifi va tadbirkor.",
    photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Robert_Kiyosaki_by_Gage_Skidmore_2.jpg?width=400"
  }
];

const reviewsData = [
  {
    name: "Javohir Tursunov",
    role: "Senior Dasturchi, Toshkent",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80",
    text: "Robert Martinning 'Toza kod' va 'Pragmatik dasturchi' kitoblarini buyurtma qildim. Bosma sifati mutlaqo yangi va juda chiroyli qadoqlangan ekan."
  },
  {
    name: "Dilnoza Islomova",
    role: "Filolog talaba, Samarqand",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&q=80",
    text: "Dostoyevskiyning 'Jinoyat va jazo' romani atigi bir kunda yetib keldi. Qattiq muqova va oppoq sifatli qog'ozda o'qish juda maroqli."
  },
  {
    name: "Bekzod Nurmatov",
    role: "Tadbirkor, Namangan",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
    text: "'Atom odatlar' va 'Pul psixologiyasi' to'plamini oldim. MUTOLAA10 promo-kodi bilan qo'shimcha 10% chegirma ham ishladi!"
  },
  {
    name: "Malika Ergasheva",
    role: "UI/UX Dizayner, Buxoro",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80",
    text: "Jorj Oruellning '1984' va 'Sapiens' kitoblarini birga oldim. Yangi nashr muqovalari shaxsiy kutubxonamga juda yarashdi."
  },
  {
    name: "Farrux Qodirov",
    role: "Adabiyot o'qituvchisi, Farg'ona",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=240&q=80",
    text: "O'quvchilarim uchun Mark Tven, Daniel Defo va Artur Konan Doyl asarlaridan buyurtma berdik. Tezkor xizmat uchun rahmat."
  },
  {
    name: "Shahnoza Olimova",
    role: "Marketolog, Toshkent",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80",
    text: "Lev Tolstoyning 'Urush va tinchlik' nashri hamda 'Alkimyogar' kitoblari juda tez yetib keldi. Sayt dizayni va tanlov zo'r."
  }
];

let cart = [];
let wishlist = [];
let activeCategory = "all";
let searchQuery = "";
let sortMode = "default";
let discountRate = 0;
let currentReviewIndex = 0;
let reviewTimer = null;
let catalogLoadingTimer = null;

const preloader = document.getElementById("preloader");
const loaderBar = document.getElementById("loader-bar");
const loaderPercent = document.getElementById("loader-percent");
const loaderStatus = document.getElementById("loader-status");
const header = document.getElementById("header");
const scrollProgressBar = document.getElementById("scroll-progress-bar");
const heroGiantWrap = document.getElementById("hero-giant-wrap");
const heroBookLayer = document.getElementById("hero-book-layer");
const heroGlow = document.getElementById("hero-glow");
const heroLeftCover = document.getElementById("hero-left-cover");
const heroCenterCover = document.getElementById("hero-center-cover");
const heroRightCover = document.getElementById("hero-right-cover");
const kineticTrack = document.getElementById("kinetic-track");

const navMenu = document.getElementById("nav-menu");
const menuToggle = document.getElementById("menu-toggle");
const menuIcon = document.getElementById("menu-icon");
const navLinks = document.querySelectorAll(".nav-link");
const dropdownTriggers = document.querySelectorAll(".dropdown-trigger");
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const siteFavicon = document.getElementById("site-favicon");

const spotlightTitle = document.getElementById("spotlight-title");
const spotlightAuthor = document.getElementById("spotlight-author");
const spotlightPrice = document.getElementById("spotlight-price");
const spotlightRating = document.getElementById("spotlight-rating");
const spotlightBuyBtn = document.getElementById("spotlight-buy-btn");
const heroGenreTabs = document.getElementById("hero-genre-tabs");

const booksShelf = document.getElementById("books-shelf");
const catalogCountLabel = document.getElementById("catalog-count-label");
const bundlesRows = document.getElementById("bundles-rows");
const emptyState = document.getElementById("empty-state");
const searchInput = document.getElementById("search-input");
const searchClear = document.getElementById("search-clear");
const sortSelect = document.getElementById("sort-select");
const categoryFilters = document.getElementById("category-filters");
const resetFiltersBtn = document.getElementById("reset-filters-btn");

const authorsGallery = document.getElementById("authors-gallery");
const reviewsEditorial = document.getElementById("reviews-editorial");
const reviewThumbs = document.getElementById("review-thumbs");
const reviewPrev = document.getElementById("review-prev");
const reviewNext = document.getElementById("review-next");

const drawerBackdrop = document.getElementById("drawer-backdrop");
const cartDrawer = document.getElementById("cart-drawer");
const cartOpenBtn = document.getElementById("cart-open-btn");
const cartCloseBtn = document.getElementById("cart-close-btn");
const cartItemsBox = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartSubtotalEl = document.getElementById("cart-subtotal");
const cartDiscountEl = document.getElementById("cart-discount");
const cartTotalEl = document.getElementById("cart-total");
const promoInput = document.getElementById("promo-input");
const promoApplyBtn = document.getElementById("promo-apply-btn");

const wishlistDrawer = document.getElementById("wishlist-drawer");
const wishlistOpenBtn = document.getElementById("wishlist-open-btn");
const wishlistCloseBtn = document.getElementById("wishlist-close-btn");
const wishlistItemsBox = document.getElementById("wishlist-items");
const wishlistCountEl = document.getElementById("wishlist-count");

const moodOpenBtn = document.getElementById("mood-open-btn");
const moodModal = document.getElementById("mood-modal");
const moodModalClose = document.getElementById("mood-modal-close");
const moodOptions = document.getElementById("mood-options");
const moodResult = document.getElementById("mood-result");

const quickModal = document.getElementById("quick-modal");
const quickModalClose = document.getElementById("quick-modal-close");
const quickModalContent = document.getElementById("quick-modal-content");

const checkoutModal = document.getElementById("checkout-modal");
const checkoutOpenBtn = document.getElementById("checkout-open-btn");
const checkoutModalClose = document.getElementById("checkout-modal-close");
const checkoutFormWrap = document.getElementById("checkout-form-wrap");
const checkoutForm = document.getElementById("checkout-form");
const checkoutSuccess = document.getElementById("checkout-success");
const checkoutFinalAmount = document.getElementById("checkout-final-amount");
const orderConfirmText = document.getElementById("order-confirm-text");
const checkoutDoneBtn = document.getElementById("checkout-done-btn");

const newsletterForm = document.getElementById("newsletter-form");
const newsletterEmail = document.getElementById("newsletter-email");
const scrollTopBtn = document.getElementById("scroll-top-btn");
const toastContainer = document.getElementById("toast-container");

function updateFavicon(isLight) {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, 64, 64);

  const mainColor = isLight ? "#8C5430" : "#E8C391";
  const accentColor = isLight ? "#C58958" : "#FFF1D6";

  ctx.strokeStyle = mainColor;
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.moveTo(8, 18);
  ctx.quadraticCurveTo(21, 13, 32, 22);
  ctx.quadraticCurveTo(43, 13, 56, 18);
  ctx.lineTo(56, 48);
  ctx.quadraticCurveTo(43, 43, 32, 52);
  ctx.quadraticCurveTo(21, 43, 8, 48);
  ctx.closePath();
  ctx.stroke();

  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(32, 22);
  ctx.lineTo(32, 52);
  ctx.stroke();

  ctx.fillStyle = accentColor;
  ctx.beginPath();
  ctx.arc(32, 11, 4, 0, Math.PI * 2);
  ctx.fill();

  siteFavicon.href = canvas.toDataURL("image/png");
}

function createPristineCover(titleText, authorText, baseTone, isSquare) {
  const canvas = document.createElement("canvas");
  canvas.width = isSquare ? 320 : 340;
  canvas.height = isSquare ? 320 : 510;
  const ctx = canvas.getContext("2d");

  const tone = baseTone || "#1B2333";
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, tone);
  grad.addColorStop(1, "#090C11");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (isSquare) {
    ctx.strokeStyle = "#D4A373";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(160, 160, 126, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#E8C391";
    ctx.font = "bold 96px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(titleText.slice(0, 1).toUpperCase(), 160, 166);
    return canvas.toDataURL("image/png");
  }

  ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
  ctx.fillRect(0, 0, 22, canvas.height);

  ctx.strokeStyle = "rgba(212, 163, 115, 0.72)";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

  ctx.strokeStyle = "rgba(212, 163, 115, 0.3)";
  ctx.lineWidth = 1;
  ctx.strokeRect(32, 32, canvas.width - 64, canvas.height - 64);

  ctx.fillStyle = "#D4A373";
  ctx.font = "600 13px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("MUTOLAA EDITION", canvas.width / 2, 74);

  ctx.fillStyle = "#F5EFE6";
  ctx.font = "bold 30px Georgia, serif";
  const words = titleText.split(" ");
  let line = "";
  const lines = [];
  for (const word of words) {
    const testLine = line ? line + " " + word : word;
    if (ctx.measureText(testLine).width > 235 && line) {
      lines.push(line);
      line = word;
    } else {
      line = testLine;
    }
  }
  if (line) {
    lines.push(line);
  }

  let startY = 215 - (lines.length - 1) * 20;
  for (const l of lines) {
    ctx.fillText(l, canvas.width / 2, startY);
    startY += 40;
  }

  ctx.strokeStyle = "#D4A373";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(125, startY + 12);
  ctx.lineTo(215, startY + 12);
  ctx.stroke();

  ctx.fillStyle = "#E8C391";
  ctx.font = "500 17px sans-serif";
  ctx.fillText(authorText, canvas.width / 2, 430);

  return canvas.toDataURL("image/png");
}

function bindImageGuard(imgEl, titleText, subtitleText, tone, isSquare) {
  function applyFallback() {
    if (imgEl.dataset.fallbackApplied) {
      return;
    }
    imgEl.dataset.fallbackApplied = "true";
    imgEl.src = createPristineCover(titleText, subtitleText, tone, isSquare);
  }

  imgEl.addEventListener("error", applyFallback);

  if (!isSquare) {
    imgEl.addEventListener("load", function () {
      if (imgEl.dataset.fallbackApplied) {
        return;
      }
      const w = imgEl.naturalWidth;
      const h = imgEl.naturalHeight;
      const ratio = h > 0 ? w / h : 0;
      if (w < 130 || h < 190 || ratio < 0.5 || ratio > 0.85) {
        applyFallback();
      }
    });
  }
}

function formatPrice(num) {
  const str = String(Math.round(num));
  let result = "";
  let count = 0;

  for (let i = str.length - 1; i >= 0; i--) {
    result = str[i] + result;
    count++;
    if (count % 3 === 0 && i !== 0) {
      result = " " + result;
    }
  }
  return result + " so'm";
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  toastContainer.appendChild(toast);

  setTimeout(function () {
    toast.remove();
  }, 3000);
}

function runPreloader() {
  preloader.classList.remove("fade-out");
  document.body.classList.add("no-scroll");

  let progress = 0;
  const interval = setInterval(function () {
    progress += Math.floor(Math.random() * 11) + 6;

    if (progress >= 100) {
      progress = 100;
      loaderBar.style.width = "100%";
      loaderPercent.textContent = "100%";
      loaderStatus.textContent = "Kutubxona eshiklari ochilmoqda...";
      clearInterval(interval);

      setTimeout(function () {
        preloader.classList.add("fade-out");
        document.body.classList.remove("no-scroll");
        handleScrollEffects();
      }, 340);
    } else {
      loaderBar.style.width = progress + "%";
      loaderPercent.textContent = progress + "%";

      if (progress < 34) {
        loaderStatus.textContent = "24 ta original nashr yuklanmoqda...";
      } else if (progress < 68) {
        loaderStatus.textContent = "Ochiq javonlar tayyorlanmoqda...";
      } else {
        loaderStatus.textContent = "Deyarli tayyor...";
      }
    }
  }, 80);
}

function updateHeroSpotlight(bookId) {
  const book = booksData.find(function (b) {
    return b.id === bookId;
  });
  if (!book) {
    return;
  }

  spotlightTitle.textContent = book.title;
  spotlightAuthor.textContent = book.author;
  spotlightPrice.textContent = formatPrice(book.price);
  spotlightRating.textContent = book.rating.toFixed(1) + " ★";
  spotlightBuyBtn.dataset.id = book.id;

  delete heroCenterCover.dataset.fallbackApplied;
  heroCenterCover.src = book.image;
  heroCenterCover.alt = book.title;
}

function renderMoodBook(categoryName) {
  const matches = booksData.filter(function (b) {
    return b.category === categoryName;
  });
  const chosen = matches[Math.floor(Math.random() * matches.length)] || booksData[0];

  moodResult.innerHTML =
    '<img src="' + chosen.image + '" alt="' + chosen.title + '">' +
    "<div>" +
      '<span class="section-eyebrow">' + chosen.category + "</span>" +
      "<h4>" + chosen.title + "</h4>" +
      '<p class="book-edition-author">' + chosen.author + " • " + chosen.rating.toFixed(1) + " ★</p>" +
      '<p class="author-bio">' + chosen.description + "</p>" +
      '<div class="book-edition-footer">' +
        "<strong>" + formatPrice(chosen.price) + "</strong>" +
        '<button class="btn btn-gold btn-sm" type="button" data-mood-buy="' + chosen.id + '">Savatga qo\'shish</button>' +
      "</div>" +
    "</div>";

  bindImageGuard(moodResult.querySelector("img"), chosen.title, chosen.author, chosen.tone, false);
}

function showCatalogSkeleton() {
  clearTimeout(catalogLoadingTimer);
  emptyState.classList.add("hidden");
  booksShelf.innerHTML = "";

  for (let i = 0; i < 4; i++) {
    const sk = document.createElement("div");
    sk.className = "shelf-skeleton";
    sk.innerHTML =
      '<div class="skeleton-bar sk-book"></div>' +
      '<div class="skeleton-bar sk-title"></div>' +
      '<div class="skeleton-bar sk-sub"></div>';
    booksShelf.appendChild(sk);
  }

  catalogLoadingTimer = setTimeout(function () {
    renderBooks();
  }, 220);
}

function getFilteredBooks() {
  const query = searchQuery.toLowerCase().trim();

  let list = booksData.filter(function (book) {
    const matchesCategory = activeCategory === "all" || book.category === activeCategory;
    const matchesSearch =
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  switch (sortMode) {
    case "price-asc":
      list.sort(function (a, b) {
        return a.price - b.price;
      });
      break;
    case "price-desc":
      list.sort(function (a, b) {
        return b.price - a.price;
      });
      break;
    case "rating":
      list.sort(function (a, b) {
        return b.rating - a.rating;
      });
      break;
    default:
      break;
  }

  return list;
}

function renderBooks() {
  const filtered = getFilteredBooks();
  booksShelf.innerHTML = "";
  catalogCountLabel.textContent = filtered.length + " ta kitob";

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  for (const book of filtered) {
    const isLiked = wishlist.includes(book.id);
    const item = document.createElement("article");
    item.className = "book-edition reveal-item";

    item.innerHTML =
      '<div class="book-stage">' +
        '<span class="book-tag-flag">' + book.badge + "</span>" +
        '<div class="book-float-tools">' +
          '<button class="tool-circle ' + (isLiked ? "active" : "") + '" type="button" data-action="wishlist" data-id="' + book.id + '" aria-label="Sevimlilarga">' +
            '<i class="' + (isLiked ? "ri-heart-3-fill" : "ri-heart-3-line") + '"></i>' +
          "</button>" +
          '<button class="tool-circle" type="button" data-action="quick-view" data-id="' + book.id + '" aria-label="Tezkor ko\'rish">' +
            '<i class="ri-eye-line"></i>' +
          "</button>" +
        "</div>" +
        '<div class="book-3d-wrap">' +
          '<img src="' + book.image + '" alt="' + book.title + '">' +
        "</div>" +
      "</div>" +
      '<div class="book-meta-row">' +
        "<span>" + book.category + "</span>" +
        '<span class="book-rating-inline"><i class="ri-star-fill"></i> ' + book.rating.toFixed(1) + "</span>" +
      "</div>" +
      '<h3 class="book-edition-title">' + book.title + "</h3>" +
      '<p class="book-edition-author">' + book.author + "</p>" +
      '<div class="book-edition-footer">' +
        '<div class="price-stack">' +
          '<span class="price-current">' + formatPrice(book.price) + "</span>" +
          '<span class="price-old">' + formatPrice(book.oldPrice) + "</span>" +
        "</div>" +
        '<button class="text-gold-btn" type="button" data-action="add-cart" data-id="' + book.id + '">' +
          '<span>Savatga</span>' +
          '<i class="ri-add-line"></i>' +
        "</button>" +
      "</div>";

    const coverImg = item.querySelector(".book-3d-wrap img");
    bindImageGuard(coverImg, book.title, book.author, book.tone, false);
    booksShelf.appendChild(item);
  }

  revealVisibleItems();
}

function renderAuthors() {
  authorsGallery.innerHTML = "";

  for (const author of authorsData) {
    const entry = document.createElement("article");
    entry.className = "author-entry reveal-item";

    entry.innerHTML =
      '<div class="author-portrait-head">' +
        '<div class="author-arch-frame">' +
          '<img src="' + author.photo + '" alt="' + author.name + '">' +
        "</div>" +
        '<div class="author-heading">' +
          "<h3>" + author.name + "</h3>" +
          '<span class="author-years">' + author.years + "</span>" +
          '<span class="author-genre-label">' + author.genre + "</span>" +
        "</div>" +
      "</div>" +
      '<p class="author-bio">' + author.bio + "</p>" +
      '<div class="author-action-row">' +
        "<span>" + author.booksCount + " ta mashhur asar</span>" +
        '<button class="text-gold-btn" type="button" data-author="' + author.name + '">' +
          '<span>Asarlarini ko\'rish</span>' +
          '<i class="ri-arrow-right-up-line"></i>' +
        "</button>" +
      "</div>";

    const authorImg = entry.querySelector(".author-arch-frame img");
    bindImageGuard(authorImg, author.name, author.genre, "#1E2430", true);
    authorsGallery.appendChild(entry);
  }
}

function renderBundles() {
  bundlesRows.innerHTML = "";

  for (const bundle of bundlesData) {
    let listHtml = "";
    for (const item of bundle.items) {
      listHtml += '<li><i class="ri-check-line"></i><span>' + item + "</span></li>";
    }

    const strip = document.createElement("article");
    strip.className = "bundle-strip reveal-item";
    strip.innerHTML =
      '<div class="bundle-index">' + bundle.num + "</div>" +
      '<div class="bundle-main">' +
        '<span class="bundle-save-tag">' + bundle.save + "</span>" +
        "<h3>" + bundle.title + "</h3>" +
        "<p>" + bundle.description + "</p>" +
      "</div>" +
      '<ul class="bundle-items-list">' + listHtml + "</ul>" +
      '<div class="bundle-cta-col">' +
        '<div class="price-stack">' +
          '<span class="price-current">' + formatPrice(bundle.price) + "</span>" +
          '<span class="price-old">' + formatPrice(bundle.oldPrice) + "</span>" +
        "</div>" +
        '<button class="btn btn-gold btn-sm" type="button" data-bundle-id="' + bundle.id + '">Olish</button>' +
      "</div>";

    bundlesRows.appendChild(strip);
  }
}

function renderReviews() {
  const item = reviewsData[currentReviewIndex];

  reviewsEditorial.innerHTML =
    '<i class="ri-double-quotes-l quote-icon-mark"></i>' +
    '<p class="editorial-quote-text">"' + item.text + '"</p>' +
    '<div class="editorial-reviewer">' +
      '<div class="reviewer-photo">' +
        '<img src="' + item.photo + '" alt="' + item.name + '">' +
      "</div>" +
      "<div>" +
        "<h4>" + item.name + "</h4>" +
        "<span>" + item.role + "</span>" +
      "</div>" +
    "</div>";

  bindImageGuard(reviewsEditorial.querySelector(".reviewer-photo img"), item.name, item.role, "#1C2430", true);

  reviewThumbs.innerHTML = "";
  for (let i = 0; i < reviewsData.length; i++) {
    const rev = reviewsData[i];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "thumb-btn" + (i === currentReviewIndex ? " active" : "");
    btn.dataset.index = i;
    btn.innerHTML = '<img src="' + rev.photo + '" alt="' + rev.name + '">';
    bindImageGuard(btn.querySelector("img"), rev.name, rev.role, "#1C2430", true);
    reviewThumbs.appendChild(btn);
  }
}

function startReviewAutoplay() {
  clearInterval(reviewTimer);
  reviewTimer = setInterval(function () {
    currentReviewIndex = (currentReviewIndex + 1) % reviewsData.length;
    renderReviews();
  }, 5000);
}

function findProductById(productId) {
  let product = booksData.find(function (b) {
    return b.id === productId;
  });
  if (!product) {
    product = bundlesData.find(function (b) {
      return b.id === productId;
    });
  }
  return product;
}

function addToCart(productId) {
  const product = findProductById(productId);
  if (!product) {
    return;
  }

  const existing = cart.find(function (item) {
    return item.id === productId;
  });

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      tone: product.tone || "#1B2333",
      qty: 1
    });
  }

  renderCart();
  showToast('"' + product.title + '" savatchaga qo\'shildi');
}

function calculateCartTotals() {
  let subtotal = 0;
  let totalItems = 0;

  for (const item of cart) {
    subtotal += item.price * item.qty;
    totalItems += item.qty;
  }

  const discount = Math.round(subtotal * discountRate);
  const total = subtotal - discount;

  return {
    subtotal: subtotal,
    discount: discount,
    total: total,
    totalItems: totalItems
  };
}

function renderCart() {
  const totals = calculateCartTotals();
  cartCountEl.textContent = totals.totalItems;
  cartSubtotalEl.textContent = formatPrice(totals.subtotal);
  cartDiscountEl.textContent = "- " + formatPrice(totals.discount);
  cartTotalEl.textContent = formatPrice(totals.total);

  cartItemsBox.innerHTML = "";

  if (cart.length === 0) {
    cartItemsBox.innerHTML = '<div class="drawer-empty"><p>Savatchangiz hozircha bo\'sh</p></div>';
    return;
  }

  for (const item of cart) {
    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML =
      '<img src="' + item.image + '" alt="' + item.title + '">' +
      '<div class="cart-row-info">' +
        "<h4>" + item.title + "</h4>" +
        "<span>" + formatPrice(item.price) + "</span>" +
        '<div class="cart-controls">' +
          '<div class="qty-box">' +
            '<button class="qty-btn" type="button" data-action="dec" data-id="' + item.id + '">-</button>' +
            "<strong>" + item.qty + "</strong>" +
            '<button class="qty-btn" type="button" data-action="inc" data-id="' + item.id + '">+</button>' +
          "</div>" +
          '<button class="remove-btn" type="button" data-action="remove" data-id="' + item.id + '">O\'chirish</button>' +
        "</div>" +
      "</div>";

    bindImageGuard(row.querySelector("img"), item.title, "MUTOLAA", item.tone, false);
    cartItemsBox.appendChild(row);
  }
}

function toggleWishlist(bookId) {
  const index = wishlist.indexOf(bookId);
  const book = booksData.find(function (b) {
    return b.id === bookId;
  });

  if (index === -1) {
    wishlist.push(bookId);
    showToast('"' + book.title + '" sevimlilarga saqlandi');
  } else {
    wishlist.splice(index, 1);
    showToast("Kitob sevimlilardan olib tashlandi");
  }

  renderWishlist();
  renderBooks();
}

function renderWishlist() {
  wishlistCountEl.textContent = wishlist.length;
  wishlistItemsBox.innerHTML = "";

  if (wishlist.length === 0) {
    wishlistItemsBox.innerHTML = '<div class="drawer-empty"><p>Sevimli kitoblar ro\'yxati bo\'sh</p></div>';
    return;
  }

  for (const id of wishlist) {
    const book = booksData.find(function (b) {
      return b.id === id;
    });
    if (!book) {
      continue;
    }

    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML =
      '<img src="' + book.image + '" alt="' + book.title + '">' +
      '<div class="cart-row-info">' +
        "<h4>" + book.title + "</h4>" +
        "<span>" + formatPrice(book.price) + "</span>" +
        '<div class="cart-controls">' +
          '<button class="text-gold-btn" type="button" data-action="move-cart" data-id="' + book.id + '">Savatga</button>' +
          '<button class="remove-btn" type="button" data-action="remove-wish" data-id="' + book.id + '">O\'chirish</button>' +
        "</div>" +
      "</div>";

    bindImageGuard(row.querySelector("img"), book.title, book.author, book.tone, false);
    wishlistItemsBox.appendChild(row);
  }
}

function openQuickView(bookId) {
  const book = booksData.find(function (b) {
    return b.id === bookId;
  });
  if (!book) {
    return;
  }

  quickModalContent.innerHTML =
    '<div class="quick-modal-img">' +
      '<img src="' + book.image + '" alt="' + book.title + '">' +
    "</div>" +
    "<div>" +
      '<span class="section-eyebrow">' + book.category + "</span>" +
      '<h3 class="modal-title">' + book.title + "</h3>" +
      '<p class="book-edition-author">Muallif: ' + book.author + "</p>" +
      "<p>" + book.description + "</p>" +
      '<div class="quick-meta-line">' +
        "<div><span>Sahifalar</span><strong>" + book.pages + " bet</strong></div>" +
        "<div><span>Nashr yili</span><strong>" + book.year + "</strong></div>" +
        "<div><span>Til</span><strong>" + book.lang + "</strong></div>" +
        "<div><span>Reyting</span><strong>" + book.rating.toFixed(1) + " / 5.0</strong></div>" +
      "</div>" +
      '<div class="book-edition-footer">' +
        '<div class="price-stack">' +
          '<span class="price-current">' + formatPrice(book.price) + "</span>" +
          '<span class="price-old">' + formatPrice(book.oldPrice) + "</span>" +
        "</div>" +
        '<button class="btn btn-gold btn-sm" type="button" data-modal-buy="' + book.id + '">Savatga qo\'shish</button>' +
      "</div>" +
    "</div>";

  bindImageGuard(quickModalContent.querySelector("img"), book.title, book.author, book.tone, false);
  quickModal.classList.remove("hidden");
  document.body.classList.add("no-scroll");
}

function closeMobileMenu() {
  navMenu.classList.remove("open");
  menuIcon.className = "ri-menu-3-line";
  const openItems = document.querySelectorAll(".has-dropdown.dropdown-open");
  openItems.forEach(function (item) {
    item.classList.remove("dropdown-open");
  });
}

function closeAllOverlays() {
  cartDrawer.classList.remove("open");
  wishlistDrawer.classList.remove("open");
  drawerBackdrop.classList.add("hidden");
  quickModal.classList.add("hidden");
  moodModal.classList.add("hidden");
  checkoutModal.classList.add("hidden");
  document.body.classList.remove("no-scroll");
}

function openDrawer(drawerEl) {
  closeAllOverlays();
  drawerEl.classList.add("open");
  drawerBackdrop.classList.remove("hidden");
  document.body.classList.add("no-scroll");
}

function revealVisibleItems() {
  const items = document.querySelectorAll(".reveal-item");
  const triggerBottom = window.innerHeight * 0.92;

  items.forEach(function (el) {
    const rect = el.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      el.classList.add("revealed");
    }
  });
}

function updateActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const scrollPos = window.scrollY + 160;

  sections.forEach(function (sec) {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");

    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach(function (link) {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + id) {
          link.classList.add("active");
        }
      });
    }
  });
}

function handleScrollEffects() {
  const scrollY = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0;
  scrollProgressBar.style.width = Math.min(100, Math.max(0, progress)) + "%";

  if (scrollY > 36) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

  if (scrollY > 520) {
    scrollTopBtn.classList.remove("hidden");
  } else {
    scrollTopBtn.classList.add("hidden");
  }

  if (window.innerWidth > 960 && scrollY < 900) {
    const wordShift = scrollY * 0.24;
    const wordOpacity = Math.max(0.15, 1 - scrollY / 720);
    heroGiantWrap.style.transform = "translateY(" + wordShift + "px) scale(" + (1 + scrollY * 0.00025) + ")";
    heroGiantWrap.style.opacity = wordOpacity;

    const bookLift = -50 - scrollY * 0.06;
    const bookTilt = scrollY * 0.012;
    heroBookLayer.style.transform = "translate(-50%, " + bookLift + "%) rotate(" + bookTilt + "deg)";
    heroGlow.style.transform = "translate(-50%, calc(-50% + " + scrollY * 0.16 + "px))";
  }

  const ribbonShift = -(scrollY * 0.28) % 680;
  kineticTrack.style.transform = "translateX(" + ribbonShift + "px)";

  revealVisibleItems();
  updateActiveNav();
}

themeToggle.addEventListener("click", function () {
  const isLight = document.body.classList.toggle("light-theme");
  themeIcon.className = isLight ? "ri-moon-clear-line" : "ri-sun-line";
  updateFavicon(isLight);
  showToast(isLight ? "Yorug' qog'oz rejimi yoqildi" : "Tungi Obsidian rejimi yoqildi");
});

menuToggle.addEventListener("click", function () {
  const isOpen = navMenu.classList.toggle("open");
  menuIcon.className = isOpen ? "ri-close-line" : "ri-menu-3-line";
});

dropdownTriggers.forEach(function (trigger) {
  trigger.addEventListener("click", function (event) {
    if (window.innerWidth <= 1180) {
      event.preventDefault();
      trigger.closest(".has-dropdown").classList.toggle("dropdown-open");
    }
  });
});

navMenu.addEventListener("click", function (event) {
  const catBtn = event.target.closest("button[data-filter-cat]");
  if (catBtn) {
    const selectedCat = catBtn.dataset.filterCat;
    activeCategory = selectedCat;
    searchQuery = "";
    searchInput.value = "";
    searchClear.classList.add("hidden");

    const allBtns = categoryFilters.querySelectorAll(".filter-btn");
    allBtns.forEach(function (b) {
      b.classList.toggle("active", b.dataset.category === selectedCat);
    });

    showCatalogSkeleton();
    closeMobileMenu();
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    return;
  }

  const sortBtn = event.target.closest("button[data-sort-mode]");
  if (sortBtn) {
    sortMode = sortBtn.dataset.sortMode;
    sortSelect.value = sortMode;
    showCatalogSkeleton();
    closeMobileMenu();
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    return;
  }

  const directLink = event.target.closest("a");
  if (directLink && !directLink.classList.contains("dropdown-trigger")) {
    closeMobileMenu();
  }
});

heroGenreTabs.addEventListener("click", function (event) {
  const pill = event.target.closest(".genre-pill");
  if (!pill) {
    return;
  }

  heroGenreTabs.querySelectorAll(".genre-pill").forEach(function (p) {
    p.classList.remove("active");
  });
  pill.classList.add("active");
  updateHeroSpotlight(Number(pill.dataset.spotId));
});

spotlightBuyBtn.addEventListener("click", function () {
  addToCart(Number(spotlightBuyBtn.dataset.id));
});

moodOpenBtn.addEventListener("click", function () {
  closeAllOverlays();
  renderMoodBook("Psixologiya");
  moodModal.classList.remove("hidden");
  document.body.classList.add("no-scroll");
});

moodModalClose.addEventListener("click", closeAllOverlays);

moodOptions.addEventListener("click", function (event) {
  const btn = event.target.closest(".filter-btn");
  if (!btn) {
    return;
  }
  moodOptions.querySelectorAll(".filter-btn").forEach(function (b) {
    b.classList.remove("active");
  });
  btn.classList.add("active");
  renderMoodBook(btn.dataset.mood);
});

moodResult.addEventListener("click", function (event) {
  const btn = event.target.closest("button[data-mood-buy]");
  if (!btn) {
    return;
  }
  addToCart(Number(btn.dataset.moodBuy));
  closeAllOverlays();
});

window.addEventListener("scroll", handleScrollEffects);

window.addEventListener("beforeunload", function () {
  preloader.classList.remove("fade-out");
});

scrollTopBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

searchInput.addEventListener("input", function () {
  searchQuery = searchInput.value;
  searchClear.classList.toggle("hidden", searchQuery.trim().length === 0);
  renderBooks();
});

searchClear.addEventListener("click", function () {
  searchInput.value = "";
  searchQuery = "";
  searchClear.classList.add("hidden");
  showCatalogSkeleton();
});

sortSelect.addEventListener("change", function () {
  sortMode = sortSelect.value;
  showCatalogSkeleton();
});

categoryFilters.addEventListener("click", function (event) {
  const btn = event.target.closest(".filter-btn");
  if (!btn) {
    return;
  }

  categoryFilters.querySelectorAll(".filter-btn").forEach(function (b) {
    b.classList.remove("active");
  });
  btn.classList.add("active");
  activeCategory = btn.dataset.category;
  showCatalogSkeleton();
});

resetFiltersBtn.addEventListener("click", function () {
  activeCategory = "all";
  searchQuery = "";
  sortMode = "default";
  searchInput.value = "";
  sortSelect.value = "default";
  searchClear.classList.add("hidden");

  categoryFilters.querySelectorAll(".filter-btn").forEach(function (b) {
    b.classList.toggle("active", b.dataset.category === "all");
  });
  showCatalogSkeleton();
});

booksShelf.addEventListener("click", function (event) {
  const btn = event.target.closest("button[data-action]");
  if (!btn) {
    return;
  }

  const action = btn.dataset.action;
  const id = Number(btn.dataset.id);

  if (action === "add-cart") {
    addToCart(id);
  } else if (action === "wishlist") {
    toggleWishlist(id);
  } else if (action === "quick-view") {
    openQuickView(id);
  }
});

bundlesRows.addEventListener("click", function (event) {
  const btn = event.target.closest("button[data-bundle-id]");
  if (!btn) {
    return;
  }
  addToCart(Number(btn.dataset.bundleId));
});

authorsGallery.addEventListener("click", function (event) {
  const btn = event.target.closest("button[data-author]");
  if (!btn) {
    return;
  }

  const authorName = btn.dataset.author;
  activeCategory = "all";
  searchQuery = authorName;
  searchInput.value = authorName;
  searchClear.classList.remove("hidden");

  categoryFilters.querySelectorAll(".filter-btn").forEach(function (b) {
    b.classList.toggle("active", b.dataset.category === "all");
  });

  showCatalogSkeleton();
  document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  showToast(authorName + " asarlari ko'rsatilmoqda");
});

cartOpenBtn.addEventListener("click", function () {
  openDrawer(cartDrawer);
});

wishlistOpenBtn.addEventListener("click", function () {
  openDrawer(wishlistDrawer);
});

cartCloseBtn.addEventListener("click", closeAllOverlays);
wishlistCloseBtn.addEventListener("click", closeAllOverlays);
drawerBackdrop.addEventListener("click", closeAllOverlays);

cartItemsBox.addEventListener("click", function (event) {
  const btn = event.target.closest("button[data-action]");
  if (!btn) {
    return;
  }

  const action = btn.dataset.action;
  const id = Number(btn.dataset.id);
  const index = cart.findIndex(function (item) {
    return item.id === id;
  });

  if (index === -1) {
    return;
  }

  if (action === "inc") {
    cart[index].qty += 1;
  } else if (action === "dec") {
    if (cart[index].qty > 1) {
      cart[index].qty -= 1;
    } else {
      cart.splice(index, 1);
    }
  } else if (action === "remove") {
    cart.splice(index, 1);
  }

  renderCart();
});

wishlistItemsBox.addEventListener("click", function (event) {
  const btn = event.target.closest("button[data-action]");
  if (!btn) {
    return;
  }

  const action = btn.dataset.action;
  const id = Number(btn.dataset.id);

  if (action === "move-cart") {
    addToCart(id);
  } else if (action === "remove-wish") {
    toggleWishlist(id);
  }
});

promoApplyBtn.addEventListener("click", function () {
  const code = promoInput.value.trim().toUpperCase();
  if (code === "MUTOLAA10") {
    discountRate = 0.1;
    renderCart();
    showToast("MUTOLAA10 kodi qo'llanildi: 10% chegirma!");
  } else {
    discountRate = 0;
    renderCart();
    showToast("Noto'g'ri promo-kod. Sinab ko'ring: MUTOLAA10");
  }
});

quickModalClose.addEventListener("click", closeAllOverlays);

quickModalContent.addEventListener("click", function (event) {
  const btn = event.target.closest("button[data-modal-buy]");
  if (!btn) {
    return;
  }

  addToCart(Number(btn.dataset.modalBuy));
  closeAllOverlays();
});

checkoutOpenBtn.addEventListener("click", function () {
  if (cart.length === 0) {
    showToast("Avval savatchaga kitob qo'shing");
    return;
  }

  const totals = calculateCartTotals();
  checkoutFinalAmount.textContent = formatPrice(totals.total);
  checkoutFormWrap.classList.remove("hidden");
  checkoutSuccess.classList.add("hidden");
  closeAllOverlays();
  checkoutModal.classList.remove("hidden");
  document.body.classList.add("no-scroll");
});

checkoutModalClose.addEventListener("click", closeAllOverlays);

checkoutForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const customerName = document.getElementById("order-name").value.trim();
  const totals = calculateCartTotals();

  orderConfirmText.textContent =
    "Rahmat, " + customerName + "! " + formatPrice(totals.total) + " miqdoridagi buyurtmangiz muvaffaqiyatli ro'yxatga olindi.";

  cart = [];
  discountRate = 0;
  promoInput.value = "";
  renderCart();
  checkoutForm.reset();

  checkoutFormWrap.classList.add("hidden");
  checkoutSuccess.classList.remove("hidden");
  showToast("Buyurtmangiz qabul qilindi!");
});

checkoutDoneBtn.addEventListener("click", closeAllOverlays);

reviewPrev.addEventListener("click", function () {
  currentReviewIndex = (currentReviewIndex - 1 + reviewsData.length) % reviewsData.length;
  renderReviews();
  startReviewAutoplay();
});

reviewNext.addEventListener("click", function () {
  currentReviewIndex = (currentReviewIndex + 1) % reviewsData.length;
  renderReviews();
  startReviewAutoplay();
});

reviewThumbs.addEventListener("click", function (event) {
  const btn = event.target.closest(".thumb-btn");
  if (!btn) {
    return;
  }
  currentReviewIndex = Number(btn.dataset.index);
  renderReviews();
  startReviewAutoplay();
});

newsletterForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const email = newsletterEmail.value.trim();
  if (email.includes("@")) {
    showToast("Obuna tasdiqlandi! Promo-kod: MUTOLAA10");
    newsletterForm.reset();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeAllOverlays();
  }
});

document.addEventListener("DOMContentLoaded", function () {
  updateFavicon(false);
  bindImageGuard(heroLeftCover, "Jinoyat va jazo", "Fyodor Dostoyevskiy", "#2C1818", false);
  bindImageGuard(heroCenterCover, "Atom odatlar", "Jeyms Klir", "#1C2A3A", false);
  bindImageGuard(heroRightCover, "Sapiens", "Yuval Noy Xarari", "#2B211C", false);
  updateHeroSpotlight(1);
  renderBooks();
  renderAuthors();
  renderBundles();
  renderReviews();
  renderCart();
  renderWishlist();
  startReviewAutoplay();
  runPreloader();
});