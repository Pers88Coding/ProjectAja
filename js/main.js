/* ============================================================
   Taman Nasional Way Kambas (TNWK) — Main JavaScript
   ============================================================
   KEAMANAN:
   - Tidak ada innerHTML dengan data dari input pengguna.
     Semua preview/render menggunakan textContent.
   - Tidak ada inline event handler dalam HTML.
     Semua event binding via addEventListener di sini.
   - Form action diarahkan ke Formspree (HTTPS).
   - Validasi client-side BUKAN pengganti validasi server-side.
   - Honeypot field untuk menahan bot sederhana.
   ============================================================ */

(function () {
  'use strict';

  /* ============================================================
     UTILITY FUNCTIONS
     ============================================================ */

  /**
   * Debounce — membatasi eksekusi fungsi yang dipanggil berulang
   * (mis. scroll/resize). Fungsi hanya dijalankan setelah
   * jeda 'delay' ms sejak panggilan terakhir.
   */
  function debounce(fn, delay) {
    var timer = null;
    return function () {
      var context = this;
      var args = arguments;
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        fn.apply(context, args);
        timer = null;
      }, delay);
    };
  }

  /**
   * Escape HTML — mencegah XSS dengan mengonversi karakter
   * berbahaya ke entity HTML.
   * CATATAN: Ini hanya perlindungan tambahan. Prinsip utama
   * adalah menggunakan textContent, bukan innerHTML.
   */
  function escapeHtml(str) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  /* ============================================================
     NAVBAR — Transparan → solid saat scroll
     ============================================================ */

  var navbar = document.getElementById('navbar');
  var navToggle = document.getElementById('navToggle');
  var navMenu = document.getElementById('navMenu');
  var navLinks = navMenu.querySelectorAll('.nav-link');

  function updateNavbar() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  /* Update aktif section di nav */
  function updateActiveNav() {
    var sections = document.querySelectorAll('section[id]');
    var scrollPos = window.scrollY + 120;

    sections.forEach(function (section) {
      var top = section.offsetTop;
      var bottom = top + section.offsetHeight;
      var id = section.getAttribute('id');
      var link = navMenu.querySelector('.nav-link[href="#' + id + '"]');

      if (link) {
        if (scrollPos >= top && scrollPos < bottom) {
          navLinks.forEach(function (l) { l.classList.remove('active'); });
          link.classList.add('active');
        }
      }
    });
  }

  /* Hamburger menu toggle */
  function toggleMenu() {
    var isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen);
    navToggle.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  }

  function closeMenu() {
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Buka menu navigasi');
  }

  navToggle.addEventListener('click', toggleMenu);

  /* Tutup menu saat link diklik */
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 768) {
        closeMenu();
      }
    });
  });

  /* Tutup menu saat klik di luar */
  document.addEventListener('click', function (e) {
    if (window.innerWidth <= 768 && navMenu.classList.contains('open')) {
      if (!navbar.contains(e.target)) {
        closeMenu();
      }
    }
  });

  /* Scroll listener */
  window.addEventListener('scroll', debounce(function () {
    updateNavbar();
    updateActiveNav();
  }, 10), { passive: true });

  /* Initial state */
  updateNavbar();
  updateActiveNav();

  /* ============================================================
     SCROLL REVEAL — IntersectionObserver
     ============================================================ */

  var revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length > 0) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ============================================================
     LIGHTBOX — Galeri foto
     ============================================================ */

  var lightbox = document.getElementById('lightbox');
  var lightboxImage = document.getElementById('lightboxImage');
  var lightboxCounter = document.getElementById('lightboxCounter');
  var lightboxClose = document.getElementById('lightboxClose');
  var lightboxPrev = document.getElementById('lightboxPrev');
  var lightboxNext = document.getElementById('lightboxNext');
  var galeriItems = document.querySelectorAll('.galeri-item');
  var currentIndex = 0;
  var prevFocus = null;

  function openLightbox(index) {
    var items = document.querySelectorAll('.galeri-item');
    if (index < 0 || index >= items.length) return;

    currentIndex = index;
    var img = items[index].querySelector('img');
    var src = img.getAttribute('src');
    var alt = img.getAttribute('alt');

    /* KEAMANAN: textContent untuk konten dari atribut HTML */
    lightboxImage.setAttribute('src', src);
    lightboxImage.setAttribute('alt', alt);
    lightboxCounter.textContent = (index + 1) + ' / ' + items.length;

    prevFocus = document.activeElement;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    lightboxClose.focus();

    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (prevFocus) {
      prevFocus.focus();
      prevFocus = null;
    }
  }

  function navigateLightbox(direction) {
    var items = document.querySelectorAll('.galeri-item');
    var newIndex = currentIndex + direction;

    if (newIndex < 0) newIndex = items.length - 1;
    if (newIndex >= items.length) newIndex = 0;

    openLightbox(newIndex);
  }

  /* Buka lightbox dari klik galeri item */
  galeriItems.forEach(function (item) {
    item.addEventListener('click', function () {
      var index = parseInt(this.getAttribute('data-index'), 10);
      openLightbox(index);
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);

  lightboxPrev.addEventListener('click', function () {
    navigateLightbox(-1);
  });

  lightboxNext.addEventListener('click', function () {
    navigateLightbox(1);
  });

  /* Klik di backdrop menutup lightbox */
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  /* Keyboard navigation */
  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('open')) return;

    switch (e.key) {
      case 'Escape':
        closeLightbox();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        navigateLightbox(-1);
        break;
      case 'ArrowRight':
        e.preventDefault();
        navigateLightbox(1);
        break;
    }
  });

  /* ============================================================
     FORM VALIDASI — Client-side dengan sanitasi
     ============================================================
     CATATAN PENTING:
     Validasi client-side BUKAN pengganti validasi server-side.
     Karena project ini tidak memiliki backend, form diarahkan
     ke layanan pihak ketiga (Formspree) via HTTPS.
     ============================================================ */

  var form = document.getElementById('contactForm');
  var formSuccess = document.getElementById('formSuccess');
  var nameInput = document.getElementById('name');
  var emailInput = document.getElementById('email');
  var messageInput = document.getElementById('message');
  var nameError = document.getElementById('nameError');
  var emailError = document.getElementById('emailError');
  var messageError = document.getElementById('messageError');

  /**
   * Tampilkan pesan error pada field
   * Menggunakan textContent (AMAN dari XSS)
   */
  function showError(input, errorEl, message) {
    input.classList.add('error');
    errorEl.textContent = message;
    errorEl.classList.add('visible');
  }

  function clearError(input, errorEl) {
    input.classList.remove('error');
    errorEl.textContent = '';
    errorEl.classList.remove('visible');
  }

  function validateName(value) {
    var trimmed = value.trim();
    if (trimmed.length === 0) return 'Nama lengkap wajib diisi.';
    if (trimmed.length < 2) return 'Nama harus terdiri dari minimal 2 karakter.';
    if (trimmed.length > 100) return 'Nama tidak boleh lebih dari 100 karakter.';
    return '';
  }

  function validateEmail(value) {
    var trimmed = value.trim();
    if (trimmed.length === 0) return 'Alamat email wajib diisi.';
    if (trimmed.length > 254) return 'Alamat email terlalu panjang.';

    /* Regex email standar (bukan pengganti validasi server-side) */
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) return 'Format alamat email tidak valid.';
    return '';
  }

  function validateMessage(value) {
    var trimmed = value.trim();
    if (trimmed.length === 0) return 'Pesan wajib diisi.';
    if (trimmed.length < 10) return 'Pesan harus terdiri dari minimal 10 karakter.';
    if (trimmed.length > 2000) return 'Pesan tidak boleh lebih dari 2000 karakter.';
    return '';
  }

  function validateField(input, errorEl, validator) {
    var error = validator(input.value);
    if (error) {
      showError(input, errorEl, error);
      return false;
    }
    clearError(input, errorEl);
    return true;
  }

  /* Real-time validasi saat user mengetik */
  nameInput.addEventListener('blur', function () {
    validateField(nameInput, nameError, validateName);
  });

  emailInput.addEventListener('blur', function () {
    validateField(emailInput, emailError, validateEmail);
  });

  messageInput.addEventListener('blur', function () {
    validateField(messageInput, messageError, validateMessage);
  });

  /* Hapus error saat user mulai mengetik lagi */
  nameInput.addEventListener('input', function () {
    if (nameInput.classList.contains('error')) {
      validateField(nameInput, nameError, validateName);
    }
  });

  emailInput.addEventListener('input', function () {
    if (emailInput.classList.contains('error')) {
      validateField(emailInput, emailError, validateEmail);
    }
  });

  messageInput.addEventListener('input', function () {
    if (messageInput.classList.contains('error')) {
      validateField(messageInput, messageError, validateMessage);
    }
  });

  /* Submit handler */
  form.addEventListener('submit', function (e) {
    /* Validasi semua field */
    var isNameValid = validateField(nameInput, nameError, validateName);
    var isEmailValid = validateField(emailInput, emailError, validateEmail);
    var isMessageValid = validateField(messageInput, messageError, validateMessage);

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      e.preventDefault();

      /* Scroll ke field error pertama */
      var firstError = form.querySelector('.form-input.error, .form-textarea.error');
      if (firstError) firstError.focus();
      return;
    }

    /* Cek honeypot — jika terisi, ini bot */
    var honeypot = document.getElementById('website');
    if (honeypot && honeypot.value.trim() !== '') {
      e.preventDefault();
      return;
    }

    /* KEAMANAN: Sanitasi value sebelum dikirim */
    /* textContent sudah aman, tetapi kita juga tambahkan
       escape untuk lapisan keamanan ekstra */
    var safeName = escapeHtml(nameInput.value.trim());
    var safeEmail = escapeHtml(emailInput.value.trim());
    var safeMessage = escapeHtml(messageInput.value.trim());

    /* Set value yang sudah disanitasi */
    nameInput.value = safeName;
    emailInput.value = safeEmail;
    messageInput.value = safeMessage;

    /* Form akan dikirim ke Formspree via HTTPS */
    /* Catatan: karena kita mengubah value, kirim ulang dengan value bersih */
    /* Formspree akan menerima data yang sudah aman */

    /* Tampilkan loading state? Biarkan form submit normal */

    /* Jika ingin preview (tidak dipakai dalam form ini, tapi
       sebagai demonstrasi, kita tampilkan di console) */
    // console.log('Data aman:', { name: safeName, email: safeEmail, message: safeMessage });

    /* Catatan: action form mengarah ke Formspree.
       Form ini akan di-submit dan halaman redirect ke halaman
       terima kasih Formspree. Untuk demo, kita tangani sendiri
       via AJAX agar halaman tidak redirect. */

    e.preventDefault();

    /* Kirim via fetch ke Formspree */
    var formData = new FormData(form);

    fetch(form.getAttribute('action'), {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    })
    .then(function (response) {
      if (response.ok) {
        form.reset();
        form.style.display = 'none';
        formSuccess.classList.add('visible');
      } else {
        alert('Maaf, terjadi kesalahan pengiriman. Silakan coba lagi.');
      }
    })
    .catch(function () {
      alert('Maaf, terjadi kesalahan jaringan. Silakan coba lagi.');
    });
  });

  /* ============================================================
     TESTIMONI CAROUSEL — Auto-rotate dengan dot controls
     ============================================================ */

  var testimoniSlides = document.querySelectorAll('.testimoni-slide');
  var testimoniDots = document.querySelectorAll('.testimoni-dot');
  var currentSlide = 0;
  var testimoniInterval = null;
  var CAROUSEL_INTERVAL = 5000;

  function showSlide(index) {
    testimoniSlides.forEach(function (slide, i) {
      slide.classList.toggle('active', i === index);
    });

    testimoniDots.forEach(function (dot, i) {
      var isActive = i === index;
      dot.classList.toggle('active', isActive);
      dot.setAttribute('aria-selected', isActive);
    });

    currentSlide = index;
  }

  function nextSlide() {
    var next = (currentSlide + 1) % testimoniSlides.length;
    showSlide(next);
  }

  function startCarousel() {
    if (testimoniSlides.length <= 1) return;
    stopCarousel();
    testimoniInterval = setInterval(nextSlide, CAROUSEL_INTERVAL);
  }

  function stopCarousel() {
    if (testimoniInterval) {
      clearInterval(testimoniInterval);
      testimoniInterval = null;
    }
  }

  /* Dot click */
  testimoniDots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      var index = parseInt(this.getAttribute('data-slide'), 10);
      showSlide(index);
      startCarousel();
    });
  });

  /* Pause on hover */
  var carousel = document.querySelector('.testimoni-carousel');
  if (carousel) {
    carousel.addEventListener('mouseenter', stopCarousel);
    carousel.addEventListener('mouseleave', startCarousel);
    carousel.addEventListener('focusin', stopCarousel);
    carousel.addEventListener('focusout', startCarousel);
  }

  /* Start carousel */
  startCarousel();

  /* ============================================================
     RESIZE HANDLER — Tutup menu mobile jika layar > 768px
     ============================================================ */

  window.addEventListener('resize', debounce(function () {
    if (window.innerWidth > 768 && navMenu.classList.contains('open')) {
      closeMenu();
    }
  }, 100));

  /* ============================================================
     SERVICE WORKER REGISTRATION (Optional)
     Bisa ditambahkan untuk kemampuan offline.
     ============================================================ */
  // if ('serviceWorker' in navigator) {
  //   navigator.serviceWorker.register('/sw.js');
  // }

  console.log(
    '%cTaman Nasional Way Kambas (TNWK)',
    'font-size:16px; font-weight:bold; color:#2D5A27;'
  );
  console.log(
    '%c⚠ CATATAN KEAMANAN: Validasi form adalah client-side. ' +
    'Bukan pengganti validasi server-side. ' +
    'Tidak ada data sensitif yang diproses di sini.',
    'color:#8B5E3C; font-style:italic;'
  );

})();
