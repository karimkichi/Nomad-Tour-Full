const countryNames = {
  kazakhstan: "Казахстан",
  uzbekistan: "Узбекистан",
  kyrgyzstan: "Кыргызстан",
  tajikistan: "Таджикистан",
  turkmenistan: "Туркменистан",
  combo: "Комби-тур",
  china: "Китай"
};

const tourTypes = {
  excursion: "Экскурсионный / история",
  mountains: "Горы и треккинг",
  ethno: "Этно- и кочевой туризм",
  gastronomy: "Гастрономический",
  adventure: "Приключения и экспедиции",
  family: "Семейные путешествия",
  wellness: "Оздоровительный отдых"
};

const tours = [
  {
    id: "kazakhstan-charyn",
    country: "kazakhstan",
    type: "mountains",
    title: "Чарын и Кольсай: каньоны и озёра",
    days: 7,
    date: "12 января 2027",
    price: 890,
    image: "assets/images/kazakhstan.jpg",
    alt: "Каньон и озёра Казахстана",
    program: ["Прибытие в Алматы, встреча и размещение", "Обзорная экскурсия по Алматы", "Переезд в Чарынский каньон и прогулка по Долине замков", "Переезд к Кольсайским озёрам и прогулка у Нижнего озера", "Горная прогулка и знакомство с окрестными сёлами", "Возвращение в Алматы, свободное время", "Трансфер в аэропорт и отъезд"],
    included: ["Проживание 6 ночей", "Завтраки и 3 обеда", "Трансфер по маршруту", "Услуги местного гида"]
  },
  {
    id: "kazakhstan-mangystau",
    country: "kazakhstan",
    type: "adventure",
    title: "Мангистау: край скальных долин",
    days: 3,
    date: "20 февраля 2027",
    price: 760,
    image: "assets/images/places/kazakhstan-bozzhyra.jpg",
    alt: "Скальные башни урочища Бозжыра в Мангистау",
    program: ["Прибытие в Актау и знакомство с городом", "Переезд на внедорожниках к плато Устюрт и панорамам Бозжыра", "Посещение скальных долин, подземной мечети Бекет-Ата и возвращение в Актау"],
    included: ["Проживание 2 ночи", "Транспорт 4×4", "Питание по программе", "Сопровождение гида"]
  },
  {
    id: "kazakhstan-kolsai-spring",
    country: "kazakhstan",
    type: "mountains",
    title: "Кольсай весной: озёра и горные тропы",
    days: 5,
    date: "22 апреля 2027",
    price: 920,
    image: "assets/images/places/kazakhstan-kolsai.jpg",
    alt: "Горное озеро Кольсай в Казахстане",
    program: ["Прибытие в Алматы и прогулка по центру", "Поездка в Чарынский каньон и Долину замков", "Переезд к Кольсайским озёрам и прогулка у Нижнего озера", "Панорамные остановки в долине и знакомство с местной кухней", "Возвращение в Алматы и отъезд"],
    included: ["Проживание 4 ночи", "Завтраки и 2 обеда", "Трансфер по маршруту", "Услуги местного гида"]
  },
  {
    id: "uzbekistan-silk-cities",
    country: "uzbekistan",
    type: "excursion",
    title: "Магия синих куполов: Самарканд и Бухара",
    days: 7,
    date: "15 января 2027",
    price: 990,
    image: "assets/images/uzbekistan.jpg",
    alt: "Историческая архитектура Шёлкового пути",
    program: ["Прибытие в Ташкент и размещение", "Обзорная экскурсия: площадь Независимости и старый город", "Скоростной поезд в Самарканд, прогулка по центру", "Регистан, мавзолей Гур-Эмир и мастерская бумаги", "Некрополь Шахи-Зинда и восточный базар", "Переезд в Бухару, ансамбль Ляби-Хауз", "Старый город Бухары и отъезд"],
    included: ["Проживание 6 ночей", "Завтраки", "Билеты на скоростной поезд", "Экскурсии с местным гидом"]
  },
  {
    id: "uzbekistan-khiva",
    country: "uzbekistan",
    type: "gastronomy",
    title: "Хива и Бухара: города караванов",
    days: 6,
    date: "8 марта 2027",
    price: 840,
    image: "assets/images/places/uzbekistan-khiva.jpg",
    alt: "Башни цитадели Куня-Арк в Ичан-Кале, Хива",
    program: ["Прибытие в Хиву и размещение", "Крепость Ичан-Кала и минарет Кальта-Минор", "Мастерская керамики и дворцы старого города", "Переезд в Бухару", "Прогулка по старому городу и ансамбль Ляби-Хауз", "Дегустация местной кухни и отъезд"],
    included: ["Проживание 5 ночей", "Завтраки и 2 ужина", "Транспорт между городами", "Входные билеты по программе"]
  },
  {
    id: "uzbekistan-fergana-ethno",
    country: "uzbekistan",
    type: "ethno",
    title: "Ферганская долина: ремёсла и традиции",
    days: 5,
    date: "17 апреля 2027",
    price: 730,
    image: "assets/images/places/uzbekistan-fergana-valley.jpg",
    alt: "Лошади на горном пастбище среди заснеженных вершин",
    program: ["Прибытие в Ташкент и знакомство с городом", "Переезд в Коканд и посещение дворца Худояр-хана", "Риштан: мастерская керамики и встреча с мастером", "Маргилан: традиции шёлкоткачества и местный базар", "Возвращение в Ташкент и отъезд"],
    included: ["Проживание 4 ночи", "Завтраки", "Транспорт по маршруту", "Экскурсии и посещение ремесленных мастерских"]
  },
  {
    id: "uzbekistan-samarkand-tastes",
    country: "uzbekistan",
    type: "gastronomy",
    title: "Самарканд: базары, вкусы и мастерские",
    days: 4,
    date: "8 ноября 2027",
    price: 740,
    image: "assets/images/uzbekistan.jpg",
    alt: "Площадь Регистан в Самарканде",
    program: ["Прибытие в Самарканд и прогулка по старому городу", "Регистан, мастерская ремесленника и дегустация местных сладостей", "Сиабский базар, кулинарный мастер-класс и знакомство с самаркандским пловом", "Свободное утро и отъезд"],
    included: ["Проживание 3 ночи", "Завтраки", "Кулинарный мастер-класс", "Экскурсия с местным гидом"]
  },
  {
    id: "kyrgyzstan-issyk-kul",
    country: "kyrgyzstan",
    type: "ethno",
    title: "Иссык-Куль и Сон-Куль: жизнь в юрте",
    days: 8,
    date: "5 июня 2027",
    price: 1050,
    image: "assets/images/places/kyrgyzstan-son-kul.jpg",
    alt: "Высокогорное озеро Сон-Куль и горы Кыргызстана",
    program: ["Прибытие в Бишкек и обзорная прогулка", "Поездка в ущелье Ала-Арча", "Переезд к северному берегу Иссык-Куля", "Чолпон-Ата и знакомство с петроглифами", "Переезд вдоль южного берега озера", "Каньон Сказка и дорога к Сон-Кулю", "Юрточный лагерь и знакомство с кочевой культурой", "Возвращение в Бишкек и отъезд"],
    included: ["Проживание 7 ночей", "Ночь в юрте", "Завтраки и ужины в горах", "Транспорт и сопровождение гида"]
  },
  {
    id: "kyrgyzstan-ala-archa",
    country: "kyrgyzstan",
    type: "mountains",
    title: "Ала-Арча: тропы Тянь-Шаня",
    days: 5,
    date: "18 июля 2027",
    price: 690,
    image: "assets/images/places/kyrgyzstan-ala-archa.jpg",
    alt: "Горная тропа Тянь-Шаня",
    program: ["Прибытие в Бишкек и размещение", "Обзорная прогулка по центру города", "Треккинг в национальном парке Ала-Арча", "Горная тропа к водопаду и пикник", "Свободное время, трансфер в аэропорт и отъезд"],
    included: ["Проживание 4 ночи", "Транспорт в национальный парк", "Завтраки", "Сопровождение гида"]
  },
  {
    id: "kyrgyzstan-family-issyk-kul",
    country: "kyrgyzstan",
    type: "family",
    title: "Иссык-Куль всей семьёй",
    days: 6,
    date: "12 июня 2027",
    price: 890,
    image: "assets/images/kyrgyzstan.jpg",
    alt: "Иссык-Куль и горные пейзажи Кыргызстана",
    program: ["Прибытие в Бишкек и лёгкая обзорная прогулка", "Переезд к Иссык-Кулю с остановками для отдыха", "Чолпон-Ата и музей петроглифов", "Прогулка у озера и знакомство с местной кухней", "Возвращение в Бишкек и свободное время", "Трансфер в аэропорт и отъезд"],
    included: ["Проживание 5 ночей", "Завтраки", "Комфортный транспорт", "Семейные экскурсии с местным гидом"]
  },
  {
    id: "kyrgyzstan-wellness-ysyk-ata",
    country: "kyrgyzstan",
    type: "wellness",
    title: "Горный отдых и термальные источники",
    days: 4,
    date: "16 сентября 2027",
    price: 620,
    image: "assets/images/places/kyrgyzstan-issyk-ata.jpg",
    alt: "Водопад в ущелье Иссык-Ата, Кыргызстан",
    program: ["Прибытие в Бишкек и размещение", "Прогулка по ущелью и поездка к источникам Иссык-Ата", "Отдых у горных источников и свободное время", "Возвращение в Бишкек и отъезд"],
    included: ["Проживание 3 ночи", "Завтраки", "Транспорт по маршруту", "Сопровождение местного гида"]
  },
  {
    id: "kyrgyzstan-issyk-family-weekend",
    country: "kyrgyzstan",
    type: "family",
    title: "Иссык-Куль на выходные всей семьёй",
    days: 4,
    date: "14 июля 2027",
    price: 680,
    image: "assets/images/kyrgyzstan.jpg",
    alt: "Летний берег Иссык-Куля и горы Кыргызстана",
    program: ["Прибытие в Бишкек и спокойная обзорная прогулка", "Переезд на северный берег Иссык-Куля с остановками", "Пляжный отдых, Чолпон-Ата и музей петроглифов", "Возвращение в Бишкек и отъезд"],
    included: ["Проживание 3 ночи", "Завтраки", "Комфортный транспорт", "Семейная экскурсия по Чолпон-Ате"]
  },
  {
    id: "tajikistan-fan",
    country: "tajikistan",
    type: "mountains",
    title: "Фанские горы и Искандеркуль",
    days: 7,
    date: "10 августа 2027",
    price: 980,
    image: "assets/images/places/tajikistan-iskanderkul.jpg",
    alt: "Озеро Искандеркуль среди гор Таджикистана",
    program: ["Прибытие в Душанбе и размещение", "Обзорная экскурсия по Душанбе", "Переезд к Искандеркулю и прогулка у озера", "Тропа к водопаду Фанская Ниагара", "Переезд в горные деревни и знакомство с бытом", "Семь озёр и панорамные остановки", "Возвращение в Душанбе и отъезд"],
    included: ["Проживание 6 ночей", "Завтраки и обеды в горах", "Транспорт по маршруту", "Местный гид"]
  },
  {
    id: "tajikistan-pamir",
    country: "tajikistan",
    type: "ethno",
    title: "Памирский тракт: путешествие на высоте",
    days: 12,
    date: "2 сентября 2027",
    price: 1950,
    image: "assets/images/places/tajikistan-pamir.jpg",
    alt: "Высокогорная дорога Памира",
    program: ["Прибытие в Душанбе и подготовка к маршруту", "Дорога через перевал Хабуработ", "Переезд в Калай-Хумб вдоль горных долин", "Продолжение пути в Хорог", "Долина реки Гунт и знакомство с Хорогом", "Переезд по долине Вахана", "Крепости и горячие источники Вахана", "Высокогорные озёра и панорамы Памира", "Дорога к Мургабу", "Мургаб и плато Памира", "Обратный переезд с остановками по маршруту", "Возвращение в Душанбе и отъезд"],
    included: ["Проживание 11 ночей", "Транспорт 4×4", "Завтраки", "Пермиты и услуги гида"]
  },
  {
    id: "tajikistan-dushanbe-hissar",
    country: "tajikistan",
    type: "excursion",
    title: "Душанбе и крепость Гиссар",
    days: 3,
    date: "12 мая 2027",
    price: 650,
    image: "assets/images/places/tajikistan-hissar.jpg",
    alt: "Крепость Гиссар недалеко от Душанбе",
    program: ["Прибытие в Душанбе, прогулка по центру и знакомство с местной кухней", "Поездка к крепости Гиссар, медресе и музею под открытым небом", "Утренний базар, свободное время и отъезд"],
    included: ["Проживание 2 ночи", "Завтраки", "Трансфер к крепости Гиссар", "Обзорная экскурсия с местным гидом"]
  },
  {
    id: "turkmenistan-darvaza",
    country: "turkmenistan",
    type: "excursion",
    title: "Дарваза: к огням Каракумов",
    days: 4,
    date: "14 апреля 2027",
    price: 780,
    image: "assets/images/turkmenistan.jpg",
    alt: "Пустыня Каракумы на закате",
    program: ["Прибытие в Ашхабад и размещение", "Обзорная экскурсия по городу и беломраморным площадям", "Переезд через Каракумы к кратеру Дарваза", "Рассвет в пустыне и возвращение в Ашхабад"],
    included: ["Проживание 3 ночи", "Транспорт по маршруту", "Питание в пустыне", "Сопровождение гида"]
  },
  {
    id: "turkmenistan-merv",
    country: "turkmenistan",
    type: "excursion",
    title: "Древний Мерв и Ашхабад",
    days: 6,
    date: "22 мая 2027",
    price: 890,
    image: "assets/images/places/turkmenistan-merv.jpg",
    alt: "Руины древнего города Мерв в Туркменистане",
    program: ["Прибытие в Ашхабад и размещение", "Обзорная экскурсия по Ашхабаду", "Музей ковра и свободное время", "Перелёт в Мары и знакомство с городом", "Экскурсия по древнему Мерву и крепостям Кыз-Кала", "Возвращение в Ашхабад и отъезд"],
    included: ["Проживание 5 ночей", "Завтраки", "Внутренний перелёт", "Входные билеты и гид"]
  },
  {
    id: "turkmenistan-karakum-expedition",
    country: "turkmenistan",
    type: "adventure",
    title: "Экспедиция 4×4 по Каракумам",
    days: 3,
    date: "1 мая 2027",
    price: 690,
    image: "assets/images/turkmenistan.jpg",
    alt: "Пустыня Каракумы и кратер Дарваза",
    program: ["Прибытие в Ашхабад и подготовка к экспедиции", "Переезд на внедорожниках через Каракумы, закат у кратера Дарваза", "Рассвет в пустыне и возвращение в Ашхабад"],
    included: ["Проживание 2 ночи", "Транспорт 4×4", "Питание во время выезда в пустыню", "Сопровождение гида"]
  },
  {
    id: "turkmenistan-nisa-weekend",
    country: "turkmenistan",
    type: "excursion",
    title: "Ашхабад и древняя Ниса",
    days: 4,
    date: "16 октября 2027",
    price: 760,
    image: "assets/images/places/turkmenistan-nisa.jpg",
    alt: "Центральный комплекс древней Нисы в Туркменистане",
    program: ["Прибытие в Ашхабад и прогулка по центральным площадям", "Национальный музей и знакомство с историей региона", "Крепости Старой Нисы и обзорная площадка у Копетдага", "Утренний базар и отъезд"],
    included: ["Проживание 3 ночи", "Завтраки", "Транспорт по маршруту", "Экскурсии с местным гидом"]
  },
  {
    id: "combo-silk-road",
    country: "combo",
    type: "excursion",
    title: "Две столицы Шёлкового пути: Алматы и Самарканд",
    days: 9,
    date: "1 октября 2027",
    price: 1650,
    image: "assets/images/uzbekistan.jpg",
    alt: "Архитектура городов Шёлкового пути",
    program: ["Прибытие в Алматы и размещение", "Обзорная экскурсия по Алматы", "Поездка в предгорья Заилийского Алатау", "Перелёт в Ташкент и вечерняя прогулка", "Экскурсия по Ташкенту и старому городу", "Скоростной поезд в Самарканд", "Регистан и мавзолей Гур-Эмир", "Некрополь Шахи-Зинда и восточный базар", "Возвращение через Ташкент и отъезд"],
    included: ["Проживание 8 ночей", "Завтраки", "Международный перелёт между странами", "Гиды и транспорт по программе"]
  },
  {
    id: "combo-five-countries",
    country: "combo",
    type: "ethno",
    title: "Пять стран за одно большое путешествие",
    days: 14,
    date: "15 октября 2027",
    price: 3290,
    image: "assets/images/uzbekistan.jpg",
    alt: "Пейзаж путешествия по Центральной Азии",
    program: ["Прибытие в Алматы и размещение", "Обзорная экскурсия по Алматы", "Поездка в Чарынский каньон", "Перелёт в Ташкент", "Ташкент: старый город и основные площади", "Скоростной поезд в Самарканд", "Самарканд: Регистан и Шахи-Зинда", "Переезд в Бухару и прогулка по старому городу", "Перелёт в Бишкек", "Бишкек и поездка к Иссык-Кулю", "Переезд в Душанбе и обзорная прогулка", "Горные долины Таджикистана", "Перелёт в Ашхабад и экскурсия по городу", "Поездка к древнему Мерву и отъезд"],
    included: ["Проживание 13 ночей", "Завтраки", "Внутренние переезды и трансферы", "Экскурсионная программа и гиды"]
  },
  {
    id: "china-beijing-xian",
    country: "china",
    type: "excursion",
    title: "Китай: Пекин, Сиань и Великая стена",
    days: 10,
    date: "6 ноября 2027",
    price: 2190,
    image: "assets/images/china.jpg",
    alt: "Великая Китайская стена среди гор",
    program: ["Прибытие в Пекин и размещение", "Запретный город и площадь Тяньаньмэнь", "Храм Неба и прогулка по Пекину", "Экскурсия к Великой Китайской стене", "Летний дворец и свободное время", "Скоростной поезд в Сиань", "Терракотовая армия", "Сиань: городская стена и старый квартал", "Возвращение в Пекин и свободный вечер", "Трансфер в аэропорт и отъезд"],
    included: ["Проживание 9 ночей", "Завтраки", "Билеты на скоростной поезд", "Гиды и входные билеты по программе"]
  },
  {
    id: "china-beijing-weekend",
    country: "china",
    type: "excursion",
    title: "Пекин за три дня: дворцы и старые улочки",
    days: 3,
    date: "10 мая 2027",
    price: 790,
    image: "assets/images/places/china-forbidden-city.jpg",
    alt: "Павильон в Запретном городе в Пекине",
    program: ["Прибытие в Пекин и прогулка по площади Тяньаньмэнь", "Запретный город, Храм Неба и кварталы хутунов", "Утренний рынок, местная кухня и отъезд"],
    included: ["Проживание 2 ночи", "Завтраки", "Городской транспорт по программе", "Экскурсии с местным гидом"]
  }

];

