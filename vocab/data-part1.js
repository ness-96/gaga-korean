window.TEXTBOOK_LESSONS = window.TEXTBOOK_LESSONS || [];

window.TEXTBOOK_LESSONS.push(
  {
    id: 1,
    titleKo: "학교 생활",
    titleRu: "Школьная и университетская жизнь",
    titleUk: "Шкільне та університетське життя",
    titleEn: "School & Campus Life",
    grammar: [
      { form: "-(으)ㄴ 지", ru: "с тех пор, как…", uk: "відтоді, як…", en: "since (doing something)", ex: "한국에 온 지 벌써 1년이 되었어요." },
      { form: "-(이)라서", ru: "поскольку… является…", uk: "оскільки… є…", en: "because (it is)...", ex: "대학생이라서 등록금을 내야 해요." },
      { form: "-더라고(요)", ru: "оказалось, что… (личный опыт, наблюдения)", uk: "виявилося, що… (особистий досвід)", en: "I noticed / found that... (personal experience)", ex: "동아리 활동이 생각보다 재미있더라고요." }
    ],
    notes: [
      {
        titleKo: "참가 vs 참석 차이",
        titleRu: "Разница между 참가 и 참석",
        titleUk: "Різниця між 참가 та 참석",
        titleEn: "Difference between 참가 and 참석",
        points: [
          {
            label: "참가 (참가하다)",
            ru: "Активное участие в мероприятии, соревновании или деятельности (выполнение определённой роли).",
            uk: "Активна участь у заході, змаганні чи діяльності (виконання певної ролі).",
            en: "Active participation in an event, competition, or activity (playing an active role).",
            ko: "대회나 행사에 직접 참여하여 역할을 맡아 활동함."
          },
          {
            label: "참석 (참석하다)",
            ru: "Присутствие на мероприятии, посещение (физическое нахождение без активного участия).",
            uk: "Присутність на заході, відвідування (фізична присутність без активної участі).",
            en: "Attendance or presence at an event (being physically there as an attendee/viewer).",
            ko: "회의나 행사 자리에 가서 자리를 함께함."
          }
        ],
        examples: [
          { ko: "말하기 대회에 참가하다", ru: "участвовать в конкурсе разговорной речи (как конкурсант)", en: "participate in a speech contest (as a contestant)" },
          { ko: "회의에 참석하다", ru: "присутствовать на собрании (как слушатель)", en: "attend a meeting (as an attendee)" },
          { ko: "축제에 참가하다", ru: "участвовать в фестивале (выступать, проводить мероприятия)", en: "take part in a festival (performing/organizing)" },
          { ko: "축제에 참석하다", ru: "присутствовать на фестивале (как зритель)", en: "attend a festival (as a spectator)" }
        ]
      }
    ],
    categories: [
      { id: "c1", ko: "대학 생활", ru: "Университетская жизнь", uk: "Університетське життя", en: "University Life" },
      { id: "c2", ko: "행사와 참여", ru: "Мероприятия и участие", uk: "Заходи та участь", en: "Events & Participation" },
      { id: "c3", ko: "학습", ru: "Обучение", uk: "Навчання", en: "Learning & Study" },
      { id: "c4", ko: "행정·신청", ru: "Администрирование", uk: "Адміністрування", en: "Administration" }
    ],
    words: [
      { id: "u1_01", cat: "c1", word: "생활", pos: "명사", ko: "매일 살아가는 일", ru: "ежедневная жизнь, будни", uk: "повсякденне життя, будні", en: "daily life, living", ex: "한국에서의 대학 생활이 아주 즐거워요.", exRu: "Университетская жизнь в Корее очень приятная.", exEn: "University life in Korea is very enjoyable." },
      { id: "u1_02", cat: "c1", word: "...에 적응하다", pos: "동사", ko: "새로운 환경에 익숙해지다", ru: "адаптироваться", uk: "адаптуватися", en: "to adapt to", ex: "처음에는 힘들었지만 이제 학교생활에 잘 적응했어요.", exRu: "Сначала было трудно, но теперь я хорошо адаптировался к школьной жизни.", exEn: "It was hard at first, but now I've adapted well to school life." },
      { id: "u1_03", cat: "c1", word: "동아리", pos: "명사", ko: "같은 취미나 관심사를 가진 학생 모임", ru: "кружок, клуб по интересам", uk: "гурток, клуб за інтересами", en: "club, hobby group", ex: "이번 학기에 사진 동아리에 들어가고 싶어요.", exRu: "В этом семестре я хочу вступить в фотоклуб.", exEn: "I want to join the photography club this semester." },
      { id: "u1_04", cat: "c1", word: "축제", pos: "명사", ko: "축하하고 즐기기 위해 여는 큰 행사", ru: "фестиваль", uk: "фестиваль", en: "festival", ex: "5월마다 우리 대학교에서 큰 축제가 열려요.", exRu: "Каждый май в нашем университете проходит большой фестиваль.", exEn: "A big festival is held at our university every May." },
      { id: "u1_05", cat: "c1", word: "환영회", pos: "명사", ko: "새로 온 사람을 반갑게 맞이하는 모임", ru: "приветственное собрание", uk: "вітальна зустріч", en: "welcome party", ex: "금요일 저녁에 신입생 환영회가 있어요.", exRu: "В пятницу вечером будет приветственная вечеринка для первокурсников.", exEn: "There is a welcome party for freshmen on Friday evening." },
      { id: "u1_06", cat: "c1", word: "장학금", pos: "명사", ko: "공부를 잘하거나 도움이 필요한 학생에게 주는 돈", ru: "стипендия", uk: "стипендія", en: "scholarship", ex: "열심히 공부해서 다음 학기에는 장학금을 받고 싶어요.", exRu: "Хочу усердно учиться и получить стипендию в следующем семестре.", exEn: "I want to study hard and get a scholarship next semester." },
      { id: "u1_07", cat: "c1", word: "등록금", pos: "명사", ko: "학교에 다니기 위해 내는 돈", ru: "плата за обучение", uk: "плата за навчання", en: "tuition fee", ex: "등록금이 비싸서 아르바이트를 시작했어요.", exRu: "Плата за обучение дорогая, поэтому я начал подрабатывать.", exEn: "Tuition is expensive, so I started a part-time job." },
      { id: "u1_08", cat: "c1", word: "아르바이트", pos: "명사", ko: "학생 등이 시간제로 하는 일", ru: "подработка", uk: "підробіток", en: "part-time job", ex: "수업이 끝난 후에 카페에서 아르바이트를 해요.", exRu: "После занятий я подрабатываю в кафе.", exEn: "I work part-time at a café after classes." },
      { id: "u1_09", cat: "c1", word: "돈을 벌다", pos: "표현", ko: "일을 해서 돈을 얻다", ru: "зарабатывать", uk: "заробляти гроші", en: "to earn money", ex: "방학 동안 열심히 일해서 여행 갈 돈을 벌었어요.", exRu: "Во время каникул я усердно работал и заработал деньги на путешествие.", exEn: "I worked hard during vacation and earned money to travel." },

      { id: "u1_10", cat: "c2", word: "가입하다", pos: "동사", ko: "단체나 모임의 회원이 되다", ru: "вступать (в клуб, организацию)", uk: "вступати (до клубу, організації)", en: "to join, sign up", ex: "한국 친구를 사귀려고 테니스 동아리에 가입했어요.", exRu: "Я вступил в теннисный клуб, чтобы завести корейских друзей.", exEn: "I joined the tennis club to make Korean friends." },
      { id: "u1_11", cat: "c2", word: "참가", pos: "명사", ko: "대회나 행사에 직접 참여하여 활동함", ru: "участие (в мероприятии)", uk: "участь (у заході)", en: "participation (active)", ex: "올해 말하기 대회 참가 신청자가 아주 많아요.", exRu: "В этом году очень много желающих участвовать в конкурсе речи.", exEn: "There are many applicants for this year's speech contest." },
      { id: "u1_12", cat: "c2", word: "참석", pos: "명사", ko: "모임이나 행사 자리에 가서 함께함", ru: "присутствие, посещение", uk: "присутність, відвідування", en: "attendance", ex: "바쁘시겠지만 졸업식에 꼭 참석해 주세요.", exRu: "Знаю, что вы заняты, но, пожалуйста, обязательно придите на выпускной.", exEn: "I know you're busy, but please attend the graduation ceremony." },
      { id: "u1_13", cat: "c2", word: "행사", pos: "명사", ko: "목적을 정해 여는 공식적인 모임이나 일", ru: "мероприятие", uk: "захід, подія", en: "event", ex: "이번 주말에 학교에서 국제 문화 행사가 열립니다.", exRu: "В эти выходные в школе пройдет мероприятие международной культуры.", exEn: "An international cultural event will be held at school this weekend." },
      { id: "u1_14", cat: "c2", word: "대회", pos: "명사", ko: "실력을 겨루기 위해 여는 큰 모임", ru: "соревнование, конкурс", uk: "змагання, конкурс", en: "competition, contest", ex: "친구와 함께 한국어 말하기 대회를 준비하고 있어요.", exRu: "Я готовлюсь к конкурсу корейской речи вместе с другом.", exEn: "I am preparing for the Korean speech contest with my friend." },
      { id: "u1_15", cat: "c2", word: "말하기", pos: "명사", ko: "말로 표현하는 것", ru: "говорение", uk: "говоріння", en: "speaking", ex: "읽기보다 한국어 말하기 연습이 더 필요해요.", exRu: "Мне нужно больше практики говорения на корейском, чем чтения.", exEn: "I need more Korean speaking practice than reading." },

      { id: "u1_16", cat: "c3", word: "한자", pos: "명사", ko: "중국에서 유래해 한국어 어휘에 쓰이는 문자", ru: "китайский иероглиф", uk: "китайський ієрогліф", en: "Hanja (Chinese character)", ex: "한자를 알면 한국어 단어를 더 쉽게 이해할 수 있어요.", exRu: "Если знать иероглифы, можно легче понимать корейские слова.", exEn: "If you know Hanja, you can understand Korean vocabulary more easily." },
      { id: "u1_17", cat: "c3", word: "학습", pos: "명사", ko: "배워서 익힘", ru: "учеба, учебный", uk: "навчання, навчальний", en: "learning, study", ex: "매일 30분씩 어휘 학습을 하면 실력이 금방 늘어요.", exRu: "Если учить слова по 30 минут каждый день, уровень быстро вырастет.", exEn: "If you study vocabulary for 30 minutes daily, your skills improve quickly." },
      { id: "u1_18", cat: "c3", word: "자료", pos: "명사", ko: "공부나 발표에 필요한 정보나 문서", ru: "материалы", uk: "матеріали", en: "materials, data", ex: "도서관에서 발표에 필요한 자료를 찾았어요.", exRu: "Я нашел в библиотеке материалы, нужные для презентации.", exEn: "I found the materials needed for the presentation in the library." },
      { id: "u1_19", cat: "c3", word: "빌리다", pos: "동사", ko: "나중에 돌려주기로 하고 남의 것을 잠시 쓰다", ru: "брать в аренду, одалживать", uk: "брати в оренду, позичати", en: "to borrow, rent", ex: "도서관에서 한국어 소설책을 두 권 빌렸어요.", exRu: "Я взял в библиотеке две книги на корейском языке.", exEn: "I borrowed two Korean novels from the library." },
      { id: "u1_20", cat: "c3", word: "다양하다", pos: "형용사", ko: "여러 가지로 서로 다르다", ru: "разнообразный", uk: "різноманітний", en: "diverse, various", ex: "우리 학교에는 다양한 나라에서 온 학생들이 많아요.", exRu: "В нашей школе много студентов из разных стран.", exEn: "There are many students from diverse countries at our school." },
      { id: "u1_21", cat: "c3", word: "종류", pos: "명사", ko: "비슷한 것끼리 나눈 갈래", ru: "вид, тип, сорт", uk: "вид, тип, сорт", en: "kind, type, sort", ex: "이 서점에는 한국어 교재 종류가 아주 많아요.", exRu: "В этом книжном магазине очень много видов учебников корейского.", exEn: "This bookstore has many kinds of Korean textbooks." },
      { id: "u1_22", cat: "c3", word: "교실", pos: "명사", ko: "수업을 하는 방", ru: "учебный кабинет", uk: "навчальний кабінет", en: "classroom", ex: "다음 수업은 3층 302호 교실에서 진행돼요.", exRu: "Следующее занятие пройдет в аудитории 302 на 3-м этаже.", exEn: "The next class will be held in classroom 302 on the 3rd floor." },
      { id: "u1_23", cat: "c3", word: "사무실", pos: "명사", ko: "업무를 처리하는 방", ru: "офис", uk: "офіс", en: "office", ex: "신청서는 1층 학과 사무실에 제출하면 돼요.", exRu: "Заявление нужно подать в офис факультета на 1-м этаже.", exEn: "You can submit the application form to the department office on the 1st floor." },

      { id: "u1_24", cat: "c4", word: "신청서", pos: "명사", ko: "무엇을 신청할 때 작성하는 문서", ru: "заявление, анкета", uk: "заява, анкета", en: "application form", ex: "장학금 신청서를 꼼꼼하게 작성해서 냈어요.", exRu: "Я внимательно заполнил и сдал заявление на стипендию.", exEn: "I carefully filled out and submitted the scholarship application." },
      { id: "u1_25", cat: "c4", word: "...을/를 신청하다", pos: "동사", ko: "어떤 일이나 서비스를 받겠다고 요청하다", ru: "подавать заявку", uk: "подавати заявку", en: "to apply for", ex: "이번 학기 기숙사를 온라인으로 신청했어요.", exRu: "Я подал заявку на общежитие на этот семестр онлайн.", exEn: "I applied for the dormitory online this semester." },
      { id: "u1_26", cat: "c4", word: "기간", pos: "명사", ko: "어느 때부터 어느 때까지의 동안", ru: "период, срок", uk: "період, термін", en: "period, term", ex: "수강 신청 기간을 놓치지 않게 달력에 적어 뒀어요.", exRu: "Я записал в календарь, чтобы не пропустить период записи на курсы.", exEn: "I wrote it on the calendar so I wouldn't miss the registration period." },
      { id: "u1_27", cat: "c4", word: "정보", pos: "명사", ko: "필요한 지식이나 소식", ru: "информация", uk: "інформація", en: "information", ex: "학교 홈페이지에서 장학금 정보를 확인했어요.", exRu: "Я проверил информацию о стипендии на сайте университета.", exEn: "I checked the scholarship information on the school website." },
      { id: "u1_28", cat: "c4", word: "이용하다", pos: "동사", ko: "시설이나 서비스를 필요에 따라 쓰다", ru: "пользоваться (услугами)", uk: "користуватися (послугами)", en: "to use (facilities/services)", ex: "학생증이 있으면 학교 헬스장을 무료로 이용할 수 있어요.", exRu: "Если есть студенческий билет, можно бесплатно пользоваться школьным спортзалом.", exEn: "With a student ID, you can use the school gym for free." }
    ]
  },
  {
    id: 2,
    titleKo: "실수와 변명",
    titleRu: "Ошибки и оправдания",
    titleUk: "Помилки та виправдання",
    titleEn: "Mistakes & Excuses",
    grammar: [
      { form: "-거든(요)", ru: "дело в том, что… (поясняем причину после следствия)", uk: "річ у тім, що… (пояснення причини)", en: "because / you see... (explaining reason)", ex: "죄송해요, 늦었죠? 아침에 알람을 못 들었거든요." },
      { form: "-아/어야지(요)", ru: "следовало бы…, следует", uk: "слід було б…, потрібно", en: "should / must / ought to", ex: "다음부터는 꼭 미리 확인해야지요." },
      { form: "-는 게 좋겠다", ru: "было бы лучше, если бы…", uk: "було б краще, якби…", en: "it would be better to...", ex: "중요한 약속은 메모장에 적어 두는 게 좋겠어요." }
    ],
    notes: [
      {
        titleKo: "헷갈리다 vs 착각하다 vs 잘못",
        titleRu: "Разница между 헷갈리다, 잘못, 착각하다",
        titleUk: "Різниця між 헷갈리다, 잘못, 착각하다",
        titleEn: "Difference between 헷갈리다, 잘못, and 착각하다",
        points: [
          {
            label: "헷갈리다 (-이/가)",
            ru: "Путаться, не мочь различить похожие вещи (постоянная трудность с различением).",
            uk: "Плутатися, не могти розрізнити схожі речі.",
            en: "To be confused between similar things (hard to tell apart).",
            ko: "비슷한 대상이나 내용을 구분하기 어려워 혼동됨."
          },
          {
            label: "착각하다 (-을/를 -(으)로)",
            ru: "Ошибочно принять одно за другое (разовая ошибка восприятия).",
            uk: "Помилково прийняти одне за інше (разова помилка).",
            en: "To mistake A for B (one-time misperception).",
            ko: "어느 하나를 다른 것으로 잘못 알아봄."
          },
          {
            label: "잘못 (+ 동사)",
            ru: "Наречие «неправильно» — описывает способ действия, ставится перед глаголом.",
            uk: "Прислівник «неправильно» — ставиться перед дієсловом.",
            en: "Adverb 'wrongly / incorrectly' placed before a verb.",
            ko: "동사 앞에서 어떤 행동을 바르지 않게 했음을 나타냄."
          }
        ],
        examples: [
          { ko: "이름이 헷갈려요. / 문법이 헷갈려요.", ru: "Имена путаются. / Грамматика путается.", en: "I get the names confused. / The grammar is confusing." },
          { ko: "월요일을 화요일로 착각했어요.", ru: "Я перепутал понедельник со вторником.", en: "I mistook Monday for Tuesday." },
          { ko: "주소를 잘못 썼어요.", ru: "Я неправильно написал адрес.", en: "I wrote the address wrongly." }
        ]
      },
      {
        titleKo: "오다 vs 가다 방향 차이",
        titleRu: "Разница между 오다 и 가다",
        titleUk: "Різниця між 오다 та 가다",
        titleEn: "Direction: 오다 vs 가다",
        points: [
          {
            label: "가지고 가다 vs 가지고 오다",
            ru: "가지고 가다 — брать с собой (от говорящего). 가지고 오다 — приносить с собой (к говорящему).",
            uk: "가지고 가다 — брати із собою (від мовця). 가지고 오다 — приносити (до мовця).",
            en: "가지고 가다 = take along (away); 가지고 오다 = bring along (toward speaker).",
            ko: "가지고 가다(멀어지는 방향) / 가지고 오다(가까워지는 방향)."
          },
          {
            label: "두고 가다 vs 두고 오다",
            ru: "두고 가다 — оставить здесь и уйти. 두고 오다 — оставить где-то и прийти сюда.",
            uk: "두고 가다 — залишити тут і піти. 두고 오다 — залишити десь і прийти сюди.",
            en: "두고 가다 = leave behind and go; 두고 오다 = leave somewhere and come here.",
            ko: "두고 가다(여기에 놓고 감) / 두고 오다(다른 곳에 놓고 옴)."
          }
        ],
        examples: [
          { ko: "지갑을 가지고 가세요.", ru: "Возьмите с собой кошелек (когда уходите).", en: "Take your wallet with you." },
          { ko: "핸드폰을 집에 두고 왔어요.", ru: "Я оставил телефон дома и пришел сюда.", en: "I left my phone at home (and came here)." },
          { ko: "책을 도서관에 두고 갔어요.", ru: "Я оставил книгу в библиотеке и ушел.", en: "I left my book at the library and left." }
        ]
      }
    ],
    categories: [
      { id: "c1", ko: "실수와 문제", ru: "Ошибки и проблемы", uk: "Помилки та проблеми", en: "Mistakes & Problems" },
      { id: "c2", ko: "문제 해결", ru: "Решение проблем", uk: "Вирішення проблем", en: "Solving Problems" },
      { id: "c3", ko: "결과", ru: "Последствия", uk: "Наслідки", en: "Consequences" }
    ],
    words: [
      { id: "u2_01", cat: "c1", word: "실수", pos: "명사", ko: "조심하지 않아 잘못한 일", ru: "ошибка, промах", uk: "помилка, промах", en: "mistake", ex: "누구나 처음에는 작은 실수를 할 수 있어요.", exRu: "Каждый может совершить небольшую ошибку в первый раз.", exEn: "Anyone can make a small mistake at first." },
      { id: "u2_02", cat: "c1", word: "문제", pos: "명사", ko: "해결해야 할 어려운 일", ru: "проблема", uk: "проблема", en: "problem", ex: "컴퓨터에 갑자기 문제가 생겨서 과제를 못 냈어요.", exRu: "С компьютером внезапно возникла проблема, и я не смог сдать задание.", exEn: "A sudden problem occurred with my computer, so I couldn't submit the assignment." },
      { id: "u2_03", cat: "c1", word: "잘못", pos: "명사/부사", ko: "틀린 행동이나 책임 / 바르지 않게", ru: "вина, проступок; неправильно", uk: "провина, проступок; неправильно", en: "fault, mistake; wrongly", ex: "제 잘못을 인정하고 바로 친구에게 미안하다고 했어요.", exRu: "Я признал свою вину и сразу извинился перед другом.", exEn: "I admitted my fault and immediately apologized to my friend." },
      { id: "u2_04", cat: "c1", word: "정신이 없다", pos: "표현", ko: "너무 바쁘거나 당황해 제정신을 차리지 못하다", ru: "быть рассеянным, быть не в себе, быть поглощенным", uk: "бути розсіяним, не мати вільної хвилини", en: "to be hectic / out of one's mind", ex: "이번 주는 시험이 많아서 정말 정신이 없어요.", exRu: "На этой неделе много экзаменов, я совсем замотался.", exEn: "I have so many exams this week that I'm completely swamped." },
      { id: "u2_05", cat: "c1", word: "쏟다", pos: "동사", ko: "그릇 안의 액체나 물건을 흘려 보내다", ru: "проливать", uk: "проливати, розсипати", en: "to spill, pour out", ex: "실수로 하얀 셔츠에 커피를 쏟았어요.", exRu: "Я случайно пролил кофе на белую рубашку.", exEn: "I accidentally spilled coffee on my white shirt." },
      { id: "u2_06", cat: "c1", word: "떨어뜨리다", pos: "동사", ko: "들고 있던 것을 아래로 떨어지게 하다", ru: "ронять (что-то)", uk: "упускати (щось)", en: "to drop (something)", ex: "계단을 내려가다가 휴대폰을 바닥에 떨어뜨렸어요.", exRu: "Спускаясь по лестнице, я уронил телефон на пол.", exEn: "I dropped my phone on the floor while going down the stairs." },
      { id: "u2_07", cat: "c1", word: "떨어지다", pos: "동사", ko: "위에서 아래로 내려오다", ru: "падать", uk: "падати", en: "to fall, drop", ex: "가방 지퍼가 열려서 지갑이 길에 떨어졌어요.", exRu: "Молния сумки расстегнулась, и кошелек упал на дорогу.", exEn: "The bag zipper was open, so my wallet fell onto the street." },
      { id: "u2_08", cat: "c1", word: "깨뜨리다", pos: "동사", ko: "단단한 물건을 부서지게 하다", ru: "разбивать", uk: "розбивати", en: "to break, shatter", ex: "설거지를 하다가 엄마가 아끼시는 컵을 깨뜨렸어요.", exRu: "Моя посуду, я разбил любимую мамину чашку.", exEn: "While doing the dishes, I broke Mom's favorite cup." },
      { id: "u2_09", cat: "c1", word: "깨지다", pos: "동사", ko: "단단한 물건이 조각나 부서지다", ru: "разбиваться", uk: "розбиватися", en: "to be broken, shatter", ex: "휴대폰을 떨어뜨려서 화면이 깨졌어요.", exRu: "Я уронил телефон, и экран разбился.", exEn: "I dropped my phone and the screen broke." },
      { id: "u2_10", cat: "c1", word: "잃어버리다", pos: "동사", ko: "물건을 어디에 두었는지 몰라 없애다", ru: "терять", uk: "губити", en: "to lose", ex: "어제 지하철에서 우산을 또 잃어버렸어요.", exRu: "Вчера я снова потерял зонт в метро.", exEn: "I lost my umbrella on the subway again yesterday." },
      { id: "u2_11", cat: "c1", word: "두고 오다/가다", pos: "표현", ko: "물건을 챙기지 않고 놓은 채 오거나 가다", ru: "оставить и уйти, забыть", uk: "залишити й піти, забути", en: "to leave behind (and come/go)", ex: "급하게 나오느라 지갑을 집에 두고 왔어요.", exRu: "Поскольку я выходил в спешке, я забыл кошелек дома.", exEn: "Because I left in a hurry, I left my wallet at home." },
      { id: "u2_12", cat: "c1", word: "헷갈리다", pos: "동사", ko: "비슷해서 잘 구별되지 않고 혼동되다", ru: "путаться, заблуждаться", uk: "плутатися", en: "to be confused", ex: "비슷한 한국어 문법이 많아서 자주 헷갈려요.", exRu: "В корейском много похожих грамматик, поэтому я часто путаюсь.", exEn: "There are many similar Korean grammar points, so I often get confused." },
      { id: "u2_13", cat: "c1", word: "착각하다", pos: "동사", ko: "사실과 다르게 잘못 알아보다", ru: "путать, принимать кого-то за другого", uk: "плутати, помилково приймати за іншого", en: "to mistake (A for B)", ex: "약속 날짜를 토요일이 아니라 일요일로 착각했어요.", exRu: "Я перепутал дату встречи: думал, что в воскресенье, а не в субботу.", exEn: "I mistook the appointment date for Sunday instead of Saturday." },
      { id: "u2_14", cat: "c1", word: "잊어버리다", pos: "동사", ko: "기억했던 것을 완전히 까먹다", ru: "забывать", uk: "забувати", en: "to forget completely", ex: "친구 생일을 깜빡 잊어버려서 정말 미안했어요.", exRu: "Мне было очень стыдно, что я совсем забыл про день рождения друга.", exEn: "I felt really sorry for completely forgetting my friend's birthday." },

      { id: "u2_15", cat: "c2", word: "정신을 차리다", pos: "표현", ko: "흐트러진 마음을 다시 바르게 잡다", ru: "взять себя в руки, прийти в себя", uk: "взяти себе в руки, отямитися", en: "to pull oneself together", ex: "이제 정신을 차리고 시험공부에 집중해야겠어요.", exRu: "Пора взять себя в руки и сосредоточиться на подготовке к экзамену.", exEn: "I need to pull myself together now and focus on studying for the exam." },
      { id: "u2_16", cat: "c2", word: "조심하다", pos: "동사", ko: "실수나 사고가 나지 않게 신경 쓰다", ru: "осторожный, быть осторожным", uk: "бути обережним", en: "to be careful", ex: "비가 와서 길이 미끄러우니까 조심하세요.", exRu: "Идет дождь и дорога скользкая, поэтому будьте осторожны.", exEn: "The road is slippery because of the rain, so be careful." },
      { id: "u2_17", cat: "c2", word: "사과하다", pos: "동사", ko: "잘못을 인정하고 용서를 구하다", ru: "извиняться", uk: "вибачатися", en: "to apologize", ex: "약속 시간에 늦어서 친구에게 진심으로 사과했어요.", exRu: "Я искренне извинился перед другом за опоздание на встречу.", exEn: "I sincerely apologized to my friend for being late." },
      { id: "u2_18", cat: "c2", word: "조언", pos: "명사", ko: "도움이 되도록 해 주는 충고나 말", ru: "совет", uk: "порада", en: "advice", ex: "어려울 때마다 선배의 따뜻한 조언이 큰 힘이 돼요.", exRu: "Всякий раз, когда мне трудно, теплые советы старшего товарища очень помогают.", exEn: "Whenever times are tough, my senior's warm advice gives me great strength." },
      { id: "u2_19", cat: "c2", word: "적어두다", pos: "동사", ko: "잊지 않도록 미리 써 두다", ru: "записывать", uk: "записувати", en: "to write down, jot down", ex: "잊어버리지 않게 중요한 일정은 수첩에 적어두세요.", exRu: "Запишите важное расписание в блокнот, чтобы не забыть.", exEn: "Write down important schedules in your notebook so you don't forget." },
      { id: "u2_20", cat: "c2", word: "줄이다", pos: "동사", ko: "양이나 횟수를 전보다 적게 만들다", ru: "уменьшать, сокращать", uk: "зменшувати, скорочувати", en: "to reduce, cut down", ex: "실수를 줄이려면 서두르지 말고 천천히 확인해야 해요.", exRu: "Чтобы уменьшить количество ошибок, нужно не спешить и спокойно проверять.", exEn: "To reduce mistakes, you should check slowly without rushing." },
      { id: "u2_21", cat: "c2", word: "가지고 가다", pos: "표현", ko: "물건을 챙겨서 다른 곳으로 가다", ru: "брать с собой", uk: "брати із собою", en: "to take with oneself", ex: "오후에 비가 온대요. 꼭 우산을 가지고 가세요.", exRu: "Говорят, днем пойдет дождь. Обязательно возьмите с собой зонт.", exEn: "They say it'll rain this afternoon. Make sure to take an umbrella." },
      { id: "u2_22", cat: "c2", word: "갖다 주다", pos: "표현", ko: "물건을 가져다가 남에게 주다", ru: "приносить, доставлять", uk: "приносити, доставляти", en: "to bring (to someone)", ex: "친구가 집에 두고 온 책을 학교에 갖다 줬어요.", exRu: "Я принес в школу книгу, которую друг забыл дома.", exEn: "I brought the book that my friend left at home to school." },
      { id: "u2_23", cat: "c2", word: "변명", pos: "명사", ko: "잘못에 대해 이유를 대며 둘러대는 말", ru: "оправдание, отговорка", uk: "виправдання, відмовка", en: "excuse", ex: "실수했을 때는 변명하지 말고 솔직하게 말하는 게 좋아요.", exRu: "Когда совершил ошибку, лучше сказать честно, а не оправдываться.", exEn: "When you make a mistake, it's better to be honest than to make excuses." },
      { id: "u2_24", cat: "c2", word: "세탁소에 맡기다", pos: "표현", ko: "옷을 빨아 달라고 세탁소에 주다", ru: "отдать в химчистку", uk: "віддати в хімчистку", en: "to leave (clothes) at the dry cleaner's", ex: "코트에 커피가 묻어서 바로 세탁소에 맡겼어요.", exRu: "На пальто попало кофе, поэтому я сразу отдал его в химчистку.", exEn: "I got coffee on my coat, so I immediately took it to the dry cleaner's." },

      { id: "u2_25", cat: "c3", word: "당황하다", pos: "동사", ko: "갑작스러운 일에 놀라 어쩔 줄 모르다", ru: "растеряться, быть в замешательстве", uk: "розгубитися", en: "to be flustered, panicked", ex: "갑자기 발표 순서가 바뀌어서 너무 당황했어요.", exRu: "Порядок выступлений внезапно изменился, и я очень растерялся.", exEn: "The presentation order suddenly changed, so I was very flustered." },
      { id: "u2_26", cat: "c3", word: "다행히", pos: "부사", ko: "뜻밖에 일이 잘되어 운 좋게도 (교재 표기: 다행이)", ru: "к счастью", uk: "на щастя", en: "fortunately, luckily", ex: "지갑을 잃어버렸지만 다행히 경찰서에서 찾았어요.", exRu: "Я потерял кошелек, но, к счастью, нашел его в полицейском участке.", exEn: "I lost my wallet, but fortunately I found it at the police station." },
      { id: "u2_27", cat: "c3", word: "혼나다", pos: "동사", ko: "잘못해서 꾸중을 듣다", ru: "получать нагоняй, быть отруганным", uk: "отримувати прочухана, бути насвареним", en: "to get scolded", ex: "숙제를 안 해 가서 선생님께 크게 혼났어요.", exRu: "Я не сделал домашнее задание и получил сильный нагоняй от учителя.", exEn: "I got scolded badly by the teacher for not doing my homework." },
      { id: "u2_28", cat: "c3", word: "그만두다", pos: "동사", ko: "하던 일을 멈추고 더 이상 하지 않다", ru: "прекращать, останавливать", uk: "припиняти, кидати", en: "to quit, stop", ex: "시험 준비에 집중하려고 아르바이트를 그만두었어요.", exRu: "Я бросил подработку, чтобы сосредоточиться на подготовке к экзамену.", exEn: "I quit my part-time job to focus on studying for the exam." }
    ]
  },
  {
    id: 3,
    titleKo: "건강 습관",
    titleRu: "Здоровые привычки",
    titleUk: "Здорові звички",
    titleEn: "Healthy Habits",
    grammar: [
      { form: "-았/었더니", ru: "сделал…, оказалось… (связь действия и результата)", uk: "зробив…, виявилося…", en: "did X, and then found Y", ex: "매일 아침 스트레칭을 했더니 몸이 훨씬 가벼워졌어요." },
      { form: "-(으)려면", ru: "если хотите…, то нужно…", uk: "якщо хочете…, то потрібно…", en: "if you intend to...", ex: "건강을 지키려면 규칙적으로 운동해야 해요." },
      { form: "-잖아(요)", ru: "как известно, ведь", uk: "як відомо, адже", en: "you know / after all", ex: "건강이 제일 중요하잖아요." }
    ],
    notes: [
      {
        titleKo: "속담과 관용 표현",
        titleRu: "Пословицы и выражения",
        titleUk: "Прислів'я та вирази",
        titleEn: "Proverbs & Expressions",
        points: [
          {
            label: "하루아침에",
            ru: "В одночасье, внезапно (за один день).",
            uk: "За одну ніч, раптово.",
            en: "Overnight, in a single day.",
            ko: "매우 짧은 시간 안에 갑자기."
          },
          {
            label: "시작이 반이다",
            ru: "Начало — половина дела.",
            uk: "Початок — половина справи.",
            en: "Well begun is half done.",
            ko: "무슨 일이든 시작하는 것이 가장 중요하고 어렵다는 뜻."
          }
        ],
        examples: [
          { ko: "나쁜 습관은 하루아침에 고치기 어려워요.", ru: "Плохую привычку трудно исправить в одночасье.", en: "Bad habits are hard to fix overnight." },
          { ko: "시작이 반이니까 오늘부터 운동을 시작해 봐요.", ru: "Начало — половина дела, так что начните заниматься спортом уже сегодня.", en: "Well begun is half done, so try starting to exercise today." }
        ]
      }
    ],
    categories: [
      { id: "c1", ko: "기본 습관", ru: "Основные привычки", uk: "Основні звички", en: "Core Habits" },
      { id: "c2", ko: "행동과 노력", ru: "Действия и усилия", uk: "Дії та зусилля", en: "Actions & Effort" },
      { id: "c3", ko: "건강과 생활", ru: "Здоровье и образ жизни", uk: "Здоров'я та спосіб життя", en: "Health & Lifestyle" },
      { id: "c4", ko: "신체 상태", ru: "Физическое состояние", uk: "Фізичний стан", en: "Physical Condition" },
      { id: "c5", ko: "수면", ru: "Сон", uk: "Сон", en: "Sleep" }
    ],
    words: [
      { id: "u3_01", cat: "c1", word: "습관", pos: "명사", ko: "오랫동안 반복해서 몸에 밴 행동", ru: "привычка", uk: "звичка", en: "habit", ex: "아침에 일어나자마자 물 한 잔을 마시는 습관이 있어요.", exRu: "У меня есть привычка выпивать стакан воды сразу после пробуждения.", exEn: "I have a habit of drinking a glass of water right after waking up." },
      { id: "u3_02", cat: "c1", word: "습관을 들이다", pos: "표현", ko: "어떤 행동이 습관이 되게 노력하다", ru: "вырабатывать привычку", uk: "виробляти звичку", en: "to build a habit", ex: "매일 밤 일기를 쓰는 좋은 습관을 들이고 있어요.", exRu: "Я вырабатываю хорошую привычку писать дневник каждый вечер.", exEn: "I'm building a good habit of writing in a journal every night." },
      { id: "u3_03", cat: "c1", word: "습관이 되다", pos: "표현", ko: "자주 해서 저절로 하게 되다", ru: "становиться привычкой", uk: "ставати звичкою", en: "to become a habit", ex: "한 달 동안 계속 걸었더니 이제 산책이 습관이 되었어요.", exRu: "Я ходил пешком целый месяц, и теперь прогулки стали привычкой.", exEn: "After walking for a month, taking walks has now become a habit." },
      { id: "u3_04", cat: "c1", word: "나쁜 습관을 고치다", pos: "표현", ko: "안 좋은 버릇을 바르게 바꾸다", ru: "исправлять плохую привычку", uk: "виправляти погану звичку", en: "to fix a bad habit", ex: "밤늦게 야식을 먹는 나쁜 습관을 고치고 싶어요.", exRu: "Я хочу исправить плохую привычку есть поздно ночью.", exEn: "I want to fix my bad habit of eating late-night snacks." },
      { id: "u3_05", cat: "c1", word: "건강 관리", pos: "명사", ko: "건강을 유지하고 돌보는 일", ru: "забота о здоровье", uk: "турбота про здоров'я", en: "health management", ex: "바쁘더라도 평소 건강 관리를 잘해야 해요.", exRu: "Даже если вы заняты, нужно хорошо заботиться о здоровье в повседневной жизни.", exEn: "Even if you're busy, you should take good care of your health regularly." },
      { id: "u3_06", cat: "c1", word: "지키다", pos: "동사", ko: "건강이나 약속 등을 잃지 않게 보호하다", ru: "охранять, поддерживать", uk: "охороняти, підтримувати", en: "to protect, keep", ex: "건강을 지키기 위해 매일 30분씩 걸어요.", exRu: "Чтобы поддерживать здоровье, я хожу пешком по 30 минут каждый день.", exEn: "I walk 30 minutes every day to protect my health." },

      { id: "u3_07", cat: "c2", word: "돈이 들다", pos: "표현", ko: "비용이 필요하다", ru: "требовать денег", uk: "вимагати грошей", en: "to cost money", ex: "집에서 스트레칭을 하면 돈이 들지 않아서 좋아요.", exRu: "Хорошо делать растяжку дома, потому что это не требует денег.", exEn: "Stretching at home is great because it doesn't cost money." },
      { id: "u3_08", cat: "c2", word: "시간이 들다", pos: "표현", ko: "시간이 걸리다", ru: "требовать времени", uk: "вимагати часу", en: "to take time", ex: "좋은 습관을 만드는 데는 꽤 많은 시간이 들어요.", exRu: "На формирование хорошей привычки требуется довольно много времени.", exEn: "It takes quite a bit of time to form a good habit." },
      { id: "u3_09", cat: "c2", word: "꾸준히", pos: "부사", ko: "변함없이 계속 열심히", ru: "постоянно, регулярно", uk: "постійно, регулярно", en: "steadily, consistently", ex: "운동을 꾸준히 했더니 체력이 많이 좋아졌어요.", exRu: "Я регулярно занимался спортом, и выносливость заметно улучшилась.", exEn: "Because I exercised consistently, my stamina improved a lot." },
      { id: "u3_10", cat: "c2", word: "마음을 먹다", pos: "표현", ko: "어떤 일을 하겠다고 단단히 결심하다", ru: "принять твердое решение делать что-либо", uk: "прийняти тверде рішення", en: "to make up one's mind", ex: "올해는 꼭 다이어트를 하기로 마음을 먹었어요.", exRu: "В этом году я твердо решил сесть на диету.", exEn: "I made up my mind to definitely go on a diet this year." },

      { id: "u3_11", cat: "c3", word: "담배", pos: "명사", ko: "불을 붙여 피우는 기호품", ru: "сигарета", uk: "сигарета", en: "cigarette", ex: "건강을 위해서 담배를 멀리하는 것이 좋아요.", exRu: "Для здоровья лучше держаться подальше от сигарет.", exEn: "It is good for your health to stay away from cigarettes." },
      { id: "u3_12", cat: "c3", word: "담배를 피우다", pos: "표현", ko: "흡연하다", ru: "курение / курить сигареты", uk: "курити сигарети", en: "to smoke cigarettes", ex: "건물 안에서는 담배를 피우면 안 됩니다.", exRu: "Внутри здания нельзя курить сигареты.", exEn: "You must not smoke inside the building." },
      { id: "u3_13", cat: "c3", word: "끊다", pos: "동사", ko: "하던 습관이나 행동을 완전히 그만두다", ru: "бросить (например курить)", uk: "кинути (наприклад курити)", en: "to quit (a habit)", ex: "아버지께서 올해부터 담배와 술을 완전히 끊으셨어요.", exRu: "С этого года отец полностью бросил курить и пить.", exEn: "My father completely quit smoking and drinking this year." },
      { id: "u3_14", cat: "c3", word: "일상생활", pos: "명사", ko: "매일 반복되는 보통의 생활", ru: "повседневная жизнь", uk: "повсякденне життя", en: "everyday life", ex: "충분히 자야 일상생활에서 피곤하지 않아요.", exRu: "Нужно достаточно спать, чтобы не уставать в повседневной жизни.", exEn: "You need enough sleep so you don't feel tired in everyday life." },
      { id: "u3_15", cat: "c3", word: "거북목", pos: "명사", ko: "목이 거북이처럼 앞으로 구부정하게 나온 상태", ru: "синдром черепашьей шеи", uk: "синдром черепашачої шиї", en: "tech neck / turtle neck", ex: "스마트폰을 오래 봐서 거북목이 생긴 것 같아요.", exRu: "Кажется, у меня появился синдром черепашьей шеи из-за долгого смотрения в смартфон.", exEn: "I think I developed tech neck from looking at my smartphone too long." },
      { id: "u3_16", cat: "c3", word: "규칙적", pos: "명사/관형", ko: "정해진 순서나 시간에 맞추어 일정함", ru: "регулярный, последовательный", uk: "регулярний, послідовний", en: "regular, systematic", ex: "규칙적인 식사가 건강 관리의 기본이에요.", exRu: "Регулярное питание — основа заботы о здоровье.", exEn: "Regular meals are the foundation of health management." },
      { id: "u3_17", cat: "c3", word: "루틴", pos: "명사", ko: "매일 규칙적으로 하는 나만의 습관 순서", ru: "рутина", uk: "рутина, розпорядок", en: "routine", ex: "아침에 일어나서 10분간 명상하는 게 저의 모닝 루틴이에요.", exRu: "Утренняя 10-минутная медитация после пробуждения — моя утренняя рутина.", exEn: "Meditating for 10 minutes after waking up is my morning routine." },
      { id: "u3_18", cat: "c3", word: "군것질", pos: "명사", ko: "밥 외에 과자나 간식을 자주 사 먹는 일", ru: "перекус, снек", uk: "перекус, снек", en: "snacking", ex: "건강을 위해 요즘 단 군것질을 줄이고 있어요.", exRu: "Ради здоровья я сейчас сокращаю сладкие перекусы.", exEn: "I'm cutting down on sweet snacks these days for my health." },
      { id: "u3_19", cat: "c3", word: "스트레칭", pos: "명사", ko: "근육을 늘여 몸을 푸는 운동", ru: "растяжка", uk: "розтяжка", en: "stretching", ex: "오래 앉아 있었으면 잠깐 일어나서 스트레칭을 해 보세요.", exRu: "Если вы долго сидели, встаньте ненадолго и сделайте растяжку.", exEn: "If you've been sitting for a long time, stand up and try stretching." },

      { id: "u3_20", cat: "c4", word: "몸이 가볍다", pos: "표현", ko: "피로가 풀리고 컨디션이 상쾌하다", ru: "тело легкое", uk: "тіло легке", en: "to feel light / refreshed", ex: "푹 자고 일어났더니 오늘 아침은 몸이 가볍네요.", exRu: "Я хорошо выспался, и сегодня утром в теле такая легкость.", exEn: "After a good sleep, my body feels light this morning." },
      { id: "u3_21", cat: "c4", word: "몸이 무겁다", pos: "표현", ko: "피곤하고 나른해서 움직이기 힘들다", ru: "тело тяжелое", uk: "тіло важке", en: "to feel heavy / sluggish", ex: "어젯밤에 잠을 설쳐서 온종일 몸이 무거워요.", exRu: "Вчера ночью я плохо спал, поэтому весь день тело тяжелое.", exEn: "I slept poorly last night, so my body feels heavy all day." },
      { id: "u3_22", cat: "c4", word: "다크서클", pos: "명사", ko: "피곤할 때 눈 밑이 어둡게 변한 부분", ru: "круги под глазами", uk: "кола під очима", en: "dark circles (under eyes)", ex: "며칠째 야근을 해서 눈 밑에 다크서클이 심해졌어요.", exRu: "Из-за переработок несколько дней подряд круги под глазами стали сильнее.", exEn: "My dark circles got worse after working overtime for several days." },
      { id: "u3_23", cat: "c4", word: "(다크서클이) 생기다", pos: "표현", ko: "없던 다크서클이 나타나다", ru: "появились (круги под глазами)", uk: "з'явилися (кола під очима)", en: "to get (dark circles)", ex: "밤을 새웠더니 눈 밑에 다크서클이 생겼어요.", exRu: "Я не спал всю ночь, и под глазами появились круги.", exEn: "I stayed up all night, so I got dark circles under my eyes." },

      { id: "u3_24", cat: "c5", word: "잠이 안 오다", pos: "표현", ko: "자려고 해도 잠들지 못하다", ru: "не могу уснуть", uk: "не можу заснути", en: "can't fall asleep", ex: "저녁에 커피를 마셨더니 새벽까지 잠이 안 와요.", exRu: "Я выпил кофе вечером и до самого рассвета не могу уснуть.", exEn: "I drank coffee in the evening, so I can't sleep until dawn." },
      { id: "u3_25", cat: "c5", word: "잠들다", pos: "동사", ko: "잠에 빠져들다", ru: "заснуть", uk: "заснути", en: "to fall asleep", ex: "너무 피곤해서 침대에 눕자마자 바로 잠들었어요.", exRu: "Я так устал, что уснул сразу, как только лег в кровать.", exEn: "I was so tired that I fell asleep as soon as I lay down in bed." },
      { id: "u3_26", cat: "c5", word: "눕다", pos: "동사", ko: "몸을 바닥이나 침대에 길게 펴고 대다", ru: "ложиться, лежать", uk: "лягати, лежати", en: "to lie down", ex: "밥을 먹고 바로 누우면 소화가 잘 안 돼요.", exRu: "Если лечь сразу после еды, пища плохо переваривается.", exEn: "If you lie down right after eating, digestion doesn't go well." },
      { id: "u3_27", cat: "c5", word: "밤을 새우다", pos: "표현", ko: "한숨도 자지 않고 밤을 보내다", ru: "не спать всю ночь", uk: "не спати всю ніч", en: "to stay up all night", ex: "시험공부 때문에 어제 밤을 새웠어요.", exRu: "Я не спал всю прошлую ночь из-за подготовки к экзамену.", exEn: "I stayed up all night yesterday studying for the exam." },
      { id: "u3_28", cat: "c5", word: "알람을 맞추다", pos: "표현", ko: "일어날 시간에 소리가 울리게 설정하다", ru: "ставить будильник", uk: "ставити будильник", en: "to set an alarm", ex: "내일 일찍 일어나야 해서 아침 6시에 알람을 맞췄어요.", exRu: "Завтра нужно рано встать, поэтому я поставил будильник на 6 утра.", exEn: "I have to wake up early tomorrow, so I set my alarm for 6 a.m." }
    ]
  },
  {
    id: 4,
    titleKo: "쇼핑",
    titleRu: "Шоппинг",
    titleUk: "Шопінг",
    titleEn: "Shopping",
    grammar: [
      { form: "-(으)면 되다", ru: "условие и возможность (достаточно сделать…)", uk: "достатньо зробити…", en: "all you have to do is...", ex: "영수증을 가지고 오시면 바로 교환할 수 있어요." },
      { form: "-거든(요)?", ru: "фоновая информация перед основной темой разговора", uk: "фонова інформація перед основною темою", en: "you see,... (setting context)", ex: "저는 이 가게에서 처음 쇼핑하거든요? 어떻게 교환해야 돼요?" },
      { form: "되다 (피동)", ru: "пассив (быть отмененным, доставленным и т.д.)", uk: "пасив (бути скасованим, доставленим)", en: "passive (to be cancelled/delivered)", ex: "주문이 방금 정상적으로 취소되었어요." }
    ],
    notes: [
      {
        titleKo: "택배 vs 배송 차이",
        titleRu: "Разница между 택배 и 배송",
        titleUk: "Різниця між 택배 та 배송",
        titleEn: "Difference between 택배 and 배송",
        points: [
          {
            label: "택배",
            ru: "Доставка курьером до двери (конкретный способ доставки, когда курьер приносит посылку домой).",
            uk: "Кур'єрська доставка до дверей (конкретний спосіб доставки посилки).",
            en: "Parcel / courier delivery to your door.",
            ko: "택배 기사가 집 앞까지 물건을 직접 배달해 주는 서비스."
          },
          {
            label: "배송",
            ru: "Доставка в общем смысле (весь процесс транспортировки товара от продавца к покупателю).",
            uk: "Доставка в загальному сенсі (увесь процес транспортування товару).",
            en: "Shipping / delivery in general (used in 배송 방법, 배송 기간, 배송비).",
            ko: "판매자가 구매자에게 물건을 보내는 전체 과정 (배송 방법, 배송 기간, 배송비)."
          }
        ],
        examples: [
          { ko: "주문한 옷이 오늘 택배로 도착했어요.", ru: "Заказанная одежда пришла сегодня курьером.", en: "The clothes I ordered arrived by parcel delivery today." },
          { ko: "5만 원 이상 구매하면 배송비가 무료예요.", ru: "При покупке от 50 000 вон доставка бесплатная.", en: "Shipping is free for purchases over 50,000 won." }
        ]
      }
    ],
    categories: [
      { id: "c1", ko: "쇼핑과 반품", ru: "Покупки и возврат", uk: "Покупки та повернення", en: "Shopping & Returns" },
      { id: "c2", ko: "온라인 쇼핑", ru: "Покупки онлайн", uk: "Онлайн-шопінг", en: "Online Shopping" },
      { id: "c3", ko: "기간·가능 여부", ru: "Сроки", uk: "Терміни", en: "Timeframes & Availability" }
    ],
    words: [
      { id: "u4_01", cat: "c1", word: "물건", pos: "명사", ko: "사고팔거나 사용하는 모든 사물", ru: "товар, вещь, предмет", uk: "товар, річ, предмет", en: "item, thing, goods", ex: "이 마트는 물건이 신선하고 가격도 저렴해요.", exRu: "В этом супермаркете свежие товары и недорогие цены.", exEn: "This mart has fresh goods and affordable prices." },
      { id: "u4_02", cat: "c1", word: "제품", pos: "명사", ko: "공장 등에서 만들어 낸 상품", ru: "товар, продукт", uk: "товар, продукт", en: "product", ex: "새로 나온 전자 제품은 디자인이 정말 깔끔해요.", exRu: "У нового электронного продукта очень аккуратный дизайн.", exEn: "The newly released electronic product has a very clean design." },
      { id: "u4_03", cat: "c1", word: "매진", pos: "명사", ko: "준비한 물건이나 표가 다 팔림", ru: "распродано", uk: "розпродано", en: "sold out", ex: "인기가 너무 많아서 10분 만에 표가 매진됐어요.", exRu: "Из-за огромной популярности билеты были распроданы за 10 минут.", exEn: "It was so popular that tickets sold out in 10 minutes." },
      { id: "u4_04", cat: "c1", word: "세일", pos: "명사", ko: "정가보다 싸게 파는 행사", ru: "распродажа", uk: "розпродаж", en: "sale", ex: "백화점에서 이번 주말까지 겨울옷 세일을 해요.", exRu: "В универмаге до этих выходных идет распродажа зимней одежды.", exEn: "The department store is having a winter clothing sale until this weekend." },
      { id: "u4_05", cat: "c1", word: "할인하다", pos: "동사", ko: "원래 가격에서 일정 금액을 깎아 주다", ru: "делать скидку", uk: "робити знижку", en: "to discount", ex: "회원 카드를 보여 주면 10% 할인해 줘요.", exRu: "Если показать клубную карту, делают скидку 10%.", exEn: "If you show a membership card, they give a 10% discount." },
      { id: "u4_06", cat: "c1", word: "교환", pos: "명사", ko: "산 물건을 다른 사이즈나 상품으로 바꿈", ru: "обмен", uk: "обмін", en: "exchange", ex: "바지가 조금 작아서 큰 사이즈로 교환하고 싶어요.", exRu: "Брюки немного малы, поэтому я хочу обменять их на размер побольше.", exEn: "The pants are a bit small, so I want to exchange them for a larger size." },
      { id: "u4_07", cat: "c1", word: "환불", pos: "명사", ko: "물건을 돌려주고 낸 돈을 다시 받음", ru: "возврат денег, компенсация", uk: "повернення грошей", en: "refund", ex: "구입 후 7일 이내에 영수증을 가져오면 환불이 가능해요.", exRu: "Возврат денег возможен, если принести чек в течение 7 дней после покупки.", exEn: "A refund is possible if you bring the receipt within 7 days of purchase." },
      { id: "u4_08", cat: "c1", word: "반품", pos: "명사", ko: "산 물건을 판매자에게 되돌려 보냄", ru: "возврат товара", uk: "повернення товару", en: "return (of goods)", ex: "색상이 화면과 너무 달라서 반품 신청을 했어요.", exRu: "Цвет слишком отличался от фото на экране, поэтому я оформил возврат товара.", exEn: "The color was too different from the screen, so I requested a return." },
      { id: "u4_09", cat: "c1", word: "영수증", pos: "명사", ko: "돈을 낸 증명서", ru: "чек", uk: "чек", en: "receipt", ex: "교환이나 환불을 하려면 꼭 영수증이 필요해요.", exRu: "Для обмена или возврата обязательно нужен чек.", exEn: "You definitely need the receipt for an exchange or refund." },
      { id: "u4_10", cat: "c1", word: "이유", pos: "명사", ko: "어떤 결과가 생기게 된 까닭", ru: "причина", uk: "причина", en: "reason", ex: "반품 신청서에 반품 이유를 간단히 적어 주세요.", exRu: "Пожалуйста, кратко укажите причину возврата в заявлении.", exEn: "Please briefly write the reason for return on the return form." },
      { id: "u4_11", cat: "c1", word: "취소", pos: "명사", ko: "이미 한 주문이나 약속을 없던 일로 함", ru: "отмена", uk: "скасування", en: "cancellation", ex: "배송이 시작되기 전에 주문을 취소했어요.", exRu: "Я отменил заказ до того, как началась доставка.", exEn: "I cancelled the order before shipping started." },
      { id: "u4_12", cat: "c1", word: "처리", pos: "명사", ko: "일이나 요청을 알맞게 해결해 끝냄", ru: "обработка", uk: "обробка", en: "processing, handling", ex: "환불 처리는 보통 이틀에서 사흘 정도 걸립니다.", exRu: "Обработка возврата обычно занимает от двух до трех дней.", exEn: "Refund processing usually takes about two to three days." },
      { id: "u4_13", cat: "c1", word: "불량", pos: "명사", ko: "제품에 흠이 있거나 제대로 작동하지 않는 상태", ru: "брак", uk: "брак, дефект", en: "defect, defective", ex: "받은 이어폰이 불량이라서 새 제품으로 교환받았어요.", exRu: "Полученные наушники оказались с браком, поэтому мне их обменяли на новые.", exEn: "The earphones I received were defective, so I got them exchanged for new ones." },
      { id: "u4_14", cat: "c1", word: "방법", pos: "명사", ko: "어떤 일을 해내는 방식", ru: "способ", uk: "спосіб", en: "method, way", ex: "온라인 반품 방법을 몰라서 고객 센터에 물어봤어요.", exRu: "Я не знал способ онлайн-возврата, поэтому спросил в службе поддержки.", exEn: "I didn't know how to do an online return, so I asked customer service." },
      { id: "u4_15", cat: "c1", word: "정책", pos: "명사", ko: "회사나 기관이 정한 기준과 규칙", ru: "политика (например, обменов и возвратов)", uk: "політика (обміну та повернення)", en: "policy", ex: "쇼핑몰마다 교환과 환불 정책이 조금씩 달라요.", exRu: "У каждого магазина политика обмена и возврата немного отличается.", exEn: "Each shopping mall has a slightly different exchange and refund policy." },

      { id: "u4_16", cat: "c2", word: "배송", pos: "명사", ko: "물건을 구매자에게 보내는 과정", ru: "доставка (общее понятие)", uk: "доставка (загальне поняття)", en: "shipping, delivery", ex: "이 사이트는 주문하면 바로 다음 날 도착할 만큼 배송이 빨라요.", exRu: "На этом сайте доставка такая быстрая, что заказ приходит уже на следующий день.", exEn: "Shipping on this site is so fast that orders arrive the very next day." },
      { id: "u4_17", cat: "c2", word: "택배", pos: "명사", ko: "물건을 집 앞까지 배달해 주는 서비스", ru: "курьерская доставка", uk: "кур'єрська доставка", en: "parcel delivery, courier", ex: "방금 문 앞에 기다리던 택배가 도착했어요.", exRu: "Только что к двери пришла долгожданная посылка с курьером.", exEn: "The parcel I was waiting for just arrived at the door." },
      { id: "u4_18", cat: "c2", word: "쇼핑몰", pos: "명사", ko: "여러 가게가 모인 곳 또는 인터넷 상점", ru: "торговый центр", uk: "торговий центр", en: "shopping mall", ex: "주말에 친구와 새로 생긴 대형 쇼핑몰에 갔어요.", exRu: "На выходных я сходил с другом в новый большой торговый центр.", exEn: "I went to the newly opened big shopping mall with my friend on the weekend." },
      { id: "u4_19", cat: "c2", word: "온라인 쇼핑", pos: "명사", ko: "인터넷으로 물건을 사는 일", ru: "онлайн шоппинг", uk: "онлайн-шопінг", en: "online shopping", ex: "시간을 아낄 수 있어서 온라인 쇼핑을 자주 이용해요.", exRu: "Я часто пользуюсь онлайн-шоппингом, потому что это экономит время.", exEn: "I often use online shopping because it saves time." },
      { id: "u4_20", cat: "c2", word: "고객", pos: "명사", ko: "물건을 사거나 서비스를 이용하는 손님", ru: "клиент", uk: "клієнт", en: "customer, client", ex: "이 회사는 고객의 의견을 빠르게 반영하는 편이에요.", exRu: "Эта компания довольно быстро учитывает мнение клиентов.", exEn: "This company tends to reflect customer feedback quickly." },
      { id: "u4_21", cat: "c2", word: "고객 센터", pos: "명사", ko: "손님의 문의나 불만을 처리해 주는 곳", ru: "центр обслуживания клиентов", uk: "центр обслуговування клієнтів", en: "customer service center", ex: "배송이 너무 늦어져서 고객 센터에 전화해 봤어요.", exRu: "Доставка сильно задержалась, поэтому я позвонил в службу поддержки.", exEn: "Delivery was delayed too much, so I called the customer service center." },
      { id: "u4_22", cat: "c2", word: "직원", pos: "명사", ko: "가게나 회사에서 일하는 사람", ru: "работник, сотрудник", uk: "працівник, співробітник", en: "staff, employee", ex: "매장 직원이 친절하게 사이즈를 찾아 주었어요.", exRu: "Сотрудник магазина любезно нашел для меня нужный размер.", exEn: "The store staff kindly found my size for me." },

      { id: "u4_23", cat: "c3", word: "보통", pos: "부사/명사", ko: "특별하지 않고 대개 그러함", ru: "обычно, как правило", uk: "зазвичай, як правило", en: "usually, normally", ex: "온라인으로 주문하면 보통 이틀 안에 와요.", exRu: "Если заказать онлайн, товар обычно приходит в течение двух дней.", exEn: "If you order online, it usually arrives within two days." },
      { id: "u4_24", cat: "c3", word: "이내", pos: "명사", ko: "정해진 시간이나 범위 안", ru: "в течение, в пределах", uk: "протягом, у межах", en: "within", ex: "일주일 이내에 반품해야 환불을 받을 수 있어요.", exRu: "Чтобы получить возврат денег, нужно вернуть товар в течение недели.", exEn: "You must return it within a week to get a refund." },
      { id: "u4_25", cat: "c3", word: "이틀", pos: "명사", ko: "두 날(2일)", ru: "два дня", uk: "два дні", en: "two days", ex: "주문한 책이 이틀 만에 집에 도착했어요.", exRu: "Заказанная книга пришла домой всего за два дня.", exEn: "The book I ordered arrived home in just two days." },
      { id: "u4_26", cat: "c3", word: "가능하다", pos: "형용사", ko: "할 수 있거나 될 수 있다", ru: "возможно", uk: "можливо", en: "possible", ex: "포장을 뜯지 않았다면 교환이 가능합니다.", exRu: "Если упаковка не вскрыта, обмен возможен.", exEn: "If the packaging hasn't been opened, an exchange is possible." },
      { id: "u4_27", cat: "c3", word: "불가능하다", pos: "형용사", ko: "할 수 없거나 될 수 없다", ru: "невозможно", uk: "неможливо", en: "impossible", ex: "세일 상품은 단순 변심으로 환불이 불가능해요.", exRu: "Товары со скидкой невозможно вернуть просто потому, что передумал.", exEn: "Sale items cannot be refunded for a simple change of mind." }
    ]
  },
  {
    id: 5,
    titleKo: "음식",
    titleRu: "Еда",
    titleUk: "Їжа",
    titleEn: "Food",
    grammar: [
      { form: "-(이)라는", ru: "указание названия чего-либо", uk: "вказівка назви чогось", en: "called / named...", ex: "보르시라는 전통 수프를 먹어 본 적 있어요?" },
      { form: "-나 봐요 / -(으)ㄴ가 봐요", ru: "предположения, догадки на основе ситуации", uk: "припущення на основі ситуації", en: "it seems / I guess...", ex: "손님이 많은 걸 보니 이 집 음식이 아주 맛있나 봐요." },
      { form: "-네(요)", ru: "неожиданное открытие (оказывается, суп острый!)", uk: "несподіване відкриття", en: "oh! / I see that... (surprise)", ex: "와, 이 국물이 생각보다 맵네요!" }
    ],
    notes: [
      {
        titleKo: "그립다 (형용사 주의!)",
        titleRu: "Особенности слова 그립다",
        titleUk: "Особливості слова 그립다",
        titleEn: "Grammar note: 그립다",
        points: [
          {
            label: "그립다 = 형용사 (Прилагательное)",
            ru: "В корейском языке 그립다 — это прилагательное (как 싶다). На русский переводим глаголом «скучаю по», но спрягаем и используем с -이/가 как прилагательное!",
            uk: "У корейській мові 그립다 — це прикметник (як 싶다). Перекладаємо як дієслово «сумую за», але змінюємо як прикметник із -이/가!",
            en: "그립다 is an adjective (like 싶다). It translates as 'to miss', but conjugates as an adjective and takes -이/가.",
            ko: "동사가 아니라 형용사이므로 '고향이 그리워요'처럼 '-이/가'와 함께 쓰고 형용사 규칙을 따릅니다."
          }
        ],
        examples: [
          { ko: "고향 음식이 정말 그리워요.", ru: "Я очень скучаю по еде с родины.", en: "I really miss the food from my hometown." },
          { ko: "가족들이 보고 싶고 그리워요.", ru: "Я скучаю по семье.", en: "I miss my family." }
        ]
      }
    ],
    categories: [
      { id: "c1", ko: "맛과 묘사", ru: "Вкус и описание еды", uk: "Смак і опис їжі", en: "Taste & Description" },
      { id: "c2", ko: "식재료", ru: "Продукты и ингредиенты", uk: "Продукти та інгредієнти", en: "Ingredients" },
      { id: "c3", ko: "요리·음식", ru: "Блюда", uk: "Страви", en: "Dishes" },
      { id: "c4", ko: "조리 행동", ru: "Действия с едой", uk: "Дії з їжею", en: "Cooking Actions" },
      { id: "c5", ko: "취향·감정", ru: "Предпочтения", uk: "Уподобання", en: "Preferences" }
    ],
    words: [
      { id: "u5_01", cat: "c1", word: "맛이 나다", pos: "표현", ko: "어떤 맛이 느껴지다", ru: "иметь вкус", uk: "мати смак", en: "to taste (like)", ex: "이 수프는 상큼하고 깊은 맛이 나요.", exRu: "У этого супа свежий и насыщенный вкус.", exEn: "This soup has a fresh and deep flavor." },
      { id: "u5_02", cat: "c1", word: "시다", pos: "형용사", ko: "레몬이나 식초 같은 맛이 있다", ru: "кислый", uk: "кислий", en: "sour", ex: "레몬을 너무 많이 넣어서 소스가 좀 셔요.", exRu: "Я добавил слишком много лимона, поэтому соус немного кислый.", exEn: "I put in too much lemon, so the sauce is a bit sour." },
      { id: "u5_03", cat: "c1", word: "짜다", pos: "형용사", ko: "소금 맛이 강하다", ru: "соленый", uk: "солоний", en: "salty", ex: "국이 조금 짜니까 물을 조금 더 넣을까요?", exRu: "Суп немного соленый, может, добавить еще воды?", exEn: "The soup is a bit salty; shall we add a little more water?" },
      { id: "u5_04", cat: "c1", word: "향", pos: "명사", ko: "기분 좋은 냄새", ru: "аромат, запах", uk: "аромат, запах", en: "aroma, scent", ex: "갓 내린 커피 향이 방 안에 가득해요.", exRu: "Комната наполнена ароматом свежесваренного кофе.", exEn: "The room is filled with the aroma of freshly brewed coffee." },
      { id: "u5_05", cat: "c1", word: "냄새", pos: "명사", ko: "코로 맡는 기운(보통 안 좋은 냄새에 자주 쓰임)", ru: "запах (обычно неприятный)", uk: "запах (зазвичай неприємний)", en: "smell, odor", ex: "냉장고에서 이상한 냄새가 나서 확인해 봤어요.", exRu: "Из холодильника шел странный запах, и я проверил его.", exEn: "There was a strange smell coming from the fridge, so I checked it." },
      { id: "u5_06", cat: "c1", word: "향이 나다", pos: "표현", ko: "좋은 향기가 퍼지다", ru: "пахнуть, источать аромат", uk: "пахнути, виділяти аромат", en: "to give off a fragrance", ex: "허브를 넣었더니 요리에서 좋은 향이 나요.", exRu: "Я добавил травы, и от блюда идет приятный аромат.", exEn: "I added herbs, and the dish gives off a nice aroma." },
      { id: "u5_07", cat: "c1", word: "강하다", pos: "형용사", ko: "맛이나 향, 힘이 세다", ru: "сильный", uk: "сильний", en: "strong", ex: "이 음식은 마늘 향이 꽤 강해요.", exRu: "У этого блюда довольно сильный чесночный аромат.", exEn: "This dish has a pretty strong garlic aroma." },

      { id: "u5_08", cat: "c2", word: "사워크림", pos: "명사", ko: "약간 신맛이 나는 크림", ru: "сметана", uk: "сметана", en: "sour cream", ex: "보르시에 사워크림을 한 숟가락 넣으면 더 맛있어요.", exRu: "Если добавить в борщ ложку сметаны, будет еще вкуснее.", exEn: "Borscht tastes even better if you add a spoonful of sour cream." },
      { id: "u5_09", cat: "c2", word: "비트", pos: "명사", ko: "진한 붉은색을 띠는 뿌리채소", ru: "свёкла", uk: "буряк", en: "beet, beetroot", ex: "비트가 들어가서 국물 색깔이 예쁜 빨간색이에요.", exRu: "Поскольку внутри есть свёкла, бульон красивого красного цвета.", exEn: "Because there are beets in it, the broth is a pretty red color." },
      { id: "u5_10", cat: "c2", word: "감자", pos: "명사", ko: "땅속에서 자라는 둥근 식재료", ru: "картофель", uk: "картопля", en: "potato", ex: "카레를 만들 때 감자와 당근을 큼직하게 썰어 넣어요.", exRu: "Когда готовлю карри, крупно режу и кладу картофель и морковь.", exEn: "When making curry, I chop potatoes and carrots into big pieces and put them in." },
      { id: "u5_11", cat: "c2", word: "당근", pos: "명사", ko: "주황색 뿌리채소", ru: "морковь", uk: "морква", en: "carrot", ex: "신선한 당근을 채 썰어서 샐러드에 넣었어요.", exRu: "Я нарезал свежую морковь соломкой и добавил в салат.", exEn: "I shredded fresh carrots and added them to the salad." },
      { id: "u5_12", cat: "c2", word: "기름", pos: "명사", ko: "요리할 때 쓰는 식용유 등", ru: "масло", uk: "олія, жир", en: "oil", ex: "프라이팬에 기름을 조금 두르고 채소를 볶았어요.", exRu: "Я налил немного масла на сковороду и обжарил овощи.", exEn: "I put a little oil in the frying pan and stir-fried the vegetables." },
      { id: "u5_13", cat: "c2", word: "피클", pos: "명사", ko: "오이 등을 식초에 절인 음식", ru: "маринованные продукты (как правило огурцы)", uk: "мариновані огірки / пікулі", en: "pickles", ex: "피자를 먹을 때 새콤한 피클이 꼭 있어야 해요.", exRu: "Когда ем пиццу, обязательно нужны кисло-сладкие маринованные огурцы.", exEn: "When eating pizza, tangy pickles are a must." },
      { id: "u5_14", cat: "c2", word: "마요네즈", pos: "명사", ko: "샐러드 등에 넣는 고소한 소스", ru: "майонез", uk: "майонез", en: "mayonnaise", ex: "삶은 감자에 마요네즈를 넣고 잘 섞었어요.", exRu: "Я добавил майонез в вареный картофель и хорошо перемешал.", exEn: "I added mayonnaise to the boiled potatoes and mixed them well." },
      { id: "u5_15", cat: "c2", word: "잼", pos: "명사", ko: "과일을 설탕에 졸여 만든 것", ru: "джем, варенье", uk: "джем, варення", en: "jam", ex: "아침에 따뜻한 토스트에 딸기 잼을 발라 먹었어요.", exRu: "Утром я съел теплый тост с клубничным джемом.", exEn: "In the morning, I spread strawberry jam on warm toast and ate it." },

      { id: "u5_16", cat: "c3", word: "유명하다", pos: "형용사", ko: "세상에 이름이 널리 알려져 있다", ru: "известный", uk: "відомий", en: "famous", ex: "이 식당은 김치찌개로 아주 유명한 맛집이에요.", exRu: "Этот ресторан очень известен своим кимчи-ччигэ.", exEn: "This restaurant is very famous for its kimchi stew." },
      { id: "u5_17", cat: "c3", word: "국", pos: "명사", ko: "물을 넉넉히 붓고 재료를 넣어 끓인 음식", ru: "суп", uk: "суп", en: "soup", ex: "한국 사람들은 밥을 먹을 때 따뜻한 국을 같이 먹는 경우가 많아요.", exRu: "Корейцы часто едят рис вместе с теплым супом.", exEn: "Koreans often eat warm soup together with rice." },
      { id: "u5_18", cat: "c3", word: "국물", pos: "명사", ko: "국이나 찌개의 물", ru: "бульон", uk: "бульйон", en: "broth, soup liquid", ex: "날씨가 추우니까 따뜻한 국물 요리가 먹고 싶어요.", exRu: "На улице холодно, поэтому хочется блюда с горячим бульоном.", exEn: "It's cold outside, so I want to eat a dish with hot broth." },
      { id: "u5_19", cat: "c3", word: "디저트", pos: "명사", ko: "식사 후에 먹는 달콤한 음식", ru: "десерт", uk: "десерт", en: "dessert", ex: "배가 불러도 맛있는 디저트 배는 따로 있어요.", exRu: "Даже если я сыт, для вкусного десерта всегда найдется место.", exEn: "Even when I'm full, there's always room for a delicious dessert." },
      { id: "u5_20", cat: "c3", word: "후식", pos: "명사", ko: "본 식사를 마친 뒤에 먹는 과일이나 다과", ru: "десерт (после основного блюда)", uk: "десерт (після основної страви)", en: "dessert (after a meal)", ex: "저녁 식사 후식으로 시원한 수박을 먹었어요.", exRu: "На десерт после ужина мы съели прохладный арбуз.", exEn: "We ate cool watermelon for dessert after dinner." },

      { id: "u5_21", cat: "c4", word: "넣다", pos: "동사", ko: "재료나 물건을 안에 들어가게 하다", ru: "класть, добавлять", uk: "класти, додавати", en: "to put in, add", ex: "라면을 끓일 때 계란을 하나 넣으면 맛있어요.", exRu: "Если добавить одно яйцо при варке рамёна, получится вкусно.", exEn: "It's delicious if you add an egg when boiling ramen." },
      { id: "u5_22", cat: "c4", word: "들어 있다", pos: "표현", ko: "안에 어떤 재료나 물건이 포함되어 있다", ru: "содержаться, находиться внутри", uk: "міститися, бути всередині", en: "to contain, be inside", ex: "이 만두 안에는 고기와 채소가 듬뿍 들어 있어요.", exRu: "Внутри этих пельменей много мяса и овощей.", exEn: "These dumplings contain plenty of meat and vegetables inside." },
      { id: "u5_23", cat: "c4", word: "(음식을) 만들어 먹다", pos: "표현", ko: "직접 요리해서 먹다", ru: "готовить и есть (еду)", uk: "готувати та їсти (їжу)", en: "to cook and eat", ex: "주말에는 보통 집에서 직접 음식을 만들어 먹어요.", exRu: "По выходным я обычно сам готовлю и ем дома.", exEn: "On weekends, I usually cook and eat at home myself." },
      { id: "u5_24", cat: "c4", word: "삶다", pos: "동사", ko: "재료를 물에 넣고 끓여서 익히다", ru: "отваривать", uk: "відварювати", en: "to boil (solid food)", ex: "샐러드에 넣을 감자와 달걀을 냄비에 삶았어요.", exRu: "Я отварил в кастрюле картофель и яйца для салата.", exEn: "I boiled potatoes and eggs in a pot for the salad." },
      { id: "u5_25", cat: "c4", word: "섞다", pos: "동사", ko: "두 가지 이상을 한데 어울리게 휘젓다", ru: "смешивать", uk: "змішувати", en: "to mix", ex: "비빔밥은 고추장과 재료를 골고루 섞어서 먹어요.", exRu: "Пибимпап едят, равномерно смешав кочуджан с ингредиентами.", exEn: "You eat bibimbap by mixing gochujang and the ingredients evenly." },

      { id: "u5_26", cat: "c5", word: "이상하다", pos: "형용사", ko: "보통과 다르거나 낯설게 느껴지다", ru: "странный", uk: "дивний", en: "strange, weird", ex: "처음에는 맛이 조금 이상했는데 먹을수록 맛있어졌어요.", exRu: "Сначала вкус показался немного странным, но чем больше ел, тем вкуснее становилось.", exEn: "At first the taste was a bit strange, but it got tastier the more I ate." },
      { id: "u5_27", cat: "c5", word: "입에 맞다 / 입맛에 맞다", pos: "표현", ko: "음식이 자신의 취향에 잘 어울려 맛있다", ru: "нравиться по вкусу", uk: "припадати до смаку", en: "to suit one's taste", ex: "한국 음식이 제 입맛에 아주 잘 맞아요.", exRu: "Корейская еда очень подходит мне по вкусу.", exEn: "Korean food suits my taste very well." },
      { id: "u5_28", cat: "c5", word: "그립다", pos: "형용사", ko: "보고 싶고 마음이 간절하다", ru: "скучать (по чему-то)", uk: "сумувати (за чимось)", en: "to miss, long for", ex: "외국에서 오래 살다 보니 엄마가 해 주신 집밥이 그리워요.", exRu: "Живя долго за границей, я скучаю по домашней еде, которую готовила мама.", exEn: "Living abroad for a long time makes me miss my mom's home-cooked meals." },
      { id: "u5_29", cat: "c5", word: "중에서", pos: "표현", ko: "여럿의 가운데에서", ru: "из, среди", uk: "з, серед", en: "among, out of", ex: "한국 음식 중에서 비빔밥을 제일 좋아해요.", exRu: "Из корейских блюд я больше всего люблю пибимпап.", exEn: "Among Korean foods, I like bibimbap the most." }
    ]
  }
);
