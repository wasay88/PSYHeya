const STORAGE_KEY = "ns_v1";

const defaultState = {
  lang: "ru",
  theme: "dark",
  tone: "therapist",
  sound: false,
  entries: [],
  jitai: { day: 1, seenToday: false, completedToday: false },
  prefs: {}
};

function deepClone(value) {
  if (typeof structuredClone === "function") {
    return structuredClone(value);
  }
  return JSON.parse(JSON.stringify(value));
}

const I18N = {
  ru: {
    "nav.home": "Главная",
    "nav.how": "Как",
    "nav.practice": "Практика",
    "nav.rituals": "Ритуалы",
    "nav.journey": "Путь",
    "nav.analytics": "Аналитика",
    "nav.about": "О системе",
    "toggle.night": "Ночь",
    "toggle.day": "День",
    "hero.title": "Ты не обязан быть в порядке, чтобы быть собой.",
    "hero.subtitle": "No Stresss — пространство, где эмоции становятся ясностью.",
    "hero.cta_enter": "Войти в состояние",
    "hero.cta_how": "Как это работает",
    "hero.promise": "Ты не обязан быть в порядке, чтобы быть собой. Здесь технологии учатся дышать вместе с человеком.",
    "scene.title": "Сцены тишины",
    "scene.dawn": "Утро",
    "scene.rain": "Дождь",
    "scene.gallery": "Музей",
    "scene.after": "Послесловие",
    "how.title": "Как это работает",
    "how.manifest": "Присутствие — назвать факт без оценки. Регуляция — вернуть опору телу, вниманию или мысли. Смысл — увидеть, где ум сгущает краски, и сказать себе мягче. Ритуалы — маленькие жесты утра и вечера, чтобы день звучал теплее.",
    "axes.presence": "Присутствие",
    "axes.presence_body": "Присутствие — назвать факт без оценки.",
    "axes.regulation": "Регуляция",
    "axes.regulation_body": "Регуляция — вернуть опору телу, вниманию или мысли.",
    "axes.meaning": "Смысл",
    "axes.meaning_body": "Смысл — увидеть, где ум сгущает краски, и сказать себе мягче.",
    "axes.rituals": "Ритуалы",
    "axes.rituals_body": "Ритуалы — маленькие жесты утра и вечера, чтобы день звучал теплее.",
    "how.acef_title": "A–C–E–F",
    "how.acef_a": "A — Осознать факт.",
    "how.acef_c": "C — Увидеть мысль.",
    "how.acef_e": "E — Переосмыслить.",
    "how.acef_f": "F — Шаг ≤ 2 минуты.",
    "practice.title": "Практика",
    "practice.subtitle": "Быстрый вход и четыре оси возвращения к себе.",
    "practice.quick": "Быстрый вход",
    "practice.temperature": "Эмоциональная температура 0–100",
    "practice.fact": "Факт одной строкой",
    "practice.fact_ph": "Назови факт",
    "practice.save": "Сохранить",
    "practice.care": "Рекомендации",
    "practice.note": "После сохранения система мягко подберёт ось дня.",
    "practice.a_title": "Назови то, что можно увидеть камерой.",
    "practice.a_ph": "Опиши то, что камера увидела бы без комментариев",
    "practice.c_title": "Какая история сейчас звучит внутри?",
    "practice.c_ph": "Какая история звучит?",
    "practice.distortion_label": "Что делает мысль более жёсткой?",
    "practice.e_title": "Скажи себе на 1% мягче и честнее.",
    "practice.e_ph": "Как прозвучало бы мягче и честнее?",
    "practice.tone_therapist": "Терапевт",
    "practice.tone_friend": "Друг",
    "practice.tone_mentor": "Наставник",
    "practice.f_title": "Что можно сделать за 2 минуты, чтобы стало легче?",
    "practice.f_ph": "Запиши мягкий шаг",
    "practice.complete": "Завершить",
    "rituals.title": "Ритуалы",
    "rituals.morning": "Утро",
    "rituals.morning_body": "Куда направляешь внимание сегодня?",
    "rituals.evening": "Вечер",
    "rituals.evening_body": "Что отпустишь, чтобы уснуть теплее?",
    "journey.title": "Лента состояния",
    "journey.subtitle": "Покой часто приходил после короткого шага.",
    "journey.filter_all": "Все",
    "journey.filter_full": "Полные",
    "journey.filter_lite": "Короткие",
    "journey.empty": "Здесь будет твоя тишина. Начнём с одного факта?",
    "analytics.title": "Аналитика",
    "analytics.waves": "Температура недели",
    "analytics.symmetry": "Баланс дня",
    "analytics.aura": "Частые ловушки мыслей",
    "analytics.year": "Год волнами",
    "analytics.empty": "Сначала дай системе один день, чтобы набрать дыхание.",
    "about.title": "О системе",
    "about.body": "Основано на когнитивном переосмыслении и мягкой поведенческой поддержке. Приватность — локальная по умолчанию. Мы храним не ваши данные. Мы храним доверие.",
    "about.reappraisal": "Переосмысление",
    "about.reappraisal_body": "Мягкие подсказки помогают увидеть мысль и назвать её иначе.",
    "about.jit": "JIT-поддержка",
    "about.jit_body": "Приглашения присутствия приходят в нужный момент, без давления.",
    "about.hrv": "HRV вдохновение",
    "about.hrv_body": "Темп интерфейса создаёт пространство для дыхания и вариабельности.",
    "distortions.title": "Справочник искажений",
    "about.privacy_title": "Приватность",
    "about.privacy_body": "Система работает офлайн. Твои записи — с тобой.",
    "about.export": "Экспорт данных",
    "about.import": "Импортировать",
    "footer.note": "Открой index.html в браузере, когда захочешь вернуться к тишине.",
    "modal.care_title": "Рекомендации и поддержка",
    "modal.close": "Закрыть",
    "modal.entry_title": "Просмотр записи",
    "modal.duplicate": "Дублировать в сегодня",
    "modal.import_title": "Импорт данных",
    "modal.import_body": "Файлы объединяются по дате. Текущие записи останутся, если новее.",
    "modal.cancel": "Отмена",
    "modal.confirm": "Подтвердить",
    "toast.saved": "Сохранено",
    "toast.imported": "Данные объединены",
    "toast.exported": "Файл сохранён",
    "temperature.cool": "прохладнее",
    "temperature.neutral": "ровно",
    "temperature.warm": "теплее",
    "temperature.hot": "жарче",
    "journey.view": "Открыть",
    "journey.done": "Шаг сделан",
    "journey.axis.body": "Ось дня: тело",
    "journey.axis.gaze": "Ось дня: взгляд",
    "journey.axis.touch": "Ось дня: касание",
    "journey.axis.mind": "Ось дня: мысль",
    "analytics.waves_insight": "Покой чаще приходил после короткого шага.",
    "analytics.symmetry_insight": "Если мысли громче, поддержи тело. Если шаги редки, начни с минуты.",
    "analytics.aura_insight": "Замечая ловушки, выбираешь мягкость.",
    "analytics.year_insight": "Каждый день может звучать иначе — смотри, где было теплее.",
    "scene.audio_on": "Включить звук",
    "scene.audio_off": "Без звука"
  },
  en: {
    "nav.home": "Home",
    "nav.how": "How",
    "nav.practice": "Practice",
    "nav.rituals": "Rituals",
    "nav.journey": "Journey",
    "nav.analytics": "Analytics",
    "nav.about": "About",
    "toggle.night": "Night",
    "toggle.day": "Day",
    "hero.title": "You do not have to be fine to be yourself.",
    "hero.subtitle": "No Stresss is a space where emotion becomes clarity.",
    "hero.cta_enter": "Enter the state",
    "hero.cta_how": "How it works",
    "hero.promise": "You do not have to be fine to be yourself. Here technology learns to breathe with the human.",
    "scene.title": "Silence scenes",
    "scene.dawn": "Morning",
    "scene.rain": "Rain",
    "scene.gallery": "Gallery",
    "scene.after": "Afterword",
    "how.title": "How it works",
    "how.manifest": "Presence — name a fact without judgement. Regulation — give support back to the body, focus or mind. Meaning — notice where the mind thickens the colors and speak to yourself softer. Rituals — small gestures of morning and evening so the day sounds warmer.",
    "axes.presence": "Presence",
    "axes.presence_body": "Presence is naming a fact without judgement.",
    "axes.regulation": "Regulation",
    "axes.regulation_body": "Regulation brings support back to body, focus or mind.",
    "axes.meaning": "Meaning",
    "axes.meaning_body": "Meaning is seeing where the mind thickens the colors and answering gentler.",
    "axes.rituals": "Rituals",
    "axes.rituals_body": "Rituals are small morning and evening gestures so the day sounds warmer.",
    "how.acef_title": "A–C–E–F",
    "how.acef_a": "A — Acknowledge the fact.",
    "how.acef_c": "C — See the story.",
    "how.acef_e": "E — Ease the tone.",
    "how.acef_f": "F — Step within two minutes.",
    "practice.title": "Practice",
    "practice.subtitle": "Quick entry and four ways to return to yourself.",
    "practice.quick": "Quick entry",
    "practice.temperature": "Emotional temperature 0–100",
    "practice.fact": "One-line fact",
    "practice.fact_ph": "Name a fact",
    "practice.save": "Save",
    "practice.care": "Care",
    "practice.note": "After saving the system gently chooses the axis of the day.",
    "practice.a_title": "Name what a camera would see.",
    "practice.a_ph": "Describe what the camera would notice without commentary",
    "practice.c_title": "What story is sounding right now?",
    "practice.c_ph": "Which story is here?",
    "practice.distortion_label": "What makes the thought more rigid?",
    "practice.e_title": "Speak 1% softer and truer.",
    "practice.e_ph": "How could it sound softer and truer?",
    "practice.tone_therapist": "Therapist",
    "practice.tone_friend": "Friend",
    "practice.tone_mentor": "Mentor",
    "practice.f_title": "What could you do in two minutes for ease?",
    "practice.f_ph": "Note a gentle step",
    "practice.complete": "Complete",
    "rituals.title": "Rituals",
    "rituals.morning": "Morning",
    "rituals.morning_body": "Where will you direct attention today?",
    "rituals.evening": "Evening",
    "rituals.evening_body": "What will you let go to fall asleep warmer?",
    "journey.title": "State journal",
    "journey.subtitle": "Calm often arrived after a short step.",
    "journey.filter_all": "All",
    "journey.filter_full": "Complete",
    "journey.filter_lite": "Lite",
    "journey.empty": "Your quiet will live here. Start with one fact?",
    "analytics.title": "Analytics",
    "analytics.waves": "Waves of the week",
    "analytics.symmetry": "Daily symmetry",
    "analytics.aura": "Frequent mind traps",
    "analytics.year": "Year in waves",
    "analytics.empty": "Give the system at least one day to collect its breath.",
    "about.title": "About",
    "about.body": "Built on cognitive reappraisal and gentle behavioral support. Privacy is local by default. We do not store your data. We keep trust.",
    "about.reappraisal": "Reappraisal",
    "about.reappraisal_body": "Soft prompts help see the thought and rename it.",
    "about.jit": "JIT support",
    "about.jit_body": "Presence invitations arrive when needed, without pressure.",
    "about.hrv": "HRV inspiration",
    "about.hrv_body": "The pace of the interface creates room for breath and variability.",
    "distortions.title": "Distortion guide",
    "about.privacy_title": "Privacy",
    "about.privacy_body": "The system works offline. Your records stay with you.",
    "about.export": "Export data",
    "about.import": "Import",
    "footer.note": "Open index.html in a browser whenever you return to quiet.",
    "modal.care_title": "Care and support",
    "modal.close": "Close",
    "modal.entry_title": "View entry",
    "modal.duplicate": "Duplicate to today",
    "modal.import_title": "Import data",
    "modal.import_body": "Files merge by date. Current notes stay if newer.",
    "modal.cancel": "Cancel",
    "modal.confirm": "Confirm",
    "toast.saved": "Saved",
    "toast.imported": "Data merged",
    "toast.exported": "File downloaded",
    "temperature.cool": "cooler",
    "temperature.neutral": "steady",
    "temperature.warm": "warmer",
    "temperature.hot": "fiery",
    "journey.view": "Open",
    "journey.done": "Step completed",
    "journey.axis.body": "Axis: body",
    "journey.axis.gaze": "Axis: gaze",
    "journey.axis.touch": "Axis: touch",
    "journey.axis.mind": "Axis: mind",
    "analytics.waves_insight": "Calm tended to arrive after a small step.",
    "analytics.symmetry_insight": "If thoughts sound louder, support the body. If steps are rare, begin with a minute.",
    "analytics.aura_insight": "By noticing traps you choose gentleness.",
    "analytics.year_insight": "Each day can sound different — notice where it warmed.",
    "scene.audio_on": "Enable tone",
    "scene.audio_off": "Mute tone"
  }
};

