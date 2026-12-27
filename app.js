const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const T = {
  uz: {"code": "UZ", "html": "uz", "name": "O‘zbekcha", "pick": "Tilni tanlang", "down": "Pastga suring", "n1": "To‘plamlar", "n2": "Biz haqimizda", "n3": "Aloqa", "h1": "Nufuz dasturxondan boshlanadi", "lead": "Restoran, to‘yxona, do‘kon va xonadonlar uchun saralangan qoshiq, sanchqi va pichoqlar. O‘zimiz olib kelamiz, narx birinchi qo‘ldan.", "ask": "Ulgurji narxni olish", "cat": "Telegram katalog", "p1": "Saralab tanlangan modellar", "p1d": "Ko‘zga tashlanganini emas, qo‘lga yoqadigan va dasturxonga yarashadiganini tanlaymiz.", "p2": "Siz uchun individual tanlov", "p2d": "Joyingizni, didingizni va byudjetingizni ayting. O‘nlab modeldan aynan siznikini birga topamiz.", "p3": "Faqat siz uchun olib kelamiz", "p3d": "Tanlaganingizga buyurtma beramiz va Xitoydan Toshkentgacha o‘zimiz yetkazamiz.", "pa": "Menga model tanlang", "g": "Tilla", "gd": "Bayramona va yorqin. Stolga qo‘yilishi bilan ko‘zni o‘ziga tortadi.", "m": "Tilla va kumush", "md": "Kumushrang sokinlik, tillarang hoshiya. Tantanaga ham, har kunga ham.", "k": "To‘liq nikel", "kd": "Toza yaltiroq klassika. Har qanday idishga, har qanday zalga yarashadi.", "b1": "Tashvishini bizga qoldiring", "b1d": "Restoran ochyapsizmi, do‘koningizga mol kerakmi yoki uyingizga to‘plammi: tanlash va olib kelishni o‘z zimmamizga olamiz.", "b2": "Kelib, qo‘lingizda ushlab ko‘ring", "b2d": "Abu Saxiy, Chinni bozori, Toshkent. Og‘irligini, yaltirashini, qo‘lga o‘tirishini o‘zingiz solishtiring.", "way": "Yo‘lni ko‘rsatish", "sf": "Sifatsizidan charchaganlar uchun", "sfd": "Arzonini har yili almashtirgandan ko‘ra, yaxshisini bir marta tanlang.", "a1": "Restoranga", "a1d": "Mehmon taomdan oldin qoshiqni qo‘liga oladi. Birinchi bahoni ham o‘shanda qo‘yadi.", "a2": "Do‘konga", "a2d": "Peshtaxtada ko‘zga tashlanadigan, xaridor qaytib so‘raydigan mahsulot.", "a3": "Uyga", "a3d": "Aziz mehmonga ham, har kungi choyga ham birdek yarashadi.", "a4": "Sifatni qadrlaydiganga", "a4d": "Bir marta tanlaysiz, uzoq yillar zavq bilan ishlatasiz.", "y1": "Bir qarordan boshlandi", "y1d": "2016-⁠yilda dasturxonga yarashadigan qoshiq, sanchqi va pichoqni o‘zimizga ish qilib tanladik.", "y2": "Har yili bir pog‘ona", "y2d": "Modellar yangilandi, mijozlar ko‘paydi. Talabimiz bitta qoldi: qo‘lga yoqsin, dasturxonga yarashsin.", "y3": "Bugun navbat sizniki", "y3d": "Dasturxoningizda bizning ham mehrimiz bo‘lsin.", "cl": "mijoz Alini tanlagan", "w1": "Ulgurji hamkor", "w1d": "Bir martalik savdo emas, yillar davom etadigan hamkorlik", "w2": "100% kafolat", "w2d": "Har bir to‘plam ortida Ali nomi turadi", "w3": "Birinchi qo‘l narx", "w3d": "Xitoydan o‘zimiz olib kelamiz", "c1": "Yo‘l Xitoydan boshlanadi", "c1d": "O‘zimiz tanlaymiz, o‘zimiz olib kelamiz. Narx shuning uchun birinchi qo‘ldan.", "c2": "Toshkentda saralanadi", "c2d": "Har bir to‘plam Ali brendi kafolati ostida sinchiklab tanlanadi.", "c3": "Butun MDHga yetkazamiz", "c3d": "Qaysi shaharda bo‘lmang, buyurtmangiz Toshkentdan yo‘lga chiqadi.", "city": "Shahrimga narx so‘rash", "t3": "Rozi bo‘lib keting", "t3d": "Biz uchun savdo pul sanalganda emas, siz rozi bo‘lganda tugaydi.", "end": "Dasturxoningizni birga tanlaymiz", "endd": "Bitta xabar yozing: narx va modellarni yuboramiz.", "write": "Telegramda yozish", "tel": "Telefon", "ch": "Telegram katalog", "shop": "Do‘konimiz", "addr": "Abu Saxiy, Chinni bozori, Toshkent", "hi": "Assalomu alaykum! Ulgurji narxlarni bilmoqchiman.", "hi2": "Assalomu alaykum! Menga mos to‘plam tanlashga yordam bering.", "uzb": "O‘zbekiston", "cn": "Xitoy", "kz": "Qozog‘iston", "kg": "Qirg‘iziston", "tj": "Tojikiston", "tm": "Turkmaniston", "tr": "Bizni tanlaganlar", "trd": "Restoranlar, to‘yxonalar va do‘konlar. Keyingi o‘rin sizniki."},
  ru: {"code": "RU", "html": "ru", "name": "Русский", "pick": "Выберите язык", "down": "Листайте вниз", "n1": "Наборы", "n2": "О нас", "n3": "Контакты", "h1": "Престиж начинается со стола", "lead": "Отборные ложки, вилки и ножи для ресторанов, банкетных залов, магазинов и дома. Привозим сами, поэтому цена из первых рук.", "ask": "Получить оптовые цены", "cat": "Каталог в Telegram", "p1": "Модели, отобранные вручную", "p1d": "Выбираем не то, что бросается в глаза, а то, что приятно держать и что украшает стол.", "p2": "Подбор лично для вас", "p2d": "Расскажите о заведении, вкусе и бюджете. Из десятков моделей вместе найдём именно вашу.", "p3": "Привезём специально для вас", "p3d": "Закажем выбранную модель и сами доставим её из Китая в Ташкент.", "pa": "Подберите мне модель", "g": "Золото", "gd": "Празднично и ярко. Притягивает взгляд, едва оказавшись на столе.", "m": "Золото и серебро", "md": "Спокойное серебро и золотая кайма. И для торжества, и на каждый день.", "k": "Полный никель", "kd": "Классика с чистым блеском. Подойдёт к любой посуде и любому залу.", "b1": "Оставьте хлопоты нам", "b1d": "Открываете ресторан, ищете товар для магазина или набор домой? Подбор и доставку берём на себя.", "b2": "Приезжайте и подержите в руках", "b2d": "Абу Сахий, рынок Чинни, Ташкент. Сравните сами вес, блеск и то, как набор лежит в руке.", "way": "Показать дорогу", "sf": "Для тех, кто устал от некачественного", "sfd": "Чем менять дешёвое каждый год, выберите хорошее один раз.", "a1": "Ресторанам", "a1d": "Гость берёт ложку раньше, чем пробует блюдо. Тогда же он ставит первую оценку.", "a2": "Магазинам", "a2d": "Товар, который заметен на витрине и за которым возвращаются.", "a3": "Для дома", "a3d": "И для дорогих гостей, и для ежедневного чая.", "a4": "Ценителям качества", "a4d": "Выбираете один раз, радуетесь долгие годы.", "y1": "Всё началось с одного решения", "y1d": "В 2016 году мы выбрали своё дело: ложки, вилки и ножи, которые украшают стол.", "y2": "Каждый год на ступень выше", "y2d": "Модели обновлялись, клиентов становилось больше. Требование одно: приятно в руке, красиво на столе.", "y3": "Сегодня ваша очередь", "y3d": "Пусть за вашим столом будет и наше тепло.", "cl": "клиентов выбрали Ali", "w1": "Оптовый партнёр", "w1d": "Не разовая продажа, а сотрудничество на годы", "w2": "100% гарантия", "w2d": "За каждым набором стоит имя Ali", "w3": "Цена из первых рук", "w3d": "Привозим из Китая сами", "c1": "Путь начинается в Китае", "c1d": "Сами выбираем, сами привозим. Поэтому цена из первых рук.", "c2": "Отбираем в Ташкенте", "c2d": "Каждый набор тщательно отобран под гарантией бренда Ali.", "c3": "Доставляем по всему СНГ", "c3d": "В каком бы городе вы ни были, ваш заказ отправится из Ташкента.", "city": "Узнать цену для моего города", "t3": "Уходите довольными", "t3d": "Для нас сделка завершается не когда посчитаны деньги, а когда довольны вы.", "end": "Подберём ваш стол вместе", "endd": "Напишите одно сообщение, пришлём цены и модели.", "write": "Написать в Telegram", "tel": "Телефон", "ch": "Каталог в Telegram", "shop": "Наш магазин", "addr": "Абу Сахий, рынок Чинни, Ташкент", "hi": "Здравствуйте! Хочу узнать оптовые цены.", "hi2": "Здравствуйте! Помогите, пожалуйста, подобрать подходящий набор.", "uzb": "Узбекистан", "cn": "Китай", "kz": "Казахстан", "kg": "Кыргызстан", "tj": "Таджикистан", "tm": "Туркменистан", "tr": "Нас выбрали", "trd": "Рестораны, банкетные залы и магазины. Следующее место — ваше."},
  en: {"code": "EN", "html": "en", "name": "English", "pick": "Choose a language", "down": "Scroll down", "n1": "Sets", "n2": "About us", "n3": "Contact", "h1": "Prestige starts at the table", "lead": "Hand-⁠picked spoons, forks and knives for restaurants, banquet halls, shops and homes. We import them ourselves, so the price is first-⁠hand.", "ask": "Get wholesale prices", "cat": "Telegram catalogue", "p1": "Models chosen by hand", "p1d": "We pick what feels right in the hand and suits the table, not just what catches the eye.", "p2": "A selection made for you", "p2d": "Tell us about your place, your taste and your budget. Out of dozens of models, we find yours together.", "p3": "Brought in just for you", "p3d": "We order the model you choose and bring it from China to Tashkent ourselves.", "pa": "Choose a model for me", "g": "Gold", "gd": "Festive and bright. It draws the eye the moment it is on the table.", "m": "Gold and silver", "md": "Quiet silver with a golden edge. For celebrations and for every day.", "k": "Full nickel", "kd": "A classic with a clean shine. It suits any tableware and any room.", "b1": "Leave the hard part to us", "b1d": "Opening a restaurant, stocking a shop or choosing a set for home? We take care of choosing and importing.", "b2": "Come and hold them yourself", "b2d": "Abu Saxiy, Chinni market, Tashkent. Compare the weight, the shine and the feel in your hand.", "way": "Show me the way", "sf": "For everyone tired of poor quality", "sfd": "Rather than replace a cheap set every year, choose a good one once.", "a1": "For restaurants", "a1d": "Guests pick up the spoon before they taste the food. That is when they form a first opinion.", "a2": "For shops", "a2d": "It stands out on the shelf, and customers come back to ask for it.", "a3": "For your home", "a3d": "As right for dear guests as for everyday tea.", "a4": "For those who value quality", "a4d": "Choose once, enjoy it for many years.", "y1": "It began with one decision", "y1d": "In 2016 we chose our trade: spoons, forks and knives that suit the table.", "y2": "One step up every year", "y2d": "The models were renewed and customers grew in number. Our demand stayed the same: good in the hand, beautiful on the table.", "y3": "Today it is your turn", "y3d": "Let there be a little of our warmth at your table.", "cl": "customers have chosen Ali", "w1": "Wholesale partner", "w1d": "Not a one-⁠off sale, but cooperation for years", "w2": "100% guarantee", "w2d": "The Ali name stands behind every set", "w3": "First-⁠hand prices", "w3d": "We import from China ourselves", "c1": "The road starts in China", "c1d": "We choose and import everything ourselves. That is why the price is first-⁠hand.", "c2": "Selected in Tashkent", "c2d": "Every set is carefully chosen under the Ali brand guarantee.", "c3": "Delivered across the CIS", "c3d": "Whatever city you are in, your order sets out from Tashkent.", "city": "Ask a price for my city", "t3": "Leave with a glad heart", "t3d": "For us a sale ends not when the money is counted, but when you are content.", "end": "Let us choose your table together", "endd": "Send one message and we will reply with prices and models.", "write": "Write on Telegram", "tel": "Phone", "ch": "Telegram catalogue", "shop": "Our shop", "addr": "Abu Saxiy, Chinni market, Tashkent", "hi": "Hello! I would like to know your wholesale prices.", "hi2": "Hello! Please help me choose a set that suits me.", "uzb": "Uzbekistan", "cn": "China", "kz": "Kazakhstan", "kg": "Kyrgyzstan", "tj": "Tajikistan", "tm": "Turkmenistan", "tr": "They chose us", "trd": "Restaurants, banquet halls and shops. The next place is yours."},
  kz: {"code": "KZ", "html": "kk", "name": "Қазақша", "pick": "Тілді таңдаңыз", "down": "Төмен сырғытыңыз", "n1": "Жинақтар", "n2": "Біз туралы", "n3": "Байланыс", "h1": "Бедел дастарқаннан басталады", "lead": "Мейрамхана, тойхана, дүкен және үй үшін іріктелген қасық, шанышқы және пышақтар. Өзіміз әкелеміз, бағасы бірінші қолдан.", "ask": "Көтерме бағаны білу", "cat": "Telegram каталог", "p1": "Іріктеп таңдалған модельдер", "p1d": "Көзге түскенін емес, қолға жайлы, дастарқанға жарасатынын таңдаймыз.", "p2": "Сізге арналған жеке таңдау", "p2d": "Орныңызды, талғамыңызды және бюджетіңізді айтыңыз. Ондаған модельдің ішінен дәл сіздікін бірге табамыз.", "p3": "Тек сіз үшін әкелеміз", "p3d": "Таңдаған моделіңізге тапсырыс беріп, Қытайдан Ташкентке дейін өзіміз жеткіземіз.", "pa": "Маған модель таңдаңыз", "g": "Алтын түсті", "gd": "Мерекелік әрі жарқын. Дастарқанға қойылғаннан-⁠ақ көз тартады.", "m": "Алтын мен күміс", "md": "Күміс түстің байсалдылығы, алтын түсті жиек. Тойға да, күнделікті өмірге де.", "k": "Толық никель", "kd": "Таза жылтыр классика. Кез келген ыдысқа, кез келген залға жарасады.", "b1": "Әуресін бізге қалдырыңыз", "b1d": "Мейрамхана ашасыз ба, дүкенге тауар керек пе, әлде үйге жинақ па: таңдау мен әкелуді өз мойнымызға аламыз.", "b2": "Келіп, қолыңызбен ұстап көріңіз", "b2d": "Әбу Сахи, Чинни базары, Ташкент. Салмағын, жылтырын, қолға жайлылығын өзіңіз салыстырыңыз.", "way": "Жолды көрсету", "sf": "Сапасыздан шаршағандар үшін", "sfd": "Арзанын жыл сайын ауыстырғанша, жақсысын бір рет таңдаңыз.", "a1": "Мейрамханаға", "a1d": "Қонақ тағамнан бұрын қасықты қолына алады. Алғашқы бағаны да сол сәтте береді.", "a2": "Дүкенге", "a2d": "Сөреде көзге түсетін, сатып алушы қайта сұрайтын тауар.", "a3": "Үйге", "a3d": "Құрметті қонаққа да, күнделікті шайға да бірдей жарасады.", "a4": "Сапаны бағалайтындарға", "a4d": "Бір рет таңдайсыз, ұзақ жыл сүйсініп қолданасыз.", "y1": "Бәрі бір шешімнен басталды", "y1d": "2016 жылы дастарқанға жарасатын қасық, шанышқы және пышақты өз ісіміз етіп таңдадық.", "y2": "Жыл сайын бір саты жоғары", "y2d": "Модельдер жаңарды, клиенттер көбейді. Талабымыз біреу: қолға жайлы, дастарқанға жарасымды болсын.", "y3": "Бүгін кезек сізде", "y3d": "Дастарқаныңызда біздің де жылуымыз болсын.", "cl": "клиент Ali-⁠ді таңдады", "w1": "Көтерме серіктес", "w1d": "Бір реттік сауда емес, жылдарға созылатын серіктестік", "w2": "100% кепілдік", "w2d": "Әр жинақтың артында Ali есімі тұр", "w3": "Бірінші қолдан баға", "w3d": "Қытайдан өзіміз әкелеміз", "c1": "Жол Қытайдан басталады", "c1d": "Өзіміз таңдаймыз, өзіміз әкелеміз. Сондықтан баға бірінші қолдан.", "c2": "Ташкентте іріктеледі", "c2d": "Әр жинақ Ali брендінің кепілдігімен мұқият таңдалады.", "c3": "Бүкіл ТМД-⁠ға жеткіземіз", "c3d": "Қай қалада болсаңыз да, тапсырысыңыз Ташкенттен жолға шығады.", "city": "Қалама бағасын сұрау", "t3": "Риза болып кетіңіз", "t3d": "Біз үшін сауда ақша саналғанда емес, сіз риза болғанда аяқталады.", "end": "Дастарқаныңызды бірге таңдайық", "endd": "Бір хабарлама жазыңыз, бағалар мен модельдерді жібереміз.", "write": "Telegram-⁠да жазу", "tel": "Телефон", "ch": "Telegram каталог", "shop": "Біздің дүкен", "addr": "Әбу Сахи, Чинни базары, Ташкент", "hi": "Сәлеметсіз бе! Көтерме бағаларды білгім келеді.", "hi2": "Сәлеметсіз бе! Маған лайық жинақ таңдауға көмектесіңізші.", "uzb": "Өзбекстан", "cn": "Қытай", "kz": "Қазақстан", "kg": "Қырғызстан", "tj": "Тәжікстан", "tm": "Түрікменстан", "tr": "Бізді таңдағандар", "trd": "Мейрамханалар, тойханалар және дүкендер. Келесі орын сіздікі."},
  kg: {"code": "KG", "html": "ky", "name": "Кыргызча", "pick": "Тилди тандаңыз", "down": "Ылдый сүрүңүз", "n1": "Топтомдор", "n2": "Биз жөнүндө", "n3": "Байланыш", "h1": "Кадыр-⁠барк дасторкондон башталат", "lead": "Ресторан, тойкана, дүкөн жана үй үчүн тандалган кашык, айры жана бычактар. Өзүбүз алып келебиз, баасы биринчи колдон.", "ask": "Дүң бааны билүү", "cat": "Telegram каталог", "p1": "Ылгап тандалган моделдер", "p1d": "Көзгө урунганын эмес, колго жагымдуу, дасторконго жарашканын тандайбыз.", "p2": "Сиз үчүн жеке тандоо", "p2d": "Жайыңызды, табитиңизди жана бюджетиңизди айтыңыз. Ондогон моделдин ичинен дал сиздикин чогуу табабыз.", "p3": "Сиз үчүн атайын алып келебиз", "p3d": "Тандаган моделиңизге буйрутма берип, Кытайдан Ташкентке чейин өзүбүз жеткиребиз.", "pa": "Мага модель тандап бериңиз", "g": "Алтын түстүү", "gd": "Майрамдык жана жаркын. Дасторконго коюлары менен көздү тартат.", "m": "Алтын жана күмүш", "md": "Күмүш түстүн токтоолугу, алтын түстүү жээк. Тойго да, күнүмдүккө да.", "k": "Толук никель", "kd": "Таза жылтырак классика. Каалаган идишке, каалаган залга жарашат.", "b1": "Түйшүгүн бизге калтырыңыз", "b1d": "Ресторан ачып жатасызбы, дүкөнгө товар керекпи же үйгө топтомбу: тандоону жана алып келүүнү өз мойнубузга алабыз.", "b2": "Келип, колуңузга кармап көрүңүз", "b2d": "Абу Сахий, Чинни базары, Ташкент. Салмагын, жылтырагын, колго жагымдуулугун өзүңүз салыштырыңыз.", "way": "Жолду көрсөтүү", "sf": "Сапатсызынан чарчагандар үчүн", "sfd": "Арзанын жыл сайын алмаштыргандан көрө, жакшысын бир жолу тандаңыз.", "a1": "Ресторанга", "a1d": "Конок тамактан мурун кашыкты колуна алат. Биринчи баасын да ошол учурда берет.", "a2": "Дүкөнгө", "a2d": "Текчеде көзгө урунган, кардар кайра сураган товар.", "a3": "Үйгө", "a3d": "Кадырлуу конокко да, күнүмдүк чайга да бирдей жарашат.", "a4": "Сапатты баалагандарга", "a4d": "Бир жолу тандайсыз, көп жыл сүйүнүп колдоносуз.", "y1": "Баары бир чечимден башталды", "y1d": "2016-⁠жылы дасторконго жарашкан кашык, айры жана бычакты өз ишибиз кылып тандадык.", "y2": "Жыл сайын бир тепкич жогору", "y2d": "Моделдер жаңырды, кардарлар көбөйдү. Талабыбыз бирөө: колго жагымдуу, дасторконго жарашыктуу болсун.", "y3": "Бүгүн кезек сизде", "y3d": "Дасторконуңузда биздин да мээримибиз болсун.", "cl": "кардар Ali'ни тандады", "w1": "Дүң соода өнөктөшү", "w1d": "Бир жолку соода эмес, жылдарга созулган кызматташтык", "w2": "100% кепилдик", "w2d": "Ар бир топтомдун артында Ali аты турат", "w3": "Биринчи колдон баа", "w3d": "Кытайдан өзүбүз алып келебиз", "c1": "Жол Кытайдан башталат", "c1d": "Өзүбүз тандайбыз, өзүбүз алып келебиз. Ошондуктан баасы биринчи колдон.", "c2": "Ташкентте ылгап алынат", "c2d": "Ар бир топтом Ali брендинин кепилдиги менен кылдат тандалат.", "c3": "Бүт КМШга жеткиребиз", "c3d": "Кайсы шаарда болбоңуз, буйрутмаңыз Ташкенттен жолго чыгат.", "city": "Шаарыма баасын суроо", "t3": "Ыраазы болуп кетиңиз", "t3d": "Биз үчүн соода акча саналганда эмес, сиз ыраазы болгондо бүтөт.", "end": "Дасторконуңузду чогуу тандайбыз", "endd": "Бир билдирүү жазыңыз, бааларды жана моделдерди жөнөтөбүз.", "write": "Telegram'да жазуу", "tel": "Телефон", "ch": "Telegram каталог", "shop": "Биздин дүкөн", "addr": "Абу Сахий, Чинни базары, Ташкент", "hi": "Саламатсызбы! Дүң бааларды билгим келет.", "hi2": "Саламатсызбы! Мага ылайыктуу топтом тандоого жардам бериңизчи.", "uzb": "Өзбекстан", "cn": "Кытай", "kz": "Казакстан", "kg": "Кыргызстан", "tj": "Тажикстан", "tm": "Түркмөнстан", "tr": "Бизди тандагандар", "trd": "Ресторандор, тойканалар жана дүкөндөр. Кийинки орун сиздики."},
  tj: {"code": "TJ", "html": "tg", "name": "Тоҷикӣ", "pick": "Забонро интихоб кунед", "down": "Ба поён ҳаракат кунед", "n1": "Маҷмӯаҳо", "n2": "Дар бораи мо", "n3": "Тамос", "h1": "Обрӯ аз дастархон оғоз мешавад", "lead": "Қошуқ, чангол ва кордҳои интихобшуда барои тарабхона, тӯйхона, мағоза ва хона. Худамон меорем, нарх аз дасти аввал.", "ask": "Гирифтани нархи яклухт", "cat": "Каталоги Telegram", "p1": "Моделҳои бодиққат интихобшуда", "p1d": "На он чиро, ки ба чашм мезанад, балки он чиро интихоб мекунем, ки ба даст хуш ва ба дастархон зебанда аст.", "p2": "Интихоби инфиродӣ барои шумо", "p2d": "Ҷой, завқ ва буҷаи худро гӯед. Аз байни даҳҳо модел маҳз аз они шуморо якҷоя меёбем.", "p3": "Махсус барои шумо меорем", "p3d": "Модели интихобкардаатонро фармоиш дода, аз Чин то Тошканд худамон мерасонем.", "pa": "Ба ман модел интихоб кунед", "g": "Тиллоӣ", "gd": "Идона ва дурахшон. Ҳамин ки ба дастархон гузошта шуд, чашмро ҷалб мекунад.", "m": "Тиллоӣ ва нуқрагӣ", "md": "Оромии нуқра ва ҳошияи тиллоӣ. Ҳам барои ҷашн, ҳам барои ҳар рӯз.", "k": "Никели пурра", "kd": "Классикаи тозаву дурахшон. Ба ҳар зарф ва ҳар толор мезебад.", "b1": "Ташвишашро ба мо гузоред", "b1d": "Тарабхона мекушоед, ба мағоза мол лозим ё ба хона маҷмӯа: интихоб ва овардани онро ба зимма мегирем.", "b2": "Биёед ва ба даст гирифта бинед", "b2d": "Абу Сахӣ, бозори Чиннӣ, Тошканд. Вазн, ҷило ва ба даст хуш буданашро худатон муқоиса кунед.", "way": "Нишон додани роҳ", "sf": "Барои онҳое, ки аз бесифатӣ хаста шудаанд", "sfd": "Ба ҷои ҳар сол иваз кардани арзонаш, хубашро як бор интихоб кунед.", "a1": "Ба тарабхона", "a1d": "Меҳмон пеш аз таом қошуқро ба даст мегирад. Баҳои аввалро ҳам ҳамон вақт медиҳад.", "a2": "Ба мағоза", "a2d": "Моле, ки дар раф ба чашм мезанад ва харидор боз мепурсад.", "a3": "Ба хона", "a3d": "Ҳам ба меҳмони азиз, ҳам ба чойи ҳаррӯза баробар мезебад.", "a4": "Ба қадрдонони сифат", "a4d": "Як бор интихоб мекунед, солҳои дароз бо завқ истифода мебаред.", "y1": "Ҳамааш аз як қарор оғоз ёфт", "y1d": "Соли 2016 қошуқ, чангол ва корди ба дастархон зебандаро кори худ интихоб кардем.", "y2": "Ҳар сол як зина боло", "y2d": "Моделҳо нав шуданд, мизоҷон афзуданд. Талаби мо яктост: ба даст хуш ва ба дастархон зебанда бошад.", "y3": "Имрӯз навбати шумост", "y3d": "Бигзор дар дастархони шумо меҳри мо ҳам бошад.", "cl": "мизоҷ Ali-⁠ро интихоб кардааст", "w1": "Шарики яклухт", "w1d": "На савдои якдафъаина, балки ҳамкории солҳо", "w2": "Кафолати 100%", "w2d": "Дар паси ҳар маҷмӯа номи Ali меистад", "w3": "Нарх аз дасти аввал", "w3d": "Аз Чин худамон меорем", "c1": "Роҳ аз Чин оғоз мешавад", "c1d": "Худамон интихоб мекунем, худамон меорем. Аз ин рӯ нарх аз дасти аввал аст.", "c2": "Дар Тошканд ҷудо мешавад", "c2d": "Ҳар маҷмӯа таҳти кафолати бренди Ali бодиққат интихоб мешавад.", "c3": "Ба тамоми ИДМ мерасонем", "c3d": "Дар кадом шаҳре ки бошед, фармоиши шумо аз Тошканд ба роҳ мебарояд.", "city": "Пурсидани нарх ба шаҳрам", "t3": "Розӣ шуда равед", "t3d": "Барои мо савдо на вақте ки пул шумурда шуд, балки вақте ки шумо розӣ шудед, анҷом меёбад.", "end": "Дастархони шуморо якҷоя интихоб мекунем", "endd": "Як паём нависед, нарх ва моделҳоро мефиристем.", "write": "Навиштан дар Telegram", "tel": "Телефон", "ch": "Каталоги Telegram", "shop": "Мағозаи мо", "addr": "Абу Сахӣ, бозори Чиннӣ, Тошканд", "hi": "Ассалому алайкум! Мехоҳам нархи яклухтро донам.", "hi2": "Ассалому алайкум! Лутфан дар интихоби маҷмӯаи муносиб кӯмак кунед.", "uzb": "Ӯзбекистон", "cn": "Чин", "kz": "Қазоқистон", "kg": "Қирғизистон", "tj": "Тоҷикистон", "tm": "Туркманистон", "tr": "Онҳое, ки моро интихоб карданд", "trd": "Тарабхонаҳо, тӯйхонаҳо ва мағозаҳо. Ҷойи навбатӣ аз они шумост."},
  tm: {"code": "TM", "html": "tk", "name": "Türkmençe", "pick": "Dili saýlaň", "down": "Aşak süýşüriň", "n1": "Toplumlar", "n2": "Biz hakda", "n3": "Habarlaşmak", "h1": "Abraý saçakdan başlanýar", "lead": "Restoran, toý mekany, dükan we öý üçin saýlanan çemçeler, wilkalar we pyçaklar. Özümiz getirýäris, bahasy birinji elden.", "ask": "Lomaý bahany bilmek", "cat": "Telegram katalogy", "p1": "Saýlanyp seçilen modeller", "p1d": "Göze ilenini däl-⁠de, ele ýakymly, saçaga gelişýänini saýlaýarys.", "p2": "Siziň üçin aýratyn saýlaw", "p2d": "Ýeriňizi, zowkuňyzy we býujetiňizi aýdyň. Onlarça modeliň içinden hut siziňkini bile taparys.", "p3": "Diňe siziň üçin getirýäris", "p3d": "Saýlan modeliňize sargyt berip, Hytaýdan Daşkende çenli özümiz ýetirýäris.", "pa": "Maňa model saýlaň", "g": "Altyn reňkli", "gd": "Baýramçylyk ýaly ýagty. Saçaga goýlan badyna gözüňi özüne çekýär.", "m": "Altyn we kümüş", "md": "Kümşüň asudalygy, altyn reňkli gyra. Toýa-⁠da, her güne-⁠de.", "k": "Doly nikel", "kd": "Arassa ýalpyldawuk klassika. Islendik gap-⁠gaja, islendik zala gelişýär.", "b1": "Aladasyny bize goýuň", "b1d": "Restoran açýarsyňyzmy, dükana haryt gerekmi ýa-⁠da öýe toplum: saýlamagy we getirmegi öz üstümize alýarys.", "b2": "Geliň, eliňize alyp görüň", "b2d": "Abu Sahiý, Çinni bazary, Daşkent. Agramyny, ýalpyldysyny, ele ýakymlylygyny özüňiz deňeşdiriň.", "way": "Ýoly görkezmek", "sf": "Hilsizinden ýadanlar üçin", "sfd": "Arzanyny her ýyl çalşandan, gowusyny bir gezek saýlaň.", "a1": "Restorana", "a1d": "Myhman tagamdan öň çemçäni eline alýar. Ilkinji bahasyny hem şonda berýär.", "a2": "Dükana", "a2d": "Tekjede göze ilýän, alyjynyň gaýdyp soraýan harydy.", "a3": "Öýe", "a3d": "Eziz myhmana-⁠da, gündelik çaýa-⁠da deň gelişýär.", "a4": "Hiliň gadyryny bilýänlere", "a4d": "Bir gezek saýlaýarsyňyz, uzak ýyllar lezzet bilen ulanýarsyňyz.", "y1": "Hemmesi bir karardan başlandy", "y1d": "2016-⁠njy ýylda saçaga gelişýän çemçe, wilka we pyçagy öz işimiz edip saýladyk.", "y2": "Her ýyl bir basgançak ýokary", "y2d": "Modeller täzelendi, müşderiler köpeldi. Talabymyz bir: ele ýakymly, saçaga gelşikli bolsun.", "y3": "Bu gün nobat sizde", "y3d": "Saçagyňyzda biziň hem mährimiz bolsun.", "cl": "müşderi Ali-⁠ni saýlady", "w1": "Lomaý hyzmatdaş", "w1d": "Bir gezeklik söwda däl-⁠de, ýyllara uzaýan hyzmatdaşlyk", "w2": "100% kepillik", "w2d": "Her toplumyň arkasynda Ali ady dur", "w3": "Birinji elden baha", "w3d": "Hytaýdan özümiz getirýäris", "c1": "Ýol Hytaýdan başlanýar", "c1d": "Özümiz saýlaýarys, özümiz getirýäris. Şonuň üçin bahasy birinji elden.", "c2": "Daşkentde saýlanýar", "c2d": "Her toplum Ali brendiniň kepilligi bilen ünsli saýlanýar.", "c3": "Bütin GDA ýetirýäris", "c3d": "Haýsy şäherde bolsaňyz-⁠da, sargydyňyz Daşkentden ýola çykýar.", "city": "Şäherime bahasyny soramak", "t3": "Razy bolup gidiň", "t3d": "Biziň üçin söwda pul sanalanda däl-⁠de, siz razy bolanyňyzda tamamlanýar.", "end": "Saçagyňyzy bile saýlarys", "endd": "Bir hat ýazyň, bahalary we modelleri ibereris.", "write": "Telegramda ýazmak", "tel": "Telefon", "ch": "Telegram katalogy", "shop": "Dükanymyz", "addr": "Abu Sahiý, Çinni bazary, Daşkent", "hi": "Salam! Lomaý bahalary bilmek isleýärin.", "hi2": "Salam! Maňa laýyk toplum saýlamaga kömek beriň.", "uzb": "Özbegistan", "cn": "Hytaý", "kz": "Gazagystan", "kg": "Gyrgyzystan", "tj": "Täjigistan", "tm": "Türkmenistan", "tr": "Bizi saýlanlar", "trd": "Restoranlar, toý mekanlary we dükanlar. Indiki orun siziňki."},
};
let L = T.uz;
const til = $('#til');
function lang(k) {
  L = T[k]; document.documentElement.lang = L.html;
  $$('[data-t]').forEach((e) => { e.textContent = L[e.dataset.t]; });
  const to = (q, t) => $$(q).forEach((e) => { e.href = 'https://t.me/iamyuldashevs?text=' + encodeURIComponent(t); }); to('[data-ask]', L.hi); to('[data-ask2]', L.hi2);
  $$('[data-lang]').forEach((e) => e.setAttribute('aria-pressed', e.dataset.lang === k));
  $$('.lb7').forEach((e) => { $('b', e).textContent = L.code; $('canvas', e).dataset.f = k === 'en' ? 'gb' : k; e.setAttribute('aria-label', L.pick + ': ' + L.name); });
  $('#cue').setAttribute('aria-label', L.down); try { localStorage.setItem('til', k); } catch {}
}
let first; try { first = localStorage.getItem('til'); } catch {}
lang(T[first] ? first : { kk: 'kz', ky: 'kg', tg: 'tj', tk: 'tm' }[(navigator.language || '').slice(0, 2)] || 'uz');
$$('.lb7').forEach((e) => e.addEventListener('click', () => til.showModal()));
$$('[data-lang]').forEach((e) => e.addEventListener('click', () => { lang(e.dataset.lang); til.close(); }));
til.addEventListener('click', (e) => { if (e.target === til || e.target.closest('.x')) til.close(); });

