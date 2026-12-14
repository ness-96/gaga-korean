(function () {
  "use strict";

  const LESSONS = window.TEXTBOOK_LESSONS || [];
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
      overall: "Общий прогресс",
      allLessons: "Уроки 1–15",
      bookmarks: "Избранное",
      lessonPrefix: "Урок",
      wordsUnit: "слов",
      tabs: { study: "Словарь", flashcard: "Карточки", quiz: "Тест", writing: "Письмо" },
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
      overall: "Загальний прогрес",
      allLessons: "Уроки 1–15",
      bookmarks: "Обране",
      lessonPrefix: "Урок",
      wordsUnit: "слів",
      tabs: { study: "Словник", flashcard: "Картки", quiz: "Тест", writing: "Письмо" },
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
      overall: "Overall Progress",
      allLessons: "Lessons 1–15",
      bookmarks: "Starred",
      lessonPrefix: "Lesson",
      wordsUnit: "words",
      tabs: { study: "Vocabulary", flashcard: "Flashcards", quiz: "Quiz", writing: "Writing" },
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
      brand: "한국어 중급 단어장",
      overall: "전체 암기 진도",
      allLessons: "1~15과",
      bookmarks: "즐겨찾기",
      lessonPrefix: "과",
      wordsUnit: "단어",
      tabs: { study: "단어장", flashcard: "플래시카드", quiz: "퀴즈", writing: "문장 쓰기" },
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
  const state = {
    lang: saved.lang || "ru",
    theme: saved.theme || "light",
    ttsRate: saved.ttsRate || 1.0,
    lessonId: saved.lessonId || 1,
    sidebarMode: "lessons", // 'lessons' | 'starred'
    tab: "study",
    mastered: new Set(saved.mastered || []),
    starred: new Set(saved.starred || []),
    writing: saved.writing || {},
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
        lessonId: state.lessonId,
        mastered: Array.from(state.mastered),
        starred: Array.from(state.starred),
        writing: state.writing
      }));
    } catch (_) {}
  }

  function t() { return UI[state.lang] || UI.ru; }
  function allWords() { return LESSONS.flatMap(l => l.words.map(w => ({ ...w, lessonId: l.id }))); }
  function currentLesson() { return LESSONS.find(l => l.id === state.lessonId) || LESSONS[0]; }
  function activeWords() {
    if (state.sidebarMode === "starred") {
      return allWords().filter(w => state.starred.has(w.id));
    }
    return currentLesson().words;
  }

  function getMeaning(w) {
    if (state.lang === "ko") return w.ko;
    return w[state.lang] || w.ru;
  }
  function getExTrans(w) {
    if (state.lang === "en") return w.exEn || w.exRu;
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
    document.getElementById("themeBtn").textContent = state.theme === "dark" ? "☀️" : "🌙";
    document.getElementById("speedBtn").textContent = `🔊 ${state.ttsRate.toFixed(1)}x`;
  }

  function renderLangDropdown() {
    const btn = document.getElementById("langBtn");
    const menu = document.getElementById("langMenu");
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

  function renderSidebar() {
    const ui = t();
    document.getElementById("brandTitle").textContent = ui.brand;
    document.getElementById("overallLabel").textContent = ui.overall;

    const total = allWords().length;
    const masteredCount = allWords().filter(w => state.mastered.has(w.id)).length;
    document.getElementById("overallCount").textContent = `${masteredCount} / ${total}`;
    document.getElementById("overallFill").style.width = total ? `${Math.round((masteredCount / total) * 100)}%` : "0%";

    const modeAllBtn = document.getElementById("modeAllBtn");
    const modeStarBtn = document.getElementById("modeStarBtn");
    modeAllBtn.textContent = ui.allLessons;
    modeStarBtn.textContent = `★ ${ui.bookmarks} (${state.starred.size})`;
    modeAllBtn.classList.toggle("active", state.sidebarMode === "lessons");
    modeStarBtn.classList.toggle("active", state.sidebarMode === "starred");

    const list = document.getElementById("lessonList");
    list.innerHTML = LESSONS.map(l => {
      const done = l.words.filter(w => state.mastered.has(w.id)).length;
      const isComplete = done === l.words.length && l.words.length > 0;
      const isActive = state.sidebarMode === "lessons" && state.lessonId === l.id;
      const numLabel = state.lang === "ko" ? `${l.id}과` : `${ui.lessonPrefix} ${l.id}`;
      return `
        <button class="lesson-item ${isActive ? "active" : ""}" data-lesson="${l.id}">
          <div class="lesson-meta">
            <span class="lesson-num">${numLabel}</span>
            <span class="lesson-title">${escapeHtml(l.titleKo)}</span>
            <span class="lesson-sub">${escapeHtml(getLessonTitleTrans(l))}</span>
          </div>
          <span class="lesson-pill ${isComplete ? "done" : ""}">${done}/${l.words.length}</span>
        </button>
      `;
    }).join("");

    list.querySelectorAll(".lesson-item").forEach(btn => {
      btn.addEventListener("click", () => {
        state.sidebarMode = "lessons";
        state.lessonId = Number(btn.dataset.lesson);
        state.catFilter = "all";
        state.search = "";
        state.fcIndex = 0;
        state.fcFlipped = false;
        state.fcDeck = [];
        state.quizDeck = [];
        state.writingWordIds = [];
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
              ${n.examples.map(ex => `<div><span class="note-ex-ko">• ${escapeHtml(ex.ko)}</span> <span class="note-ex-tr">— ${escapeHtml(state.lang === "en" ? ex.en : ex.ru)}</span></div>`).join("")}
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
            <span class="word-ko">${escapeHtml(w.word)}</span>
            <span class="pos-badge">${escapeHtml(w.pos)}</span>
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
      box.innerHTML = `<div class="empty-state">${isStarMode && !activeWords().length ? ui.emptyStars : ui.emptyWords}</div>`;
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
      else state.quizWrong.push(qWord);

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

  function renderContent() {
    const container = document.getElementById("content");
    if (state.tab === "study") renderStudy(container);
    else if (state.tab === "flashcard") renderFlashcard(container);
    else if (state.tab === "quiz") renderQuiz(container);
    else if (state.tab === "writing") renderWriting(container);
  }

  function renderAll() {
    applyTheme();
    renderLangDropdown();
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

  document.getElementById("langBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    document.getElementById("langMenu").classList.toggle("open");
  });
  document.addEventListener("click", () => {
    document.getElementById("langMenu").classList.remove("open");
  });

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.tab = btn.dataset.tab;
      if (state.tab === "flashcard") { state.fcDeck = []; state.fcFlipped = false; }
      if (state.tab === "quiz") { state.quizDeck = []; }
      renderTopbar();
      renderContent();
    });
  });

  // Keyboard shortcuts for Flashcards
  document.addEventListener("keydown", (e) => {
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
