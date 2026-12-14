window.COURSE_LESSONS = window.COURSE_LESSONS || {};

window.COURSE_LESSONS.b1 = [
  {
    id: 1,
    semester: "1-1",
    titleKo: "이름이 뭐예요?",
    titleRu: "Как вас зовут?",
    titleUk: "Як вас звати?",
    titleEn: "What is your name?",
    grammar: [
      { form: "이에요 / 예요", ru: "окончание вежливой формы для существительных", uk: "ввічливе закінчення для іменників", en: "polite copula (am/is/are)", ex: "저는 민수예요. 한국 사람이에요." },
      { form: "은 / 는", ru: "показатель темы", uk: "показник теми", en: "topic marker", ex: "저는 학생이에요." },
      { form: "-들", ru: "множественное число", uk: "множина", en: "plural suffix", ex: "친구들이 교실에 있어요." }
    ],
    notes: [],
    categories: [],
    words: []
  },
  {
    id: 2,
    semester: "1-1",
    titleKo: "뭘 좋아해요?",
    titleRu: "Что вам нравится?",
    titleUk: "Що вам подобається?",
    titleEn: "What do you like?",
    grammar: [
      { form: "을 / 를", ru: "показатель дополнения", uk: "показник додатка", en: "object marker", ex: "저는 커피를 좋아해요." },
      { form: "안-", ru: "отрицательная частица", uk: "заперечна частка", en: "negation (do not)", ex: "오늘은 커피를 안 마셔요." },
      { form: "-아/어요", ru: "окончание неофициально-вежливой формы", uk: "неофіційно-ввічливе закінчення", en: "polite present tense ending", ex: "매일 한국어를 공부해요." }
    ],
    notes: [],
    categories: [],
    words: []
  },
  {
    id: 3,
    semester: "1-1",
    titleKo: "어디에 가고 싶어요?",
    titleRu: "Куда вы хотите пойти?",
    titleUk: "Куди ви хочете піти?",
    titleEn: "Where do you want to go?",
    grammar: [
      { form: "에", ru: "показатель местонахождения и направления движения", uk: "показник місця та напрямку", en: "to / at (location & direction)", ex: "주말에 제주도에 가요." },
      { form: "-고 싶다", ru: "выражение желания", uk: "вираження бажання", en: "want to (do)", ex: "한국에 가고 싶어요." },
      { form: "와/과 (같이)", ru: "совместный падеж (с кем-то)", uk: "орудний/сумісний відмінок (з ким)", en: "with / together with", ex: "친구와 같이 영화를 봐요." }
    ],
    notes: [],
    categories: [],
    words: []
  },
  {
    id: 4,
    semester: "1-1",
    titleKo: "여기가 어디예요?",
    titleRu: "Где это? / Что это за место?",
    titleUk: "Що це за місце?",
    titleEn: "Where is this place?",
    grammar: [
      { form: "이/가 아니에요", ru: "отрицательная форма для существительных", uk: "заперечна форма для іменників", en: "is not (noun)", ex: "여기는 도서관이 아니에요." },
      { form: "이/가 (에) 있어요/없어요", ru: "наличие или отсутствие", uk: "наявність або відсутність", en: "there is / is not", ex: "책상 위에 책이 있어요." },
      { form: "에서", ru: "показатель места действия", uk: "показник місця дії", en: "at / in (action location)", ex: "카페에서 친구를 만나요." }
    ],
    notes: [],
    categories: [],
    words: []
  },
  {
    id: 5,
    semester: "1-1",
    titleKo: "어디에 살아요?",
    titleRu: "Где вы живёте?",
    titleUk: "Де ви живете?",
    titleEn: "Where do you live?",
    grammar: [
      { form: "도", ru: "частица «также» или «тоже»", uk: "частка «також», «теж»", en: "also, too", ex: "우리 집에는 침대도 있고 책상도 있어요." },
      { form: "-이/가 vs -은/는", ru: "разница между показателями подлежащего и темы", uk: "різниця між -이/가 та -은/는", en: "subject marker vs topic marker", ex: "방은 좁지만 창문이 커요." },
      { form: "-고", ru: "союз «и» для соединения глаголов и прилагательных", uk: "сполучник «і» для дієслів і прикметників", en: "and (connecting verbs/adjectives)", ex: "우리 집은 깨끗하고 넓어요." }
    ],
    notes: [],
    categories: [
      { id: "c1", ko: "한국의 주거 형태", ru: "Разные виды жилья в Корее", uk: "Види житла в Кореї", en: "Housing Types in Korea" },
      { id: "c2", ko: "집 안 공간과 가구", ru: "Комнаты в квартире", uk: "Кімнати та меблі", en: "Rooms & Furniture" },
      { id: "c3", ko: "동사와 형용사", ru: "Глаголы и прилагательные", uk: "Дієслова та прикметники", en: "Verbs & Adjectives" },
      { id: "c4", ko: "접속사", ru: "Союзы", uk: "Сполучники", en: "Conjunctions" }
    ],
    words: [
      { id: "b1_u5_01", cat: "c1", word: "아파트", pos: "명사", ko: "여러 가구가 함께 사는 높은 공동주택", ru: "квартира", uk: "квартира", en: "apartment", ex: "우리 가족은 서울의 아파트에 살아요.", exRu: "Наша семья живёт в квартире в Сеуле.", exEn: "My family lives in an apartment in Seoul." },
      { id: "b1_u5_02", cat: "c1", word: "기숙사", pos: "명사", ko: "학교에서 학생들이 함께 지내는 건물", ru: "общежитие", uk: "гуртожиток", en: "dormitory", ex: "학교 기숙사는 교실에서 가까워요.", exRu: "Школьное общежитие близко к учебным кабинетам.", exEn: "The school dorm is close to the classrooms." },
      { id: "b1_u5_03", cat: "c1", word: "원룸", pos: "명사", ko: "방 하나에 부엌과 화장실이 함께 있는 집", ru: "студия", uk: "студія", en: "studio apartment", ex: "저는 대학교 앞 원룸에서 혼자 살아요.", exRu: "Я живу один в студии перед университетом.", exEn: "I live alone in a studio in front of the university." },
      { id: "b1_u5_04", cat: "c1", word: "빌라", pos: "명사", ko: "4~5층 정도의 작은 공동주택", ru: "вилла (малоэтажный дом)", uk: "вілла (малоповерховий будинок)", en: "villa (low-rise apartment)", ex: "이 동네에는 조용하고 깨끗한 빌라가 많아요.", exRu: "В этом районе много тихих и чистых вилл.", exEn: "There are many quiet and clean villas in this neighborhood." },
      { id: "b1_u5_05", cat: "c1", word: "오피스텔", pos: "명사", ko: "사무실과 주거 공간을 겸한 건물", ru: "офисель (офисная квартира)", uk: "офістель", en: "officetel", ex: "지하철역 바로 앞에 새 오피스텔이 있어요.", exRu: "Прямо перед станцией метро есть новый офисель.", exEn: "There is a new officetel right in front of the subway station." },
      { id: "b1_u5_06", cat: "c1", word: "고시원", pos: "명사", ko: "저렴하게 지낼 수 있는 작은 1인용 방", ru: "кошивон", uk: "кошивон", en: "gosiwon (tiny single room)", ex: "고시원은 조금 좁지만 가격이 싸요.", exRu: "Кошивон немного тесный, но недорогой.", exEn: "A gosiwon is a bit small, but the price is cheap." },

      { id: "b1_u5_07", cat: "c2", word: "화장실", pos: "명사", ko: "씻거나 용변을 보는 공간", ru: "туалет, ванная", uk: "туалет, ванна", en: "bathroom, restroom", ex: "우리 집 화장실은 아주 깨끗해요.", exRu: "Ванная в нашем доме очень чистая.", exEn: "The bathroom in our house is very clean." },
      { id: "b1_u5_08", cat: "c2", word: "부엌", pos: "명사", ko: "음식을 만드는 공간", ru: "кухня", uk: "кухня", en: "kitchen", ex: "어머니께서 부엌에서 저녁을 요리해요.", exRu: "Мама готовит ужин на кухне.", exEn: "Mom is cooking dinner in the kitchen." },
      { id: "b1_u5_09", cat: "c2", word: "식탁", pos: "명사", ko: "밥을 먹을 때 쓰는 탁자", ru: "обеденный стол", uk: "обідній стіл", en: "dining table", ex: "식탁 위에 맛있는 과일이 있어요.", exRu: "На обеденном столе лежат вкусные фрукты.", exEn: "There is delicious fruit on the dining table." },
      { id: "b1_u5_10", cat: "c2", word: "냉장고", pos: "명사", ko: "음식을 차갑게 보관하는 가전제품", ru: "холодильник", uk: "холодильник", en: "refrigerator", ex: "냉장고 안에 시원한 물과 우유가 있어요.", exRu: "В холодильнике есть холодная вода и молоко.", exEn: "There is cold water and milk in the refrigerator." },
      { id: "b1_u5_11", cat: "c2", word: "전자렌지", pos: "명사", ko: "음식을 빠르게 데우는 기기 (표준어: 전자레인지)", ru: "микроволновая печь", uk: "мікрохвильова піч", en: "microwave", ex: "전자렌지로 도시락을 따뜻하게 데웠어요.", exRu: "Я разогрел ланч-бокс в микроволновке.", exEn: "I warmed up the lunchbox in the microwave." },
      { id: "b1_u5_12", cat: "c2", word: "가스렌지", pos: "명사", ko: "가스로 불을 켜 요리하는 기구 (표준어: 가스레인지)", ru: "газовая плита", uk: "газова плита", en: "gas stove", ex: "부엌에 가스렌지와 냉장고가 있어요.", exRu: "На кухне есть газовая плита и холодильник.", exEn: "There is a gas stove and a fridge in the kitchen." },
      { id: "b1_u5_13", cat: "c2", word: "거실", pos: "명사", ko: "가족이 모여 쉬는 넓은 공간", ru: "гостиная", uk: "вітальня", en: "living room", ex: "주말에 가족과 거실에서 텔레비전을 봐요.", exRu: "На выходных я смотрю телевизор с семьёй в гостиной.", exEn: "On weekends I watch TV with my family in the living room." },
      { id: "b1_u5_14", cat: "c2", word: "베란다", pos: "명사", ko: "집 바깥쪽에 붙은 공간", ru: "балкон", uk: "балкон", en: "balcony, veranda", ex: "베란다에 예쁜 꽃 화분이 많아요.", exRu: "На балконе много красивых цветочных горшков.", exEn: "There are many pretty flower pots on the balcony." },
      { id: "b1_u5_15", cat: "c2", word: "정원", pos: "명사", ko: "집 앞이나 뒤에 나무와 꽃을 가꾸는 뜰", ru: "сад", uk: "сад", en: "garden", ex: "할머니 댁에는 작고 예쁜 정원이 있어요.", exRu: "У бабушки дома есть маленький красивый сад.", exEn: "My grandmother's house has a small pretty garden." },
      { id: "b1_u5_16", cat: "c2", word: "침대", pos: "명사", ko: "잠을 자는 가구", ru: "кровать", uk: "ліжко", en: "bed", ex: "제 방에는 침대와 작은 책상이 있어요.", exRu: "В моей комнате есть кровать и маленький письменный стол.", exEn: "There is a bed and a small desk in my room." },
      { id: "b1_u5_17", cat: "c2", word: "창문", pos: "명사", ko: "빛과 바람이 들어오게 벽에 낸 문", ru: "окно", uk: "вікно", en: "window", ex: "아침에 일어나서 먼저 창문을 열어요.", exRu: "Проснувшись утром, я сначала открываю окно.", exEn: "When I wake up in the morning, I open the window first." },
      { id: "b1_u5_18", cat: "c2", word: "문", pos: "명사", ko: "사람이 드나드는 출입구", ru: "дверь", uk: "двері", en: "door", ex: "방에 들어갈 때 문을 꼭 닫아요.", exRu: "Заходя в комнату, обязательно закрываю дверь.", exEn: "When entering the room, I always close the door." },

      { id: "b1_u5_19", cat: "c3", word: "잠을 자다", pos: "표현", ko: "눈을 감고 수면을 취하다", ru: "спать", uk: "спати", en: "to sleep", ex: "저는 보통 밤 11시에 침대에서 잠을 자요.", exRu: "Я обычно ложусь спать в кровати в 11 вечера.", exEn: "I usually go to sleep in bed at 11 p.m." },
      { id: "b1_u5_20", cat: "c3", word: "깨끗하다", pos: "형용사", ko: "더럽지 않고 말끔하다", ru: "чистый", uk: "чистий", en: "clean", ex: "새로 이사한 집은 아주 깨끗해요.", exRu: "Дом, куда я переехал, очень чистый.", exEn: "The new house I moved into is very clean." },
      { id: "b1_u5_21", cat: "c3", word: "넓다", pos: "형용사", ko: "공간이나 면적이 크다", ru: "просторный", uk: "просторий, широкий", en: "spacious, wide", ex: "우리 집 거실은 아주 넓고 밝아요.", exRu: "Гостиная в нашем доме очень просторная и светлая.", exEn: "Our living room is very spacious and bright." },
      { id: "b1_u5_22", cat: "c3", word: "좁다", pos: "형용사", ko: "공간이나 면적이 작다", ru: "тесный", uk: "тісний, вузький", en: "narrow, cramped", ex: "원룸이 조금 좁지만 혼자 살기 좋아요.", exRu: "Студия немного тесная, но жить одному хорошо.", exEn: "The studio is a bit small, but nice for living alone." },
      { id: "b1_u5_23", cat: "c3", word: "멀다", pos: "형용사", ko: "거리가 떨어져 있다", ru: "далёкий", uk: "далекий", en: "far", ex: "집에서 회사까지 거리가 조금 멀어요.", exRu: "От дома до работы довольно далеко.", exEn: "It is a bit far from home to work." },
      { id: "b1_u5_24", cat: "c3", word: "가깝다 (가까워요)", pos: "형용사", ko: "거리가 얼마 되지 않다 (ㅂ 불규칙)", ru: "близкий", uk: "близький", en: "close, near", ex: "우리 집은 지하철역에서 가까워요.", exRu: "Наш дом близко к станции метро.", exEn: "My house is close to the subway station." },

      { id: "b1_u5_25", cat: "c4", word: "하지만", pos: "부사", ko: "앞 내용과 반대되는 내용을 이을 때", ru: "но", uk: "але", en: "but, however", ex: "방이 조금 좁아요. 하지만 아주 깨끗해요.", exRu: "Комната немного тесная. Но очень чистая.", exEn: "The room is a bit small. However, it's very clean." },
      { id: "b1_u5_26", cat: "c4", word: "그래서", pos: "부사", ko: "앞 내용이 원인이 되어 뒤 결과가 나올 때", ru: "поэтому", uk: "тому", en: "so, therefore", ex: "학교가 집에서 멀어요. 그래서 일찍 일어나요.", exRu: "Школа далеко от дома. Поэтому я встаю рано.", exEn: "School is far from home. So I wake up early." }
    ]
  },
  {
    id: 6,
    semester: "1-1",
    titleKo: "생일이 언제예요?",
    titleRu: "Когда у тебя день рождения?",
    titleUk: "Коли твій день народження?",
    titleEn: "When is your birthday?",
    grammar: [
      { form: "한자어 숫자 (1~100)", ru: "китайские числительные от 1 до 100", uk: "китайські числівники від 1 до 100", en: "Sino-Korean numbers (1–100)", ex: "제 생일은 5월 12일이에요." },
      { form: "부터 ~ 까지", ru: "«с… по…»", uk: "«з… по…»", en: "from ~ until ~", ex: "월요일부터 금요일까지 한국어를 배워요." },
      { form: "에 (시간) / 의 (소유)", ru: "에 — показатель времени; 의 — принадлежности", uk: "에 — показник часу; 의 — належності", en: "at/on (time) / 's (possessive)", ex: "내일 저녁에 친구의 생일 파티에 가요." }
    ],
    notes: [],
    categories: [
      { id: "c1", ko: "한자어 숫자", ru: "Китайские числительные", uk: "Китайські числівники", en: "Sino-Korean Numbers" },
      { id: "c2", ko: "날짜", ru: "Дни", uk: "Дні", en: "Days & Dates" },
      { id: "c3", ko: "의문사", ru: "Вопросительные слова", uk: "Питальні слова", en: "Question Words" },
      { id: "c4", ko: "행사와 날짜", ru: "События и даты", uk: "Події та дати", en: "Events & Dates" },
      { id: "c5", ko: "동사", ru: "Глаголы", uk: "Дієслова", en: "Verbs" }
    ],
    words: [
      { id: "b1_u6_01", cat: "c1", word: "일", pos: "수사", ko: "숫자 1", ru: "1 (один)", uk: "1 (один)", en: "1 (one)", ex: "새해 첫날은 일월 일일이에요.", exRu: "Первый день нового года — 1 января.", exEn: "New Year's Day is January 1st." },
      { id: "b1_u6_02", cat: "c1", word: "이", pos: "수사", ko: "숫자 2", ru: "2 (два)", uk: "2 (два)", en: "2 (two)", ex: "이월에는 방학이 있어요.", exRu: "В феврале (2-й месяц) есть каникулы.", exEn: "There is a vacation in February." },
      { id: "b1_u6_03", cat: "c1", word: "삼", pos: "수사", ko: "숫자 3", ru: "3 (три)", uk: "3 (три)", en: "3 (three)", ex: "한국 학교는 보통 삼월에 시작해요.", exRu: "Учебный год в Корее обычно начинается в марте.", exEn: "Korean schools usually start in March." },
      { id: "b1_u6_04", cat: "c1", word: "사", pos: "수사", ko: "숫자 4", ru: "4 (четыре)", uk: "4 (чотири)", en: "4 (four)", ex: "사월에는 예쁜 벚꽃이 펴요.", exRu: "В апреле цветёт красивая сакура.", exEn: "Pretty cherry blossoms bloom in April." },
      { id: "b1_u6_05", cat: "c1", word: "오", pos: "수사", ko: "숫자 5", ru: "5 (пять)", uk: "5 (п'ять)", en: "5 (five)", ex: "오월 오일은 어린이날이에요.", exRu: "5 мая — День защиты детей.", exEn: "May 5th is Children's Day." },
      { id: "b1_u6_06", cat: "c1", word: "육", pos: "수사", ko: "숫자 6", ru: "6 (шесть)", uk: "6 (шість)", en: "6 (six)", ex: "교실은 육 층에 있어요.", exRu: "Учебный кабинет находится на 6-м этаже.", exEn: "The classroom is on the 6th floor." },
      { id: "b1_u6_07", cat: "c1", word: "칠", pos: "수사", ko: "숫자 7", ru: "7 (семь)", uk: "7 (сім)", en: "7 (seven)", ex: "칠월부터 여름 휴가가 시작돼요.", exRu: "С июля начинаются летние отпуска.", exEn: "Summer vacation starts in July." },
      { id: "b1_u6_08", cat: "c1", word: "팔", pos: "수사", ko: "숫자 8", ru: "8 (восемь)", uk: "8 (вісім)", en: "8 (eight)", ex: "팔월에는 날씨가 아주 더워요.", exRu: "В августе погода очень жаркая.", exEn: "The weather is very hot in August." },
      { id: "b1_u6_09", cat: "c1", word: "구", pos: "수사", ko: "숫자 9", ru: "9 (девять)", uk: "9 (дев'ять)", en: "9 (nine)", ex: "제 생일은 구월 구일이에요.", exRu: "Мой день рождения 9 сентября.", exEn: "My birthday is September 9th." },
      { id: "b1_u6_10", cat: "c1", word: "십", pos: "수사", ko: "숫자 10", ru: "10 (десять)", uk: "10 (десять)", en: "10 (ten)", ex: "십월에는 날씨가 시원하고 좋아요.", exRu: "В октябре погода прохладная и приятная.", exEn: "In October the weather is cool and nice." },
      { id: "b1_u6_11", cat: "c1", word: "공", pos: "수사", ko: "숫자 0 (전화번호 등에 쓰임)", ru: "0 (ноль)", uk: "0 (нуль)", en: "0 (zero)", ex: "제 전화번호는 공일공으로 시작해요.", exRu: "Мой номер телефона начинается с 010.", exEn: "My phone number starts with 010." },

      { id: "b1_u6_12", cat: "c2", word: "오늘", pos: "명사", ko: "지금 지나가고 있는 이날", ru: "сегодня", uk: "сьогодні", en: "today", ex: "오늘이 바로 제 생일이에요!", exRu: "Сегодня как раз мой день рождения!", exEn: "Today is my birthday!" },
      { id: "b1_u6_13", cat: "c2", word: "내일", pos: "명사", ko: "오늘의 바로 다음 날", ru: "завтра", uk: "завтра", en: "tomorrow", ex: "내일 한국어 시험이 있어요.", exRu: "Завтра у меня экзамен по корейскому языку.", exEn: "I have a Korean exam tomorrow." },
      { id: "b1_u6_14", cat: "c2", word: "모레", pos: "명사", ko: "내일의 다음 날", ru: "послезавтра", uk: "післязавтра", en: "the day after tomorrow", ex: "모레부터 일주일 동안 휴가예요.", exRu: "Послезавтра начинается недельный отпуск.", exEn: "My one-week vacation starts the day after tomorrow." },
      { id: "b1_u6_15", cat: "c2", word: "월", pos: "의존명사", ko: "달을 세는 단위 (1월~12월)", ru: "месяц", uk: "місяць", en: "month (of the year)", ex: "지금은 몇 월이에요? 12월이에요.", exRu: "Какой сейчас месяц? Декабрь.", exEn: "What month is it now? It's December." },
      { id: "b1_u6_16", cat: "c2", word: "일", pos: "의존명사", ko: "날짜를 세는 단위 (1일~31일)", ru: "день (число)", uk: "день (число)", en: "day (of the month)", ex: "오늘은 12월 15일이에요.", exRu: "Сегодня 15 декабря.", exEn: "Today is December 15th." },

      { id: "b1_u6_17", cat: "c3", word: "언제", pos: "대명사/부사", ko: "어느 때를 묻는 말", ru: "когда", uk: "коли", en: "when", ex: "졸업식이 언제예요?", exRu: "Когда выпускной?", exEn: "When is the graduation ceremony?" },
      { id: "b1_u6_18", cat: "c3", word: "몇", pos: "관형사", ko: "날짜·수·시간을 물을 때 쓰는 말", ru: "который (про дату, сколько)", uk: "котрий, скільки", en: "what (date/number), how many", ex: "생일이 몇 월 며칠이에요?", exRu: "Какого числа и месяца ваш день рождения?", exEn: "What month and day is your birthday?" },

      { id: "b1_u6_19", cat: "c4", word: "생일", pos: "명사", ko: "태어난 날", ru: "день рождения", uk: "день народження", en: "birthday", ex: "민지 씨, 생일 축하해요!", exRu: "Минджи, с днём рождения!", exEn: "Minji, happy birthday!" },
      { id: "b1_u6_20", cat: "c4", word: "케이크", pos: "명사", ko: "생일이나 축하할 때 먹는 빵", ru: "торт", uk: "торт", en: "cake", ex: "친구 생일이라서 딸기 케이크를 샀어요.", exRu: "У друга день рождения, поэтому я купил клубничный торт.", exEn: "It's my friend's birthday, so I bought a strawberry cake." },
      { id: "b1_u6_21", cat: "c4", word: "미역국", pos: "명사", ko: "한국에서 생일에 먹는 전통 국", ru: "суп из водорослей (едят в день рождения)", uk: "суп з водоростей", en: "seaweed soup (birthday soup)", ex: "생일 아침에 엄마가 끓여 주신 미역국을 먹었어요.", exRu: "Утром в день рождения я ел суп из водорослей, который сварила мама.", exEn: "On my birthday morning, I ate seaweed soup Mom made." },
      { id: "b1_u6_22", cat: "c4", word: "생일 파티", pos: "명사", ko: "생일을 축하하려고 여는 모임", ru: "празднование дня рождения", uk: "святкування дня народження", en: "birthday party", ex: "토요일 저녁에 우리 집에서 생일 파티를 해요.", exRu: "В субботу вечером мы устраиваем вечеринку по случаю дня рождения у меня дома.", exEn: "We're having a birthday party at my place Saturday evening." },
      { id: "b1_u6_23", cat: "c4", word: "시험", pos: "명사", ko: "실력을 평가하는 테스트", ru: "экзамен", uk: "іспит", en: "exam, test", ex: "다음 주 월요일부터 수요일까지 시험 기간이에요.", exRu: "Со следующего понедельника по среду период экзаменов.", exEn: "Exam period is from next Monday to Wednesday." },
      { id: "b1_u6_24", cat: "c4", word: "결혼식", pos: "명사", ko: "부부가 되는 것을 축하하는 행사", ru: "свадьба", uk: "весілля", en: "wedding ceremony", ex: "이번 일요일에 친한 언니의 결혼식에 가요.", exRu: "В это воскресенье я иду на свадьбу близкой подруги.", exEn: "This Sunday I'm going to my close friend's wedding." },
      { id: "b1_u6_25", cat: "c4", word: "졸업식", pos: "명사", ko: "학교 과정을 마치는 행사", ru: "окончание учебы, выпускной", uk: "випускний", en: "graduation ceremony", ex: "2월 20일에 대학교 졸업식이 있어요.", exRu: "20 февраля состоится выпускной в университете.", exEn: "The university graduation ceremony is on February 20th." },
      { id: "b1_u6_26", cat: "c4", word: "휴가", pos: "명사", ko: "일이나 공부를 쉬는 기간", ru: "отпуск", uk: "відпустка", en: "vacation, holiday", ex: "여름 휴가에 바다로 여행을 가고 싶어요.", exRu: "В летний отпуск я хочу поехать на море.", exEn: "I want to travel to the sea during summer vacation." },
      { id: "b1_u6_27", cat: "c4", word: "전화번호", pos: "명사", ko: "전화를 걸기 위한 숫자 번호", ru: "номер телефона", uk: "номер телефону", en: "phone number", ex: "실례지만 전화번호가 몇 번이에요?", exRu: "Извините, какой у вас номер телефона?", exEn: "Excuse me, what is your phone number?" },

      { id: "b1_u6_28", cat: "c5", word: "오다 (와요)", pos: "동사", ko: "다른 곳에서 이쪽으로 이동하다", ru: "приходить", uk: "приходити", en: "to come", ex: "오늘 저녁에 친구들이 우리 집에 와요.", exRu: "Сегодня вечером друзья придут к нам домой.", exEn: "Friends are coming to my house tonight." }
    ]
  },
  {
    id: 7,
    semester: "1-1",
    titleKo: "오늘 뭐해요?",
    titleRu: "Что ты делаешь сегодня?",
    titleUk: "Що ти робиш сьогодні?",
    titleEn: "What are you doing today?",
    grammar: [
      { form: "한자어 숫자 (100~9,999)", ru: "китайские числительные от 100 до 9 999", uk: "китайські числівники 100–9 999", en: "Sino-Korean numbers (100–9,999)", ex: "이 커피는 삼천오백 원이에요." },
      { form: "-았/었-", ru: "показатель прошедшего времени", uk: "показник минулого часу", en: "past tense", ex: "어제 친구와 영화를 봤어요." },
      { form: "-지 않다", ru: "отрицательная форма действия", uk: "заперечна форма дії", en: "do not (long negation)", ex: "저는 매운 음식을 먹지 않아요." },
      { form: "마다", ru: "частица «каждый» (регулярность)", uk: "частка «кожен»", en: "every (time/day)", ex: "주말마다 공원에서 산책해요." }
    ],
    notes: [],
    categories: [],
    words: []
  },
  {
    id: 8,
    semester: "1-1",
    titleKo: "주말에 뭐 해요?",
    titleRu: "Что ты делаешь на выходных?",
    titleUk: "Що ти робиш на вихідних?",
    titleEn: "What do you do on weekends?",
    grammar: [
      { form: "고유어 숫자 (1~19) & 시간", ru: "корейские числительные 1–19 и время", uk: "корейські числівники 1–19 та час", en: "Native Korean numbers (1–19) & time", ex: "지금 오후 세 시 반이에요." },
      { form: "-지만", ru: "союз «но»", uk: "сполучник «але»", en: "but, although", ex: "피곤하지만 한국어 공부가 재미있어요." },
      { form: "-(으)러 가다", ru: "идти, чтобы сделать что-то", uk: "йти, щоб зробити щось", en: "to go in order to (do)", ex: "주말에 친구와 밥을 먹으러 가요." }
    ],
    notes: [],
    categories: [],
    words: []
  },
  {
    id: 9,
    semester: "1-2",
    titleKo: "저희 가족이에요",
    titleRu: "Это моя семья",
    titleUk: "Це моя сім'я",
    titleEn: "This is my family",
    grammar: [
      { form: "고유어 숫자 (20~99)", ru: "корейские числительные от 20 до 99", uk: "корейські числівники 20–99", en: "Native Korean numbers (20–99)", ex: "할머니께서는 일흔 살이세요." },
      { form: "께서 / -(으)시-", ru: "вежливый показатель подлежащего и суффикс вежливости", uk: "ввічливий показник підмета і суфікс", en: "honorific subject & verb suffix", ex: "아버지께서 회사에서 일하세요." },
      { form: "-아/어서 (순서) & ㄹ 탈락", ru: "последовательность действий; выпадение ㄹ", uk: "послідовність дій; випадіння ㄹ", en: "and then (sequence) & ㄹ irregular", ex: "집에 가서 가족과 저녁을 먹어요." }
    ],
    notes: [],
    categories: [],
    words: []
  },
  {
    id: 10,
    semester: "1-2",
    titleKo: "뭐 먹을 거예요?",
    titleRu: "Что будешь есть?",
    titleUk: "Що ти будеш їсти?",
    titleEn: "What are you going to eat?",
    grammar: [
      { form: "-(으)ㄹ 거예요", ru: "будущее время, план", uk: "майбутній час, план", en: "will / going to (future plan)", ex: "오늘 점심에는 비빔밥을 먹을 거예요." },
      { form: "-아/어 주다", ru: "вежливая просьба / действие для кого-то", uk: "дія для когось / ввічливе прохання", en: "to do (something) for someone", ex: "물 한 잔만 갖다 주세요." },
      { form: "ㅂ 불규칙", ru: "неправильные основы на -ㅂ (맵다 → 매워요)", uk: "неправильні основи на -ㅂ", en: "ㅂ irregular verbs/adjectives", ex: "떡볶이가 조금 맵지만 맛있어요." }
    ],
    notes: [],
    categories: [
      { id: "c1", ko: "식재료와 식당", ru: "Продукты, ресторан", uk: "Продукти, ресторан", en: "Ingredients & Restaurant" },
      { id: "c2", ko: "형용사", ru: "Прилагательные", uk: "Прикметники", en: "Adjectives" },
      { id: "c3", ko: "동사", ru: "Глаголы", uk: "Дієслова", en: "Verbs" },
      { id: "c4", ko: "한국 음식", ru: "Блюда корейской кухни", uk: "Страви корейської кухні", en: "Korean Dishes" }
    ],
    words: [
      { id: "b1_u10_01", cat: "c1", word: "고기", pos: "명사", ko: "소, 돼지, 닭 등의 살", ru: "мясо", uk: "м'ясо", en: "meat", ex: "주말에 친구들과 식당에서 고기를 구워 먹을 거예요.", exRu: "На выходных мы с друзьями будем жарить и есть мясо в ресторане.", exEn: "On the weekend I'll grill and eat meat with friends at a restaurant." },
      { id: "b1_u10_02", cat: "c1", word: "야채", pos: "명사", ko: "먹을 수 있는 채소", ru: "овощи", uk: "овочі", en: "vegetables", ex: "건강을 위해 매일 신선한 야채를 많이 먹어요.", exRu: "Для здоровья я каждый день ем много свежих овощей.", exEn: "For my health, I eat lots of fresh vegetables every day." },
      { id: "b1_u10_03", cat: "c1", word: "생선", pos: "명사", ko: "먹는 물고기", ru: "рыба", uk: "риба", en: "fish (for eating)", ex: "저는 고기보다 구운 생선을 더 좋아해요.", exRu: "Я люблю жареную рыбу больше, чем мясо.", exEn: "I like grilled fish more than meat." },
      { id: "b1_u10_04", cat: "c1", word: "계란", pos: "명사", ko: "닭의 알", ru: "яйцо", uk: "яйце", en: "egg", ex: "아침에 따뜻한 계란 프라이를 만들어 먹었어요.", exRu: "Утром я пожарил и съел тёплую яичницу.", exEn: "In the morning I made and ate a warm fried egg." },
      { id: "b1_u10_05", cat: "c1", word: "샌드위치", pos: "명사", ko: "빵 사이에 채소·햄·치즈 등을 넣은 음식", ru: "сэндвич", uk: "сендвіч", en: "sandwich", ex: "바쁠 때는 점심으로 샌드위치와 커피를 먹어요.", exRu: "Когда я занят, на обед ем сэндвич и пью кофе.", exEn: "When I'm busy, I eat a sandwich and coffee for lunch." },
      { id: "b1_u10_06", cat: "c1", word: "버터", pos: "명사", ko: "우유로 만든 고소한 기름", ru: "масло (сливочное)", uk: "вершкове масло", en: "butter", ex: "따뜻한 빵에 버터를 발라 먹으면 맛있어요.", exRu: "Вкусно намазать сливочное масло на тёплый хлеб.", exEn: "It's delicious to spread butter on warm bread." },
      { id: "b1_u10_07", cat: "c1", word: "빵", pos: "명사", ko: "밀가루를 반죽해 구운 음식", ru: "хлеб", uk: "хліб", en: "bread", ex: "집 앞 빵집의 빵이 아주 부드럽고 맛있어요.", exRu: "Хлеб в пекарне перед домом очень мягкий и вкусный.", exEn: "The bread from the bakery in front of my house is very soft and tasty." },
      { id: "b1_u10_08", cat: "c1", word: "햄", pos: "명사", ko: "돼지고기를 가공해 만든 음식", ru: "ветчина", uk: "шинка", en: "ham", ex: "김밥 안에 햄과 계란, 야채가 들어 있어요.", exRu: "Внутри кимпаба есть ветчина, яйцо и овощи.", exEn: "There is ham, egg, and vegetables inside the kimbap." },
      { id: "b1_u10_09", cat: "c1", word: "치즈", pos: "명사", ko: "우유를 발효해 만든 식품", ru: "сыр", uk: "сир", en: "cheese", ex: "매운 떡볶이에 치즈를 넣으면 덜 매워요.", exRu: "Если добавить сыр в острые ттокпокки, будет менее остро.", exEn: "If you add cheese to spicy tteokbokki, it's less spicy." },
      { id: "b1_u10_10", cat: "c1", word: "반찬", pos: "명사", ko: "밥과 함께 먹는 여러 가지 음식", ru: "закуски (панчхан)", uk: "закуски (панчхан)", en: "side dishes (banchan)", ex: "이 한국 식당은 반찬이 다양하고 맛있어요.", exRu: "В этом корейском ресторане разнообразные и вкусные закуски.", exEn: "This Korean restaurant has diverse and tasty side dishes." },
      { id: "b1_u10_11", cat: "c1", word: "국", pos: "명사", ko: "국물이 있는 한국 음식", ru: "суп", uk: "суп", en: "soup", ex: "아침에 따뜻한 국과 밥을 먹었어요.", exRu: "Утром я поел тёплого супа с рисом.", exEn: "I ate warm soup and rice in the morning." },
      { id: "b1_u10_12", cat: "c1", word: "티슈", pos: "명사", ko: "입이나 손을 닦는 얇은 종이", ru: "салфетка", uk: "серветка", en: "tissue, napkin", ex: "저기요, 티슈 좀 주시겠어요?", exRu: "Простите, не дадите салфетку?", exEn: "Excuse me, could you give me some tissues?" },
      { id: "b1_u10_13", cat: "c1", word: "포크", pos: "명사", ko: "음식을 찍어 먹는 서양 식기", ru: "вилка", uk: "виделка", en: "fork", ex: "젓가락이 불편하면 포크를 달라고 하세요.", exRu: "Если неудобно есть палочками, попросите вилку.", exEn: "If chopsticks are uncomfortable, ask for a fork." },
      { id: "b1_u10_14", cat: "c1", word: "수저", pos: "명사", ko: "숟가락과 젓가락을 함께 이르는 말", ru: "ложка и палочки", uk: "ложка і палички", en: "spoon and chopsticks", ex: "식탁 옆 서랍 안에 수저와 티슈가 있어요.", exRu: "В ящике сбоку стола лежат ложки с палочками и салфетки.", exEn: "There are spoons, chopsticks, and tissues in the side drawer of the table." },
      { id: "b1_u10_15", cat: "c1", word: "숟가락", pos: "명사", ko: "밥이나 국을 떠먹는 도구", ru: "ложка", uk: "ложка", en: "spoon", ex: "한국에서는 밥과 국을 숟가락으로 먹어요.", exRu: "В Корее рис и суп едят ложкой.", exEn: "In Korea, people eat rice and soup with a spoon." },
      { id: "b1_u10_16", cat: "c1", word: "젓가락", pos: "명사", ko: "반찬이나 면을 집어 먹는 도구", ru: "палочки для еды", uk: "палички для їжі", en: "chopsticks", ex: "이제 한국 젓가락을 아주 잘 사용해요.", exRu: "Теперь я очень хорошо пользуюсь корейскими палочками.", exEn: "Now I use Korean chopsticks very well." },
      { id: "b1_u10_17", cat: "c1", word: "메뉴", pos: "명사", ko: "식당에서 파는 음식 목록", ru: "меню", uk: "меню", en: "menu", ex: "이 식당에서 제일 맛있는 메뉴가 뭐예요?", exRu: "Какое самое вкусное блюдо в меню этого ресторана?", exEn: "What is the most delicious item on the menu here?" },
      { id: "b1_u10_18", cat: "c1", word: "자리", pos: "명사", ko: "사람이 앉을 수 있는 곳", ru: "место", uk: "місце", en: "seat, place", ex: "창문 옆에 빈 자리가 있어요. 저기에 앉아요.", exRu: "У окна есть свободное место. Давайте сядем туда.", exEn: "There's an empty seat by the window. Let's sit there." },
      { id: "b1_u10_19", cat: "c1", word: "개", pos: "의존명사", ko: "사물이나 음식 등을 세는 단위", ru: "счётное слово (штука)", uk: "лічильне слово (штука)", en: "counter for items", ex: "여기 김밥 두 개하고 냉면 하나 주세요.", exRu: "Дайте, пожалуйста, два кимпаба и один нэнмён.", exEn: "Please give me two kimbaps and one naengmyeon." },

      { id: "b1_u10_20", cat: "c2", word: "많다", pos: "형용사", ko: "수나 양이 크다", ru: "много", uk: "багато", en: "many, much, a lot", ex: "점심시간이라서 식당에 사람이 아주 많아요.", exRu: "Сейчас обеденное время, поэтому в ресторане очень много людей.", exEn: "It's lunchtime, so there are a lot of people in the restaurant." },
      { id: "b1_u10_21", cat: "c2", word: "적다", pos: "형용사", ko: "수나 양이 작다", ru: "мало", uk: "мало", en: "few, little", ex: "이 음식은 양이 조금 적지만 아주 맛있어요.", exRu: "Порция этого блюда небольшая, но оно очень вкусное.", exEn: "The portion of this dish is a bit small, but it's very tasty." },
      { id: "b1_u10_22", cat: "c2", word: "맵다", pos: "형용사", ko: "고추처럼 혀가 얼얼한 맛이 있다 (매워요)", ru: "острый", uk: "гострий", en: "spicy", ex: "김치찌개가 조금 매워요. 물을 주세요.", exRu: "Кимчи-ччигэ немного острый. Дайте, пожалуйста, воды.", exEn: "The kimchi stew is a bit spicy. Please give me some water." },
      { id: "b1_u10_23", cat: "c2", word: "뜨겁다", pos: "형용사", ko: "온도가 아주 높다 (뜨거워요)", ru: "горячий", uk: "гарячий", en: "hot (to touch/eat)", ex: "국이 아주 뜨거우니까 천천히 드세요.", exRu: "Суп очень горячий, поэтому ешьте не спеша.", exEn: "The soup is very hot, so eat slowly." },
      { id: "b1_u10_24", cat: "c2", word: "부드럽다", pos: "형용사", ko: "딱딱하지 않고 연하다 (부드러워요)", ru: "мягкий, нежный", uk: "м'який, ніжний", en: "soft, tender", ex: "이 불고기는 고기가 정말 부드러워요.", exRu: "В этом пульгоги мясо действительно нежное.", exEn: "The meat in this bulgogi is really tender." },
      { id: "b1_u10_25", cat: "c2", word: "차갑다", pos: "형용사", ko: "온도가 낮고 시원하다 (차가워요)", ru: "холодный", uk: "холодний", en: "cold (to touch/drink)", ex: "더운 여름에는 차가운 냉면이 최고예요.", exRu: "Жарким летом холодный нэнмён — лучше всего.", exEn: "In hot summer, cold naengmyeon is the best." },

      { id: "b1_u10_26", cat: "c3", word: "돕다", pos: "동사", ko: "남의 일을 거들어 힘을 보태다 (도와요)", ru: "помогать", uk: "допомагати", en: "to help", ex: "부엌에서 어머니의 요리를 도와 드렸어요.", exRu: "Я помог маме с готовкой на кухне.", exEn: "I helped my mom cook in the kitchen." },
      { id: "b1_u10_27", cat: "c3", word: "주다", pos: "동사", ko: "물건이나 음식을 남에게 건네다", ru: "давать", uk: "давати", en: "to give", ex: "사장님, 여기 메뉴판 좀 주세요.", exRu: "Хозяин, дайте, пожалуйста, меню.", exEn: "Excuse me, please give me a menu." },
      { id: "b1_u10_28", cat: "c3", word: "앉다", pos: "동사", ko: "의자나 자리에 몸을 대다", ru: "садиться", uk: "сідати", en: "to sit", ex: "어서 오세요! 편한 자리에 앉으세요.", exRu: "Добро пожаловать! Садитесь на любое удобное место.", exEn: "Welcome! Please sit in a comfortable seat." },
      { id: "b1_u10_29", cat: "c3", word: "식사하다", pos: "동사", ko: "밥을 먹다", ru: "принимать пищу", uk: "їсти, обідати", en: "to have a meal", ex: "수업이 끝나고 친구들과 같이 식사할 거예요.", exRu: "После занятий мы поедим вместе с друзьями.", exEn: "After class, I'll have a meal with my friends." },
      { id: "b1_u10_30", cat: "c3", word: "계산하다", pos: "동사", ko: "먹은 음식 값을 치르다", ru: "рассчитываться, оплачивать", uk: "розраховуватися", en: "to pay (the bill)", ex: "오늘은 제가 카드로 계산할게요.", exRu: "Сегодня я расплачусь картой.", exEn: "I'll pay by card today." },
      { id: "b1_u10_31", cat: "c3", word: "주문하다", pos: "동사", ko: "식당에서 먹을 음식을 시키다", ru: "заказывать", uk: "замовляти", en: "to order", ex: "저희 비빔밥 하나하고 불고기 하나 주문할게요.", exRu: "Мы закажем один пибимпап и один пульгоги.", exEn: "We'll order one bibimbap and one bulgogi." },
      { id: "b1_u10_32", cat: "c3", word: "포장하다", pos: "동사", ko: "음식을 집에 가져갈 수 있게 싸다", ru: "упаковывать (на вынос)", uk: "пакувати (з собою)", en: "to pack (for takeout)", ex: "떡볶이 1인분 포장해 주세요.", exRu: "Упакуйте, пожалуйста, одну порцию ттокпокки с собой.", exEn: "Please pack one serving of tteokbokki to go." },

      { id: "b1_u10_33", cat: "c4", word: "비빔밥", pos: "명사", ko: "밥에 나물, 고기, 고추장을 넣고 비벼 먹는 음식", ru: "пибимпап (рис с овощами, мясом и соусом)", uk: "пібімпап", en: "bibimbap", ex: "저는 야채가 많이 들어 있는 비빔밥을 좋아해요.", exRu: "Я люблю пибимпап, в котором много овощей.", exEn: "I like bibimbap with lots of vegetables." },
      { id: "b1_u10_34", cat: "c4", word: "불고기", pos: "명사", ko: "달콤짭짤한 양념에 재운 고기를 구운 요리", ru: "пульгоги (маринованное жареное мясо)", uk: "пульгогі", en: "bulgogi", ex: "불고기는 맵지 않아서 외국인들도 잘 먹어요.", exRu: "Пульгоги не острое, поэтому иностранцы его тоже любят.", exEn: "Bulgogi isn't spicy, so foreigners enjoy it too." },
      { id: "b1_u10_35", cat: "c4", word: "볶음밥", pos: "명사", ko: "밥과 재료를 기름에 볶아 만든 음식", ru: "поккымпап (жареный рис)", uk: "поккимпап (смажений рис)", en: "fried rice", ex: "집에서 김치 볶음밥을 자주 만들어 먹어요.", exRu: "Дома я часто готовлю жареный рис с кимчи.", exEn: "I often make kimchi fried rice at home." },
      { id: "b1_u10_36", cat: "c4", word: "덮밥", pos: "명사", ko: "밥 위에 반찬이나 요리를 얹어 먹는 음식", ru: "топпап (рис с начинкой сверху)", uk: "топпап (рис із начинкою зверху)", en: "rice bowl (deopbap)", ex: "점심으로 연어 덮밥을 먹으러 갈 거예요.", exRu: "На обед я пойду есть рис с лососем.", exEn: "I'm going to go eat salmon rice bowl for lunch." },
      { id: "b1_u10_37", cat: "c4", word: "떡볶이", pos: "명사", ko: "떡을 매콤달콤한 고추장 양념에 볶은 음식", ru: "ттокпокки (рисовые клёцки в остром соусе)", uk: "ттокпоккі", en: "tteokbokki", ex: "학교 앞에서 친구와 매운 떡볶이를 먹었어요.", exRu: "Я поел острые ттокпокки с другом перед школой.", exEn: "I ate spicy tteokbokki with my friend in front of school." },
      { id: "b1_u10_38", cat: "c4", word: "김밥", pos: "명사", ko: "김에 밥과 여러 재료를 넣고 말아 썬 음식", ru: "кимпаб (роллы с рисом и овощами)", uk: "кімпаб", en: "kimbap", ex: "소풍 갈 때 참치 김밥을 포장해서 갔어요.", exRu: "На пикник я взял с собой кимпаб с тунцом.", exEn: "I got tuna kimbap to go for the picnic." },
      { id: "b1_u10_39", cat: "c4", word: "냉면", pos: "명사", ko: "차가운 육수나 양념에 먹는 메밀국수", ru: "нэнмён (холодная гречневая лапша)", uk: "ненмьон (холодна локшина)", en: "naengmyeon (cold noodles)", ex: "날씨가 더워서 시원한 물냉면을 주문했어요.", exRu: "Погода жаркая, поэтому я заказал прохладный нэнмён в бульоне.", exEn: "It was hot, so I ordered cool mul-naengmyeon." }
    ]
  },
  {
    id: 11,
    semester: "1-2",
    titleKo: "예쁜 원피스를 샀어요.",
    titleRu: "Я купила красивое платье",
    titleUk: "Я купила гарну сукню",
    titleEn: "I bought a pretty dress.",
    grammar: [
      { form: "-(으)ㄴ (형용사 관형형)", ru: "описательная форма прилагательного", uk: "описова форма прикметника", en: "adjective modifier", ex: "백화점에서 예쁜 원피스를 샀어요." },
      { form: "-(으)ㄹ 수 있다/없다", ru: "возможность или невозможность", uk: "можливість або неможливість", en: "can / cannot", ex: "이 옷을 입어 볼 수 있어요?" },
      { form: "-아/어 보다", ru: "вежливое предложение / попробовать сделать", uk: "спробувати зробити", en: "to try (doing)", ex: "이 구두를 한 번 신어 보세요." }
    ],
    notes: [],
    categories: [],
    words: []
  },
  {
    id: 12,
    semester: "1-2",
    titleKo: "어디에 여행 갈까요?",
    titleRu: "Куда поедем в путешествие?",
    titleUk: "Куди поїдемо в подорож?",
    titleEn: "Where shall we travel?",
    grammar: [
      { form: "-아/어서 (이유)", ru: "причина", uk: "причина", en: "because / so", ex: "제주도는 경치가 예뻐서 인기가 많아요." },
      { form: "-(으)ㄹ까요?", ru: "вопросительная форма предложения", uk: "питальна форма пропозиції", en: "shall we...?", ex: "이번 주말에 부산에 갈까요?" },
      { form: "-는 (동사 관형형)", ru: "описательная форма глагола", uk: "описова форма дієслова", en: "present verb modifier", ex: "지금 듣는 노래가 정말 좋아요." }
    ],
    notes: [],
    categories: [],
    words: []
  },
  {
    id: 13,
    semester: "1-2",
    titleKo: "경복궁에 어떻게 가요?",
    titleRu: "Как добраться до Кёнбоккуна?",
    titleUk: "Як дістатися до Кьонбоккуну?",
    titleEn: "How do I get to Gyeongbokgung?",
    grammar: [
      { form: "-(으)로", ru: "творительный падеж (транспорт, направление)", uk: "орудний відмінок (транспорт, напрямок)", en: "by (means) / toward", ex: "지하철로 경복궁에 가요." },
      { form: "에서 ~ 까지", ru: "начальная и конечная точка маршрута", uk: "початкова і кінцева точка маршруту", en: "from ~ to ~ (places)", ex: "집에서 학교까지 30분 걸려요." },
      { form: "보다", ru: "сравнение («чем»)", uk: "порівняння («ніж»)", en: "more than", ex: "버스보다 지하철이 더 빨라요." }
    ],
    notes: [],
    categories: [],
    words: []
  },
  {
    id: 14,
    semester: "1-2",
    titleKo: "오늘 날씨가 참 좋지요?",
    titleRu: "Сегодня ведь отличная погода?",
    titleUk: "Сьогодні чудова погода, правда?",
    titleEn: "The weather is really nice today, isn't it?",
    grammar: [
      { form: "-지요?", ru: "«не правда ли?»", uk: "«чи не так?»", en: "isn't it? / right?", ex: "오늘 날씨가 정말 따뜻하지요?" },
      { form: "-(으)니까", ru: "причина (отличие от -아/어서)", uk: "причина (відмінність від -아/어서)", en: "because / since (with imperatives/suggestions)", ex: "비가 오니까 우산을 가지고 가세요." },
      { form: "-(으)ㄹ 때", ru: "«когда»", uk: "«коли»", en: "when (doing)", ex: "봄이 올 때 예쁜 벚꽃이 펴요." }
    ],
    notes: [
      {
        titleKo: "우산을 쓰다 표현",
        titleRu: "Выражение 우산을 쓰다",
        titleUk: "Вираз 우산을 쓰다",
        titleEn: "Expression: 우산을 쓰다",
        points: [
          {
            label: "우산을 쓰다",
            ru: "Слово 우산 (зонт) в корейском языке используется с глаголом 쓰다: 우산을 쓰다 — «идти под зонтиком / раскрыть и держать зонт».",
            uk: "Слово 우산 (парасолька) вживається з дієсловом 쓰다: 우산을 쓰다 — «йти під парасолькою».",
            en: "In Korean, 우산 (umbrella) pairs with the verb 쓰다: 우산을 쓰다 means 'to use/hold an umbrella'.",
            ko: "비가 올 때 우산을 펼쳐 드는 것을 '우산을 쓰다'라고 합니다."
          }
        ],
        examples: [
          { ko: "밖에 비가 오니까 우산을 쓰고 나가세요.", ru: "На улице идёт дождь, поэтому выходите под зонтиком.", en: "It's raining outside, so go out with an umbrella." }
        ]
      }
    ],
    categories: [
      { id: "c1", ko: "날씨", ru: "Погода", uk: "Погода", en: "Weather" },
      { id: "c2", ko: "소품·옷", ru: "Аксессуары", uk: "Аксесуари", en: "Accessories" },
      { id: "c3", ko: "계절과 자연", ru: "Сезоны и природные явления", uk: "Пори року та природа", en: "Seasons & Nature" },
      { id: "c4", ko: "동사와 형용사", ru: "Глаголы и прилагательные", uk: "Дієслова та прикметники", en: "Verbs & Adjectives" }
    ],
    words: [
      { id: "b1_u14_01", cat: "c1", word: "따뜻하다", pos: "형용사", ko: "춥지도 덥지도 않고 포근하다", ru: "тёплый", uk: "теплий", en: "warm", ex: "봄에는 날씨가 따뜻해서 산책하기 좋아요.", exRu: "Весной погода тёплая, поэтому хорошо гулять.", exEn: "In spring the weather is warm, so it's nice for walking." },
      { id: "b1_u14_02", cat: "c1", word: "춥다", pos: "형용사", ko: "기온이 낮아 몸이 시리다 (추워요)", ru: "холодный", uk: "холодний", en: "cold (weather)", ex: "겨울에는 바람이 불어서 아주 추워요.", exRu: "Зимой дует ветер, и очень холодно.", exEn: "In winter the wind blows and it's very cold." },
      { id: "b1_u14_03", cat: "c1", word: "덥다", pos: "형용사", ko: "기온이 높아 땀이 난다 (더워요)", ru: "жаркий", uk: "спекотний", en: "hot (weather)", ex: "한국의 8월은 정말 더워요.", exRu: "Август в Корее очень жаркий.", exEn: "August in Korea is really hot." },
      { id: "b1_u14_04", cat: "c1", word: "쌀쌀하다", pos: "형용사", ko: "조금 춥고 서늘하다", ru: "прохладный, промозглый", uk: "прохолодний", en: "chilly", ex: "아침저녁으로 날씨가 조금 쌀쌀해요.", exRu: "По утрам и вечерам погода немного прохладная.", exEn: "The weather is a bit chilly in the mornings and evenings." },
      { id: "b1_u14_05", cat: "c1", word: "비가 오다", pos: "표현", ko: "하늘에서 비가 내리다", ru: "идёт дождь", uk: "іде дощ", en: "to rain", ex: "오후부터 비가 오니까 우산을 가지고 가세요.", exRu: "После обеда пойдёт дождь, поэтому возьмите с собой зонт.", exEn: "It's going to rain from the afternoon, so take an umbrella." },
      { id: "b1_u14_06", cat: "c1", word: "눈이 오다", pos: "표현", ko: "하늘에서 눈이 내리다", ru: "идёт снег", uk: "іде сніг", en: "to snow", ex: "올해 처음으로 하얀 눈이 와요!", exRu: "В этом году впервые идёт белый снег!", exEn: "White snow is falling for the first time this year!" },
      { id: "b1_u14_07", cat: "c1", word: "맑다", pos: "형용사", ko: "구름 없이 하늘이 깨끗하다", ru: "ясный (о погоде)", uk: "ясний (про погоду)", en: "clear, sunny", ex: "오늘은 구름이 하나도 없고 하늘이 아주 맑아요.", exRu: "Сегодня ни облачка, и небо очень ясное.", exEn: "Today there isn't a single cloud and the sky is very clear." },
      { id: "b1_u14_08", cat: "c1", word: "흐리다", pos: "형용사", ko: "하늘에 구름이 가득 끼다", ru: "пасмурный", uk: "похмурий", en: "cloudy", ex: "하늘이 흐린 걸 보니 곧 비가 올 것 같아요.", exRu: "Небо пасмурное — кажется, скоро пойдёт дождь.", exEn: "Looking at the cloudy sky, it seems like it'll rain soon." },
      { id: "b1_u14_09", cat: "c1", word: "바람이 불다", pos: "표현", ko: "공기가 세게 움직이다", ru: "дует ветер", uk: "дме вітер", en: "for wind to blow", ex: "가을에는 시원한 바람이 불어요.", exRu: "Осенью дует прохладный ветер.", exEn: "A cool breeze blows in autumn." },
      { id: "b1_u14_10", cat: "c1", word: "기온", pos: "명사", ko: "공기의 온도", ru: "температура воздуха", uk: "температура повітря", en: "air temperature", ex: "내일은 오늘보다 기온이 많이 내려갈 거예요.", exRu: "Завтра температура воздуха опустится намного ниже, чем сегодня.", exEn: "Tomorrow the temperature will drop much lower than today." },
      { id: "b1_u14_11", cat: "c1", word: "도", pos: "의존명사", ko: "온도를 세는 단위 (°C)", ru: "градус", uk: "градус", en: "degree (°C)", ex: "오늘 낮 기온은 영상 20도예요.", exRu: "Дневная температура сегодня плюс 20 градусов.", exEn: "Today's daytime temperature is 20 degrees above zero." },
      { id: "b1_u14_12", cat: "c1", word: "영하", pos: "명사", ko: "0도보다 낮은 온도 (-)", ru: "ниже нуля (минус)", uk: "нижче нуля (мінус)", en: "below zero (minus)", ex: "오늘 아침 기온이 영하 5도라서 정말 추워요.", exRu: "Сегодня утром температура минус 5 градусов, очень холодно.", exEn: "This morning's temperature is minus 5 degrees, so it's freezing." },
      { id: "b1_u14_13", cat: "c1", word: "영상", pos: "명사", ko: "0도보다 높은 온도 (+)", ru: "выше нуля (плюс)", uk: "вище нуля (плюс)", en: "above zero (plus)", ex: "오후에는 기온이 영상 3도까지 올라가요.", exRu: "Днём температура поднимется до плюс 3 градусов.", exEn: "In the afternoon, the temperature will rise to 3 degrees above zero." },

      { id: "b1_u14_14", cat: "c2", word: "우산", pos: "명사", ko: "비를 막기 위해 머리 위에 쓰는 도구", ru: "зонтик", uk: "парасолька", en: "umbrella", ex: "비가 올 때 노란 우산을 쓰고 나가요.", exRu: "Когда идёт дождь, я выхожу с жёлтым зонтиком.", exEn: "When it rains, I go out with my yellow umbrella." },
      { id: "b1_u14_15", cat: "c2", word: "코트", pos: "명사", ko: "추울 때 겉에 입는 긴 외투", ru: "пальто", uk: "пальто", en: "coat", ex: "날씨가 쌀쌀하니까 따뜻한 코트를 입으세요.", exRu: "Погода прохладная, поэтому наденьте тёплое пальто.", exEn: "It's chilly, so wear a warm coat." },

      { id: "b1_u14_16", cat: "c3", word: "봄", pos: "명사", ko: "꽃이 피고 따뜻한 계절", ru: "весна", uk: "весна", en: "spring", ex: "저는 따뜻한 봄을 제일 좋아해요.", exRu: "Я больше всего люблю тёплую весну.", exEn: "I like warm spring the most." },
      { id: "b1_u14_17", cat: "c3", word: "여름", pos: "명사", ko: "덥고 비가 자주 오는 계절", ru: "лето", uk: "літо", en: "summer", ex: "여름에는 시원한 바다에 놀러 가요.", exRu: "Летом мы ездим отдыхать на прохладное море.", exEn: "In summer we go to the cool sea." },
      { id: "b1_u14_18", cat: "c3", word: "가을", pos: "명사", ko: "선선하고 단풍이 드는 계절", ru: "осень", uk: "осінь", en: "autumn, fall", ex: "가을에는 하늘이 높고 정말 맑아요.", exRu: "Осенью небо высокое и очень ясное.", exEn: "In autumn the sky is high and very clear." },
      { id: "b1_u14_19", cat: "c3", word: "겨울", pos: "명사", ko: "춥고 눈이 오는 계절", ru: "зима", uk: "зима", en: "winter", ex: "겨울에는 스키를 타러 산에 가요.", exRu: "Зимой мы ездим в горы кататься на лыжах.", exEn: "In winter we go to the mountains to ski." },
      { id: "b1_u14_20", cat: "c3", word: "계절", pos: "명사", ko: "봄·여름·가을·겨울의 철", ru: "сезон, время года", uk: "пора року, сезон", en: "season", ex: "한국에는 사계절이 뚜렷해요. 어떤 계절을 좋아해요?", exRu: "В Корее чётко выражены четыре времени года. Какой сезон вам нравится?", exEn: "Korea has four distinct seasons. Which season do you like?" },
      { id: "b1_u14_21", cat: "c3", word: "꽃이 피다 (꽃이 펴요)", pos: "표현", ko: "꽃봉오리가 활짝 열리다", ru: "цветы цветут", uk: "квіти цвітуть", en: "flowers bloom", ex: "4월이 되면 공원에 예쁜 꽃이 펴요.", exRu: "Когда наступает апрель, в парке расцветают красивые цветы.", exEn: "When April comes, pretty flowers bloom in the park." },
      { id: "b1_u14_22", cat: "c3", word: "벚꽃", pos: "명사", ko: "봄에 피는 연분홍색 꽃", ru: "цветущая сакура", uk: "квітуча сакура", en: "cherry blossoms", ex: "주말에 친구와 벚꽃을 구경하러 갈 거예요.", exRu: "На выходных я пойду с другом любоваться сакурой.", exEn: "This weekend I'll go see the cherry blossoms with my friend." },
      { id: "b1_u14_23", cat: "c3", word: "단풍", pos: "명사", ko: "가을에 빨갛고 노랗게 물든 나뭇잎", ru: "осенние разноцветные листья", uk: "осіннє листя", en: "autumn foliage", ex: "가을에 산에 가면 아름다운 단풍을 볼 수 있어요.", exRu: "Если осенью пойти в горы, можно увидеть красивую осеннюю листву.", exEn: "If you go to the mountains in autumn, you can see beautiful autumn foliage." },

      { id: "b1_u14_24", cat: "c4", word: "나가다", pos: "동사", ko: "안에서 밖으로 이동하다", ru: "выходить", uk: "виходити", en: "to go out", ex: "날씨가 좋으니까 우리 밖에 나가요.", exRu: "Погода хорошая, давайте выйдем на улицу.", exEn: "The weather is nice, so let's go outside." },
      { id: "b1_u14_25", cat: "c4", word: "가지고 가다", pos: "표현", ko: "물건을 챙겨서 가다", ru: "брать с собой", uk: "брати з собою", en: "to take along", ex: "추울 수 있으니까 따뜻한 코트를 가지고 가세요.", exRu: "Может быть холодно, поэтому возьмите с собой тёплое пальто.", exEn: "It might be cold, so take a warm coat with you." },
      { id: "b1_u14_26", cat: "c4", word: "싫어하다", pos: "동사", ko: "마음에 들지 않아 꺼리다", ru: "не любить", uk: "не любити", en: "to dislike", ex: "저는 너무 더운 여름 날씨를 싫어해요.", exRu: "Я не люблю слишком жаркую летнюю погоду.", exEn: "I dislike very hot summer weather." },
      { id: "b1_u14_27", cat: "c4", word: "싫다", pos: "형용사", ko: "마음에 들지 않다", ru: "не нравится", uk: "не подобається", en: "to be disliked / unpleasant", ex: "비가 많이 오는 날은 나가기가 싫어요.", exRu: "В дождливый день совсем не хочется выходить на улицу.", exEn: "On rainy days I don't feel like going out." }
    ]
  },
  {
    id: 15,
    semester: "1-2",
    titleKo: "이상형이 뭐예요?",
    titleRu: "Какой у тебя идеальный тип?",
    titleUk: "Який твій ідеальний тип?",
    titleEn: "What is your ideal type?",
    grammar: [
      { form: "(이)나", ru: "«или» для существительных", uk: "«або» для іменників", en: "or (for nouns)", ex: "주말에 커피나 차를 마실까요?" },
      { form: "-고 있다", ru: "продолженное действие, состояние одежды", uk: "тривала дія, бути одягненим", en: "be -ing / wearing", ex: "안경을 쓰고 있는 사람이 제 친구예요." },
      { form: "-아/어야 되다", ru: "необходимость («нужно»)", uk: "необхідність («потрібно»)", en: "must / have to", ex: "약속 시간을 꼭 지켜야 돼요." }
    ],
    notes: [],
    categories: [],
    words: []
  },
  {
    id: 16,
    semester: "1-2",
    titleKo: "지금 기분이 어때요?",
    titleRu: "Как твоё настроение сейчас?",
    titleUk: "Який у тебе зараз настрій?",
    titleEn: "How do you feel right now?",
    grammar: [
      { form: "에게", ru: "«кому» (дательный падеж)", uk: "«кому»", en: "to (a person)", ex: "친한 친구에게 전화를 했어요." },
      { form: "-거나", ru: "«или» для глаголов и прилагательных", uk: "«або» для дієслів і прикметників", en: "or (for verbs/adjectives)", ex: "스트레스를 받으면 음악을 듣거나 산책을 해요." },
      { form: "-(으)면", ru: "«если»", uk: "«якщо»", en: "if / when", ex: "시간이 있으면 같이 이야기해요." }
    ],
    notes: [],
    categories: [
      { id: "c1", ko: "감정", ru: "Эмоции", uk: "Емоції", en: "Emotions" },
      { id: "c2", ko: "동사", ru: "Глаголы", uk: "Дієслова", en: "Verbs" },
      { id: "c3", ko: "부사", ru: "Наречия", uk: "Прислівники", en: "Adverbs" }
    ],
    words: [
      { id: "b1_u16_01", cat: "c1", word: "감정", pos: "명사", ko: "마음속에서 느껴지는 기쁨·슬픔·화 등", ru: "эмоции", uk: "емоції", en: "emotions, feelings", ex: "친한 친구에게는 솔직하게 감정을 이야기해요.", exRu: "Близкому другу я честно рассказываю о своих эмоциях.", exEn: "I talk honestly about my emotions to close friends." },
      { id: "b1_u16_02", cat: "c1", word: "기분", pos: "명사", ko: "현재 느끼는 마음의 상태", ru: "настроение", uk: "настрій", en: "mood, feeling", ex: "오늘 시험이 잘 끝나서 기분이 아주 좋아요.", exRu: "Сегодня экзамен прошёл хорошо, поэтому у меня отличное настроение.", exEn: "My exam went well today, so I'm in a great mood." },
      { id: "b1_u16_03", cat: "c1", word: "기쁘다", pos: "형용사", ko: "좋은 일이 있어 마음이 즐겁고 반갑다", ru: "радостный", uk: "радісний", en: "glad, happy", ex: "오랜만에 친구를 만나서 정말 기뻐요.", exRu: "Я очень рад встретить друга спустя долгое время.", exEn: "I'm really glad to meet my friend after a long time." },
      { id: "b1_u16_04", cat: "c1", word: "즐겁다", pos: "형용사", ko: "마음에 거슬림 없이 신나고 유쾌하다 (즐거워요)", ru: "веселый", uk: "веселий", en: "enjoyable, fun", ex: "가족과 함께 보내는 주말은 언제나 즐거워요.", exRu: "Выходные с семьёй всегда весёлые и приятные.", exEn: "Weekends spent with family are always enjoyable." },
      { id: "b1_u16_05", cat: "c1", word: "행복하다", pos: "형용사", ko: "충분한 만족과 기쁨을 느끼다", ru: "счастливый", uk: "щасливий", en: "happy, blissful", ex: "좋아하는 일을 할 때 가장 행복해요.", exRu: "Я самый счастливый, когда занимаюсь любимым делом.", exEn: "I'm happiest when doing what I love." },
      { id: "b1_u16_06", cat: "c1", word: "기분이 좋다", pos: "표현", ko: "마음이 밝고 유쾌하다", ru: "хорошее настроение", uk: "гарний настрій", en: "to be in a good mood", ex: "날씨가 맑고 따뜻해서 기분이 좋아요.", exRu: "Погода ясная и тёплая, поэтому у меня хорошее настроение.", exEn: "The weather is clear and warm, so I'm in a good mood." },
      { id: "b1_u16_07", cat: "c1", word: "기분이 좋아지다", pos: "표현", ko: "안 좋았던 마음이 밝아지다", ru: "настроение улучшается", uk: "настрій покращується", en: "for one's mood to improve", ex: "신나는 노래를 들으면 금방 기분이 좋아져요.", exRu: "Когда слушаю весёлую песню, настроение быстро улучшается.", exEn: "When I listen to an upbeat song, my mood improves quickly." },
      { id: "b1_u16_08", cat: "c1", word: "기분이 나쁘다", pos: "표현", ko: "마음이 언짢고 불쾌하다", ru: "плохое настроение", uk: "поганий настрій", en: "to be in a bad mood", ex: "아침에 버스를 놓쳐서 조금 기분이 나빠요.", exRu: "Утром я опоздал на автобус, поэтому настроение немного испорчено.", exEn: "I missed the bus this morning, so I'm in a bit of a bad mood." },
      { id: "b1_u16_09", cat: "c1", word: "화가 나다", pos: "표현", ko: "마음이 몹시 언짢아 성이 나다", ru: "злиться", uk: "злитися", en: "to get angry", ex: "친구가 약속에 너무 늦어서 화가 났어요.", exRu: "Друг слишком сильно опоздал на встречу, и я разозлился.", exEn: "My friend was way too late, so I got angry." },
      { id: "b1_u16_10", cat: "c1", word: "스트레스를 받다", pos: "표현", ko: "일이나 걱정 때문에 정신적 피로를 느끼다", ru: "испытывать стресс", uk: "відчувати стрес", en: "to get stressed", ex: "요즘 일이 너무 많아서 스트레스를 많이 받아요.", exRu: "Сейчас слишком много работы, поэтому я испытываю сильный стресс.", exEn: "I have too much work lately, so I'm getting really stressed." },
      { id: "b1_u16_11", cat: "c1", word: "피곤하다", pos: "형용사", ko: "몸이나 마음이 지쳐 힘들다", ru: "усталый", uk: "втомлений", en: "tired", ex: "어제 늦게 자서 오늘은 조금 피곤해요.", exRu: "Вчера я поздно лёг спать, поэтому сегодня немного устал.", exEn: "I went to bed late yesterday, so I'm a bit tired today." },
      { id: "b1_u16_12", cat: "c1", word: "슬프다", pos: "형용사", ko: "마음이 아프고 울고 싶다", ru: "грустный", uk: "сумний", en: "sad", ex: "그 영화는 마지막 장면이 너무 슬퍼요.", exRu: "В этом фильме последняя сцена очень грустная.", exEn: "The final scene of that movie is so sad." },
      { id: "b1_u16_13", cat: "c1", word: "울다", pos: "동사", ko: "슬프거나 아파서 눈물을 흘리다", ru: "плакать", uk: "плакати", en: "to cry", ex: "슬픈 영화를 보면서 친구와 같이 울었어요.", exRu: "Мы вместе с другом плакали, смотря грустный фильм.", exEn: "My friend and I cried together while watching the sad movie." },
      { id: "b1_u16_14", cat: "c1", word: "웃다", pos: "동사", ko: "기쁘거나 재미있어서 밝은 표정을 짓다", ru: "смеяться", uk: "сміятися", en: "to laugh, smile", ex: "재미있는 이야기를 들으면 크게 웃어요.", exRu: "Когда слышу смешную историю, громко смеюсь.", exEn: "When I hear a funny story, I laugh out loud." },

      { id: "b1_u16_15", cat: "c2", word: "스트레스를 풀다", pos: "표현", ko: "쌓인 스트레스를 없애다", ru: "снимать стресс", uk: "знімати стрес", en: "to relieve stress", ex: "저는 운동하거나 매운 음식을 먹으면서 스트레스를 풀어요.", exRu: "Я снимаю стресс, занимаясь спортом или съев острую еду.", exEn: "I relieve stress by exercising or eating spicy food." },
      { id: "b1_u16_16", cat: "c2", word: "스트레스가 풀리다", pos: "표현", ko: "쌓였던 스트레스가 저절로 없어지다", ru: "стресс снимается", uk: "стрес зникає", en: "for stress to be relieved", ex: "노래방에서 크게 노래를 부르면 스트레스가 확 풀려요.", exRu: "Когда громко пою в караоке, стресс сразу проходит.", exEn: "When I sing loudly at karaoke, my stress melts away." },
      { id: "b1_u16_17", cat: "c2", word: "전화를 하다", pos: "표현", ko: "다른 사람에게 전화를 걸다", ru: "звонить по телефону", uk: "телефонувати", en: "to make a phone call", ex: "기분이 안 좋을 때 어머니에게 전화를 해요.", exRu: "Когда у меня плохое настроение, я звоню маме.", exEn: "When I'm in a bad mood, I call my mom." },
      { id: "b1_u16_18", cat: "c2", word: "싸우다", pos: "동사", ko: "말이나 행동으로 다투다", ru: "ссориться, драться", uk: "сваритися", en: "to fight, argue", ex: "어제 동생과 사소한 일로 싸웠어요.", exRu: "Вчера я поссорился с младшим братом из-за пустяка.", exEn: "Yesterday I argued with my younger sibling over something trivial." },
      { id: "b1_u16_19", cat: "c2", word: "받다", pos: "동사", ko: "남이 주는 선물·전화 등을 가지다", ru: "получать", uk: "отримувати", en: "to receive", ex: "생일에 친구에게 예쁜 꽃다발을 받았어요.", exRu: "На день рождения я получил от друга красивый букет цветов.", exEn: "I received a pretty bouquet from my friend on my birthday." },
      { id: "b1_u16_20", cat: "c2", word: "이야기하다", pos: "동사", ko: "서로 말을 주고받으며 대화하다", ru: "разговаривать, беседовать", uk: "розмовляти", en: "to talk, chat", ex: "카페에서 친구와 두 시간 동안 재미있게 이야기했어요.", exRu: "Мы два часа весело болтали с другом в кафе.", exEn: "I chatted happily with my friend at the café for two hours." },
      { id: "b1_u16_21", cat: "c2", word: "쉬다", pos: "동사", ko: "피로를 풀려고 일이나 공부를 멈추고 편안히 있다", ru: "отдыхать", uk: "відпочивати", en: "to rest", ex: "피곤하면 오늘 하루는 집에서 푹 쉬세요.", exRu: "Если вы устали, отдохните сегодня хорошенько дома.", exEn: "If you're tired, get plenty of rest at home today." },

      { id: "b1_u16_22", cat: "c3", word: "일찍", pos: "부사", ko: "정해진 시간보다 빠르게", ru: "рано", uk: "рано", en: "early", ex: "내일은 중요한 회의가 있어서 일찍 일어날 거예요.", exRu: "Завтра важное собрание, поэтому я встану рано.", exEn: "I have an important meeting tomorrow, so I'll wake up early." },
      { id: "b1_u16_23", cat: "c3", word: "늦게", pos: "부사", ko: "정해진 시간보다 뒤늦게", ru: "поздно", uk: "пізно", en: "late", ex: "어제 밤에 너무 늦게 자서 지금 졸려요.", exRu: "Вчера я лёг слишком поздно, поэтому сейчас хочется спать.", exEn: "I went to bed too late last night, so I'm sleepy now." },
      { id: "b1_u16_24", cat: "c3", word: "별로", pos: "부사", ko: "부정문과 함께 쓰여 '그다지'", ru: "не особенно, не очень", uk: "не особливо, не дуже", en: "not really, not particularly", ex: "오늘은 별로 피곤하지 않아요.", exRu: "Сегодня я не особенно устал.", exEn: "I'm not really tired today." }
    ]
  }
];