const still = matchMedia('(prefers-reduced-motion:reduce)').matches, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = (t) => t * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t, part = (v, a, b) => clamp((v - a) / (b - a));
if (!still) document.documentElement.classList.add('js');

// All positions are measured once and again only when the layout changes; scrolling itself never reads layout.
const s1 = $('#s1'), a1 = $('#a1'), s2 = $('#s2'), a2 = $('#a2'), s5 = $('#s5'), s7 = $('#s7'), s6 = $('#s6'), a4 = $('#a4');
const drift = $$('[data-p]').map((el) => ({ el, box: el.parentElement, k: +el.dataset.p }));
let W, H, box = new Map(), narrow = false;
const at = (el) => { const r = el.getBoundingClientRect(); return { y: r.top + scrollY, h: r.height, w: r.width }; };
function measure() {
  W = document.documentElement.clientWidth; H = $('#s2 .stk').offsetHeight; narrow = W <= 760 || W < H;
  for (const e of [s1, a1, s7, $('#a1 .ph'), s2, a2, s5, s6, a4, $('#a4 .stk'), $('#s2 .ph'), $('#a2 .full'), $('#a2 .cp'), $('#s5 .view')]) box.set(e, at(e));
  drift.forEach((d) => { d.r = at(d.box); });
  lay(); dirty = true; kick();
}
const run = (el) => { const b = box.get(el); return (y) => (y - b.y) / Math.max(1, b.h - H); };

