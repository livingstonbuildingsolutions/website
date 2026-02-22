/* ============================================
   Livingston Building Solutions — Main JS
   ============================================ */

(function () {
  'use strict';

  // ---- Mobile Nav Toggle ----
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('navLinks');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      toggle.classList.toggle('open');
    });
    // Close nav when clicking a link
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.classList.remove('open');
      });
    });
  }

  // ---- Project Data ----
  var projects = [
    { id: 1,  title: "Detached 2-Car Garage",       category: "garage",     image: "garage-01.jpg",     caption: "24x24 detached garage — Saline" },
    { id: 2,  title: "Attached Garage Build",        category: "garage",     image: "garage-02.jpg",     caption: "Attached heated garage — Tecumseh" },
    { id: 3,  title: "Master Suite Addition",        category: "addition",   image: "addition-01.jpg",   caption: "Master bedroom and bath addition — Ann Arbor" },
    { id: 4,  title: "Sunroom Addition",             category: "addition",   image: "addition-02.jpg",   caption: "Three-season sunroom — Dexter" },
    { id: 5,  title: "Composite Deck Build",         category: "deck",       image: "deck-01.jpg",       caption: "Trex composite deck with railing — Ypsilanti" },
    { id: 6,  title: "Cedar Deck &amp; Pergola",     category: "deck",       image: "deck-02.jpg",       caption: "Cedar deck with integrated pergola — Saline" },
    { id: 7,  title: "Full Roof Replacement",        category: "roof",       image: "roof-01.jpg",       caption: "Architectural shingle reroof — Adrian" },
    { id: 8,  title: "Standing Seam Metal Roof",     category: "roof",       image: "roof-02.jpg",       caption: "Standing seam metal on detached garage — Grass Lake" },
    { id: 9,  title: "Vinyl Siding Replacement",     category: "siding",     image: "siding-01.jpg",     caption: "Full siding, soffit, and fascia — Blissfield" },
    { id: 10, title: "Window Replacement Package",   category: "window",     image: "window-01.jpg",     caption: "15-window replacement — Milan" },
    { id: 11, title: "Retail Tenant Buildout",       category: "commercial", image: "commercial-01.jpg", caption: "Retail space buildout — downtown Adrian" },
    { id: 12, title: "Office Renovation",            category: "commercial", image: "commercial-02.jpg", caption: "Office suite renovation — Ann Arbor" }
  ];

  // ---- Render Gallery ----
  var galleryGrid = document.getElementById('galleryGrid');
  if (galleryGrid) {
    renderGallery('all');
  }

  function renderGallery(filter) {
    if (!galleryGrid) return;
    var filtered = filter === 'all' ? projects : projects.filter(function (p) { return p.category === filter; });
    galleryGrid.innerHTML = '';
    filtered.forEach(function (project, index) {
      var item = document.createElement('div');
      item.className = 'gallery-item';
      item.setAttribute('data-index', index);
      item.setAttribute('data-category', project.category);

      var imgSrc = 'assets/projects/' + project.image;
      var categoryLabel = project.category.charAt(0).toUpperCase() + project.category.slice(1);

      item.innerHTML =
        '<img src="' + imgSrc + '" alt="' + project.title + '" loading="lazy" ' +
        'onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';">' +
        '<div class="gallery-placeholder" style="display:none;position:absolute;inset:0;">' +
          '<div class="placeholder-icon">&#128247;</div>' +
          '<span>' + categoryLabel + '</span>' +
        '</div>' +
        '<div class="gallery-overlay">' +
          '<h4>' + project.title + '</h4>' +
          '<p>' + project.caption + '</p>' +
        '</div>';

      item.addEventListener('click', function () {
        openLightbox(index, filtered);
      });

      galleryGrid.appendChild(item);
    });
  }

  // ---- Gallery Filters ----
  var filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      renderGallery(btn.getAttribute('data-filter'));
    });
  });

  // ---- Lightbox ----
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxCaption = document.getElementById('lightboxCaption');
  var lightboxClose = document.getElementById('lightboxClose');
  var lightboxPrev = document.getElementById('lightboxPrev');
  var lightboxNext = document.getElementById('lightboxNext');
  var currentIndex = 0;
  var currentSet = [];

  function openLightbox(index, set) {
    currentSet = set;
    currentIndex = index;
    showLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function showLightboxImage() {
    if (!currentSet.length) return;
    var project = currentSet[currentIndex];
    lightboxImg.src = 'assets/projects/' + project.image;
    lightboxImg.alt = project.title;
    lightboxCaption.textContent = project.title + ' — ' + project.caption;

    // Handle missing images in lightbox
    lightboxImg.onerror = function () {
      lightboxImg.src = '';
      lightboxImg.alt = 'Photo coming soon';
      lightboxCaption.textContent = project.title + ' — Photo coming soon';
    };
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', function () {
    currentIndex = (currentIndex - 1 + currentSet.length) % currentSet.length;
    showLightboxImage();
  });
  if (lightboxNext) lightboxNext.addEventListener('click', function () {
    currentIndex = (currentIndex + 1) % currentSet.length;
    showLightboxImage();
  });

  // Close lightbox on backdrop click
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Keyboard nav
  document.addEventListener('keydown', function (e) {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft' && lightboxPrev) lightboxPrev.click();
    if (e.key === 'ArrowRight' && lightboxNext) lightboxNext.click();
  });

  // ---- Smooth scroll for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

})();
