/* ==========================================================================
   Berke Mert ÖZTÜRK — Kişisel Portfolyo
   Etkileşim katmanı: tema, mobil menü, scroll-spy, reveal, diyaloglar
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- Tema */
  var themeToggle = document.getElementById('theme-toggle');
  var metaThemeColor = document.getElementById('meta-theme-color');

  function currentTheme() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'light' ? '#fafafa' : '#09090b');
    }
    if (themeToggle) {
      var isLight = theme === 'light';
      themeToggle.setAttribute('aria-pressed', String(isLight));
      themeToggle.setAttribute('aria-label', isLight ? 'Koyu temaya geç' : 'Açık temaya geç');
    }
    if (persist) {
      try {
        localStorage.setItem('theme', theme);
      } catch (e) {
        /* depolama kapalıysa sessizce devam et */
      }
    }
  }

  applyTheme(currentTheme(), false);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ---------------------------------------------------------------- Üst menü */
  var header = document.querySelector('.header');
  var menuToggle = document.getElementById('menu-icon');
  var navbar = document.getElementById('primary-nav');
  var menuIcon = menuToggle ? menuToggle.querySelector('i') : null;

  function setMenu(open) {
    if (!navbar || !menuToggle) return;
    navbar.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    if (menuIcon) {
      menuIcon.classList.toggle('bx-menu', !open);
      menuIcon.classList.toggle('bx-x', open);
    }
  }

  if (menuToggle && navbar) {
    menuToggle.addEventListener('click', function () {
      setMenu(!navbar.classList.contains('is-open'));
    });

    navbar.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('click', function (event) {
      if (!navbar.classList.contains('is-open')) return;
      if (!navbar.contains(event.target) && !menuToggle.contains(event.target)) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navbar.classList.contains('is-open')) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1024 && navbar.classList.contains('is-open')) setMenu(false);
    });
  }

  // Blog açılır menüsü: alt başlığa tıklanınca menüyü kapat, fare ayrılınca yeniden açılabilir yap
  Array.prototype.forEach.call(document.querySelectorAll('.navbar .nav-item'), function (item) {
    var dropdown = item.querySelector('.nav-dropdown');
    if (!dropdown) return;
    var dismissTimer = null;

    dropdown.addEventListener('click', function (event) {
      var link = event.target.closest('a');
      if (!link) return;
      // Odağı bırak ki hedefe kayarken menü :focus-within yüzünden açık kalmasın
      if (typeof link.blur === 'function') link.blur();
      item.classList.add('is-dismissed');
      // Fare öğenin üzerinde değilse (klavye / programatik tıklama) kısa süre sonra sıfırla;
      // fareyle tıklanıp üzerinde kalındıysa mouseleave zaten temizler
      window.clearTimeout(dismissTimer);
      dismissTimer = window.setTimeout(function () {
        if (!item.matches(':hover') && !item.contains(document.activeElement)) {
          item.classList.remove('is-dismissed');
        }
      }, 1200);
    });

    item.addEventListener('mouseleave', function () {
      window.clearTimeout(dismissTimer);
      item.classList.remove('is-dismissed');
    });

    item.addEventListener('focusout', function (event) {
      if (!item.contains(event.relatedTarget)) item.classList.remove('is-dismissed');
    });
  });

  /* ---------------------------------------------------------------- Scroll-spy */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.navbar a[href^="#"]'));
  var linkedIds = {};
  navLinks.forEach(function (link) {
    linkedIds[link.getAttribute('href').slice(1)] = link;
  });

  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));

  var navItems = Array.prototype.slice.call(document.querySelectorAll('.navbar .nav-item'));

  function setActiveNav(id) {
    navLinks.forEach(function (link) {
      var isActive = link === linkedIds[id];
      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    // Alt başlık aktifken üst menüdeki Blog bağlantısını işaretle
    navItems.forEach(function (item) {
      item.classList.toggle('has-active', !!item.querySelector('.nav-dropdown a.active'));
    });
  }

  function updateOnScroll() {
    var headerHeight = header ? header.offsetHeight : 72;
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);

    if (!sections.length) return;

    var probe = window.scrollY + headerHeight + 140;
    var currentIndex = 0;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= probe) currentIndex = i;
    }

    // Sayfanın en altına ulaşıldıysa son menü hedefini aktif yap
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      currentIndex = sections.length - 1;
    }

    var activeId = null;
    for (var j = currentIndex; j >= 0; j--) {
      if (linkedIds[sections[j].id]) {
        activeId = sections[j].id;
        break;
      }
    }
    if (activeId) setActiveNav(activeId);
  }

  var scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(function () {
      updateOnScroll();
      scrollTicking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  updateOnScroll();

  /* ---------------------------------------------------------------- Reveal animasyonları */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));

  if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    revealItems.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0 }
    );
    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------------------------------------------------------------- Diyalog altyapısı */
  var FOCUSABLE = 'button, [href], input, textarea, select, iframe, [tabindex]:not([tabindex="-1"])';

  function createDialog(config) {
    var dialog = document.getElementById(config.dialogId);
    if (!dialog) return null;

    var closeBtn = dialog.querySelector(config.closeSelector);
    var lastTrigger = null;

    function onKeydown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== 'Tab') return;

      // Odak tuzağı: diyalog içindeki odaklanabilir öğeler arasında döngü
      var focusables = Array.prototype.slice.call(dialog.querySelectorAll(FOCUSABLE));
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    function open(trigger) {
      lastTrigger = trigger;
      if (typeof config.onOpen === 'function') config.onOpen(trigger);
      dialog.hidden = false;
      document.body.classList.add('no-scroll');
      document.addEventListener('keydown', onKeydown);
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      if (dialog.hidden) return;
      dialog.hidden = true;
      document.body.classList.remove('no-scroll');
      document.removeEventListener('keydown', onKeydown);
      if (typeof config.onClose === 'function') config.onClose();
      if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
      lastTrigger = null;
    }

    if (closeBtn) closeBtn.addEventListener('click', close);

    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) close();
    });

    document.querySelectorAll(config.triggerSelector).forEach(function (trigger) {
      trigger.addEventListener('click', function (event) {
        event.preventDefault();
        open(trigger);
      });
    });

    return { close: close };
  }

  /* ---------------------------------------------------------------- Galeri lightbox */
  var galleryLightbox = createDialog({
    dialogId: 'lightbox',
    closeSelector: '.close-lightbox',
    triggerSelector: '[data-lightbox="gallery"]',
    onOpen: function (trigger) {
      var img = document.getElementById('lightbox-img');
      var title = document.getElementById('lb-title');
      var desc = document.getElementById('lb-desc');
      var source = trigger.querySelector('img');
      var titleEl = trigger.querySelector('.album-info h3');
      var dateEl = trigger.querySelector('.album-date');
      var date = dateEl ? dateEl.textContent.trim() : '';
      img.src = source ? source.currentSrc || source.src : trigger.getAttribute('href');
      img.alt = source ? source.alt : '';
      title.textContent = titleEl ? titleEl.textContent.trim() : '';
      desc.textContent = date ? 'Çekim Tarihi: ' + date : '';
    },
    onClose: function () {
      var img = document.getElementById('lightbox-img');
      if (img) {
        img.removeAttribute('src');
        img.alt = '';
      }
    }
  });

  /* ---------------------------------------------------------------- Sertifika lightbox */
  var certLightbox = createDialog({
    dialogId: 'cert-lightbox',
    closeSelector: '.close-cert',
    triggerSelector: '[data-lightbox="cert"]',
    onOpen: function (trigger) {
      var img = document.getElementById('cert-lightbox-img');
      var title = document.getElementById('cert-lb-title');
      var desc = document.getElementById('cert-lb-desc');
      var source = trigger.querySelector('img');
      var titleEl = trigger.querySelector('.cert-details h4');
      var metaEl = trigger.querySelector('.cert-details span');
      img.src = source ? source.currentSrc || source.src : trigger.getAttribute('href');
      img.alt = source ? source.alt : '';
      title.textContent = titleEl ? titleEl.textContent.trim() : '';
      desc.textContent = metaEl ? metaEl.textContent.trim() : '';
    },
    onClose: function () {
      var img = document.getElementById('cert-lightbox-img');
      if (img) {
        img.removeAttribute('src');
        img.alt = '';
      }
    }
  });

  /* ---------------------------------------------------------------- Video oynatıcı */
  var videoLightbox = createDialog({
    dialogId: 'video-lightbox',
    closeSelector: '.close-video',
    triggerSelector: '.video-facade[data-video-id]',
    onOpen: function (trigger) {
      var id = trigger.getAttribute('data-video-id') || '';
      var titleText = trigger.getAttribute('data-video-title') || '';
      var frame = document.getElementById('video-frame');
      var title = document.getElementById('video-lb-title');
      var link = document.getElementById('video-lb-link');
      var dialog = document.getElementById('video-lightbox');

      if (title) title.textContent = titleText;
      if (link) link.href = 'https://www.youtube.com/watch?v=' + encodeURIComponent(id);
      if (!frame) return;

      frame.innerHTML = '';

      // file:// ile açılan sayfada tarayıcı Referer göndermediği için YouTube
      // gömülü oynatıcıyı reddeder (Hata 153). Bu durumda açıklama göster.
      if (window.location.protocol === 'file:') {
        var note = document.createElement('div');
        note.className = 'video-fallback';
        var icon = document.createElement('i');
        icon.className = 'bx bxl-youtube';
        icon.setAttribute('aria-hidden', 'true');
        var text = document.createElement('p');
        text.textContent = 'Gömülü oynatıcı yalnızca yayınlanan site veya yerel bir sunucu üzerinden çalışır. Sayfa yerel dosya olarak açıldığında YouTube oynatıcıya izin vermiyor; videoyu aşağıdaki bağlantıdan izleyebilirsiniz.';
        note.appendChild(icon);
        note.appendChild(text);
        frame.appendChild(note);
        if (dialog) dialog.classList.add('is-fallback');
        return;
      }

      if (dialog) dialog.classList.remove('is-fallback');

      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0';
      iframe.title = titleText || 'YouTube video oynatıcı';
      iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      iframe.setAttribute('frameborder', '0');
      iframe.setAttribute('allowfullscreen', '');
      frame.appendChild(iframe);
    },
    onClose: function () {
      var frame = document.getElementById('video-frame');
      if (frame) frame.innerHTML = '';
      var dialog = document.getElementById('video-lightbox');
      if (dialog) dialog.classList.remove('is-fallback');
    }
  });

  /* ---------------------------------------------------------------- AI asistan (Gemini) */
  var chatLauncher = document.getElementById('chat-launcher');
  var chatPanel = document.getElementById('chat-panel');

  if (chatLauncher && chatPanel) {
    var chatClose = document.getElementById('chat-close');
    var chatForm = document.getElementById('chat-form');
    var chatInput = document.getElementById('chat-input');
    var chatSend = document.getElementById('chat-send');
    var chatMessages = document.getElementById('chat-messages');
    var chatChips = document.getElementById('chat-chips');
    var chatEndpoint = chatPanel.getAttribute('data-endpoint') || 'api/chat';
    var CHAT_MAX_HISTORY = 8;
    var CHAT_GREETING = 'Merhaba! Ben Berke’nin portfolyo asistanıyım. Eğitim, deneyim, projeler, yetenekler ya da iletişim hakkında soru sorabilirsin.';
    var CHAT_LOCAL_META = 'Yerel yanıt';
    var chatGreeted = false;
    var chatBusy = false;
    var chatHistory = [];

    // Sunucu/API erişilemezse, ücretsiz kota dolduysa ya da sayfa file:// ile açıldıysa
    // hızlı yanıt veren küçük yerel bilgi tabanı (tamamı ücretsiz, ağ gerektirmez).
    var CHAT_KB = [
      { keys: ['maviag', 'mavi ag', 'deniz atig', 'deniz atik', 'kiyi'], answer: 'MaviAğ, kıyı ve deniz yüzeyindeki plastik atıkları görüntü işleme ve veri bilimiyle tespit eden bir çevre teknolojisi platformu: canlı kirlilik haritası, yapay zekâ destekli vatandaş ihbarı ve temizlik ekipleri sevk paneli içeriyor. React, TypeScript, Tailwind CSS ve Python ile geliştirildi; kod GitHub’da StarLordBerke/MaviAg deposunda.' },
      { keys: ['yesilnobet', 'yesil nobet', 'orman'], answer: 'YeşilNöbet, kaçak ağaç kesimlerini, yangın sıcak noktalarını ve habitat parçalanmasını bio-akustik sensörler ve Sentinel-2 uydu verileriyle izleyen bir orman erken uyarı platformu. React, TypeScript, Tailwind CSS, Leaflet ve Gemini API kullanıldı; kod GitHub’da StarLordBerke/YesilNobet deposunda.' },
      { keys: ['vertex', '3d baski', 'three'], answer: 'Vertex 3D; Three.js ile interaktif 3D model görüntüleme, gerçek zamanlı maliyet–süre hesaplayıcı ve Google Gemini destekli 3D baskı danışmanı sunan bir 3D tasarım ve katmanlı üretim stüdyosu vitrini. React, TypeScript, Three.js, Tailwind CSS ve Gemini API kullanıldı; kod GitHub’da StarLordBerke/Vertex3D deposunda.' },
      { keys: ['proje', 'portfolyo', 'oyun', 'bird'], answer: 'Öne çıkan projeler: MaviAğ (deniz atığı yönetimi), YeşilNöbet (orman erken uyarı), Vertex 3D (3D baskı stüdyosu), Bird 97 (Unity oyunu), 2021 Dünya Mutluluk Raporu ve Kalp Krizi analizi. Tümü sitedeki Projeler bölümünde; kod GitHub’da, tasarımlar Behance’te.' },
      { keys: ['deneyim', 'is gecmis', 'nerede calis', 'calisiyor', 'staj', 'ogretmen', 'uzman', 'tecrube', 'kariyer'], answer: 'Berke şu anda Yenimahalle Halk Eğitimi Merkezi’nde Bilişim Teknolojileri Öğretmeni (11/2026–günümüz). Öncesinde Software Persona’da Yazılım ve Yapay Zeka Stajyeri (09/2026–11/2026), Fabrika 3D / Maker Fabrika’da Satış, Pazarlama ve Tanıtım Uzmanı (2025–2026) ve Yapay Zeka ve Teknoloji Akademisi’nde Trainee (2024–2025) olarak çalıştı.' },
      { keys: ['egitim', 'universite', 'mezun', 'lisans', 'okul'], answer: 'Berke, İstanbul Üniversitesi Yönetim Bilişim Sistemleri (MIS) lisans mezunu; Gazi Üniversitesi’nde Pedagojik Formasyon ve YBS yüksek lisansını tamamladı. Hâlen Atatürk Üniversitesi Grafik Sanatlar ve Anadolu Üniversitesi Görsel İletişim Tasarımı lisansına devam ediyor.' },
      { keys: ['sertifika', 'belge'], answer: 'Sitede 15 sertifika var: Google Veri Bilimi, Google Cybersecurity, Google Advanced Data Analytics, Enstitü İstanbul İSMEK web geliştirme ve tasarım sertifikaları, YÖK Veri Analizi Okulu modülleri ve daha fazlası. Tümü Sertifikalar bölümünde.' },
      { keys: ['yetenek', 'teknoloji', 'stack', 'bildigin', 'programlama', 'yazilim'], answer: 'Öne çıkan teknolojiler: HTML, CSS, JavaScript, TypeScript, Next.js, Tailwind CSS, C#, Python, SQL/MSSQL, Flutter, Figma, Adobe Photoshop/Illustrator, Blender ve Gemini gibi yapay zekâ araçları.' },
      { keys: ['hizmet', 'ne yapabilir', 'neler yapiyor', 'freelance', 'danisman'], answer: 'Hizmetler: Front-End geliştirme, UI/UX tasarım, grafik tasarım, içerik stratejisi, BT danışmanlığı, WordPress sistemleri, bilgisayar bilimi eğitimi, içerik üretimi, sosyal medya yönetimi, 3D baskı ve tarama, fotoğrafçılık, e-ticaret ve dijital pazarlama.' },
      { keys: ['cv', 'ozgecmis'], answer: 'CV’ye ana sayfadaki “CV” butonundan ulaşabilirsin; PDF yeni sekmede açılır.' },
      { keys: ['iletisim', 'eposta', 'email', 'mail', 'ulas', 'linkedin', 'github', 'behance', 'telefon', 'sosyal'], answer: 'Berke’ye berkemertozturk1997@gmail.com adresinden ulaşabilirsin. LinkedIn, GitHub ve Behance bağlantıları da sitede ve İletişim bölümünde yer alıyor.' },
      { keys: ['ucret', 'fiyat', 'maas', 'kac para', 'butce'], answer: 'Ücret bilgisi sitede yer almıyor; iş birliği ve teklifler için berkemertozturk1997@gmail.com adresine yazabilirsin.' },
      { keys: ['tesekkur', 'sagol', 'eyvallah'], answer: 'Ne demek! Başka bir sorun olursa buradayım.' },
      { keys: ['merhaba', 'selam', 'hey', 'kimsin', 'nesin', 'nasilsin'], answer: CHAT_GREETING }
    ];

    function normalizeTr(text) {
      var map = { 'ı': 'i', 'ş': 's', 'ğ': 'g', 'ü': 'u', 'ö': 'o', 'ç': 'c', 'â': 'a', 'î': 'i', 'û': 'u' };
      return String(text || '')
        .toLocaleLowerCase('tr')
        .replace(/[ışğüöçâîû]/g, function (ch) { return map[ch] || ch; })
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function localAnswer(question) {
      var q = normalizeTr(question);
      for (var i = 0; i < CHAT_KB.length; i++) {
        var entry = CHAT_KB[i];
        for (var j = 0; j < entry.keys.length; j++) {
          if (q.indexOf(entry.keys[j]) !== -1) return entry.answer;
        }
      }
      return 'Bu konuda sitede bir bilgi bulamadım. Eğitim, deneyim, projeler, yetenekler ya da iletişim hakkında sorabilirsin; dilersen berkemertozturk1997@gmail.com adresine yazabilirsin.';
    }

    function scrollChatToEnd() {
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function appendChatMessage(role, text, meta) {
      var bubble = document.createElement('div');
      bubble.className = 'chat-msg ' + (role === 'user' ? 'is-user' : 'is-bot');
      bubble.textContent = text;
      if (meta) {
        var metaEl = document.createElement('span');
        metaEl.className = 'chat-msg-meta';
        metaEl.textContent = meta;
        bubble.appendChild(metaEl);
      }
      chatMessages.appendChild(bubble);
      scrollChatToEnd();
      return bubble;
    }

    function showChatTyping() {
      var typing = document.createElement('div');
      typing.className = 'chat-typing';
      typing.setAttribute('role', 'status');
      typing.setAttribute('aria-label', 'Asistan yazıyor');
      typing.innerHTML = '<span></span><span></span><span></span>';
      chatMessages.appendChild(typing);
      scrollChatToEnd();
      return typing;
    }

    function setChatBusy(busy) {
      chatBusy = busy;
      if (chatSend) chatSend.disabled = busy;
      chatMessages.setAttribute('aria-busy', String(busy));
      chatForm.classList.toggle('is-busy', busy);
    }

    function askGemini(message) {
      // Yerel dosya önizlemesinde /api/chat bulunmaz; gereksiz ağ isteği yapma
      if (window.location.protocol === 'file:' || typeof fetch !== 'function') {
        return Promise.resolve({ reply: localAnswer(message), source: 'local' });
      }

      var payload = JSON.stringify({
        message: message,
        history: chatHistory.slice(0, -1).slice(-CHAT_MAX_HISTORY)
      });
      var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = controller ? window.setTimeout(function () { controller.abort(); }, 26000) : null;

      return fetch(chatEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        signal: controller ? controller.signal : undefined
      })
        .then(function (response) {
          return response.json().catch(function () { return null; }).then(function (data) {
            if (response.ok && data && typeof data.reply === 'string' && data.reply.trim()) {
              return { reply: data.reply.trim(), source: 'gemini' };
            }
            throw new Error('chat_request_failed');
          });
        })
        .catch(function () {
          // Ağ hatası, zaman aşımı, yapılandırma eksikliği veya kota/limit → yerel yanıt
          return { reply: localAnswer(message), source: 'local' };
        })
        .then(function (result) {
          if (timer) window.clearTimeout(timer);
          return result;
        });
    }

    function sendChatMessage(rawText) {
      var text = String(rawText || '').trim();
      if (!text || chatBusy) return;
      if (text.length > 800) text = text.slice(0, 800);

      appendChatMessage('user', text);
      chatHistory.push({ role: 'user', text: text });
      setChatBusy(true);
      var typing = showChatTyping();

      askGemini(text).then(function (result) {
        if (typing.parentNode) typing.parentNode.removeChild(typing);
        appendChatMessage('bot', result.reply, result.source === 'local' ? CHAT_LOCAL_META : null);
        chatHistory.push({ role: 'assistant', text: result.reply });
        if (chatHistory.length > CHAT_MAX_HISTORY * 2) {
          chatHistory = chatHistory.slice(-CHAT_MAX_HISTORY * 2);
        }
        setChatBusy(false);
      });
    }

    function openChat() {
      chatPanel.hidden = false;
      chatLauncher.setAttribute('aria-expanded', 'true');
      chatLauncher.setAttribute('aria-label', 'AI asistanı kapat');
      if (!chatGreeted) {
        chatGreeted = true;
        appendChatMessage('bot', CHAT_GREETING);
      }
      scrollChatToEnd();
      window.setTimeout(function () {
        if (chatInput) chatInput.focus();
      }, 60);
    }

    function closeChat() {
      if (chatPanel.hidden) return;
      chatPanel.hidden = true;
      chatLauncher.setAttribute('aria-expanded', 'false');
      chatLauncher.setAttribute('aria-label', 'AI asistana soru sor');
      chatLauncher.focus();
    }

    chatLauncher.addEventListener('click', function () {
      if (chatPanel.hidden) openChat();
      else closeChat();
    });

    if (chatClose) chatClose.addEventListener('click', closeChat);

    chatPanel.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        event.stopPropagation();
        closeChat();
      }
    });

    if (chatForm) {
      chatForm.addEventListener('submit', function (event) {
        event.preventDefault();
        if (chatBusy) return;
        var text = chatInput ? chatInput.value : '';
        if (!String(text).trim()) return;
        if (chatInput) chatInput.value = '';
        sendChatMessage(text);
      });
    }

    if (chatChips) {
      chatChips.addEventListener('click', function (event) {
        var chip = event.target.closest ? event.target.closest('.chat-chip') : null;
        if (!chip || chatBusy) return;
        sendChatMessage(chip.getAttribute('data-question') || chip.textContent);
      });
    }
  }

  // Sayfa içi geçişlerde açık diyalog varsa kapat (geri/ileri tuşu)
  window.addEventListener('popstate', function () {
    if (galleryLightbox) galleryLightbox.close();
    if (certLightbox) certLightbox.close();
    if (videoLightbox) videoLightbox.close();
  });
})();
