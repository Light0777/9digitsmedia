(function () {
  'use strict';

  var nav = document.getElementById('nav');
  var toggle = document.getElementById('navToggle');
  var menu = document.getElementById('navMenu');

  // ── Scroll effect ──
  function onScroll() {
    if (nav) {
      nav.classList.toggle('nav-scrolled', window.scrollY > 20);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── Mobile Nav Toggle ──
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var isOpen = menu.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
    document.querySelectorAll('.nav-link:not(.dropdown-toggle)').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.remove('open');
        toggle.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
    document.querySelectorAll('.dropdown-menu a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 768) {
          menu.classList.remove('open');
          toggle.classList.remove('open');
          document.body.style.overflow = '';
        }
      });
    });
  }

  // ── Dropdown toggles for mobile ──
  document.querySelectorAll('.dropdown-toggle').forEach(function (dt) {
    dt.addEventListener('click', function (e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        var dd = dt.parentNode.querySelector('.dropdown-menu');
        if (dd) {
          var isOpen = dd.classList.contains('open');
          document.querySelectorAll('.nav-dropdown .dropdown-menu').forEach(function (m) {
            m.classList.remove('open');
          });
          if (!isOpen) dd.classList.add('open');
        }
      }
    });
  });

  // ── Coming Soon Placeholder ──
  document.querySelectorAll('a[href="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = a.getAttribute('href');
      if (href === '#' || href === '' || href === 'javascript:void(0)') {
        e.preventDefault();
        var text = a.textContent.trim() || 'This page';
        showToast(text + ' — Coming soon!');
      }
    });
  });

  function showToast(msg) {
    var existing = document.querySelector('.toast');
    if (existing) existing.remove();
    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    requestAnimationFrame(function () {
      toast.classList.add('show');
    });
    setTimeout(function () {
      toast.classList.remove('show');
      setTimeout(function () { toast.remove(); }, 300);
    }, 2500);
  }

  // ── FAQ Accordion ──
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ── Smooth scroll for internal links ──
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var targetId = a.getAttribute('href');
      if (targetId && targetId.length > 1) {
        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // ── Infinite Marquee ──
  function initMarquee(container, speed) {
    var track = container.querySelector('.marquee-track');
    if (!track) return;

    var items = Array.from(track.children);
    if (items.length === 0) return;

    items.forEach(function (item) {
      var clone = item.cloneNode(true);
      track.appendChild(clone);
    });

    var pos = 0;
    var half = 0;
    var running = true;

    function measure() {
      var total = track.scrollWidth;
      half = total / 2;
    }

    function tick() {
      if (!running) return;
      pos -= speed;
      if (pos <= -half) {
        pos = 0;
      }
      track.style.transform = 'translateX(' + pos + 'px)';
      requestAnimationFrame(tick);
    }

    function start() {
      measure();
      requestAnimationFrame(tick);
    }

    if (document.readyState === 'complete') {
      start();
    } else {
      window.addEventListener('load', start);
    }

    window.addEventListener('resize', measure);
  }

  document.querySelectorAll('.marquee').forEach(function (m) {
    var isLogos = m.classList.contains('marquee-logos');
    initMarquee(m, isLogos ? 0.6 : 1.2);
  });

})();
