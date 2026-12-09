// All site texts in three languages.
// To change a text: find its key and edit it in each language.
// The keys are linked to the page through data-i18n="..." in index.html.

const LANGUAGES = [
  { code: "en", flag: "images/flag-uk.svg", name: "English" },
  { code: "cs", flag: "images/flag-cz.svg", name: "Čeština" },
  { code: "uk", flag: "images/flag-ua.svg", name: "Українська" },
];

const TRANSLATIONS = {
  en: {
    "meta.title": "Juliia Brychtova — English Teacher",
    "meta.description":
      "Online English lessons from A0 to B2 with Juliia Brychtova. 4 years of teaching experience, lessons built around your goals, level and pace.",
    "lang.switch": "Change language",
    "menu.open": "Open menu",

    "nav.home": "Home",
    "nav.offer": "Offer",
    "nav.about": "About Me",
    "nav.contact": "Contact",

    "hero.name": "Juliia Brychtova",
    "hero.subtitle": "English Teacher",
    "hero.text":
      "Learn English with confidence, from your very first words to comfortable everyday conversation. With 4 years of teaching experience, I build lessons around your goals, your level and your pace, so you can actually speak, not just memorise rules.",
    "hero.cta": "Book a Lesson",
    "hero.alt": "Juliia Brychtova, English teacher",

    "levels.title": "Start at your level",
    "levels.text":
      "My lessons are built around real-life English, not just grammar rules. We combine clear explanations with plenty of speaking practice, so you can use what you learn from the very first lesson.",
    "levels.beginner": "Beginner",
    "levels.intermediate": "Intermediate",
    "levels.upper": "Upper-Intermediate",

    "message.author": "Student",
    "message.text": "I can actually say this in English now",
    "message.read": "Read 9:39",

    "facts.online": "Online",
    "facts.materials": "Materials Included",
    "facts.levels": "A0-B2 Levels",
    "facts.age": "Teens & Adults",

    "roadmap.title": "How we begin",
    "step1.title": "Book a lesson",
    "step1.text":
      "Message me on WhatsApp or give me a call. We'll find a time that suits you, and you can ask me anything before we start.",
    "step2.title": "Meet online",
    "step2.text":
      "On our first video call we get to know each other and check your level. Then I'll build an action plan around your goals.",
    "step3.title": "Learn week by week",
    "step3.text":
      "We meet once or twice a week and work step by step, with materials I prepare, plenty of speaking practice and feedback.",
    "roadmap.cta": "Contact Me",

    "about.title": "Nice to meet you",
    "about.alt.study": "Desk with a laptop, notes and books",
    "about.alt.film": "Favourite film: The Devil Wears Prada",
    "about.alt.cat": "Lusya, a British Shorthair cat",
    "about.alt.mallorca": "Coast of Mallorca",
    "about.alt.prague": "Charles Bridge in Prague",
    "about.p1":
      "When I'm not teaching, I'm usually planning my next trip. Travelling is my favourite thing, and Mallorca is my favourite place in the world. I'm originally from Ukraine and now live in Czechia, together with Lusya, my British Shorthair cat. And if you ever want to talk about films, mine is The Devil Wears Prada.",
    "about.p2":
      "I'm an English teacher with 4 years of experience and a Master's degree in English Philology. I teach online, so wherever you are, the classroom is too. I believe a language is learned when study, practice and real conversation come together, and I'm still learning myself.",

    "contact.title": "Contact Me",
    "contact.location": "Beroun, Czech Republic",
  },

  cs: {
    "meta.title": "Juliia Brychtova — lektorka angličtiny",
    "meta.description":
      "Online lekce angličtiny od A0 do B2 s Juliií Brychtovou. 4 roky zkušeností s výukou, lekce podle vašich cílů, úrovně a tempa.",
    "lang.switch": "Změnit jazyk",
    "menu.open": "Otevřít menu",

    "nav.home": "Úvod",
    "nav.offer": "Nabídka",
    "nav.about": "O mně",
    "nav.contact": "Kontakt",

    "hero.name": "Juliia Brychtova",
    "hero.subtitle": "Lektorka angličtiny",
    "hero.text":
      "Naučte se anglicky s jistotou – od prvních slov až po pohodovou každodenní konverzaci. Mám 4 roky zkušeností s výukou a lekce stavím podle vašich cílů, úrovně a tempa, abyste opravdu mluvili, a ne se jen učili pravidla nazpaměť.",
    "hero.cta": "Objednat lekci",
    "hero.alt": "Juliia Brychtova, lektorka angličtiny",

    "levels.title": "Začněte na své úrovni",
    "levels.text":
      "Moje lekce stojí na angličtině ze skutečného života, ne jen na gramatických pravidlech. Srozumitelné vysvětlení spojujeme se spoustou mluvení, takže to, co se naučíte, můžete použít hned od první lekce.",
    "levels.beginner": "Začátečník",
    "levels.intermediate": "Mírně pokročilý",
    "levels.upper": "Středně pokročilý",

    "message.author": "Student",
    "message.text": "Tohle už fakt umím říct anglicky",
    "message.read": "Přečteno 9:39",

    "facts.online": "Online",
    "facts.materials": "Materiály v ceně",
    "facts.levels": "Úrovně A0–B2",
    "facts.age": "Teenageři i dospělí",

    "roadmap.title": "Jak začneme",
    "step1.title": "Objednejte si lekci",
    "step1.text":
      "Napište mi na WhatsApp nebo mi zavolejte. Najdeme čas, který vám vyhovuje, a před začátkem se mě můžete na cokoli zeptat.",
    "step2.title": "Seznámíme se online",
    "step2.text":
      "Na prvním videohovoru se seznámíme a zjistíme vaši úroveň. Pak připravím plán podle vašich cílů.",
    "step3.title": "Učíme se týden po týdnu",
    "step3.text":
      "Scházíme se jednou nebo dvakrát týdně a postupujeme krok za krokem – s materiály, které připravím, se spoustou mluvení a se zpětnou vazbou.",
    "roadmap.cta": "Kontaktujte mě",

    "about.title": "Ráda vás poznávám",
    "about.alt.study": "Stůl s notebookem, poznámkami a knihami",
    "about.alt.film": "Oblíbený film: Ďábel nosí Pradu",
    "about.alt.cat": "Lusja, britská krátkosrstá kočka",
    "about.alt.mallorca": "Pobřeží Mallorky",
    "about.alt.prague": "Karlův most v Praze",
    "about.p1":
      "Když zrovna neučím, většinou plánuju další cestu. Cestování mám ze všeho nejradši a Mallorca je moje nejoblíbenější místo na světě. Pocházím z Ukrajiny a teď žiju v Česku spolu s Lusjou, mou britskou krátkosrstou kočkou. A kdybyste si někdy chtěli povídat o filmech – můj oblíbený je Ďábel nosí Pradu.",
    "about.p2":
      "Jsem lektorka angličtiny se 4 lety zkušeností a magisterským titulem z anglické filologie. Učím online, takže ať jste kdekoli, třída je tam s vámi. Věřím, že jazyk se naučíte tehdy, když se propojí studium, praxe a skutečná konverzace – a sama se pořád učím.",

    "contact.title": "Kontaktujte mě",
    "contact.location": "Beroun, Česká republika",
  },

  uk: {
    "meta.title": "Юлія Брихтова — викладачка англійської",
    "meta.description":
      "Онлайн-уроки англійської від A0 до B2 з Юлією Брихтовою. 4 роки досвіду викладання, уроки відповідно до ваших цілей, рівня та темпу.",
    "lang.switch": "Змінити мову",
    "menu.open": "Відкрити меню",

    "nav.home": "Головна",
    "nav.offer": "Мої послуги",
    "nav.about": "Про мене",
    "nav.contact": "Контакти",

    "hero.name": "Юлія Брихтова",
    "hero.subtitle": "Викладачка англійської",
    "hero.text":
      "Вивчайте англійську впевнено — від перших слів до вільної повсякденної розмови. Маю 4 роки досвіду викладання й будую уроки відповідно до ваших цілей, рівня та темпу, щоб ви справді говорили, а не просто завчали правила.",
    "hero.cta": "Записатися на урок",
    "hero.alt": "Юлія Брихтова, викладачка англійської",

    "levels.title": "Почніть зі свого рівня",
    "levels.text":
      "Мої уроки побудовані на живій англійській, а не лише на граматичних правилах. Ми поєднуємо зрозумілі пояснення з великою кількістю розмовної практики, тож ви зможете застосовувати вивчене вже з першого уроку.",
    "levels.beginner": "Початковий",
    "levels.intermediate": "Середній",
    "levels.upper": "Вище середнього",

    "message.author": "Студент",
    "message.text": "Тепер я справді можу сказати це англійською",
    "message.read": "Прочитано 9:39",

    "facts.online": "Онлайн",
    "facts.materials": "Матеріали включено",
    "facts.levels": "Рівні A0–B2",
    "facts.age": "Підлітки та дорослі",

    "roadmap.title": "З чого ми почнемо",
    "step1.title": "Запишіться на урок",
    "step1.text":
      "Напишіть мені у WhatsApp або зателефонуйте. Ми знайдемо зручний для вас час, а перед початком ви зможете запитати мене про будь-що.",
    "step2.title": "Знайомство онлайн",
    "step2.text":
      "Під час першого відеодзвінка ми познайомимося й визначимо ваш рівень. Потім я складу план дій відповідно до ваших цілей.",
    "step3.title": "Навчаємося щотижня",
    "step3.text":
      "Ми зустрічаємося раз або двічі на тиждень і рухаємося крок за кроком — з матеріалами, які я готую, великою кількістю розмовної практики та зворотним зв’язком.",
    "roadmap.cta": "Зв’язатися зі мною",

    "about.title": "Приємно познайомитися",
    "about.alt.study": "Стіл із ноутбуком, нотатками та книжками",
    "about.alt.film": "Улюблений фільм: «Диявол носить Prada»",
    "about.alt.cat": "Люся, британська короткошерста кішка",
    "about.alt.mallorca": "Узбережжя Майорки",
    "about.alt.prague": "Карлів міст у Празі",
    "about.p1":
      "Коли я не викладаю, то зазвичай планую наступну подорож. Подорожі — моє улюблене заняття, а Майорка — моє улюблене місце у світі. Я родом з України, а зараз живу в Чехії разом із Люсею, моєю британською короткошерстою кішкою. А якщо захочете поговорити про фільми, мій улюблений — «Диявол носить Prada».",
    "about.p2":
      "Я викладачка англійської з 4-річним досвідом і ступенем магістра англійської філології. Я викладаю онлайн, тож де б ви не були, клас завжди поруч. Я вірю, що мову вивчають тоді, коли поєднуються навчання, практика та живе спілкування, — і я сама досі вчуся.",

    "contact.title": "Зв’яжіться зі мною",
    "contact.location": "Бероун, Чехія",
  },
};