const tourInterests = {
  culture: [
    "uzbekistan-silk-cities",
    "uzbekistan-khiva",
    "turkmenistan-merv",
    "combo-silk-road",
    "china-beijing-xian",
    "uzbekistan-samarkand-tastes",
    "tajikistan-dushanbe-hissar",
    "turkmenistan-nisa-weekend",
    "china-beijing-weekend"
  ],
  nature: [
    "kazakhstan-charyn",
    "kazakhstan-kolsai-spring",
    "kyrgyzstan-issyk-kul",
    "kyrgyzstan-ala-archa",
    "kyrgyzstan-family-issyk-kul",
    "kyrgyzstan-issyk-family-weekend",
    "kyrgyzstan-wellness-ysyk-ata",
    "tajikistan-fan",
    "tajikistan-pamir",
    "combo-five-countries"
  ],
  desert: [
    "kazakhstan-mangystau",
    "turkmenistan-darvaza",
    "turkmenistan-karakum-expedition"
  ],
  traditions: [
    "uzbekistan-fergana-ethno",
    "uzbekistan-samarkand-tastes",
    "kyrgyzstan-issyk-kul",
    "kyrgyzstan-issyk-family-weekend",
    "tajikistan-pamir",
    "turkmenistan-merv"
  ],
  multi: ["combo-silk-road", "combo-five-countries"]
};

