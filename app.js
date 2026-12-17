(() => {
  'use strict';

  const VK_CHAT_URL = 'https://vk.me/kotlyarovteam';

  // --- REAL DATA FROM vk.com/kotlyarovteam ---
  const DIRECTIONS = [
    {
      id: 'sambo',
      name: 'Самбо',
      ages: 'от 4 лет и старше',
      tag: 'База клуба',
      desc: 'Отечественная система борьбы без оружия. Учит правильно падать, держать баланс, уверенно бороться в стойке и партере, контролировать соперника без лишней агрессии.',
      points: [
        'Для малышей 4–7 лет — подвижные игры с элементами самбо, осанка, координация и базовый партер',
        'Для детей 7–14 лет — бросковая база, удержания, первые городские и областные старты',
        'Профильные «Дни борьбы» по средам и пятницам на ул. Бехтерева, 8/1'
      ],
      scheduleNote: 'Вт, Чт (ул. Электросети, 8) · Ср, Пт — День борьбы (ул. Бехтерева, 8/1)'
    },
    {
      id: 'combat-sambo',
      name: 'Боевое самбо',
      ages: '12+ и взрослые',
      tag: 'Профиль тренера (МС)',
      desc: 'Универсальный прикладной вид единоборств, соединяющий ударную технику руками и ногами с бросками и болевыми приёмами. Подходит и для самообороны, и для выступлений.',
      points: [
        'Связки ударной и борцовской техники в стойке и партере',
        'Подходит для любого начального уровня физической подготовки',
        'Воспитанники клуба — призёры Первенства УрФО по боевому самбо'
      ],
      scheduleNote: 'Вт, Чт 20:00–21:30 · Сб 18:00–19:30 (ул. Электросети, 8)'
    },
    {
      id: 'grappling',
      name: 'Грэпплинг',
      ages: 'от 7 лет и взрослые',
      tag: 'Борьба в партере',
      desc: 'Борьба без ударов с акцентом на переводы в партер, позиционный контроль и болевые приёмы. Развивает тактическое мышление, хват и функциональную выносливость.',
      points: [
        'Отработка проходов, удержаний, защит и болевых приёмов',
        'Отдельная борцовская практика в «Дни борьбы» для 9–14 лет и 14+',
        'Александр Котляров — чемпион УрФО по грэпплингу'
      ],
      scheduleNote: 'Вт, Чт (Электросети, 8) · Ср, Пт — День борьбы (Бехтерева, 8/1)'
    },
    {
      id: 'hand-to-hand',
      name: 'Рукопашный бой',
      ages: 'от 7 лет и взрослые',
      tag: 'Ударка + борьба',
      desc: 'Полноконтактная дисциплина, объединяющая работу в стойке и борцовскую технику. В декабре 2026 года воспитанник клуба взял серебро УрФО и отобрался на Первенство России.',
      points: [
        'Постановка ударов руками и ногами с переходом в бросок',
        'Подготовка к первенствам города, области и УрФО',
        'Тренер — мастер спорта России по рукопашному бою (ФРБ)'
      ],
      scheduleNote: 'Вт, Чт, Сб (ул. Электросети, 8)'
    },
    {
      id: 'army-hand',
      name: 'Армейский рукопашный бой',
      ages: 'от 8 лет и взрослые',
      tag: 'Прикладной раздел',
      desc: 'Динамичный полноконтактный формат с акцентом на решительность, защиту в плотном бою и быстрое завершение эпизода в стойке или на ковре.',
      points: [
        'Работа на ближней и средней дистанции, защита от проходов',
        'Функциональная и круговая выносливость',
        'Участие воспитанников 7–14 лет и 14+ в турнирах по АРБ'
      ],
      scheduleNote: 'Вт, Чт, Сб (ул. Электросети, 8)'
    },
    {
      id: 'arb-real',
      name: 'Абсолютный реальный бой',
      ages: 'от 8 лет и взрослые',
      tag: 'Комплексная база',
      desc: 'Современное соревновательное направление на стыке ударной и борцовской школы. Помогает бойцу чувствовать себя уверенно при любом сценарии поединка.',
      points: [
        'Универсальные связки ударов, клинча, бросков и контроля',
        'Развитие дисциплины, хладнокровия и умения держать темп',
        'Соревновательная практика на городских и региональных стартах'
      ],
      scheduleNote: 'Вт, Чт, Сб (ул. Электросети, 8)'
    },
    {
      id: 'pankration',
      name: 'Панкратион и ММА',
      ages: 'от 7 лет и 14+',
      tag: 'Смешанный формат',
      desc: 'Смешанные единоборства для подростков и взрослых: объединяем всю базу клуба — от бокса и ударов ногами до вольной борьбы, самбо и болевых приёмов.',
      points: [
        'Комплексная подготовка в стойке, клинче и партере',
        'Круговые и функциональные нагрузки для выносливости',
        'Доступны и групповые занятия, и индивидуальная работа 1 на 1'
      ],
      scheduleNote: 'Вт, Чт 20:00–21:30 · Сб 18:00–19:30 (ул. Электросети, 8)'
    }
  ];

  const SCHEDULE_DAYS = [
    {
      day: 'Понедельник',
      hall: 'ул. Электросети, 8',
      hallKey: 'hall-elektroseti',
      isWrestling: false,
      slots: [
        {
          time: '19:00 – 20:30',
          title: 'Группа 7+ (Сергей Серафимович)',
          note: 'Дети от 7 лет и подростки',
          tags: ['kids-7-12', 'adult-12', 'hall-elektroseti']
        }
      ]
    },
    {
      day: 'Вторник',
      hall: 'ул. Электросети, 8',
      hallKey: 'hall-elektroseti',
      isWrestling: false,
      slots: [
        {
          time: '17:30 – 19:00',
          title: 'Группа 7–12 лет',
          note: 'Борьба, техника в стойке и партере',
          tags: ['kids-7-12', 'hall-elektroseti']
        },
        {
          time: '19:00 – 20:00',
          title: 'Дети 4–7 лет',
          note: 'ОФП, игры с элементами самбо',
          tags: ['kids-4-7', 'hall-elektroseti']
        },
        {
          time: '20:00 – 21:30',
          title: 'Группа 12+ / 14+',
          note: 'Боевое самбо, смешанные единоборства',
          tags: ['adult-12', 'hall-elektroseti']
        }
      ]
    },
    {
      day: 'Среда',
      subtitle: 'День борьбы',
      hall: 'ул. Бехтерева, 8/1',
      hallKey: 'hall-bekhtereva',
      isWrestling: true,
      slots: [
        {
          time: '16:30 – 18:00',
          title: 'Дети 9–14 лет',
          note: 'Борцовская практика на ковре',
          tags: ['wrestling-9-14', 'kids-7-12', 'hall-bekhtereva']
        },
        {
          time: '18:00 – 20:00',
          title: 'Спортсмены 14+',
          note: 'Борьба, грэпплинг, партер',
          tags: ['adult-12', 'hall-bekhtereva']
        }
      ]
    },
    {
      day: 'Четверг',
      hall: 'ул. Электросети, 8',
      hallKey: 'hall-elektroseti',
      isWrestling: false,
      slots: [
        {
          time: '17:30 – 19:00',
          title: 'Группа 7–12 лет',
          note: 'Ударная техника + борьба',
          tags: ['kids-7-12', 'hall-elektroseti']
        },
        {
          time: '19:00 – 20:00',
          title: 'Дети 4–7 лет',
          note: 'ОФП, игры с элементами самбо',
          tags: ['kids-4-7', 'hall-elektroseti']
        },
        {
          time: '20:00 – 21:30',
          title: 'Группа 12+ / 14+',
          note: 'Боевое самбо, смешанные единоборства',
          tags: ['adult-12', 'hall-elektroseti']
        }
      ]
    },
    {
      day: 'Пятница',
      subtitle: 'День борьбы',
      hall: 'ул. Бехтерева, 8/1',
      hallKey: 'hall-bekhtereva',
      isWrestling: true,
      slots: [
        {
          time: '16:30 – 18:00',
          title: 'Дети 9–14 лет',
          note: 'Борцовская практика на ковре',
          tags: ['wrestling-9-14', 'kids-7-12', 'hall-bekhtereva']
        },
        {
          time: '18:00 – 20:00',
          title: 'Спортсмены 14+',
          note: 'Борьба, грэпплинг, партер',
          tags: ['adult-12', 'hall-bekhtereva']
        }
      ]
    },
    {
      day: 'Суббота',
      hall: 'ул. Электросети, 8',
      hallKey: 'hall-elektroseti',
      isWrestling: false,
      slots: [
        {
          time: '18:00 – 19:30',
          title: 'Смешанная группа (взрослые + дети от 8 лет)',
          note: 'Ударная техника и круговая тренировка',
          tags: ['kids-7-12', 'adult-12', 'hall-elektroseti']
        }
      ]
    }
  ];

  const PRICING_TRAINING = [
    {
      badge: 'Старт',
      title: 'Разовое посещение',
      price: '600 ₽',
      unit: 'за тренировку',
      desc: 'Удобный способ прийти на первое занятие в группу самбо или боевого самбо, познакомиться с тренером и залом.',
      points: [
        'Любая подходящая по возрасту группа',
        'Можно прийти с нуля — без экипировки',
        'Поможем выбрать дальнейший формат'
      ],
      featured: false,
      cta: 'Записаться на разовую'
    },
    {
      badge: '4–7 лет',
      title: 'Детская группа самбо 4–7 лет',
      price: '3 700 ₽',
      unit: 'абонемент / мес',
      desc: 'Игровые тренировки 2 раза в неделю по 1 часу: укрепляем осанку, гибкость, координацию и осваиваем базовые элементы самбо.',
      points: [
        'Вт и Чт, 19:00–20:00 (ул. Электросети, 8)',
        'Подвижные игры и безопасный партер на коленях',
        'Дисциплина и уверенность с раннего возраста'
      ],
      featured: false,
      cta: 'Записать ребёнка'
    },
    {
      badge: '7–14 лет',
      title: 'Детская группа 7–14 лет',
      price: '4 200 ₽',
      unit: 'абонемент / мес',
      desc: 'Самбо, рукопашный бой, грэпплинг и панкратион. Для новичков и ребят с опытом, с возможностью выезжать на турниры.',
      points: [
        'Вт и Чт 17:30–19:00, Сб 18:00–19:30',
        'Дополнительно «Дни борьбы» (Ср, Пт) для 9–14 лет',
        'Подготовка к соревнованиям по 7 дисциплинам'
      ],
      featured: true,
      cta: 'Записать ребёнка'
    },
    {
      badge: '12+ и взрослые',
      title: 'Взрослая группа: Боевое самбо',
      price: '4 200 ₽',
      unit: 'абонемент / мес',
      desc: 'Подходит для любого уровня подготовки — можно тренироваться для самообороны, физической формы или соревнований.',
      points: [
        'Вт и Чт 20:00–21:30, Сб 18:00–19:30',
        '«Дни борьбы» (Ср, Пт 18:00–20:00) для 14+',
        'Ударная, бросковая техника и болевые приёмы'
      ],
      featured: true,
      cta: 'Записаться в группу'
    },
    {
      badge: '1 на 1',
      title: 'Индивидуальная тренировка',
      price: '1 500 ₽',
      unit: 'за 1 час',
      desc: 'Персональная работа один на один с тренером в удобное время. Можно выбрать ударную или борцовскую специализацию.',
      points: [
        'Гибкий график по договорённости',
        'Детальный разбор техники под вашу задачу',
        'Подходит для быстрого старта с нуля'
      ],
      featured: false,
      cta: 'Согласовать время'
    },
    {
      badge: 'ОФП / Зал',
      title: 'Силовая тренировка',
      price: '500 ₽',
      unit: 'за занятие',
      desc: 'Тренировка в тренажёрном зале по программе, расписанной тренером под задачи единоборца и уровень нагрузки.',
      points: [
        'План упражнений расписывает тренер',
        'Укрепление силы, кора и взрывной мощности',
        'Хорошо дополняет основные тренировки на ковре'
      ],
      featured: false,
      cta: 'Записаться на силовую'
    }
  ];

  const PRICING_GEAR = [
    {
      badge: 'Клубная форма',
      title: 'Футболка «САМБО GLADIATOR»',
      price: '2 500 ₽',
      unit: 'в наличии в клубе',
      desc: 'Фирменная тренировочная футболка команды KOTLYAROVTEAM.',
      points: ['Уточните нужный размер у тренера в ВК'],
      cta: 'Уточнить размер в ВК'
    },
    {
      badge: 'Клубная форма',
      title: 'Футболка «GLADIATOR»',
      price: '2 500 ₽',
      unit: 'в наличии в клубе',
      desc: 'Классическая футболка клуба смешанных единоборств «GLADIATOR».',
      points: ['Уточните нужный размер у тренера в ВК'],
      cta: 'Уточнить размер в ВК'
    },
    {
      badge: 'Клубная форма',
      title: 'Шорты «GLADIATOR»',
      price: '2 000 ₽',
      unit: 'в наличии в клубе',
      desc: 'Удобные тренировочные шорты для борьбы, грэпплинга и ударной работы.',
      points: ['Уточните нужный размер у тренера в ВК'],
      cta: 'Уточнить размер в ВК'
    },
    {
      badge: 'Защита',
      title: 'Перчатки боксёрские Twins 10 oz',
      price: '3 500 ₽',
      unit: 'в наличии в клубе',
      desc: 'Боксёрские перчатки 10 унций для работы в ударной технике и спаррингов.',
      points: ['Забрать можно прямо на тренировке'],
      cta: 'Уточнить наличие в ВК'
    }
  ];

  const QUIZ_STEPS = [
    {
      key: 'age',
      hint: 'Возрастная категория',
      question: 'Кто будет тренироваться?',
      sub: 'От возраста зависит программа, длительность занятия и нужный зал.',
      options: [
        {
          value: '4-7',
          title: 'Ребёнок 4–7 лет',
          desc: 'Игровой формат, ОФП, осанка, координация и базовые элементы самбо'
        },
        {
          value: '7-12',
          title: 'Ребёнок 7–12 лет',
          desc: 'Борьба, ударная техника, функциональная подготовка и первые турниры'
        },
        {
          value: '12-14',
          title: 'Подросток 12–14 лет',
          desc: 'Усиленная группа 12+, «Дни борьбы» и выступления на соревнованиях'
        },
        {
          value: '14+',
          title: 'Взрослый / спортсмен 14+',
          desc: 'Боевое самбо, грэпплинг, рукопашный бой и смешанные единоборства'
        }
      ]
    },
    {
      key: 'goal',
      hint: 'Задача тренировок',
      question: 'Какая главная цель занятий?',
      sub: 'Подскажем, на какой раздел и расписание лучше сделать упор.',
      options: [
        {
          value: 'Дисциплина, осанка и ОФП',
          title: 'Дисциплина, осанка и ОФП',
          desc: 'Укрепить здоровье, выносливость, характер и режим'
        },
        {
          value: 'Самооборона и уверенность в себе',
          title: 'Самооборона и уверенность',
          desc: 'Научиться постоять за себя, поставить удар и бросок'
        },
        {
          value: 'Выступления на соревнованиях',
          title: 'Соревнования и разряды',
          desc: 'Подготовка к городским, областным и окружным первенствам'
        },
        {
          value: 'Физическая форма и тонус',
          title: 'Форма и выносливость',
          desc: 'Рабочие нагрузки на всё тело вместо монотонного фитнеса'
        }
      ]
    },
    {
      key: 'level',
      hint: 'Текущий опыт',
      question: 'Есть ли опыт в единоборствах?',
      sub: 'В клуб приходят и с полного нуля — нагрузка подбирается постепенно.',
      options: [
        {
          value: 'С нуля',
          title: 'С нуля — раньше не занимался',
          desc: 'Нужна понятная база, постановка страховки и мягкий вход в режим'
        },
        {
          value: 'Есть спортивная база',
          title: 'Есть общий спортивный опыт',
          desc: 'Занимался другим спортом, хочу освоить борьбу и ударку'
        },
        {
          value: 'Опыт в единоборствах',
          title: 'Уже занимался единоборствами',
          desc: 'Хочу усилить технику, спарринги и борцовскую практику'
        }
      ]
    },
    {
      key: 'format',
      hint: 'Удобный старт',
      question: 'С какого формата удобнее начать?',
      sub: 'На первое занятие достаточно обычной спортивной формы — без специальной экипировки.',
      options: [
        {
          value: 'trial',
          title: 'Разовая тренировка (600 ₽)',
          desc: 'Прийти на одно занятие в группу, познакомиться с тренером и залом'
        },
        {
          value: 'group',
          title: 'Сразу групповой абонемент',
          desc: 'Регулярные занятия по расписанию: 3 700 ₽ (4–7 лет) или 4 200 ₽/мес'
        },
        {
          value: 'personal',
          title: 'Индивидуально с тренером (1 500 ₽/ч)',
          desc: 'Тренировка 1 на 1 в удобное время — ударка или борьба на выбор'
        }
      ]
    }
  ];

  // --- UTILITIES ---
  let toastTimer = null;
  function showToast(text) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 4200);
  }

  async function copyTextToClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {
      // Fallback below
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  async function sendToVK(messageText, openChat = true) {
    const copied = await copyTextToClipboard(messageText);
    if (openChat) {
      showToast(
        copied
          ? 'Текст заявки скопирован — просто вставьте его в открывшийся чат ВК (Ctrl+V)'
          : 'Открываем диалог клуба во ВКонтакте...'
      );
      window.open(VK_CHAT_URL, '_blank', 'noopener,noreferrer');
    } else {
      showToast(copied ? 'Текст заявки скопирован в буфер обмена' : 'Не удалось скопировать текст');
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // --- 1. DIRECTIONS TABS ---
  const dirListEl = document.querySelector('.direction-list');
  const dirDetailEl = document.getElementById('directionDetail');
  let activeDirId = DIRECTIONS[0].id;

  function renderDirections() {
    if (!dirListEl || !dirDetailEl) return;

    dirListEl.innerHTML = DIRECTIONS.map((dir, i) => {
      const num = String(i + 1).padStart(2, '0');
      const active = dir.id === activeDirId;
      return `
        <button
          type="button"
          class="direction-tab${active ? ' is-active' : ''}"
          role="tab"
          aria-selected="${active ? 'true' : 'false'}"
          data-dir-id="${dir.id}"
        >
          <span>${escapeHtml(dir.name)}</span>
          <span class="direction-tab-idx">${num}</span>
        </button>
      `;
    }).join('');

    const current = DIRECTIONS.find((d) => d.id === activeDirId) || DIRECTIONS[0];
    dirDetailEl.innerHTML = `
      <div class="direction-detail-top">
        <div class="direction-tag-row">
          <span class="chip chip-accent">${escapeHtml(current.tag)}</span>
          <span class="chip">${escapeHtml(current.ages)}</span>
        </div>
        <h3>${escapeHtml(current.name)}</h3>
        <p>${escapeHtml(current.desc)}</p>
        <ul class="direction-focus-list">
          ${current.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
        </ul>
      </div>
      <div class="direction-detail-foot">
        <span class="direction-schedule-note">${escapeHtml(current.scheduleNote)}</span>
        <button
          type="button"
          class="btn btn-primary btn-sm"
          data-open-booking="Направление: ${escapeHtml(current.name)} (${escapeHtml(current.ages)})"
        >
          Записаться на направление
        </button>
      </div>
    `;
  }

  if (dirListEl) {
    dirListEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-dir-id]');
      if (!btn) return;
      activeDirId = btn.dataset.dirId;
      renderDirections();
    });
  }

  // --- 2. 4-STEP QUIZ ---
  const quizState = {
    step: 0,
    answers: {
      age: null,
      goal: null,
      level: null,
      format: null
    },
    name: '',
    phone: ''
  };

  const quizBodyEl = document.getElementById('quizBody');
  const quizStepLabel = document.getElementById('quizStepLabel');
  const quizStepHint = document.getElementById('quizStepHint');
  const quizProgressFill = document.getElementById('quizProgressFill');

  function getQuizRecommendation() {
    const { age, format } = quizState.answers;

    if (format === 'personal') {
      return {
        groupName: 'Индивидуальная тренировка с тренером',
        schedule: 'Гибкий график — время согласуем с тренером',
        hall: 'ул. Электросети, 8 (по договорённости)',
        price: '1 500 ₽ / час',
        altPrice: 'При желании можно совмещать с групповыми занятиями',
        bring: 'Шорты или спортивные штаны, футболка, сменная обувь до зала и вода. Работаем босиком или в борцовках/самбовках.'
      };
    }

    if (age === '4-7') {
      return {
        groupName: 'Детская группа самбо 4–7 лет',
        schedule: 'Вт и Чт · 19:00–20:00 (2 раза в неделю по 1 часу)',
        hall: 'ул. Электросети, 8',
        price: format === 'trial' ? '600 ₽ разовое · далее 3 700 ₽ / мес' : '3 700 ₽ / мес (разовое — 600 ₽)',
        altPrice: 'Игровой формат, ОФП, осанка и базовые элементы самбо',
        bring: 'Удобная футболка, шорты, чистые носки или чешки/самбовки, бутылка воды.'
      };
    }

    if (age === '7-12') {
      return {
        groupName: 'Детская группа 7–12 лет (самбо, рукопашный бой, грэпплинг)',
        schedule: 'Вт, Чт 17:30–19:00 · Сб 18:00–19:30 · Пн 19:00–20:30 (7+)',
        hall: 'ул. Электросети, 8 (+ Ср, Пт 16:30–18:00 День борьбы на Бехтерева, 8/1 для 9–14)',
        price: format === 'trial' ? '600 ₽ разовое · далее 4 200 ₽ / мес' : '4 200 ₽ / мес (разовое — 600 ₽)',
        altPrice: 'Борьба + ударная техника + круговая подготовка',
        bring: 'Спортивные шорты и футболка, сланцы до ковра, вода. Куртку для самбо и перчатки на первое занятие покупать не нужно.'
      };
    }

    if (age === '12-14') {
      return {
        groupName: 'Подростковая группа 12+ и «День борьбы» 9–14 лет',
        schedule: 'Вт, Чт 20:00–21:30 · Сб 18:00–19:30 · Ср, Пт 16:30–18:00 (День борьбы)',
        hall: 'ул. Электросети, 8 и ул. Бехтерева, 8/1',
        price: format === 'trial' ? '600 ₽ разовое · далее 4 200 ₽ / мес' : '4 200 ₽ / мес (разовое — 600 ₽)',
        altPrice: 'Ударная и бросковая база, подготовка к соревнованиям',
        bring: 'Спортивная форма (футболка, шорты), сменная обувь до ковра, вода. Если есть перчатки или самбовка — можно взять.'
      };
    }

    return {
      groupName: 'Взрослая группа 14+: Боевое самбо и смешанные единоборства',
      schedule: 'Вт, Чт 20:00–21:30 · Сб 18:00–19:30 · Ср, Пт 18:00–20:00 (День борьбы)',
      hall: 'ул. Электросети, 8 и ул. Бехтерева, 8/1',
      price: format === 'trial' ? '600 ₽ разовое · далее 4 200 ₽ / мес' : '4 200 ₽ / мес (разовое — 600 ₽)',
      altPrice: 'Подходит для любого уровня — самооборона, форма или турниры',
      bring: 'Футболка/рашгард, шорты, сменная обувь до ковра, вода. Если есть бинты, капа или перчатки — берите с собой.'
    };
  }

  function buildQuizMessage() {
    const rec = getQuizRecommendation();
    const ageMap = {
      '4-7': 'Ребёнок 4–7 лет',
      '7-12': 'Ребёнок 7–12 лет',
      '12-14': 'Подросток 12–14 лет',
      '14+': 'Взрослый / 14+'
    };
    const formatMap = {
      trial: 'Разовое посещение (600 ₽)',
      group: 'Групповой абонемент',
      personal: 'Индивидуальная тренировка (1 500 ₽/час)'
    };

    const lines = [
      'Здравствуйте! Подобрал(а) группу на сайте клуба «GLADIATOR»:',
      `• Группа: ${rec.groupName}`,
      `• Категория: ${ageMap[quizState.answers.age] || 'Не указана'}`,
      `• Цель: ${quizState.answers.goal || 'Не указана'}`,
      `• Уровень: ${quizState.answers.level || 'Не указан'}`,
      `• Формат старта: ${formatMap[quizState.answers.format] || 'Не указан'}`
    ];

    if (quizState.name.trim()) lines.push(`• Имя: ${quizState.name.trim()}`);
    if (quizState.phone.trim()) lines.push(`• Телефон: ${quizState.phone.trim()}`);
    lines.push('Подскажите, пожалуйста, когда лучше подойти на первую тренировку?');
    return lines.join('\n');
  }

  function renderQuiz() {
    if (!quizBodyEl) return;

    if (quizState.step < QUIZ_STEPS.length) {
      const current = QUIZ_STEPS[quizState.step];
      const pct = ((quizState.step + 1) / QUIZ_STEPS.length) * 100;

      quizStepLabel.textContent = `Шаг ${quizState.step + 1} из ${QUIZ_STEPS.length}`;
      quizStepHint.textContent = current.hint;
      quizProgressFill.style.width = `${pct}%`;

      const selectedVal = quizState.answers[current.key];
      const threeCol = current.options.length === 3 ? ' is-three' : '';
      quizBodyEl.innerHTML = `
        <h3 class="quiz-question">${escapeHtml(current.question)}</h3>
        <p class="quiz-sub">${escapeHtml(current.sub)}</p>
        <div class="quiz-options${threeCol}">
          ${current.options
            .map(
              (opt) => `
              <button
                type="button"
                class="quiz-option${selectedVal === opt.value ? ' is-selected' : ''}"
                data-quiz-select="${escapeHtml(opt.value)}"
              >
                <span class="quiz-option-title">${escapeHtml(opt.title)}</span>
                <span class="quiz-option-desc">${escapeHtml(opt.desc)}</span>
              </button>
            `
            )
            .join('')}
        </div>
        <div class="quiz-nav">
          <button type="button" class="btn btn-ghost btn-sm" data-quiz-prev ${quizState.step === 0 ? 'disabled' : ''}>
            ← Назад
          </button>
          <button type="button" class="btn btn-primary btn-sm" data-quiz-next ${!selectedVal ? 'disabled' : ''}>
            ${quizState.step === QUIZ_STEPS.length - 1 ? 'Показать подходящую группу →' : 'Далее →'}
          </button>
        </div>
      `;
      return;
    }

    // Result screen
    const rec = getQuizRecommendation();
    quizStepLabel.textContent = 'Подбор завершён';
    quizStepHint.textContent = 'Ваша рекомендованная группа';
    quizProgressFill.style.width = '100%';

    quizBodyEl.innerHTML = `
      <div class="quiz-result-grid">
        <div class="quiz-rec-card">
          <div>
            <span class="mono-label">Рекомендация клуба GLADIATOR</span>
            <h3 class="quiz-rec-title">${escapeHtml(rec.groupName)}</h3>
          </div>
          <div class="quiz-rec-meta">
            <div class="quiz-rec-row">
              <span>Расписание</span>
              <strong>${escapeHtml(rec.schedule)}</strong>
            </div>
            <div class="quiz-rec-row">
              <span>Адрес зала</span>
              <strong>${escapeHtml(rec.hall)}</strong>
            </div>
            <div class="quiz-rec-row">
              <span>Стоимость</span>
              <strong>${escapeHtml(rec.price)}</strong>
            </div>
          </div>
          <p class="quiz-bring"><strong>Что взять на первую тренировку:</strong> ${escapeHtml(rec.bring)}</p>
          <div>
            <button type="button" class="btn btn-ghost btn-sm" data-quiz-restart>← Пройти подбор заново</button>
          </div>
        </div>

        <div class="quiz-send-box">
          <h3>Отправить заявку тренеру</h3>
          <div class="booking-form">
            <div class="field">
              <label for="qName">Ваше имя</label>
              <input id="qName" type="text" placeholder="Например, Алексей" value="${escapeHtml(quizState.name)}">
            </div>
            <div class="field">
              <label for="qPhone">Телефон для связи (необязательно)</label>
              <input id="qPhone" type="tel" placeholder="+7 (___) ___-__-__" value="${escapeHtml(quizState.phone)}">
            </div>
            <div class="message-preview">
              <span class="mono-label">Готовое сообщение для ВК</span>
              <p id="quizPreviewText">${escapeHtml(buildQuizMessage())}</p>
            </div>
            <div class="form-actions">
              <button type="button" class="btn btn-primary btn-lg btn-full" data-quiz-send-vk>Скопировать и открыть чат ВК</button>
              <button type="button" class="btn btn-secondary btn-full" data-quiz-copy-only>Скопировать текст заявки</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const qName = document.getElementById('qName');
    const qPhone = document.getElementById('qPhone');
    const qPreview = document.getElementById('quizPreviewText');

    const updatePreview = () => {
      quizState.name = qName.value;
      quizState.phone = qPhone.value;
      qPreview.textContent = buildQuizMessage();
    };
    qName.addEventListener('input', updatePreview);
    qPhone.addEventListener('input', updatePreview);
  }

  if (quizBodyEl) {
    quizBodyEl.addEventListener('click', (e) => {
      const optBtn = e.target.closest('[data-quiz-select]');
      if (optBtn) {
        const current = QUIZ_STEPS[quizState.step];
        quizState.answers[current.key] = optBtn.dataset.quizSelect;
        // Advance smoothly after a brief visual confirmation
        renderQuiz();
        setTimeout(() => {
          if (quizState.step < QUIZ_STEPS.length && quizState.answers[current.key] === optBtn.dataset.quizSelect) {
            quizState.step += 1;
            renderQuiz();
          }
        }, 160);
        return;
      }

      if (e.target.closest('[data-quiz-prev]')) {
        if (quizState.step > 0) {
          quizState.step -= 1;
          renderQuiz();
        }
        return;
      }

      if (e.target.closest('[data-quiz-next]')) {
        const current = QUIZ_STEPS[quizState.step];
        if (quizState.answers[current.key]) {
          quizState.step += 1;
          renderQuiz();
        }
        return;
      }

      if (e.target.closest('[data-quiz-restart]')) {
        quizState.step = 0;
        renderQuiz();
        return;
      }

      if (e.target.closest('[data-quiz-send-vk]')) {
        sendToVK(buildQuizMessage(), true);
        return;
      }

      if (e.target.closest('[data-quiz-copy-only]')) {
        sendToVK(buildQuizMessage(), false);
      }
    });
  }

  // --- 3. SCHEDULE FILTER ---
  const scheduleGridEl = document.getElementById('scheduleGrid');
  let activeScheduleFilter = 'all';

  function renderSchedule() {
    if (!scheduleGridEl) return;

    const cardsHtml = SCHEDULE_DAYS.map((dayObj) => {
      const matchingSlots =
        activeScheduleFilter === 'all'
          ? dayObj.slots
          : dayObj.slots.filter((s) => s.tags.includes(activeScheduleFilter));

      if (matchingSlots.length === 0) return '';

      return `
        <article class="day-card${dayObj.isWrestling ? ' is-wrestling-day' : ''}">
          <div class="day-card-head">
            <div>
              <h3 class="day-name">${escapeHtml(dayObj.day)}</h3>
              ${dayObj.subtitle ? `<span class="day-tag">${escapeHtml(dayObj.subtitle)}</span>` : ''}
            </div>
            <span class="day-hall">${escapeHtml(dayObj.hall)}</span>
          </div>
          <div class="slot-list">
            ${matchingSlots
              .map(
                (slot) => `
                <button
                  type="button"
                  class="slot-btn"
                  data-open-booking="${escapeHtml(`${dayObj.day}, ${slot.time} — ${slot.title} (${dayObj.hall})`)}"
                >
                  <span class="slot-time-row">
                    <span class="slot-time">${escapeHtml(slot.time)}</span>
                    <span class="slot-cta">Записаться →</span>
                  </span>
                  <span class="slot-title">${escapeHtml(slot.title)}</span>
                  <span class="slot-note">${escapeHtml(slot.note)}</span>
                </button>
              `
              )
              .join('')}
          </div>
        </article>
      `;
    }).join('');

    scheduleGridEl.innerHTML = cardsHtml;
  }

  document.querySelectorAll('[data-schedule-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeScheduleFilter = btn.dataset.scheduleFilter;
      document.querySelectorAll('[data-schedule-filter]').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      renderSchedule();
    });
  });

  // --- 4. PRICING & GEAR ---
  const pricingGridEl = document.getElementById('pricingGrid');
  let activePriceTab = 'training';

  function renderPricing() {
    if (!pricingGridEl) return;
    const items = activePriceTab === 'training' ? PRICING_TRAINING : PRICING_GEAR;
    pricingGridEl.classList.toggle('is-gear', activePriceTab === 'gear');

    pricingGridEl.innerHTML = items
      .map(
        (item) => `
        <article class="price-card${item.featured ? ' is-featured' : ''}">
          <div class="price-card-head">
            <div class="price-meta-row">
              <span class="chip${item.featured ? ' chip-accent' : ''}">${escapeHtml(item.badge)}</span>
              <span class="price-unit">${escapeHtml(item.unit)}</span>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <div class="price-value">${escapeHtml(item.price)}</div>
            <p class="price-desc">${escapeHtml(item.desc)}</p>
            <ul class="price-points">
              ${item.points.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}
            </ul>
          </div>
          <button
            type="button"
            class="btn ${item.featured ? 'btn-primary' : 'btn-secondary'} btn-full"
            data-open-booking="${escapeHtml(`${item.title} (${item.price})`)}"
          >
            ${escapeHtml(item.cta)}
          </button>
        </article>
      `
      )
      .join('');
  }

  document.querySelectorAll('[data-price-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      activePriceTab = tab.dataset.priceTab;
      document.querySelectorAll('[data-price-tab]').forEach((t) => {
        const isAct = t === tab;
        t.classList.toggle('is-active', isAct);
        t.setAttribute('aria-selected', isAct ? 'true' : 'false');
      });
      renderPricing();
    });
  });

  // --- 5. BOOKING MODAL ---
  const bookingModal = document.getElementById('bookingModal');
  const modalContextEl = document.getElementById('modalContext');
  const modalPreviewText = document.getElementById('modalPreviewText');
  const modalForm = document.getElementById('modalBookingForm');
  const mName = document.getElementById('mName');
  const mPhone = document.getElementById('mPhone');
  const mNote = document.getElementById('mNote');

  let currentModalContext = 'Запись на первую тренировку';

  function buildModalMessage() {
    const lines = [
      'Здравствуйте! Хочу записаться в клуб «GLADIATOR» (Магнитогорск):',
      `• Запрос: ${currentModalContext}`
    ];
    if (mName && mName.value.trim()) lines.push(`• Имя: ${mName.value.trim()}`);
    if (mPhone && mPhone.value.trim()) lines.push(`• Телефон: ${mPhone.value.trim()}`);
    if (mNote && mNote.value.trim()) lines.push(`• Комментарий: ${mNote.value.trim()}`);
    lines.push('Подскажите, пожалуйста, актуальные детали по записи.');
    return lines.join('\n');
  }

  function updateModalPreview() {
    if (modalPreviewText) {
      modalPreviewText.textContent = buildModalMessage();
    }
  }

  function openBookingModal(contextText) {
    if (!bookingModal) return;
    currentModalContext = contextText || 'Запись на первую тренировку';
    modalContextEl.textContent = currentModalContext;
    updateModalPreview();
    bookingModal.classList.add('is-open');
    bookingModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    setTimeout(() => mName && mName.focus(), 120);
  }

  function closeBookingModal() {
    if (!bookingModal) return;
    bookingModal.classList.remove('is-open');
    bookingModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-booking]');
    if (trigger) {
      openBookingModal(trigger.dataset.openBooking);
      return;
    }
    if (e.target.closest('[data-close-modal]')) {
      closeBookingModal();
    }
  });

  [mName, mPhone, mNote].forEach((input) => {
    if (input) input.addEventListener('input', updateModalPreview);
  });

  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      sendToVK(buildModalMessage(), true);
      closeBookingModal();
    });
  }

  // --- 6. FOOTER QUICK FORM ---
  const footerForm = document.getElementById('footerBookingForm');
  const footerCopyOnlyBtn = document.getElementById('footerCopyOnlyBtn');

  function buildFooterMessage() {
    const name = document.getElementById('fName')?.value.trim() || '';
    const group = document.getElementById('fGroup')?.value || '';
    const phone = document.getElementById('fPhone')?.value.trim() || '';
    const comment = document.getElementById('fComment')?.value.trim() || '';

    const lines = [
      'Здравствуйте! Оставляю заявку с сайта клуба «GLADIATOR»:',
      `• Интересует: ${group}`
    ];
    if (name) lines.push(`• Имя: ${name}`);
    if (phone) lines.push(`• Телефон: ${phone}`);
    if (comment) lines.push(`• Комментарий: ${comment}`);
    lines.push('Подскажите, пожалуйста, когда можно подойти на тренировку?');
    return lines.join('\n');
  }

  if (footerForm) {
    footerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      sendToVK(buildFooterMessage(), true);
    });
  }

  if (footerCopyOnlyBtn) {
    footerCopyOnlyBtn.addEventListener('click', () => {
      sendToVK(buildFooterMessage(), false);
    });
  }

  // --- 7. MOBILE DRAWER ---
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function setDrawer(open) {
    if (!mobileDrawer || !burgerBtn) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    burgerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('no-scroll', open);
  }

  if (burgerBtn) {
    burgerBtn.addEventListener('click', () => setDrawer(true));
  }

  document.querySelectorAll('[data-close-drawer]').forEach((el) => {
    el.addEventListener('click', () => setDrawer(false));
  });

  // --- 8. LIGHTBOX ---
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('is-open');
    lightboxModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  document.querySelectorAll('[data-lightbox-src]').forEach((card) => {
    card.addEventListener('click', () => {
      if (!lightboxModal || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = card.dataset.lightboxSrc;
      lightboxImg.alt = card.dataset.lightboxCaption || '';
      lightboxCaption.textContent = card.dataset.lightboxCaption || '';
      lightboxModal.classList.add('is-open');
      lightboxModal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('no-scroll');
    });
  });

  document.querySelectorAll('[data-close-lightbox]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  // Escape key handler
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (lightboxModal?.classList.contains('is-open')) closeLightbox();
    if (bookingModal?.classList.contains('is-open')) closeBookingModal();
    if (mobileDrawer?.classList.contains('is-open')) setDrawer(false);
  });

  // --- INIT ---
  renderDirections();
  renderQuiz();
  renderSchedule();
  renderPricing();
})();