const distortions = [
  {
    id: "Катастрофизация",
    enId: "Catastrophizing",
    description: {
      ru: "Будто всё обязательно кончится худшим сценарием.",
      en: "As if everything must end in the worst scenario."
    },
    practice: {
      ru: "Заметь один реалистичный вариант развития.",
      en: "Name one realistic outcome."
    }
  },
  {
    id: "Чёрно-белое мышление",
    enId: "Black-or-white thinking",
    description: {
      ru: "Только крайности — без оттенков и переходов.",
      en: "Only extremes, without tones in between."
    },
    practice: {
      ru: "Заметь промежуточный оттенок в ситуации.",
      en: "Spot a middle shade in the situation."
    }
  },
  {
    id: "Чтение мыслей",
    enId: "Mind reading",
    description: {
      ru: "Словно уже знаешь, что думают другие.",
      en: "As if you already know what others think."
    },
    practice: {
      ru: "Спроси себя: какой факт мне точно известен?",
      en: "Ask: which fact do I truly know?"
    }
  },
  {
    id: "Переобобщение",
    enId: "Overgeneralizing",
    description: {
      ru: "Один эпизод превращается в правило для всего.",
      en: "One episode becomes a rule for everything."
    },
    practice: {
      ru: "Найди пример, где вышло иначе.",
      en: "Find a moment where it turned out differently."
    }
  },
  {
    id: "Долженствование",
    enId: "Should statements",
    description: {
      ru: "Внутренние списки «надо» и «должен» без передышки.",
      en: "Inner lists of ‘should’ without a pause."
    },
    practice: {
      ru: "Что если заменить «надо» на «можно»?",
      en: "What if you replace ‘should’ with ‘could’?"
    }
  },
  {
    id: "Фильтрация",
    enId: "Filtering",
    description: {
      ru: "Замечать только то, что подтверждает тревогу.",
      en: "Only noticing what confirms the worry."
    },
    practice: {
      ru: "Назови факт, который не вписывается в фильтр.",
      en: "Name a fact that doesn’t fit the filter."
    }
  },
  {
    id: "Дисквалификация позитивного",
    enId: "Disqualifying the positive",
    description: {
      ru: "Будто хорошее не считается.",
      en: "As if the good does not count."
    },
    practice: {
      ru: "Отметь один тёплый штрих сегодняшнего дня.",
      en: "Note one warm stroke of today."
    }
  },
  {
    id: "Эмоциональное обоснование",
    enId: "Emotional reasoning",
    description: {
      ru: "Если чувствую — значит правда.",
      en: "If I feel it, it must be true."
    },
    practice: {
      ru: "Назови факт отдельно от чувства.",
      en: "Name a fact apart from the feeling."
    }
  },
  {
    id: "Персонализация",
    enId: "Personalization",
    description: {
      ru: "Считать себя причиной всего.",
      en: "Seeing yourself as the cause of everything."
    },
    practice: {
      ru: "Что было бы, если бы это зависело не только от тебя?",
      en: "What if this did not depend only on you?"
    }
  },
  {
    id: "Ярлыки",
    enId: "Labeling",
    description: {
      ru: "Сводить себя или другого к одному слову.",
      en: "Reducing yourself or another to a single word."
    },
    practice: {
      ru: "Добавь историю шире одного ярлыка.",
      en: "Add a story wider than a single label."
    }
  }
];