window.NomadTourData = { tours, countryNames, tourTypes };

if (document.querySelector("#tour-grid")) {
const grid = document.querySelector("#tour-grid");
const activeTourGalleryTimers = new Map();

for (const tour of tours) {
  const gallery = window.NomadTourDetails[tour.id]?.gallery;
  if (!Array.isArray(gallery) || gallery.length !== 5) {
    throw new Error(`Tour ${tour.id} must have exactly five gallery photos.`);
  }
}

grid.addEventListener("error", (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.dataset.fallbackSrc) return;

  const fallbackImage = image.dataset.fallbackSrc;
  delete image.dataset.fallbackSrc;
  image.src = fallbackImage;

  const credit = image.parentElement.querySelector(".image-credit");
  if (credit) {
    const fallbackCredit = renderImageCredit(fallbackImage);
    if (fallbackCredit) credit.outerHTML = fallbackCredit;
    else credit.remove();
  }
}, true);

function stopTourGallery(photo) {
  const timer = activeTourGalleryTimers.get(photo);
  if (timer) window.clearInterval(timer);
  activeTourGalleryTimers.delete(photo);
  photo.dataset.galleryRequest = String(Number(photo.dataset.galleryRequest || 0) + 1);
}

function showTourGalleryPhoto(photo, index, onLoad = () => {}, onError = () => {}) {
  const gallery = window.NomadTourDetails[photo.dataset.tourId].gallery;
  const slide = gallery[index];
  if (!slide) throw new Error(`Missing photo ${index} for tour ${photo.dataset.tourId}.`);

  const requestId = String(Number(photo.dataset.galleryRequest || 0) + 1);
  photo.dataset.galleryRequest = requestId;
  const preload = new Image();
  preload.onload = () => {
    if (!photo.isConnected || photo.dataset.galleryRequest !== requestId) return;

    const image = photo.querySelector("img");
    image.src = slide.src;
    image.alt = slide.alt;
    image.dataset.galleryIndex = String(index);
    image.classList.remove("is-changing");
    void image.offsetWidth;
    image.classList.add("is-changing");

    const counter = photo.querySelector("[data-gallery-count]");
    counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(gallery.length).padStart(2, "0")}`;

    const credit = photo.querySelector(".image-credit");
    const creditMarkup = renderImageCredit(slide.src);
    if (creditMarkup && credit) credit.outerHTML = creditMarkup;
    else if (creditMarkup) photo.insertAdjacentHTML("beforeend", creditMarkup);
    else if (credit) credit.remove();

    onLoad();
  };
  preload.onerror = () => {
    console.error(`Could not load tour photo ${slide.src} for ${photo.dataset.tourId}.`);
    onError();
  };
  preload.src = slide.src;
}

function startTourGallery(photo) {
  const gallery = window.NomadTourDetails[photo.dataset.tourId].gallery;
  if (gallery.length < 2 || activeTourGalleryTimers.has(photo)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let currentIndex = Number(photo.querySelector("img").dataset.galleryIndex || 0);
  let loading = false;
  const timer = window.setInterval(() => {
    if (loading) return;
    loading = true;
    const nextIndex = (currentIndex + 1) % gallery.length;
    showTourGalleryPhoto(photo, nextIndex, () => {
      currentIndex = nextIndex;
      loading = false;
    }, () => {
      currentIndex = nextIndex;
      loading = false;
    });
  }, 2200);
  activeTourGalleryTimers.set(photo, timer);
}

grid.addEventListener("pointerover", (event) => {
  const card = event.target instanceof Element && event.target.closest(".tour-card");
  const photo = card && card.querySelector(".tour-photo[data-tour-id]");
  if (photo && event.pointerType !== "touch" && !card.contains(event.relatedTarget)) startTourGallery(photo);
});
grid.addEventListener("pointerout", (event) => {
  const card = event.target instanceof Element && event.target.closest(".tour-card");
  const photo = card && card.querySelector(".tour-photo[data-tour-id]");
  if (photo && event.pointerType !== "touch" && !card.contains(event.relatedTarget)) stopTourGallery(photo);
});
grid.addEventListener("focusin", (event) => {
  const card = event.target instanceof Element && event.target.closest(".tour-card");
  const photo = card && card.querySelector(".tour-photo[data-tour-id]");
  if (photo && event.target.matches(":focus-visible")) startTourGallery(photo);
});
grid.addEventListener("focusout", (event) => {
  const card = event.target instanceof Element && event.target.closest(".tour-card");
  const photo = card && card.querySelector(".tour-photo[data-tour-id]");
  if (photo && !card.contains(event.relatedTarget)) stopTourGallery(photo);
});
grid.addEventListener("click", (event) => {
  const nextButton = event.target instanceof Element && event.target.closest("[data-next-tour-photo]");
  if (!nextButton) return;

  const photo = nextButton.closest(".tour-photo[data-tour-id]");
  if (!photo) return;
  stopTourGallery(photo);
  const gallery = window.NomadTourDetails[photo.dataset.tourId].gallery;
  const currentIndex = Number(photo.querySelector("img").dataset.galleryIndex || 0);
  const nextIndex = (currentIndex + 1) % gallery.length;
  showTourGalleryPhoto(photo, nextIndex, () => {
    const card = photo.closest(".tour-card");
    const pointerHoverEnabled = window.matchMedia("(hover: hover)").matches;
    if ((pointerHoverEnabled && card.matches(":hover")) || photo.contains(document.activeElement)) startTourGallery(photo);
  });
});
const countryFilter = document.querySelector("#country-filter");
const durationFilter = document.querySelector("#duration-filter");
const typeFilter = document.querySelector("#type-filter");
const budgetFilter = document.querySelector("#budget-filter");
const interestFilter = document.querySelector("#interest-filter");
const seasonFilter = document.querySelector("#season-filter");
const sortFilter = document.querySelector("#sort-filter");
const catalogFilters = [
  {
    id: "country",
    label: "Страна",
    control: countryFilter,
    matches: (tour) => countryFilter.value === "all" || tour.country === countryFilter.value
  },
  {
    id: "duration",
    label: "Длительность",
    control: durationFilter,
    matches: (tour) => durationFilter.value === "all" || getDurationGroup(tour.days) === durationFilter.value
  },
  {
    id: "type",
    label: "Тип отдыха",
    control: typeFilter,
    matches: (tour) => typeFilter.value === "all" || tour.type === typeFilter.value
  },
  {
    id: "budget",
    label: "Бюджет",
    control: budgetFilter,
    matches: (tour) => budgetFilter.value === "all" || getBudgetGroup(tour.price) === budgetFilter.value
  },
  {
    id: "interest",
    label: "Интерес",
    control: interestFilter,
    matches: (tour) => interestFilter.value === "all" || tourInterests[interestFilter.value].includes(tour.id)
  },
  {
    id: "season",
    label: "Сезон",
    control: seasonFilter,
    matches: (tour) => seasonFilter.value === "all" || getSeasonGroup(tour.date) === seasonFilter.value
  }
];
const catalogCount = document.querySelector("#catalog-count");
const favoritesButton = document.querySelector("#favorites-button");
const favoritesCount = document.querySelector("#favorites-count");
const tourDialog = document.querySelector("#tour-dialog");
const bookingDialog = document.querySelector("#booking-dialog");
const confirmationDialog = document.querySelector("#confirmation-dialog");
const bookingForm = document.querySelector("#booking-form");
const bookingTour = document.querySelector("#booking-tour");
const adultCount = document.querySelector("#adult-count");
const childCount = document.querySelector("#child-count");
const bookingTotal = document.querySelector("#booking-total");
const bookingBreakdown = document.querySelector("#booking-breakdown");
const communityPostsElement = document.querySelector("#community-posts");
const communityStatus = document.querySelector("#community-status");
const communityForm = document.querySelector("#community-composer");
const communityMessage = document.querySelector("#community-message");
const characterCount = document.querySelector("#character-count");
const communityFilters = document.querySelectorAll(".community-tab");
const openCommentThreads = new Set();
const communityStorageKey = "central-asia-travel-community-v1";
let communityFilter = "all";
let activeTourId = tours[0].id;
let favorites = loadFavorites();
let favoritesOnly = false;
let communityPosts = loadCommunityPosts();

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

function formatDays(days) {
  if (window.NomadI18n && window.NomadI18n.language !== "ru") {
    return window.NomadI18n.formatDays(days);
  }
  const lastTwoDigits = days % 100;
  const lastDigit = days % 10;
  const word = lastTwoDigits >= 11 && lastTwoDigits <= 14
    ? "дней"
    : lastDigit === 1
      ? "день"
      : lastDigit >= 2 && lastDigit <= 4
        ? "дня"
        : "дней";
  return `${days} ${word}`;
}

function formatTourDate(date) {
  return window.NomadI18n ? window.NomadI18n.formatDate(date) : date;
}

function formatCommentCount(count) {
  const lastTwoDigits = count % 100;
  const lastDigit = count % 10;
  const word = lastTwoDigits >= 11 && lastTwoDigits <= 14
    ? "ответов"
    : lastDigit === 1
      ? "ответ"
      : lastDigit >= 2 && lastDigit <= 4
        ? "ответа"
        : "ответов";
  return `${count} ${word}`;
}

function getDurationGroup(days) {
  if (days >= 2 && days <= 3) return "weekend";
  if (days >= 4 && days <= 5) return "short";
  if (days >= 6 && days <= 8) return "week";
  return "long";
}

function getBudgetGroup(price) {
  if (price <= 800) return "budget";
  if (price <= 1500) return "comfort";
  return "premium";
}

function getSeasonGroup(date) {
  const monthsBySeason = {
    winter: ["декабря", "января", "февраля"],
    spring: ["марта", "апреля", "мая"],
    summer: ["июня", "июля", "августа"],
    autumn: ["сентября", "октября", "ноября"]
  };

  for (const [season, months] of Object.entries(monthsBySeason)) {
    if (months.some((month) => date.includes(month))) return season;
  }
  return "unknown";
}

function getToursMatchingFilters(excludedFilter = "", includeFavorites = true) {
  return tours.filter((tour) => {
    const matchesFilters = catalogFilters.every((filter) =>
      filter.id === excludedFilter || filter.matches(tour)
    );
    const matchesFavorite = !includeFavorites || !favoritesOnly || favorites.has(tour.id);
    return matchesFilters && matchesFavorite;
  });
}

function formatTourCount(count) {
  if (window.NomadI18n && window.NomadI18n.language !== "ru") {
    return window.NomadI18n.formatTourCount(count);
  }
  const lastTwoDigits = count % 100;
  const lastDigit = count % 10;
  const word = lastTwoDigits >= 11 && lastTwoDigits <= 14
    ? "туров"
    : lastDigit === 1
      ? "тур"
      : lastDigit >= 2 && lastDigit <= 4
        ? "тура"
        : "туров";
  return `${count} ${word}`;
}

function getNoToursReason() {
  const activeFilters = catalogFilters
    .filter((filter) => filter.control.value !== "all")
    .map((filter) => ({
      ...filter,
      selectedValue: filter.control.options[filter.control.selectedIndex].textContent.trim()
    }));
  const matchingWithoutFavorites = getToursMatchingFilters("", false);

  if (favoritesOnly && matchingWithoutFavorites.length > 0) {
    return `По выбранным условиям найдено ${formatTourCount(matchingWithoutFavorites.length)}, но среди избранного таких пока нет. Отключите фильтр «Избранное» или добавьте подходящий тур в избранное.`;
  }

  if (activeFilters.length === 0 && favoritesOnly) {
    return "Вы ещё не добавили туры в избранное. Нажмите на сердечко в карточке тура, чтобы сохранить его здесь.";
  }

  const filtersWithoutMatches = activeFilters.filter((filter) =>
    !tours.some((tour) => filter.matches(tour))
  );
  if (filtersWithoutMatches.length > 0) {
    const conditions = filtersWithoutMatches
      .map((filter) => `${filter.label}: «${filter.selectedValue}»`)
      .join("; ");
    return `В каталоге пока нет туров по выбранному условию: ${conditions}. Попробуйте выбрать другой вариант в этом фильтре.`;
  }

  if (activeFilters.length > 0) {
    const suggestions = activeFilters
      .map((filter) => ({
        label: filter.label,
        count: getToursMatchingFilters(filter.id).length
      }))
      .filter((suggestion) => suggestion.count > 0)
      .slice(0, 2)
      .map((suggestion) =>
        `Если убрать фильтр «${suggestion.label}», останется ${formatTourCount(suggestion.count)} по остальным критериям.`
      );
    const conditions = activeFilters
      .map((filter) => `${filter.label}: «${filter.selectedValue}»`)
      .join("; ");
    const suggestion = suggestions.length > 0
      ? ` ${suggestions.join(" ")}`
      : " Попробуйте ослабить или снять несколько условий.";
    return `По отдельности варианты для выбранных условий есть, но вместе они не совпадают ни с одним маршрутом: ${conditions}.${suggestion}`;
  }

  return "Сейчас туры не найдены. Попробуйте изменить фильтры или сбросить их.";
}

function renderTours() {
  let visibleTours = getToursMatchingFilters();

  if (sortFilter.value === "price-asc") visibleTours = [...visibleTours].sort((a, b) => a.price - b.price);
  if (sortFilter.value === "price-desc") visibleTours = [...visibleTours].sort((a, b) => b.price - a.price);

  catalogCount.textContent = favoritesOnly
    ? `${window.NomadI18n ? window.NomadI18n.translate("Избранное") : "Избранное"} · ${formatTourCount(visibleTours.length)}`
    : window.NomadI18n
      ? window.NomadI18n.formatCatalogCount(visibleTours.length)
      : `Найдено туров: ${visibleTours.length}`;

  if (visibleTours.length === 0) {
    activeTourGalleryTimers.forEach((timer) => window.clearInterval(timer));
    activeTourGalleryTimers.clear();
    grid.innerHTML = `
      <div class="catalog-empty">
        <strong>Подходящих туров пока нет</strong>
        <p><b>Причина:</b> ${escapeHtml(getNoToursReason())}</p>
        <span>Измените один из критериев или нажмите «Сбросить».</span>
      </div>
    `;
    return;
  }

  activeTourGalleryTimers.forEach((timer, photo) => stopTourGallery(photo));
  activeTourGalleryTimers.clear();
  grid.innerHTML = visibleTours.map((tour) => `
    <article class="tour-card">
      <div class="tour-photo" data-tour-id="${tour.id}" tabindex="0" role="group" aria-label="Фотографии тура: ${escapeHtml(tour.title)}">
        <img src="${escapeHtml(window.NomadTourDetails[tour.id].gallery[0].src)}" data-gallery-index="0" data-fallback-src="assets/images/${tour.country === "combo" ? "uzbekistan" : tour.country}.jpg" alt="${escapeHtml(window.NomadTourDetails[tour.id].gallery[0].alt)}" loading="lazy">
        ${renderImageCredit(window.NomadTourDetails[tour.id].gallery[0].src)}
        <span class="tour-gallery-count" data-gallery-count aria-hidden="true">01 / 05</span>
        <button class="tour-gallery-next" type="button" data-next-tour-photo aria-label="Следующее фото тура: ${escapeHtml(tour.title)}">›</button>
        <span class="tour-tag">${escapeHtml(countryNames[tour.country])}</span>
        <button class="tour-save${favorites.has(tour.id) ? " is-saved" : ""}" type="button" data-favorite="${tour.id}" aria-pressed="${favorites.has(tour.id)}" aria-label="${favorites.has(tour.id) ? "Убрать из" : "Добавить в"} избранное: ${escapeHtml(tour.title)}">${favorites.has(tour.id) ? "♥" : "♡"}</button>
      </div>
      <div class="tour-info">
        <div class="tour-location"><span>${escapeHtml(tourTypes[tour.type])}</span><span class="tour-rating"><span>★</span> 4.9</span></div>
        <h3>${escapeHtml(tour.title)}</h3>
        <div class="tour-meta"><span>${formatDays(tour.days)} · выезд ${escapeHtml(formatTourDate(tour.date))}</span><span class="tour-price">${formatCurrency(tour.price)} <small>/ чел.</small></span></div>
        <div class="tour-card-actions">
          <a class="tour-book tour-program-button" href="tour.html?tour=${encodeURIComponent(tour.id)}">Программа тура</a>
          <button class="tour-book tour-book-button" type="button" data-book-tour="${tour.id}">Забронировать</button>
        </div>
      </div>
    </article>
  `).join("");
}

document.addEventListener("nomad:language-change", renderTours);

function updateFavoritesCount() {
  favoritesCount.textContent = String(favorites.size);
  favoritesButton.setAttribute("aria-pressed", String(favoritesOnly));
  favoritesButton.classList.toggle("is-active", favoritesOnly);
}

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem("central-asia-travel-favorites") || "[]");
    return new Set(Array.isArray(saved) ? saved.filter((id) => tours.some((tour) => tour.id === id)) : []);
  } catch (error) {
    console.error("Could not load favorites.", error);
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem("central-asia-travel-favorites", JSON.stringify([...favorites]));
  } catch (error) {
    console.error("Could not save favorites.", error);
    catalogCount.textContent = "Не удалось сохранить избранное в этом браузере.";
  }
}

function syncFilters(country, type = "all", budget = "all") {
  countryFilter.value = country;
  typeFilter.value = type;
  durationFilter.value = "all";
  budgetFilter.value = budget || "all";
  interestFilter.value = "all";
  seasonFilter.value = "all";
  sortFilter.value = "recommended";
  favoritesOnly = false;
  updateFavoritesCount();
  renderTours();
}

function renderProgram(tour) {
  const dayLabel = window.NomadI18n ? window.NomadI18n.translate("День") : "День";
  const programDays = tour.program.map((day, index) => `<li><span>${dayLabel} ${index + 1}</span><p>${escapeHtml(day)}</p></li>`).join("");
  const included = tour.included.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  document.querySelector("#tour-dialog-content").innerHTML = `
    <p class="eyebrow"><span class="eyebrow-line"></span> ${escapeHtml(countryNames[tour.country])} · ${formatDays(tour.days)}</p>
    <h2 id="tour-dialog-title">${escapeHtml(tour.title)}</h2>
    <p class="tour-dialog-date">Ближайший выезд: ${escapeHtml(formatTourDate(tour.date))} · от ${formatCurrency(tour.price)} за человека</p>
    <h3>Программа по дням</h3><ol class="itinerary-list">${programDays}</ol>
    <h3>В стоимость включено</h3><ul class="included-list">${included}</ul>
  `;
  activeTourId = tour.id;
  tourDialog.showModal();
}

function populateBookingTours() {
  bookingTour.innerHTML = tours.map((tour) =>
    `<option value="${tour.id}">${escapeHtml(countryNames[tour.country])} — ${escapeHtml(tour.title)} (${formatCurrency(tour.price)})</option>`
  ).join("");
}

function calculateBooking() {
  const tour = tours.find((item) => item.id === bookingTour.value) || tours[0];
  const adults = Math.max(1, Number(adultCount.value) || 1);
  const children = Math.max(0, Number(childCount.value) || 0);
  const travelers = adults + children;
  const nights = Math.max(1, tour.days - 1);
  const basePrice = adults * tour.price + children * tour.price * 0.7;
  const transferPrice = bookingForm.elements.transfer.checked ? 180 : 0;
  const hotelPrice = bookingForm.elements.hotel.checked ? travelers * nights * 55 : 0;
  const photographerPrice = bookingForm.elements.photographer.checked ? 140 : 0;
  const total = basePrice + transferPrice + hotelPrice + photographerPrice;

  bookingTotal.textContent = formatCurrency(total);
  bookingBreakdown.textContent =
    `Тур: ${formatCurrency(basePrice)} · трансфер: ${formatCurrency(transferPrice)} · отель: ${formatCurrency(hotelPrice)} · фотограф: ${formatCurrency(photographerPrice)}`;
  document.querySelector("#booking-tour-name").textContent =
    `${countryNames[tour.country]} · ${formatDays(tour.days)} · ${formatCurrency(tour.price)} / взрослый`;
  return { tour, total };
}

function openBooking(tourId = tours[0].id) {
  bookingForm.reset();
  bookingTour.value = tourId;
  adultCount.value = "1";
  childCount.value = "0";
  calculateBooking();
  bookingDialog.showModal();
}

function loadCommunityPosts() {
  const samples = [
    {
      id: "sample-samarkand", user: "Ирина Волкова", handle: "@irina.v", initials: "ИВ",
      country: "Узбекистан", place: "Самарканд · площадь Регистан",
      text: "Приходите к Регистану ближе к вечеру: свет на мозаике меняется буквально на глазах. А после загляните за лепёшками на соседний базар — до сих пор вспоминаю этот запах.",
      date: "2 дня назад", tour: "Тур «Самарканд и Бухара»", likes: 24, liked: false,
      image: "assets/images/uzbekistan.jpg", imageAlt: "Архитектура Узбекистана",
      comments: [{ user: "Мария", text: "Спасибо за подсказку! В какое время лучше прийти?" }]
    },
    {
      id: "sample-issyk-kul", user: "Тимур Абдраев", handle: "@timur.a", initials: "ТА",
      country: "Кыргызстан", place: "Иссык-Куль · южный берег",
      text: "Тишина, горы в отражении воды и чай у костра после долгой дороги. Южный берег оказался совсем не про спешку. Обязательно выделите время на ущелье Сказка.",
      date: "4 дня назад", tour: "Тур «Иссык-Куль и Сон-Куль»", likes: 18, liked: false,
      image: "assets/images/kyrgyzstan.jpg", imageAlt: "Горное озеро Кыргызстана",
      comments: [{ user: "Алина", text: "Записала ущелье в список, спасибо!" }]
    },
    {
      id: "sample-xian", user: "Лиана Рахимова", handle: "@liana.r", initials: "ЛР",
      country: "Китай", place: "Сиань · квартал у барабанной башни",
      text: "После Терракотовой армии просто гуляйте без маршрута по старому городу. Вечером там невероятные фонари и маленькие семейные кафе. Оставьте свободный вечер.",
      date: "1 неделю назад", tour: "Тур «Пекин, Сиань и Великая стена»", likes: 31, liked: false,
      image: "assets/images/china.jpg", imageAlt: "Великая Китайская стена",
      comments: []
    }
  ];

  try {
    const savedPosts = localStorage.getItem(communityStorageKey);
    if (!savedPosts) return samples;
    const parsedPosts = JSON.parse(savedPosts);
    if (!Array.isArray(parsedPosts) || !parsedPosts.every(isValidCommunityPost)) {
      throw new TypeError("Invalid community post list.");
    }
    return parsedPosts;
  } catch (error) {
    console.error("Could not load community posts.", error);
    communityStatus.textContent = "Не удалось загрузить сохранённые посты. Показаны примеры публикаций.";
    return samples;
  }
}

function isValidCommunityPost(post) {
  return post && typeof post.id === "string" &&
    typeof post.user === "string" && typeof post.handle === "string" &&
    typeof post.initials === "string" && typeof post.country === "string" &&
    typeof post.place === "string" && typeof post.text === "string" &&
    typeof post.date === "string" && typeof post.tour === "string" &&
    typeof post.likes === "number" && typeof post.liked === "boolean" &&
    Array.isArray(post.comments) &&
    post.comments.every((comment) =>
      comment && typeof comment.user === "string" && typeof comment.text === "string"
    );
}

function saveCommunityPosts() {
  try {
    localStorage.setItem(communityStorageKey, JSON.stringify(communityPosts));
    return true;
  } catch (error) {
    console.error("Could not save community posts.", error);
    communityStatus.textContent = "Изменение видно до закрытия страницы, но не сохранилось в браузере.";
    return false;
  }
}

function renderCommunityPosts() {
  const visiblePosts = communityPosts.filter((post) => {
    if (communityFilter === "china") return post.country === "Китай";
    if (communityFilter === "central-asia") return post.country !== "Китай";
    return true;
  });

  if (visiblePosts.length === 0) {
    communityPostsElement.innerHTML = '<p class="community-empty">Пока здесь нет историй. Будьте первым, кто поделится маршрутом!</p>';
    return;
  }

  communityPostsElement.innerHTML = visiblePosts.map((post) => {
    const commentsOpen = openCommentThreads.has(post.id);
    const comments = commentsOpen ? `
      <div class="community-comments">
        ${post.comments.map((comment) => `
          <div class="community-comment"><span>↳</span><div><strong>${escapeHtml(comment.user)}</strong> ${escapeHtml(comment.text)}</div></div>
        `).join("")}
        <form class="comment-form" data-comment-form="${escapeHtml(post.id)}">
          <label class="sr-only" for="comment-${escapeHtml(post.id)}">Ваш комментарий</label>
          <input id="comment-${escapeHtml(post.id)}" name="comment" maxlength="180" placeholder="Написать комментарий…" required>
          <button type="submit">Ответить</button>
        </form>
      </div>
    ` : "";

    return `
      <article class="community-post">
        <div class="community-avatar" aria-hidden="true">${escapeHtml(post.initials)}</div>
        <div class="post-content">
          <div class="post-author-row"><strong class="post-author">${escapeHtml(post.user)}</strong><span class="post-handle">${escapeHtml(post.handle)}</span><span class="post-date">· ${escapeHtml(post.date)}</span></div>
          <span class="post-tour">${escapeHtml(post.tour)}</span>
          <p class="post-text">${escapeHtml(post.text)}</p>
          <p class="post-place"><span aria-hidden="true">⌖</span>${escapeHtml(post.place)} · ${escapeHtml(post.country)}</p>
          ${post.image ? `<img class="post-image" src="${escapeHtml(post.image)}" alt="${escapeHtml(post.imageAlt || "Фото из путешествия")}" loading="lazy">` : ""}
          <div class="post-actions">
            <button class="post-action${post.liked ? " is-liked" : ""}" type="button" data-community-like="${escapeHtml(post.id)}" aria-pressed="${post.liked}" aria-label="Нравится: ${post.likes}">
              <span aria-hidden="true">${post.liked ? "♥" : "♡"}</span>${post.likes}
            </button>
            <button class="post-action" type="button" data-community-comments="${escapeHtml(post.id)}" aria-expanded="${commentsOpen}">
              <span aria-hidden="true">▢</span>${formatCommentCount(post.comments.length)}
            </button>
          </div>
          ${comments}
        </div>
      </article>
    `;
  }).join("");
}

function resetCatalog() {
  countryFilter.value = "all";
  durationFilter.value = "all";
  typeFilter.value = "all";
  budgetFilter.value = "all";
  interestFilter.value = "all";
  seasonFilter.value = "all";
  sortFilter.value = "recommended";
  favoritesOnly = false;
  updateFavoritesCount();
  renderTours();
}

populateBookingTours();
renderTours();
renderCommunityPosts();
updateFavoritesCount();
calculateBooking();

const startDate = document.querySelector("#start-date");
startDate.min = new Date().toISOString().slice(0, 10);

document.querySelector("#quick-search").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  syncFilters(formData.get("country"), formData.get("type"), formData.get("budget"));
  document.querySelector("#catalog").scrollIntoView({ behavior: "smooth" });
});

[countryFilter, durationFilter, typeFilter, budgetFilter, interestFilter, seasonFilter, sortFilter].forEach((control) => {
  control.addEventListener("change", () => {
    favoritesOnly = false;
    updateFavoritesCount();
    renderTours();
  });
});

document.querySelector("#clear-filters").addEventListener("click", resetCatalog);

favoritesButton.addEventListener("click", () => {
  favoritesOnly = !favoritesOnly;
  if (favoritesOnly) {
    countryFilter.value = "all";
    durationFilter.value = "all";
    typeFilter.value = "all";
    budgetFilter.value = "all";
    interestFilter.value = "all";
    seasonFilter.value = "all";
  }
  updateFavoritesCount();
  renderTours();
  document.querySelector("#catalog").scrollIntoView({ behavior: "smooth" });
});

document.addEventListener("click", (event) => {
  const programButton = event.target.closest("[data-open-program]");
  if (programButton) {
    const tour = tours.find((item) => item.id === programButton.dataset.openProgram);
    if (tour) renderProgram(tour);
  }

  const bookingButton = event.target.closest("[data-book-tour]");
  if (bookingButton) openBooking(bookingButton.dataset.bookTour);

  if (event.target.closest("[data-open-booking]")) openBooking(bookingTour.value || tours[0].id);

  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    const id = favoriteButton.dataset.favorite;
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    saveFavorites();
    updateFavoritesCount();
    renderTours();
  }

  if (event.target.closest("[data-close-dialog]")) {
    event.target.closest("dialog").close();
  }
});

document.querySelector("#tour-dialog-book").addEventListener("click", () => {
  tourDialog.close();
  openBooking(activeTourId);
});

bookingForm.addEventListener("input", calculateBooking);
bookingForm.addEventListener("change", calculateBooking);

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const { tour, total } = calculateBooking();
  const message = document.querySelector("#confirmation-message");
  message.textContent =
    `Спасибо! Ваша бронь на тур «${tour.title}» (${formatCurrency(total)}) принята. Менеджер свяжется с вами в течение 15 минут.`;
  bookingDialog.close();
  bookingForm.reset();
  adultCount.value = "1";
  childCount.value = "0";
  bookingTour.value = tours[0].id;
  calculateBooking();
  confirmationDialog.showModal();
});

[tourDialog, bookingDialog, confirmationDialog].forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "Открыть меню" : "Закрыть меню");
  mainNav.classList.toggle("is-open", !expanded);
});

mainNav.addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  mainNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Открыть меню");
});

communityMessage.addEventListener("input", () => {
  characterCount.textContent = `${communityMessage.value.length} / 280`;
});

communityForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const details = new FormData(communityForm);
  const newPost = {
    id: `post-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    user: "Вы",
    handle: "@путешественник",
    initials: "ВЫ",
    country: details.get("country"),
    place: details.get("place").trim(),
    text: details.get("message").trim(),
    date: "только что",
    tour: "История путешественника",
    likes: 0,
    liked: false,
    comments: []
  };
  communityPosts.unshift(newPost);
  communityFilter = "all";
  communityFilters.forEach((button) => {
    const active = button.dataset.communityFilter === "all";
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderCommunityPosts();
  const saved = saveCommunityPosts();
  communityStatus.textContent = saved
    ? "Пост опубликован и сохранён в этом браузере."
    : communityStatus.textContent;
  communityForm.reset();
  characterCount.textContent = "0 / 280";
});

