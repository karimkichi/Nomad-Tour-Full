(() => {
  const photos = {
    charyn: { src: "assets/images/kazakhstan.jpg", alt: "Красные скалы Чарынского каньона" },
    kolsai: { src: "assets/images/places/kazakhstan-kolsai.jpg", alt: "Кольсайское озеро среди гор" },
    mangystau: { src: "assets/images/places/kazakhstan-bozzhyra.jpg", alt: "Скальные башни урочища Бозжыра" },
    almaty: { src: "assets/images/places/kazakhstan-almaty.jpg", alt: "Горные склоны Шымбулака над Алматы" },
    turkistan: { src: "assets/images/places/kazakhstan-turkistan.jpg", alt: "Мавзолей Ходжи Ахмеда Ясави в Туркестане" },
    registan: { src: "assets/images/uzbekistan.jpg", alt: "Медресе Регистан в Самарканде" },
    bukhara: { src: "assets/images/places/uzbekistan-bukhara-panorama.jpg", alt: "Исторический центр Бухары с бирюзовыми куполами" },
    khiva: { src: "assets/images/places/uzbekistan-khiva.jpg", alt: "Крепость Ичан-Кала в Хиве" },
    fergana: { src: "assets/images/places/uzbekistan-fergana-valley.jpg", alt: "Лошади на горном пастбище среди заснеженных вершин" },
    shahZinda: { src: "assets/images/places/uzbekistan-shah-i-zinda.jpg", alt: "Мавзолеи ансамбля Шахи-Зинда в Самарканде" },
    issykKul: { src: "assets/images/kyrgyzstan.jpg", alt: "Озеро Иссык-Куль на фоне гор" },
    sonKul: { src: "assets/images/places/kyrgyzstan-son-kul.jpg", alt: "Юрты у высокогорного озера Сон-Куль" },
    alaArcha: { src: "assets/images/places/kyrgyzstan-ala-archa.jpg", alt: "Горные вершины национального парка Ала-Арча" },
    issykAta: { src: "assets/images/places/kyrgyzstan-issyk-ata.jpg", alt: "Водопад в ущелье Иссык-Ата" },
    skazka: { src: "assets/images/places/kyrgyzstan-skazka.jpg", alt: "Каньон Сказка на южном берегу Иссык-Куля" },
    fanMountains: { src: "assets/images/tajikistan.jpg", alt: "Пейзаж Фанских гор в Таджикистане" },
    iskanderkul: { src: "assets/images/places/tajikistan-iskanderkul.jpg", alt: "Озеро Искандеркуль среди гор" },
    sevenLakes: { src: "assets/images/places/tajikistan-seven-lakes.jpg", alt: "Горные озёра Фанских гор" },
    pamir: { src: "assets/images/places/tajikistan-pamir.jpg", alt: "Дорога по высокогорному Памирскому тракту" },
    hissar: { src: "assets/images/places/tajikistan-hissar.jpg", alt: "Историческая крепость Гиссар" },
    darvaza: { src: "assets/images/turkmenistan.jpg", alt: "Огни кратера Дарваза в пустыне Каракумы" },
    merv: { src: "assets/images/places/turkmenistan-merv.jpg", alt: "Руины древнего города Мерв" },
    ashgabat: { src: "assets/images/places/turkmenistan-ashgabat.jpg", alt: "Беломраморные здания Ашхабада" },
    nisa: { src: "assets/images/places/turkmenistan-nisa.jpg", alt: "Крепостные стены древней Нисы" },
    gonur: { src: "assets/images/places/turkmenistan-gonur.jpg", alt: "Руины древнего поселения Гонур-Депе" },
    greatWall: { src: "assets/images/china.jpg", alt: "Великая Китайская стена среди гор" },
    forbiddenCity: { src: "assets/images/places/china-forbidden-city.jpg", alt: "Павильон Запретного города в Пекине" },
    terracotta: { src: "assets/images/places/china-terracotta-army.jpg", alt: "Фигуры Терракотовой армии в Сиане" },
    xianWall: { src: "assets/images/places/china-xian-wall.jpg", alt: "Городская стена древнего Сианя" },
    temple: { src: "assets/images/places/china-temple-of-heaven.jpg", alt: "Храм Неба в Пекине" }
  };

  window.NomadTourDetails = {
    "kazakhstan-charyn": {
      purpose: "Пройти по Долине замков, увидеть горные озёра Кольсай и познакомиться с предгорьями Алматы.",
      story: "Чарынская долина складывалась под действием воды и ветра на протяжении миллионов лет. Кольсайские озёра лежат среди хребтов Северного Тянь-Шаня, рядом с дорогами, которыми веками пользовались жители горных долин.",
      gallery: [photos.charyn, photos.kolsai, photos.almaty, photos.turkistan, photos.mangystau]
    },
    "kazakhstan-mangystau": {
      purpose: "Исследовать плато Устюрт и скальные ландшафты Мангистау в сопровождении местного гида.",
      story: "Мангистау — край пустынных плато и древних берегов Каспия. Подземные мечети и некрополи, в том числе Бекет-Ата, остаются важными местами паломничества и памяти региона.",
      gallery: [photos.mangystau, photos.turkistan, photos.charyn, photos.almaty, photos.kolsai]
    },
    "kazakhstan-kolsai-spring": {
      purpose: "Встретить весну у Кольсайских озёр и увидеть контраст горных пейзажей с красными стенами Чарына.",
      story: "Озёра Кольсай образуют цепочку высокогорных водоёмов в Заилийском Алатау. Их окрестности издавна были частью сезонных маршрутов между долинами, пастбищами и предгорьями.",
      gallery: [photos.kolsai, photos.charyn, photos.almaty, photos.turkistan, photos.mangystau]
    },
    "uzbekistan-silk-cities": {
      purpose: "Проследить путь от Ташкента к архитектурным ансамблям Самарканда и Бухары.",
      story: "Самарканд и Бухара были крупными центрами торговли и учёности на Шёлковом пути. Площадь Регистан формировалась в XV–XVII веках, а старые кварталы Бухары хранят следы караванной торговли и ремесленных традиций.",
      gallery: [photos.registan, photos.bukhara, photos.khiva, photos.shahZinda, photos.fergana]
    },
    "uzbekistan-khiva": {
      purpose: "Погрузиться в атмосферу крепостных городов Хивы и Бухары и познакомиться с местной кухней.",
      story: "Ичан-Кала в Хиве сохраняет облик укреплённого оазисного города с медресе, минаретами и дворцами. Бухара развивалась как важная остановка караванов между Востоком и Западом.",
      gallery: [photos.khiva, photos.bukhara, photos.registan, photos.shahZinda, photos.fergana]
    },
    "uzbekistan-fergana-ethno": {
      purpose: "Увидеть, как создают керамику и шёлк, и познакомиться с мастерами Ферганской долины.",
      story: "Ферганская долина известна ремесленными центрами: Риштаном с его керамикой и Маргиланом, связанным с шёлкоткачеством. Традиционные мастерские здесь остаются частью повседневной жизни.",
      gallery: [photos.fergana, photos.registan, photos.bukhara, photos.khiva, photos.shahZinda]
    },
    "uzbekistan-samarkand-tastes": {
      purpose: "Соединить знакомство с Самаркандом, ремесленными мастерскими и местной кухней.",
      story: "Самарканд был перекрёстком торговых путей и культур. Его базары и мастерские продолжают традиции, сформировавшиеся вокруг караванной торговли и знаменитых городских ансамблей.",
      gallery: [photos.registan, photos.shahZinda, photos.bukhara, photos.khiva, photos.fergana]
    },
    "kyrgyzstan-issyk-kul": {
      purpose: "Увидеть два больших горных озера, пройти по ущельям и провести ночь в юрточном лагере.",
      story: "Иссык-Куль лежит на древнем пути между степями Центральной Азии и Китаем; на его берегах сохранились петроглифы. На Сон-Куле летом продолжается кочевой уклад: пастухи поднимаются на жайлоо и ставят юрты.",
      gallery: [photos.sonKul, photos.issykKul, photos.skazka, photos.alaArcha, photos.issykAta]
    },
    "kyrgyzstan-ala-archa": {
      purpose: "Познакомиться с Бишкеком и отправиться в горный треккинг по национальному парку Ала-Арча.",
      story: "Ала-Арча стала одним из самых доступных горных районов для жителей Бишкека. Ущелье с ледниками, быстрыми реками и тропами позволяет увидеть ландшафты Тянь-Шаня недалеко от столицы.",
      gallery: [photos.alaArcha, photos.issykAta, photos.sonKul, photos.issykKul, photos.skazka]
    },
    "kyrgyzstan-family-issyk-kul": {
      purpose: "Провести спокойные дни у озера, увидеть петроглифы и путешествовать в удобном семейном темпе.",
      story: "Берега Иссык-Куля были заселены с древности: об этом напоминают каменные петроглифы у Чолпон-Аты. Сегодня озеро объединяет пляжный отдых, горные виды и небольшие исторические остановки.",
      gallery: [photos.issykKul, photos.skazka, photos.sonKul, photos.alaArcha, photos.issykAta]
    },
    "kyrgyzstan-wellness-ysyk-ata": {
      purpose: "Сочетать прогулки по горному ущелью Иссык-Ата с отдыхом у термальных источников.",
      story: "Иссык-Ата известна горячими минеральными источниками, которыми пользуются уже много поколений. Горная долина и водопады делают её природным местом отдыха неподалёку от Бишкека.",
      gallery: [photos.issykAta, photos.alaArcha, photos.sonKul, photos.skazka, photos.issykKul]
    },
    "kyrgyzstan-issyk-family-weekend": {
      purpose: "Коротко отдохнуть на Иссык-Куле, провести время у воды и посетить петроглифы Чолпон-Аты.",
      story: "Иссык-Куль — одно из крупнейших высокогорных озёр мира. Побережье сочетает пляжи, горные панорамы и памятники древних культур, поэтому подходит для короткого путешествия всей семьёй.",
      gallery: [photos.issykKul, photos.skazka, photos.sonKul, photos.alaArcha, photos.issykAta]
    },
    "tajikistan-fan": {
      purpose: "Увидеть Искандеркуль, водопад Фанская Ниагара и каскад горных озёр.",
      story: "Фанские горы издавна связывали небольшие селения тропами и перевалами. Название Искандеркуль местные предания связывают с Александром Македонским; вокруг озера сложились собственные легенды и маршруты.",
      gallery: [photos.iskanderkul, photos.sevenLakes, photos.pamir, photos.hissar, photos.fanMountains]
    },
    "tajikistan-pamir": {
      purpose: "Проехать по высокогорному Памирскому тракту, увидеть долины и познакомиться с жизнью горных поселений.",
      story: "Памирские долины веками связывали сообщества по обе стороны высоких перевалов. Современный тракт проходит через места с разными языками и традициями, а сама дорога стала одним из самых известных горных маршрутов региона.",
      gallery: [photos.pamir, photos.iskanderkul, photos.sevenLakes, photos.hissar, photos.fanMountains]
    },
    "tajikistan-dushanbe-hissar": {
      purpose: "Открыть Душанбе и посетить крепость Гиссар с её историческим ансамблем.",
      story: "Крепость Гиссар и расположенные рядом медресе напоминают о многовековой истории региона. Сегодня этот музейный комплекс помогает представить жизнь города и окрестностей в разные эпохи.",
      gallery: [photos.hissar, photos.pamir, photos.iskanderkul, photos.sevenLakes, photos.fanMountains]
    },
    "turkmenistan-darvaza": {
      purpose: "Проехать через Каракумы и увидеть огни кратера Дарваза на фоне пустынного неба.",
      story: "Каракумы занимают большую часть Туркменистана и лежат на территории древних путей между оазисами. Кратер Дарваза стал современным символом пустыни и особенно впечатляет после заката.",
      gallery: [photos.darvaza, photos.ashgabat, photos.merv, photos.nisa, photos.gonur]
    },
    "turkmenistan-merv": {
      purpose: "Исследовать руины древнего Мерва и увидеть архитектуру современной столицы Ашхабада.",
      story: "Мерв был одним из крупнейших городов-оазисов Шёлкового пути и важным центром торговли и науки. Археологический парк объединяет памятники разных эпох и входит в список Всемирного наследия ЮНЕСКО.",
      gallery: [photos.merv, photos.gonur, photos.ashgabat, photos.nisa, photos.darvaza]
    },
    "turkmenistan-karakum-expedition": {
      purpose: "Отправиться на внедорожниках через пустыню, провести вечер у Дарвазы и встретить рассвет в Каракумах.",
      story: "Пустынные маршруты Туркменистана соединяют редкие оазисы и древние поселения. Путешествие показывает, как меняется ландшафт Каракумов от дневного зноя до прохладной ночи.",
      gallery: [photos.darvaza, photos.merv, photos.gonur, photos.ashgabat, photos.nisa]
    },
    "turkmenistan-nisa-weekend": {
      purpose: "Познакомиться с Ашхабадом и посетить крепости древней Нисы у подножия Копетдага.",
      story: "Старая Ниса была одним из центров Парфянского государства. Её дворцовые и крепостные руины, включённые в список Всемирного наследия ЮНЕСКО, соседствуют с современным Ашхабадом.",
      gallery: [photos.nisa, photos.ashgabat, photos.merv, photos.gonur, photos.darvaza]
    },
    "combo-silk-road": {
      purpose: "Побывать в Алматы и Самарканде, соединяя современный ритм города с памятниками Шёлкового пути.",
      story: "Самарканд был одним из главных узлов Шёлкового пути, а Алматы вырос у подножия Тянь-Шаня на месте старых поселений и торговых дорог. Маршрут показывает два разных, но связанных историей региона.",
      gallery: [photos.registan, photos.almaty, photos.shahZinda, photos.bukhara, photos.charyn]
    },
    "combo-five-countries": {
      purpose: "За одну поездку увидеть пять стран, меняя степные и горные пейзажи на старинные города и пустынные маршруты.",
      story: "Центральная Азия веками была пространством обмена между кочевыми степями, горными долинами и городами-оазисами. Каждый участок маршрута раскрывает собственную культуру и исторический слой региона.",
      gallery: [photos.registan, photos.charyn, photos.issykKul, photos.pamir, photos.darvaza]
    },
    "china-beijing-xian": {
      purpose: "Познакомиться с императорским Пекином, Великой Китайской стеной и древней столицей Сианем.",
      story: "Пекин хранит дворцы династий Мин и Цин, а Сиань был столицей нескольких ранних династий и восточным началом Шёлкового пути. Терракотовая армия создана в III веке до нашей эры для усыпальницы императора Цинь Шихуанди.",
      gallery: [photos.greatWall, photos.forbiddenCity, photos.temple, photos.terracotta, photos.xianWall]
    },
    "china-beijing-weekend": {
      purpose: "За три дня увидеть главные исторические места Пекина, попробовать местную кухню и пройтись по хутунам.",
      story: "Запретный город был резиденцией китайских императоров династий Мин и Цин. Храм Неба использовался для государственных церемоний, а старые хутуны сохраняют более камерный облик исторического Пекина.",
      gallery: [photos.forbiddenCity, photos.temple, photos.greatWall, photos.xianWall, photos.terracotta]
    }
  };
})();