// three finishes: the next photo slides in along the diagonal of the paper in the photos (transforms only)
const pics = $$('#s2 .pic'), tabs = $$('#s2 .tab'), ds = $$('#s2 .d');
const choose = (list, i, f) => { if (list.i === i) return; list.i = i; list.forEach((e, n) => f(e, n === i)); };
// every photo keeps moving slowly for as long as it is on screen, so no part of the scroll is without an answer
const life = [[-.2, .42], [.1, .9], [.56, 1.15]], mids = [0, .26, .72, 1];
function finishes(y) {
  const p = clamp(run(s2)(y), -.2, 1.15), { w, h } = box.get($ph), a = 0.35 * w / h, c = clamp(p);
  pics.forEach((e, i) => {
    const n = e.firstElementChild, f = part(p, ...life[i]), s = still ? 1 : i ? 1.16 - f * .16 : 1 + f * .1, zoom = `translate(${w * (1 - s) / 2}px,${h * (1 - s) / 2}px) scale(${s})`;
    if (!i) { n.style.transform = zoom; return; }
    const v = still ? +(c > mids[i]) : ease(part(c, i < 2 ? .1 : .56, i < 2 ? .42 : .88)), x = w * (1.02 - v * 1.37);
    e.style.visibility = v ? 'visible' : 'hidden'; if (!v) return;
    // the frame leans; its content is moved back so that the photo itself stays upright
    e.style.transform = v >= 1 ? 'none' : `matrix(1,0,${a},1,${x},0)`;
    n.style.transform = (v >= 1 ? '' : `matrix(1,0,${-a},1,${-x},0) `) + zoom;
  });
  const i = c < mids[1] ? 0 : c < mids[2] ? 1 : 2;
  choose(tabs, i, (e, on) => e.setAttribute('aria-current', on)); choose(ds, i, (e, on) => e.classList.toggle('on', on));
  tabs.forEach((e, n) => e.style.setProperty('--p', part(c, mids[n], mids[n + 1]).toFixed(3)));
}
const $ph = $('#s2 .ph');
tabs.forEach((e, i) => e.addEventListener('click', () => { const b = box.get(s2); scrollTo({ top: b.y + [.01, .49, .97][i] * (b.h - H), behavior: still ? 'auto' : 'smooth' }); }));