communityFilters.forEach((button) => {
  button.addEventListener("click", () => {
    communityFilter = button.dataset.communityFilter;
    communityFilters.forEach((filterButton) => {
      const active = filterButton === button;
      filterButton.classList.toggle("is-active", active);
      filterButton.setAttribute("aria-pressed", String(active));
    });
    renderCommunityPosts();
  });
});

communityPostsElement.addEventListener("click", (event) => {
  const likeButton = event.target.closest("[data-community-like]");
  if (likeButton) {
    const post = communityPosts.find((item) => item.id === likeButton.dataset.communityLike);
    if (!post) return;
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
    renderCommunityPosts();
    saveCommunityPosts();
    return;
  }

  const commentsButton = event.target.closest("[data-community-comments]");
  if (commentsButton) {
    const postId = commentsButton.dataset.communityComments;
    if (openCommentThreads.has(postId)) openCommentThreads.delete(postId);
    else openCommentThreads.add(postId);
    renderCommunityPosts();
  }
});

communityPostsElement.addEventListener("submit", (event) => {
  const commentForm = event.target.closest("[data-comment-form]");
  if (!commentForm) return;
  event.preventDefault();
  const post = communityPosts.find((item) => item.id === commentForm.dataset.commentForm);
  if (!post) return;
  const comment = new FormData(commentForm).get("comment").trim();
  post.comments.push({ user: "Вы", text: comment });
  openCommentThreads.add(post.id);
  renderCommunityPosts();
  saveCommunityPosts();
});