const careCards = [
  { id: "hi_temp_calm", match: e => (e.mood ?? e?.lite?.mood ?? 0) >= 70,
    ru: { title: "Сбросить градус", body: "🫁 Тело: выдох длиннее вдоха. 💭 Мысль: не всё требует ответа. 🌿 Поступок: дотронься до стены — пусть мир тебя держит." },
    en: { title: "Turn the heat down", body: "🫁 Body: longer exhale. 💭 Mind: not everything needs a reply. 🌿 Act: touch the wall — let the world hold you." } },
  { id: "catastrophizing_planb", match: e => e.c1 === "Катастрофизация" || e.c1 === "Catastrophizing",
    ru: { title: "План B", body: "🫁: 3 мягких вдоха. 💭: два реалистичных исхода. 🌿: один план B на сегодня." },
    en: { title: "Plan B", body: "🫁: three soft breaths. 💭: two plausible outcomes. 🌿: one plan B for today." } },
  { id: "mindreading_clarity", match: e => e.c1 === "Чтение мыслей" || e.c1 === "Mind reading",
    ru: { title: "Один вопрос", body: "🫁: выдох+пауза. 💭: какой факт мне известен? 🌿: задай 1 уточняющий вопрос." },
    en: { title: "One question", body: "🫁: exhale+pause. 💭: what fact do I know? 🌿: ask 1 clarifying question." } },
  { id: "low_temp_glow", match: e => (e.mood ?? e?.lite?.mood ?? 50) <= 35,
    ru: { title: "Поддержать тепло", body: "🫁 Тело: согрей ладони. 👁 Взгляд: отметь три мягких оттенка. 🌿 Поступок: сделай глоток тёплой воды." },
    en: { title: "Invite warmth", body: "🫁 Body: warm your palms. 👁 Gaze: notice three gentle shades. 🌿 Act: sip warm water." } },
  { id: "axis_body", match: e => e.axis === "body",
    ru: { title: "Через тело", body: "🫁: выдох на два счёта длиннее. 👁: смотри на горизонт. 🌿: встряхни кисти." },
    en: { title: "Through the body", body: "🫁: exhale two counts longer. 👁: find the horizon. 🌿: shake your hands softly." } },
  { id: "axis_gaze", match: e => e.axis === "gaze",
    ru: { title: "Фокус взгляда", body: "👁: отметь три цвета. 💭: назови, что ближе всего. 🌿: смени точку зрения на минуту." },
    en: { title: "Focus the gaze", body: "👁: notice three colors. 💭: name what is closest. 🌿: change your perspective for a minute." } },
  { id: "axis_touch", match: e => e.axis === "touch",
    ru: { title: "Тактильная опора", body: "🖐: найди текстуру, что радует. 💭: какое слово про эту опору? 🌿: положи ладонь на сердце." },
    en: { title: "Tactile anchor", body: "🖐: find a texture that soothes. 💭: which word fits this anchor? 🌿: rest a palm on your heart." } },
  { id: "axis_mind", match: e => e.axis === "mind",
    ru: { title: "Мягкая мысль", body: "💭: спроси себя, что важно на 1%. 👁: посмотри на линию света. 🌿: запиши одно предложение поддержки." },
    en: { title: "Gentle mind", body: "💭: ask what matters by 1%. 👁: look for a line of light. 🌿: write one sentence of support." } },
  { id: "dist_labeling", match: e => e.c1 === "Ярлыки" || e.c1 === "Labeling",
    ru: { title: "Шире одного слова", body: "💭: добавь два факта про себя. 🌿: поделись одной благодарностью с телом." },
    en: { title: "Wider than a word", body: "💭: add two facts about yourself. 🌿: thank your body once." } },
  { id: "dist_should", match: e => e.c1 === "Долженствование" || e.c1 === "Should statements",
    ru: { title: "Можно, если хочешь", body: "💭: замени «надо» на «можно». 🫁: расслабь челюсть. 🌿: выбери один мягкий шаг." },
    en: { title: "Could if you wish", body: "💭: swap ‘should’ for ‘could’. 🫁: soften the jaw. 🌿: choose one gentle step." } },
  { id: "dist_filtering", match: e => e.c1 === "Фильтрация" || e.c1 === "Filtering",
    ru: { title: "Переоткрыть фильтр", body: "👁: найди один неожиданный штрих. 💭: что он меняет? 🌿: отметь в записи." },
    en: { title: "Reopen the filter", body: "👁: find one unexpected detail. 💭: what does it shift? 🌿: note it down." } },
  { id: "dist_disqual", match: e => e.c1 === "Дисквалификация позитивного" || e.c1 === "Disqualifying the positive",
    ru: { title: "Заметить тёплое", body: "💭: назови три тихих удачи. 🖐: прижми ладонь к сердцу. 🌿: поблагодари себя письменно." },
    en: { title: "Notice the warm", body: "💭: name three quiet wins. 🖐: rest a palm on your heart. 🌿: thank yourself in writing." } },
  { id: "dist_emotional", match: e => e.c1 === "Эмоциональное обоснование" || e.c1 === "Emotional reasoning",
    ru: { title: "Чувство и факт", body: "💭: раздели ощущение и факт. 🫁: вдохни на четыре. 🌿: запиши оба рядом." },
    en: { title: "Feeling and fact", body: "💭: separate feeling and fact. 🫁: inhale for four. 🌿: write them side by side." } },
  { id: "dist_personal", match: e => e.c1 === "Персонализация" || e.c1 === "Personalization",
    ru: { title: "Совместная сцена", body: "👥: кто ещё участвует? 💭: что вне твоего контроля? 🌿: верни себе один процент заботы." },
    en: { title: "Shared stage", body: "👥: who else is involved? 💭: what is beyond you? 🌿: reclaim one percent of care." } },
  { id: "dist_overgen", match: e => e.c1 === "Переобобщение" || e.c1 === "Overgeneralizing",
    ru: { title: "Точка исключения", body: "💭: найди пример-исключение. 👁: посмотри на деталь. 🌿: оставь себе заметку." },
    en: { title: "Exception point", body: "💭: find an exception. 👁: look at a detail. 🌿: leave yourself a note." } },
  { id: "dist_bw", match: e => e.c1 === "Чёрно-белое мышление" || e.c1 === "Black-or-white thinking",
    ru: { title: "Добавить оттенок", body: "👁: выбери промежуточный цвет. 💭: какая мысль между полюсами? 🌿: запиши её." },
    en: { title: "Add a shade", body: "👁: choose a middle color. 💭: which thought sits between the poles? 🌿: write it down." } },
  { id: "tone_therapist", match: e => e.tone === "therapist",
    ru: { title: "Голос терапевта", body: "💭: спроси, где тело уже справилось. 🌿: дай себе разрешение на паузу." },
    en: { title: "Therapist voice", body: "💭: ask where your body already coped. 🌿: give yourself permission to pause." } },
  { id: "tone_friend", match: e => e.tone === "friend",
    ru: { title: "Голос друга", body: "💭: что бы ты сказал близкому? 🌿: напиши это себе." },
    en: { title: "Friend voice", body: "💭: what would you tell a friend? 🌿: write it to yourself." } },
  { id: "tone_mentor", match: e => e.tone === "mentor",
    ru: { title: "Голос наставника", body: "💭: обозначь ориентир на неделю. 🌿: сделай шаг на 2 минуты." },
    en: { title: "Mentor voice", body: "💭: name a compass for the week. 🌿: take a two-minute step." } },
  { id: "mid_temp_balance", match: e => {
      const mood = e.mood ?? e?.lite?.mood ?? 50;
      return mood > 35 && mood < 70;
    },
    ru: { title: "Держать баланс", body: "🫁: вдох четыре, выдох шесть. 👁: следи за линией горизонта. 🌿: растяни плечи." },
    en: { title: "Hold the balance", body: "🫁: inhale four, exhale six. 👁: follow the horizon. 🌿: stretch your shoulders." } },
  { id: "done_step", match: e => e.doneF,
    ru: { title: "Отметить шаг", body: "🌿: зафиксируй, что шаг уже сделан. 💭: как изменился тон мысли?" },
    en: { title: "Recognize the step", body: "🌿: acknowledge the step already made. 💭: how did the tone shift?" } },
  { id: "default_soft", match: () => true,
    ru: { title: "Мягкая поддержка", body: "🫁: расслабь плечи. 👁: найди мягкий свет. 🌿: спроси себя, что тебе нужно сейчас." },
    en: { title: "Soft support", body: "🫁: soften the shoulders. 👁: look for gentle light. 🌿: ask what you need right now." } }
];