// the shop: a framed photo opens to the whole screen, then the view goes down from the sign to the shelves
const bx = $('#a2 .bx'), bin = $('#a2 .bx .in'), shop = $('#a2 img'), shade = $('#a2 .sh'), cps = $$('#a2 .cp>div');
function door(y) {
  const b = box.get(a2), f = box.get($full), enter = clamp((y - b.y + H) / H), p = run(a2)(y), o = still ? 1 : ease(clamp(enter * 0.5 + part(p, 0, 0.24) * 0.5));
  const ih = f.w * 2780 / 2400, z0 = narrow ? .9 : .64, sx = mix(narrow ? .9 : .52, 1, o), sy = mix(Math.min(.68, z0 * ih / f.h), 1, o);
  const panel = W <= 760 && narrow, rest = H - box.get($cp).h - (panel ? 66 : 0), z = mix(z0, panel ? Math.max(1.16, rest / ih + .1) : Math.max(1, f.h / ih), o), pan = part(p, panel ? .24 : .12, 1.02);
  bx.style.transform = `translate(${f.w * (1 - sx) / 2}px,${f.h * (1 - sy) / 2}px) scale(${sx},${sy})`;
  bin.style.transform = `scale(${1 / sx},${1 / sy}) translate(${-f.w * (1 - sx) / 2}px,${-f.h * (1 - sy) / 2}px)`;
  // before it opens, the sign sits in the middle of the frame
  const top = f.h * (1 - sy) / 2, room = Math.max(0, ih * z - (panel ? rest : f.h));
  shop.style.transform = `translate(${f.w * (1 - z) / 2}px,${top - room * pan}px) scale(${z})`;
  if (door.panel !== panel) { door.panel = panel; a2.classList.toggle('pan', panel); measure(); return; }
  if (panel) { shade.style.opacity = 1; shade.style.top = rest + 'px'; shade.style.transform = `translate3d(0,${(1 - ease(part(p, .12, .28))) * 101}%,0)`; } else { shade.style.top = shade.style.transform = ''; shade.style.opacity = part(p, 0.12, 0.28); }
  choose(cps, p < (panel ? .24 : .2) ? -1 : p < 0.6 ? 0 : 1, (e, on) => e.classList.toggle('on', on));
}
const $full = $('#a2 .full'), $cp = $('#a2 .cp'); bx.style.transformOrigin = bin.style.transformOrigin = shop.style.transformOrigin = '0 0';

