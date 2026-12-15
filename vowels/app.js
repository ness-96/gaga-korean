(function () {
  "use strict";

  const STORAGE_KEY = "korean_textbook_vocab_v1";
  const FORMANT_API_URL = new URLSearchParams(location.search).get("analysisApi") || "https://korean-vowel-formant-api.onrender.com";

  const FLAGS = {
    ru: `<svg class="flag-svg" viewBox="0 0 3 2"><rect width="3" height="2" fill="#fff"/><rect y="0.667" width="3" height="0.667" fill="#0039A6"/><rect y="1.333" width="3" height="0.667" fill="#D52B1E"/></svg>`,
    uk: `<svg class="flag-svg" viewBox="0 0 3 2"><rect width="3" height="1" fill="#0057B7"/><rect y="1" width="3" height="1" fill="#FFD700"/></svg>`,
    en: `<svg class="flag-svg" viewBox="0 0 3 2"><rect width="3" height="2" fill="#B22234"/><rect y="0.3" width="3" height="0.16" fill="#fff"/><rect y="0.62" width="3" height="0.16" fill="#fff"/><rect y="0.94" width="3" height="0.16" fill="#fff"/><rect y="1.26" width="3" height="0.16" fill="#fff"/><rect y="1.58" width="3" height="0.16" fill="#fff"/><rect width="1.25" height="1.08" fill="#3C3B6E"/></svg>`,
    ko: `<svg class="flag-svg" viewBox="0 0 3 2"><rect width="3" height="2" fill="#fff"/><circle cx="1.5" cy="1" r="0.48" fill="#CD2E3A"/><path d="M1.5 1a0.48 0.48 0 0 0 0.48 0 0.48 0.48 0 0 1-0.96 0z" fill="#0047A0"/></svg>`
  };

  const LANG_META = [
    { code: "ru", label: "Русский" },
    { code: "uk", label: "Українська" },
    { code: "en", label: "English" },
    { code: "ko", label: "한국어" }
  ];

  // Native Korean reference formant averages (Yang 1992 + Yoon & Kang 2014)
  const REF_SERIES = [
    { gender: "male", values: { "ㅣ": [341, 2219], "ㅔ": [490, 1968], "ㅐ": [591, 1849], "ㅏ": [738, 1372], "ㅓ": [608, 1121], "ㅡ": [405, 1488], "ㅗ": [453, 945], "ㅜ": [369, 981] } },
    { gender: "male", values: { "ㅣ": [325, 1960], "ㅔ": [448, 1739], "ㅐ": [444, 1717], "ㅏ": [638, 1333], "ㅓ": [486, 1100], "ㅡ": [374, 1381], "ㅗ": [412, 984], "ㅜ": [333, 1066] } },
    { gender: "female", values: { "ㅣ": [344, 2814], "ㅔ": [650, 2377], "ㅐ": [677, 2285], "ㅏ": [986, 1794], "ㅓ": [765, 1371], "ㅡ": [447, 1703], "ㅗ": [499, 1029], "ㅜ": [422, 1021] } },
    { gender: "female", values: { "ㅣ": [360, 2442], "ㅔ": [500, 2168], "ㅐ": [480, 2173], "ㅏ": [825, 1688], "ㅓ": [595, 1286], "ㅡ": [410, 1706], "ㅗ": [450, 1103], "ㅜ": [357, 1203] } }
  ];

  function getTargetRef(vowel, gender) {
    const list = REF_SERIES.filter(s => s.gender === gender).map(s => s.values[vowel]);
    const f1 = Math.round(list.reduce((a, b) => a + b[0], 0) / list.length);
    const f2 = Math.round(list.reduce((a, b) => a + b[1], 0) / list.length);
    return { f1, f2 };
  }

  const VOWEL_LIST = [
    {
      v: "ㅏ", syl: "아", audio: "v_a", rom: "a", cyr: "а",
      mouth: { ru: "Рот широко открыт", uk: "Рот широко відкритий", en: "Wide open mouth", ko: "입 크게 벌림" },
      lips: { ru: "Губы расслаблены", uk: "Губи розслаблені", en: "Unrounded lips", ko: "입술 평순" },
      tongue: { ru: "Язык внизу", uk: "Язик унизу", en: "Low central tongue", ko: "혀 낮게" },
      tip: {
        ru: "Откройте рот широко вниз и произнесите чистый звук «а», как в слове «мама».",
        uk: "Широко відкрийте рот униз і вимовте чистий звук «а», як у слові «мама».",
        en: "Open your mouth wide vertically and say a clear 'ah' as in 'father'.",
        ko: "턱을 아래로 충분히 내리고 입을 크게 벌려 맑게 '아' 하고 발음하세요."
      },
      trap: {
        ru: "Не путайте с ㅓ: для ㅏ рот открыт шире и звук ярче.",
        uk: "Не плутайте з ㅓ: для ㅏ рот відкритий ширше, звук яскравіший.",
        en: "Unlike ㅓ, keep your jaw dropped lower for a brighter 'a'.",
        ko: "ㅓ보다 턱을 더 내리고 소리를 밝게 내세요."
      },
      examples: [
        { ko: "아이", audio: "w_ai", ru: "ребёнок", uk: "дитина", en: "child" },
        { ko: "바다", audio: "w_bada", ru: "море", uk: "море", en: "sea" },
        { ko: "사랑", audio: "w_sarang", ru: "любовь", uk: "кохання", en: "love" }
      ]
    },
    {
      v: "ㅓ", syl: "어", audio: "v_eo", rom: "eo", cyr: "о (открытый)",
      mouth: { ru: "Рот полуоткрыт", uk: "Рот напіввідкритий", en: "Half-open mouth", ko: "입 중간 열림" },
      lips: { ru: "Губы НЕ округлены!", uk: "Губи НЕ округлені!", en: "Unrounded lips!", ko: "입술 둥글지 않게!" },
      tongue: { ru: "Язык сзади", uk: "Язик позаду", en: "Back tongue", ko: "혀 뒤쪽" },
      tip: {
        ru: "Приоткройте рот как для «а», но не округляйте губы и произнесите глубокое «о» из горла.",
        uk: "Привідкрийте рот як для «а», але НЕ округлюйте губи, і вимовте глибоке «о».",
        en: "Relax your lips completely (do NOT round them) and say 'uh/aw' from the back of the mouth.",
        ko: "입술을 둥글게 말지 말고 편하게 편 상태에서 목 안쪽으로 '어' 하고 소리 내세요."
      },
      trap: {
        ru: "Главная ошибка: округлять губы! Если губы трубочкой — получится ㅗ (오), а не ㅓ (어).",
        uk: "Головна помилка: округлювати губи! Якщо губи трубочкою — вийде ㅗ (오), а не ㅓ (어).",
        en: "Key trap: rounding your lips turns ㅓ into ㅗ! Keep lips flat and relaxed.",
        ko: "입술을 둥글게 모으면 '오(ㅗ)'가 됩니다. 입술에 힘을 빼세요!"
      },
      examples: [
        { ko: "어머니", audio: "w_eomeoni", ru: "мама", uk: "мама", en: "mother" },
        { ko: "커피", audio: "w_keopi", ru: "кофе", uk: "кава", en: "coffee" },
        { ko: "벌", audio: "w_beol", ru: "пчела", uk: "бджола", en: "bee" }
      ]
    },
    {
      v: "ㅗ", syl: "오", audio: "v_o", rom: "o", cyr: "о (круглый)",
      mouth: { ru: "Рот узкий", uk: "Рот вузький", en: "Small opening", ko: "입 작게" },
      lips: { ru: "Губы трубочкой (O)", uk: "Губи трубочкою (O)", en: "Tightly rounded lips", ko: "입술 동그랗게" },
      tongue: { ru: "Язык сзади", uk: "Язик позаду", en: "Back tongue", ko: "혀 뒤쪽" },
      tip: {
        ru: "Вытяните губы в чёткий маленький кружок (как для поцелуя) и произнесите чистое «о».",
        uk: "Витягніть губи в чітке маленьке коло і вимовте чисте «о».",
        en: "Round your lips tightly forward into a small circle and say a clean 'oh'.",
        ko: "입술을 앞으로 내밀어 작고 동그랗게 모으고 '오' 하고 발음하세요."
      },
      trap: {
        ru: "Сравните: 커피 (кофе, ㅓ) vs 코피 (кровь из носа, ㅗ)! Губы решают всё.",
        uk: "Порівняйте: 커피 (кава, ㅓ) vs 코피 (кров із носа, ㅗ)! Губи вирішують усе.",
        en: "Compare: 커피 (coffee, ㅓ) vs 코피 (nosebleed, ㅗ)! Lip rounding makes the difference.",
        ko: "커피(ㅓ)와 코피(ㅗ)의 차이는 입술을 동그랗게 모으느냐에 달려 있어요."
      },
      examples: [
        { ko: "오이", audio: "w_oi", ru: "огурец", uk: "огірок", en: "cucumber" },
        { ko: "코피", audio: "w_kopi", ru: "кровь из носа", uk: "кров із носа", en: "nosebleed" },
        { ko: "볼", audio: "w_bol", ru: "щека", uk: "щока", en: "cheek" }
      ]
    },
    {
      v: "ㅜ", syl: "우", audio: "v_u", rom: "u", cyr: "у",
      mouth: { ru: "Рот очень узкий", uk: "Рот дуже вузький", en: "Very small opening", ko: "입 아주 작게" },
      lips: { ru: "Губы сильно вперёд", uk: "Губи сильно вперед", en: "Protruded rounded lips", ko: "입술 쭉 내밈" },
      tongue: { ru: "Язык высоко сзади", uk: "Язик високо позаду", en: "High back tongue", ko: "혀 높고 뒤쪽" },
      tip: {
        ru: "Вытяните губы вперёд сильнее, чем для ㅗ, и произнесите глубокое «у».",
        uk: "Витягніть губи вперед сильніше, ніж для ㅗ, і вимовте глибоке «у».",
        en: "Push your lips forward into a tight small circle and say 'oo' as in 'moon'.",
        ko: "입술을 오(ㅗ)보다 더 작고 둥글게 앞으로 내밀어 '우' 하고 발음하세요."
      },
      trap: {
        ru: "Сравните: 굴 (устрица, ㅜ) vs 글 (текст, ㅡ). Для ㅜ губы круглые, для ㅡ — растянуты в улыбку.",
        uk: "Порівняйте: 굴 (устриця, ㅜ) vs 글 (текст, ㅡ). Для ㅜ губи круглі, для ㅡ — розтягнуті.",
        en: "Compare: 굴 (oyster, ㅜ) vs 글 (text, ㅡ). Round lips for ㅜ, flat smile for ㅡ.",
        ko: "굴(ㅜ)과 글(ㅡ)을 비교해 보세요. ㅜ는 둥글게, ㅡ는 옆으로 펴요."
      },
      examples: [
        { ko: "우유", audio: "w_uyu", ru: "молоко", uk: "молоко", en: "milk" },
        { ko: "구름", audio: "w_gureum", ru: "облако", uk: "хмара", en: "cloud" },
        { ko: "굴", audio: "w_gul", ru: "устрица", uk: "устриця", en: "oyster" }
      ]
    },
    {
      v: "ㅡ", syl: "으", audio: "v_eu", rom: "eu", cyr: "ы (мягче)",
      mouth: { ru: "Рот узкий", uk: "Рот вузький", en: "Narrow opening", ko: "입 좁게" },
      lips: { ru: "Губы в плоскую улыбку", uk: "Губи в пласку усмішку", en: "Flat spread lips", ko: "입술 옆으로 평평하게" },
      tongue: { ru: "Язык высоко", uk: "Язик високо", en: "High central-back", ko: "혀 높게" },
      tip: {
        ru: "Растяните уголки губ в лёгкую улыбку (зубы почти сомкнуты) и произнесите мягкое «ы».",
        uk: "Розтягніть куточки губ у легку усмішку (зуби майже зімкнуті) і вимовте м'яке «и»/«ы».",
        en: "Pull your lips wide into a flat smile with teeth nearly closed and say 'eu' without rounding.",
        ko: "입꼬리를 양옆으로 당겨 평평하게 만든 뒤 '으' 하고 발음하세요."
      },
      trap: {
        ru: "Не выпячивайте губы (иначе выйдет ㅜ), и не делайте звук слишком твёрдым, как русское «ы».",
        uk: "Не витягуйте губи вперед (інакше вийде ㅜ) — тримайте їх пласкими.",
        en: "Keep your lips completely flat—any rounding turns ㅡ into ㅜ.",
        ko: "입술이 조금이라도 앞으로 나오면 우(ㅜ)처럼 들립니다."
      },
      examples: [
        { ko: "음식", audio: "w_eumsik", ru: "еда", uk: "їжа", en: "food" },
        { ko: "글", audio: "w_geul", ru: "текст, пост", uk: "текст, пост", en: "text, writing" },
        { ko: "크다", audio: "w_keuda", ru: "большой", uk: "великий", en: "big" }
      ]
    },
    {
      v: "ㅣ", syl: "이", audio: "v_i", rom: "i", cyr: "и",
      mouth: { ru: "Рот узкий", uk: "Рот вузький", en: "Narrow opening", ko: "입 좁게" },
      lips: { ru: "Улыбка в стороны", uk: "Усмішка в сторони", en: "Wide smile", ko: "입꼬리 옆으로" },
      tongue: { ru: "Язык высоко впереди", uk: "Язик високо спереду", en: "High front tongue", ko: "혀 높고 앞쪽" },
      tip: {
        ru: "Поднимите язык близко к переднему нёбу и улыбнитесь, произнося чёткое «и».",
        uk: "Підніміть язик близько до переднього піднебіння й усміхніться, вимовляючи чітке «і».",
        en: "Raise your tongue high toward the front of your mouth and smile to say 'ee' as in 'see'.",
        ko: "혀를 앞쪽 입천장 가까이 높이고 입꼬리를 당겨 맑게 '이' 하고 발음하세요."
      },
      trap: {
        ru: "Язык намного ближе к зубам, чем в ㅡ (으). Сравните: 길 (дорога) vs 글 (текст).",
        uk: "Язик набагато ближче до зубів, ніж у ㅡ (으). Порівняйте: 길 (дорога) vs 글 (текст).",
        en: "Tongue is much further forward than in ㅡ. Compare: 길 (road) vs 글 (text).",
        ko: "으(ㅡ)보다 혀를 훨씬 앞쪽으로 밀어 주세요. (길 vs 글)"
      },
      examples: [
        { ko: "이름", audio: "w_ireum", ru: "имя", uk: "ім'я", en: "name" },
        { ko: "길", audio: "w_gil", ru: "дорога", uk: "дорога", en: "road" },
        { ko: "비", audio: "w_bi", ru: "дождь", uk: "дощ", en: "rain" }
      ]
    },
    {
      v: "ㅐ", syl: "애", audio: "v_ae", rom: "ae", cyr: "э (шире)",
      mouth: { ru: "Рот открыт шире ㅔ", uk: "Рот відкритий ширше за ㅔ", en: "Slightly wider than ㅔ", ko: "에보다 입 살짝 크게" },
      lips: { ru: "Губы расслаблены", uk: "Губи розслаблені", en: "Unrounded lips", ko: "입술 평순" },
      tongue: { ru: "Язык впереди", uk: "Язик спереду", en: "Front tongue", ko: "혀 앞쪽" },
      tip: {
        ru: "Похоже на открытое «э» (как английское 'a' в 'cat'). Язык спереди, челюсть слегка опущена.",
        uk: "Схоже на відкрите «е» (як англійське 'a' у 'cat'). Язик спереду, щелепа злегка опущена.",
        en: "Like 'e/a' in 'bed/cat'. Keep tongue forward and open jaw slightly wider than ㅔ.",
        ko: "혀를 앞쪽에 두고 입을 에(ㅔ)보다 살짝 더 벌려 '애' 하고 발음하세요."
      },
      trap: {
        ru: "В современном корейском ㅐ и ㅔ звучат почти одинаково! Различайте их по написанию и контексту.",
        uk: "У сучасній корейській ㅐ та ㅔ звучать майже однаково! Розрізняйте їх за правописом і контекстом.",
        en: "In modern Seoul Korean, ㅐ and ㅔ sound nearly identical—distinguish them by spelling and context!",
        ko: "현대 한국어에서는 ㅐ와 ㅔ 발음이 거의 비슷해졌어요. 단어 철자와 문맥으로 익히는 것이 중요합니다!"
      },
      examples: [
        { ko: "개", audio: "w_gae", ru: "собака / штука", uk: "собака / штука", en: "dog / item counter" },
        { ko: "배추", audio: "w_baechu", ru: "пекинская капуста", uk: "пекінська капуста", en: "napa cabbage" },
        { ko: "생일", audio: "w_saengil", ru: "день рождения", uk: "день народження", en: "birthday" }
      ]
    },
    {
      v: "ㅔ", syl: "에", audio: "v_e", rom: "e", cyr: "э (уже)",
      mouth: { ru: "Рот полуоткрыт", uk: "Рот напіввідкритий", en: "Mid-open mouth", ko: "입 중간 열림" },
      lips: { ru: "Губы расслаблены", uk: "Губи розслаблені", en: "Unrounded lips", ko: "입술 평순" },
      tongue: { ru: "Язык впереди", uk: "Язик спереду", en: "Mid-front tongue", ko: "혀 앞쪽" },
      tip: {
        ru: "Чёткое «э» как в слове «это». Челюсть чуть выше, чем для ㅐ.",
        uk: "Чітке «е» як у слові «ехо». Щелепа трохи вище, ніж для ㅐ.",
        en: "A clean 'eh' as in 'met'. Tongue forward, jaw slightly higher than ㅐ.",
        ko: "혀를 앞쪽에 두고 입을 중간 정도만 벌려 '에' 하고 발음하세요."
      },
      trap: {
        ru: "Помните: 개 (собака) и 게 (краб) в речи звучат почти одинаково — запоминайте слова с примерами!",
        uk: "Пам'ятайте: 개 (собака) та 게 (краб) звучать майже однаково — запам'ятовуйте слова у контексті!",
        en: "Note: 개 (dog) and 게 (crab) sound nearly identical in everyday speech.",
        ko: "개(애)와 게(에)는 실제 회화에서 소리가 매우 비슷하니 뜻과 함께 익혀 두세요."
      },
      examples: [
        { ko: "게", audio: "w_ge", ru: "краб", uk: "краб", en: "crab" },
        { ko: "세계", audio: "w_segye", ru: "мир", uk: "світ", en: "world" },
        { ko: "매일", audio: "w_maeil", ru: "каждый день", uk: "щодня", en: "every day" }
      ]
    }
  ];

  const QUIZ_PAIRS = [
    { q: { ko: "커피", audio: "w_keopi", ru: "кофе", uk: "кава", en: "coffee" }, alt: { ko: "코피", audio: "w_kopi", ru: "кровь из носа", uk: "кров із носа", en: "nosebleed" }, contrast: "ㅓ vs ㅗ" },
    { q: { ko: "코피", audio: "w_kopi", ru: "кровь из носа", uk: "кров із носа", en: "nosebleed" }, alt: { ko: "커피", audio: "w_keopi", ru: "кофе", uk: "кава", en: "coffee" }, contrast: "ㅓ vs ㅗ" },
    { q: { ko: "벌", audio: "w_beol", ru: "пчела", uk: "бджола", en: "bee" }, alt: { ko: "볼", audio: "w_bol", ru: "щека", uk: "щока", en: "cheek" }, contrast: "ㅓ vs ㅗ" },
    { q: { ko: "볼", audio: "w_bol", ru: "щека", uk: "щока", en: "cheek" }, alt: { ko: "벌", audio: "w_beol", ru: "пчела", uk: "бджола", en: "bee" }, contrast: "ㅓ vs ㅗ" },
    { q: { ko: "멀다", audio: "w_meolda", ru: "далёкий", uk: "далекий", en: "far" }, alt: { ko: "몰다", audio: "w_molda", ru: "водить (машину)", uk: "керувати авто", en: "to drive" }, contrast: "ㅓ vs ㅗ" },
    { q: { ko: "글", audio: "w_geul", ru: "текст", uk: "текст", en: "text" }, alt: { ko: "굴", audio: "w_gul", ru: "устрица", uk: "устриця", en: "oyster" }, contrast: "ㅡ vs ㅜ" },
    { q: { ko: "굴", audio: "w_gul", ru: "устрица", uk: "устриця", en: "oyster" }, alt: { ko: "글", audio: "w_geul", ru: "текст", uk: "текст", en: "text" }, contrast: "ㅡ vs ㅜ" },
    { q: { ko: "그", audio: "w_geu", ru: "тот", uk: "той", en: "that" }, alt: { ko: "구", audio: "w_gu", ru: "девять (9)", uk: "дев'ять (9)", en: "nine (9)" }, contrast: "ㅡ vs ㅜ" },
    { q: { ko: "발", audio: "w_bal", ru: "нога (ступня)", uk: "ступня", en: "foot" }, alt: { ko: "벌", audio: "w_beol", ru: "пчела", uk: "бджола", en: "bee" }, contrast: "ㅏ vs ㅓ" },
    { q: { ko: "산", audio: "w_san", ru: "гора", uk: "гора", en: "mountain" }, alt: { ko: "선", audio: "w_seon", ru: "линия", uk: "лінія", en: "line" }, contrast: "ㅏ vs ㅓ" },
    { q: { ko: "길", audio: "w_gil", ru: "дорога", uk: "дорога", en: "road" }, alt: { ko: "글", audio: "w_geul", ru: "текст", uk: "текст", en: "text" }, contrast: "ㅣ vs ㅡ" },
    { q: { ko: "어", audio: "v_eo", ru: "гласная ㅓ", uk: "голосна ㅓ", en: "vowel ㅓ" }, alt: { ko: "오", audio: "v_o", ru: "гласная ㅗ", uk: "голосна ㅗ", en: "vowel ㅗ" }, contrast: "ㅓ vs ㅗ" }
  ];

  const UI = {
    ru: {
      back: "← Все курсы",
      title: "Тренер корейских гласных",
      tabs: { guide: "Гласные и гид", coach: "🎤 AI-тренер (микрофон)", quiz: "🎧 Тест на слух" },
      listenVowel: "Слушать гласную",
      examplesTitle: "Примеры слов с этой гласной",
      voiceLabel: "Мой голос:",
      female: "Женский",
      male: "Мужской",
      listenFirst: "🔊 Сначала послушать носителя",
      micStart: "🎤 Включить микрофон",
      micStop: "⏹ Остановить микрофон",
      micReady: "Выберите гласную и нажмите «Включить микрофон», затем тяните звук 1–2 секунды.",
      micListening: "Слушаю… Тяните гласную ровно 1–2 секунды.",
      micWaking: "Подключаю сервер анализа (при первом запуске может занять 5–15 сек)…",
      micDenied: "Нет доступа к микрофону. Разрешите микрофон в настройках браузера.",
      scoreLabel: "Точность произношения",
      axisFront: "Язык вперёд ←",
      axisBack: "→ Язык назад",
      axisClosed: "↑ Рот уже",
      axisOpen: "↓ Рот шире",
      legendTarget: "Зона носителя",
      legendYou: "Ваше произношение",
      techToggle: "Технические данные F1 / F2 (Hz)",
      perfect: "🎉 Отлично! Вы точно попали в зону произношения носителя!",
      openMore: "👄 Откройте рот чуть шире (опустите челюсть ниже).",
      openLess: "👄 Прикройте рот чуть-чуть (поднимите челюсть выше).",
      tongueBack: "👅 Отведите язык немного назад.",
      tongueFront: "👅 Продвиньте язык немного вперёд.",
      roundMore: "💋 Округлите губы сильнее трубочкой!",
      roundLess: "💋 Не округляйте губы — держите их расслабленно и плоско!",
      quizTitle: "Что вы услышали?",
      quizPlay: "🔊 Слушать снова",
      quizNext: "Следующий →",
      quizRestart: "Пройти заново",
      quizDone: "Тест завершён!",
      correct: "✓ Верно!",
      wrong: "✕ Почти! Правильный ответ:"
    },
    uk: {
      back: "← Усі курси",
      title: "Тренер корейських голосних",
      tabs: { guide: "Голосні та гід", coach: "🎤 AI-тренер (мікрофон)", quiz: "🎧 Тест на слух" },
      listenVowel: "Слухати голосну",
      examplesTitle: "Приклади слів із цією голосною",
      voiceLabel: "Мій голос:",
      female: "Жіночий",
      male: "Чоловічий",
      listenFirst: "🔊 Спочатку послухати носія",
      micStart: "🎤 Увімкнути мікрофон",
      micStop: "⏹ Зупинити мікрофон",
      micReady: "Оберіть голосну й натисніть «Увімкнути мікрофон», потім тягніть звук 1–2 секунди.",
      micListening: "Слухаю… Тягніть голосну рівно 1–2 секунди.",
      micWaking: "Підключаю сервер аналізу (при першому запуску може зайняти 5–15 сек)…",
      micDenied: "Немає доступу до мікрофона. Дозвольте мікрофон у браузері.",
      scoreLabel: "Точність вимови",
      axisFront: "Язик уперед ←",
      axisBack: "→ Язик назад",
      axisClosed: "↑ Рот вужче",
      axisOpen: "↓ Рот ширше",
      legendTarget: "Зона носія",
      legendYou: "Ваша вимова",
      techToggle: "Технічні дані F1 / F2 (Hz)",
      perfect: "🎉 Чудово! Ви точно потрапили в зону вимови носія!",
      openMore: "👄 Відкрийте рот трохи ширше (опустіть щелепу нижче).",
      openLess: "👄 Прикрийте рот трохи (підніміть щелепу вище).",
      tongueBack: "👅 Відведіть язик трохи назад.",
      tongueFront: "👅 Посуньте язик трохи вперед.",
      roundMore: "💋 Округліть губи сильніше трубочкою!",
      roundLess: "💋 Не округлюйте губи — тримайте їх розслаблено й пласко!",
      quizTitle: "Що ви почули?",
      quizPlay: "🔊 Слухати знову",
      quizNext: "Далі →",
      quizRestart: "Пройти знову",
      quizDone: "Тест завершено!",
      correct: "✓ Правильно!",
      wrong: "✕ Майже! Правильна відповідь:"
    },
    en: {
      back: "← All Courses",
      title: "Korean Vowel Pronunciation Coach",
      tabs: { guide: "Vowels & Guide", coach: "🎤 Live AI Mic Coach", quiz: "🎧 Confusing Vowels Quiz" },
      listenVowel: "Listen to Vowel",
      examplesTitle: "Example Words",
      voiceLabel: "My voice:",
      female: "Female",
      male: "Male",
      listenFirst: "🔊 Listen to Native First",
      micStart: "🎤 Start Microphone",
      micStop: "⏹ Stop Microphone",
      micReady: "Pick a vowel, click Start Microphone, and hold the vowel sound steadily for 1–2 seconds.",
      micListening: "Listening… Hold the vowel steadily for 1–2 seconds.",
      micWaking: "Waking up the pronunciation server (may take 5–15s on first try)…",
      micDenied: "Microphone access denied. Please allow microphone permission in your browser.",
      scoreLabel: "Pronunciation Match",
      axisFront: "Tongue Front ←",
      axisBack: "→ Tongue Back",
      axisClosed: "↑ Mouth Narrower",
      axisOpen: "↓ Mouth Wider",
      legendTarget: "Native Target Zone",
      legendYou: "Your Voice",
      techToggle: "Technical F1 / F2 (Hz)",
      perfect: "🎉 Perfect! Right inside the native speaker zone!",
      openMore: "👄 Open your mouth a bit wider (drop your jaw).",
      openLess: "👄 Close your mouth slightly (raise your jaw).",
      tongueBack: "👅 Pull your tongue slightly further back.",
      tongueFront: "👅 Move your tongue slightly further forward.",
      roundMore: "💋 Round your lips more tightly!",
      roundLess: "💋 Don't round your lips—keep them relaxed and flat!",
      quizTitle: "Which word did you hear?",
      quizPlay: "🔊 Replay Audio",
      quizNext: "Next →",
      quizRestart: "Try Again",
      quizDone: "Quiz Complete!",
      correct: "✓ Correct!",
      wrong: "✕ Not quite! The answer was:"
    },
    ko: {
      back: "← 전체 코스 선택",
      title: "한글 모음 발음 코치",
      tabs: { guide: "모음 가이드 & 듣기", coach: "🎤 실시간 AI 발음 코치", quiz: "🎧 헷갈리는 모음 퀴즈" },
      listenVowel: "모음 발음 듣기",
      examplesTitle: "이 모음이 들어간 대표 단어",
      voiceLabel: "내 목소리:",
      female: "여성",
      male: "남성",
      listenFirst: "🔊 원어민 발음 먼저 듣기",
      micStart: "🎤 발음 측정 시작",
      micStop: "⏹ 측정 멈추기",
      micReady: "연습할 모음을 고르고 '발음 측정 시작'을 누른 뒤, 1~2초간 길게 발음해 보세요.",
      micListening: "듣고 있어요… 선택한 모음을 1~2초간 일정하게 길게 발음하세요.",
      micWaking: "발음 분석 서버를 깨우는 중입니다 (첫 요청은 5~15초 걸릴 수 있어요)…",
      micDenied: "마이크 권한이 거부되었습니다. 브라우저 설정에서 마이크를 허용해 주세요.",
      scoreLabel: "원어민 일치도",
      axisFront: "혀 앞쪽 ←",
      axisBack: "→ 혀 뒤쪽",
      axisClosed: "↑ 입 작게",
      axisOpen: "↓ 입 크게",
      legendTarget: "원어민 목표 범위",
      legendYou: "내 발음 위치",
      techToggle: "상세 F1 / F2 수치 (Hz)",
      perfect: "🎉 완벽해요! 원어민 발음 범위에 정확히 들어왔어요!",
      openMore: "👄 입을 조금 더 크게 벌려 보세요 (턱을 아래로).",
      openLess: "👄 입을 조금 덜 벌려 보세요 (턱을 살짝 위로).",
      tongueBack: "👅 혀를 조금 더 뒤쪽으로 당겨 보세요.",
      tongueFront: "👅 혀를 조금 더 앞쪽으로 밀어 보세요.",
      roundMore: "💋 입술을 더 동그랗게 앞으로 모아 보세요!",
      roundLess: "💋 입술을 둥글게 말지 말고 편하게 펴 보세요!",
      quizTitle: "들려주는 단어를 고르세요",
      quizPlay: "🔊 다시 듣기",
      quizNext: "다음 문제 →",
      quizRestart: "다시 풀기",
      quizDone: "퀴즈 완료!",
      correct: "✓ 정답이에요!",
      wrong: "✕ 아쉬워요! 정답:"
    }
  };

  function loadStore() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch (_) { return {}; }
  }
  const saved = loadStore();

  const state = {
    lang: saved.lang || "ru",
    theme: saved.theme || "light",
    tab: "guide",
    vowel: "ㅓ",
    gender: "female",
    micOn: false,
    micStatus: "",
    lastResult: null, // { f1, f2 }
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    quizDeck: []
  };

  function savePrefs() {
    try {
      const cur = loadStore();
      cur.lang = state.lang;
      cur.theme = state.theme;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cur));
    } catch (_) {}
  }

  function t() { return UI[state.lang] || UI.ru; }
  function currentVowelObj() { return VOWEL_LIST.find(x => x.v === state.vowel) || VOWEL_LIST[0]; }

  let activeAudio = null;
  function playMp3(key) {
    if (activeAudio) {
      try { activeAudio.pause(); activeAudio.currentTime = 0; } catch (_) {}
    }
    const a = new Audio(`audio/${key}.mp3`);
    activeAudio = a;
    a.play().catch(() => {});
  }

  // ==================== MIC + PRAAT ENGINE ====================
  let micStream = null;
  let audioCtx = null;
  let processor = null;
  let pcmChunks = [];
  let pcmSampleRate = 44100;
  let pollTimer = null;
  let serverBusy = false;

  function encodeMonoWav(samples, sampleRate) {
    const buffer = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buffer);
    const writeStr = (off, str) => { for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i)); };
    writeStr(0, "RIFF");
    view.setUint32(4, 36 + samples.length * 2, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, samples.length * 2, true);
    let offset = 44;
    for (let i = 0; i < samples.length; i++) {
      const s = Math.max(-1, Math.min(1, samples[i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      offset += 2;
    }
    return new Blob([buffer], { type: "audio/wav" });
  }

  function getRecentWindow(seconds) {
    const totalLen = pcmChunks.reduce((a, c) => a + c.length, 0);
    const need = Math.round(pcmSampleRate * seconds);
    if (totalLen < Math.round(pcmSampleRate * 0.4)) return null;
    const merged = new Float32Array(totalLen);
    let pos = 0;
    for (const c of pcmChunks) { merged.set(c, pos); pos += c.length; }
    const start = Math.max(0, totalLen - need);
    const slice = merged.slice(start);
    // Keep buffer bounded (~3s)
    if (totalLen > pcmSampleRate * 3) pcmChunks = [merged.slice(totalLen - Math.round(pcmSampleRate * 2))];
    // Check RMS energy so silence isn't sent
    let sumSq = 0;
    for (let i = 0; i < slice.length; i++) sumSq += slice[i] * slice[i];
    const rms = Math.sqrt(sumSq / slice.length);
    if (rms < 0.012) return null;
    return slice;
  }

  async function sendAnalysisWindow() {
    if (!state.micOn || serverBusy) return;
    const samples = getRecentWindow(1.5);
    if (!samples) return;
    serverBusy = true;
    const target = state.vowel;
    try {
      const fd = new FormData();
      fd.append("audio", encodeMonoWav(samples, pcmSampleRate), "vowel.wav");
      fd.append("target_vowel", target);
      const refs = REF_SERIES.map(s => ({
        gender: s.gender,
        vowel: target,
        f1: s.values[target][0],
        f2: s.values[target][1]
      }));
      fd.append("reference_averages", JSON.stringify(refs));

      const ctrl = new AbortController();
      const to = setTimeout(() => ctrl.abort(), 16000);
      const res = await fetch(`${FORMANT_API_URL.replace(/\/$/, "")}/analyze`, { method: "POST", body: fd, signal: ctrl.signal });
      clearTimeout(to);
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok && Number.isFinite(data.f1) && Number.isFinite(data.f2)) {
        state.lastResult = { f1: Math.round(data.f1), f2: Math.round(data.f2), vowel: target };
        state.micStatus = t().micListening;
        if (state.tab === "coach") renderCoachDynamic();
      }
    } catch (_) {
      if (state.micOn) {
        state.micStatus = t().micWaking;
        if (state.tab === "coach") renderCoachDynamic();
      }
    } finally {
      serverBusy = false;
    }
  }

  async function startMic() {
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
      pcmSampleRate = audioCtx.sampleRate;
      const src = audioCtx.createMediaStreamSource(micStream);
      processor = audioCtx.createScriptProcessor(4096, 1, 1);
      pcmChunks = [];
      processor.onaudioprocess = (e) => {
        if (!state.micOn) return;
        pcmChunks.push(new Float32Array(e.inputBuffer.getChannelData(0)));
      };
      src.connect(processor);
      processor.connect(audioCtx.destination);
      state.micOn = true;
      state.micStatus = t().micListening;
      pollTimer = setInterval(sendAnalysisWindow, 1250);
      render();
    } catch (_) {
      state.micOn = false;
      state.micStatus = t().micDenied;
      render();
    }
  }

  function stopMic() {
    state.micOn = false;
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
    if (processor) { try { processor.disconnect(); } catch (_) {} processor = null; }
    if (audioCtx) { try { audioCtx.close(); } catch (_) {} audioCtx = null; }
    if (micStream) { micStream.getTracks().forEach(tr => tr.stop()); micStream = null; }
    pcmChunks = [];
    render();
  }

  function evaluatePronunciation(res, vowel, gender) {
    const ui = t();
    const ref = getTargetRef(vowel, gender);
    const df1 = res.f1 - ref.f1; // >0 = mouth too open; <0 = mouth too closed
    const df2 = res.f2 - ref.f2; // >0 = tongue too front; <0 = tongue too back
    const normDist = Math.hypot(df1 / 125, df2 / 270);
    const score = Math.max(15, Math.min(100, Math.round(100 - Math.max(0, normDist - 0.35) * 42)));

    if (normDist <= 0.95) {
      return { score, isGood: true, tips: [ui.perfect], ref };
    }
    const tips = [];
    if (df1 < -95) tips.push(ui.openMore);
    else if (df1 > 95) tips.push(ui.openLess);

    if (df2 > 210) {
      tips.push(ui.tongueBack);
      if (vowel === "ㅗ" || vowel === "ㅜ") tips.push(ui.roundMore);
    } else if (df2 < -210) {
      tips.push(ui.tongueFront);
      if (vowel === "ㅓ" || vowel === "ㅡ") tips.push(ui.roundLess);
    }
    if (!tips.length) tips.push(ui.perfect);
    return { score, isGood: score >= 80, tips, ref };
  }

  function renderVowelMapSvg() {
    const ui = t();
    const W = 520, H = 360, padL = 44, padR = 26, padT = 32, padB = 38;
    const xMap = f2 => padL + ((2900 - Math.max(600, Math.min(2900, f2))) / (2900 - 600)) * (W - padL - padR);
    const yMap = f1 => padT + ((Math.max(220, Math.min(1080, f1)) - 220) / (1080 - 220)) * (H - padT - padB);

    const targetRef = getTargetRef(state.vowel, state.gender);
    const tx = xMap(targetRef.f2);
    const ty = yMap(targetRef.f1);

    const others = VOWEL_LIST.map(v => {
      const r = getTargetRef(v.v, state.gender);
      const x = xMap(r.f2), y = yMap(r.f1);
      const isSel = v.v === state.vowel;
      return `
        <g>
          ${isSel ? `<ellipse cx="${x}" cy="${y}" rx="44" ry="34" fill="rgba(158,135,201,0.22)" stroke="#9e87c9" stroke-width="2" stroke-dasharray="5 4" />` : ""}
          <circle cx="${x}" cy="${y}" r="${isSel ? 17 : 13}" fill="${isSel ? "#9e87c9" : "var(--surface)"}" stroke="${isSel ? "#886eb9" : "var(--border)"}" stroke-width="2" />
          <text x="${x}" y="${y + 5}" text-anchor="middle" font-size="${isSel ? 15 : 12}" font-weight="800" fill="${isSel ? "#ffffff" : "var(--text-muted)"}">${v.v}</text>
        </g>
      `;
    }).join("");

    let userDot = "";
    if (state.lastResult) {
      const ux = xMap(state.lastResult.f2);
      const uy = yMap(state.lastResult.f1);
      userDot = `
        <line x1="${ux}" y1="${uy}" x2="${tx}" y2="${ty}" stroke="#2f8f6b" stroke-width="2" stroke-dasharray="4 4" opacity="0.7" />
        <circle cx="${ux}" cy="${uy}" r="14" fill="rgba(47,143,107,0.22)" />
        <circle cx="${ux}" cy="${uy}" r="7.5" fill="#2f8f6b" stroke="#ffffff" stroke-width="2.5" />
      `;
    }

    return `
      <svg class="map-svg" viewBox="0 0 ${W} ${H}">
        <rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${H - padT - padB}" rx="14" fill="var(--surface)" stroke="var(--border)" />
        <text x="${padL + 8}" y="${padT - 10}" font-size="11" font-weight="700" fill="var(--text-light)">${ui.axisFront}</text>
        <text x="${W - padR - 8}" y="${padT - 10}" text-anchor="end" font-size="11" font-weight="700" fill="var(--text-light)">${ui.axisBack}</text>
        <text x="${padL + 10}" y="${padT + 18}" font-size="10.5" font-weight="700" fill="var(--text-light)">${ui.axisClosed}</text>
        <text x="${padL + 10}" y="${H - padB - 10}" font-size="10.5" font-weight="700" fill="var(--text-light)">${ui.axisOpen}</text>
        ${others}
        ${userDot}
      </svg>
    `;
  }

  function renderCoachDynamic() {
    const mapBox = document.getElementById("coachMapBox");
    const fbBox = document.getElementById("coachFeedbackBox");
    if (!mapBox || !fbBox) return;
    mapBox.innerHTML = renderVowelMapSvg();
    const ui = t();

    if (!state.lastResult) {
      fbBox.className = "coach-feedback";
      fbBox.innerHTML = `
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;font-weight:800;font-size:13px">
          <span class="live-dot ${state.micOn ? "on" : ""}"></span>
          <span>${state.micStatus || ui.micReady}</span>
        </div>
      `;
      return;
    }

    const ev = evaluatePronunciation(state.lastResult, state.vowel, state.gender);
    fbBox.className = `coach-feedback ${ev.isGood ? "good" : "warn"}`;
    fbBox.innerHTML = `
      <div class="score-row">
        <span style="font-size:12.5px;font-weight:800;color:var(--text-muted)">${ui.scoreLabel}</span>
        <span class="score-num">${ev.score}%</span>
      </div>
      <div class="coach-msg">${ev.tips.map(x => `<div>${x}</div>`).join("")}</div>
      <details style="margin-top:10px;font-size:12px;color:var(--text-muted)">
        <summary style="cursor:pointer;font-weight:700">${ui.techToggle}</summary>
        <div style="margin-top:5px">Your F1: <strong>${state.lastResult.f1} Hz</strong> · F2: <strong>${state.lastResult.f2} Hz</strong> (Native avg: ${ev.ref.f1} / ${ev.ref.f2} Hz)</div>
      </details>
    `;
  }

  function renderVowelStrip() {
    return `
      <div class="vowel-strip">
        ${VOWEL_LIST.map(v => `
          <button class="vowel-tile ${v.v === state.vowel ? "active" : ""}" data-v="${v.v}">
            <span class="v-char">${v.v}</span>
            <span class="v-sub">${v.syl} · ${state.lang === "en" ? v.rom : v.cyr}</span>
          </button>
        `).join("")}
      </div>
    `;
  }

  function bindVowelStrip() {
    document.querySelectorAll(".vowel-tile").forEach(btn => {
      btn.addEventListener("click", () => {
        state.vowel = btn.dataset.v;
        state.lastResult = null;
        const obj = currentVowelObj();
        playMp3(obj.audio);
        render();
      });
    });
  }

  // ==================== TABS ====================
  function renderGuide(root) {
    const ui = t();
    const v = currentVowelObj();
    root.innerHTML = `
      ${renderVowelStrip()}
      <div class="guide-grid">
        <section class="card">
          <div class="hero-vowel-row">
            <div class="hero-vowel-main">
              <div class="big-vowel-badge">${v.v}</div>
              <div>
                <div style="font-family:var(--font-ko);font-size:28px;font-weight:900">${v.syl} <span style="font-size:16px;color:var(--primary-hover)">[${v.rom}]</span></div>
                <div style="font-size:13.5px;color:var(--text-muted);font-weight:600">≈ ${v.cyr}</div>
              </div>
            </div>
            <button class="btn btn-primary" id="listenVowelBtn">🔊 ${ui.listenVowel}</button>
          </div>
          <div class="pill-row">
            <span class="pill">👄 ${v.mouth[state.lang]}</span>
            <span class="pill">💋 ${v.lips[state.lang]}</span>
            <span class="pill">👅 ${v.tongue[state.lang]}</span>
          </div>
          <div class="tip-box">${v.tip[state.lang]}</div>
          <div class="trap-box">💡 ${v.trap[state.lang]}</div>
        </section>

        <section class="card">
          <h2 style="font-size:15.5px;font-weight:800;margin-bottom:14px">${ui.examplesTitle}</h2>
          <div class="example-list">
            ${v.examples.map(ex => `
              <div class="example-row">
                <div>
                  <div class="example-word">${ex.ko}</div>
                  <div class="example-meaning">${state.lang === "ko" ? ex.en : ex[state.lang]}</div>
                </div>
                <button class="btn" data-mp3="${ex.audio}">🔊</button>
              </div>
            `).join("")}
          </div>
        </section>
      </div>
    `;
    bindVowelStrip();
    document.getElementById("listenVowelBtn").addEventListener("click", () => playMp3(v.audio));
    root.querySelectorAll("[data-mp3]").forEach(b => b.addEventListener("click", () => playMp3(b.dataset.mp3)));
  }

  function renderCoach(root) {
    const ui = t();
    const v = currentVowelObj();
    root.innerHTML = `
      ${renderVowelStrip()}
      <div class="coach-grid">
        <section class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px">
            <div style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700">
              <span>${ui.voiceLabel}</span>
              <div class="gender-toggle">
                <button class="gender-btn ${state.gender === "female" ? "active" : ""}" data-g="female">${ui.female}</button>
                <button class="gender-btn ${state.gender === "male" ? "active" : ""}" data-g="male">${ui.male}</button>
              </div>
            </div>
            <div style="display:flex;gap:12px;font-size:12px;font-weight:700;color:var(--text-muted)">
              <span>🟣 ${ui.legendTarget}</span>
              <span>🟢 ${ui.legendYou}</span>
            </div>
          </div>
          <div class="map-wrap" id="coachMapBox"></div>
        </section>

        <section class="card">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
            <div class="big-vowel-badge" style="width:56px;height:56px;font-size:28px;border-radius:16px">${v.v}</div>
            <div>
              <div style="font-family:var(--font-ko);font-size:20px;font-weight:900">${v.syl} (${v.v})</div>
              <div style="font-size:12.5px;color:var(--text-muted)">${v.lips[state.lang]}</div>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
            <button class="btn" id="coachListenBtn">${ui.listenFirst}</button>
            <button class="btn ${state.micOn ? "btn-danger" : "btn-primary"}" id="micToggleBtn">${state.micOn ? ui.micStop : ui.micStart}</button>
          </div>
          <div id="coachFeedbackBox"></div>
          <div class="trap-box">💡 ${v.trap[state.lang]}</div>
        </section>
      </div>
    `;
    bindVowelStrip();
    renderCoachDynamic();
    root.querySelectorAll("[data-g]").forEach(b => b.addEventListener("click", () => {
      state.gender = b.dataset.g;
      renderCoach(root);
    }));
    document.getElementById("coachListenBtn").addEventListener("click", () => playMp3(v.audio));
    document.getElementById("micToggleBtn").addEventListener("click", () => {
      if (state.micOn) stopMic();
      else startMic();
    });
  }

  function startQuiz() {
    state.quizDeck = QUIZ_PAIRS.slice().sort(() => Math.random() - 0.5).slice(0, 8);
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
  }

  function renderQuiz(root) {
    const ui = t();
    if (!state.quizDeck.length) startQuiz();
    if (state.quizIndex >= state.quizDeck.length) {
      const pct = Math.round((state.quizScore / state.quizDeck.length) * 100);
      root.innerHTML = `
        <section class="card quiz-box">
          <h2 style="font-size:24px;font-weight:900;margin-bottom:10px">🎉 ${ui.quizDone}</h2>
          <p style="font-size:20px;font-weight:800;color:var(--primary-hover);margin-bottom:20px">${state.quizScore} / ${state.quizDeck.length} (${pct}%)</p>
          <button class="btn btn-primary" id="quizRestartBtn">${ui.quizRestart}</button>
        </section>
      `;
      document.getElementById("quizRestartBtn").addEventListener("click", () => { startQuiz(); renderQuiz(root); });
      return;
    }

    const item = state.quizDeck[state.quizIndex];
    const choices = Math.random() < 0.5 ? [item.q, item.alt] : [item.alt, item.q];

    root.innerHTML = `
      <section class="card quiz-box">
        <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:800;color:var(--text-muted);margin-bottom:14px">
          <span>Q ${state.quizIndex + 1} / ${state.quizDeck.length}</span>
          <span class="pill">${item.contrast}</span>
        </div>
        <h2 style="font-size:20px;font-weight:800;margin-bottom:14px">${ui.quizTitle}</h2>
        <button class="btn btn-primary" id="quizPlayBtn" style="font-size:15px;padding:12px 24px">${ui.quizPlay}</button>
        <div class="quiz-choices">
          ${choices.map(c => `
            <button class="quiz-opt" data-ko="${c.ko}">
              <span class="q-ko">${c.ko}</span>
              <span class="q-tr">${state.lang === "ko" ? c.en : c[state.lang]}</span>
            </button>
          `).join("")}
        </div>
        <div id="quizFb"></div>
      </section>
    `;

    playMp3(item.q.audio);
    document.getElementById("quizPlayBtn").addEventListener("click", () => playMp3(item.q.audio));
    root.querySelectorAll(".quiz-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        if (state.quizAnswered) return;
        state.quizAnswered = true;
        const ok = btn.dataset.ko === item.q.ko;
        if (ok) state.quizScore++;
        root.querySelectorAll(".quiz-opt").forEach(o => {
          o.disabled = true;
          if (o.dataset.ko === item.q.ko) o.classList.add("correct");
          else if (o === btn && !ok) o.classList.add("wrong");
        });
        document.getElementById("quizFb").innerHTML = `
          <div style="font-weight:800;margin-bottom:12px;color:${ok ? "var(--success)" : "var(--danger)"}">
            ${ok ? ui.correct : `${ui.wrong} ${item.q.ko}`}
          </div>
          <button class="btn btn-primary" id="quizNextBtn">${ui.quizNext}</button>
        `;
        document.getElementById("quizNextBtn").addEventListener("click", () => {
          state.quizIndex++;
          state.quizAnswered = false;
          renderQuiz(root);
        });
      });
    });
  }

  function renderChrome() {
    const ui = t();
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.setAttribute("lang", state.lang);
    document.getElementById("themeBtn").textContent = state.theme === "dark" ? "☀️" : "🌙";
    document.getElementById("backLink").textContent = ui.back;
    document.getElementById("pageTitle").textContent = ui.title;
    document.getElementById("tabGuide").textContent = ui.tabs.guide;
    document.getElementById("tabCoach").textContent = ui.tabs.coach;
    document.getElementById("tabQuiz").textContent = ui.tabs.quiz;
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === state.tab));

    const cur = LANG_META.find(m => m.code === state.lang) || LANG_META[0];
    document.getElementById("langBtn").innerHTML = `${FLAGS[cur.code]} <span>${cur.label}</span> ▾`;
    const menu = document.getElementById("langMenu");
    menu.innerHTML = LANG_META.map(m => `
      <button class="lang-opt ${m.code === state.lang ? "active" : ""}" data-lang="${m.code}">
        ${FLAGS[m.code]} <span>${m.label}</span>
      </button>
    `).join("");
    menu.querySelectorAll(".lang-opt").forEach(el => el.addEventListener("click", () => {
      state.lang = el.dataset.lang;
      savePrefs();
      menu.classList.remove("open");
      render();
    }));
  }

  function render() {
    renderChrome();
    const root = document.getElementById("app");
    if (state.tab === "guide") renderGuide(root);
    else if (state.tab === "coach") renderCoach(root);
    else renderQuiz(root);
  }

  document.getElementById("themeBtn").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    savePrefs();
    renderChrome();
  });
  document.getElementById("langBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    document.getElementById("langMenu").classList.toggle("open");
  });
  document.addEventListener("click", () => document.getElementById("langMenu").classList.remove("open"));
  document.querySelectorAll(".tab-btn").forEach(b => b.addEventListener("click", () => {
    if (state.tab === "coach" && b.dataset.tab !== "coach" && state.micOn) stopMic();
    state.tab = b.dataset.tab;
    if (state.tab === "quiz") startQuiz();
    render();
  }));

  render();
})();