const axisPresets = {
  body: [
    { ru: "Сделай выдох длиннее вдоха на 2 счёта", en: "Let the exhale be two counts longer than the inhale" },
    { ru: "Почувствуй стопы на поверхности", en: "Feel the soles resting on the surface" }
  ],
  gaze: [
    { ru: "Заметь три цвета вокруг", en: "Notice three colors around you" },
    { ru: "Проследи взглядом линию горизонта", en: "Trace the horizon with your gaze" }
  ],
  touch: [
    { ru: "Потрогай ближайшую поверхность и назови текстуру", en: "Touch the nearest surface and name its texture" },
    { ru: "Сожми ладони и отпусти три раза", en: "Gently squeeze your palms and release three times" }
  ],
  mind: [
    { ru: "Назови одно по-настоящему важное сейчас", en: "Name one thing that truly matters now" },
    { ru: "Спроси себя, какой шаг будет самым тёплым", en: "Ask which step would feel warmest" }
  ]
};

let appState = loadState();
const i18nElements = document.querySelectorAll("[data-i18n]");
const i18nPlaceholders = document.querySelectorAll("[data-i18n-ph]");
const navLinks = document.querySelectorAll(".site-nav a");
const languageButtons = document.querySelectorAll(".language-switch button");
const themeButtons = document.querySelectorAll(".theme-switch button");
const sceneButtons = document.querySelectorAll(".scene-buttons button");
const toneChips = document.querySelectorAll(".tone-chips .chip");
const distortionSelect = document.getElementById("distortion-select");
const journeyList = document.getElementById("journey-list");
const journeyFilterButtons = document.querySelectorAll(".journey-controls button");
const toast = document.querySelector(".toast");
const careModal = document.getElementById("care-modal");
const entryModal = document.getElementById("entry-modal");
const importModal = document.getElementById("import-modal");
const careCardsContainer = document.getElementById("care-cards");
const entryContent = document.getElementById("entry-content");
const duplicateEntryBtn = document.getElementById("duplicate-entry");
const tonePlayer = document.getElementById("tone-player");
const quickEntryForm = document.getElementById("quick-entry");
const moodSlider = document.getElementById("mood-slider");
const temperatureLabel = document.querySelector(".temperature-label");
const factLine = document.getElementById("fact-line");
const completeBtn = document.getElementById("complete-acef");
const fieldA = document.getElementById("field-a");
const fieldC = document.getElementById("field-c");
const fieldE = document.getElementById("field-e");
const fieldF = document.getElementById("field-f");
const axisPresetsContainer = document.querySelector(".axis-presets");
const reframeContainer = document.querySelector(".reframe-suggestions");
const navToggle = document.querySelector(".nav-toggle");
const navList = document.getElementById("nav-list");
const wavesChart = document.getElementById("waves-chart");
const symmetryChart = document.getElementById("symmetry-chart");
const auraChart = document.getElementById("aura-chart");
const yearGrid = document.getElementById("year-grid");

