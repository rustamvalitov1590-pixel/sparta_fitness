/**
 * SPARTA FITNESS URALSK — INTERACTIVE BRANCH, COACHES, SCHEDULE & 3-STEP QUIZ ENGINE
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     REAL BRANCH DATA (synced with ?f=astana / ?f=kurmangazy)
     ------------------------------------------------------------------------ */
  const BRANCHES = {
    astana: {
      key: 'astana',
      label: 'ТЦ «Астана»',
      subtitle: 'фитнес-клуб в ТЦ «Астана», мкр. Северо-Восток 2, 47/3',
      desc: 'Запишись на пробную тренировку и оцени зал сам: тренажёры, свободные веса, групповые программы, отдельный женский зал и сауну после.',
      heroImg: 'assets/images/editorial/hero_editorial.jpg',
      phoneDisplay: '+7 707 854 54 95',
      phoneHref: 'tel:+77078545495',
      waNumber: '77078545495',
      addressShort: 'ТЦ «Астана», мкр. Северо-Восток 2, 47/3',
      bento: [
        {
          title: 'Тренажёры на все группы мышц',
          desc: 'Ноги, спина, грудь, руки — без очереди к одному станку.',
          img: 'assets/images/stock_hero_gym.jpg',
          cls: 'btile-tall'
        },
        {
          title: 'Свободные веса и женский зал',
          desc: 'Гантельный ряд, штанги, рамы Смита и приватная зона для девушек.',
          img: 'assets/images/editorial/womens_studio_real.jpg',
          cls: ''
        },
        {
          title: 'Кардиозона',
          desc: 'Дорожки, эллипсы и велотренажёры у окна.',
          img: 'assets/images/stock_gallery_cardio.jpg',
          cls: ''
        },
        {
          title: 'Групповые и Fly Yoga',
          desc: 'Отдельный зал с зеркалами, гамаками и инвентарём.',
          img: 'assets/images/editorial/fly_yoga_real.jpg',
          cls: ''
        },
        {
          title: 'Сауна',
          desc: 'Чтобы уйти из зала человеком.',
          img: 'assets/images/editorial/sauna_real.jpg',
          cls: ''
        },
        {
          title: 'Фитнес-бар, раздевалки и душевые',
          desc: 'Шкафчик с замком у каждого, чистые душевые и бар со спортпитом на входе.',
          img: 'assets/images/sparta_bar_lounge.jpg',
          cls: 'btile-wide'
        }
      ],
      coaches: [
        {
          name: 'Таскали Темірлан',
          initials: 'ТТ',
          role: 'Персональный тренер',
          tags: ['Функциональный тренинг', 'Коррекция питания', 'Похудение', 'Набор мышечной массы', 'Улучшение здоровья']
        },
        {
          name: 'Ермухамбетова Асель',
          initials: 'ЕА',
          role: 'Персональный тренер',
          tags: ['Нутрициология и диетология', 'Анатомия и биомеханика', 'Снижение жировой массы', 'Набор мышечной массы', 'Коррекция фигуры', 'Работа с осанкой', 'Построение тренировок']
        },
        {
          name: 'Нальгиева Хизара',
          initials: 'НХ',
          role: 'Фитнес-инструктор',
          tags: ['Похудение', 'Набор мышечной массы', 'Коррекция фигуры', 'Индивидуальные тренировки']
        },
        {
          name: 'Новопольцев Валентин',
          initials: 'НВ',
          role: 'Персональный тренер',
          tags: ['Снижение жировой массы', 'Набор мышечной массы', 'Коррекция фигуры', 'Работа с осанкой', 'Составление программ', 'Рекомендации по питанию']
        },
        {
          name: 'Салихова Алия',
          initials: 'СА',
          role: 'Персональный тренер',
          tags: ['Нутрициология и диетология', 'Восстановление после родов', 'Снижение жировой массы', 'Коррекция фигуры', 'Набор массы', 'Сопровождение по питанию']
        },
        {
          name: 'Гайсин Ернар',
          initials: 'ГЕ',
          role: 'Фитнес-инструктор',
          tags: ['Набор мышечной массы', 'Индивидуальный план', 'Контроль техники', 'Мотивация и поддержка']
        },
        {
          name: 'Мамина Елена',
          initials: 'МЕ',
          role: 'Тренер тренажёрного и аэробного зала',
          tags: ['Тренажёрный зал', 'Аэробный зал', 'Профессиональный стретчинг', 'Аэро-йога «Гамак»', 'Pole dance']
        },
        {
          name: 'Логашкин Вячеслав',
          initials: 'ЛВ',
          role: 'Персональный тренер',
          tags: ['Пауэрлифтинг', 'Жим лёжа', 'Реабилитация травм', 'Набор массы', 'Похудение', 'Подготовка спортсменов', 'Подъём на бицепс']
        },
        {
          name: 'Сараев Данил',
          initials: 'СД',
          role: 'Персональный тренер',
          tags: ['Диетология и биомеханика', 'Работа с техникой', 'Сила и выносливость', 'Онлайн / офлайн ведение', 'Снижение жировой массы', 'Набор мышечной массы']
        }
      ],
      schedule: {
        mon: [
          { time: '08:30', name: 'Аэро-йога «Гамак»', coach: 'Мамина Елена', hall: 'Зал групповых' },
          { time: '14:00', name: 'Женский фитнес (Glute & Core)', coach: 'Салихова Алия', hall: 'Зал №2' },
          { time: '19:30', name: 'Зумба & Аэробный класс', coach: 'Мамина Елена', hall: 'Зал групповых' },
          { time: '20:30', name: 'Профессиональный стретчинг', coach: 'Мамина Елена', hall: 'Зал групповых' }
        ],
        tue: [
          { time: '09:00', name: 'Здоровая спина & Осанка', coach: 'Ермухамбетова Асель', hall: 'Зал групповых' },
          { time: '18:30', name: 'Аэро-йога «Гамак»', coach: 'Мамина Елена', hall: 'Зал групповых' },
          { time: '19:30', name: 'Функциональный тренинг', coach: 'Таскали Темірлан', hall: 'Основной зал' }
        ],
        wed: [
          { time: '08:30', name: 'Утренний стретчинг', coach: 'Мамина Елена', hall: 'Зал групповых' },
          { time: '18:30', name: 'Круговая жиросжигающая', coach: 'Нальгиева Хизара', hall: 'Зал групповых' },
          { time: '20:00', name: 'Растяжка + Финская сауна', coach: 'Мамина Елена', hall: 'Зал групповых' }
        ],
        thu: [
          { time: '09:30', name: 'Мягкий пилатес & Мобильность', coach: 'Салихова Алия', hall: 'Зал групповых' },
          { time: '18:30', name: 'Аэро-йога «Гамак»', coach: 'Мамина Елена', hall: 'Зал групповых' },
          { time: '19:30', name: 'Силовая коррекция фигуры', coach: 'Ермухамбетова Асель', hall: 'Зал №2' }
        ],
        fri: [
          { time: '08:30', name: 'Аэро-йога «Гамак»', coach: 'Мамина Елена', hall: 'Зал групповых' },
          { time: '18:30', name: 'Функциональный интенсив', coach: 'Таскали Темірлан', hall: 'Основной зал' },
          { time: '20:00', name: 'Шпагат и гибкость', coach: 'Мамина Елена', hall: 'Зал групповых' }
        ],
        sat: [
          { time: '11:00', name: 'Аэро-йога выходного дня', coach: 'Мамина Елена', hall: 'Зал групповых' },
          { time: '13:00', name: 'Открытый практикум по жиму', coach: 'Логашкин Вячеслав', hall: 'Силовая зона' }
        ],
        sun: [
          { time: '11:30', name: 'Восстановительный стретчинг', coach: 'Мамина Елена', hall: 'Зал групповых' },
          { time: '13:00', name: 'Функционал + Сауна', coach: 'Гайсин Ернар', hall: 'Основной зал' }
        ]
      }
    },

    kurmangazy: {
      key: 'kurmangazy',
      label: 'На Курмангазы',
      subtitle: 'фитнес-клуб на Курмангазы, 112/1',
      desc: 'Запишись на пробную тренировку и оцени зал сам: тренажёры, свободные веса, кардиозону и сауну после.',
      heroImg: 'assets/images/gym_dark.jpg',
      phoneDisplay: '+7 708 930 18 78',
      phoneHref: 'tel:+77089301878',
      waNumber: '77089301878',
      addressShort: 'ул. Курмангазы, 112/1',
      bento: [
        {
          title: 'Силовая зона и помосты',
          desc: 'Тренажёры на все группы мышц, рамы и помосты без ожидания.',
          img: 'assets/images/stock_program_gym.jpg',
          cls: 'btile-tall'
        },
        {
          title: 'Свободные веса',
          desc: 'Гантельный ряд до 50 кг, олимпийские грифы и калиброванные блины.',
          img: 'assets/images/stock_program_weights.jpg',
          cls: ''
        },
        {
          title: 'Кардиозона',
          desc: 'Беговые дорожки, эллипсы и велотренажёры.',
          img: 'assets/images/stock_gallery_cardio.jpg',
          cls: ''
        },
        {
          title: 'Зал групповых программ',
          desc: 'Отдельный зал с зеркалами и оборудованием для силовых и кардио.',
          img: 'assets/images/pexels_aerial.jpg',
          cls: ''
        },
        {
          title: 'Сауна',
          desc: 'Чтобы уйти из зала человеком.',
          img: 'assets/images/editorial/sauna_real.jpg',
          cls: ''
        },
        {
          title: 'Раздевалки, душевые и фитнес-бар',
          desc: 'Индивидуальный шкафчик с замком, чистые душевые и спортпит на ресепшене.',
          img: 'assets/images/stock_gallery_coach.jpg',
          cls: 'btile-wide'
        }
      ],
      coaches: [
        {
          name: 'Сұлтан Ғұбайдолла',
          initials: 'СҒ',
          role: 'Тренер-универсал',
          tags: ['Персональные тренировки', 'Жиросжигание', 'Набор мышечной массы', 'Сила и выносливость', 'Питание и диета']
        },
        {
          name: 'Сергеев Данила',
          initials: 'СД',
          role: 'Персональный тренер',
          tags: ['Набор мышечной массы', 'Сжигание жира', 'Силовые показатели', 'Индивидуальная программа', 'Коррекция питания']
        },
        {
          name: 'Гулжанат',
          initials: 'Г',
          role: 'Тренер',
          tags: ['Персональные тренировки', 'Постановка техники', 'Коррекция фигуры']
        },
        {
          name: 'Ткачёв Роман',
          initials: 'ТР',
          role: 'Инструктор тренажёрного зала',
          tags: ['Силовые тренировки', 'Натуральный бодибилдинг', 'Восстановление после травм', 'Коррекция фигуры', 'Сушка и набор массы', 'Составление питания']
        },
        {
          name: 'Клокова Кристина',
          initials: 'КК',
          role: 'Инструктор и персональный тренер',
          tags: ['Коррекция фигуры', 'Персональные тренировки', 'Тренажёрный зал']
        }
      ],
      schedule: {
        mon: [
          { time: '10:00', name: 'Силовой функциональный тренинг', coach: 'Сұлтан Ғұбайдолла', hall: 'Основной зал' },
          { time: '18:30', name: 'Hot Iron — жиросжигание', coach: 'Сергеев Данила', hall: 'Зал групповых' },
          { time: '19:45', name: 'Коррекция фигуры (женская группа)', coach: 'Клокова Кристина', hall: 'Зал групповых' }
        ],
        tue: [
          { time: '11:00', name: 'Техника базовых движений', coach: 'Ткачёв Роман', hall: 'Силовая зона' },
          { time: '19:00', name: 'Pump & Sculpt (рельеф тела)', coach: 'Сергеев Данила', hall: 'Зал групповых' }
        ],
        wed: [
          { time: '18:00', name: 'Силовой практикум на помосте', coach: 'Ткачёв Роман', hall: 'Силовая зона' },
          { time: '19:15', name: 'Круговая жиросжигающая', coach: 'Сұлтан Ғұбайдолла', hall: 'Зал групповых' }
        ],
        thu: [
          { time: '12:00', name: 'Силовой сплит с тренером', coach: 'Сергеев Данила', hall: 'Основной зал' },
          { time: '19:00', name: 'Фитнес-микс и пресс', coach: 'Гулжанат', hall: 'Зал групповых' }
        ],
        fri: [
          { time: '18:00', name: 'Силовой функционал Sparta', coach: 'Сұлтан Ғұбайдолла', hall: 'Основной зал' },
          { time: '19:15', name: 'Hot Iron + Сауна', coach: 'Сергеев Данила', hall: 'Зал групповых' }
        ],
        sat: [
          { time: '12:00', name: 'Открытая силовая тренировка', coach: 'Ткачёв Роман', hall: 'Силовая зона' },
          { time: '14:00', name: 'Full-Body интенсив', coach: 'Клокова Кристина', hall: 'Зал групповых' }
        ],
        sun: [
          { time: '12:00', name: 'Функционал + Восстановление в сауне', coach: 'Сұлтан Ғұбайдолла', hall: 'Основной зал' }
        ]
      }
    }
  };

  /* ------------------------------------------------------------------------
     STATE & URL PARAM SYNC (?f=astana / ?f=kurmangazy)
     ------------------------------------------------------------------------ */
  const urlParams = new URLSearchParams(window.location.search);
  let activeBranch = urlParams.get('f') === 'kurmangazy' ? 'kurmangazy' : 'astana';
  const dayKeyMap = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const todayKey = dayKeyMap[new Date().getDay()] || 'mon';
  let activeDay = todayKey;

  /* ------------------------------------------------------------------------
     1. STICKY HEADER & SCROLL-SPY
     ------------------------------------------------------------------------ */
  const header = document.getElementById('spfHeader');
  const navLinks = document.querySelectorAll('.spf-nav a');
  const sections = document.querySelectorAll('section[id]');

  function handleScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 36);

    const pos = window.scrollY + 150;
    let current = '';
    sections.forEach(sec => {
      if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
        current = sec.id;
      }
    });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  function setScrollLock(locked) {
    document.documentElement.classList.toggle('no-scroll', locked);
    document.body.classList.toggle('no-scroll', locked);
  }

  /* ------------------------------------------------------------------------
     2. MOBILE DRAWER
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById('spfDrawer');
  const burger = document.getElementById('spfBurger');

  function setDrawerOpen(open) {
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    if (burger) burger.setAttribute('aria-expanded', String(open));
    setScrollLock(open);
  }

  if (burger) burger.addEventListener('click', () => setDrawerOpen(true));
  document.querySelectorAll('[data-close-drawer]').forEach(el => {
    el.addEventListener('click', () => setDrawerOpen(false));
  });

  /* ------------------------------------------------------------------------
     3. BRANCH RENDERER (Split + Bento + 14 Coaches + Schedule + Map + Footer)
     ------------------------------------------------------------------------ */
  function renderBranch(branchKey, updateUrl = false) {
    const b = BRANCHES[branchKey] || BRANCHES.astana;
    activeBranch = b.key;

    if (updateUrl && window.history && window.history.replaceState) {
      const nextUrl = `${window.location.pathname}?f=${b.key}${window.location.hash}`;
      window.history.replaceState(null, '', nextUrl);
    }

    // Update all branch switcher pills
    document.querySelectorAll('[data-branch-switch]').forEach(btn => {
      const isMatch = btn.getAttribute('data-branch-switch') === b.key;
      if (btn.classList.contains('bpill')) {
        btn.classList.toggle('active', isMatch);
        if (btn.hasAttribute('aria-selected')) btn.setAttribute('aria-selected', String(isMatch));
      }
    });

    // Split text & hero photo
    const subEl = document.getElementById('splitSubtitle');
    const descEl = document.getElementById('splitDesc');
    const imgEl = document.getElementById('splitHeroImg');
    if (subEl) subEl.textContent = b.subtitle;
    if (descEl) descEl.textContent = b.desc;
    if (imgEl && imgEl.getAttribute('src') !== b.heroImg) {
      imgEl.style.opacity = '0.35';
      setTimeout(() => {
        imgEl.src = b.heroImg;
        imgEl.alt = `Фитнес-клуб Sparta Fitness — ${b.label}`;
        imgEl.style.opacity = '1';
      }, 120);
    }

    // Branch tags
    const aboutTag = document.getElementById('aboutBranchTag');
    const schedTag = document.getElementById('schedBranchTag');
    if (aboutTag) aboutTag.textContent = `Филиал: ${b.label}`;
    if (schedTag) schedTag.textContent = `Филиал: ${b.label}`;

    // Bento 6 tiles (complete, zero blank holes on both branches)
    const bentoGrid = document.getElementById('bentoGrid');
    if (bentoGrid) {
      bentoGrid.innerHTML = b.bento.map(tile => `
        <article class="btile ${tile.cls}">
          <!-- PHOTO SLOT: Реальное фото зоны «${tile.title}» (${b.label}) -->
          <img src="${tile.img}" alt="${tile.title} — Sparta Fitness ${b.label}" decoding="async">
          <div class="btile-overlay">
            <h3>${tile.title}</h3>
            <p>${tile.desc}</p>
          </div>
        </article>
      `).join('');
    }

    // Coaches horizontal strip (all 9 Astana / 5 Kurmangazy real coaches)
    const coachesTrack = document.getElementById('coachesTrack');
    const coachCount = document.getElementById('coachCount');
    if (coachCount) {
      const word = b.coaches.length === 5 ? 'тренеров' : 'тренеров';
      coachCount.textContent = `${b.coaches.length} ${word} · ${b.label}`;
    }
    if (coachesTrack) {
      coachesTrack.scrollLeft = 0;
      coachesTrack.innerHTML = b.coaches.map((c, idx) => {
        const visibleTags = c.tags.slice(0, 4);
        const extraCount = c.tags.length - visibleTags.length;
        const headerMod = idx % 3 === 1 ? 'coach-visual-crimson' : '';
        return `
          <article class="coach-card">
            <!-- PHOTO SLOT: Реальное фото тренера ${c.name} (${b.label}) -->
            <div class="coach-visual ${headerMod}">
              <span class="coach-branch-chip">${b.label}</span>
              <span class="coach-initials">${c.initials}</span>
              <span class="coach-visual-bg" aria-hidden="true">${c.initials}</span>
            </div>
            <div class="coach-body">
              <h3 class="coach-name">${c.name}</h3>
              <div class="coach-role">${c.role}</div>
              <div class="coach-tags">
                ${visibleTags.map(t => `<span>${t}</span>`).join('')}
                ${extraCount > 0 ? `<span class="tag-more">+ ещё ${extraCount}</span>` : ''}
              </div>
              <button type="button" class="coach-book" data-open-quiz data-quiz-mode="С тренером" data-quiz-plan="Тренер: ${c.name}">
                Записаться к тренеру
              </button>
            </div>
          </article>
        `;
      }).join('');
    }

    // Map cards active state
    const mapAstana = document.getElementById('mapCardAstana');
    const mapKurm = document.getElementById('mapCardKurmangazy');
    const statusAstana = document.getElementById('statusAstana');
    const statusKurm = document.getElementById('statusKurmangazy');
    if (mapAstana && mapKurm) {
      const isAstana = b.key === 'astana';
      mapAstana.classList.toggle('is-active', isAstana);
      mapKurm.classList.toggle('is-active', !isAstana);
      if (statusAstana) statusAstana.textContent = isAstana ? 'Вы смотрите этот клуб' : 'Второй филиал';
      if (statusKurm) statusKurm.textContent = !isAstana ? 'Вы смотрите этот клуб' : 'Второй филиал';
    }

    // Footer dynamic branch phone & address
    const fPhone = document.getElementById('footerBranchPhone');
    const fAddr = document.getElementById('footerBranchAddr');
    if (fPhone) {
      fPhone.textContent = `Филиал (${b.label}): ${b.phoneDisplay}`;
      fPhone.href = b.phoneHref;
    }
    if (fAddr) fAddr.textContent = b.addressShort;

    renderSchedule();
  }

  document.addEventListener('click', (e) => {
    const sw = e.target.closest('[data-branch-switch]');
    if (!sw) return;
    const target = sw.getAttribute('data-branch-switch');
    renderBranch(target, true);
    if (sw.classList.contains('map-switch-btn')) {
      const splitSec = document.getElementById('spf-split');
      if (splitSec) splitSec.scrollIntoView({ behavior: 'smooth' });
    }
  });

  /* ------------------------------------------------------------------------
     4. COACHES CAROUSEL ARROWS
     ------------------------------------------------------------------------ */
  const coachesTrackEl = document.getElementById('coachesTrack');
  const coachPrev = document.getElementById('coachPrev');
  const coachNext = document.getElementById('coachNext');
  if (coachesTrackEl && coachPrev && coachNext) {
    coachPrev.addEventListener('click', () => coachesTrackEl.scrollBy({ left: -324, behavior: 'smooth' }));
    coachNext.addEventListener('click', () => coachesTrackEl.scrollBy({ left: 324, behavior: 'smooth' }));
  }

  /* ------------------------------------------------------------------------
     5. PRICE TABS
     ------------------------------------------------------------------------ */
  const priceTabs = document.querySelectorAll('[data-price-tab]');
  const priceGrids = document.querySelectorAll('.price-grid');
  priceTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const id = tab.getAttribute('data-price-tab');
      priceTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      priceGrids.forEach(g => g.classList.toggle('active', g.id === `price-${id}`));
    });
  });

  /* ------------------------------------------------------------------------
     6. INTERACTIVE 7-DAY SCHEDULE (FILTERED BY ACTIVE BRANCH)
     ------------------------------------------------------------------------ */
  const schedDays = document.querySelectorAll('#schedDays .sday');
  const schedList = document.getElementById('schedList');

  function renderSchedule() {
    if (!schedList) return;
    const b = BRANCHES[activeBranch] || BRANCHES.astana;
    const items = (b.schedule && b.schedule[activeDay]) || [];

    if (!items.length) {
      schedList.innerHTML = `<div class="sched-empty">В этот день групповых занятий нет — тренажёрный зал и финская сауна открыты по обычному графику.</div>`;
      return;
    }

    schedList.innerHTML = items.map(item => `
      <div class="srow">
        <span class="srow-time">${item.time}</span>
        <span class="srow-name">${item.name}</span>
        <span class="srow-coach">${item.coach}</span>
        <span class="srow-hall">${item.hall}</span>
        <button type="button" class="srow-btn" data-open-quiz data-quiz-mode="С тренером" data-quiz-plan="${item.name} (${item.time})">
          Записаться
        </button>
      </div>
    `).join('');
  }

  schedDays.forEach(btn => {
    const day = btn.getAttribute('data-day');
    if (day === todayKey) btn.classList.add('active', 'is-today');
    btn.addEventListener('click', () => {
      schedDays.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeDay = day;
      renderSchedule();
    });
  });

  /* ------------------------------------------------------------------------
     7. 3-STEP WHATSAPP QUIZ MODAL
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('spfModal');
  const stepLabel = document.getElementById('quizStepLabel');
  const quizTitle = document.getElementById('quizTitle');
  const progressFill = document.getElementById('quizProgressFill');
  const quizContext = document.getElementById('quizContext');
  const quizName = document.getElementById('quizName');
  const quizErr = document.getElementById('quizErr');
  const quizSummary = document.getElementById('quizSummary');
  const quizSteps = document.querySelectorAll('.quiz-step');

  const quizState = {
    step: 1,
    branch: activeBranch,
    mode: '',
    time: '',
    name: '',
    plan: ''
  };

  const STEP_META = {
    1: { label: 'Запись на пробную · шаг 1 из 3', title: 'Как хочешь попробовать?', pct: 33 },
    2: { label: 'Запись на пробную · шаг 2 из 3', title: 'Когда удобно прийти?', pct: 66 },
    3: { label: 'Запись на пробную · шаг 3 из 3', title: 'Как тебя зовут?', pct: 90 },
    4: { label: 'Готово · отправка в WhatsApp', title: 'Проверь и отправь', pct: 100 }
  };

  function showQuizStep(stepNum) {
    quizState.step = stepNum;
    const meta = STEP_META[stepNum] || STEP_META[1];
    if (stepLabel) stepLabel.textContent = meta.label;
    if (quizTitle) quizTitle.textContent = meta.title;
    if (progressFill) progressFill.style.width = `${meta.pct}%`;

    quizSteps.forEach(s => s.classList.toggle('active', Number(s.getAttribute('data-step')) === stepNum));

    if (stepNum === 3 && quizName) {
      setTimeout(() => quizName.focus(), 80);
    }
    if (stepNum === 4 && quizSummary) {
      const b = BRANCHES[quizState.branch] || BRANCHES.astana;
      quizSummary.innerHTML = `
        <div class="quiz-sum-row"><span>Филиал</span><strong>${b.label}</strong></div>
        ${quizState.plan ? `<div class="quiz-sum-row"><span>Выбрано</span><strong>${quizState.plan}</strong></div>` : ''}
        <div class="quiz-sum-row"><span>Формат</span><strong>${quizState.mode || 'Пробная тренировка'}</strong></div>
        <div class="quiz-sum-row"><span>Время</span><strong>${quizState.time}</strong></div>
        <div class="quiz-sum-row"><span>Имя</span><strong>${quizState.name}</strong></div>
      `;
    }
  }

  function syncQuizBranchButtons() {
    document.querySelectorAll('[data-quiz-branch]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-quiz-branch') === quizState.branch);
    });
  }

  function openQuiz({ mode = '', plan = '' } = {}) {
    if (!modal) return;
    quizState.branch = activeBranch;
    quizState.mode = mode;
    quizState.plan = plan;
    quizState.time = '';
    if (quizErr) quizErr.hidden = true;
    if (quizName) quizName.classList.remove('is-err');
    syncQuizBranchButtons();

    if (quizContext) {
      if (plan) {
        quizContext.textContent = plan;
        quizContext.hidden = false;
      } else {
        quizContext.hidden = true;
      }
    }

    // If opened directly from a trainer/mode CTA, jump cleanly to step 2
    showQuizStep(mode ? 2 : 1);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    setScrollLock(true);
  }

  function closeQuiz() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    setScrollLock(false);
  }

  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open-quiz]');
    if (openBtn) {
      e.preventDefault();
      openQuiz({
        mode: openBtn.getAttribute('data-quiz-mode') || '',
        plan: openBtn.getAttribute('data-quiz-plan') || ''
      });
      return;
    }

    if (e.target.closest('[data-close-quiz]')) {
      closeQuiz();
      return;
    }

    const modePick = e.target.closest('[data-pick-mode]');
    if (modePick) {
      quizState.mode = modePick.getAttribute('data-pick-mode') || '';
      showQuizStep(2);
      return;
    }

    const timePick = e.target.closest('[data-pick-time]');
    if (timePick) {
      quizState.time = timePick.getAttribute('data-pick-time') || '';
      showQuizStep(3);
      return;
    }

    const branchPick = e.target.closest('[data-quiz-branch]');
    if (branchPick) {
      quizState.branch = branchPick.getAttribute('data-quiz-branch') || 'astana';
      syncQuizBranchButtons();
      return;
    }

    if (e.target.closest('[data-quiz-back]')) {
      const prev = Math.max(1, quizState.step - 1);
      showQuizStep(prev);
    }
  });

  const toSummaryBtn = document.getElementById('quizToSummary');
  function goToSummary() {
    const val = quizName ? quizName.value.trim() : '';
    if (!val) {
      if (quizName) quizName.classList.add('is-err');
      if (quizErr) quizErr.hidden = false;
      return;
    }
    quizState.name = val;
    if (quizName) quizName.classList.remove('is-err');
    if (quizErr) quizErr.hidden = true;
    showQuizStep(4);
  }

  if (toSummaryBtn) toSummaryBtn.addEventListener('click', goToSummary);
  if (quizName) {
    quizName.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        goToSummary();
      }
    });
    quizName.addEventListener('input', () => {
      quizName.classList.remove('is-err');
      if (quizErr) quizErr.hidden = true;
    });
  }

  const sendWaBtn = document.getElementById('quizSendWa');
  if (sendWaBtn) {
    sendWaBtn.addEventListener('click', () => {
      const b = BRANCHES[quizState.branch] || BRANCHES.astana;
      const lines = [
        `Здравствуйте! Меня зовут ${quizState.name}. Хочу записаться в Sparta Fitness.`,
        `Филиал: ${b.label} (${b.addressShort})`,
        quizState.plan ? `Интересует: ${quizState.plan}` : null,
        `Формат: ${quizState.mode || 'Пробная тренировка'}`,
        `Удобное время: ${quizState.time}`
      ].filter(Boolean);
      const url = `https://wa.me/${b.waNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
      closeQuiz();
      window.open(url, '_blank', 'noopener');
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeQuiz();
      setDrawerOpen(false);
    }
  });

  // Initial render
  renderBranch(activeBranch, false);
});