// choosing: a wall of models drifts past, one of them comes forward, then it travels from China to Tashkent
const wall = $('#a1 .wall'), cols = $$('#a1 .cl'), one = $('#a1 .one'), says = $$('#a1 .d'), $pick = $('#a1 .ph'), sea = $('#a1 .yo'), sky = $('#a1 .qo');
let pk = {}, jr = {}, lean = 1, slowly = 0, lastSail = 0;
function lay() {
  const { w, h } = box.get($pick), q = parseFloat(getComputedStyle(wall).columnGap) || 14, tw = (w - q * 4) / 3, th = tw * 1.25, ch = th * 5 + q * 4, bh = Math.min(h * .9, w * .92 * 1.25), bw = bh * .8;
  one.style.width = bw + 'px'; const d = Math.min(2, devicePixelRatio || 1) * lean; sea.d = narrow ? Math.min(d, 1.5) : d; sea.width = w * sea.d; sea.height = h * sea.d; sky.d = d; sky.width = w * d; sky.height = h * d;
  pk = { w, h, q, tw, th, ch, bw, bh, f: Math.min(w * 1.6, h * 1.3), hz: h * .4 };
  // the years: the strip and the three stops are laid out once
  const s = box.get($('#a4 .stk')), gap = narrow ? s.w * 1.02 : Math.max(s.w * .86, 760); jr = { w: s.w, gap, strip: yrs.scrollWidth, x0: narrow ? parseFloat(getComputedStyle(stns[0]).getPropertyValue('--x')) || s.w * .06 : s.w * .16 };
}
function picks(y) {
  const r = run(a1)(y), p = r < .44 ? r / .44 * .6 : .6 + (r - .44) / .56 * .4, P = pk, g = still ? 1 : 1 - part(p, -.35, .34), out = part(p, .34, .5), mid = (P.h - P.ch) / 2;
  cols.forEach((e, i) => { e.style.transform = `translate3d(0,${mid + (i === 1 ? 1 : -1) * (g + (i === 1 ? 0 : -.12)) * P.th * 1.15 - (i === 1 ? 0 : out * P.th * .3 * (i ? 1 : -1))}px,0)`; });
  wall.style.opacity = 1 - out; wall.style.visibility = out < 1 ? 'visible' : 'hidden';
  const s0 = P.tw / P.bw, k = ease(part(p, .33, .5)), sh = ease(part(p, .625, .715)), off3 = part(p, .588, .625), slow = 1 + part(p, .5, .62) * .05, big = mix(s0, 1, k) * slow;
  go = part(p, .7, .985); go = mix(go, go * go * (3 - 2 * go), .6); trip = sh; loose = off3;
  const cx = P.w / 2, cy = P.h / 2 + g * P.th * 1.15 * (1 - k); lift = { x: cx, y: cy, k: big * P.bh / 2804 };
  one.style.transform = `translate3d(${cx}px,${cy}px,0) scale(${big}) translate(-50%,-50%)`; one.style.opacity = 1 - off3;
  sea.style.opacity = sh; if (off3 && !sailing) sailing = requestAnimationFrame(sail);
  choose(says, p < .34 ? 0 : p < .64 ? 1 : 2, (e, on) => e.classList.toggle('on', on));
}