applyState();
setupEventListeners();
renderDistortions();
renderJourney();
renderAnalytics();
updateAxisPresets();

function loadState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return deepClone(defaultState);
    const parsed = JSON.parse(stored);
    return { ...deepClone(defaultState), ...parsed, entries: parsed.entries ?? [] };
  } catch (e) {
    console.warn("Failed to load state", e);
    return deepClone(defaultState);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {
    console.warn("Failed to save state", e);
  }
}

function applyState() {
  document.documentElement.classList.toggle("light", appState.theme === "light");
  document.body.classList.toggle("theme-light", appState.theme === "light");
  document.body.classList.toggle("theme-dark", appState.theme === "dark");
  languageButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.lang === appState.lang));
  themeButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.theme === appState.theme));
  toneChips.forEach(chip => chip.classList.toggle("active", chip.dataset.tone === appState.tone));
  applyI18n();
  updateTemperatureLabel(moodSlider.valueAsNumber || 50);
  updatePracticeHighlight();
}

function applyI18n() {
  const dict = I18N[appState.lang];
  i18nElements.forEach(node => {
    const key = node.dataset.i18n;
    if (key && dict[key]) {
      node.textContent = dict[key];
    }
  });
  i18nPlaceholders.forEach(node => {
    const key = node.dataset.i18nPh;
    if (key && dict[key]) {
      node.setAttribute("placeholder", dict[key]);
    }
  });
  document.documentElement.lang = appState.lang;
}

function setupEventListeners() {
  languageButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      appState.lang = btn.dataset.lang;
      applyState();
      saveState();
      renderDistortions();
      renderJourney();
      renderAnalytics();
      updateAxisPresets();
    });
  });

  themeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      appState.theme = btn.dataset.theme;
      applyState();
      saveState();
    });
  });

  sceneButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      sceneButtons.forEach(b => b.classList.toggle("active", b === btn));
      document.body.dataset.scene = btn.dataset.scene;
    });
  });

  toneChips.forEach(chip => {
    chip.addEventListener("click", () => {
      appState.tone = chip.dataset.tone;
      toneChips.forEach(c => c.classList.toggle("active", c === chip));
      saveState();
      generateReframes();
    });
  });

  quickEntryForm.addEventListener("submit", event => {
    event.preventDefault();
    const mood = moodSlider.valueAsNumber;
    const aLine = factLine.value.trim();
    saveLiteEntry({ mood, aLine });
    showToast(I18N[appState.lang]["toast.saved"]);
    quickEntryForm.reset();
    moodSlider.value = mood;
    updateTemperatureLabel(mood);
    renderJourney();
    renderAnalytics();
    updateAxisPresets();
  });

  document.getElementById("open-care").addEventListener("click", () => {
    const today = getTodayEntry();
    openCareModal(today ?? {});
  });

  moodSlider.addEventListener("input", () => {
    const value = moodSlider.valueAsNumber;
    updateTemperatureLabel(value);
    moodSlider.style.background = `linear-gradient(90deg, var(--temp-cool) 0%, var(--temp-warm) ${value}%)`;
    if (appState.sound) {
      playTone(value);
    }
  });

  completeBtn.addEventListener("click", () => {
    const data = {
      a: fieldA.value.trim() || undefined,
      c: fieldC.value.trim() || undefined,
      c1: distortionSelect.value || undefined,
      e: fieldE.value.trim() || undefined,
      f: fieldF.value.trim() || undefined,
      tone: appState.tone,
      mood: moodSlider.valueAsNumber
    };
    completeACEF(data);
    showToast(I18N[appState.lang]["toast.saved"]);
    openCareModal(getTodayEntry());
    renderJourney();
    renderAnalytics();
    updateAxisPresets();
  });

  journeyFilterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      journeyFilterButtons.forEach(b => b.classList.toggle("active", b === btn));
      journeyList.dataset.filter = btn.dataset.filter;
      renderJourney();
    });
  });

  document.getElementById("export-data").addEventListener("click", exportData);
  document.getElementById("import-file").addEventListener("change", prepareImport);
  document.getElementById("confirm-import").addEventListener("click", confirmImport);

  duplicateEntryBtn.addEventListener("click", () => {
    const entry = duplicateEntryBtn.dataset.entry ? JSON.parse(duplicateEntryBtn.dataset.entry) : null;
    if (entry) {
      const todayDate = today();
      const todayEntry = getEntryByDate(todayDate) ?? { date: todayDate };
      const merged = { ...todayEntry, ...entry, date: todayDate };
      upsertEntry(merged);
      saveState();
      renderJourney();
      renderAnalytics();
      updateAxisPresets();
      entryModal.close();
    }
  });

  navToggle?.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navList.style.display = expanded ? "none" : "flex";
  });

  document.addEventListener("click", event => {
    if (!navList.contains(event.target) && event.target !== navToggle && window.innerWidth < 720) {
      navList.style.display = "none";
      navToggle?.setAttribute("aria-expanded", "false");
    }
  });

  setupSmoothScroll();
  setupIntersectionObserver();
  populateDistortionSelect();
  generateReframes();
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function getEntryByDate(date) {
  return appState.entries.find(entry => entry.date === date);
}

