/**
 * SPARTA FITNESS URALSK — INTERACTIVE ENGINE
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     1. Sticky Header Light Flip (Terrasport Signature) & Scroll-Spy
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const heroImg = document.getElementById('heroParallaxImg');
  const navLinks = document.querySelectorAll('.header-nav .nav-item');
  const spySections = document.querySelectorAll('main section[id]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function onScroll() {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('is-light', y > 64);
    }

    // Subtle hero photo parallax (within hero viewport)
    if (heroImg && !prefersReducedMotion && y < window.innerHeight * 1.2) {
      heroImg.style.transform = `translate3d(0, ${Math.round(y * 0.14)}px, 0)`;
    }

    // Scroll-spy for top navigation
    let activeId = '';
    const offset = y + 140;
    spySections.forEach(sec => {
      if (offset >= sec.offsetTop && offset < sec.offsetTop + sec.offsetHeight) {
        activeId = sec.id;
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     2. Scroll Reveal (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.02, rootMargin: '0px 0px 80px 0px' });

    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  function setScrollLock(locked) {
    document.documentElement.classList.toggle('no-scroll', locked);
    document.body.classList.toggle('no-scroll', locked);
  }

  /* ------------------------------------------------------------------------
     3. Full-Screen Mega-Menu Drawer
     ------------------------------------------------------------------------ */
  const megaMenu = document.getElementById('megaMenu');
  const menuOpenBtn = document.getElementById('menuOpenBtn');
  const menuCloseBtn = document.getElementById('menuCloseBtn');

  function setMenuOpen(isOpen) {
    if (!megaMenu) return;
    megaMenu.classList.toggle('open', isOpen);
    megaMenu.setAttribute('aria-hidden', String(!isOpen));
    if (menuOpenBtn) menuOpenBtn.setAttribute('aria-expanded', String(isOpen));
    setScrollLock(isOpen);
  }

  if (menuOpenBtn) menuOpenBtn.addEventListener('click', () => setMenuOpen(true));
  if (menuCloseBtn) menuCloseBtn.addEventListener('click', () => setMenuOpen(false));
  document.querySelectorAll('[data-close-menu]').forEach(el => {
    el.addEventListener('click', () => setMenuOpen(false));
  });

  /* ------------------------------------------------------------------------
     4. Kazakhstan Phone Input Mask (+7 (7XX) XXX-XX-XX)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.phone-mask').forEach(input => {
    input.addEventListener('input', (e) => {
      let digits = e.target.value.replace(/\D/g, '');
      if (!digits) {
        e.target.value = '';
        return;
      }
      digits = (digits[0] === '8' || digits[0] === '7') ? '7' + digits.slice(1) : '7' + digits;
      digits = digits.slice(0, 11);

      let out = '+7';
      if (digits.length > 1) out += ' (' + digits.slice(1, 4);
      if (digits.length >= 5) out += ') ' + digits.slice(4, 7);
      if (digits.length >= 8) out += '-' + digits.slice(7, 9);
      if (digits.length >= 10) out += '-' + digits.slice(9, 11);
      e.target.value = out;
      e.target.classList.remove('is-invalid');
    });
  });

  function sendToWhatsApp({ name, phone, branch, plan }) {
    const targetPhone = branch === 'Курмангазы' ? '77089301878' : '77078545495';
    const branchAddress = branch === 'Курмангазы'
      ? 'ул. Курмангазы, 112/1'
      : 'мкр. Северо-Восток 2, 47/3';
    const text = `Здравствуйте! Меня зовут ${name}. Хочу записаться в Sparta Fitness.\nФилиал: ${branch} (${branchAddress})\nПрограмма: ${plan}\nТелефон: ${phone}`;
    window.open(`https://wa.me/${targetPhone}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  }

  /* ------------------------------------------------------------------------
     5. Inline Guest Visit Form (#inlineTrialForm)
     ------------------------------------------------------------------------ */
  const inlineForm = document.getElementById('inlineTrialForm');
  if (inlineForm) {
    inlineForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameEl = document.getElementById('inlineName');
      const phoneEl = document.getElementById('inlinePhone');
      const branchEl = document.getElementById('inlineBranch');

      const name = nameEl.value.trim();
      const phone = phoneEl.value.trim();
      let valid = true;

      if (!name) {
        nameEl.classList.add('is-invalid');
        valid = false;
      } else {
        nameEl.classList.remove('is-invalid');
      }

      if (phone.replace(/\D/g, '').length < 11) {
        phoneEl.classList.add('is-invalid');
        valid = false;
      } else {
        phoneEl.classList.remove('is-invalid');
      }

      if (!valid) return;

      sendToWhatsApp({
        name,
        phone,
        branch: branchEl ? branchEl.value : 'Северо-Восток',
        plan: 'Гостевой визит (2 000 ₸)'
      });
      inlineForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     6. Booking Modal (#leadModal)
     ------------------------------------------------------------------------ */
  const leadModal = document.getElementById('leadModal');
  const leadForm = document.getElementById('leadForm');
  const modalPlan = document.getElementById('modalPlan');
  const modalBranch = document.getElementById('modalBranch');
  const modalName = document.getElementById('modalName');

  function openLeadModal(plan = 'Пробная тренировка', branch = '') {
    if (!leadModal) return;
    if (modalPlan) modalPlan.value = plan;
    if (branch && modalBranch) modalBranch.value = branch;
    leadModal.classList.add('open');
    leadModal.setAttribute('aria-hidden', 'false');
    setScrollLock(true);
    setTimeout(() => modalName && modalName.focus(), 120);
  }

  function closeLeadModal() {
    if (!leadModal) return;
    leadModal.classList.remove('open');
    leadModal.setAttribute('aria-hidden', 'true');
    setScrollLock(false);
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-modal]');
    if (trigger) {
      e.preventDefault();
      openLeadModal(
        trigger.getAttribute('data-open-modal') || 'Пробная тренировка',
        trigger.getAttribute('data-branch') || ''
      );
    }
    if (e.target.closest('[data-close-modal]')) {
      closeLeadModal();
    }
  });

  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = modalName.value.trim();
      const phoneEl = document.getElementById('modalPhone');
      const phone = phoneEl.value.trim();
      if (!name || phone.replace(/\D/g, '').length < 11) {
        if (!name) modalName.classList.add('is-invalid');
        if (phone.replace(/\D/g, '').length < 11) phoneEl.classList.add('is-invalid');
        return;
      }
      sendToWhatsApp({
        name,
        phone,
        branch: modalBranch ? modalBranch.value : 'Северо-Восток',
        plan: modalPlan ? modalPlan.value : 'Пробная тренировка'
      });
      closeLeadModal();
      leadForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     7. Programs Filter & Trainers Branch Filter
     ------------------------------------------------------------------------ */
  const progFilterBtns = document.querySelectorAll('[data-filter]');
  const progCards = document.querySelectorAll('.prog-card');

  progFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-filter');
      progFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      progCards.forEach(card => {
        const match = cat === 'all' || card.getAttribute('data-cat') === cat;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  const trainerFilterBtns = document.querySelectorAll('[data-trainer-filter]');
  const trainerCards = document.querySelectorAll('.trainer-card');

  trainerFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const branch = btn.getAttribute('data-trainer-filter');
      trainerFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      trainerCards.forEach(card => {
        const match = branch === 'all' || card.getAttribute('data-trainer-branch') === branch;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     8. Membership Category Switcher & Interactive Kaspi Calculator
     ------------------------------------------------------------------------ */
  const tierBtns = document.querySelectorAll('[data-tier]');
  const tierGrids = document.querySelectorAll('.mcard-grid');

  tierBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tier');
      tierBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      tierGrids.forEach(g => g.classList.toggle('active', g.id === `tier-${target}`));
    });
  });

  const calcState = { branch: 'sev-vostok', time: 'full', period: 12 };
  const basePrices = { 1: 15000, 3: 38000, 6: 68000, 12: 120000 };

  function updateCalc() {
    let price = basePrices[calcState.period] || 15000;
    if (calcState.time === 'day') price = Math.round(price * 0.85);
    if (calcState.time === 'student') price = Math.round(price * 0.80);
    if (calcState.branch === 'both') price = Math.round(price * 1.15);
    price = Math.round(price / 500) * 500;

    const monthlyRef = (calcState.branch === 'both' ? 17500 : 15000) * calcState.period;
    const saving = monthlyRef - price;
    const months = calcState.period >= 6 ? 12 : 3;
    const perMonth = Math.round(price / months);

    const priceEl = document.getElementById('calcPrice');
    const kaspiEl = document.getElementById('calcKaspi');
    const savingEl = document.getElementById('calcSaving');

    if (priceEl) {
      priceEl.innerHTML = `${price.toLocaleString('ru-RU')} <span class="tenge">₸</span>`;
    }
    if (kaspiEl) {
      kaspiEl.innerHTML = `Рассрочка <strong>Kaspi 0-0-${months}</strong>: ${perMonth.toLocaleString('ru-RU')} <span class="tenge">₸</span> / мес без переплат`;
    }
    if (savingEl) {
      savingEl.textContent = saving > 0
        ? `Экономия ${saving.toLocaleString('ru-RU')} ₸ относительно помесячной оплаты`
        : 'Включено: безлимит в зал, финская сауна и вводный инструктаж';
    }
  }

  document.querySelectorAll('[data-calc]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-calc');
      const val = btn.getAttribute('data-val');
      btn.parentElement.querySelectorAll('[data-calc]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      calcState[key] = key === 'period' ? parseInt(val, 10) : val;
      updateCalc();
    });
  });

  const calcWaBtn = document.getElementById('calcWaBtn');
  if (calcWaBtn) {
    calcWaBtn.addEventListener('click', () => {
      const branchLabel = calcState.branch === 'kurmangazy'
        ? 'ул. Курмангазы, 112/1'
        : (calcState.branch === 'both' ? 'Оба филиала (Мультикарта)' : 'мкр. Северо-Восток 2, 47/3');
      const timeLabel = calcState.time === 'day'
        ? 'Дневной до 17:00'
        : (calcState.time === 'student' ? 'Студенческий' : 'Полный день');
      const curPrice = document.getElementById('calcPrice')?.textContent.trim() || '';
      const targetPhone = calcState.branch === 'kurmangazy' ? '77089301878' : '77078545495';
      const msg = `Здравствуйте! Рассчитал абонемент на сайте Sparta Fitness:\nФилиал: ${branchLabel}\nТариф: ${timeLabel}\nСрок: ${calcState.period} мес.\nИтого: ${curPrice}\nХочу оформить карту!`;
      window.open(`https://wa.me/${targetPhone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
  }

  updateCalc();

  /* ------------------------------------------------------------------------
     9. Interactive 7-Day Group Schedule (Auto-Selects Today)
     ------------------------------------------------------------------------ */
  const scheduleData = {
    mon: [
      { time: '08:30', name: 'Fly Yoga (Аэройога в гамаках)', trainer: 'Алина С.', hall: 'Студия йоги', branch: 'sev-vostok' },
      { time: '10:00', name: 'Силовой функциональный тренинг', trainer: 'Кайрат И.', hall: 'Тренажёрный зал', branch: 'kurmangazy' },
      { time: '14:00', name: 'Женский фитнес (Glute & Core)', trainer: 'Динара К.', hall: 'Женский зал', branch: 'sev-vostok' },
      { time: '18:30', name: 'Hot Iron — Интенсивное жиросжигание', trainer: 'Сергей Т.', hall: 'Зал групповых', branch: 'kurmangazy' },
      { time: '19:30', name: 'Зумба Dance Fitness', trainer: 'Мадина Р.', hall: 'Зал №1', branch: 'sev-vostok' },
      { time: '20:30', name: 'Стретчинг & Здоровая спина', trainer: 'Алина С.', hall: 'Студия йоги', branch: 'sev-vostok' }
    ],
    tue: [
      { time: '09:00', name: 'Здоровая спина & Пилатес', trainer: 'Алина С.', hall: 'Студия йоги', branch: 'sev-vostok' },
      { time: '11:00', name: 'Тяжелоатлетический практикум', trainer: 'Кайрат И.', hall: 'Силовая зона', branch: 'kurmangazy' },
      { time: '18:30', name: 'Аэройога (Декомпрессия и гибкость)', trainer: 'Алина С.', hall: 'Студия йоги', branch: 'sev-vostok' },
      { time: '19:30', name: 'Pump & Sculpt (Рельеф тела)', trainer: 'Сергей Т.', hall: 'Зал №2', branch: 'kurmangazy' }
    ],
    wed: [
      { time: '08:30', name: 'Fly Yoga (Утренний стретчинг)', trainer: 'Алина С.', hall: 'Студия йоги', branch: 'sev-vostok' },
      { time: '10:30', name: 'Круговая тренировка «Перезагрузка»', trainer: 'Динара К.', hall: 'Женский зал', branch: 'sev-vostok' },
      { time: '18:00', name: 'Пауэрлифтинг & Базовые движения', trainer: 'Кайрат И.', hall: 'Помост', branch: 'kurmangazy' },
      { time: '19:15', name: 'Hot Iron 2 (Силовая выносливость)', trainer: 'Сергей Т.', hall: 'Зал групповых', branch: 'kurmangazy' },
      { time: '20:15', name: 'Релакс-стретчинг + Финская сауна', trainer: 'Алина С.', hall: 'Студия йоги', branch: 'sev-vostok' }
    ],
    thu: [
      { time: '09:30', name: 'Мягкий пилатес & МФР', trainer: 'Алина С.', hall: 'Студия йоги', branch: 'sev-vostok' },
      { time: '18:30', name: 'Аэройога в шёлковых гамаках', trainer: 'Алина С.', hall: 'Студия йоги', branch: 'sev-vostok' },
      { time: '19:30', name: 'Зумба Вечеринка', trainer: 'Мадина Р.', hall: 'Зал №1', branch: 'sev-vostok' },
      { time: '20:30', name: 'Body Sculpt & Ягодичный акцент', trainer: 'Динара К.', hall: 'Женский зал', branch: 'sev-vostok' }
    ],
    fri: [
      { time: '08:30', name: 'Fly Yoga Растяжка', trainer: 'Алина С.', hall: 'Студия йоги', branch: 'sev-vostok' },
      { time: '18:00', name: 'Силовой функционал Sparta', trainer: 'Кайрат И.', hall: 'Силовая зона', branch: 'kurmangazy' },
      { time: '19:00', name: 'Hot Iron & Пресс', trainer: 'Сергей Т.', hall: 'Зал групповых', branch: 'kurmangazy' },
      { time: '20:00', name: 'Продольный и поперечный шпагат', trainer: 'Алина С.', hall: 'Студия йоги', branch: 'sev-vostok' }
    ],
    sat: [
      { time: '10:00', name: 'Субботняя интенсивная зумба', trainer: 'Мадина Р.', hall: 'Зал №1', branch: 'sev-vostok' },
      { time: '11:30', name: 'Аэройога выходного дня', trainer: 'Алина С.', hall: 'Студия йоги', branch: 'sev-vostok' },
      { time: '13:00', name: 'Открытый тренинг и жим лёжа', trainer: 'Кайрат И.', hall: 'Силовая зона', branch: 'kurmangazy' },
      { time: '15:00', name: 'Женский фитнес-интенсив «Перезагрузка»', trainer: 'Динара К.', hall: 'Женский зал', branch: 'sev-vostok' }
    ],
    sun: [
      { time: '10:30', name: 'Воскресный МФР & Глубокая растяжка', trainer: 'Алина С.', hall: 'Студия йоги', branch: 'sev-vostok' },
      { time: '12:00', name: 'Функциональный Full-Body + Сауна', trainer: 'Сергей Т.', hall: 'Тренажёрный зал', branch: 'kurmangazy' },
      { time: '14:00', name: 'Восстановительная Fly Yoga', trainer: 'Алина С.', hall: 'Студия йоги', branch: 'sev-vostok' }
    ]
  };

  const dayKeyMap = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const todayKey = dayKeyMap[new Date().getDay()] || 'mon';
  let currentDay = todayKey;
  let currentBranch = 'all';

  const schedBoard = document.getElementById('schedBoard');
  const dayBtns = document.querySelectorAll('#dayTabs .day-tab');
  const schedSelect = document.getElementById('schedBranchSelect');

  function renderSchedule() {
    if (!schedBoard) return;
    const rows = (scheduleData[currentDay] || []).filter(item =>
      currentBranch === 'all' || item.branch === currentBranch
    );

    if (!rows.length) {
      schedBoard.innerHTML = `<div class="sched-empty">В этот день в выбранном филиале нет групповых занятий — тренажёрный зал и финская сауна работают по обычному графику.</div>`;
      return;
    }

    schedBoard.innerHTML = rows.map(item => {
      const branchName = item.branch === 'kurmangazy' ? 'Курмангазы' : 'Северо-Восток';
      const safeTitle = `${item.name} (${item.time})`.replace(/"/g, '&quot;');
      return `
        <div class="sched-row">
          <span class="sched-time">${item.time}</span>
          <span class="sched-class">${item.name}</span>
          <span class="sched-coach">${item.trainer}</span>
          <span class="sched-loc">${item.hall} · <strong>${branchName}</strong></span>
          <button type="button" class="sched-book-btn" data-open-modal="${safeTitle}" data-branch="${branchName}">Записаться</button>
        </div>
      `;
    }).join('');
  }

  dayBtns.forEach(btn => {
    const day = btn.getAttribute('data-day');
    if (day === todayKey) {
      btn.classList.add('active', 'is-today');
    }
    btn.addEventListener('click', () => {
      dayBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentDay = day;
      renderSchedule();
    });
  });

  if (schedSelect) {
    schedSelect.addEventListener('change', (e) => {
      currentBranch = e.target.value;
      renderSchedule();
    });
  }

  renderSchedule();

  /* ------------------------------------------------------------------------
     10. Gallery Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    setScrollLock(false);
  }

  document.querySelectorAll('[data-lightbox]').forEach(fig => {
    fig.addEventListener('click', () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = fig.getAttribute('data-lightbox') || '';
      lightboxImg.alt = fig.getAttribute('data-caption') || '';
      if (lightboxCaption) lightboxCaption.textContent = fig.getAttribute('data-caption') || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      setScrollLock(true);
    });
  });

  document.querySelectorAll('[data-close-lightbox]').forEach(el => {
    el.addEventListener('click', closeLightbox);
  });

  /* ------------------------------------------------------------------------
     11. FAQ Accordion
     ------------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-q');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const willOpen = !item.classList.contains('active');
      faqItems.forEach(i => {
        i.classList.remove('active');
        const q = i.querySelector('.faq-q');
        if (q) q.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     12. Subtle Floating WhatsApp Bubble Hint + Global Escape
     ------------------------------------------------------------------------ */
  const waFloat = document.getElementById('waFloat');
  if (waFloat) {
    setTimeout(() => {
      waFloat.classList.add('show-bubble');
      setTimeout(() => waFloat.classList.remove('show-bubble'), 4500);
    }, 3500);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLeadModal();
      closeLightbox();
      setMenuOpen(false);
    }
  });
});