document.querySelector(".community-join").addEventListener("click", () => {
  communityForm.scrollIntoView({ behavior: "smooth", block: "center" });
  communityMessage.focus({ preventScroll: true });
});

const pageParams = new URLSearchParams(window.location.search);
const requestedCountry = pageParams.get("country");
if (requestedCountry && requestedCountry !== "combo" && countryNames[requestedCountry]) {
  syncFilters(requestedCountry);
}

const requestedTourId = pageParams.get("tour");
const requestedTour = tours.find((tour) =>
  tour.id === requestedTourId && (!requestedCountry || tour.country === requestedCountry)
);
if (requestedTour) renderProgram(requestedTour);

const revealTargets = document.querySelectorAll(
  ".trust-strip, .country-guide .section-heading, .country-grid > *, " +
  ".destinations .section-heading, .catalog-toolbar, .catalog-summary, .tour-grid, " +
  ".planner, .community-heading, .community-layout, .quote-band, .testimonials, " +
  ".contests, .why-us, .closing-cta"
);
const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

if ("IntersectionObserver" in window && !reducedMotionPreference.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.01, rootMargin: "0px 0px -36px 0px" });

  revealTargets.forEach((element) => {
    element.classList.add("scroll-reveal");
    revealObserver.observe(element);
  });
}
}