function upsertEntry(entry) {
  const index = appState.entries.findIndex(e => e.date === entry.date);
  if (index >= 0) {
    appState.entries[index] = { ...appState.entries[index], ...entry };
  } else {
    appState.entries.push(entry);
  }
  appState.entries.sort((a, b) => (a.date < b.date ? 1 : -1));
  saveState();
}

function saveLiteEntry({ mood, aLine }) {
  const date = today();
  const existing = getEntryByDate(date) ?? { date };
  existing.lite = { ...(existing.lite ?? {}), mood, aLine };
  existing.mood = existing.mood ?? mood;
  if (!existing.axis) {
    existing.axis = selectAxisForToday();
  }
  upsertEntry(existing);
}

function completeACEF(data) {
  const date = today();
  const existing = getEntryByDate(date) ?? { date };
  const merged = {
    ...existing,
    ...data,
    lite: existing.lite ?? { mood: data.mood, aLine: existing.lite?.aLine },
    doneF: Boolean(existing.doneF || data.f),
    axis: existing.axis ?? selectAxisForToday()
  };
  upsertEntry(merged);
}

function getTodayEntry() {
  return getEntryByDate(today());
}

function updateTemperatureLabel(value) {
  const dict = I18N[appState.lang];
  const descriptor = value < 35 ? dict["temperature.cool"] : value < 60 ? dict["temperature.neutral"] : value < 80 ? dict["temperature.warm"] : dict["temperature.hot"];
  temperatureLabel.textContent = `${value} · ${descriptor}`;
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  toast.classList.add("visible");
  setTimeout(() => {
    toast.hidden = true;
    toast.classList.remove("visible");
  }, 2200);
}

function selectAxisForToday() {
  const recent = [...appState.entries]
    .slice(0, 5)
    .map(entry => entry.mood ?? entry.lite?.mood)
    .filter(mood => typeof mood === "number");
  const reference = recent.length ? recent[0] : moodSlider?.valueAsNumber ?? 50;
  if (reference >= 70) return "body";
  if (reference >= 55) return "touch";
  if (reference >= 40) return "gaze";
  return "mind";
}

function selectCareCards(entry = {}) {
  const pool = careCards.filter(card => {
    try {
      return card.match(entry);
    } catch {
      return false;
    }
  });
  const unique = [];
  pool.forEach(card => {
    if (!unique.includes(card)) unique.push(card);
  });
  if (unique.length < 2) {
    const fallback = careCards.filter(card => card.id === "default_soft");
    fallback.forEach(card => unique.push(card));
  }
  return unique.slice(0, 3);
}

function openCareModal(entry = {}) {
  const cards = selectCareCards(entry);
  careCardsContainer.innerHTML = "";
  cards.forEach(card => {
    const langContent = card[appState.lang];
    const div = document.createElement("div");
    div.className = "modal-card";
    const axisLabel = entry.axis ? I18N[appState.lang][`journey.axis.${entry.axis}`] : "";
    div.innerHTML = `<h3>${langContent.title}</h3><p>${langContent.body}</p>${axisLabel ? `<p class="note">${axisLabel}</p>` : ""}`;
    careCardsContainer.appendChild(div);
  });
  if (typeof careModal.showModal === "function" && !careModal.open) {
    careModal.showModal();
  }
}

function renderJourney() {
  journeyList.innerHTML = "";
  const filter = journeyList.dataset.filter || "all";
  const entries = [...appState.entries];
  if (!entries.length) {
    const empty = document.createElement("p");
    empty.textContent = I18N[appState.lang]["journey.empty"];
    journeyList.appendChild(empty);
    return;
  }
  entries
    .filter(entry => {
      if (filter === "full") {
        return Boolean(entry.a && entry.c && entry.e && entry.f);
      }
      if (filter === "lite") {
        return !entry.a && !entry.c && !entry.e && !entry.f && Boolean(entry.lite);
      }
      return true;
    })
    .forEach(entry => {
      const card = document.createElement("article");
      card.className = "journey-card";
      const mood = entry.mood ?? entry.lite?.mood ?? "—";
      const axisLabel = entry.axis ? I18N[appState.lang][`journey.axis.${entry.axis}`] : "";
      const distortionLabel = entry.c1 ? entry.c1 : "";
      const quote = entry.e || entry.a || entry.lite?.aLine || "";
      card.innerHTML = `
        <header>
          <div>
            <strong>${formatDate(entry.date)}</strong>
            ${axisLabel ? `<div class="note">${axisLabel}</div>` : ""}
          </div>
          <div class="temperature-chip">${mood}</div>
        </header>
        ${distortionLabel ? `<div class="tag">${distortionLabel}</div>` : ""}
        <p>${quote || ""}</p>
        <div class="card-actions">
          ${entry.doneF ? `<span class="tag">${I18N[appState.lang]["journey.done"]}</span>` : ""}
          <button type="button" class="btn ghost">${I18N[appState.lang]["journey.view"]}</button>
        </div>
      `;
      const button = card.querySelector("button");
      button.dataset.entry = JSON.stringify(entry);
      button.addEventListener("click", () => openEntryModal(entry));
      journeyList.appendChild(card);
    });
}