// the journey: a small world in true perspective. The photo flies along a turquoise road from the Chinese flag to the Uzbek one, and the camera flies backwards in front of it
const LONG = 34, roadX = (s) => Math.sin(s * Math.PI * 3) * 1.7 * Math.sin(Math.PI * s) ** .7;
// the four pieces of the photo: real volume painted with the photo itself (xq/hajm.py), 15 turns of each, 5 degrees apart
const SET = [[444, 1415, -.1], [935, 1435, .22], [1362, 1710, -.3], [1793, 1395, .12]], U = .00073;
let go = 0, trip = 0, loose = 0, sailing = 0, lift = { x: 0, y: 0, k: 0 };
const rideX = (s) => roadX(s) + .76 - .56 * Math.sin(Math.PI * s) ** .6;
function ride(now, c) {
  const P = pk, g = sky.getContext('2d'), mid = Math.sin(go * Math.PI), bend = (roadX(Math.min(1, go + .02)) - roadX(Math.max(0, go - .02))) * mid, T = still ? 0 : now / 1000, out = [];
  g.setTransform(sky.d, 0, 0, sky.d, 0, 0); g.clearRect(0, 0, P.w, P.h); g.imageSmoothingQuality = 'medium';
  SET.forEach(([x, y, z], i) => {
    const im = pic('q' + (i + 1)); if (!im.naturalWidth) return; const wx = rideX(go) + (x - 1121) * U * 1.06, wz = go * LONG + z * trip, wy = (2660 - y) * U + .2 + Math.sin(T * 1.7 + i * 1.3) * .035, q = c.at(wx, wy, wz);
    const deg = clamp((bend * 62 + Math.sin(T * .9 + i * .8) * 13 + (i - 1.5) * -5 * mid) * trip, -34.9, 34.9), rot = (bend * 9 + (i - 1.5) * 3.2 * mid + Math.sin(T * 1.1 + i) * .8) * trip * Math.PI / 180, k = mix(lift.k, q.k * U, trip);
    out.push([wz, im, mix(lift.x + (x - 1121) * lift.k, q.x, trip), mix(lift.y + (y - 1402) * lift.k, q.y, trip), k * 2600, deg / 5 + 7, rot]);
  });
  out.sort((a, b) => a[0] - b[0]).forEach(([, im, x, y, h, f, rot]) => {
    const w = h * 186 / 720, n = Math.floor(f), e = f - n; g.save(); g.translate(x, y); g.rotate(rot);
    for (const [m, o] of [[n, 1], [n + 1, e]]) if (o > .08 && m < 15) { g.globalAlpha = o; g.drawImage(im, m % 5 * 186, Math.floor(m / 5) * 720, 186, 720, -w / 2, -h / 2, w, h); } g.restore();
  });
}
const flight = (s) => { const P = pk, z = s * LONG + 6.1, x = roadX(s) * .72; return { z, at: (px, py, pz) => { const k = P.f / (z - pz); return { k, x: P.w / 2 + (px - x) * k, y: P.hz + (2.05 - py) * k }; } }; };
const pics3 = {}, pic = (n) => pics3[n] || (pics3[n] = Object.assign(new Image(), { src: `a/${n}.webp`, onload() { if (still) sailing = requestAnimationFrame(sail); } }));
const hills = [[-7.5, -9, 0, 15], [6.5, -12, 1, 17], [-1, -17, 3, 20], [6.2, 3, 2, 8], [-6.4, 6, 1, 8], [6.6, 11, 0, 8.5], [-6.6, 15, 2, 8], [6.4, 20, 3, 8.5], [-6.4, 24, 0, 8.5], [6.8, 28, 1, 8]];
function sail(now) {
  if (loose <= 0 || !inBox) { sailing = 0; if (loose <= 0) sky.getContext('2d').clearRect(0, 0, sky.width, sky.height); return; } sailing = still ? 0 : requestAnimationFrame(sail);
  // a weak phone gets fewer pixels, not fewer frames
  { const gap = now - lastSail; lastSail = now; if (gap < 200) slowly = slowly * .9 + gap * .1; if (slowly > 27 && lean > .5) { lean = lean > .8 ? .7 : .5; slowly = 16; lay(); picks(cur); } }
  const P = pk, g = sea.getContext('2d'), c = flight(go), at = c.at; ride(now, c); const fog = (z, a = 12, b = 58) => 1 - .82 * part(c.z - z, a, b); g.setTransform(sea.d, 0, 0, sea.d, 0, 0);
  g.clearRect(0, 0, P.w, P.h);
  const hill = ([x, z, n, w]) => { const im = pic('tog' + n), d = c.z - z; if (d < 2.4 || !im.naturalWidth) return; const q = at(x, 0, z), W1 = w * q.k, H1 = W1 * im.naturalHeight / im.naturalWidth; if (q.x + W1 / 2 < 0 || q.x - W1 / 2 > P.w) return; g.globalAlpha = part(d, 2.4, 6) * fog(z); g.drawImage(im, q.x - W1 / 2, q.y - H1 * .93, W1, H1); g.globalAlpha = 1; };
  hills.filter((h) => h[1] < -2).forEach(hill);
  // the road grows with the photo; every strip is a piece of the ground, so it narrows into the distance by itself
  const N = 90, end = go, L = [], ribbon = (w, col, dx = 0) => { g.beginPath(); for (let i = 0; i <= N; i++) { const s = end * i / N, q = at(roadX(s) - w + dx, 0, s * LONG); g[i ? 'lineTo' : 'moveTo'](q.x, q.y); } for (let i = N; i >= 0; i--) { const s = end * i / N, q = at(roadX(s) + w + dx, 0, s * LONG); g.lineTo(q.x, q.y); } g.closePath(); g.fillStyle = col; g.fill(); };
  const disc = (x, z, r, col, a = 1) => { if (c.z - z < .9) return; const q = at(x, 0, z), t = at(x, 0, z - r); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.ellipse(q.x, q.y, r * q.k, Math.max(.5, q.y - t.y), 0, 0, 7); g.fill(); g.globalAlpha = 1; };
  const far = at(0, 0, 0).y, near = at(0, 0, end * LONG + .01).y, tone = g.createLinearGradient(0, far, 0, Math.max(far + 1, near)); tone.addColorStop(0, go > .1 ? '#5fb3b7' : '#1c8a90'); tone.addColorStop(.35, '#1c8a90'); tone.addColorStop(1, '#05767c');
  const pad = (x, z, a, r = 1) => { disc(x + .1 * r, z + .04, .78 * r, '#04282d', .06 * a); disc(x, z, .7 * r, '#ffffff', a); disc(x, z, .5 * r, '#05767c', a); disc(x, z, .2 * r, '#ffffff', a); };
  if (end > .002) { ribbon(.37, '#04282d12', .1); ribbon(.35, '#fff'); ribbon(.235, tone); }
  const M = 46, run2 = still ? 0 : now / 900 % 1; g.fillStyle = '#ffffffd9'; for (let i = 0; i < M; i++) { const a = (i + run2) / M, b = a + .008; if (b > end) break; const w = .03, q = [at(roadX(a) - w, 0, a * LONG), at(roadX(a) + w, 0, a * LONG), at(roadX(b) + w, 0, b * LONG), at(roadX(b) - w, 0, b * LONG)]; g.beginPath(); q.forEach((v, n) => g[n ? 'lineTo' : 'moveTo'](v.x, v.y)); g.fill(); }
  pad(0, 0, 1); const land = part(go, .8, 1); if (land) pad(0, LONG, land); if (go > .012) pad(roadX(go), go * LONG, 1, mix(.62, 1, part(go, .985, 1)));
  // soft shadows of the four pieces
  SET.forEach(([x, , z]) => { const q = at(rideX(go) + (x - 1121) * U * 1.06, 0, go * LONG + z), w = .3 * q.k, h = w * .3, s = g.createRadialGradient(0, 0, 0, 0, 0, 1); s.addColorStop(0, '#04282d5c'); s.addColorStop(.5, '#04282d26'); s.addColorStop(1, '#04282d00'); g.save(); g.translate(q.x + w * .25, q.y); g.scale(w, h); g.fillStyle = s; g.fillRect(-1, -1, 2, 2); g.restore(); });
  const mast = (k, x, z) => { const d = c.z - z; if (d < 1.4) return; const cl = pic('b-' + k), po = pic('tayoq'), q = at(x, 0, z), u = q.k * .88; if (!cl.naturalWidth || !po.naturalWidth) return; g.globalAlpha = part(d, 1.4, 3.2) * fog(z, 20, 90);
    disc(x + .16, z + .02, .34, '#04282d', .09 * g.globalAlpha); g.globalAlpha = part(d, 1.4, 3.2) * fog(z, 20, 90);
    const n = still ? 6 : Math.floor(now / 55 + (k === 'uz' ? 13 : 0)) % 40, cw = cl.naturalWidth / 8, chh = cl.naturalHeight / 5, W1 = 1.52 * u, H1 = W1 * chh / cw;
    g.drawImage(po, q.x - .36 * u, q.y - 2.646 * u, .72 * u, 2.736 * u); g.drawImage(cl, n % 8 * cw, (n >> 3) * chh, cw, chh, q.x - .05 * u, q.y - 1.842 * u - H1 / 2, W1, H1); g.globalAlpha = 1; };
  const all = [...hills.filter((h) => h[1] >= -2).map((h) => [h[1], () => hill(h)]), [-.6, () => mast('cn', -1.45, -.6)], [LONG - .6, () => mast('uz', -1.45, LONG - .6)]]; all.sort((a, b) => a[0] - b[0]).forEach((e) => e[1]());
}
let inBox = false; new IntersectionObserver((l) => { inBox = l[0].isIntersecting; if (inBox && loose > 0 && !sailing) sailing = requestAnimationFrame(sail); }).observe($pick);

