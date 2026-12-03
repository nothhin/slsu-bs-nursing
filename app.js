/* SLSU BS in Nursing — Interactive Prototype Engine */
(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  initCurtainTransitions();
  initNavbarAndProgress();
  initCursor();
  initScrollReveals();
  initTabs();
  initPillarHover();
  initStageSwitcher();
  initCareerExplorer();
  initJourneyAccordion();
  initMobileMenu();
  initApplyModal();
  initSurfaceToggle();
  initLogoUploadsAndLightbox();

  const hero = document.querySelector('.l-hero, .about-hero');
  if (hero) requestAnimationFrame(() => hero.classList.add('is-in'));

  function initCurtainTransitions() {
    const curtain = document.querySelector('.curtain');
    if (!curtain || reducedMotion) return;

    if (sessionStorage.getItem('bsn_nav_curtain')) {
      sessionStorage.removeItem('bsn_nav_curtain');
      curtain.classList.add('instant');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          curtain.classList.remove('instant');
          curtain.classList.add('leave');
        });
      });
    }

    document.querySelectorAll('a[href]').forEach((link) => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || link.target === '_blank') return;
      link.addEventListener('click', (e) => {
        e.preventDefault();
        sessionStorage.setItem('bsn_nav_curtain', '1');
        curtain.classList.remove('leave');
        curtain.classList.add('cover');
        setTimeout(() => { window.location.href = href; }, 550);
      });
    });
  }

  function initNavbarAndProgress() {
    const nav = document.querySelector('.nav');
    const bar = document.querySelector('.progress');
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar && max > 0) bar.style.transform = `scaleX(${Math.min(1, y / max)})`;
      if (nav) nav.classList.toggle('scrolled', y > 24);
    }, { passive: true });
  }

  function initCursor() {
    const cursor = document.querySelector('.cursor');
    if (!cursor || reducedMotion || window.matchMedia('(hover: none)').matches) return;
    let mx = -100, my = -100, cx = -100, cy = -100;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      cursor.classList.add('show');
    }, { passive: true });
    document.addEventListener('mouseleave', () => cursor.classList.remove('show'));
    const loop = () => {
      cx += (mx - cx) * 0.2;
      cy += (my - cy) * 0.2;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);

    document.querySelectorAll('a, button, .pillar').forEach((el) => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
    document.querySelectorAll('[data-cursor="view"]').forEach((el) => {
      el.addEventListener('mouseenter', () => cursor.classList.add('view'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('view'));
    });
  }

  function initScrollReveals() {
    const targets = document.querySelectorAll('[data-reveal], .line');
    if (!targets.length) return;
    if (reducedMotion) {
      targets.forEach((t) => t.classList.add('is-in'));
      return;
    }
    const revealVisible = () => {
      const cutoff = window.innerHeight * 0.94;
      targets.forEach((el) => {
        if (!el.classList.contains('is-in') && el.getBoundingClientRect().top < cutoff) {
          el.classList.add('is-in');
        }
      });
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    targets.forEach((t) => io.observe(t));
    revealVisible();
    window.addEventListener('scroll', revealVisible, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(revealVisible, 60));
  }

  function initTabs() {
    const tablist = document.querySelector('[role="tablist"]');
    if (!tablist) return;
    const tabs = tablist.querySelectorAll('[role="tab"]');
    const ink = tablist.querySelector('.tab-ink');
    const moveInk = (tab) => {
      if (!ink || !tab) return;
      ink.style.width = `${tab.offsetWidth}px`;
      ink.style.transform = `translateX(${tab.offsetLeft}px)`;
    };
    const active = tablist.querySelector('[aria-selected="true"]');
    if (active) setTimeout(() => moveInk(active), 50);
    window.addEventListener('resize', () => moveInk(tablist.querySelector('[aria-selected="true"]')));

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => {
          const on = t === tab;
          t.setAttribute('aria-selected', String(on));
          const panel = document.getElementById(t.getAttribute('aria-controls'));
          if (panel) {
            panel.hidden = !on;
            panel.classList.toggle('is-active', on);
          }
        });
        moveInk(tab);
      });
    });
  }

  function initPillarHover() {
    const box = document.querySelector('.hover-img');
    const rows = document.querySelectorAll('.pillar[data-hover]');
    if (!box || !rows.length || reducedMotion || window.matchMedia('(hover: none)').matches) return;
    const imgs = box.querySelectorAll('img');
    window.addEventListener('mousemove', (e) => {
      box.style.transform = `translate3d(${e.clientX + 28}px, ${e.clientY - 185}px, 0)`;
    }, { passive: true });
    rows.forEach((row) => {
      row.addEventListener('mouseenter', () => {
        const idx = Number(row.getAttribute('data-hover'));
        imgs.forEach((im, i) => im.classList.toggle('active', i === idx));
        box.classList.add('show');
      });
      row.addEventListener('mouseleave', () => box.classList.remove('show'));
    });
  }

  function initStageSwitcher() {
    const img = document.getElementById('bsn-stage-img');
    const tag = document.getElementById('bsn-stage-tag');
    const title = document.getElementById('bsn-stage-title');
    const tabs = document.querySelectorAll('[data-stage-img]');
    if (!img || !tabs.length) return;

    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.getAttribute('aria-pressed') === 'true') return;
        tabs.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        img.classList.add('is-fading');
        setTimeout(() => {
          img.src = btn.getAttribute('data-stage-img');
          img.alt = btn.getAttribute('data-stage-title');
          if (tag) tag.textContent = btn.getAttribute('data-stage-tag');
          if (title) title.textContent = btn.getAttribute('data-stage-title');
          img.classList.remove('is-fading');
        }, 160);
      });
    });
  }

  function initCareerExplorer() {
    const img = document.getElementById('bsn-career-img');
    const title = document.getElementById('bsn-career-title');
    const desc = document.getElementById('bsn-career-desc');
    const tags = document.getElementById('bsn-career-tags');
    const btns = document.querySelectorAll('[data-career-title]');
    if (!img || !btns.length) return;
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        title.textContent = btn.getAttribute('data-career-title');
        desc.textContent = btn.getAttribute('data-career-desc');
        img.src = btn.getAttribute('data-career-img');
        tags.innerHTML = btn.getAttribute('data-career-tags').split('|').map((t) => `<span>${t}</span>`).join('');
      });
    });
  }

  function initJourneyAccordion() {
    const years = document.querySelectorAll('#bsn-journey .l-year');
    years.forEach((card) => {
      const activate = () => {
        years.forEach((c) => {
          const on = c === card;
          c.classList.toggle('is-active', on);
          c.setAttribute('aria-expanded', String(on));
        });
      };
      card.addEventListener('mouseenter', activate);
      card.addEventListener('click', activate);
      card.addEventListener('focus', activate);
    });
  }

  function initMobileMenu() {
    const btn = document.querySelector('[data-menu-toggle]');
    const menu = document.getElementById('mobile-menu');
    if (!btn || !menu) return;
    const setOpen = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-hidden', String(!open));
      menu.classList.toggle('is-open', open);
    };
    btn.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
    menu.querySelectorAll('a, button').forEach((el) => el.addEventListener('click', () => setOpen(false)));
  }

  function initApplyModal() {
    const modal = document.getElementById('apply-modal');
    if (!modal) return;
    const form = document.getElementById('apply-form');
    const formWrap = document.getElementById('apply-form-wrap');
    const successWrap = document.getElementById('apply-success-wrap');
    const nameOut = document.getElementById('confirm-applicant-name');
    const typeOut = document.getElementById('confirm-applicant-type');

    const open = () => {
      modal.classList.add('is-open');
      setTimeout(() => modal.querySelector('input')?.focus(), 100);
    };
    const close = () => modal.classList.remove('is-open');

    document.querySelectorAll('[data-open-apply]').forEach((b) => b.addEventListener('click', open));
    document.querySelectorAll('[data-close-apply]').forEach((b) => b.addEventListener('click', close));
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('is-open')) close(); });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (nameOut) nameOut.textContent = document.getElementById('applicant-name').value.trim() || 'Applicant';
        if (typeOut) typeOut.textContent = document.getElementById('applicant-type').value;
        formWrap.hidden = true;
        successWrap.hidden = false;
      });
    }
    const resetBtn = document.getElementById('apply-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form?.reset();
        successWrap.hidden = true;
        formWrap.hidden = false;
        close();
      });
    }
  }

  function initSurfaceToggle() {
    const track = document.querySelector('.toggle-track');
    const btns = document.querySelectorAll('[data-surface-mode]');
    const tiles = document.querySelectorAll('.tile');
    if (!track || !btns.length) return;
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const dark = btn.getAttribute('data-surface-mode') === 'dark';
        btns.forEach((b) => b.classList.toggle('is-active', b === btn));
        track.classList.toggle('dark', dark);
        tiles.forEach((t) => t.classList.toggle('is-dark', dark));
      });
    });
  }

  function initLogoUploadsAndLightbox() {
    // Allow Pleiades members to attach/preview their personal logos directly in-browser (persisted in localStorage)
    document.querySelectorAll('[data-member-slot]').forEach((slot) => {
      const id = slot.getAttribute('data-member-slot');
      const saved = localStorage.getItem(`pleiades_logo_${id}`);
      const tile = slot.querySelector('.tile');
      const input = slot.querySelector('input[type="file"]');

      const applyImg = (src) => {
        if (!tile) return;
        let img = tile.querySelector('img');
        if (!img) {
          img = document.createElement('img');
          img.alt = `${id} personal logo`;
          tile.prepend(img);
        }
        img.src = src;
      };
      if (saved) applyImg(saved);

      if (input) {
        input.addEventListener('change', (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            const dataUrl = reader.result;
            applyImg(dataUrl);
            try { localStorage.setItem(`pleiades_logo_${id}`, dataUrl); } catch (_) {}
          };
          reader.readAsDataURL(file);
        });
      }
    });
  }
})();
