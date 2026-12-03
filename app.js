/* SLSU BS in Nursing — Interactive Prototype Script */
(function () {
  'use strict';

  // Hero 3-Environment Clinical Stage Switcher
  const stageImg = document.getElementById('bsn-stage-img');
  const stageTag = document.getElementById('bsn-stage-tag');
  const stageTitle = document.getElementById('bsn-stage-title');
  const stageTabs = document.querySelectorAll('[data-stage-img]');
  if (stageImg && stageTabs.length) {
    stageTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.getAttribute('aria-pressed') === 'true') return;
        stageTabs.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        stageImg.classList.add('is-fading');
        setTimeout(() => {
          stageImg.src = btn.getAttribute('data-stage-img');
          stageImg.alt = btn.getAttribute('data-stage-title');
          if (stageTag) stageTag.textContent = btn.getAttribute('data-stage-tag');
          if (stageTitle) stageTitle.textContent = btn.getAttribute('data-stage-title');
          stageImg.classList.remove('is-fading');
        }, 160);
      });
    });
  }

  // Mobile Menu Drawer
  const menuBtn = document.querySelector('[data-menu-toggle]');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    const setOpen = (open) => {
      menuBtn.setAttribute('aria-expanded', String(open));
      mobileMenu.setAttribute('aria-hidden', String(!open));
      mobileMenu.classList.toggle('is-open', open);
    };
    menuBtn.addEventListener('click', () => setOpen(!mobileMenu.classList.contains('is-open')));
    mobileMenu.querySelectorAll('a, button').forEach((el) => el.addEventListener('click', () => setOpen(false)));
  }

  // Apply Modal
  const modal = document.getElementById('apply-modal');
  if (modal) {
    const form = document.getElementById('apply-form');
    const formWrap = document.getElementById('apply-form-wrap');
    const successWrap = document.getElementById('apply-success-wrap');
    const open = () => { modal.classList.add('is-open'); setTimeout(() => modal.querySelector('input')?.focus(), 80); };
    const close = () => modal.classList.remove('is-open');

    document.querySelectorAll('[data-open-apply]').forEach((b) => b.addEventListener('click', open));
    document.querySelectorAll('[data-close-apply]').forEach((b) => b.addEventListener('click', close));
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('is-open')) close(); });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('confirm-applicant-name').textContent = document.getElementById('applicant-name').value.trim() || 'Applicant';
        document.getElementById('confirm-applicant-type').textContent = document.getElementById('applicant-type').value;
        formWrap.hidden = true;
        successWrap.hidden = false;
      });
    }
    document.getElementById('apply-reset-btn')?.addEventListener('click', () => {
      form?.reset();
      successWrap.hidden = true;
      formWrap.hidden = false;
      close();
    });
  }

  // About Us: Surface Light/Dark Toggle
  const surfaceBtns = document.querySelectorAll('[data-surface-mode]');
  const tiles = document.querySelectorAll('.tile');
  if (surfaceBtns.length) {
    surfaceBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const dark = btn.getAttribute('data-surface-mode') === 'dark';
        surfaceBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        tiles.forEach((t) => t.classList.toggle('is-dark', dark));
      });
    });
  }

  // About Us: Pleiades Personal Logo Uploads (Persisted locally)
  document.querySelectorAll('[data-member-slot]').forEach((slot) => {
    const id = slot.getAttribute('data-member-slot');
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
    const saved = localStorage.getItem(`pleiades_logo_${id}`);
    if (saved) applyImg(saved);
    input?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        applyImg(reader.result);
        try { localStorage.setItem(`pleiades_logo_${id}`, reader.result); } catch (_) {}
      };
      reader.readAsDataURL(file);
    });
  });
})();
