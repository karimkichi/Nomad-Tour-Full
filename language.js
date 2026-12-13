(() => {
  const languages = {
    ru: { label: "Русский", locale: "ru-RU" },
    kk: { label: "Қазақша", locale: "kk-KZ" },
    ky: { label: "Кыргызча", locale: "ky-KG" },
    tg: { label: "Тоҷикӣ", locale: "tg-TJ" },
    tk: { label: "Türkmençe", locale: "tk-TM" },
    uz: { label: "O‘zbekcha", locale: "uz-UZ" },
    "zh-CN": { label: "中文", locale: "zh-CN" },
    en: { label: "English", locale: "en" }
  };
  const languageOrder = ["ru", "kk", "ky", "tg", "tk", "uz", "zh-CN", "en"];
  const languagePickerLabels = {
    ru: { full: "RU · Русский", compact: "RUS" },
    kk: { full: "KK · Қазақша", compact: "KAZ" },
    ky: { full: "KY · Кыргызча", compact: "KYR" },
    tg: { full: "TG · Тоҷикӣ", compact: "TAJ" },
    tk: { full: "TK · Türkmençe", compact: "TKM" },
    uz: { full: "UZ · O‘zbekcha", compact: "UZB" },
    "zh-CN": { full: "中文", compact: "CHN" },
    en: { full: "EN · English", compact: "ENG" }
  };
  const translationRows = [
    ["Главная", "Home", "首页", "Басты бет", "Башкы бет", "Bosh sahifa", "Саҳифаи асосӣ", "Baş sahypa"],
    ["Страны", "Countries", "国家", "Елдер", "Өлкөлөр", "Mamlakatlar", "Кишварҳо", "Ýurtlar"],
    ["Каталог туров", "Tours", "旅行目录", "Турлар каталогы", "Турлар каталогу", "Sayohatlar", "Феҳристи саёҳатҳо", "Syýahatlar"],
    ["Конкурсы", "Contests", "比赛", "Байқаулар", "Сынактар", "Tanlovlar", "Озмунҳо", "Bäsleşikler"],
    ["Конструктор", "Trip planner", "行程规划", "Сапар жоспарлаушысы", "Сапар пландоочу", "Sayohat rejalashtirgichi", "Банақшагири сафар", "Syýahat meýilleşdiriji"],
    ["Сообщество", "Community", "旅行社区", "Қауымдастық", "Коомчулук", "Hamjamiyat", "Ҷомеа", "Jemgyýet"],
    ["Отзывы", "Reviews", "评价", "Пікірлер", "Пикирлер", "Sharhlar", "Бознигариҳо", "Synlar"],
    ["Контакты", "Contacts", "联系方式", "Байланыс", "Байланыш", "Aloqa", "Тамос", "Habarlaşmak"],
    ["Цвета", "Theme", "主题", "Түс", "Түс", "Ranglar", "Рангҳо", "Reňkler"],
    ["Настроить цвета сайта", "Change site theme", "更改网站主题", "Сайт түстерін өзгерту", "Сайттын түсүн өзгөртүү", "Sayt ranglarini o‘zgartirish", "Тағйир додани ранги сомона", "Sahypanyň reňklerini üýtgetmek"],
    ["Избранное", "Saved tours", "收藏的旅行", "Таңдаулы турлар", "Тандалган турлар", "Sevimli sayohatlar", "Саёҳатҳои писандида", "Saýlanan syýahatlar"],
    ["Показать избранные туры", "Show saved tours", "显示收藏的旅行", "Таңдаулы турларды көрсету", "Тандалган турларды көрсөтүү", "Sevimli sayohatlarni ko‘rsatish", "Нишон додани саёҳатҳои писандида", "Saýlanan syýahatlary görkezmek"],
    ["Подобрать тур", "Find a tour", "选择旅行", "Тур таңдау", "Тур тандоо", "Sayohat tanlash", "Интихоби саёҳат", "Syýahat saýlamak"],
    ["Язык сайта", "Site language", "网站语言", "Сайт тілі", "Сайт тили", "Sayt tili", "Забони сомона", "Sahypanyň dili"],
    ["Кочевник · сезон 2027", "Nomad · 2027 season", "游牧之旅 · 2027季", "Көшпенді · 2027 маусымы", "Көчмөн · 2027-жылкы сезон", "Ko‘chmanchi · 2027-yil mavsumi", "Кӯчманчӣ · мавсими 2027", "Göçme · 2027 möwsümi"],
    ["Откройте сердце", "Discover the heart", "探索……的魅力", "Жүрегін ашыңыз", "Жүрөгүн ачыңыз", "Qalbini kashf eting", "Кашф кунед", "Kalbini açyň"],
    ["Великого", "of the Great", "伟大的", "Ұлы", "Улуу", "Buyuk", "Бузурги", "Beýik"],
    ["Шёлкового пути.", "Silk Road.", "丝绸之路。", "Жібек жолының.", "Жибек жолунун.", "Ipak yo‘lini.", "Роҳи абрешимро.", "Ýüpek ýoluny."],
    ["Авторские путешествия по Средней Азии и Китаю — с местными гидами, небольшими группами и временем на настоящие открытия.", "Curated journeys across Central Asia and China with local guides, small groups, and time for real discoveries.", "跟随当地向导，以小团形式探索中亚和中国，留出时间发现真正的惊喜。", "Орталық Азия мен Қытайға жергілікті гидтермен, шағын топтармен және шынайы жаңалықтарға уақыт бөлетін авторлық саяхаттар.", "Борбордук Азия менен Кытайга жергиликтүү гиддер, чакан топтор жана чыныгы ачылыштарга убакыт бөлүнгөн автордук саякаттар.", "Mahalliy gidlar va kichik guruhlar bilan Markaziy Osiyo hamda Xitoy bo‘ylab chinakam kashfiyotlarga vaqt ajratilgan sayohatlar.", "Саёҳатҳои вижа дар Осиёи Марказӣ ва Чин бо роҳбаладони маҳаллӣ, гурӯҳҳои хурд ва вақти кофӣ барои кашфиёти воқеӣ.", "Ýerli ýolbeletler, kiçi toparlar we täze açyşlar üçin ýeterlik wagt bilen Merkezi Aziýa we Hytaýa syýahatlar."],
    ["Смотреть туры", "Browse tours", "查看旅行", "Турларды көру", "Турларды көрүү", "Sayohatlarni ko‘rish", "Дидани саёҳатҳо", "Syýahatlara seretmek"],
    ["Подберите направление за минуту", "Find your destination in a minute", "一分钟选好目的地", "Бағытты бір минутта таңдаңыз", "Багытты бир мүнөттө тандаңыз", "Manzilni bir daqiqada tanlang", "Самтро дар як дақиқа интихоб кунед", "Ugry bir minutda saýlaň"],
    ["Страна", "Country", "国家", "Ел", "Өлкө", "Mamlakat", "Кишвар", "Ýurt"],
    ["Все страны", "All countries", "所有国家", "Барлық елдер", "Бардык өлкөлөр", "Barcha mamlakatlar", "Ҳамаи кишварҳо", "Ähli ýurtlar"],
    ["Любой формат", "Any style", "不限类型", "Кез келген формат", "Каалаган формат", "Istalgan uslub", "Ҳар гуна услуб", "Islendik görnüş"],
    ["Тип отдыха", "Trip style", "旅行类型", "Демалыс түрі", "Эс алуу түрү", "Sayohat turi", "Навъи саёҳат", "Dynç alyş görnüşi"],
    ["Бюджет на человека", "Budget per person", "人均预算", "Бір адамға бюджет", "Бир адамга бюджет", "Bir kishi uchun budjet", "Буҷет барои як нафар", "Bir adam üçin býujet"],
    ["Любой бюджет", "Any budget", "不限预算", "Кез келген бюджет", "Каалаган бюджет", "Istalgan budjet", "Ҳар гуна буҷет", "Islendik býujet"],
    ["Найти туры", "Find tours", "查找旅行", "Турларды табу", "Турларды табуу", "Sayohatlarni topish", "Ҷустуҷӯи саёҳатҳо", "Syýahatlary tapmak"],
    ["Шесть стран — тысячи историй", "Six countries — thousands of stories", "六个国家，千百种故事", "Алты ел — мыңдаған оқиға", "Алты өлкө — миңдеген окуя", "Olti mamlakat — minglab hikoyalar", "Шаш кишвар — ҳазорҳо ҳикоя", "Alty ýurt — müňlerçe hekaýa"],
    ["НЕ ПРОСТО ТУРЫ — ПУТЕШЕСТВИЯ С ХАРАКТЕРОМ", "MORE THAN TOURS — JOURNEYS WITH CHARACTER", "不只是旅行，更是独特旅程", "ЖАЙ ҒАНА ТУР ЕМЕС — ЕРЕКШЕ САЯХАТ", "ЖӨН ГАНА ТУР ЭМЕС — ӨЗГӨЧӨ САЯКАТ", "ODDIY SAYOHAT EMAS — O‘ZIGA XOS SAFAR", "НА ФАҚАТ САЁҲАТ — САФАРИ ХОС", "DIŇE SYÝAHAT DÄL — AÝRATYN SYÝAHATLAR"],
    ["Малые группы", "Small groups", "小团出行", "Шағын топтар", "Чакан топтор", "Kichik guruhlar", "Гурӯҳҳои хурд", "Kiçi toparlar"],
    ["Местные гиды", "Local guides", "当地向导", "Жергілікті гидтер", "Жергиликтүү гиддер", "Mahalliy gidlar", "Роҳбаладони маҳаллӣ", "Ýerli ýolbeletler"],
    ["Маршруты вне шаблонов", "Off-the-beaten-path routes", "非传统路线", "Қалыптан тыс маршруттар", "Өзгөчө маршруттар", "Noodatiy yo‘nalishlar", "Масирҳои ғайриодӣ", "Adaty däl ugurlar"],
    ["Путеводитель", "Travel guide", "旅行指南", "Саяхат жолсілтемесі", "Саякат жол көрсөткүчү", "Sayohat qo‘llanmasi", "Роҳнамои саёҳат", "Syýahat gollanmasy"],
    ["Шесть стран.", "Six countries.", "六个国家。", "Алты ел.", "Алты өлкө.", "Olti mamlakat.", "Шаш кишвар.", "Alty ýurt."],
    ["Один большой мир.", "One vast world.", "同一个广阔世界。", "Бір үлкен әлем.", "Бир чоң дүйнө.", "Yagona ulkan dunyo.", "Як ҷаҳони бузург.", "Bir uly dünýä."],
    ["Выберите страну — каталог покажет подходящие маршруты и места, ради которых стоит отправиться в путь.", "Choose a country to explore matching routes and places worth travelling for.", "选择国家，查看适合的路线与值得前往的景点。", "Елді таңдаңыз — каталог лайықты бағыттар мен көрікті жерлерді көрсетеді.", "Өлкөнү тандаңыз — каталог ылайыктуу маршруттарды жана көрүүгө арзырлык жерлерди көрсөтөт.", "Mamlakatni tanlang — katalog mos yo‘nalishlar va borishga arzigulik joylarni ko‘rsatadi.", "Кишварро интихоб кунед — феҳрист масирҳо ва ҷойҳои ҷолибро нишон медиҳад.", "Ýurdy saýlaň — katalog laýyk ugurlary we görmäge mynasyp ýerleri görkezer."],
    ["Каталог путешествий", "Tour catalogue", "旅行目录", "Саяхаттар каталогы", "Саякаттар каталогу", "Sayohatlar katalogi", "Феҳристи саёҳатҳо", "Syýahatlar katalogy"],
    ["Выберите свой", "Choose your", "选择你的", "Өзіңізге лайық", "Өзүңүзгө ылайык", "O‘zingizga mos", "Интихоб кунед", "Özüňize laýyk"],
    ["маршрут.", "route.", "路线。", "маршрутты.", "маршрутту.", "yo‘nalishni.", "масирро.", "ugry."],
    ["Продуманные программы, проверенные гиды и честная стоимость. Откройте программу тура или сразу рассчитайте поездку.", "Thoughtful itineraries, trusted guides, and clear pricing. Explore a tour plan or estimate your trip.", "精心设计的行程、可靠的向导和透明的价格。查看行程或估算费用。", "Ойластырылған бағдарлама, сенімді гидтер және ашық баға. Тур бағдарламасын көріңіз немесе сапар құнын есептеңіз.", "Ойлонулган программа, ишенимдүү гиддер жана ачык баа. Турдун планын көрүңүз же сапардын баасын эсептеңиз.", "Puxta dasturlar, ishonchli gidlar va ochiq narxlar. Sayohat dasturini ko‘ring yoki xarajatni hisoblang.", "Барномаҳои хуб андешидашуда, роҳбаладони боэътимод ва нархи шаффоф. Барномаро бинед ё хароҷотро ҳисоб кунед.", "Oýlanyşykly maksatnamalar, ygtybarly ýolbeletler we aýdyň bahalar. Maksatnama bilen tanyşyň ýa-da çykdajyny hasaplaň."],
    ["Длительность", "Duration", "时长", "Ұзақтығы", "Узактыгы", "Davomiyligi", "Давомнокӣ", "Dowamlylygy"],
    ["Любая", "Any", "不限", "Кез келген", "Каалаган", "Istalgan", "Ҳар гуна", "Islendik"],
    ["Тип отдыха", "Trip type", "旅行类型", "Демалыс түрі", "Эс алуу түрү", "Sayohat turi", "Навъи саёҳат", "Syýahat görnüşi"],
    ["Любой тип", "Any type", "不限类型", "Кез келген түрі", "Каалаган түрү", "Istalgan tur", "Ҳар гуна намуд", "Islendik görnüş"],
    ["Что хочется увидеть", "What would you like to see?", "想看什么？", "Нені көргіңіз келеді?", "Эмнени көргүңүз келет?", "Nimani ko‘rmoqchisiz?", "Чиро дидан мехоҳед?", "Näme görmek isleýärsiňiz?"],
    ["Любые впечатления", "Any experience", "不限体验", "Кез келген әсер", "Каалаган таасир", "Istalgan taassurot", "Ҳар гуна таассурот", "Islendik täsir"],
    ["Сезон поездки", "Travel season", "出行季节", "Сапар маусымы", "Сапар мезгили", "Sayohat mavsumi", "Мавсими сафар", "Syýahat möwsümi"],
    ["Любой сезон", "Any season", "不限季节", "Кез келген маусым", "Каалаган мезгил", "Istalgan fasl", "Ҳар мавсим", "Islendik möwsüm"],
    ["Сортировка", "Sort by", "排序", "Сұрыптау", "Иреттөө", "Saralash", "Тартиб", "Tertiplemek"],
    ["Рекомендуемые", "Recommended", "推荐", "Ұсынылған", "Сунушталган", "Tavsiya etilgan", "Тавсияшаванда", "Maslahat berilýän"],
    ["Сначала бюджетные", "Lowest price first", "价格从低到高", "Алдымен арзан", "Адегенде арзаны", "Avval arzonlari", "Аввал арзонтарин", "Ilki arzanlary"],
    ["Сначала премиум", "Highest price first", "价格从高到低", "Алдымен премиум", "Адегенде премиум", "Avval premium", "Аввал гаронтарин", "Ilki premium"],
    ["Сбросить", "Reset", "重置", "Қалпына келтіру", "Тазалоо", "Tozalash", "Бозсозӣ", "Arassalamak"],
    ["Стоимость указана за 1 человека", "Price per person", "价格为每人价格", "Баға 1 адамға көрсетілген", "Баасы бир адамга көрсөтүлгөн", "Narx bir kishi uchun", "Нарх барои як нафар", "Baha bir adam üçin"],
    ["Подходящих туров пока нет", "No matching tours yet", "暂时没有符合条件的旅行", "Әзірге сәйкес турлар жоқ", "Азырынча ылайыктуу турлар жок", "Hozircha mos sayohatlar yo‘q", "Ҳоло саёҳати мувофиқ нест", "Häzirlikçe laýyk syýahat ýok"],
    ["Программа тура", "Tour itinerary", "旅行行程", "Тур бағдарламасы", "Турдун программасы", "Sayohat dasturi", "Барномаи саёҳат", "Syýahat maksatnamasy"],
    ["День", "Day", "第", "Күн", "Күн", "Kun", "Рӯз", "Gün"],
    ["Выезд:", "Departure:", "出发：", "Жолға шығу:", "Жолго чыгуу:", "Jo‘nab ketish:", "Сафар:", "Ýola çykmak:"],
    ["выезд", "departure", "出发", "жолға шығу", "жолго чыгуу", "jo‘nab ketish", "сафар", "ýola çykmak"],
    ["/ чел.", "/ person", "/ 人", "/ адам", "/ адам", "/ kishi", "/ нафар", "/ adam"],
    ["Забронировать", "Book now", "立即预订", "Брондау", "Брондоо", "Band qilish", "Брон кардан", "Bronlamak"],
    ["Забронировать этот тур", "Book this tour", "预订此行程", "Осы турды брондау", "Бул турду брондоо", "Ushbu sayohatni band qilish", "Брон кардани ин саёҳат", "Bu syýahaty bronlamak"],
    ["Открыть калькулятор", "Open trip calculator", "打开费用计算器", "Сапар калькуляторын ашу", "Сапар калькуляторун ачуу", "Sayohat hisoblagichini ochish", "Кушодани ҳисобкунаки сафар", "Syýahat hasaplaýjysyny açmak"],
    ["Истории с маршрута", "Stories from the road", "旅途故事", "Сапар әңгімелері", "Сапар окуялары", "Safar hikoyalari", "Ҳикояҳои роҳ", "Ýol hekaýalary"],
    ["Отзывы туристов", "Traveller reviews", "旅客评价", "Саяхатшылар пікірлері", "Саякатчылардын пикирлери", "Sayohatchilar sharhlari", "Бознигариҳои сайёҳон", "Syýahatçylaryň synlary"],
    ["Конкурс путешественников", "Traveller contest", "旅行者比赛", "Саяхатшылар байқауы", "Саякатчылар сынагы", "Sayohatchilar tanlovi", "Озмуни сайёҳон", "Syýahatçylar bäsleşigi"],
    ["Почему с нами", "Why travel with us", "为什么选择我们", "Неге бізбен бірге", "Эмне үчүн биз менен", "Nega biz bilan", "Чаро бо мо", "Näme üçin biziň bilen"],
    ["Ваш следующий маршрут", "Your next journey", "您的下一段旅程", "Келесі маршрутыңыз", "Кийинки маршрутуңуз", "Keyingi sayohatingiz", "Сафари навбатии шумо", "Indiki syýahatyňyz"],
    ["Подобрать путешествие", "Plan your journey", "规划旅程", "Сапарды таңдау", "Сапарды тандоо", "Sayohatni tanlash", "Интихоби сафар", "Syýahaty saýlamak"],
    ["Контакты офиса", "Office contacts", "办公室联系方式", "Кеңсе байланыстары", "Кеңсенин байланыштары", "Ofis aloqalari", "Тамосҳои идора", "Ofisiň habarlaşmak maglumatlary"],
    ["Мы на связи", "Get in touch", "联系我们", "Біз байланыстамыз", "Биз менен байланышыңыз", "Biz bilan bog‘laning", "Бо мо дар тамос бошед", "Biz bilen habarlaşyň"],
    ["Администрация сайта", "Website team", "网站团队", "Сайт әкімшілігі", "Сайттын администрациясы", "Sayt ma’muriyati", "Маъмурияти сомона", "Sahypanyň dolandyryşy"],
    ["Фото и лицензии", "Photos and licences", "照片与许可", "Фотосуреттер мен лицензиялар", "Сүрөттөр жана лицензиялар", "Rasmlar va litsenziyalar", "Аксҳо ва иҷозатномаҳо", "Suratlar we ygtyýarnamalar"],
    ["Нажмите на номер телефона, чтобы позвонить.", "Tap the phone number to call.", "点击电话号码即可拨打。", "Қоңырау шалу үшін телефон нөмірін басыңыз.", "Чалуу үчүн телефон номерин басыңыз.", "Qo‘ng‘iroq qilish uchun telefon raqamini bosing.", "Барои занг задан рақами телефонро пахш кунед.", "Jaň etmek üçin telefon belgisini basyň."],
    ["← Все страны", "← All countries", "← 所有国家", "← Барлық елдер", "← Бардык өлкөлөр", "← Barcha mamlakatlar", "← Ҳамаи кишварҳо", "← Ähli ýurtlar"],
    ["← Все туры", "← All tours", "← 所有旅行", "← Барлық турлар", "← Бардык турлар", "← Barcha sayohatlar", "← Ҳамаи саёҳатҳо", "← Ähli syýahatlar"],
    ["Все направления", "All destinations", "所有目的地", "Барлық бағыттар", "Бардык багыттар", "Barcha yo‘nalishlar", "Ҳамаи самтҳо", "Ähli ugurlar"],
    ["Путеводитель по направлению", "Destination guide", "目的地指南", "Бағыт жолсілтемесі", "Багыт жол көрсөткүчү", "Yo‘nalish qo‘llanmasi", "Роҳнамои самт", "Ugur gollanmasy"],
    ["История и впечатления", "History and experiences", "历史与体验", "Тарих және әсерлер", "Тарых жана таасирлер", "Tarix va taassurotlar", "Таърих ва таассурот", "Taryh we täsirler"],
    ["Авторские маршруты", "Curated routes", "精选路线", "Авторлық маршруттар", "Автордук маршруттар", "Mualliflik yo‘nalishlari", "Масирҳои вижа", "Aýratyn ugurlar"],
    ["Смотреть туры", "Browse tours", "查看旅行", "Турларды көру", "Турларды көрүү", "Sayohatlarni ko‘rish", "Дидани саёҳатҳо", "Syýahatlara seretmek"],
    ["Подробнее о туре", "Tour details", "旅行详情", "Тур туралы толығырақ", "Тур тууралуу кененирээк", "Sayohat haqida batafsil", "Маълумоти бештар дар бораи саёҳат", "Syýahat barada giňişleýin"],
    ["Цель путешествия", "Trip purpose", "旅行目的", "Сапар мақсаты", "Сапардын максаты", "Sayohat maqsadi", "Ҳадафи сафар", "Syýahatyň maksady"],
    ["История маршрута", "Route story", "路线故事", "Маршрут тарихы", "Маршрут тарыхы", "Yo‘nalish tarixi", "Таърихи масир", "Uguryň taryhy"],
    ["Подробный план", "Detailed itinerary", "详细行程", "Толық жоспар", "Толук план", "Batafsil reja", "Нақшаи муфассал", "Giňişleýin meýilnama"],
    ["В стоимость", "Included in the price", "费用包含", "Бағаға", "Баага", "Narxga", "Ба нарх", "Bahasyna"],
    ["включено.", "included.", "包含。", "кіреді.", "кирет.", "kiradi.", "дохил аст.", "girýär."],
    ["Впечатления в фотографиях", "The journey in photos", "旅途影像", "Суреттердегі әсерлер", "Сүрөттөрдөгү таасирлер", "Suratlardagi taassurotlar", "Сафар дар аксҳо", "Suratlardaky täsirler"],
    ["Выбрать этот тур", "Choose this tour", "选择此行程", "Осы турды таңдау", "Бул турду тандоо", "Ushbu sayohatni tanlash", "Интихоби ин саёҳат", "Bu syýahaty saýlamak"],
    ["Дней", "days", "天", "күн", "күн", "kun", "рӯз", "gün"],
    ["Найдено туров:", "Tours found:", "找到的旅行：", "Табылған турлар:", "Табылган турлар:", "Topilgan sayohatlar:", "Саёҳатҳои ёфтшуда:", "Tapylan syýahatlar:"],
    ["Казахстан", "Kazakhstan", "哈萨克斯坦", "Қазақстан", "Казакстан", "Qozog‘iston", "Қазоқистон", "Gazagystan"],
    ["Узбекистан", "Uzbekistan", "乌兹别克斯坦", "Өзбекстан", "Өзбекстан", "O‘zbekiston", "Ӯзбекистон", "Özbegistan"],
    ["Кыргызстан", "Kyrgyzstan", "吉尔吉斯斯坦", "Қырғызстан", "Кыргызстан", "Qirg‘iziston", "Қирғизистон", "Gyrgyzystan"],
    ["Таджикистан", "Tajikistan", "塔吉克斯坦", "Тәжікстан", "Тажикстан", "Tojikiston", "Тоҷикистон", "Täjigistan"],
    ["Туркменистан", "Turkmenistan", "土库曼斯坦", "Түрікменстан", "Түркмөнстан", "Turkmaniston", "Туркманистон", "Türkmenistan"],
    ["Китай", "China", "中国", "Қытай", "Кытай", "Xitoy", "Чин", "Hytaý"],
    ["Комби-тур", "Multi-country tour", "多国旅行", "Бірнеше елге тур", "Бир нече өлкөгө тур", "Bir nechta mamlakat bo‘ylab sayohat", "Саёҳат ба чанд кишвар", "Birnäçe ýurda syýahat"],
    ["Экскурсионный / история", "Culture and history", "文化与历史", "Экскурсия / тарих", "Экскурсия / тарых", "Ekskursiya / tarix", "Сайёҳӣ / таърих", "Gezelenç / taryh"],
    ["Горы и треккинг", "Mountains and trekking", "山地徒步", "Таулар мен треккинг", "Тоолор жана треккинг", "Tog‘lar va trekking", "Кӯҳҳо ва сайругашт", "Daglar we trekking"],
    ["Этно- и кочевой туризм", "Culture and nomadic life", "民族文化与游牧生活", "Этно және көшпенді туризм", "Этно жана көчмөн туризм", "Etnik va ko‘chmanchi turizm", "Сайёҳии этникӣ ва кӯчманчӣ", "Etnografik we göçme syýahat"],
    ["Гастрономический", "Food and cuisine", "美食之旅", "Гастрономиялық", "Гастрономиялык", "Gastronomik", "Гастрономӣ", "Gastronomik"],
    ["Приключения и экспедиции", "Adventure and expeditions", "探险与远征", "Шытырман оқиғалар мен экспедициялар", "Укмуштуу окуялар жана экспедициялар", "Sarguzashtlar va ekspeditsiyalar", "Саргузашт ва экспедитсияҳо", "Başdan geçirmeler we ekspedisiýalar"],
    ["Семейные путешествия", "Family trips", "家庭旅行", "Отбасылық саяхаттар", "Үй-бүлөлүк саякаттар", "Oilaviy sayohatlar", "Саёҳатҳои оилавӣ", "Maşgala syýahatlary"],
    ["Оздоровительный отдых", "Wellness getaway", "养生度假", "Сауықтыру демалысы", "Ден соолук эс алуусу", "Sog‘lomlashtirish ta’tili", "Истироҳати солимгардонӣ", "Sagaldyş dynç alşy"],
    ["Рассчитайте поездку", "Plan your trip", "规划您的旅程", "Сапарды есептеңіз", "Сапарды эсептеңиз", "Sayohatni hisoblang", "Ҳисоби сафар", "Syýahaty hasaplaň"],
    ["Бронирование тура", "Tour booking", "预订旅行", "Турды брондау", "Турду брондоо", "Sayohatni band qilish", "Брон кардани саёҳат", "Syýahaty bronlamak"],
    ["Взрослые", "Adults", "成人", "Ересектер", "Чоңдор", "Kattalar", "Калонсолон", "Uly adamlar"],
    ["Дети до 12 лет", "Children under 12", "12岁以下儿童", "12 жасқа дейінгі балалар", "12 жашка чейинки балдар", "12 yoshgacha bolalar", "Кӯдакони то 12-сола", "12 ýaşa çenli çagalar"],
    ["Дополнительные опции", "Optional extras", "附加选项", "Қосымша қызметтер", "Кошумча кызматтар", "Qo‘shimcha xizmatlar", "Имконоти иловагӣ", "Goşmaça mümkinçilikler"],
    ["Индивидуальный трансфер", "Private transfer", "私人接送", "Жеке трансфер", "Жеке трансфер", "Shaxsiy transfer", "Интиқоли хусусӣ", "Şahsy ulag"],
    ["Отправить заявку", "Send enquiry", "提交申请", "Өтінім жіберу", "Өтүнмө жөнөтүү", "So‘rov yuborish", "Ирсоли дархост", "Arza ibermek"],
    ["Итоги конкурса будут подведены 31 декабря 2026 года в новогоднюю ночь в прямом эфире Instagram.", "The contest results will be announced live on Instagram on New Year's Eve, December 31, 2026.", "比赛结果将于2026年12月31日新年前夜在Instagram直播中公布。", "Байқау қорытындысы 2026 жылғы 31 желтоқсанда Жаңа жыл түні Instagram тікелей эфирінде жарияланады.", "Сынактын жыйынтыгы 2026-жылдын 31-декабрында Жаңы жыл түнү Instagram түз эфиринде жарыяланат.", "Tanlov natijalari 2026-yil 31-dekabr, Yangi yil oqshomida Instagram jonli efirida e’lon qilinadi.", "Натиҷаҳои озмун 31 декабри соли 2026, шаби Соли нав, дар пахши мустақими Instagram эълон мешаванд.", "Bäsleşigiň netijeleri 2026-njy ýylyň 31-nji dekabrynda Täze ýyl gijesi Instagram göni ýaýlymynda yglan ediler."],
    ["Страна и маршруты — Кочевник", "Country and routes — Nomad", "国家与路线——游牧之旅", "Ел және маршруттар — Көшпенді", "Өлкө жана маршруттар — Көчмөн", "Mamlakat va yo‘nalishlar — Ko‘chmanchi", "Кишвар ва масирҳо — Кӯчманчӣ", "Ýurt we ugurlar — Göçme"],
    ["Программа тура — Кочевник", "Tour itinerary — Nomad", "旅行行程——游牧之旅", "Тур бағдарламасы — Көшпенді", "Тур программасы — Көчмөн", "Sayohat dasturi — Ko‘chmanchi", "Барномаи саёҳат — Кӯчманчӣ", "Syýahat maksatnamasy — Göçme"],
    ["Чарын и Кольсай: каньоны и озёра", "Charyn and Kolsai: Canyons and Lakes", "恰伦峡谷与科尔赛湖", "Шарын мен Көлсай: шатқалдар мен көлдер", "Чарын жана Көлсай: капчыгайлар жана көлдөр", "Chorvoq va Ko‘lsay: kanyonlar va ko‘llar", "Чорин ва Кӯлсой: дараҳо ва кӯлҳо", "Çaryndyr Kolsay: jülgeler we köller"],
    ["Мангистау: край скальных долин", "Mangystau: Land of Rocky Valleys", "曼格斯套：岩石山谷之地", "Маңғыстау: жартасты аңғарлар өлкесі", "Маңгыстау: аскалуу өрөөндөр өлкөсү", "Mang‘istov: qoyali vodiylar o‘lkasi", "Мангистау: сарзамини дараҳои санглох", "Mangystau: gaýaly jülgeleriň ülkesi"],
    ["Кольсай весной: озёра и горные тропы", "Spring in Kolsai: Lakes and Mountain Trails", "春日科尔赛：湖泊与山间步道", "Көктемгі Көлсай: көлдер мен тау соқпақтары", "Жаздагы Көлсай: көлдөр жана тоо жолдору", "Bahordagi Ko‘lsay: ko‘llar va tog‘ so‘qmoqlari", "Баҳор дар Кӯлсой: кӯлҳо ва пайроҳаҳои кӯҳӣ", "Kölsoýda ýaz: köller we dag ýodalary"],
    ["Магия синих куполов: Самарканд и Бухара", "Magic of the Blue Domes: Samarkand and Bukhara", "蓝色穹顶之魅：撒马尔罕与布哈拉", "Көк күмбездер сиқыры: Самарқанд пен Бұхара", "Көк күмбөздөрдүн сыйкыры: Самарканд жана Бухара", "Moviy gumbazlar sehri: Samarqand va Buxoro", "Ҷодуи гунбадҳои кабуд: Самарқанд ва Бухоро", "Mawy gümmezleriň jadysy: Samarkant we Buhara"],
    ["Хива и Бухара: города караванов", "Khiva and Bukhara: Caravan Cities", "希瓦与布哈拉：商队之城", "Хиуа мен Бұхара: керуен қалалары", "Хива жана Бухара: кербен шаарлары", "Xiva va Buxoro: karvon shaharlari", "Хива ва Бухоро: шаҳрҳои корвонҳо", "Hywa we Buhara: kerwen şäherleri"],
    ["Ферганская долина: ремёсла и традиции", "Fergana Valley: Crafts and Traditions", "费尔干纳山谷：手工艺与传统", "Ферғана аңғары: қолөнер мен дәстүрлер", "Фергана өрөөнү: кол өнөрчүлүк жана салттар", "Farg‘ona vodiysi: hunarmandchilik va an’analar", "Водии Фарғона: ҳунарҳо ва анъанаҳо", "Fergana jülgesi: senetçilik we däpler"],
    ["Самарканд: базары, вкусы и мастерские", "Samarkand: Bazaars, Flavours and Workshops", "撒马尔罕：集市、美食与工坊", "Самарқанд: базарлар, дәмдер мен шеберханалар", "Самарканд: базарлар, даамдар жана устаканалар", "Samarqand: bozorlar, ta’mlar va ustaxonalar", "Самарқанд: бозорҳо, маззаҳо ва устохонаҳо", "Samarkant: bazarlar, tagamlar we ussahanalar"],
    ["Иссык-Куль и Сон-Куль: жизнь в юрте", "Issyk-Kul and Son-Kul: Life in a Yurt", "伊塞克湖与松科尔湖：毡房生活", "Ыстықкөл мен Сонкөл: киіз үйдегі өмір", "Ысык-Көл жана Соң-Көл: боз үйдөгү жашоо", "Issiqko‘l va Sonko‘l: o‘tovdagi hayot", "Иссиқкӯл ва Сонкӯл: зиндагӣ дар юрта", "Yssyk köl we Son köl: ak öýdäki durmuş"],
    ["Ала-Арча: тропы Тянь-Шаня", "Ala-Archa: Trails of the Tian Shan", "阿拉阿尔恰：天山步道", "Ала-Арша: Тянь-Шань соқпақтары", "Ала-Арча: Теңир-Тоонун жолдору", "Ala-Archa: Tyanshan so‘qmoqlari", "Ала-Арча: пайроҳаҳои Тян-Шон", "Ala-Arça: Týan-Şan ýodalary"],
    ["Иссык-Куль всей семьёй", "Issyk-Kul for the Whole Family", "全家畅游伊塞克湖", "Бүкіл отбасымен Ыстықкөлге", "Бүт үй-бүлө менен Ысык-Көлгө", "Butun oila bilan Issiqko‘l", "Иссиқкӯл бо тамоми оила", "Yssyk köle tutuş maşgala bilen"],
    ["Горный отдых и термальные источники", "Mountain Escape and Thermal Springs", "山间休闲与温泉", "Таудағы демалыс пен термалды бұлақтар", "Тоодогу эс алуу жана термалдык булактар", "Tog‘ dam olishi va termal buloqlar", "Истироҳат дар кӯҳ ва чашмаҳои гарм", "Dag dynç alyşy we ýyly çeşmeler"],
    ["Иссык-Куль на выходные всей семьёй", "A Family Weekend at Issyk-Kul", "全家伊塞克湖周末游", "Отбасымен Ыстықкөлдегі демалыс күндері", "Үй-бүлө менен Ысык-Көлдөгү дем алыш", "Oila bilan Issiqko‘lda dam olish kunlari", "Рӯзҳои истироҳат бо оила дар Иссиқкӯл", "Maşgala bilen Yssyk kölde dynç günleri"],
    ["Фанские горы и Искандеркуль", "Fann Mountains and Iskanderkul", "范恩山脉与伊斯坎达尔湖", "Фан таулары мен Ескендіркөл", "Фан тоолору жана Искендеркөл", "Fan tog‘lari va Iskandarko‘l", "Кӯҳҳои Фон ва Искандаркӯл", "Fan daglary we Isgender köli"],
    ["Памирский тракт: путешествие на высоте", "Pamir Highway: A Journey at Altitude", "帕米尔公路：高海拔之旅", "Памир тасжолы: биіктегі саяхат", "Памир жолу: бийиктиктеги саякат", "Pomir yo‘li: balandlikdagi sayohat", "Роҳи Помир: сафар дар баландӣ", "Pamir ýoly: belentlikdäki syýahat"],
    ["Душанбе и крепость Гиссар", "Dushanbe and Hissar Fortress", "杜尚别与希萨尔要塞", "Душанбе мен Гиссар қамалы", "Душанбе жана Гиссар чеби", "Dushanbe va Hisor qal’asi", "Душанбе ва қалъаи Ҳисор", "Duşenbe we Gissar galasy"],
    ["Дарваза: к огням Каракумов", "Darvaza: Into the Fires of the Karakum", "达瓦札：走进卡拉库姆之火", "Дарваза: Қарақұм оттарына қарай", "Дарваза: Каракумдун отторуна карай", "Darvoza: Qoraqum olovlari sari", "Дарвоза: сӯи оташҳои Қароқум", "Derweze: Garagum oduzlaga"],
    ["Древний Мерв и Ашхабад", "Ancient Merv and Ashgabat", "古城梅尔夫与阿什哈巴德", "Ежелгі Мерв пен Ашғабат", "Байыркы Мерв жана Ашхабад", "Qadimiy Marv va Ashxobod", "Марви бостон ва Ашқобод", "Gadymy Merw we Aşgabat"],
    ["Экспедиция 4×4 по Каракумам", "4×4 Expedition Across the Karakum", "卡拉库姆沙漠四驱探险", "Қарақұмдағы 4×4 экспедициясы", "Каракумдагы 4×4 экспедициясы", "Qoraqum bo‘ylab 4×4 ekspeditsiyasi", "Экспедитсияи 4×4 дар Қароқум", "Garagumda 4×4 ekspedisiýasy"],
    ["Ашхабад и древняя Ниса", "Ashgabat and Ancient Nisa", "阿什哈巴德与古尼萨", "Ашғабат пен ежелгі Ниса", "Ашхабад жана байыркы Ниса", "Ashxobod va qadimiy Niso", "Ашқобод ва Нисои бостон", "Aşgabat we gadymy Nusaý"],
    ["Две столицы Шёлкового пути: Алматы и Самарканд", "Two Silk Road Cities: Almaty and Samarkand", "丝绸之路双城：阿拉木图与撒马尔罕", "Жібек жолының екі қаласы: Алматы мен Самарқанд", "Жибек жолунун эки шаары: Алматы жана Самарканд", "Ipak yo‘lining ikki shahri: Olmaota va Samarqand", "Ду шаҳри Роҳи абрешим: Алмато ва Самарқанд", "Ýüpek ýolunyň iki şäheri: Almaty we Samarkant"],
    ["Пять стран за одно большое путешествие", "Five Countries in One Grand Journey", "一次旅程游历五国", "Бір үлкен саяхатта бес ел", "Бир чоң саякатта беш өлкө", "Bir katta sayohatda besh mamlakat", "Панҷ кишвар дар як сафари бузург", "Bir uly syýahatda bäş ýurt"],
    ["Китай: Пекин, Сиань и Великая стена", "China: Beijing, Xi’an and the Great Wall", "中国：北京、西安与长城", "Қытай: Бейжің, Сиань және Ұлы Қытай қорғаны", "Кытай: Бээжин, Сиань жана Улуу Кытай дубалы", "Xitoy: Pekin, Sian va Buyuk Xitoy devori", "Чин: Пекин, Сиан ва Девори бузург", "Hytaý: Pekin, Sian we Beýik Hytaý diwary"],
    ["Пекин за три дня: дворцы и старые улочки", "Beijing in Three Days: Palaces and Old Lanes", "三日北京：宫殿与老胡同", "Үш күндегі Бейжің: сарайлар мен ескі көшелер", "Үч күндө Бээжин: сарайлар жана эски көчөлөр", "Uch kunda Pekin: saroylar va eski ko‘chalar", "Пекин дар се рӯз: қасрҳо ва кӯчаҳои қадим", "Üç günlük Pekin: köşkler we köne köçeler"]
  ];

  const translationColumn = { ru: 0, en: 1, "zh-CN": 2, kk: 3, ky: 4, uz: 5, tg: 6, tk: 7 };
  const translations = Object.fromEntries(languageOrder.map((language) => [
    language,
    Object.fromEntries(translationRows.map((row) => [row[0], row[translationColumn[language]]]))
  ]));
  const dayWords = {
    en: ["day", "days"],
    "zh-CN": ["天", "天"],
    kk: ["күн", "күн"],
    ky: ["күн", "күн"],
    tg: ["рӯз", "рӯз"],
    tk: ["gün", "gün"],
    uz: ["kun", "kun"]
  };
  const richTranslations = {
    en: "Discover the heart<br>of the Great <em>Silk Road.</em>",
    "zh-CN": "探索伟大的<br><em>丝绸之路。</em>",
    kk: "Ұлы Жібек жолының<br><em>жүрегін ашыңыз.</em>",
    ky: "Улуу Жибек жолунун<br><em>жүрөгүн ачыңыз.</em>",
    tg: "Дили Роҳи бузурги<br><em>абрешимро кашф кунед.</em>",
    tk: "Beýik Ýüpek ýolunyň<br><em>kalbini açyň.</em>",
    uz: "Buyuk Ipak yo‘lining<br><em>qalbini kashf eting.</em>",
    ru: "Откройте сердце<br>Великого <em>Шёлкового пути.</em>"
  };
  const russianMonths = {
    января: 0, февраля: 1, марта: 2, апреля: 3, мая: 4, июня: 5,
    июля: 6, августа: 7, сентября: 8, октября: 9, ноября: 10, декабря: 11
  };
  const localizedMonths = {
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    kk: ["қаңтар", "ақпан", "наурыз", "сәуір", "мамыр", "маусым", "шілде", "тамыз", "қыркүйек", "қазан", "қараша", "желтоқсан"],
    ky: ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"],
    tg: ["январ", "феврал", "март", "апрел", "май", "июн", "июл", "август", "сентябр", "октябр", "ноябр", "декабр"],
    tk: ["ýanwar", "fewral", "mart", "aprel", "maý", "iýun", "iýul", "awgust", "sentýabr", "oktýabr", "noýabr", "dekabr"],
    uz: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"]
  };
  const storageKey = "kochovnik-language";
  const sourceText = new WeakMap();
  const sourceAttributes = new WeakMap();
  const originalPageTitle = document.title;
  const phrase = (text, language) => translations[language]?.[text] || text;
  const originalMetaDescription = document.querySelector('meta[name="description"]')?.content;
  const compactLanguagePicker = window.matchMedia("(max-width: 640px)");
  const updateLanguagePickerLabels = () => {
    document.querySelectorAll("[data-language-picker] option").forEach((option) => {
      const labels = languagePickerLabels[option.value];
      if (labels) option.textContent = compactLanguagePicker.matches ? labels.compact : labels.full;
    });
  };
  updateLanguagePickerLabels();
  if (compactLanguagePicker.addEventListener) {
    compactLanguagePicker.addEventListener("change", updateLanguagePickerLabels);
  } else {
    compactLanguagePicker.addListener(updateLanguagePickerLabels);
  }

  const translateNode = (node, language) => {
    if (node.nodeType === Node.TEXT_NODE) {
      if (!sourceText.has(node)) sourceText.set(node, node.nodeValue);
      const original = sourceText.get(node);
      const trimmed = original.trim();
      if (!trimmed) return;
      const leading = original.match(/^\s*/)[0];
      const trailing = original.match(/\s*$/)[0];
      const translated = phrase(trimmed, language);
      const nextValue = `${leading}${translated}${trailing}`;
      if (node.nodeValue !== nextValue) node.nodeValue = nextValue;
      return;
    }

    if (node.nodeType !== Node.ELEMENT_NODE || ["SCRIPT", "STYLE", "NOSCRIPT"].includes(node.tagName)) return;
    const saved = sourceAttributes.get(node) || {};
    for (const attribute of ["aria-label", "title", "placeholder", "alt"]) {
      if (!node.hasAttribute(attribute)) continue;
      if (!(attribute in saved)) saved[attribute] = node.getAttribute(attribute);
      const original = saved[attribute];
      const translated = phrase(original, language);
      if (node.getAttribute(attribute) !== translated) node.setAttribute(attribute, translated);
    }
    sourceAttributes.set(node, saved);
    node.childNodes.forEach((child) => translateNode(child, language));
  };

  const applyLanguage = (language) => {
    const selected = languages[language] ? language : "ru";
    document.documentElement.lang = languages[selected].locale;
    document.documentElement.dir = "ltr";
    document.body.dataset.language = selected;
    document.querySelectorAll("[data-language-picker]").forEach((picker) => {
      picker.value = selected;
    });
    updateLanguagePickerLabels();
    translateNode(document.body, selected);
    const richElement = document.querySelector("[data-language-rich='hero-title']");
    if (richElement && richTranslations[selected]) {
      richElement.innerHTML = richTranslations[selected];
    }
    document.title = phrase(originalPageTitle, selected);
    if (originalMetaDescription) {
      const description = document.querySelector('meta[name="description"]');
      if (description) description.content = phrase(originalMetaDescription, selected);
    }
    return selected;
  };

  const initialLanguage = (() => {
    try {
      return localStorage.getItem(storageKey) || "ru";
    } catch (error) {
      console.error("Could not load the saved site language.", error);
      return "ru";
    }
  })();
  let currentLanguage = applyLanguage(initialLanguage);

  document.querySelectorAll("[data-language-picker]").forEach((picker) => {
    picker.addEventListener("change", () => {
      currentLanguage = applyLanguage(picker.value);
      try {
        localStorage.setItem(storageKey, currentLanguage);
      } catch (error) {
        console.error("Could not save the selected site language.", error);
      }
      document.dispatchEvent(new CustomEvent("nomad:language-change", { detail: { language: currentLanguage } }));
    });
  });

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => translateNode(node, currentLanguage));
    });
  });
  observer.observe(document.body, { childList: true, subtree: true });

  window.NomadI18n = {
    get language() {
      return currentLanguage;
    },
    translate: (text) => phrase(text, currentLanguage),
    formatDays: (days) => {
      if (currentLanguage === "ru") {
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
      const words = dayWords[currentLanguage] || dayWords.en;
      return `${days} ${words[days === 1 ? 0 : 1]}`;
    },
    formatDate: (dateText) => {
      if (currentLanguage === "ru") return dateText;
      const match = /^(\d{1,2}) ([а-яё]+) (\d{4})$/i.exec(dateText);
      if (!match || !(match[2] in russianMonths)) return dateText;
      const monthIndex = russianMonths[match[2]];
      if (currentLanguage === "zh-CN") return `${match[3]}年${monthIndex + 1}月${Number(match[1])}日`;
      const month = localizedMonths[currentLanguage]?.[monthIndex];
      if (!month) return dateText;
      return currentLanguage === "en"
        ? `${month} ${Number(match[1])}, ${match[3]}`
        : `${Number(match[1])} ${month} ${match[3]}`;
    },
    formatTourCount: (count) => {
      const labels = {
        en: count === 1 ? "tour" : "tours",
        "zh-CN": "个行程",
        kk: "тур",
        ky: "тур",
        tg: "саёҳат",
        tk: "syýahat",
        uz: "sayohat"
      };
      return `${count} ${labels[currentLanguage] || "tours"}`;
    },
    formatCatalogCount: (count) => {
      const prefixes = {
        en: "Tours found",
        "zh-CN": "找到的行程",
        kk: "Табылған турлар",
        ky: "Табылган турлар",
        tg: "Саёҳатҳои ёфтшуда",
        tk: "Tapylan syýahatlar",
        uz: "Topilgan sayohatlar"
      };
      return currentLanguage === "ru"
        ? `Найдено туров: ${count}`
        : `${prefixes[currentLanguage] || "Tours found"}: ${count}`;
    },
    countryName: (key, fallback) => phrase(fallback, currentLanguage),
    tourType: (fallback) => phrase(fallback, currentLanguage),
    tourTitle: (fallback) => phrase(fallback, currentLanguage),
    refresh: () => translateNode(document.body, currentLanguage)
  };
})();
