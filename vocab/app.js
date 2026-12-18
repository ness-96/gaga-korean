(function () {
  "use strict";

  const COURSE_DATA = {
    b1: (window.COURSE_LESSONS && window.COURSE_LESSONS.b1) || [],
    b2: (window.COURSE_LESSONS && window.COURSE_LESSONS.b2) || [],
    i1: window.TEXTBOOK_LESSONS || []
  };

  const COURSES = [
    {
      id: "vowels",
      badgeClass: "badge-vowels",
      badge: { ru: "Фонетика · 8 гласных", uk: "Фонетика · 8 голосних", en: "Pronunciation · 8 Vowels", ko: "기초 발음 · 8개 단모음" },
      titleKo: "한글 모음 발음",
      sub: { ru: "AI-тренажёр гласных (ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ)", uk: "AI-тренажер голосних (ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ)", en: "AI Vowel Coach (ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ)", ko: "모음 발음 AI 코치 (ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ ㅐ ㅔ)" },
      desc: {
        ru: "Положение губ и языка, озвучка носителя, AI-проверка микрофоном в реальном времени и тест на похожие звуки.",
        uk: "Положення губ і язика, озвучка носія, AI-перевірка мікрофоном у реальному часі та тест на схожі звуки.",
        en: "Mouth & tongue guide, native audio, real-time AI microphone coach, and confusing-vowel listening quiz.",
        ko: "입 모양·혀 위치 가이드, 원어민 음성, 실시간 마이크 AI 발음 교정 및 헷갈리는 모음 듣기 퀴즈."
      },
      status: "external",
      url: "../vowels/",
      footNote: { ru: "8 гласных · AI-коуч · Квиз", uk: "8 голосних · AI-коуч · Тест", en: "8 Vowels · AI Coach · Quiz", ko: "8개 모음 · 실시간 AI 교정 · 퀴즈" }
    },
    {
      id: "b1",
      badgeClass: "badge-b1",
      badge: { ru: "Уровень 1 · 1–16", uk: "Рівень 1 · 1–16", en: "Level 1 · 1–16", ko: "1급 · 1~16과" },
      titleKo: "초급 1",
      sub: { ru: "Начальный 1 (Уроки 1–16)", uk: "Початковий 1 (Уроки 1–16)", en: "Beginner 1 (Lessons 1–16)", ko: "초급 1 과정 (1~16과)" },
      desc: {
        ru: "Все 16 уроков начального уровня: 450 слов, 450 примеров с озвучкой носителя, грамматика и карточки.",
        uk: "Усі 16 уроків початкового рівня: 450 слів, 450 прикладів з озвучкою носія, граматика та картки.",
        en: "All 16 beginner lessons: 450 words, 450 voiced examples, grammar summaries, flashcards, and quizzes.",
        ko: "초급 1~16과 전체 450단어, 450개 예문·원어민 음성, 핵심 문법·플래시카드·퀴즈 완비."
      },
      status: "live",
      defaultLessonId: 1
    },
    {
      id: "b2",
      badgeClass: "badge-b2",
      badge: { ru: "Уровень 2 · 1–16", uk: "Рівень 2 · 1–16", en: "Level 2 · 1–16", ko: "2급 · 1~16과" },
      titleKo: "초급 2",
      sub: { ru: "Начальный 2 (Уроки 1–16)", uk: "Початковий 2 (Уроки 1–16)", en: "Beginner 2 (Lessons 1–16)", ko: "초급 2 과정 (1~16과)" },
      desc: {
        ru: "Все 16 уроков 2 уровня: 416 слов, 416 примеров с озвучкой носителя, грамматика, карточки и тесты.",
        uk: "Усі 16 уроків 2 рівня: 416 слів, 416 прикладів з озвучкою носія, граматика, картки та тести.",
        en: "All 16 Beginner 2 lessons: 416 words, 416 voiced examples, grammar summaries, flashcards, and quizzes.",
        ko: "초급 2 1~16과 전체 416단어, 416개 예문·원어민 음성, 핵심 문법·플래시카드·퀴즈 완비."
      },
      status: "live",
      defaultLessonId: 1
    },
    {
      id: "i1",
      badgeClass: "badge-i1",
      badge: { ru: "Уровень 3 · 1–15", uk: "Рівень 3 · 1–15", en: "Level 3 · 1–15", ko: "3급 · 1~15과" },
      titleKo: "중급 1",
      sub: { ru: "Средний 1 (Уроки 1–15)", uk: "Середній 1 (Уроки 1–15)", en: "Intermediate 1 (Lessons 1–15)", ko: "중급 1 과정 (1~15과)" },
      desc: {
        ru: "400 слов, 400 примеров с озвучкой, грамматика и заметки о нюансах (참가/참석, 헷갈리다/착각하다 и др.).",
        uk: "400 слів, 400 прикладів з озвучкою, граматика та нотатки про нюанси.",
        en: "400 words, 400 voiced examples, grammar summaries, and nuance notes across all 15 lessons.",
        ko: "1~15과 전체 400단어, 400개 예문·원어민 음성, 문법 및 어휘 뉘앙스 노트 완비."
      },
      status: "live",
      defaultLessonId: 1
    },
    {
      id: "topik2",
      badgeClass: "badge-topik",
      badge: { ru: "TOPIK II · 3–6급", uk: "TOPIK II · 3–6급", en: "TOPIK II · Lv 3–6", ko: "TOPIK II · 3~6급" },
      titleKo: "TOPIK II",
      sub: { ru: "Подготовка к TOPIK II (45 дней)", uk: "Підготовка до TOPIK II (45 днів)", en: "TOPIK II 45-Day Master", ko: "TOPIK II 45일 어휘·문법 마스터" },
      desc: {
        ru: "45-дневная программа TOPIK II: лексика, 93 грамматики, чтение и пробные тесты.",
        uk: "45-денна програма TOPIK II: лексика, 93 граматики, читання та пробні тести.",
        en: "45-day TOPIK II program with vocabulary, 93 grammar patterns, readings, and practice exams.",
        ko: "TOPIK II 45일 필수 어휘, 중급 문법 93개, 읽기 지문 및 실전 모의고사."
      },
      status: "external",
      url: "https://ness-96.github.io/TOPIK2/"
    }
  ];

  const STORAGE_KEY = "korean_textbook_vocab_v1";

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

  const UI = {
    ru: {
      brand: "Корейский словарь",
      hubEyebrow: "GAGA KOREAN · СЛОВАРЬ",
      hubTitle: "Выберите курс для изучения",
      hubDesc: "Слова, примеры, озвучка носителя, карточки и тесты — всё в одном месте.",
      backToHub: "← Все курсы",
      statusLive: "Доступно",
      statusSoon: "Скоро",
      statusExternal: "Открыть →",
      openCourse: "Начать →",
      noVocabYet: "Список слов для этого урока скоро будет добавлен. Вы можете изучить грамматику выше!",
      overall: "Общий прогресс",
      allLessons: "Все уроки",
      bookmarks: "Избранное",
      lessonPrefix: "Урок",
      wordsUnit: "слов",
      tabs: { study: "Словарь", flashcard: "Карточки", quiz: "Тест", reading: "📖 Мини-чтение", practice: "🎮 Практика", writing: "Письмо" },
      grammarTitle: "Грамматика и заметки урока",
      searchPh: "Поиск по корейскому или переводу...",
      allCat: "Все категории",
      statusAll: "Все",
      statusUnmastered: "Не выучено",
      statusMastered: "Выучено",
      statusStarred: "Избранное",
      hideTrans: "Скрыть переводы",
      showTrans: "Показать переводы",
      emptyWords: "Нет слов по выбранному фильтру.",
      emptyStars: "Пока нет избранных слов. Нажмите ★ на карточке слова.",
      fcFlipHint: "Нажмите на карту или Space, чтобы перевернуть",
      fcShuffle: "Перемешать",
      fcUnmasteredOnly: "Только невыученные",
      fcPrev: "← Назад",
      fcNext: "Вперёд →",
      fcKnow: "✓ Знаю",
      fcStudyAgain: "↻ Повторить",
      quizMeaning: "Выбор перевода",
      quizBlank: "Пропуск в примере",
      quizTyping: "Правописание",
      quizNext: "Следующий →",
      quizRestart: "Пройти снова",
      quizCheck: "Проверить",
      quizScore: "Результат",
      quizWrongTitle: "Ошибки для повторения",
      quizPerfect: "Отлично! Ни одной ошибки!",
      quizTypePh: "Введите корейское слово...",
      writingIntro: "Составьте собственные предложения со словами из этого урока. Текст сохраняется автоматически.",
      writingRefresh: "Другие 5 слов",
      writingPh: "Напишите предложение на корейском...",
      writingRef: "Пример из словаря",
      saved: "Сохранено"
    },
    uk: {
      brand: "Корейський словник",
      hubEyebrow: "GAGA KOREAN · СЛОВНИК",
      hubTitle: "Оберіть курс для навчання",
      hubDesc: "Слова, приклади, озвучка носія, картки та тести — усе в одному місці.",
      backToHub: "← Усі курси",
      statusLive: "Доступно",
      statusSoon: "Скоро",
      statusExternal: "Відкрити →",
      openCourse: "Почати →",
      noVocabYet: "Список слів для цього уроку скоро буде додано. Ви можете переглянути граматику вище!",
      overall: "Загальний прогрес",
      allLessons: "Усі уроки",
      bookmarks: "Обране",
      lessonPrefix: "Урок",
      wordsUnit: "слів",
      tabs: { study: "Словник", flashcard: "Картки", quiz: "Тест", reading: "📖 Міні-читання", practice: "🎮 Практика", writing: "Письмо" },
      grammarTitle: "Граматика та нотатки уроку",
      searchPh: "Пошук корейською або перекладом...",
      allCat: "Усі категорії",
      statusAll: "Усі",
      statusUnmastered: "Не вивчено",
      statusMastered: "Вивчено",
      statusStarred: "Обране",
      hideTrans: "Сховати переклади",
      showTrans: "Показати переклади",
      emptyWords: "Немає слів за обраним фільтром.",
      emptyStars: "Поки що немає обраних слів. Натисніть ★ на картці.",
      fcFlipHint: "Натисніть на картку або Space, щоб перевернути",
      fcShuffle: "Перемішати",
      fcUnmasteredOnly: "Лише невивчені",
      fcPrev: "← Назад",
      fcNext: "Далі →",
      fcKnow: "✓ Знаю",
      fcStudyAgain: "↻ Повторити",
      quizMeaning: "Вибір перекладу",
      quizBlank: "Пропуск у прикладі",
      quizTyping: "Правопис",
      quizNext: "Наступне →",
      quizRestart: "Пройти знову",
      quizCheck: "Перевірити",
      quizScore: "Результат",
      quizWrongTitle: "Помилки для повторення",
      quizPerfect: "Чудово! Жодної помилки!",
      quizTypePh: "Введіть корейське слово...",
      writingIntro: "Складіть власні речення зі словами цього уроку. Текст зберігається автоматично.",
      writingRefresh: "Інші 5 слів",
      writingPh: "Напишіть речення корейською...",
      writingRef: "Приклад зі словника",
      saved: "Збережено"
    },
    en: {
      brand: "Korean Textbook Vocab",
      hubEyebrow: "GAGA KOREAN · VOCABULARY HUB",
      hubTitle: "Choose Your Korean Course",
      hubDesc: "Study vocabulary, real examples, native Korean audio, flashcards, and quizzes in one place.",
      backToHub: "← All Courses",
      statusLive: "Available",
      statusSoon: "Coming Soon",
      statusExternal: "Open →",
      openCourse: "Start →",
      noVocabYet: "Vocabulary for this lesson will be added soon. Check out the grammar summary above!",
      overall: "Overall Progress",
      allLessons: "All Lessons",
      bookmarks: "Starred",
      lessonPrefix: "Lesson",
      wordsUnit: "words",
      tabs: { study: "Vocabulary", flashcard: "Flashcards", quiz: "Quiz", reading: "📖 Mini Reading", practice: "🎮 Practice", writing: "Writing" },
      grammarTitle: "Lesson Grammar & Notes",
      searchPh: "Search Korean or translation...",
      allCat: "All Categories",
      statusAll: "All",
      statusUnmastered: "Unmastered",
      statusMastered: "Mastered",
      statusStarred: "Starred",
      hideTrans: "Hide Translations",
      showTrans: "Show Translations",
      emptyWords: "No words match the current filter.",
      emptyStars: "No starred words yet. Click ★ on any word card.",
      fcFlipHint: "Click card or press Space to flip",
      fcShuffle: "Shuffle",
      fcUnmasteredOnly: "Unmastered only",
      fcPrev: "← Prev",
      fcNext: "Next →",
      fcKnow: "✓ Mastered",
      fcStudyAgain: "↻ Study Again",
      quizMeaning: "Multiple Choice",
      quizBlank: "Example Blank",
      quizTyping: "Typing",
      quizNext: "Next →",
      quizRestart: "Try Again",
      quizCheck: "Check",
      quizScore: "Score",
      quizWrongTitle: "Words to Review",
      quizPerfect: "Perfect! No mistakes!",
      quizTypePh: "Type the Korean word...",
      writingIntro: "Practice writing your own sentences using words from this lesson. Saved automatically.",
      writingRefresh: "Pick 5 New Words",
      writingPh: "Write your sentence in Korean...",
      writingRef: "Reference Example",
      saved: "Saved"
    },
    ko: {
      brand: "한국어 단어장",
      hubEyebrow: "GAGA KOREAN · 어휘 학습 센터",
      hubTitle: "학습할 과정을 선택하세요",
      hubDesc: "단어·예문·원어민 발음·플래시카드·퀴즈를 한곳에서 학습할 수 있습니다.",
      backToHub: "← 전체 코스 선택",
      statusLive: "학습 가능",
      statusSoon: "준비 중",
      statusExternal: "이동 →",
      openCourse: "학습하기 →",
      noVocabYet: "이 과의 어휘 목록은 곧 추가될 예정입니다. 위의 핵심 문법 요약을 먼저 확인해 보세요!",
      overall: "전체 암기 진도",
      allLessons: "전체 과",
      bookmarks: "즐겨찾기",
      lessonPrefix: "과",
      wordsUnit: "단어",
      tabs: { study: "단어장", flashcard: "플래시카드", quiz: "퀴즈", reading: "📖 미니 읽기", practice: "🎮 심화 연습", writing: "문장 쓰기" },
      grammarTitle: "단원 핵심 문법 & 어휘 노트",
      searchPh: "한국어 단어 또는 뜻 검색...",
      allCat: "전체 카테고리",
      statusAll: "전체",
      statusUnmastered: "미암기",
      statusMastered: "암기 완료",
      statusStarred: "즐겨찾기",
      hideTrans: "번역 숨기기",
      showTrans: "번역 보이기",
      emptyWords: "조건에 맞는 단어가 없습니다.",
      emptyStars: "즐겨찾기한 단어가 없습니다. 단어 카드의 ★를 눌러 추가해 보세요.",
      fcFlipHint: "카드를 클릭하거나 Space 키로 뒤집기",
      fcShuffle: "셔플",
      fcUnmasteredOnly: "미암기만 보기",
      fcPrev: "← 이전",
      fcNext: "다음 →",
      fcKnow: "✓ 암기 완료",
      fcStudyAgain: "↻ 다시 보기",
      quizMeaning: "뜻 맞추기",
      quizBlank: "예문 빈칸",
      quizTyping: "받아쓰기",
      quizNext: "다음 문제 →",
      quizRestart: "다시 풀기",
      quizCheck: "정답 확인",
      quizScore: "점수",
      quizWrongTitle: "틀린 단어 복습",
      quizPerfect: "완벽해요! 모두 맞혔습니다!",
      quizTypePh: "한국어 단어를 입력하세요...",
      writingIntro: "이번 과의 단어를 사용해 직접 문장을 만들어 보세요. 작성 내용은 자동 저장됩니다.",
      writingRefresh: "다른 5단어 뽑기",
      writingPh: "한국어 문장을 작성해 보세요...",
      writingRef: "참고 예문",
      saved: "저장됨"
    }
  };

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {};
  }

  const saved = loadStore();
  function getInitialCourseFromHash() {
    const h = (window.location.hash || "").replace("#", "").trim();
    if (h === "b1" || h === "b2" || h === "i1") return h;
    return null;
  }

  const state = {
    lang: saved.lang || "ru",
    theme: saved.theme || "light",
    ttsRate: saved.ttsRate || 1.0,
    courseId: getInitialCourseFromHash(), // null = Hub menu, 'b1' | 'i1'
    lessonByCourse: saved.lessonByCourse || { b1: 1, b2: 1, i1: saved.lessonId || 1 },
    sidebarMode: "lessons", // 'lessons' | 'starred'
    tab: "study",
    mastered: new Set(saved.mastered || []),
    starred: new Set(saved.starred || []),
    wrongIds: new Set(saved.wrongIds || []),
    writing: saved.writing || {},
    // Reading & Practice state
    readingShowTrans: false,
    readingPop: null,
    readingAnswers: {},
    practiceMode: "scramble", // 'scramble' | 'match' | 'listen' | 'dialogue' | 'nuance' | 'clinic'
    scrambleIdx: 0,
    scramblePicked: [],
    scrambleChecked: null,
    matchRound: 0,
    listenIdx: 0,
    listenAnswered: false,
    listenDeck: [],
    dialogueAns: null,
    nuanceAns: {},
    clinicIdx: 0,
    clinicAnswered: false,
    // Study filters
    search: "",
    catFilter: "all",
    statusFilter: "all",
    hideTrans: false,
    grammarOpen: true,
    // Flashcard state
    fcIndex: 0,
    fcFlipped: false,
    fcUnmasteredOnly: false,
    fcDeck: [],
    // Quiz state
    quizMode: "meaning", // 'meaning' | 'blank' | 'typing'
    quizDeck: [],
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    quizWrong: [],
    // Writing state
    writingWordIds: []
  };

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        lang: state.lang,
        theme: state.theme,
        ttsRate: state.ttsRate,
        lessonByCourse: state.lessonByCourse,
        mastered: Array.from(state.mastered),
        starred: Array.from(state.starred),
        wrongIds: Array.from(state.wrongIds),
        writing: state.writing
      }));
    } catch (_) {}
  }

  function t() { return UI[state.lang] || UI.ru; }
  function currentCourseMeta() { return COURSES.find(c => c.id === state.courseId) || COURSES[2]; }
  function currentLessons() { return COURSE_DATA[state.courseId] || []; }
  function currentLessonId() {
    const meta = currentCourseMeta();
    return state.lessonByCourse[state.courseId] || meta.defaultLessonId || 1;
  }
  function allWords() { return currentLessons().flatMap(l => l.words.map(w => ({ ...w, lessonId: l.id }))); }
  function currentLesson() {
    const ls = currentLessons();
    return ls.find(l => l.id === currentLessonId()) || ls[0];
  }
  function activeWords() {
    if (state.sidebarMode === "starred") {
      return allWords().filter(w => state.starred.has(w.id));
    }
    const l = currentLesson();
    return l ? l.words : [];
  }

  function getMeaning(w) {
    if (state.lang === "ko") return w.ko;
    return w[state.lang] || w.ru;
  }
  const NOTE_EX_UK = {
    "말하기 대회에 참가하다": "брати участь у конкурсі розмовної мови (як учасник)",
    "회의에 참석하다": "бути присутнім на зборах (як слухач)",
    "축제에 참가하다": "брати участь у фестивалі (виступати, організовувати)",
    "축제에 참석하다": "відвідувати фестиваль (як глядач)",
    "이름이 헷갈려요. / 문법이 헷갈려요.": "Імена плутаються. / Граматика плутається.",
    "월요일을 화요일로 착각했어요.": "Я переплутав понеділок із вівторком.",
    "주소를 잘못 썼어요.": "Я неправильно написав адресу.",
    "지갑을 가지고 가세요.": "Візьміть із собою гаманець (коли йдете).",
    "핸드폰을 집에 두고 왔어요.": "Я залишив телефон удома й прийшов сюди.",
    "책을 도서관에 두고 갔어요.": "Я залишив книгу в бібліотеці й пішов.",
    "나쁜 습관은 하루아침에 고치기 어려워요.": "Погану звичку важко виправити за один день.",
    "시작이 반이니까 오늘부터 운동을 시작해 봐요.": "Початок — половина справи, тож почніть займатися спортом уже сьогодні.",
    "주문한 옷이 오늘 택배로 도착했어요.": "Замовлений одяг сьогодні привіз кур'єр.",
    "5만 원 이상 구매하면 배송비가 무료예요.": "При покупці від 50 000 вон доставка безкоштовна.",
    "고향 음식이 정말 그리워요.": "Я дуже сумую за їжею з батьківщини.",
    "가족들이 보고 싶고 그리워요.": "Я дуже сумую за сім'єю.",
    "오늘 점심에 밥을 먹어요.": "Сьогодні на обід я їм (рис / їжу).",
    "아침 여덟 시에 일어나요.": "Я встаю о восьмій годині ранку.",
    "밖에 비가 오니까 우산을 쓰고 나가세요.": "Надворі йде дощ, тому виходьте під парасолькою.",
    "제 직업은 고등학교 교사입니다.": "Моя професія — вчитель старшої школи."
  };

  function getExTrans(w) {
    if (state.lang === "en") return w.exEn || w.exRu;
    if (state.lang === "uk") return (window.EX_UK && window.EX_UK[w.id]) || w.exUk || w.exRu;
    if (state.lang === "ko") return "";
    return w.exRu || w.exEn;
  }
  function getLessonTitleTrans(l) {
    if (state.lang === "ru") return l.titleRu;
    if (state.lang === "uk") return l.titleUk;
    if (state.lang === "en") return l.titleEn;
    return `${l.words.length}단어`;
  }
  function getCatLabel(cat) {
    if (state.lang === "ko") return cat.ko;
    return `${cat[state.lang] || cat.ru}`;
  }

  function cleanForTTS(text) {
    return text
      .replace(/\.\.\.|…/g, "")
      .replace(/\([^)]*\)/g, "")
      .replace(/\//g, ", ")
      .replace(/\s+/g, " ")
      .trim();
  }

  let currentAudio = null;

  function stopAudio() {
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (_) {}
      currentAudio = null;
    }
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  function speakKoreanFallback(text) {
    if (!("speechSynthesis" in window) || !text) return;
    const utter = new SpeechSynthesisUtterance(cleanForTTS(text));
    utter.lang = "ko-KR";
    utter.rate = state.ttsRate;
    const voices = window.speechSynthesis.getVoices();
    const koVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith("ko"));
    if (koVoice) utter.voice = koVoice;
    window.speechSynthesis.speak(utter);
  }

  function playAudio(audioKey, fallbackText) {
    stopAudio();
    if (!audioKey) {
      speakKoreanFallback(fallbackText);
      return;
    }
    const audio = new Audio(`audio/${audioKey}.mp3`);
    audio.playbackRate = state.ttsRate;
    currentAudio = audio;
    audio.onerror = () => {
      if (currentAudio === audio) {
        currentAudio = null;
        speakKoreanFallback(fallbackText);
      }
    };
    const p = audio.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        if (currentAudio === audio) {
          currentAudio = null;
          speakKoreanFallback(fallbackText);
        }
      });
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function emojiToCodepoint(emoji) {
    return Array.from(String(emoji || "📘"))
      .map(ch => ch.codePointAt(0).toString(16))
      .filter(cp => cp !== "fe0f")
      .join("-");
  }

  function renderWordVisual(w, cls) {
    const emoji = (window.WORD_EMOJI && window.WORD_EMOJI[w.id]) || "📘";
    const cp = emojiToCodepoint(emoji);
    const primaryUrl = `https://cdn.jsdelivr.net/npm/@lobehub/fluent-emoji-3d@latest/assets/${cp}.webp`;
    const fallbackUrl = `https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.1.2/img/apple/64/${cp}.png`;
    return `
      <span class="${cls}" aria-hidden="true">
        <img src="${primaryUrl}" alt="" loading="lazy" decoding="async"
          onerror="if(!this.dataset.f){this.dataset.f='1';this.src='${fallbackUrl}';}else{this.parentElement.classList.add('fb');}" />
        <span class="emoji-fb">${escapeHtml(emoji)}</span>
      </span>
    `;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.setAttribute("lang", state.lang);
    const icon = state.theme === "dark" ? "☀️" : "🌙";
    document.getElementById("themeBtn").textContent = icon;
    const hubTheme = document.getElementById("hubThemeBtn");
    if (hubTheme) hubTheme.textContent = icon;
    document.getElementById("speedBtn").textContent = `🔊 ${state.ttsRate.toFixed(1)}x`;
  }

  function renderLangDropdownInto(btnId, menuId) {
    const btn = document.getElementById(btnId);
    const menu = document.getElementById(menuId);
    if (!btn || !menu) return;
    const cur = LANG_META.find(m => m.code === state.lang) || LANG_META[0];
    btn.innerHTML = `${FLAGS[cur.code]} <span>${cur.label}</span> ▾`;
    menu.innerHTML = LANG_META.map(m => `
      <button class="lang-opt ${m.code === state.lang ? "active" : ""}" data-lang="${m.code}">
        ${FLAGS[m.code]} <span>${m.label}</span>
      </button>
    `).join("");
    menu.querySelectorAll(".lang-opt").forEach(el => {
      el.addEventListener("click", () => {
        state.lang = el.dataset.lang;
        saveStore();
        menu.classList.remove("open");
        renderAll();
      });
    });
  }

  function renderLangDropdown() {
    renderLangDropdownInto("langBtn", "langMenu");
    renderLangDropdownInto("hubLangBtn", "hubLangMenu");
  }

  function openCourse(courseId) {
    state.courseId = courseId;
    state.sidebarMode = "lessons";
    state.tab = "study";
    state.catFilter = "all";
    state.statusFilter = "all";
    state.search = "";
    state.fcIndex = 0;
    state.fcFlipped = false;
    state.fcDeck = [];
    state.quizDeck = [];
    state.writingWordIds = [];
    if (window.location.hash !== `#${courseId}`) {
      history.pushState(null, "", `#${courseId}`);
    }
    renderAll();
  }

  function openHub() {
    stopAudio();
    state.courseId = null;
    if (window.location.hash) {
      history.pushState(null, "", window.location.pathname + window.location.search);
    }
    renderAll();
  }

  function renderHub() {
    const ui = t();
    document.getElementById("hubBrand").textContent = ui.brand;
    document.getElementById("hubEyebrow").textContent = ui.hubEyebrow;
    document.getElementById("hubTitle").textContent = ui.hubTitle;
    document.getElementById("hubDesc").textContent = ui.hubDesc;

    const grid = document.getElementById("courseGrid");
    grid.innerHTML = COURSES.map(c => {
      const words = (COURSE_DATA[c.id] || []).flatMap(l => l.words);
      const total = words.length;
      const done = words.filter(w => state.mastered.has(w.id)).length;
      const statusLabel = c.status === "live" ? ui.statusLive : c.status === "external" ? ui.statusLive : ui.statusSoon;
      const statusClass = c.status === "soon" ? "" : "live";
      const footLeft = c.status === "live"
        ? `${done} / ${total} ${ui.wordsUnit}`
        : c.status === "external"
          ? (c.footNote ? (c.footNote[state.lang] || c.footNote.ru) : "ness-96.github.io/TOPIK2")
          : ui.statusSoon;
      const footRight = c.status === "live"
        ? `<span class="course-arrow">${ui.openCourse}</span>`
        : c.status === "external"
          ? `<span class="course-arrow">${ui.statusExternal}</span>`
          : "";

      const inner = `
        <div class="course-card-top">
          <span class="course-badge ${c.badgeClass}">${escapeHtml(c.badge[state.lang] || c.badge.ru)}</span>
          <span class="course-status ${statusClass}">${escapeHtml(statusLabel)}</span>
        </div>
        <div class="course-title">${escapeHtml(c.titleKo)}</div>
        <div class="course-sub">${escapeHtml(c.sub[state.lang] || c.sub.ru)}</div>
        <div class="course-desc">${escapeHtml(c.desc[state.lang] || c.desc.ru)}</div>
        ${c.status === "live" ? `
          <div class="progress-track">
            <div class="progress-fill" style="width:${total ? Math.round((done / total) * 100) : 0}%"></div>
          </div>
        ` : ""}
        <div class="course-foot">
          <span>${escapeHtml(footLeft)}</span>
          ${footRight}
        </div>
      `;

      if (c.status === "external") {
        return `<a class="course-card" href="${c.url}">${inner}</a>`;
      }
      if (c.status === "soon") {
        return `<div class="course-card disabled">${inner}</div>`;
      }
      return `<button class="course-card" data-course="${c.id}">${inner}</button>`;
    }).join("");

    grid.querySelectorAll("button[data-course]").forEach(btn => {
      btn.addEventListener("click", () => openCourse(btn.dataset.course));
    });
  }

  function renderSidebar() {
    const ui = t();
    const meta = currentCourseMeta();
    const lessons = currentLessons();
    document.getElementById("backToHubBtn").textContent = ui.backToHub;
    document.getElementById("brandBadge").textContent = meta.titleKo;
    document.getElementById("brandTitle").textContent = meta.sub[state.lang] || meta.sub.ru;
    document.getElementById("overallLabel").textContent = ui.overall;

    const total = allWords().length;
    const masteredCount = allWords().filter(w => state.mastered.has(w.id)).length;
    document.getElementById("overallCount").textContent = `${masteredCount} / ${total}`;
    document.getElementById("overallFill").style.width = total ? `${Math.round((masteredCount / total) * 100)}%` : "0%";

    const modeAllBtn = document.getElementById("modeAllBtn");
    const modeStarBtn = document.getElementById("modeStarBtn");
    modeAllBtn.textContent = ui.allLessons;
    const courseStarCount = allWords().filter(w => state.starred.has(w.id)).length;
    modeStarBtn.textContent = `★ ${ui.bookmarks} (${courseStarCount})`;
    modeAllBtn.classList.toggle("active", state.sidebarMode === "lessons");
    modeStarBtn.classList.toggle("active", state.sidebarMode === "starred");

    const curId = currentLessonId();
    const list = document.getElementById("lessonList");
    list.innerHTML = lessons.map(l => {
      const done = l.words.filter(w => state.mastered.has(w.id)).length;
      const hasWords = l.words.length > 0;
      const isComplete = hasWords && done === l.words.length;
      const isActive = state.sidebarMode === "lessons" && curId === l.id;
      const numLabel = state.lang === "ko" ? `${l.id}과` : `${ui.lessonPrefix} ${l.id}`;
      const pillText = hasWords ? `${done}/${l.words.length}` : "문법";
      return `
        <button class="lesson-item ${isActive ? "active" : ""}" data-lesson="${l.id}">
          <div class="lesson-meta">
            <span class="lesson-num">${numLabel}</span>
            <span class="lesson-title">${escapeHtml(l.titleKo)}</span>
            <span class="lesson-sub">${escapeHtml(getLessonTitleTrans(l))}</span>
          </div>
          <span class="lesson-pill ${isComplete ? "done" : ""}">${pillText}</span>
        </button>
      `;
    }).join("");

    list.querySelectorAll(".lesson-item").forEach(btn => {
      btn.addEventListener("click", () => {
        state.sidebarMode = "lessons";
        state.lessonByCourse[state.courseId] = Number(btn.dataset.lesson);
        state.catFilter = "all";
        state.search = "";
        state.fcIndex = 0;
        state.fcFlipped = false;
        state.fcDeck = [];
        state.quizDeck = [];
        state.writingWordIds = [];
        state.readingShowTrans = false;
        state.readingPop = null;
        state.readingAnswers = {};
        state.scrambleIdx = 0;
        state.scramblePicked = [];
        state.scrambleChecked = null;
        state.listenDeck = [];
        state.dialogueAns = null;
        state.nuanceAns = {};
        saveStore();
        closeDrawer();
        renderAll();
      });
    });
  }

  function renderTopbar() {
    const ui = t();
    const titleEl = document.getElementById("lessonTitle");
    const subEl = document.getElementById("lessonSubtitle");

    if (state.sidebarMode === "starred") {
      titleEl.textContent = `★ ${ui.bookmarks}`;
      subEl.textContent = `${activeWords().length} ${ui.wordsUnit}`;
    } else {
      const l = currentLesson();
      titleEl.textContent = `${l.id}과. ${l.titleKo}`;
      const done = l.words.filter(w => state.mastered.has(w.id)).length;
      subEl.textContent = `${getLessonTitleTrans(l)} · ${done}/${l.words.length} ${ui.wordsUnit}`;
    }

    document.getElementById("tabStudy").textContent = ui.tabs.study;
    document.getElementById("tabFlashcard").textContent = ui.tabs.flashcard;
    document.getElementById("tabQuiz").textContent = ui.tabs.quiz;
    const tabReadingEl = document.getElementById("tabReading");
    const tabPracticeEl = document.getElementById("tabPractice");
    const hasReading = Boolean(window.COURSE_READINGS && window.COURSE_READINGS[state.courseId]);
    if (tabReadingEl) {
      tabReadingEl.textContent = ui.tabs.reading;
      tabReadingEl.style.display = hasReading ? "" : "none";
      if (!hasReading && state.tab === "reading") state.tab = "study";
    }
    if (tabPracticeEl) tabPracticeEl.textContent = ui.tabs.practice;
    document.getElementById("tabWriting").textContent = ui.tabs.writing;

    document.querySelectorAll(".tab-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.tab === state.tab);
    });
  }

  // ==================== STUDY TAB ====================
  function renderStudy(container) {
    const ui = t();
    const isStarMode = state.sidebarMode === "starred";
    const lesson = currentLesson();
    const words = activeWords();

    let html = "";

    // Grammar & Notes panel (only in lesson view)
    if (!isStarMode) {
      const grammarCards = (lesson.grammar || []).map(g => `
        <div class="grammar-card">
          <div class="grammar-form">${escapeHtml(g.form)}</div>
          <div class="grammar-desc">${escapeHtml(g[state.lang] || g.ru)}</div>
          <div class="grammar-ex">💬 ${escapeHtml(g.ex)}</div>
        </div>
      `).join("");

      const notesHtml = (lesson.notes || []).map(n => `
        <div class="note-box">
          <div class="note-title">💡 ${escapeHtml(state.lang === "ko" ? n.titleKo : (n["title" + state.lang.charAt(0).toUpperCase() + state.lang.slice(1)] || n.titleRu))}</div>
          ${n.points.map(p => `<div class="note-point"><strong>${escapeHtml(p.label)}</strong>: ${escapeHtml(p[state.lang] || p.ru)}</div>`).join("")}
          ${n.examples && n.examples.length ? `
            <div class="note-examples">
              ${n.examples.map(ex => {
                const tr = state.lang === "en" ? ex.en : state.lang === "uk" ? (NOTE_EX_UK[ex.ko] || ex.uk || ex.ru) : state.lang === "ko" ? "" : ex.ru;
                return `<div><span class="note-ex-ko">• ${escapeHtml(ex.ko)}</span>${tr ? ` <span class="note-ex-tr">— ${escapeHtml(tr)}</span>` : ""}</div>`;
              }).join("")}
            </div>
          ` : ""}
        </div>
      `).join("");

      html += `
        <section class="info-panel">
          <button class="info-panel-header" id="toggleGrammarBtn">
            <span>📘 ${ui.grammarTitle} (${lesson.grammar.length}${lesson.notes.length ? " + Note" : ""})</span>
            <span>${state.grammarOpen ? "▲" : "▼"}</span>
          </button>
          <div class="info-panel-body ${state.grammarOpen ? "" : "collapsed"}" id="grammarBody">
            <div class="grammar-grid">${grammarCards}</div>
            ${notesHtml}
          </div>
        </section>
      `;
    }

    // Toolbar
    html += `
      <div class="toolbar">
        <div class="search-box">
          <span class="search-icon">🔍</span>
          <input type="text" class="search-input" id="studySearch" value="${escapeHtml(state.search)}" placeholder="${escapeHtml(ui.searchPh)}" />
        </div>
        <button class="btn" id="toggleTransBtn">${state.hideTrans ? ui.showTrans : ui.hideTrans}</button>
      </div>
    `;

    // Status chips
    html += `
      <div class="chip-row" id="statusChips">
        ${[
          ["all", ui.statusAll],
          ["unmastered", ui.statusUnmastered],
          ["mastered", ui.statusMastered],
          ["starred", `★ ${ui.statusStarred}`]
        ].map(([k, label]) => `<button class="chip ${state.statusFilter === k ? "active" : ""}" data-status="${k}">${label}</button>`).join("")}
      </div>
    `;

    // Category chips (only in lesson view)
    if (!isStarMode && lesson.categories && lesson.categories.length > 1) {
      html += `
        <div class="chip-row" id="catChips">
          <button class="chip ${state.catFilter === "all" ? "active" : ""}" data-cat="all">${ui.allCat}</button>
          ${lesson.categories.map((c, idx) => `
            <button class="chip ${state.catFilter === c.id ? "active" : ""}" data-cat="${c.id}">${idx + 1}. ${escapeHtml(getCatLabel(c))}</button>
          `).join("")}
        </div>
      `;
    }

    html += `<div id="wordListContainer"></div>`;
    container.innerHTML = html;

    // Bind grammar toggle
    const gBtn = document.getElementById("toggleGrammarBtn");
    if (gBtn) {
      gBtn.addEventListener("click", () => {
        state.grammarOpen = !state.grammarOpen;
        document.getElementById("grammarBody").classList.toggle("collapsed", !state.grammarOpen);
        gBtn.lastElementChild.textContent = state.grammarOpen ? "▲" : "▼";
      });
    }

    // Bind search with Korean IME composition guard
    const searchInput = document.getElementById("studySearch");
    let composing = false;
    searchInput.addEventListener("compositionstart", () => { composing = true; });
    searchInput.addEventListener("compositionend", () => {
      composing = false;
      state.search = searchInput.value;
      renderWordList();
    });
    searchInput.addEventListener("input", () => {
      if (composing) return;
      state.search = searchInput.value;
      renderWordList();
    });

    document.getElementById("toggleTransBtn").addEventListener("click", () => {
      state.hideTrans = !state.hideTrans;
      document.getElementById("toggleTransBtn").textContent = state.hideTrans ? ui.showTrans : ui.hideTrans;
      renderWordList();
    });

    document.querySelectorAll("#statusChips .chip").forEach(btn => {
      btn.addEventListener("click", () => {
        state.statusFilter = btn.dataset.status;
        document.querySelectorAll("#statusChips .chip").forEach(c => c.classList.toggle("active", c === btn));
        renderWordList();
      });
    });

    document.querySelectorAll("#catChips .chip").forEach(btn => {
      btn.addEventListener("click", () => {
        state.catFilter = btn.dataset.cat;
        document.querySelectorAll("#catChips .chip").forEach(c => c.classList.toggle("active", c === btn));
        renderWordList();
      });
    });

    renderWordList();
  }

  function renderWordCard(w) {
    const isMastered = state.mastered.has(w.id);
    const isStarred = state.starred.has(w.id);
    const meaning = getMeaning(w);
    const exTrans = getExTrans(w);

    return `
      <article class="word-card ${isMastered ? "mastered" : ""}" data-id="${w.id}">
        <div class="word-top">
          <div class="word-main">
            ${renderWordVisual(w, "word-visual")}
            <div class="word-title-wrap">
              <span class="word-ko">${escapeHtml(w.word)}</span>
              <span class="pos-badge">${escapeHtml(w.pos)}</span>
            </div>
          </div>
          <div class="card-btns">
            <button class="mini-btn tts-word-btn" data-audio="${w.id}_w" data-text="${escapeHtml(w.word)}" title="Listen">🔊</button>
            <button class="mini-btn star-btn ${isStarred ? "starred" : ""}" data-id="${w.id}" title="Star">★</button>
            <button class="mini-btn check-btn ${isMastered ? "checked" : ""}" data-id="${w.id}" title="Mastered">✓</button>
          </div>
        </div>
        ${state.hideTrans ? "" : `
          <div class="word-meaning">${escapeHtml(meaning)}</div>
          ${state.lang !== "ko" ? `<div class="word-ko-def">${escapeHtml(w.ko)}</div>` : ""}
        `}
        <div class="example-box">
          <div class="example-ko-row">
            <div class="example-ko">${escapeHtml(w.ex)}</div>
            <button class="ex-tts-btn" data-audio="${w.id}_ex" data-text="${escapeHtml(w.ex)}" title="Listen to example">🔊</button>
          </div>
          ${(!state.hideTrans && exTrans) ? `<div class="example-tr">${escapeHtml(exTrans)}</div>` : ""}
        </div>
      </article>
    `;
  }

  function renderWordList() {
    const ui = t();
    const box = document.getElementById("wordListContainer");
    if (!box) return;

    const isStarMode = state.sidebarMode === "starred";
    const lesson = currentLesson();
    const q = state.search.trim().toLowerCase();

    const filtered = activeWords().filter(w => {
      if (!isStarMode && state.catFilter !== "all" && w.cat !== state.catFilter) return false;
      if (state.statusFilter === "mastered" && !state.mastered.has(w.id)) return false;
      if (state.statusFilter === "unmastered" && state.mastered.has(w.id)) return false;
      if (state.statusFilter === "starred" && !state.starred.has(w.id)) return false;
      if (q) {
        const hay = `${w.word} ${w.ko} ${w.ru} ${w.uk} ${w.en} ${w.ex}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      const msg = isStarMode && !activeWords().length
        ? ui.emptyStars
        : (!isStarMode && activeWords().length === 0 ? ui.noVocabYet : ui.emptyWords);
      box.innerHTML = `<div class="empty-state">${msg}</div>`;
      return;
    }

    if (!isStarMode && state.catFilter === "all" && !q) {
      box.innerHTML = lesson.categories.map((cat, idx) => {
        const catWords = filtered.filter(w => w.cat === cat.id);
        if (!catWords.length) return "";
        return `
          <section class="cat-section">
            <div class="cat-header">
              <h2>${idx + 1}. ${escapeHtml(getCatLabel(cat))}</h2>
              ${state.lang !== "ko" ? `<span>${escapeHtml(cat.ko)}</span>` : ""}
            </div>
            <div class="word-grid">${catWords.map(renderWordCard).join("")}</div>
          </section>
        `;
      }).join("");
    } else {
      box.innerHTML = `<div class="word-grid">${filtered.map(renderWordCard).join("")}</div>`;
    }

    box.querySelectorAll(".tts-word-btn, .ex-tts-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        playAudio(btn.dataset.audio, btn.dataset.text);
      });
    });

    box.querySelectorAll(".star-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        if (state.starred.has(id)) state.starred.delete(id);
        else state.starred.add(id);
        saveStore();
        renderSidebar();
        renderWordList();
      });
    });

    box.querySelectorAll(".check-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        if (state.mastered.has(id)) state.mastered.delete(id);
        else state.mastered.add(id);
        saveStore();
        renderSidebar();
        renderTopbar();
        renderWordList();
      });
    });
  }

  // ==================== FLASHCARD TAB ====================
  function buildFlashcardDeck() {
    let list = activeWords();
    if (state.fcUnmasteredOnly) {
      list = list.filter(w => !state.mastered.has(w.id));
    }
    state.fcDeck = list.slice();
    if (state.fcIndex >= state.fcDeck.length) state.fcIndex = 0;
  }

  function renderFlashcard(container) {
    const ui = t();
    if (!state.fcDeck.length) buildFlashcardDeck();

    if (!state.fcDeck.length) {
      container.innerHTML = `
        <div class="fc-wrap">
          <div class="fc-controls">
            <button class="chip ${state.fcUnmasteredOnly ? "active" : ""}" id="fcFilterBtn">${ui.fcUnmasteredOnly}</button>
          </div>
          <div class="empty-state" style="width:100%">${ui.emptyWords}</div>
        </div>
      `;
      document.getElementById("fcFilterBtn").addEventListener("click", () => {
        state.fcUnmasteredOnly = !state.fcUnmasteredOnly;
        state.fcDeck = [];
        renderFlashcard(container);
      });
      return;
    }

    const w = state.fcDeck[state.fcIndex];
    const isMastered = state.mastered.has(w.id);

    container.innerHTML = `
      <div class="fc-wrap">
        <div class="fc-controls">
          <span style="font-weight:700;color:var(--text-muted)">${state.fcIndex + 1} / ${state.fcDeck.length}</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="chip ${state.fcUnmasteredOnly ? "active" : ""}" id="fcFilterBtn">${ui.fcUnmasteredOnly}</button>
            <button class="chip" id="fcShuffleBtn">🔀 ${ui.fcShuffle}</button>
          </div>
        </div>

        <div class="fc-stage" id="fcStage">
          <div class="fc-card ${state.fcFlipped ? "flipped" : ""}" id="fcCard">
            <div class="fc-face fc-front">
              <span class="pos-badge">${escapeHtml(w.pos)}</span>
              <div class="fc-word">${escapeHtml(w.word)}</div>
              <button class="btn" id="fcSpeakWord">🔊</button>
              <div class="fc-hint">${ui.fcFlipHint}</div>
            </div>
            <div class="fc-face fc-back">
              ${renderWordVisual(w, "fc-visual")}
              <div class="fc-meaning">${escapeHtml(getMeaning(w))}</div>
              ${state.lang !== "ko" ? `<div class="word-ko-def">${escapeHtml(w.ko)}</div>` : ""}
              <div class="fc-ex">
                <div>${escapeHtml(w.ex)}</div>
                ${getExTrans(w) ? `<div class="fc-ex-tr">${escapeHtml(getExTrans(w))}</div>` : ""}
              </div>
              <button class="btn" id="fcSpeakEx">🔊 Example</button>
            </div>
          </div>
        </div>

        <div class="fc-nav">
          <button class="btn" id="fcPrevBtn">${ui.fcPrev}</button>
          <button class="btn ${isMastered ? "btn-success" : ""}" id="fcMasterBtn">${isMastered ? ui.fcStudyAgain : ui.fcKnow}</button>
          <button class="btn btn-primary" id="fcNextBtn">${ui.fcNext}</button>
        </div>
      </div>
    `;

    document.getElementById("fcStage").addEventListener("click", () => {
      state.fcFlipped = !state.fcFlipped;
      document.getElementById("fcCard").classList.toggle("flipped", state.fcFlipped);
    });
    document.getElementById("fcSpeakWord").addEventListener("click", (e) => {
      e.stopPropagation();
      playAudio(`${w.id}_w`, w.word);
    });
    document.getElementById("fcSpeakEx").addEventListener("click", (e) => {
      e.stopPropagation();
      playAudio(`${w.id}_ex`, w.ex);
    });
    document.getElementById("fcPrevBtn").addEventListener("click", () => {
      state.fcIndex = (state.fcIndex - 1 + state.fcDeck.length) % state.fcDeck.length;
      state.fcFlipped = false;
      renderFlashcard(container);
    });
    document.getElementById("fcNextBtn").addEventListener("click", () => {
      state.fcIndex = (state.fcIndex + 1) % state.fcDeck.length;
      state.fcFlipped = false;
      renderFlashcard(container);
    });
    document.getElementById("fcMasterBtn").addEventListener("click", () => {
      if (state.mastered.has(w.id)) state.mastered.delete(w.id);
      else state.mastered.add(w.id);
      saveStore();
      renderSidebar();
      renderTopbar();
      if (state.fcIndex < state.fcDeck.length - 1) state.fcIndex++;
      state.fcFlipped = false;
      renderFlashcard(container);
    });
    document.getElementById("fcShuffleBtn").addEventListener("click", () => {
      state.fcDeck = shuffle(state.fcDeck);
      state.fcIndex = 0;
      state.fcFlipped = false;
      renderFlashcard(container);
    });
    document.getElementById("fcFilterBtn").addEventListener("click", () => {
      state.fcUnmasteredOnly = !state.fcUnmasteredOnly;
      state.fcIndex = 0;
      state.fcFlipped = false;
      state.fcDeck = [];
      renderFlashcard(container);
    });
  }

  // ==================== QUIZ TAB ====================
  function startQuiz(mode) {
    state.quizMode = mode || state.quizMode;
    const pool = activeWords();
    state.quizDeck = shuffle(pool).slice(0, Math.min(10, pool.length));
    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
    state.quizWrong = [];
  }

  function makeBlankSentence(w) {
    const clean = w.word
      .replace(/^\.\.\.(에|을\/를)\s*/, "")
      .replace(/^\(…[^)]*\)\s*/, "")
      .replace(/\([^)]*\)/g, "")
      .split("/")[0]
      .trim();
    const stem = clean.endsWith("다") && clean.length > 2 ? clean.slice(0, -1) : clean;
    if (stem && w.ex.includes(stem)) {
      return w.ex.replace(new RegExp(stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[가-힣]*"), "[ _____ ]");
    }
    return w.ex + "  ([ _____ ])";
  }

  function renderQuiz(container) {
    const ui = t();
    if (!state.quizDeck.length) startQuiz(state.quizMode);

    const modeBar = `
      <div class="quiz-mode-bar">
        <button class="chip ${state.quizMode === "meaning" ? "active" : ""}" data-qmode="meaning">${ui.quizMeaning}</button>
        <button class="chip ${state.quizMode === "blank" ? "active" : ""}" data-qmode="blank">${ui.quizBlank}</button>
        <button class="chip ${state.quizMode === "typing" ? "active" : ""}" data-qmode="typing">${ui.quizTyping}</button>
      </div>
    `;

    if (!state.quizDeck.length) {
      container.innerHTML = `${modeBar}<div class="empty-state">${ui.emptyWords}</div>`;
      return;
    }

    // Finished screen
    if (state.quizIndex >= state.quizDeck.length) {
      const pct = Math.round((state.quizScore / state.quizDeck.length) * 100);
      container.innerHTML = `
        ${modeBar}
        <div class="quiz-card" style="text-align:center">
          <h2 style="font-size:24px;margin-bottom:8px">${ui.quizScore}: ${state.quizScore} / ${state.quizDeck.length} (${pct}%)</h2>
          ${state.quizWrong.length === 0
            ? `<p style="color:var(--success);font-weight:700;margin:14px 0">🎉 ${ui.quizPerfect}</p>`
            : `
              <div style="text-align:left;margin:18px 0">
                <h3 style="font-size:14px;color:var(--danger);margin-bottom:10px">${ui.quizWrongTitle}</h3>
                <div style="display:grid;gap:8px">
                  ${state.quizWrong.map(w => `
                    <div style="padding:10px 12px;border-radius:10px;background:var(--surface-soft)">
                      <strong style="font-family:var(--font-ko)">${escapeHtml(w.word)}</strong> — ${escapeHtml(getMeaning(w))}
                      <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;font-family:var(--font-ko)">${escapeHtml(w.ex)}</div>
                    </div>
                  `).join("")}
                </div>
              </div>
            `}
          <button class="btn btn-primary" id="quizRestartBtn">${ui.quizRestart}</button>
        </div>
      `;
      bindQuizModeBar(container);
      document.getElementById("quizRestartBtn").addEventListener("click", () => {
        startQuiz(state.quizMode);
        renderQuiz(container);
      });
      return;
    }

    const qWord = state.quizDeck[state.quizIndex];
    const allPool = allWords().filter(w => w.id !== qWord.id);
    const distractors = shuffle(allPool).slice(0, 3);
    const options = shuffle([qWord, ...distractors]);

    let promptHtml = "";
    let answerAreaHtml = "";

    if (state.quizMode === "meaning") {
      promptHtml = `
        <div class="quiz-q-word">${escapeHtml(qWord.word)} <button class="ex-tts-btn" id="quizSpeakBtn">🔊</button></div>
        <div class="quiz-q-sub">${escapeHtml(qWord.pos)}</div>
      `;
      answerAreaHtml = `
        <div class="quiz-options">
          ${options.map(opt => `<button class="quiz-opt" data-id="${opt.id}">${escapeHtml(getMeaning(opt))}</button>`).join("")}
        </div>
      `;
    } else if (state.quizMode === "blank") {
      promptHtml = `
        <div class="quiz-q-word" style="font-size:18px;line-height:1.6">${escapeHtml(makeBlankSentence(qWord))}</div>
        <div class="quiz-q-sub">💡 ${escapeHtml(getMeaning(qWord))}</div>
      `;
      answerAreaHtml = `
        <div class="quiz-options">
          ${options.map(opt => `<button class="quiz-opt" style="font-family:var(--font-ko)" data-id="${opt.id}">${escapeHtml(opt.word)}</button>`).join("")}
        </div>
      `;
    } else {
      promptHtml = `
        <div class="quiz-q-word" style="font-size:20px">${escapeHtml(getMeaning(qWord))}</div>
        <div class="quiz-q-sub">${escapeHtml(qWord.pos)} · <button class="btn" id="quizSpeakBtn" style="padding:4px 10px;font-size:12px">🔊 Listen</button></div>
      `;
      answerAreaHtml = `
        <div class="typing-row">
          <input type="text" class="typing-input" id="quizTypingInput" placeholder="${escapeHtml(ui.quizTypePh)}" autocomplete="off" />
          <button class="btn btn-primary" id="quizCheckBtn">${ui.quizCheck}</button>
        </div>
      `;
    }

    container.innerHTML = `
      ${modeBar}
      <div class="quiz-card">
        <div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--text-muted);margin-bottom:12px;font-weight:700">
          <span>Q ${state.quizIndex + 1} / ${state.quizDeck.length}</span>
          <span>${ui.quizScore}: ${state.quizScore}</span>
        </div>
        <div class="quiz-prompt">${promptHtml}</div>
        ${answerAreaHtml}
        <div id="quizFeedback" style="margin-top:14px"></div>
      </div>
    `;

    bindQuizModeBar(container);
    const speakBtn = document.getElementById("quizSpeakBtn");
    if (speakBtn) speakBtn.addEventListener("click", () => playAudio(`${qWord.id}_w`, qWord.word));

    function showFeedback(isRight) {
      state.quizAnswered = true;
      if (isRight) state.quizScore++;
      else { state.quizWrong.push(qWord); recordWrongWord(qWord.id); }

      const fb = document.getElementById("quizFeedback");
      fb.innerHTML = `
        <div style="padding:12px 14px;border-radius:10px;background:${isRight ? "var(--success-soft)" : "var(--danger-soft)"};margin-bottom:12px">
          <strong style="color:${isRight ? "var(--success)" : "var(--danger)"}">${isRight ? "✓ Correct!" : `✕ ${escapeHtml(qWord.word)}`}</strong>
          <div style="font-family:var(--font-ko);font-size:13.5px;margin-top:5px">${escapeHtml(qWord.ex)}</div>
          ${getExTrans(qWord) ? `<div style="font-size:12.5px;color:var(--text-muted)">${escapeHtml(getExTrans(qWord))}</div>` : ""}
        </div>
        <button class="btn btn-primary" id="quizNextBtn">${ui.quizNext}</button>
      `;
      document.getElementById("quizNextBtn").addEventListener("click", () => {
        state.quizIndex++;
        state.quizAnswered = false;
        renderQuiz(container);
      });
    }

    if (state.quizMode === "typing") {
      const inp = document.getElementById("quizTypingInput");
      const checkBtn = document.getElementById("quizCheckBtn");
      inp.focus();
      const submit = () => {
        if (state.quizAnswered) return;
        const norm = s => s.replace(/\([^)]*\)|\.\.\.|…|\s+/g, "").toLowerCase();
        const userVal = norm(inp.value);
        const targets = qWord.word.split("/").map(norm);
        const isRight = userVal.length > 0 && targets.some(tg => tg === userVal);
        inp.disabled = true;
        checkBtn.disabled = true;
        showFeedback(isRight);
      };
      checkBtn.addEventListener("click", submit);
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") submit(); });
    } else {
      container.querySelectorAll(".quiz-opt").forEach(btn => {
        btn.addEventListener("click", () => {
          if (state.quizAnswered) return;
          const isRight = btn.dataset.id === qWord.id;
          container.querySelectorAll(".quiz-opt").forEach(o => {
            o.disabled = true;
            if (o.dataset.id === qWord.id) o.classList.add("correct");
            else if (o === btn && !isRight) o.classList.add("wrong");
          });
          showFeedback(isRight);
        });
      });
    }
  }

  function bindQuizModeBar(container) {
    container.querySelectorAll("[data-qmode]").forEach(btn => {
      btn.addEventListener("click", () => {
        startQuiz(btn.dataset.qmode);
        renderQuiz(container);
      });
    });
  }

  // ==================== WRITING TAB ====================
  function renderWriting(container) {
    const ui = t();
    const pool = activeWords();
    if (!pool.length) {
      container.innerHTML = `<div class="empty-state">${ui.emptyWords}</div>`;
      return;
    }

    if (!state.writingWordIds.length) {
      state.writingWordIds = shuffle(pool).slice(0, Math.min(5, pool.length)).map(w => w.id);
    }
    const picked = state.writingWordIds.map(id => pool.find(w => w.id === id)).filter(Boolean);

    container.innerHTML = `
      <div class="writing-list">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <p style="font-size:13.5px;color:var(--text-muted)">${ui.writingIntro}</p>
          <button class="btn" id="writingRefreshBtn">🎲 ${ui.writingRefresh}</button>
        </div>
        ${picked.map(w => `
          <div class="writing-item">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <div>
                <strong style="font-family:var(--font-ko);font-size:17px">${escapeHtml(w.word)}</strong>
                <span class="pos-badge" style="margin-left:6px">${escapeHtml(w.pos)}</span>
                <span style="margin-left:8px;color:var(--primary);font-weight:700;font-size:14px">${escapeHtml(getMeaning(w))}</span>
              </div>
              <span class="save-ind" id="save_${w.id}" style="font-size:11.5px;color:var(--success);opacity:0;transition:opacity .2s">✓ ${ui.saved}</span>
            </div>
            <textarea class="writing-textarea" data-id="${w.id}" placeholder="${escapeHtml(ui.writingPh)}">${escapeHtml(state.writing[w.id] || "")}</textarea>
            <details style="margin-top:8px;font-size:12.5px;color:var(--text-muted)">
              <summary style="cursor:pointer;font-weight:600">${ui.writingRef}</summary>
              <div style="margin-top:6px;font-family:var(--font-ko);color:var(--text)">${escapeHtml(w.ex)}</div>
              ${getExTrans(w) ? `<div>${escapeHtml(getExTrans(w))}</div>` : ""}
            </details>
          </div>
        `).join("")}
      </div>
    `;

    document.getElementById("writingRefreshBtn").addEventListener("click", () => {
      state.writingWordIds = shuffle(pool).slice(0, Math.min(5, pool.length)).map(w => w.id);
      renderWriting(container);
    });

    container.querySelectorAll(".writing-textarea").forEach(ta => {
      ta.addEventListener("input", () => {
        const id = ta.dataset.id;
        state.writing[id] = ta.value;
        saveStore();
        const ind = document.getElementById(`save_${id}`);
        if (ind) {
          ind.style.opacity = "1";
          clearTimeout(ind._timer);
          ind._timer = setTimeout(() => { ind.style.opacity = "0"; }, 1200);
        }
      });
    });
  }

  // ==================== MINI READING TAB ====================
  const PRACTICE_UI = {
    ru: {
      listenAll: "🔊 Слушать весь текст",
      showTrans: "🌐 Показать перевод",
      hideTrans: "🌐 Скрыть перевод",
      hlHint: "💡 Нажмите на любое слово в тексте, чтобы увидеть его значение рядом с курсором.",
      noReading: "Для этого урока текст для чтения скоро будет добавлен.",
      modes: {
        scramble: "🧩 Собери предложение",
        match: "🔗 Спид-матч",
        listen: "🎧 Аудирование",
        dialogue: "💬 Мини-диалог",
        nuance: "⚖️ Нюансы",
        clinic: "🩺 Работа над ошибками"
      },
      scrambleTitle: "Соберите предложение по порядку",
      scrambleClear: "Сбросить",
      scrambleCheck: "Проверить",
      scrambleNext: "Следующее →",
      scrambleOk: "✓ Отлично! Правильный порядок слов!",
      scrambleBad: "✕ Почти! Правильный порядок:",
      matchTitle: "Соедините слово и перевод",
      matchDone: "🎉 Раунд пройден!",
      matchNext: "Следующие 5 слов →",
      listenTitle: "Послушайте и выберите правильное слово",
      listenPlay: "🔊 Слушать слово",
      dialogueTitle: "Заполните пропуск в диалоге",
      nuanceTitle: "Выберите правильное слово по контексту",
      clinicTitle: "Повторение сложных слов",
      clinicEmpty: "🎉 Пока нет ошибок! Ошибочные слова из тестов и практики будут собираться здесь автоматически.",
      clinicCleared: "✓ Слово усвоено и убрано из списка ошибок!",
      clinicRemain: "Осталось повторить:"
    },
    uk: {
      listenAll: "🔊 Слухати весь текст",
      showTrans: "🌐 Показати переклад",
      hideTrans: "🌐 Сховати переклад",
      hlHint: "💡 Натисніть на будь-яке слово в тексті, щоб побачити його значення поруч із курсором.",
      noReading: "Для цього уроку текст для читання скоро буде додано.",
      modes: {
        scramble: "🧩 Склади речення",
        match: "🔗 Спід-матч",
        listen: "🎧 Аудіювання",
        dialogue: "💬 Міні-діалог",
        nuance: "⚖️ Нюанси",
        clinic: "🩺 Робота над помилками"
      },
      scrambleTitle: "Складіть речення у правильному порядку",
      scrambleClear: "Скинути",
      scrambleCheck: "Перевірити",
      scrambleNext: "Наступне →",
      scrambleOk: "✓ Чудово! Правильний порядок слів!",
      scrambleBad: "✕ Майже! Правильний порядок:",
      matchTitle: "Поєднайте слово та переклад",
      matchDone: "🎉 Раунд пройдено!",
      matchNext: "Наступні 5 слів →",
      listenTitle: "Послухайте й оберіть правильне слово",
      listenPlay: "🔊 Слухати слово",
      dialogueTitle: "Заповніть пропуск у діалозі",
      nuanceTitle: "Оберіть правильне слово за контекстом",
      clinicTitle: "Повторення складних слів",
      clinicEmpty: "🎉 Поки немає помилок! Слова з помилками з тестів і практики збиратимуться тут автоматично.",
      clinicCleared: "✓ Слово засвоєно й прибрано зі списку помилок!",
      clinicRemain: "Залишилося повторити:"
    },
    en: {
      listenAll: "🔊 Listen to Passage",
      showTrans: "🌐 Show Translation",
      hideTrans: "🌐 Hide Translation",
      hlHint: "💡 Click any word in the passage to see its meaning beside your cursor.",
      noReading: "Mini reading for this lesson is coming soon.",
      modes: {
        scramble: "🧩 Sentence Scramble",
        match: "🔗 Speed Match",
        listen: "🎧 Listening",
        dialogue: "💬 Mini Dialogue",
        nuance: "⚖️ Nuance Quiz",
        clinic: "🩺 Weak Words"
      },
      scrambleTitle: "Build the Korean sentence in order",
      scrambleClear: "Reset",
      scrambleCheck: "Check",
      scrambleNext: "Next →",
      scrambleOk: "✓ Great! Exact word order!",
      scrambleBad: "✕ Almost! Correct sentence:",
      matchTitle: "Match each Korean word with its meaning",
      matchDone: "🎉 Round Clear!",
      matchNext: "Next 5 Words →",
      listenTitle: "Listen and choose the matching word",
      listenPlay: "🔊 Play Audio",
      dialogueTitle: "Complete the mini dialogue",
      nuanceTitle: "Choose the right word for the context",
      clinicTitle: "Weak-Word Review Clinic",
      clinicEmpty: "🎉 No weak words yet! Any word you miss in quizzes or practice will appear here automatically.",
      clinicCleared: "✓ Cleared from your weak-word list!",
      clinicRemain: "Words left to review:"
    },
    ko: {
      listenAll: "🔊 지문 전체 듣기",
      showTrans: "🌐 번역 보기",
      hideTrans: "🌐 번역 숨기기",
      hlHint: "💡 본문 속 어떤 단어든 클릭하면 커서 옆에 뜻과 발음이 나타납니다.",
      noReading: "이 과의 미니 읽기 지문은 준비 중입니다.",
      modes: {
        scramble: "🧩 문장 조립",
        match: "🔗 스피드 매칭",
        listen: "🎧 듣기 훈련",
        dialogue: "💬 미니 대화",
        nuance: "⚖️ 뉘앙스 비교",
        clinic: "🩺 오답 클리닉"
      },
      scrambleTitle: "어절을 눌러 올바른 한국어 문장을 완성하세요",
      scrambleClear: "초기화",
      scrambleCheck: "정답 확인",
      scrambleNext: "다음 문장 →",
      scrambleOk: "✓ 완벽해요! 어순이 정확합니다!",
      scrambleBad: "✕ 아쉬워요! 정답 문장:",
      matchTitle: "왼쪽 한국어와 오른쪽 뜻을 빠르게 연결하세요",
      matchDone: "🎉 라운드 완료!",
      matchNext: "다음 5단어 →",
      listenTitle: "원어민 음성을 듣고 알맞은 단어를 고르세요",
      listenPlay: "🔊 다시 듣기",
      dialogueTitle: "대화문의 빈칸에 알맞은 표현을 고르세요",
      nuanceTitle: "문맥에 더 알맞은 표현을 고르세요",
      clinicTitle: "틀린 단어 집중 복습 클리닉",
      clinicEmpty: "🎉 아직 틀린 단어가 없어요! 퀴즈나 연습에서 틀린 단어가 자동으로 여기에 모입니다.",
      clinicCleared: "✓ 완벽히 익혀서 오답 목록에서 제거되었어요!",
      clinicRemain: "복습할 오답:"
    }
  };

  function pt() { return PRACTICE_UI[state.lang] || PRACTICE_UI.ru; }
  function currentReadingData() {
    const lesson = currentLesson();
    if (!lesson || !window.COURSE_READINGS || !window.COURSE_READINGS[state.courseId]) return null;
    return window.COURSE_READINGS[state.courseId][lesson.id] || null;
  }

  function recordWrongWord(wordId) {
    if (!wordId) return;
    state.wrongIds.add(wordId);
    saveStore();
  }
  function clearWrongWord(wordId) {
    if (!wordId) return;
    state.wrongIds.delete(wordId);
    saveStore();
  }

  let _allCoursesWordsCache = null;
  function allCoursesWords() {
    if (!_allCoursesWordsCache) {
      _allCoursesWordsCache = Object.values(COURSE_DATA || {}).flatMap(ls => (ls || []).flatMap(l => l.words || []));
    }
    return _allCoursesWordsCache;
  }

  function hideWordPopover() {
    const pop = document.getElementById("wordPopover");
    if (pop) pop.classList.remove("show");
    document.querySelectorAll(".reading-word.active-tok").forEach(el => el.classList.remove("active-tok"));
  }

  function lookupReadingToken(tok, baseHint) {
    const lesson = currentLesson();
    const lessonWords = lesson ? lesson.words : [];
    const courseWords = allWords();
    const globalWords = allCoursesWords();
    const gloss = window.READING_GLOSSARY || {};

    const matchWordInList = (list, query) => {
      if (!query) return null;
      const q = query.trim();
      const exact = list.find(w => {
        const ww = w.word.replace(/\([^)]*\)/g, "").split("/")[0].trim();
        return w.word === q || ww === q;
      });
      if (exact) return exact;
      return list.find(w => {
        const ww = w.word.replace(/\([^)]*\)/g, "").split("/")[0].trim();
        const stem = ww.endsWith("하다") ? ww.slice(0, -2) : ww.endsWith("다") ? ww.slice(0, -1) : ww;
        return stem.length >= 2 && q.startsWith(stem);
      }) || null;
    };

    // 1) If target word has explicit base hint (from [[surf|base]])
    if (baseHint) {
      const cleanBase = baseHint.trim();
      const w = matchWordInList(lessonWords, cleanBase) || matchWordInList(courseWords, cleanBase) || matchWordInList(globalWords, cleanBase);
      if (w) {
        return { base: w.word, pos: w.pos, ko: w.ko, en: w.en, ru: w.ru, uk: w.uk, audioId: `${w.id}_w` };
      }
      if (gloss[cleanBase]) return gloss[cleanBase];
    }

    const raw = (tok || "").trim();
    const stripped = raw.replace(/[.,!?"'()~·\-0-9]/g, "").trim();

    // 2) Exact glossary lookup first (highest precision for conjugated/inflected tokens)
    if (gloss[raw]) return gloss[raw];
    if (stripped && gloss[stripped]) return gloss[stripped];

    // 3) Fallback to course vocabulary (lesson -> current course -> all courses)
    if (stripped) {
      const w = matchWordInList(lessonWords, stripped) || matchWordInList(courseWords, stripped) || matchWordInList(globalWords, stripped);
      if (w) {
        return { base: w.word, pos: w.pos, ko: w.ko, en: w.en, ru: w.ru, uk: w.uk, audioId: `${w.id}_w` };
      }
    }
    return null;
  }

  function showWordPopover(el, tok, baseHint, x, y) {
    const entry = lookupReadingToken(tok, baseHint);
    const pop = document.getElementById("wordPopover");
    if (!pop || !entry) return;

    document.querySelectorAll(".reading-word.active-tok").forEach(node => node.classList.remove("active-tok"));
    el.classList.add("active-tok");

    const curLang = state.lang;
    const baseText = entry.base || tok;
    const showSurf = tok && tok.replace(/[.,!?"'()]/g, "") !== baseText;
    const posHtml = entry.pos ? `<span class="pos-badge">${escapeHtml(entry.pos)}</span>` : "";

    const langRows = [
      { key: "ru", tag: "RU", val: entry.ru },
      { key: "uk", tag: "UK", val: entry.uk },
      { key: "en", tag: "EN", val: entry.en }
    ].filter(r => r.val);

    // Put active language row first if ru/uk/en
    langRows.sort((a, b) => (a.key === curLang ? -1 : b.key === curLang ? 1 : 0));

    pop.innerHTML = `
      <div class="popover-head">
        <div class="popover-title-wrap">
          <span class="popover-base">${escapeHtml(baseText)}</span>
          ${posHtml}
          ${showSurf ? `<span class="popover-tok">${escapeHtml(tok)}</span>` : ""}
        </div>
        <div class="popover-actions">
          <button class="popover-mini-btn" id="popAudioBtn" title="Listen">🔊</button>
          <button class="popover-mini-btn" id="popCloseBtn" title="Close">✕</button>
        </div>
      </div>
      <div class="popover-meanings">
        ${entry.ko ? `<div class="popover-meaning-ko">${escapeHtml(entry.ko)}</div>` : ""}
        ${langRows.map(r => `
          <div class="popover-row ${r.key === curLang ? "primary-lang" : ""}">
            <span class="popover-lang-tag ${r.key}">${r.tag}</span>
            <span>${escapeHtml(r.val)}</span>
          </div>
        `).join("")}
      </div>
    `;
    pop.classList.add("show");

    const rect = pop.getBoundingClientRect();
    let left = x + 12;
    let top = y + 12;
    if (left + rect.width > window.innerWidth - 12) left = Math.max(12, x - rect.width - 12);
    if (top + rect.height > window.innerHeight - 12) top = Math.max(12, y - rect.height - 12);
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;

    const audioBtn = document.getElementById("popAudioBtn");
    if (audioBtn) {
      audioBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        playAudio(entry.audioId || null, baseText);
      });
    }
    const closeBtn = document.getElementById("popCloseBtn");
    if (closeBtn) {
      closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        hideWordPopover();
      });
    }
  }

  function tokenizeReadingPassage(rawPassage) {
    const parts = [];
    const re = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;
    let last = 0;
    let m;
    const wrapPlain = (text) => text.split(/(\s+)/).map(seg => {
      if (!seg.trim()) return escapeHtml(seg);
      if (!/[가-힣]/.test(seg)) return escapeHtml(seg);
      const lead = (seg.match(/^[^가-힣0-9]+/) || [""])[0];
      const trail = (seg.match(/[^가-힣0-9]+$/) || [""])[0];
      const core = seg.slice(lead.length, seg.length - trail.length);
      if (!core || !/[가-힣]/.test(core)) return escapeHtml(seg);
      return `${escapeHtml(lead)}<span class="reading-word" data-tok="${escapeHtml(core)}">${escapeHtml(core)}</span>${escapeHtml(trail)}`;
    }).join("");

    while ((m = re.exec(rawPassage)) !== null) {
      if (m.index > last) parts.push(wrapPlain(rawPassage.slice(last, m.index)));
      const surf = m[1];
      const base = m[2];
      parts.push(`<span class="reading-hl reading-word" data-base="${escapeHtml(base)}" data-tok="${escapeHtml(surf)}">${escapeHtml(surf)}</span>`);
      last = re.lastIndex;
    }
    if (last < rawPassage.length) parts.push(wrapPlain(rawPassage.slice(last)));
    return parts.join("");
  }

  function renderReading(container) {
    hideWordPopover();
    const pui = pt();
    const rd = currentReadingData();
    const lesson = currentLesson();
    if (!rd) {
      container.innerHTML = `<div class="reading-card"><p style="color:var(--text-muted);text-align:center">${pui.noReading}</p></div>`;
      return;
    }

    const l = state.lang;
    const passageHtml = tokenizeReadingPassage(rd.passage);

    const questionsHtml = (rd.questions || []).map((q, qi) => {
      const chosen = state.readingAnswers[qi];
      const answered = chosen !== undefined;
      return `
        <div class="reading-q">
          <div class="reading-q-prompt">Q${qi + 1}. ${escapeHtml(q.prompt[l] || q.prompt.ru)}</div>
          ${q.sentence ? `<div class="reading-q-sent">${escapeHtml(q.sentence)}</div>` : ""}
          <div class="reading-opts">
            ${q.options.map((opt, oi) => {
              const label = typeof opt === "string" ? opt : (opt.ko + (l !== "ko" && opt[l] ? `<div style="font-size:12px;color:var(--text-muted);margin-top:2px;font-weight:500">${escapeHtml(opt[l])}</div>` : ""));
              let cls = "reading-opt";
              if (answered) {
                if (oi === q.answer) cls += " correct";
                else if (oi === chosen) cls += " wrong";
              }
              return `<button class="${cls}" data-qi="${qi}" data-oi="${oi}" ${answered ? "disabled" : ""}>${typeof opt === "string" ? escapeHtml(label) : label}</button>`;
            }).join("")}
          </div>
          ${answered && q.explain ? `<div class="reading-explain">💡 ${escapeHtml(q.explain[l] || q.explain.ru)}</div>` : ""}
        </div>
      `;
    }).join("");

    container.innerHTML = `
      <div class="reading-card">
        <div class="reading-head">
          <div class="reading-title">📖 ${escapeHtml(rd.title.ko)}${l !== "ko" && rd.title[l] ? ` <span style="font-size:14px;color:var(--text-muted);font-weight:700">· ${escapeHtml(rd.title[l])}</span>` : ""}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary" id="readListenBtn">${pui.listenAll}</button>
            <button class="btn" id="readTransBtn">${state.readingShowTrans ? pui.hideTrans : pui.showTrans}</button>
          </div>
        </div>
        <div style="font-size:12.5px;color:var(--text-light);margin-bottom:10px">${pui.hlHint}</div>
        <div class="reading-passage">${passageHtml}</div>
        ${state.readingShowTrans && rd.trans ? `<div class="reading-trans">${escapeHtml(rd.trans[l] || rd.trans.ru || rd.plain)}</div>` : ""}
        ${questionsHtml}
      </div>
    `;

    document.getElementById("readListenBtn").addEventListener("click", () => {
      playAudio(`r_${state.courseId}_${lesson.id}`, rd.plain);
    });
    document.getElementById("readTransBtn").addEventListener("click", () => {
      hideWordPopover();
      state.readingShowTrans = !state.readingShowTrans;
      renderReading(container);
    });
    container.querySelectorAll(".reading-word").forEach(el => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        showWordPopover(el, el.dataset.tok, el.dataset.base || null, e.clientX, e.clientY);
      });
    });
    container.querySelectorAll(".reading-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        hideWordPopover();
        const qi = Number(btn.dataset.qi);
        const oi = Number(btn.dataset.oi);
        state.readingAnswers[qi] = oi;
        renderReading(container);
      });
    });
  }

  // ==================== PRACTICE HUB TAB (6 ACTIVITIES) ====================
  function renderPractice(container) {
    const pui = pt();
    const rd = currentReadingData();
    const words = activeWords();
    const courseWordIds = new Set(allWords().map(w => w.id));
    const clinicCount = Array.from(state.wrongIds).filter(id => courseWordIds.has(id)).length;

    const availableModes = [
      { id: "scramble", label: pui.modes.scramble },
      { id: "match", label: pui.modes.match },
      { id: "listen", label: pui.modes.listen },
      ...(rd && rd.dialogue ? [{ id: "dialogue", label: pui.modes.dialogue }] : []),
      ...(rd && rd.nuance && rd.nuance.length ? [{ id: "nuance", label: pui.modes.nuance }] : []),
      { id: "clinic", label: `${pui.modes.clinic}${clinicCount ? ` (${clinicCount})` : ""}` }
    ];
    if (!availableModes.some(m => m.id === state.practiceMode)) state.practiceMode = "scramble";

    container.innerHTML = `
      <div class="practice-pills">
        ${availableModes.map(m => `
          <button class="practice-pill ${state.practiceMode === m.id ? "active" : ""}" data-pm="${m.id}">${m.label}</button>
        `).join("")}
      </div>
      <div id="practiceStage"></div>
    `;
    container.querySelectorAll(".practice-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        state.practiceMode = btn.dataset.pm;
        state.scramblePicked = [];
        state.scrambleChecked = null;
        state.listenAnswered = false;
        state.clinicAnswered = false;
        renderPractice(container);
      });
    });

    const stage = document.getElementById("practiceStage");
    if (state.practiceMode === "scramble") renderScramble(stage, words);
    else if (state.practiceMode === "match") renderSpeedMatch(stage, words);
    else if (state.practiceMode === "listen") renderListeningDrill(stage, words);
    else if (state.practiceMode === "dialogue") renderMiniDialogue(stage, rd);
    else if (state.practiceMode === "nuance") renderNuanceDrill(stage, rd);
    else renderWrongClinic(stage);
  }

  function renderScramble(stage, words) {
    const pui = pt();
    const pool = words.filter(w => w.ex && w.ex.trim().split(/\s+/).length >= 3);
    if (!pool.length) {
      stage.innerHTML = `<div class="practice-card"><p style="text-align:center;color:var(--text-muted)">${t().emptyWords}</p></div>`;
      return;
    }
    const w = pool[state.scrambleIdx % pool.length];
    const tokens = w.ex.trim().split(/\s+/);
    if (!state._scrambleKey || state._scrambleKey !== `${w.id}_${state.scrambleIdx}`) {
      state._scrambleKey = `${w.id}_${state.scrambleIdx}`;
      state._scrambleOrder = shuffle(tokens.map((tok, i) => ({ tok, i })));
      state.scramblePicked = [];
      state.scrambleChecked = null;
    }
    const usedSet = new Set(state.scramblePicked);
    const ansClass = state.scrambleChecked === true ? "ok" : state.scrambleChecked === false ? "bad" : "";

    stage.innerHTML = `
      <div class="practice-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:12.5px;font-weight:800;color:var(--text-muted)">
          <span>${pui.scrambleTitle}</span>
          <span>${(state.scrambleIdx % pool.length) + 1} / ${pool.length}</span>
        </div>
        <div style="font-size:15px;font-weight:700;color:var(--primary-hover);margin-bottom:6px">
          ${escapeHtml(getExTrans(w) || getMeaning(w))}
        </div>
        <div class="scramble-answer ${ansClass}" id="scrambleAns">
          ${state.scramblePicked.length ? state.scramblePicked.map((origIdx, pos) => {
            const item = state._scrambleOrder[origIdx];
            return `<button class="scramble-tile picked" data-pos="${pos}">${escapeHtml(item.tok)}</button>`;
          }).join("") : `<span style="font-size:13px;color:var(--text-light)">...</span>`}
        </div>
        <div class="scramble-bank">
          ${state._scrambleOrder.map((item, idx) => `
            <button class="scramble-tile ${usedSet.has(idx) ? "used" : ""}" data-bank="${idx}">${escapeHtml(item.tok)}</button>
          `).join("")}
        </div>
        ${state.scrambleChecked !== null ? `
          <div style="margin-bottom:12px;font-weight:800;color:${state.scrambleChecked ? "var(--success)" : "var(--danger)"}">
            ${state.scrambleChecked ? pui.scrambleOk : `${pui.scrambleBad} ${escapeHtml(w.ex)}`}
          </div>
        ` : ""}
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn" id="scClearBtn">${pui.scrambleClear}</button>
          <button class="btn btn-primary" id="scCheckBtn" ${state.scramblePicked.length < tokens.length ? "disabled" : ""}>${pui.scrambleCheck}</button>
          <button class="btn" id="scListenBtn">🔊</button>
          <button class="btn btn-primary" id="scNextBtn" style="margin-left:auto">${pui.scrambleNext}</button>
        </div>
      </div>
    `;

    stage.querySelectorAll("[data-bank]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (state.scrambleChecked !== null) return;
        state.scramblePicked.push(Number(btn.dataset.bank));
        renderScramble(stage, words);
      });
    });
    stage.querySelectorAll("[data-pos]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (state.scrambleChecked !== null) return;
        state.scramblePicked.splice(Number(btn.dataset.pos), 1);
        renderScramble(stage, words);
      });
    });
    document.getElementById("scClearBtn").addEventListener("click", () => {
      state.scramblePicked = [];
      state.scrambleChecked = null;
      renderScramble(stage, words);
    });
    document.getElementById("scCheckBtn").addEventListener("click", () => {
      const built = state.scramblePicked.map(idx => state._scrambleOrder[idx].tok).join(" ");
      state.scrambleChecked = built === tokens.join(" ");
      if (!state.scrambleChecked) recordWrongWord(w.id);
      playAudio(`${w.id}_ex`, w.ex);
      renderScramble(stage, words);
    });
    document.getElementById("scListenBtn").addEventListener("click", () => playAudio(`${w.id}_ex`, w.ex));
    document.getElementById("scNextBtn").addEventListener("click", () => {
      state.scrambleIdx = (state.scrambleIdx + 1) % pool.length;
      state._scrambleKey = null;
      renderScramble(stage, words);
    });
  }

  function renderSpeedMatch(stage, words) {
    const pui = pt();
    if (words.length < 3) {
      stage.innerHTML = `<div class="practice-card"><p style="text-align:center;color:var(--text-muted)">${t().emptyWords}</p></div>`;
      return;
    }
    const roundKey = `${state.courseId}_${currentLessonId()}_${state.matchRound}`;
    if (state._matchKey !== roundKey) {
      state._matchKey = roundKey;
      const picked = shuffle(words).slice(0, Math.min(5, words.length));
      state._matchLeft = picked;
      state._matchRight = shuffle(picked);
      state._matchDone = new Set();
      state._matchSelL = null;
      state._matchErr = null;
    }
    const allDone = state._matchDone.size === state._matchLeft.length;

    stage.innerHTML = `
      <div class="practice-card">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:800;color:var(--text-muted)">
          <span>${pui.matchTitle}</span>
          <span>${state._matchDone.size} / ${state._matchLeft.length}</span>
        </div>
        <div class="match-cols">
          <div class="match-col">
            ${state._matchLeft.map(w => {
              const isDone = state._matchDone.has(w.id);
              const isSel = state._matchSelL === w.id;
              return `<button class="match-btn ${isDone ? "done" : isSel ? "sel" : ""}" data-ml="${w.id}" ${isDone ? "disabled" : ""} style="font-family:var(--font-ko);font-size:16px">${escapeHtml(w.word)}</button>`;
            }).join("")}
          </div>
          <div class="match-col">
            ${state._matchRight.map(w => {
              const isDone = state._matchDone.has(w.id);
              const isErr = state._matchErr === w.id;
              return `<button class="match-btn ${isDone ? "done" : isErr ? "err" : ""}" data-mr="${w.id}" ${isDone ? "disabled" : ""}>${escapeHtml(getMeaning(w))}</button>`;
            }).join("")}
          </div>
        </div>
        ${allDone ? `
          <div style="text-align:center;margin-top:12px">
            <div style="font-weight:900;color:var(--success);margin-bottom:10px">${pui.matchDone}</div>
            <button class="btn btn-primary" id="matchNextBtn">${pui.matchNext}</button>
          </div>
        ` : ""}
      </div>
    `;

    stage.querySelectorAll("[data-ml]").forEach(btn => {
      btn.addEventListener("click", () => {
        state._matchSelL = btn.dataset.ml;
        state._matchErr = null;
        const w = state._matchLeft.find(x => x.id === state._matchSelL);
        if (w) playAudio(`${w.id}_w`, w.word);
        renderSpeedMatch(stage, words);
      });
    });
    stage.querySelectorAll("[data-mr]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!state._matchSelL) return;
        const rid = btn.dataset.mr;
        if (rid === state._matchSelL) {
          state._matchDone.add(rid);
          state._matchSelL = null;
          state._matchErr = null;
          renderSpeedMatch(stage, words);
        } else {
          recordWrongWord(state._matchSelL);
          state._matchErr = rid;
          renderSpeedMatch(stage, words);
          setTimeout(() => { state._matchErr = null; renderSpeedMatch(stage, words); }, 450);
        }
      });
    });
    const nextBtn = document.getElementById("matchNextBtn");
    if (nextBtn) nextBtn.addEventListener("click", () => { state.matchRound++; renderSpeedMatch(stage, words); });
  }

  function renderListeningDrill(stage, words) {
    const pui = pt();
    if (words.length < 4) {
      stage.innerHTML = `<div class="practice-card"><p style="text-align:center;color:var(--text-muted)">${t().emptyWords}</p></div>`;
      return;
    }
    if (!state.listenDeck.length) {
      state.listenDeck = shuffle(words);
      state.listenIdx = 0;
      state.listenAnswered = false;
    }
    const w = state.listenDeck[state.listenIdx % state.listenDeck.length];
    const key = `${w.id}_${state.listenIdx}`;
    if (state._listenKey !== key) {
      state._listenKey = key;
      const distractors = shuffle(words.filter(x => x.id !== w.id)).slice(0, 3);
      state._listenOpts = shuffle([w, ...distractors]);
      state.listenAnswered = false;
      state._listenChosen = null;
      playAudio(`${w.id}_w`, w.word);
    }

    stage.innerHTML = `
      <div class="practice-card" style="text-align:center">
        <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:800;color:var(--text-muted);margin-bottom:14px">
          <span>${pui.listenTitle}</span>
          <span>${(state.listenIdx % state.listenDeck.length) + 1} / ${state.listenDeck.length}</span>
        </div>
        <button class="btn btn-primary" id="listenReplayBtn" style="padding:13px 26px;font-size:15px;margin-bottom:18px">${pui.listenPlay}</button>
        <div class="reading-opts">
          ${state._listenOpts.map(opt => {
            let cls = "reading-opt";
            if (state.listenAnswered) {
              if (opt.id === w.id) cls += " correct";
              else if (opt.id === state._listenChosen) cls += " wrong";
            }
            return `
              <button class="${cls}" data-lo="${opt.id}" ${state.listenAnswered ? "disabled" : ""}>
                <div style="font-size:17px;font-weight:800">${escapeHtml(opt.word)}</div>
                <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px">${escapeHtml(getMeaning(opt))}</div>
              </button>
            `;
          }).join("")}
        </div>
        ${state.listenAnswered ? `<div style="margin-top:14px"><button class="btn btn-primary" id="listenNextBtn">${pui.scrambleNext}</button></div>` : ""}
      </div>
    `;

    document.getElementById("listenReplayBtn").addEventListener("click", () => playAudio(`${w.id}_w`, w.word));
    stage.querySelectorAll("[data-lo]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (state.listenAnswered) return;
        state.listenAnswered = true;
        state._listenChosen = btn.dataset.lo;
        if (state._listenChosen !== w.id) recordWrongWord(w.id);
        renderListeningDrill(stage, words);
      });
    });
    const nextBtn = document.getElementById("listenNextBtn");
    if (nextBtn) nextBtn.addEventListener("click", () => {
      state.listenIdx = (state.listenIdx + 1) % state.listenDeck.length;
      state._listenKey = null;
      renderListeningDrill(stage, words);
    });
  }

  function renderMiniDialogue(stage, rd) {
    const pui = pt();
    const l = state.lang;
    const dlg = rd && rd.dialogue;
    if (!dlg) return;
    const answered = state.dialogueAns !== null;
    stage.innerHTML = `
      <div class="practice-card">
        <div style="font-size:14px;font-weight:800;color:var(--primary-hover);margin-bottom:6px">${pui.dialogueTitle}</div>
        <div class="dialogue-box">
          <div class="dialogue-line a">
            <strong>A:</strong> ${escapeHtml(dlg.a.ko)}
            ${l !== "ko" && dlg.a[l] ? `<div style="font-size:12.5px;color:var(--text-muted);margin-top:3px">${escapeHtml(dlg.a[l])}</div>` : ""}
          </div>
          <div class="dialogue-line b">
            <strong>B:</strong> ${escapeHtml(answered ? dlg.bFull.ko : dlg.bTemplate)}
            ${answered && l !== "ko" && dlg.bFull[l] ? `<div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;font-weight:500">${escapeHtml(dlg.bFull[l])}</div>` : ""}
          </div>
        </div>
        <div class="reading-opts">
          ${dlg.options.map((opt, idx) => {
            let cls = "reading-opt";
            if (answered) {
              if (idx === dlg.answer) cls += " correct";
              else if (idx === state.dialogueAns) cls += " wrong";
            }
            return `<button class="${cls}" data-di="${idx}" ${answered ? "disabled" : ""}>${escapeHtml(opt)}</button>`;
          }).join("")}
        </div>
      </div>
    `;
    stage.querySelectorAll("[data-di]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.dialogueAns = Number(btn.dataset.di);
        renderMiniDialogue(stage, rd);
      });
    });
  }

  function renderNuanceDrill(stage, rd) {
    const pui = pt();
    const l = state.lang;
    const items = (rd && rd.nuance) || [];
    stage.innerHTML = `
      <div class="practice-card">
        <div style="font-size:14px;font-weight:800;color:var(--primary-hover);margin-bottom:12px">${pui.nuanceTitle}</div>
        ${items.map((it, idx) => {
          const chosen = state.nuanceAns[idx];
          const answered = chosen !== undefined;
          return `
            <div class="reading-q" style="${idx === 0 ? "border-top:none;padding-top:0;margin-top:0" : ""}">
              <div style="display:inline-block;background:var(--primary-soft);color:var(--primary-hover);font-size:12px;font-weight:800;padding:3px 10px;border-radius:999px;margin-bottom:8px">${escapeHtml(it.pair)}</div>
              <div class="reading-q-sent">${escapeHtml(it.sentence)}</div>
              <div class="reading-opts">
                ${it.options.map((opt, oi) => {
                  let cls = "reading-opt";
                  if (answered) {
                    if (oi === it.answer) cls += " correct";
                    else if (oi === chosen) cls += " wrong";
                  }
                  return `<button class="${cls}" data-ni="${idx}" data-no="${oi}" ${answered ? "disabled" : ""}>${escapeHtml(opt)}</button>`;
                }).join("")}
              </div>
              ${answered && it.explain ? `<div class="reading-explain">💡 ${escapeHtml(it.explain[l] || it.explain.ru)}</div>` : ""}
            </div>
          `;
        }).join("")}
      </div>
    `;
    stage.querySelectorAll("[data-ni]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.nuanceAns[Number(btn.dataset.ni)] = Number(btn.dataset.no);
        renderNuanceDrill(stage, rd);
      });
    });
  }

  function renderWrongClinic(stage) {
    const pui = pt();
    const courseWords = allWords();
    const weakList = courseWords.filter(w => state.wrongIds.has(w.id));
    if (!weakList.length) {
      stage.innerHTML = `<div class="practice-card" style="text-align:center;padding:36px 24px"><div style="font-size:16px;font-weight:800;color:var(--success)">${pui.clinicEmpty}</div></div>`;
      return;
    }
    const w = weakList[state.clinicIdx % weakList.length];
    const key = `${w.id}_${weakList.length}_${state.clinicIdx}`;
    if (state._clinicKey !== key) {
      state._clinicKey = key;
      const distractors = shuffle(courseWords.filter(x => x.id !== w.id)).slice(0, 3);
      state._clinicOpts = shuffle([w, ...distractors]);
      state.clinicAnswered = false;
      state._clinicChosen = null;
    }

    stage.innerHTML = `
      <div class="practice-card" style="text-align:center">
        <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:800;color:var(--text-muted);margin-bottom:14px">
          <span>${pui.clinicTitle}</span>
          <span>${pui.clinicRemain} ${weakList.length}</span>
        </div>
        <div style="font-family:var(--font-ko);font-size:30px;font-weight:900;margin-bottom:8px">${escapeHtml(w.word)}</div>
        <button class="btn" id="clinicAudioBtn" style="margin-bottom:16px">🔊</button>
        <div class="reading-opts">
          ${state._clinicOpts.map(opt => {
            let cls = "reading-opt";
            if (state.clinicAnswered) {
              if (opt.id === w.id) cls += " correct";
              else if (opt.id === state._clinicChosen) cls += " wrong";
            }
            return `<button class="${cls}" data-co="${opt.id}" ${state.clinicAnswered ? "disabled" : ""}>${escapeHtml(getMeaning(opt))}</button>`;
          }).join("")}
        </div>
        ${state.clinicAnswered ? `
          <div style="margin-top:14px;font-weight:800;color:${state._clinicChosen === w.id ? "var(--success)" : "var(--danger)"}">
            ${state._clinicChosen === w.id ? pui.clinicCleared : escapeHtml(getMeaning(w))}
          </div>
          <div style="margin-top:10px"><button class="btn btn-primary" id="clinicNextBtn">${pui.scrambleNext}</button></div>
        ` : ""}
      </div>
    `;
    document.getElementById("clinicAudioBtn").addEventListener("click", () => playAudio(`${w.id}_w`, w.word));
    stage.querySelectorAll("[data-co]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (state.clinicAnswered) return;
        state.clinicAnswered = true;
        state._clinicChosen = btn.dataset.co;
        if (state._clinicChosen === w.id) {
          state._clinicToClear = w.id;
        }
        renderWrongClinic(stage);
      });
    });
    const nextBtn = document.getElementById("clinicNextBtn");
    if (nextBtn) nextBtn.addEventListener("click", () => {
      if (state._clinicToClear) {
        clearWrongWord(state._clinicToClear);
        state._clinicToClear = null;
      } else {
        state.clinicIdx++;
      }
      state._clinicKey = null;
      renderPractice(document.getElementById("content"));
    });
  }

  function renderContent() {
    const container = document.getElementById("content");
    if (state.tab === "study") renderStudy(container);
    else if (state.tab === "flashcard") renderFlashcard(container);
    else if (state.tab === "quiz") renderQuiz(container);
    else if (state.tab === "reading") renderReading(container);
    else if (state.tab === "practice") renderPractice(container);
    else if (state.tab === "writing") renderWriting(container);
  }

  function renderAll() {
    applyTheme();
    renderLangDropdown();
    const hubEl = document.getElementById("hubView");
    const appEl = document.getElementById("appShell");
    if (!state.courseId) {
      hubEl.classList.remove("hidden");
      appEl.classList.add("hidden");
      renderHub();
      return;
    }
    hubEl.classList.add("hidden");
    appEl.classList.remove("hidden");
    renderSidebar();
    renderTopbar();
    renderContent();
  }

  // Drawer helpers
  function openDrawer() {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("backdrop").classList.add("open");
  }
  function closeDrawer() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("backdrop").classList.remove("open");
  }

  // Global events
  document.getElementById("menuBtn").addEventListener("click", openDrawer);
  document.getElementById("backdrop").addEventListener("click", closeDrawer);

  document.getElementById("modeAllBtn").addEventListener("click", () => {
    state.sidebarMode = "lessons";
    state.fcDeck = [];
    state.quizDeck = [];
    state.writingWordIds = [];
    closeDrawer();
    renderAll();
  });
  document.getElementById("modeStarBtn").addEventListener("click", () => {
    state.sidebarMode = "starred";
    state.fcDeck = [];
    state.quizDeck = [];
    state.writingWordIds = [];
    closeDrawer();
    renderAll();
  });

  document.getElementById("themeBtn").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveStore();
    applyTheme();
  });

  document.getElementById("speedBtn").addEventListener("click", () => {
    state.ttsRate = state.ttsRate === 1.0 ? 0.8 : 1.0;
    saveStore();
    applyTheme();
  });

  document.getElementById("backToHubBtn").addEventListener("click", () => {
    closeDrawer();
    openHub();
  });

  document.getElementById("hubThemeBtn").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveStore();
    applyTheme();
  });

  document.getElementById("hubLangBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    document.getElementById("hubLangMenu").classList.toggle("open");
  });

  window.addEventListener("hashchange", () => {
    state.courseId = getInitialCourseFromHash();
    renderAll();
  });

  document.getElementById("langBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    document.getElementById("langMenu").classList.toggle("open");
  });
  document.addEventListener("click", (e) => {
    document.getElementById("langMenu").classList.remove("open");
    document.getElementById("hubLangMenu").classList.remove("open");
    const pop = document.getElementById("wordPopover");
    if (pop && pop.classList.contains("show")) {
      if (!e.target.closest("#wordPopover") && !e.target.closest(".reading-word")) {
        hideWordPopover();
      }
    }
  });

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      hideWordPopover();
      state.tab = btn.dataset.tab;
      if (state.tab === "flashcard") { state.fcDeck = []; state.fcFlipped = false; }
      if (state.tab === "quiz") { state.quizDeck = []; }
      renderTopbar();
      renderContent();
    });
  });

  // Keyboard shortcuts for Flashcards & Popover dismiss
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hideWordPopover();
    if (state.tab !== "flashcard") return;
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    if (e.code === "Space") {
      e.preventDefault();
      state.fcFlipped = !state.fcFlipped;
      const card = document.getElementById("fcCard");
      if (card) card.classList.toggle("flipped", state.fcFlipped);
    } else if (e.code === "ArrowRight") {
      const btn = document.getElementById("fcNextBtn");
      if (btn) btn.click();
    } else if (e.code === "ArrowLeft") {
      const btn = document.getElementById("fcPrevBtn");
      if (btn) btn.click();
    }
  });

  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = () => {};
  }

  renderAll();
})();