function openEntryModal(entry) {
  entryContent.innerHTML = "";
  const list = document.createElement("dl");
  const add = (label, value) => {
    if (!value) return;
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = value;
    list.appendChild(dt);
    list.appendChild(dd);
  };
  const dict = I18N[appState.lang];
  add(dict["practice.fact"], entry.lite?.aLine || "");
  add("A", entry.a);
  add("C", entry.c);
  add(dict["practice.distortion_label"], entry.c1);
  add("E", entry.e);
  add("F", entry.f);
  entryContent.appendChild(list);
  duplicateEntryBtn.dataset.entry = JSON.stringify(entry);
  if (typeof entryModal.showModal === "function") {
    entryModal.showModal();
  }
}

function renderAnalytics() {
  renderWaves();
  renderSymmetry();
  renderAura();
  renderYearGrid();
}

function renderWaves() {
  if (!wavesChart) return;
  const ctx = wavesChart.getContext("2d");
  ctx.clearRect(0, 0, wavesChart.width, wavesChart.height);
  const entries = [...appState.entries].slice(0, 14).reverse();
  if (!entries.length) {
    ctx.fillStyle = getComputedStyle(document.body).getPropertyValue("--muted");
    ctx.font = "16px var(--font-stack)";
    ctx.fillText(I18N[appState.lang]["analytics.empty"], 16, wavesChart.height / 2);
    document.getElementById("waves-insight").textContent = "";
    return;
  }
  const points = entries.map((entry, idx) => {
    const mood = entry.mood ?? entry.lite?.mood ?? 0;
    return { x: (idx / (entries.length - 1 || 1)) * (wavesChart.width - 40) + 20, y: wavesChart.height - (mood / 100) * (wavesChart.height - 40) - 20, mood };
  });
  ctx.lineWidth = 3;
  const gradient = ctx.createLinearGradient(0, 0, wavesChart.width, 0);
  const styles = getComputedStyle(document.body);
  gradient.addColorStop(0, styles.getPropertyValue("--temp-cool"));
  gradient.addColorStop(1, styles.getPropertyValue("--temp-warm"));
  ctx.strokeStyle = gradient;
  ctx.beginPath();
  points.forEach((point, i) => {
    if (i === 0) {
      ctx.moveTo(point.x, point.y);
    } else {
      ctx.lineTo(point.x, point.y);
    }
  });
  ctx.stroke();
  ctx.fillStyle = styles.getPropertyValue("--text");
  points.forEach(point => {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);
    ctx.fill();
  });
  document.getElementById("waves-insight").textContent = I18N[appState.lang]["analytics.waves_insight"];
}

function renderSymmetry() {
  if (!symmetryChart) return;
  const svgNS = "http://www.w3.org/2000/svg";
  symmetryChart.innerHTML = "";
  const entries = [...appState.entries].slice(0, 7);
  if (!entries.length) {
    const text = document.createElementNS(svgNS, "text");
    text.setAttribute("x", "20");
    text.setAttribute("y", "110");
    text.setAttribute("fill", "currentColor");
    text.textContent = I18N[appState.lang]["analytics.empty"];
    symmetryChart.appendChild(text);
    document.getElementById("symmetry-insight").textContent = "";
    return;
  }
  const cScore = entries.reduce((acc, entry) => acc + (entry.c ? entry.c.length : 0), 0);
  const efScore = entries.reduce((acc, entry) => acc + ((entry.e ? entry.e.length : 0) + (entry.f ? entry.f.length : 0)), 0);
  const total = cScore + efScore || 1;
  const ratio = efScore / total;
  const radius = 90;
  const center = 110;
  for (let i = 0; i < 360; i += 5) {
    const angle = (i * Math.PI) / 180;
    const magnitude = ratio * radius;
    const x = center + Math.cos(angle) * magnitude;
    const y = center + Math.sin(angle) * magnitude;
    const line = document.createElementNS(svgNS, "line");
    line.setAttribute("x1", center);
    line.setAttribute("y1", center);
    line.setAttribute("x2", x);
    line.setAttribute("y2", y);
    line.setAttribute("stroke", getComputedStyle(document.body).getPropertyValue("--accent"));
    line.setAttribute("stroke-width", 2);
    symmetryChart.appendChild(line);
  }
  const circle = document.createElementNS(svgNS, "circle");
  circle.setAttribute("cx", center);
  circle.setAttribute("cy", center);
  circle.setAttribute("r", radius);
  circle.setAttribute("fill", "none");
  circle.setAttribute("stroke", "rgba(124, 240, 189, 0.2)");
  symmetryChart.appendChild(circle);
  document.getElementById("symmetry-insight").textContent = I18N[appState.lang]["analytics.symmetry_insight"];
}

function renderAura() {
  auraChart.innerHTML = "";
  const counts = {};
  appState.entries.forEach(entry => {
    const key = entry.c1;
    if (!key) return;
    counts[key] = (counts[key] || 0) + 1;
  });
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 3);
  if (!sorted.length) {
    const p = document.createElement("p");
    p.textContent = I18N[appState.lang]["analytics.empty"];
    auraChart.appendChild(p);
    document.getElementById("aura-insight").textContent = "";
    return;
  }
  sorted.forEach(([name, value]) => {
    const petal = document.createElement("div");
    petal.className = "aura-petal";
    petal.style.setProperty("--value", value);
    petal.innerHTML = `<strong>${name}</strong><p>${value}</p>`;
    auraChart.appendChild(petal);
  });
  document.getElementById("aura-insight").textContent = I18N[appState.lang]["analytics.aura_insight"];
}