// 2016 to today: huge years pass behind, three stops pass in front, a golden ball rolls along the line
const yrs = $('#a4 .yrs'), stns = $$('#a4 .stn'), mvs = $$('#a4 .mv'), lnf = $('#a4 .ln i'), lnb = $('#a4 .ln img');
yrs.innerHTML = Array.from({ length: Math.max(2, new Date().getFullYear() - 2015) }, (_, i) => `<span>${2016 + i}</span>`).join('');
function years(y) {
  const raw = run(a4)(y), p = still ? clamp(raw) : clamp(raw, -.3, 1.3), J = jr, c = clamp(p);
  yrs.style.transform = `translate3d(${mix(J.w * .05, J.w * .95 - J.strip, c) - (p - c) * J.w}px,0,0)`;
  stns.forEach((e, i) => { const x = J.x0 + J.gap * (i - p * 2); e.style.transform = `translate3d(${x}px,0,0)`; e.style.visibility = x < J.w * 1.05 && x > -J.gap * 1.2 ? 'visible' : 'hidden'; mvs[i].style.transform = `translate3d(${clamp(x / J.w, -1, 1) * -6}%,0,0)`; });
  lnf.style.transform = `scaleX(${c})`; lnb.style.transform = `translate3d(${c * J.w}px,0,0) rotate(${c * 1440}deg)`;
}

// the map: five countries in the silk of their own flags, a camera that follows the goods, and a deep turquoise road that grows along its arc
const view = $('#s5 .view'), pl = $('#s5 .pl'), base = $('#s5 .pl img'), silk = $('#s5 .silk'), way = $('#s5 .way'), chs = $$('#s5 .ch>div'), lbs = {};
for (const k of ['uzb', 'cn', 'kz', 'kg', 'tj', 'tm']) lbs[k] = $('#s5 .lb .' + k);
const G = JSON.parse($('#yol').textContent), off = { uzb: [0, 0, -.5], cn: [0, 2.6, -.8], kz: [1, 0, 0], kg: [1, .1, 0], tj: [.8, .9, 0], tm: [-.4, 1.3, -.6] };
let cam = null, routes = [0, 0], seen = false, ready = false, zoom = 1;
const cams = () => narrow
  ? [[1, .5, .62, 1, .55], [.46, .46, .84, .5, .64], [.21, .45, 1.05, .5, .67], [.262, .42, .72, .5, .67]]
  : [[.90, .62, 1.3, .84, .42], [.55, .47, 1.12, .55, .42], [.245, .43, 1.45, .28, .46], [.25, .42, 1.22, .32, .45]];
const four = ['kz', 'kg', 'tj', 'tm'], own = (b, i) => part(b, ...[[.36, 1], [0, .55], [.1, .66], [.2, .8]][i]);
function map(y) {
  const b = box.get(s5), v = box.get(view); if (y + H * 1.2 < b.y || y > b.y + b.h) { if (cam) cam = null; return; }
  const p = clamp(run(s5)(y)), C = cams(), q = p < .36 ? part(p, -.02, .35) : p < .61 ? 1 + part(p, .36, .6) : 2 + part(p, .61, 1.04), i = Math.min(2, Math.floor(q)), t = ease(q - i), c = C[i].map((x, n) => mix(x, C[i + 1][n], t));
  const iw = narrow ? Math.max(v.w * 2.55, v.h * 1.28) : Math.max(v.w, v.h * 16 / 9), w = iw * c[2], h = w * 9 / 16;
  let x = v.w * c[3] - c[0] * w, yy = v.h * c[4] - c[1] * h; x = clamp(x, v.w - w, 0); if (narrow) yy = Math.max(yy, v.h - h); else yy = clamp(yy, v.h - h, 0);
  if (!cam) { pl.style.width = iw + 'px'; pl.style.height = iw * 9 / 16 + 'px'; const d = Math.min(2, devicePixelRatio || 1); way.width = v.w * d; way.height = v.h * d; way.d = d; }
  cam = { x, y: yy, w, h, W: v.w, H: v.h }; zoom = c[2];
  pl.style.transform = `translate3d(${x}px,${yy}px,0) scale(${c[2]})`;
  routes = [still ? 1 : .001 + part(p, -.05, .33) * .999, still ? 1 : part(p, .64, .97)];
  const fs = Math.max(15, Math.min(25, W * .013), w * .008);
  for (const k in lbs) { const o = k === 'kg' ? [.9, -1.5, -.32] : narrow && k === 'cn' ? [-1.2, 1.7, -1] : off[k], l = k === 'uzb' ? G.uz : G.l[k]; lbs[k].style.transform = `translate(${x + l[0] * w + o[0] * fs}px,${yy + l[1] * h + o[1] * fs}px) translate(${o[2] * 100}%,-50%)`; }
  const n = routes[1], show = { cn: p < .24, uzb: p > .33, kz: n > .97, kg: n > .54, tj: n > .65, tm: n > .79 };
  for (const k in show) if (lbs[k].v !== show[k]) { lbs[k].v = show[k]; lbs[k].classList.toggle('on', show[k]); }
  choose(chs, p < .35 ? 0 : p < .62 ? 1 : 2, (e, on) => e.classList.toggle('on', on)); road(performance.now());
}
// the road: a white-edged deep turquoise ribbon with small white beads that keep flowing towards the buyer
function road(now) {
  if (!cam) return; const g = way.getContext('2d'), d = way.d, m = Math.max(narrow ? 3.4 : 4.6, cam.w * .0021), X = (q) => cam.x + q[0] * cam.w, Y = (q) => cam.y + q[1] * cam.h;
  g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, cam.W, cam.H); g.lineCap = g.lineJoin = 'round';
  const at2 = (P, t) => { const n = clamp(t) * 40, i = Math.min(39, Math.floor(n)); return [mix(P[i][0], P[i + 1][0], n - i), mix(P[i][1], P[i + 1][1], n - i)]; };
  const line = (P, v, wd, col) => { const n = Math.floor(v * 40), e = at2(P, v); g.strokeStyle = col; g.lineWidth = wd; g.beginPath(); g.moveTo(X(P[0]), Y(P[0])); for (let i = 1; i <= n; i++) g.lineTo(X(P[i]), Y(P[i])); g.lineTo(X(e), Y(e)); g.stroke(); };
  const pin = (q, r) => { if (r <= 0) return; for (const [k, col] of [[1, '#fff'], [.66, '#05767c'], [.26, '#fff']]) { g.fillStyle = col; g.beginPath(); g.arc(X(q), Y(q), r * k, 0, 7); g.fill(); } };
  const all = [['cn', routes[0], 1], ...four.map((k, i) => [k, own(routes[1], i), .74])].filter((r) => r[1] > 0);
  for (const [k, v, s] of all) line(G.r[k].s, v, m * 2.4 * s, 'rgba(4,40,45,.075)');
  for (const [k, v, s] of all) { line(G.r[k].p, v, m * 2.4 * s, '#fff'); line(G.r[k].p, v, m * 1.2 * s, '#05767c'); }
  g.fillStyle = '#fff';
  for (const [k, v, s] of all) { const N = k === 'cn' ? 16 : 5, f = still ? 0 : now / (k === 'cn' ? 11000 : 4200) * N % 1; for (let i = 0; i < N; i++) { const t = (i + f) / N; if (t > v) break; const q = at2(G.r[k].p, t); g.beginPath(); g.arc(X(q), Y(q), m * .36 * s, 0, 7); g.fill(); } }
  for (const [k, v, s] of all) { if (k !== 'cn') pin(G.r[k].p[40], m * 2.1 * part(v, .9, 1)); if (v < 1) pin(at2(G.r[k].p, v), m * 1.7 * s); }
  if (routes[0] > 0) pin(G.r.cn.p[0], m * 2.6); pin(G.r.cn.p[40], m * 2.9 * part(routes[0], .94, 1));
}
// the silk waves: twelve pictures of the five countries, each melting into the next
const folds = []; let pulse = 0, drawn = 0;
function breathe(now) {
  if (!seen || still) { pulse = 0; return; } pulse = requestAnimationFrame(breathe); road(now);
  if (!ready || now - drawn < 48) return; drawn = now; const g = silk.getContext('2d'), f = now / 420 % folds.length, i = Math.floor(f);
  g.globalAlpha = 1; g.clearRect(0, 0, silk.width, silk.height); g.drawImage(folds[i], 0, 0); g.globalAlpha = f - i; g.drawImage(folds[(i + 1) % folds.length], 0, 0);
}
function loadMap() {
  const s = W <= 760 ? '-m' : ''; base.loading = 'eager'; if (still) return;
  base.decode().catch(() => {}).then(() => Promise.all(Array.from({ length: 12 }, (_, n) => { const i = new Image(); i.src = `a/ipak${n}${s}.webp`; return i.decode().then(() => i); }))).then((l) => { silk.width = l[0].naturalWidth; silk.height = l[0].naturalHeight; folds.push(...l); ready = true; });
}

