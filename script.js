// Paste your deployed Google Apps Script Web App URL here to send leads to Gmail & Google Sheets:
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxg5qkJumIe4G-d0F7UwxqpgWeDDdx9c2A_cGuRRf8fovuzJeoXPIfW5j3LGnLCmRs1aQ/exec';

const SPACES_DATA = {
  entrance: {
    image: 'assets/images/gallery/lawn-13.jpeg',
    alt: 'Crimson drape and white lattice floral entrance gate at Gaurishankar Celebrations',
    badge: 'Real Venue Setup',
    kicker: 'Grand Arrival · Welcome Courtyard',
    title: 'Crimson Drape & Jaali Entrance Gate',
    description:
      'A regal welcome archway dressed in deep crimson drapes, illuminated white lattice jaali panels, golden pillars, and fresh floral garlands over a patterned grand entrance carpet.',
    features: [
      'Warm overhead spotlights and hanging lanterns along the red drape backdrop',
      'Carved golden pillars and floral urn arrangements for guest photo welcomes',
      'Direct carpeted pathway leading into the main celebration corridor'
    ]
  },
  stage: {
    image: 'assets/images/gallery/lawn-08.jpeg',
    alt: 'Night outdoor floral wedding stage with crimson backdrop and golden urns',
    badge: 'Real Venue Setup',
    kicker: 'Reception · Varmala Stage',
    title: 'Grand Floral Reception Stage',
    description:
      'A signature wide floral dome arch framing a lush crimson rose backdrop, overhead chandelier, golden floral urns, and patterned red carpet approach designed for evening receptions.',
    features: [
      'Full floral arch canopy with suspended crystal chandelier centerpiece',
      'Elevated stage deck with perimeter lighting for clear guest visibility',
      'Seamless approach carpet connecting the lawn seating to the couple stage'
    ]
  },
  walkway: {
    image: 'assets/images/gallery/lawn-10.jpeg',
    alt: 'Illuminated lotus canopy columns lining the grand floral lawn aisle',
    badge: 'Real Venue Setup',
    kicker: 'Grand Aisle · Lawn Promenade',
    title: 'Illuminated Canopy Lawn Aisle',
    description:
      'Sculpted glowing canopy pillars line the central patterned walkway across the open-air lawn, creating a memorable couple entry and welcoming arrival route.',
    features: [
      'Symmetrical illuminated tree-style canopy columns along both sides',
      'Lush manicured hedges and ambient lantern accents framing the aisle',
      'Spacious lawn guest seating arranged directly beside the grand walkway'
    ]
  },
  corridor: {
    image: 'assets/images/gallery/lawn-12.jpeg',
    alt: 'Draped crimson silk corridor with crystal chandeliers and floral pedestals',
    badge: 'Real Venue Setup',
    kicker: 'Covered Passage · Banquet Wing',
    title: 'Crimson Chandelier Corridor',
    description:
      'Step inside a richly draped crimson silk gallery illuminated by crystal chandeliers and warm floral urn pedestals — ideal for sheltered entries and pre-function photos.',
    features: [
      'Full ceiling-to-floor pleated crimson draping with warm chandelier lighting',
      'Floral urn displays and plush patterned carpeting underfoot',
      'Weather-protected transition linking the entrance courtyard and banquet area'
    ]
  },
  sangeet: {
    image: 'assets/images/gallery/lawn-04.jpeg',
    alt: 'Covered Sangeet truss pavilion with string lights and dance floor',
    badge: 'Real Venue Setup',
    kicker: 'Sangeet · Dance & Performances',
    title: 'Sangeet Truss & Dance Arena',
    description:
      'A spacious covered celebration pavilion equipped with overhead stage truss lighting, warm string bulb canopies, and an expansive floor built for energetic Sangeet nights.',
    features: [
      'Overhead lighting rig ready for dynamic Sangeet and DJ performances',
      'Draped high ceiling with cascading fairy lights across the gathering area',
      'Ample standing and seating room for family choreography and celebrations'
    ]
  },
  lounge: {
    image: 'assets/images/gallery/lawn-20.jpeg',
    alt: 'Royal red-draped garden gazebo lounge with white sofas on the lawn',
    badge: 'Real Venue Setup',
    kicker: 'Lawn Lounge · VIP & Family Seating',
    title: 'VIP Lawn Gazebo & Sofa Lounges',
    description:
      'Comfortable white cushioned sofa clusters and royal red-draped garden gazebos tucked right along the lush grass lawn, giving elders and guests relaxed conversation corners.',
    features: [
      'Red-draped gazebo canopy with greenery ceiling and starry backdrop lights',
      'Cushioned white sofa sets arranged beside the open-air lawn greenery',
      'Ideal for intimate rituals, family lounge comfort, or VIP hospitality'
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Hero Collage Photo Slideshow
  const initHeroSlideshow = (cardId, slides, intervalMs, initialDelayMs) => {
    const card = document.getElementById(cardId);
    if (!card || !slides.length) return;

    const layers = Array.from(card.querySelectorAll('.collage-img'));
    const kickerEl = card.querySelector('figcaption small');
    const titleEl = card.querySelector('figcaption span');
    if (layers.length < 2) return;

    let currentIdx = 0;
    let activeLayer = 0;
    let timerId = null;

    // Preload all slideshow images so swaps are instantaneous
    slides.forEach((s) => {
      const preload = new Image();
      preload.src = s.src;
    });

    const showSlide = (nextIdx) => {
      currentIdx = (nextIdx + slides.length) % slides.length;
      const slide = slides[currentIdx];
      const nextLayer = activeLayer === 0 ? 1 : 0;
      const incoming = layers[nextLayer];
      const outgoing = layers[activeLayer];

      const commitSwap = () => {
        incoming.alt = slide.alt;
        incoming.classList.add('is-active');
        outgoing.classList.remove('is-active');
        activeLayer = nextLayer;
        if (kickerEl) kickerEl.textContent = slide.kicker;
        if (titleEl) titleEl.textContent = slide.title;
      };

      if (incoming.getAttribute('src') === slide.src && incoming.complete) {
        commitSwap();
      } else {
        incoming.onload = () => {
          incoming.onload = null;
          commitSwap();
        };
        incoming.src = slide.src;
        if (incoming.complete) {
          incoming.onload = null;
          commitSwap();
        }
      }
    };

    const startCycle = () => {
      stopCycle();
      timerId = setInterval(() => showSlide(currentIdx + 1), intervalMs);
    };

    const stopCycle = () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    };

    card.addEventListener('click', () => {
      showSlide(currentIdx + 1);
      startCycle();
    });

    setTimeout(() => {
      startCycle();
    }, initialDelayMs);
  };

  initHeroSlideshow(
    'hero-card-main',
    [
      {
        src: 'assets/images/gallery/lawn-13.jpeg',
        alt: 'Gaurishankar Celebrations crimson drape and white lattice floral entrance gate',
        kicker: 'Signature Arrival',
        title: 'Crimson Drape & Jaali Gate'
      },
      {
        src: 'assets/images/gallery/lawn-10.jpeg',
        alt: 'Illuminated lotus canopy columns lining the grand floral lawn aisle',
        kicker: 'Grand Entry',
        title: 'Illuminated Canopy Aisle'
      },
      {
        src: 'assets/images/gallery/lawn-12.jpeg',
        alt: 'Draped crimson silk corridor with crystal chandeliers and floral pedestals',
        kicker: 'Welcome Passage',
        title: 'Crimson Chandelier Corridor'
      },
      {
        src: 'assets/images/gallery/lawn-15.jpeg',
        alt: 'Side view of crimson drape gate with golden pillars and spotlighting',
        kicker: 'Evening Courtyard',
        title: 'Golden Pillars & Uplighting'
      },
      {
        src: 'assets/images/gallery/lawn-14.jpeg',
        alt: 'Symmetrical glowing pillar walkway leading toward the main stage',
        kicker: 'Lawn Promenade',
        title: 'Glowing Pillar Walkway'
      }
    ],
    2800,
    0
  );

  initHeroSlideshow(
    'hero-card-inset',
    [
      {
        src: 'assets/images/gallery/lawn-08.jpeg',
        alt: 'Gaurishankar Celebrations grand outdoor floral wedding stage at night',
        kicker: 'Main Stage',
        title: 'Floral Reception Arch'
      },
      {
        src: 'assets/images/gallery/lawn-04.jpeg',
        alt: 'Covered Sangeet truss pavilion with string lights and dance floor',
        kicker: 'Sangeet Arena',
        title: 'Covered Truss Pavilion'
      },
      {
        src: 'assets/images/gallery/lawn-20.jpeg',
        alt: 'Royal red-draped garden gazebo lounge with white sofas on the lawn',
        kicker: 'VIP Seating',
        title: 'Red-Draped Lawn Gazebo'
      },
      {
        src: 'assets/images/gallery/lawn-16.jpeg',
        alt: 'White cushioned lounge sofas beside the manicured evening lawn',
        kicker: 'Garden Lounge',
        title: 'Evening Sofa Seating'
      },
      {
        src: 'assets/images/gallery/lawn-11.jpeg',
        alt: 'Red rose floral backdrop wall with illuminated LOVE installation',
        kicker: 'Photo Spot',
        title: 'Floral Garden Backdrop'
      }
    ],
    2800,
    1400
  );

  // Set footer year
  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  // Sticky header & floating dock scroll state
  const header = document.getElementById('site-header');
  const floatingDock = document.getElementById('floating-dock');
  const syncScrollUI = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 40);
    if (floatingDock) {
      if (y > 520) floatingDock.removeAttribute('hidden');
      else floatingDock.setAttribute('hidden', '');
    }
  };
  syncScrollUI();
  window.addEventListener('scroll', syncScrollUI, { passive: true });

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Mobile drawer toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const closeMobileDrawer = () => {
    if (!mobileDrawer || !mobileToggle) return;
    mobileDrawer.setAttribute('hidden', '');
    mobileToggle.setAttribute('aria-expanded', 'false');
  };

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = !mobileDrawer.hasAttribute('hidden');
      if (isOpen) {
        closeMobileDrawer();
      } else {
        mobileDrawer.removeAttribute('hidden');
        mobileToggle.setAttribute('aria-expanded', 'true');
      }
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileDrawer.hasAttribute('hidden')) {
        closeMobileDrawer();
      }
    });
  }

  // Venue Spaces Tabs + Auto-Cycle
  const spaceTabs = Array.from(document.querySelectorAll('.space-tab'));
  const spaceImg = document.getElementById('space-img');
  const spaceBadge = document.getElementById('space-badge');
  const spaceKicker = document.getElementById('space-kicker');
  const spaceTitle = document.getElementById('space-title');
  const spaceDesc = document.getElementById('space-desc');
  const spaceFeatures = document.getElementById('space-features');

  let activeSpaceIndex = 0;
  let spaceTimerId = null;

  const activateSpaceTab = (index) => {
    if (!spaceTabs.length) return;
    activeSpaceIndex = (index + spaceTabs.length) % spaceTabs.length;
    const tab = spaceTabs[activeSpaceIndex];
    const key = tab.dataset.space;
    const item = SPACES_DATA[key];
    if (!item) return;

    spaceTabs.forEach((t) => {
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');

    spaceImg.src = item.image;
    spaceImg.alt = item.alt;
    spaceBadge.textContent = item.badge;
    spaceKicker.textContent = item.kicker;
    spaceTitle.textContent = item.title;
    spaceDesc.textContent = item.description;
    spaceFeatures.innerHTML = item.features.map((f) => `<li>${f}</li>`).join('');
  };

  const startSpaceCycle = () => {
    if (spaceTimerId) clearInterval(spaceTimerId);
    if (spaceTabs.length > 1) {
      spaceTimerId = setInterval(() => activateSpaceTab(activeSpaceIndex + 1), 4500);
    }
  };

  spaceTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      activateSpaceTab(idx);
      startSpaceCycle();
    });
  });

  startSpaceCycle();

  // Gallery Filter + Curated Expand Toggle
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const toggleGalleryBtn = document.getElementById('toggle-gallery-btn');
  const galleryExpandWrap = document.getElementById('gallery-expand-wrap');
  let isExpandedAll = false;
  let currentFilter = 'all';

  const applyGalleryVisibility = () => {
    galleryItems.forEach((card) => {
      const matchesFilter = currentFilter === 'all' || card.dataset.category === currentFilter;
      const isExtra = card.classList.contains('gallery-extra');
      const collapsed = currentFilter === 'all' && !isExpandedAll && isExtra;

      card.classList.toggle('is-hidden', !matchesFilter);
      card.classList.toggle('is-collapsed', collapsed);
    });

    if (galleryExpandWrap && toggleGalleryBtn) {
      if (currentFilter === 'all') {
        galleryExpandWrap.style.display = '';
        toggleGalleryBtn.textContent = isExpandedAll
          ? 'Show Featured 8 Photos'
          : 'View All 20 Venue Photos (+12 More)';
      } else {
        galleryExpandWrap.style.display = 'none';
      }
    }
  };

  applyGalleryVisibility();

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      applyGalleryVisibility();
    });
  });

  if (toggleGalleryBtn) {
    toggleGalleryBtn.addEventListener('click', () => {
      isExpandedAll = !isExpandedAll;
      applyGalleryVisibility();
    });
  }

  // Gallery Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  let activeLightboxIndex = 0;

  const getVisibleGalleryItems = () =>
    galleryItems.filter(
      (item) => !item.classList.contains('is-hidden') && !item.classList.contains('is-collapsed')
    );

  const showLightboxAt = (index) => {
    const visible = getVisibleGalleryItems();
    if (!visible.length) return;
    activeLightboxIndex = (index + visible.length) % visible.length;
    const target = visible[activeLightboxIndex];
    const img = target.querySelector('img');
    const title = target.querySelector('figcaption span')?.textContent || '';
    const sub = target.querySelector('figcaption small')?.textContent || '';
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = sub ? `${title} — ${sub}` : title;
    if (lightboxCounter) {
      lightboxCounter.textContent = `${activeLightboxIndex + 1} / ${visible.length}`;
    }
  };

  const openLightbox = (clickedItem) => {
    const visible = getVisibleGalleryItems();
    const index = visible.indexOf(clickedItem);
    showLightboxAt(index >= 0 ? index : 0);
    lightbox.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.setAttribute('hidden', '');
    document.body.style.overflow = '';
  };

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => openLightbox(item));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(item);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => showLightboxAt(activeLightboxIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => showLightboxAt(activeLightboxIndex + 1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hasAttribute('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightboxAt(activeLightboxIndex - 1);
    if (e.key === 'ArrowRight') showLightboxAt(activeLightboxIndex + 1);
  });

  // Touch swipe navigation in Lightbox for mobile phones
  if (lightbox) {
    let touchStartX = 0;
    lightbox.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      'touchend',
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) {
          showLightboxAt(dx < 0 ? activeLightboxIndex + 1 : activeLightboxIndex - 1);
        }
      },
      { passive: true }
    );
  }

  // Interactive Event Planner
  const plannerEvent = document.getElementById('planner-event');
  const plannerGuests = document.getElementById('planner-guests');
  const guestsOutput = document.getElementById('guests-output');
  const timingBtns = document.querySelectorAll('.pill-btn');
  const recTitle = document.getElementById('rec-title');
  const recCopy = document.getElementById('rec-copy');
  const recChecklist = document.getElementById('rec-checklist');

  let selectedTiming = 'Evening Twilight';

  const updateRecommendation = () => {
    const guests = Number(plannerGuests.value);
    const occasion = plannerEvent.value;
    guestsOutput.textContent = guests >= 1500 ? '1,500+ Guests' : `${guests} Guests`;

    const occasionLabels = {
      wedding: 'Wedding',
      reception: 'Reception',
      sangeet: 'Sangeet / Haldi & Mehendi',
      engagement: 'Engagement / Ring Ceremony',
      gathering: 'Family or Community Gathering'
    };

    let title = 'Grand Lawn + Covered Pavilion Combo';
    let copy = `Ideal for ${guests >= 1500 ? '1,500+' : guests} guests (${selectedTiming}): host your ${occasionLabels[occasion]} across the illuminated lawn aisle and floral mandap stage while utilizing the covered truss pavilion and crimson corridor for dining or shelter.`;
    let checks = [
      'Crimson jaali welcome gate + floral wedding mandap',
      'Covered dining pavilion + bridal & groom suites',
      'VIP lawn sofa lounges, guest parking & power backup'
    ];

    if (occasion === 'reception' || guests > 700) {
      title = 'Grand Twilight Reception Lawn & Floral Stage';
      copy = `Recommended for ${guests >= 1500 ? '1,500+' : guests} guests (${selectedTiming}): showcase the floral dome reception stage, illuminated canopy walkway, crimson arrival corridor, and spacious buffet lanes.`;
      checks = [
        'Grand crimson-drape welcome gate & illuminated pillar aisle',
        'Full floral reception arch stage & VIP lawn sofa lounges',
        'High-capacity dining layout and spacious guest parking'
      ];
    } else if (occasion === 'sangeet') {
      title = 'Covered Sangeet Truss Pavilion & Garden Courtyard';
      copy = `Great match for ${guests} guests (${selectedTiming}): celebrate inside our truss-lit Sangeet dance pavilion with ambient string lighting alongside the floral photo wall and garden seating.`;
      checks = [
        'Covered Sangeet stage with overhead truss & concert lighting',
        'Illuminated floral photo wall & courtyard seating clusters',
        'Room for DJ console, dhol welcome, and live snack counters'
      ];
    } else if (occasion === 'engagement' || (guests <= 350 && occasion === 'gathering')) {
      title = 'Crimson Chandelier Corridor & Covered Pavilion';
      copy = `Great match for ${guests} guests (${selectedTiming}): an intimate, weather-protected celebration using our draped chandelier corridor, red gazebo lounge, and covered dining pavilion.`;
      checks = [
        'Draped crimson entrance passage with chandelier lighting',
        'Covered seating, dining setup, and floral focal arch',
        'Private family suite and convenient Bhandara Road access'
      ];
    }

    recTitle.textContent = title;
    recCopy.textContent = copy;
    recChecklist.innerHTML = checks.map((c) => `<li>${c}</li>`).join('');
  };

  if (plannerEvent && plannerGuests) {
    plannerEvent.addEventListener('change', updateRecommendation);
    plannerGuests.addEventListener('input', updateRecommendation);

    timingBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        timingBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        selectedTiming = btn.dataset.timing || 'Evening Twilight';
        updateRecommendation();
      });
    });
    updateRecommendation();
  }

  // Celebration Package Cards -> Pre-fill Planner & Scroll to Inquiry
  document.querySelectorAll('.card-select-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const occ = btn.dataset.occasion;
      if (plannerEvent && occ) plannerEvent.value = occ;
      updateRecommendation();
      document.getElementById('inquire')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Booking / Venue Tour Inquiry Form
  const inquiryForm = document.getElementById('inquiry-form');
  const inquirySubmitBtn = document.getElementById('inquiry-submit-btn');
  const formError = document.getElementById('form-error');
  const inquiryResult = document.getElementById('inquiry-result');
  const resultTitle = document.getElementById('result-title');
  const resultSubtitle = document.getElementById('result-subtitle');
  const inquiryBrief = document.getElementById('inquiry-brief');
  const copyBriefBtn = document.getElementById('copy-brief-btn');
  const resetInquiryBtn = document.getElementById('reset-inquiry-btn');
  const eventDateInput = document.getElementById('event-date');

  if (eventDateInput) {
    const today = new Date().toISOString().split('T')[0];
    eventDateInput.min = today;
  }

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('guest-name').value.trim();
      const phone = document.getElementById('guest-phone').value.trim();
      const date = document.getElementById('event-date').value;
      const notes = document.getElementById('inquiry-notes').value.trim();

      if (!name || !phone || !date) {
        formError.textContent = 'Please enter your name, phone number, and preferred event date.';
        formError.removeAttribute('hidden');
        return;
      }

      formError.setAttribute('hidden', '');
      const occasionText = plannerEvent.options[plannerEvent.selectedIndex].text;
      const guestsText = guestsOutput.textContent;

      const payload = {
        name,
        phone,
        eventDate: date,
        occasion: occasionText,
        setting: '—',
        timing: selectedTiming,
        guests: guestsText,
        notes: notes || 'Requesting availability & venue walkthrough'
      };

      const briefLines = [
        'Venue Inquiry — Gaurishankar Celebrations (Tumsar, Mangli)',
        '--------------------------------------------------',
        `Host Name: ${name}`,
        `Contact: ${phone}`,
        `Preferred Date: ${date}`,
        `Occasion: ${occasionText}`,
        `Preferred Timing: ${selectedTiming}`,
        `Estimated Guests: ${guestsText}`,
        `Notes: ${payload.notes}`
      ];

      let sentToSheet = false;
      if (GOOGLE_SCRIPT_URL) {
        if (inquirySubmitBtn) {
          inquirySubmitBtn.disabled = true;
          inquirySubmitBtn.textContent = 'Sending Request...';
        }
        try {
          const response = await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            body: new URLSearchParams(payload)
          });
          if (response.ok || response.type === 'opaque') {
            sentToSheet = true;
          }
        } catch {
          try {
            await fetch(GOOGLE_SCRIPT_URL, {
              method: 'POST',
              mode: 'no-cors',
              body: new URLSearchParams(payload)
            });
            sentToSheet = true;
          } catch {
            sentToSheet = false;
          }
        } finally {
          if (inquirySubmitBtn) {
            inquirySubmitBtn.disabled = false;
            inquirySubmitBtn.textContent = 'Request Availability';
          }
        }
      }

      if (resultTitle && resultSubtitle) {
        if (sentToSheet) {
          resultTitle.textContent = 'Availability Request Sent!';
          resultSubtitle.textContent =
            'Your request has been sent to our venue team. You can also message us directly on Instagram.';
        } else {
          resultTitle.textContent = 'Inquiry Summary Ready';
          resultSubtitle.textContent =
            'Copy your formatted event brief below or send it directly on Instagram.';
        }
      }

      inquiryBrief.textContent = briefLines.join('\n');
      inquiryForm.setAttribute('hidden', '');
      inquiryResult.removeAttribute('hidden');
    });
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(inquiryBrief.textContent);
        copyBriefBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBriefBtn.textContent = 'Copy Inquiry Brief';
        }, 2000);
      } catch {
        copyBriefBtn.textContent = 'Select & Copy Above';
      }
    });
  }

  if (resetInquiryBtn) {
    resetInquiryBtn.addEventListener('click', () => {
      inquiryResult.setAttribute('hidden', '');
      inquiryForm.removeAttribute('hidden');
    });
  }
});