function renderYearGrid() {
  yearGrid.innerHTML = "";
  if (!appState.entries.length) {
    const p = document.createElement("p");
    p.textContent = I18N[appState.lang]["analytics.empty"];
    yearGrid.appendChild(p);
    document.getElementById("year-insight").textContent = "";
    return;
  }
  const map = new Map();
  appState.entries.forEach(entry => {
    const mood = entry.mood ?? entry.lite?.mood;
    if (typeof mood === "number") {
      map.set(entry.date, mood);
    }
  });
  for (let month = 0; month < 12; month++) {
    for (let day = 1; day <= 31; day++) {
      const date = new Date(new Date().getFullYear(), month, day);
      if (date.getMonth() !== month) continue;
      const cell = document.createElement("div");
      cell.className = "year-cell";
      const iso = date.toISOString().slice(0, 10);
      if (map.has(iso)) {
        const value = map.get(iso);
        cell.dataset.value = value;
        cell.style.setProperty("--value", value);
        cell.title = `${iso}: ${value}`;
      }
      yearGrid.appendChild(cell);
    }
  }
  document.getElementById("year-insight").textContent = I18N[appState.lang]["analytics.year_insight"];
}

function renderDistortions() {
  const container = document.getElementById("distortion-list");
  container.innerHTML = "";
  distortions.forEach(item => {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const label = appState.lang === "ru" ? item.id : item.enId;
    summary.textContent = label;
    const body = document.createElement("p");
    body.textContent = item.description[appState.lang];
    const practice = document.createElement("p");
    practice.textContent = item.practice[appState.lang];
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = appState.lang === "ru" ? "Применить к текущей записи" : "Apply to current entry";
    button.addEventListener("click", () => {
      fieldE.value = `${fieldE.value ? fieldE.value + "\n" : ""}${practice.textContent}`;
      generateReframes();
    });
    details.appendChild(summary);
    details.appendChild(body);
    details.appendChild(practice);
    details.appendChild(button);
    container.appendChild(details);
  });
  populateDistortionSelect();
}

function populateDistortionSelect() {
  distortionSelect.innerHTML = "";
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "—";
  distortionSelect.appendChild(placeholder);
  distortions.forEach(item => {
    const option = document.createElement("option");
    option.value = appState.lang === "ru" ? item.id : item.enId;
    option.textContent = appState.lang === "ru" ? item.id : item.enId;
    distortionSelect.appendChild(option);
  });
}

function setupSmoothScroll() {
  navLinks.forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

function setupIntersectionObserver() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const id = entry.target.id;
      const link = document.querySelector(`.site-nav a[data-section="${id}"]`);
      if (link) {
        if (entry.isIntersecting) {
          navLinks.forEach(l => l.classList.remove("active"));
          link.classList.add("active");
        }
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll("main > section").forEach(section => observer.observe(section));
}

function updatePracticeHighlight() {
  const practiceLink = document.querySelector('.site-nav a[data-section="practice"]');
  const todayEntry = getTodayEntry();
  if (!practiceLink) return;
  const hasEntry = Boolean(todayEntry && (todayEntry.lite || todayEntry.a || todayEntry.c || todayEntry.e || todayEntry.f));
  practiceLink.classList.toggle("primary", hasEntry);
}

function updateAxisPresets() {
  axisPresetsContainer.innerHTML = "";
  const entry = getTodayEntry();
  const axis = entry?.axis ?? selectAxisForToday();
  const items = axisPresets[axis] ?? [];
  items.forEach(item => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = item[appState.lang];
    btn.addEventListener("click", () => {
      fieldF.value = item[appState.lang];
    });
    axisPresetsContainer.appendChild(btn);
  });
}

function generateReframes() {
  reframeContainer.innerHTML = "";
  const entry = getTodayEntry() ?? {};
  const tone = appState.tone;
  const base = fieldC.value.trim() || entry.c || entry.lite?.aLine || "";
  if (!base) return;
  const suggestions = {
    therapist: appState.lang === "ru"
      ? ["Что бы сказал тебе человек, который видит ресурс?", "Какой факт поддерживает твою устойчивость сейчас?"]
      : ["What would someone who sees your resource say?", "Which fact supports your steadiness now?"],
    friend: appState.lang === "ru"
      ? ["Если бы это писал друг, что бы он отметил тёплого?", "Где ты уже сделал шаг?"]
      : ["If a friend wrote this, what warmth would they notice?", "Where have you already taken a step?"],
    mentor: appState.lang === "ru"
      ? ["Какой курс держит твою неделю?", "Какой маленький шаг поможет подступиться к важному?"]
      : ["What course holds your week?", "Which small step brings you nearer to what matters?"]
  };
  suggestions[tone].forEach(text => {
    const div = document.createElement("div");
    div.className = "suggestion";
    div.textContent = text;
    div.addEventListener("click", () => {
      fieldE.value = text;
    });
    reframeContainer.appendChild(div);
  });
}

function prepareImport(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    importModal.dataset.payload = reader.result;
    if (typeof importModal.showModal === "function") {
      importModal.showModal();
    }
  };
  reader.readAsText(file);
}

function confirmImport(event) {
  if (importModal.dataset.payload) {
    try {
      const payload = JSON.parse(importModal.dataset.payload);
      if (payload.entries) {
        payload.entries.forEach(entry => {
          const existing = getEntryByDate(entry.date);
          if (!existing || new Date(entry.updatedAt || entry.date) > new Date(existing.updatedAt || existing.date)) {
            upsertEntry(entry);
          }
        });
        renderJourney();
        renderAnalytics();
        showToast(I18N[appState.lang]["toast.imported"]);
      }
    } catch (error) {
      console.error("Import failed", error);
    }
  }
  importModal.close();
  document.getElementById("import-file").value = "";
}

function exportData() {
  const blob = new Blob([JSON.stringify(appState, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "no_stresss_data.json";
  link.click();
  URL.revokeObjectURL(url);
  showToast(I18N[appState.lang]["toast.exported"]);
}

function formatDate(iso) {
  const date = new Date(iso);
  return date.toLocaleDateString(appState.lang === "ru" ? "ru-RU" : "en-US", { day: "numeric", month: "short", year: "numeric" });
}

function playTone(value) {
  try {
    const ctx = new AudioContext();
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 220 + value * 3;
    gain.gain.value = 0.02;
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start();
    oscillator.stop(ctx.currentTime + 0.2);
  } catch (error) {
    console.warn("Tone playback failed", error);
  }
}