// the cue: how far this scene has come, and one press to the next one
const cue = $('#cue'), arc = $('#cue .pr'), pins = [[a1, .37, .985], [s2, .49, .97], [a2, .42, .97], [a4, .5, .98], [s5, .345, .6, .985]];
let knows = false;
function hint(y) {
  const top = box.get(s1), pin = pins.find(([e]) => { const b = box.get(e); return y > b.y - H * .12 && y < b.y + b.h - H * .8; }), hero = y < top.h * .55, v = hero ? 0 : pin ? clamp(run(pin[0])(y)) : 0;
  if (y > box.get(a1).y + H) knows = true;
  cue.classList.toggle('on', hero || !!pin); cue.classList.toggle('say', !knows && (hero || W > 760)); arc.style.strokeDashoffset = (100 - v * 100).toFixed(1);
}
cue.addEventListener('click', () => {
  const y = scrollY, tops = [a1, s2, a2, $('#s3h'), a4, $('#s4'), s7, s5, $('#a3'), s6].map((e) => at(e).y), inner = pins.flatMap(([e, ...ps]) => ps.map((p) => box.get(e).y + p * (box.get(e).h - H)));
  const to = [...tops, ...inner].sort((m, n) => m - n).find((v) => v > y + H * .12); if (to) scrollTo({ top: to + 1, behavior: still ? 'auto' : 'smooth' });
});

const bar = $('#bar'); let lastY = scrollY;
function apply(y) {
  const near = (el) => { const b = box.get(el); return y + H * 1.2 > b.y && y < b.y + b.h + H * .2; };
  if (near(a1)) picks(y); if (near(s2)) finishes(y); if (near(a2)) door(y); if (near(a4)) years(y); map(y); hint(y);
  if (!still) drift.forEach((d) => { if (y + H * 1.1 > d.r.y && y < d.r.y + d.r.h) d.el.style.transform = `translate3d(0,${(((d.r.y + d.r.h / 2 - y) / H - .5) * -d.k).toFixed(3)}%,0)`; });
}

// the scene follows the scroll with a little weight; the page itself scrolls natively
let cur = scrollY, live = false, dirty = true, last = 0; const soft = matchMedia('(pointer:coarse)').matches ? 55 : 95;
function tick(now) {
  const y = scrollY, dt = Math.min(50, now - last); last = now; cur = still || Math.abs(y - cur) > H * 4 ? y : cur + (y - cur) * (1 - Math.exp(-dt / soft));
  if (Math.abs(y - cur) < .4) cur = y; apply(cur); dirty = false;
  if (cur !== y || dirty) requestAnimationFrame(tick); else live = false;
}
function kick() { if (!live) { live = true; last = performance.now() - 16; requestAnimationFrame(tick); } }
addEventListener('scroll', () => {
  const y = scrollY; if (Math.abs(y - lastY) > 6) { bar.classList.toggle('on', y < lastY && y > box.get(s1).h); lastY = y; } kick();
}, { passive: true });
measure(); let mw = innerWidth; new ResizeObserver(() => measure()).observe(document.body); addEventListener('resize', () => { if (innerWidth !== mw) { mw = innerWidth; cam = null; } measure(); }); document.fonts?.ready.then(measure);

// once each
const io = (els, f, o) => { const v = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { v.unobserve(e.target); f(e.target); } }), o); els.forEach((e) => v.observe(e)); };
io([s5], loadMap, { rootMargin: '300% 0px' });
addEventListener('load', () => setTimeout(() => { base.loading = 'eager'; }, 2500));
new IntersectionObserver((l) => s7.classList.toggle('on', l[0].isIntersecting)).observe(s7);
io([a1, a4], (e) => $$('img', e).forEach((i) => { i.loading = 'eager'; }), { rootMargin: '120% 0px' });
io([a1], () => ['q1', 'q2', 'q3', 'q4', 'b-cn', 'b-uz', 'tayoq', 'tog0', 'tog1', 'tog2', 'tog3'].forEach(pic), { rootMargin: '-8% 0px' });
new IntersectionObserver((l) => { seen = l[0].isIntersecting; if (seen && !pulse && !still) pulse = requestAnimationFrame(breathe); }).observe(s5);
if (!still) {
  io($$('.rv'), (e) => e.classList.add('on'), { rootMargin: '0px 0px -12% 0px' });
  io([$('#s4 b')], (num) => { const t0 = performance.now(), go = (t) => { const k = clamp((t - t0) / 1600), v = Math.round(1000 * (1 - (1 - k) ** 4)) * 100; num.textContent = (k < 1 ? String(v).replace(/\B(?=(\d{3})+$)/g, ' ') : '100 000') + '+'; if (k < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); }, { threshold: .5 });
}

// waving flags: every flag is a sheet of 40 ready frames (by.py, mato.py), so a frame costs one copy; only flags on screen move
const sheets = {}, flags = $$('.fl').map((c) => ({ c, on: false })); flags.forEach(({ c }) => { c.width = 240; c.height = 204; });
let flying = 0, beat = 0;
function fly(now) {
  const up = flags.filter((f) => f.on); if (!up.length) { flying = 0; return; } flying = requestAnimationFrame(fly);
  if (now - beat < 50) return; beat = now; let wait = false;
  up.forEach((f, i) => {
    const k = f.c.dataset.f, im = sheets[k] || (sheets[k] = Object.assign(new Image(), { src: `a/m-${k}.webp` })), n = still ? 0 : Math.floor(now / 55 + i * 7) % 40; if (!im.complete || !im.naturalWidth) { wait = true; return; }
    const g = f.c.getContext('2d'); g.clearRect(0, 0, 240, 204); g.drawImage(im, n % 8 * 240, (n >> 3) * 204, 240, 204, 0, 0, 240, 204);
  });
  if (still && !wait) { cancelAnimationFrame(flying); flying = 0; }
}
const watch = new IntersectionObserver((l) => { l.forEach((e) => { flags.find((f) => f.c === e.target).on = e.isIntersecting; }); if (!flying) flying = requestAnimationFrame(fly); });
flags.forEach((f) => watch.observe(f.c));
if (still) $$('[data-lang]').forEach((e) => e.addEventListener('click', () => { flying = requestAnimationFrame(fly); }));
