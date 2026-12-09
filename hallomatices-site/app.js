/**
 * matices — creatividad y detalles.
 * Lógica Interactiva, Efecto Vapor & Dock Flotante (Inspirado en poulo.site)
 */

document.addEventListener('DOMContentLoaded', () => {

  // ========================================================
  // 1. ANIMACIÓN DE TÍTULO TIPO VAPOR (POULO.SITE VAPOR EFFECT)
  // ========================================================
  const vaporBox = document.getElementById('vaporBox');
  if (vaporBox) {
    let phrases = [
      'Personalisierte Kleidung',
      'Content für Social Media',
      'Kleidung mit deinem Logo',
      'Reels & Fotografie',
      'Merchandise für Events',
      'Design & Kataloge'
    ];

    // If i18n is available, fetch phrases for current language
    if (window.maticesI18n && typeof window.maticesI18n.getTranslation === 'function') {
      const i18nPhrases = window.maticesI18n.getTranslation('hero.phrases');
      if (Array.isArray(i18nPhrases) && i18nPhrases.length > 0) {
        phrases = i18nPhrases;
      }
    }

    let phraseIndex = 0;
    let vaporInterval = null;

    function renderVaporWord(phrase, isEntrance = true) {
      vaporBox.innerHTML = '';
      const words = phrase.split(' ');
      let charGlobalIndex = 0;

      words.forEach((w, wIdx) => {
        // Envoltura de palabra con white-space: nowrap para evitar que las palabras se corten
        const wordWrap = document.createElement('span');
        wordWrap.className = 'vapor-word-chunk';
        wordWrap.style.display = 'inline-block';
        wordWrap.style.whiteSpace = 'nowrap';

        const chars = w.split('');
        chars.forEach((char) => {
          const span = document.createElement('span');
          span.className = `vapor-char ${isEntrance ? 'vapor-in' : ''}`;
          span.textContent = char;

          // Retardo escalonado y dispersión pseudo-aleatoria de vapor
          const delay = charGlobalIndex * 24;
          const randomX = (Math.random() - 0.5) * 16;
          const randomY = (Math.random() * 12) + 6;

          span.style.animationDelay = `${delay}ms`;
          span.style.setProperty('--x', `${randomX}px`);
          span.style.setProperty('--y', `${randomY}px`);
          span.style.setProperty('--index', charGlobalIndex);

          wordWrap.appendChild(span);
          charGlobalIndex++;
        });

        vaporBox.appendChild(wordWrap);

        // Añadir espacio entre palabras si no es la última palabra
        if (wIdx < words.length - 1) {
          const spaceSpan = document.createElement('span');
          spaceSpan.className = 'vapor-space';
          spaceSpan.innerHTML = '&nbsp;';
          vaporBox.appendChild(spaceSpan);
        }
      });
    }

    function cycleVaporPhrase() {
      // 1. Salida con dispersión de vapor (vaporOut)
      const spans = vaporBox.querySelectorAll('.vapor-char');
      spans.forEach((span, index) => {
        span.classList.remove('vapor-in');
        span.classList.add('vapor-out');
        const delay = index * 18;
        const randomX = (Math.random() - 0.5) * 20;
        const randomY = -((Math.random() * 14) + 8);
        span.style.animationDelay = `${delay}ms`;
        span.style.setProperty('--x', `${randomX}px`);
        span.style.setProperty('--y', `${randomY}px`);
      });

      // 2. Transición hacia la siguiente palabra
      setTimeout(() => {
        phraseIndex = (phraseIndex + 1) % phrases.length;
        renderVaporWord(phrases[phraseIndex], true);
      }, 550);
    }

    // Inicializar primera frase con efecto vapor
    renderVaporWord(phrases[0], true);

    // Ciclar cada 3.8 segundos
    vaporInterval = setInterval(cycleVaporPhrase, 3800);

    // Expose updater for language changes
    window.maticesVapor = {
      updatePhrases: function(newPhrases) {
        if (Array.isArray(newPhrases) && newPhrases.length > 0) {
          phrases = newPhrases;
          phraseIndex = 0;
          renderVaporWord(phrases[0], true);
          if (vaporInterval) clearInterval(vaporInterval);
          vaporInterval = setInterval(cycleVaporPhrase, 3800);
        }
      }
    };
  }


  // ========================================================
  // 2. HERO MODELO EDITORIAL INTERACTIVO (CAMISETA ↔ BUSO / HOODIE)
  // Transición suave entre Camiseta y Buso al pasar el cursor o click + 3D Tilt
  // ========================================================
  const heroModelShowcase = document.getElementById('heroModelShowcase');
  if (heroModelShowcase) {
    const layerCamiseta = document.getElementById('layerCamiseta');
    const layerBuso = document.getElementById('layerBuso') || document.getElementById('layerPolo');

    const setBusoActive = (isBuso) => {
      if (isBuso) {
        heroModelShowcase.classList.add('is-buso');
        heroModelShowcase.classList.add('is-polo');
        if (layerBuso) layerBuso.setAttribute('aria-hidden', 'false');
        if (layerCamiseta) layerCamiseta.setAttribute('aria-hidden', 'true');
      } else {
        heroModelShowcase.classList.remove('is-buso');
        heroModelShowcase.classList.remove('is-polo');
        if (layerBuso) layerBuso.setAttribute('aria-hidden', 'true');
        if (layerCamiseta) layerCamiseta.setAttribute('aria-hidden', 'false');
      }
    };

    heroModelShowcase.addEventListener('mouseenter', () => setBusoActive(true));
    heroModelShowcase.addEventListener('mouseleave', () => setBusoActive(false));

    heroModelShowcase.addEventListener('click', () => {
      const isCurrently = heroModelShowcase.classList.contains('is-buso') || heroModelShowcase.classList.contains('is-polo');
      setBusoActive(!isCurrently);
    });

    // Efecto 3D sutil solo en dispositivos con cursor hover real
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      heroModelShowcase.addEventListener('mousemove', (e) => {
        const rect = heroModelShowcase.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const rotateX = -(y / rect.height) * 8;
        const rotateY = (x / rect.width) * 8;
        heroModelShowcase.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      });

      heroModelShowcase.addEventListener('mouseleave', () => {
        heroModelShowcase.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      });
    }
  }


  // ========================================================
  // 3. MICRO-SPECS ACORDEÓN DEL HERO (POULO SPECS)
  // ========================================================
  const specCards = document.querySelectorAll('.spec-acc-card');
  specCards.forEach(card => {
    card.addEventListener('click', () => {
      specCards.forEach(c => c.classList.remove('active'));
      card.classList.add('active');
    });
  });


  // ========================================================
  // 4. DOCK FLOTANTE & PREVIEW RAIL: NAVEGACIÓN ACTIVA & SCROLL SPY
  // ========================================================
  const dockItems = document.querySelectorAll('.dock-item');
  const previewRailItems = document.querySelectorAll('.preview-rail-item');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollY = window.pageYOffset;

    sections.forEach(sec => {
      const secTop = sec.offsetTop - 140;
      const secH = sec.offsetHeight;
      if (scrollY >= secTop && scrollY < secTop + secH) {
        currentId = sec.getAttribute('id');
      }
    });

    dockItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${currentId}`) {
        item.classList.add('active');
      }
    });

    previewRailItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('data-target') === currentId || item.getAttribute('href') === `#${currentId}`) {
        item.classList.add('active');
      }
    });
  });


  // ========================================================
  // 5. TRABAJOS MINIMALISTAS & GALERÍA MODAL INTERACTIVA (AWWWARDS STYLE)
  // ========================================================
  const portfolioData = {
    'somos-kirche': {
      title: 'Somos Kirche 🇨🇭',
      client: 'Somos Kirche Schweiz',
      category: 'Textildruck',
      badge: 'DTF TEXTIL SUISSE',
      serviceValue: 'Arbeitskleidung mit Logo',
      fullDesc: 'Produktion von hochwertigen Community-T-Shirts für die Gemeinschaft Somos Kirche in der Schweiz. Gefertigt aus 240 GSM schwerer gekämmter Baumwolle im modernen Boxy Streetwear-Schnitt. Der elastische Textil-DTF-Druck auf Brust und Rücken ist zertifiziert beständig gegen über 50 Waschgänge ohne Rissbildung.',
      specs: ['240 GSM Gekämmte Baumwolle', 'Schweizer Textil-DTF', '+50 Wäschen Beständigkeit', 'Boxy Streetwear Fit'],
      images: [
        { src: 'somos-kirche-tshirt-clean.jpg', caption: 'Somos Kirche Community T-Shirt — Brust- und Rückenprint' },
        { src: 'hero-blonde-camiseta.jpg', caption: 'Streetwear Oversize Schnitt am Model' },
        { src: 'tshirt-front-back-lilac.jpg', caption: 'Frente & Espalda Studio Mockup' }
      ]
    },
    'alpine-festival': {
      title: 'Alpine Festival Merch',
      client: 'Festival & Events Schweiz',
      category: 'Textildruck',
      badge: 'PREMIUM HOODIES',
      serviceValue: 'Event-Kleidung / Merchandising',
      fullDesc: 'Exklusive Capsule-Merchandise-Kollektion für Festival- und Eventbesucher in der Schweiz. Robuste 380 GSM Heavyweight Baumwolle mit gefütterter Kapuze, gerippten Bündchen und hochauflösendem Farbtransfer, fertig verpackt für den sofortigen Verkauf.',
      specs: ['380 GSM Heavyweight Fleece', 'Elastischer DTF-Druck', 'Einzeln gefaltet & verpackt', 'Festival Capsule Edition'],
      images: [
        { src: 'event-hoodie-clean-studio.jpg', caption: 'Event Hoodie Studioaufnahme mit Veredelung' },
        { src: 'hero-blonde-buso.jpg', caption: 'Buso con Capucha am Model' },
        { src: 'workwear-clean-studio.jpg', caption: 'Atelier Qualitätskontrolle vor dem Versand' }
      ]
    },
    'studio-alpine': {
      title: 'Studio Alpine Workwear',
      client: 'Atelier St. Gallen',
      category: 'Textildruck',
      badge: 'WORKWEAR & ATELIER',
      serviceValue: 'Arbeitskleidung mit Logo',
      fullDesc: 'Ausstattung für professionelle Teams mit extrem strapazierfähiger Arbeitskleidung. Jeder Druck hält täglichem Einsatz in Handwerk und Gastronomie sowie häufiger Industriewäsche stand, ohne seine Elastizität oder Brillanz zu verlieren.',
      specs: ['Industrietauglicher Textildruck', 'Reissfeste Mischgewebe', 'Logo Pocket + Rückenprint', 'Expressversand Schweiz'],
      images: [
        { src: 'workwear-clean-studio.jpg', caption: 'Studio Alpine Arbeitskleidung im Atelier' },
        { src: 'tshirt-front-back-black.jpg', caption: 'Workwear T-Shirt Schwarz Mockup' },
        { src: 'somos-kirche-tshirt-clean.jpg', caption: 'Textil-DTF Detailaufnahme' }
      ]
    },
    'reels-video': {
      title: 'Audiovisuelle Reels 9:16',
      client: 'Matices Content Lab',
      category: 'Content & Social',
      badge: '4K REELS & VIDEO',
      serviceValue: 'Reels & Fotografie für Social Media',
      fullDesc: 'Produktion von hochkonvertierendem Video-Content im vertikalen Format 9:16. Schnitte mit viralem Rhythmus, animierte Untertitel, sound design und zielgerichtetes Storytelling für signifikante organische Reichweite auf Instagram Reels und TikTok.',
      specs: ['Format 9:16 in 4K', 'Virale 3-Sekunden-Hooks', 'Animierte Untertitel', 'Trend-Audio Research'],
      images: [
        { src: 'sample-section.jpg', caption: 'Reels & Mobile Content Produktion Studio' },
        { src: 'social-feed-clean-studio.jpg', caption: 'Social Media Feed Integration' },
        { src: 'lookbook-catalog-clean-studio.jpg', caption: 'Lookbook & Visual Moodboard' }
      ]
    },
    'curated-lookbook': {
      title: 'Curated Forms Lookbook',
      client: 'Fashion Art Direction',
      category: 'Content & Social',
      badge: 'EDITORIAL LOOKBOOK',
      serviceValue: 'Grafikdesign & Kataloge',
      fullDesc: 'Konzeption und Gestaltung eleganter Verkaufsunterlagen, Lookbooks und Produktkataloge für Modemarken und Kollektionen. Einheitliche Schweizer Typografie, minimalistisches Raster und druckfertige Reinzeichnung für Digital und Print.',
      specs: ['Interaktives PDF & Print-ready', 'Minimalistische Schweizer Typo', 'Lookbook & Kollektionskatalog', 'Farbverbindliches Layout'],
      images: [
        { src: 'lookbook-catalog-clean-studio.jpg', caption: 'Curated Forms Editorial Katalog Aufschlag' },
        { src: 'sample-section.jpg', caption: 'Content Shooting & Moodboards' },
        { src: 'social-feed-clean-studio.jpg', caption: 'Social Media Story Adaptionen' }
      ]
    },
    'aesthetic-feed': {
      title: 'Aesthetic Notes Feed',
      client: 'Social Media Schweiz',
      category: 'Content & Social',
      badge: 'SOCIAL MEDIA MANAGEMENT',
      serviceValue: 'Komplette Social-Media-Betreuung',
      fullDesc: 'Komplettbetreuung deiner digitalen Markenpräsenz. Wir planen deinen Feed Wochen im Voraus, texten überzeugende Captions, terminieren Beiträge und analysieren Performance für stetiges Follower-Wachstum und echte Community-Bindung.',
      specs: ['Monatlicher Redaktionsplan', 'Community Management', 'Performance-Analyse', 'Storytelling & Reels'],
      images: [
        { src: 'social-feed-clean-studio.jpg', caption: 'Aesthetic Notes Feed & Story Grid' },
        { src: 'sample-section.jpg', caption: 'Content Recording Session' },
        { src: 'lookbook-catalog-clean-studio.jpg', caption: 'Corporate Design Guidelines' }
      ]
    }
  };

  // Filtrado de Trabajos
  const filterTabs = document.querySelectorAll('#portfolioFilter .tab-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-work-card, .portfolio-card');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.classList.remove('is-hidden');
          card.style.display = '';
        } else {
          card.classList.add('is-hidden');
          card.style.display = 'none';
        }
      });
    });
  });

  // Lógica de Galería Modal Minimalista
  const minimalGalleryModal = document.getElementById('minimalGalleryModal');
  const galleryBackdrop = document.getElementById('galleryBackdrop');
  const galleryCloseBtn = document.getElementById('galleryCloseBtn');
  const galleryPrevBtn = document.getElementById('galleryPrevBtn');
  const galleryNextBtn = document.getElementById('galleryNextBtn');
  const galleryMainImage = document.getElementById('galleryMainImage');
  const galleryImgCaption = document.getElementById('galleryImgCaption');
  const galleryProjectTitle = document.getElementById('galleryProjectTitle');
  const galleryCategoryPill = document.getElementById('galleryCategoryPill');
  const galleryCounter = document.getElementById('galleryCounter');
  const galleryFullDesc = document.getElementById('galleryFullDesc');
  const gallerySpecsChips = document.getElementById('gallerySpecsChips');
  const galleryDotsStrip = document.getElementById('galleryDotsStrip');
  const galleryInquireBtn = document.getElementById('galleryInquireBtn');

  let currentProject = null;
  let currentImageIndex = 0;

  const renderGallerySlide = (index) => {
    if (!currentProject || !currentProject.images.length) return;
    currentImageIndex = (index + currentProject.images.length) % currentProject.images.length;
    const currentImg = currentProject.images[currentImageIndex];

    if (galleryMainImage) {
      galleryMainImage.style.opacity = '0.3';
      galleryMainImage.src = currentImg.src;
      galleryMainImage.alt = currentImg.caption || currentProject.title;
      setTimeout(() => {
        galleryMainImage.style.opacity = '1';
      }, 80);
    }

    if (galleryImgCaption) {
      galleryImgCaption.textContent = currentImg.caption || '';
      galleryImgCaption.style.display = currentImg.caption ? 'block' : 'none';
    }

    if (galleryCounter) {
      const cur = String(currentImageIndex + 1).padStart(2, '0');
      const tot = String(currentProject.images.length).padStart(2, '0');
      galleryCounter.textContent = `${cur} / ${tot}`;
    }

    if (galleryDotsStrip) {
      const dots = galleryDotsStrip.querySelectorAll('.gallery-dot');
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentImageIndex);
      });
    }
  };

  const openGalleryModal = (projectId) => {
    const data = portfolioData[projectId];
    if (!data || !minimalGalleryModal) return;

    currentProject = data;
    currentImageIndex = 0;

    if (galleryProjectTitle) galleryProjectTitle.textContent = data.title;
    if (galleryCategoryPill) galleryCategoryPill.textContent = data.category;
    if (galleryFullDesc) galleryFullDesc.textContent = data.fullDesc;

    if (gallerySpecsChips) {
      gallerySpecsChips.innerHTML = '';
      data.specs.forEach(spec => {
        const chip = document.createElement('span');
        chip.className = 'gallery-spec-chip';
        chip.textContent = spec;
        gallerySpecsChips.appendChild(chip);
      });
    }

    if (galleryDotsStrip) {
      galleryDotsStrip.innerHTML = '';
      data.images.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `gallery-dot ${i === 0 ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Bild ${i + 1}`);
        dot.addEventListener('click', (e) => {
          e.stopPropagation();
          renderGallerySlide(i);
        });
        galleryDotsStrip.appendChild(dot);
      });
    }

    renderGallerySlide(0);

    minimalGalleryModal.classList.add('is-open');
    minimalGalleryModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeGalleryModal = () => {
    if (!minimalGalleryModal) return;
    minimalGalleryModal.classList.remove('is-open');
    minimalGalleryModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    currentProject = null;
  };

  // Event Listeners para abrir la galería al hacer clic en cualquier tarjeta
  document.querySelectorAll('.portfolio-work-card').forEach(card => {
    card.addEventListener('click', () => {
      const projectId = card.getAttribute('data-project-id');
      if (projectId) openGalleryModal(projectId);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const projectId = card.getAttribute('data-project-id');
        if (projectId) openGalleryModal(projectId);
      }
    });
  });

  if (galleryCloseBtn) galleryCloseBtn.addEventListener('click', closeGalleryModal);
  if (galleryBackdrop) galleryBackdrop.addEventListener('click', closeGalleryModal);

  if (galleryPrevBtn) {
    galleryPrevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      renderGallerySlide(currentImageIndex - 1);
    });
  }

  if (galleryNextBtn) {
    galleryNextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      renderGallerySlide(currentImageIndex + 1);
    });
  }

  // Soporte de deslizamiento táctil (Swipe) para smartphones en la galería
  let touchStartX = 0;
  let touchEndX = 0;
  const photoFrame = document.querySelector('.futuristic-photo-frame');
  if (photoFrame) {
    photoFrame.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    photoFrame.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchEndX - touchStartX;
      if (Math.abs(diff) > 40) {
        if (diff < 0) {
          renderGallerySlide(currentImageIndex + 1);
        } else {
          renderGallerySlide(currentImageIndex - 1);
        }
      }
    }, { passive: true });
  }

  if (galleryInquireBtn) {
    galleryInquireBtn.addEventListener('click', () => {
      const service = currentProject ? currentProject.serviceValue : '';
      closeGalleryModal();
      if (service && typeof selectServiceInForm === 'function') {
        selectServiceInForm(service);
      } else {
        const contactSec = document.getElementById('contacto');
        if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Soporte de Teclado (Escape para cerrar, flechas para navegar)
  document.addEventListener('keydown', (e) => {
    if (!minimalGalleryModal || !minimalGalleryModal.classList.contains('is-open')) return;

    if (e.key === 'Escape') {
      closeGalleryModal();
    } else if (e.key === 'ArrowLeft') {
      renderGallerySlide(currentImageIndex - 1);
    } else if (e.key === 'ArrowRight') {
      renderGallerySlide(currentImageIndex + 1);
    }
  });


  // ========================================================
  // 6. FORMULARIO CORTO DE CONTACTO & WHATSAPP DIRECTO
  // ========================================================
  const contactForm = document.getElementById('maticesContactForm');
  const successToast = document.getElementById('formSuccessToast');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('userName').value.trim();
      const phone = document.getElementById('userWhatsApp').value.trim();
      const service = document.getElementById('serviceCategorySelect').value;
      const notes = document.getElementById('userNotes').value.trim();
      
      const mockupLogo = document.getElementById('attachedLogoName') ? document.getElementById('attachedLogoName').value : 'Kein Logo';
      const mockupDetails = document.getElementById('attachedMockupDetails') ? document.getElementById('attachedMockupDetails').value : '';

      if (successToast) {
        successToast.classList.remove('hidden');
        successToast.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      // 1. Envío AJAX asíncrono a hallomatices@gmail.com vía FormSubmit
      fetch('https://formsubmit.co/ajax/hallomatices@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `Neue Anfrage / Quote Request: ${name} (${service}) - matices`,
          name: name,
          phone: phone,
          service: service,
          notes: notes,
          mockup_logo: mockupLogo,
          mockup_details: mockupDetails,
          _template: 'table'
        })
      }).catch(err => {
        console.warn('FormSubmit background notification:', err);
      });

      // 2. Mensaje estructurado para WhatsApp según idioma activo (+41 76 705 95 34)
      const waConfig = (window.maticesI18n && typeof window.maticesI18n.getWaMessageConfig === 'function')
        ? window.maticesI18n.getWaMessageConfig()
        : {
            greeting: "Hallo matices! Ich möchte eine Offerte anfragen:",
            name_label: "Name / Firma",
            phone_label: "Telefon",
            service_label: "Dienstleistung",
            details_label: "Was wir brauchen",
            loc_footer: "Standort: St. Gallen, Schweiz 🇨🇭",
            closing: "Ich freue mich auf eure Rückmeldung!"
          };

      const mockupMsg = mockupLogo && mockupLogo !== 'Kein Logo'
        ? `\n• Mockup Simulator: ${mockupLogo} (${mockupDetails})\n`
        : '';

      const waText = encodeURIComponent(
        `${waConfig.greeting}\n\n` +
        `• ${waConfig.name_label}: ${name}\n` +
        `• ${waConfig.phone_label}: ${phone}\n` +
        `• ${waConfig.service_label}: ${service}\n` +
        `• ${waConfig.details_label}: ${notes}` +
        mockupMsg + '\n' +
        `${waConfig.loc_footer}\n` +
        `${waConfig.closing}`
      );

      setTimeout(() => {
        window.open(`https://wa.me/41767059534?text=${waText}`, '_blank');
      }, 600);

      contactForm.reset();
    });
  }

  // ========================================================
  // 7. DESPLIEGUE TÁCTIL / CLICK DE REDES SOCIALES EN HEADER
  // ========================================================
  const brandSocialBtn = document.getElementById('brandSocialBtn');
  if (brandSocialBtn) {
    brandSocialBtn.addEventListener('click', (e) => {
      // Si el click fue en un enlace de red social individual, permitir la acción
      if (e.target.closest('.social-icon-btn')) {
        return;
      }
      brandSocialBtn.classList.toggle('is-open');
    });

    document.addEventListener('click', (e) => {
      if (!brandSocialBtn.contains(e.target)) {
        brandSocialBtn.classList.remove('is-open');
      }
    });
  }

  // ========================================================
  // 8. SIMULADOR DUAL DE CAMISETA EN FONDO MATICES
  // ========================================================
  const simStageContainer = document.getElementById('simStageContainer');
  const simDualImg = document.getElementById('simDualImg');
  const simZoneFront = document.getElementById('simZoneFront');
  const simZoneBack = document.getElementById('simZoneBack');
  const simLogoFront = document.getElementById('simLogoFront');
  const simLogoBack = document.getElementById('simLogoBack');
  const simLogoFrontImg = document.getElementById('simLogoFrontImg');
  const simLogoBackImg = document.getElementById('simLogoBackImg');
  const simFileInput = document.getElementById('simFileInput');
  const simUploadTriggerBtn = document.getElementById('simUploadTriggerBtn');
  const simQuickUploadBtn = document.getElementById('simQuickUploadBtn');
  const simResetBtn = document.getElementById('simResetBtn');
  const simSizeSlider = document.getElementById('simSizeSlider');
  const simSizeVal = document.getElementById('simSizeVal');
  const simPresetBtns = document.querySelectorAll('.sim-preset-btn');
  const simSwatches = document.querySelectorAll('.sim-swatch');
  const simStatusText = document.getElementById('simStatusText');
  const attachedLogoName = document.getElementById('attachedLogoName');
  const attachedMockupDetails = document.getElementById('attachedMockupDetails');

  if (simZoneFront && simZoneBack) {
    let currentLogoName = 'Demo-Logo';
    let currentColor = 'Weiss';
    let currentDesignPreset = 'Streetwear (Pocket + Rücken)';
    let activeZone = 'front'; // 'front' or 'back'

    function updateDetailsInput() {
      if (attachedMockupDetails) {
        attachedMockupDetails.value = `Design: ${currentDesignPreset}, Farbe: ${currentColor}, Grösse: ${simSizeSlider ? simSizeSlider.value : 50}%`;
      }
      if (attachedLogoName) {
        attachedLogoName.value = currentLogoName;
      }
    }

    // A. Subida de Archivo (PNG / SVG / JPG)
    function handleFile(file) {
      if (!file || !file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        if (simLogoFrontImg) simLogoFrontImg.src = e.target.result;
        if (simLogoBackImg) simLogoBackImg.src = e.target.result;
        currentLogoName = file.name;
        if (simStatusText) {
          simStatusText.textContent = `✓ Logo "${file.name}" ist platziert!`;
        }
        updateDetailsInput();
      };
      reader.readAsDataURL(file);
    }

    if (simUploadTriggerBtn && simFileInput) {
      simUploadTriggerBtn.addEventListener('click', () => simFileInput.click());
    }
    if (simQuickUploadBtn && simFileInput) {
      simQuickUploadBtn.addEventListener('click', () => simFileInput.click());
    }
    if (simFileInput) {
      simFileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          handleFile(e.target.files[0]);
        }
      });
    }

    // Drag & Drop de archivo directo sobre el contenedor
    if (simStageContainer) {
      ['dragenter', 'dragover'].forEach(eventName => {
        simStageContainer.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          simStageContainer.classList.add('file-drag-over');
        });
      });
      ['dragleave', 'drop'].forEach(eventName => {
        simStageContainer.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          simStageContainer.classList.remove('file-drag-over');
        });
      });
      simStageContainer.addEventListener('drop', (e) => {
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
          handleFile(e.dataTransfer.files[0]);
        }
      });
    }

    // B. Arrastre / Drag interactivo para cada logo en su zona correspondiente
    function makeLogoDraggable(logoEl, zoneEl, zoneName) {
      if (!logoEl || !zoneEl) return;
      let isDragging = false;

      function move(clientX, clientY) {
        const rect = zoneEl.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        let pctX = ((clientX - rect.left) / rect.width) * 100;
        let pctY = ((clientY - rect.top) / rect.height) * 100;

        pctX = Math.max(10, Math.min(90, pctX));
        pctY = Math.max(10, Math.min(90, pctY));

        logoEl.style.left = `${pctX.toFixed(1)}%`;
        logoEl.style.top = `${pctY.toFixed(1)}%`;
        activeZone = zoneName;

        simPresetBtns.forEach(b => b.classList.remove('active'));
        currentDesignPreset = `Individuell (${zoneName}: X ${pctX.toFixed(0)}%, Y ${pctY.toFixed(0)}%)`;
        updateDetailsInput();
      }

      logoEl.addEventListener('mousedown', (e) => {
        isDragging = true;
        logoEl.classList.add('is-dragging');
        activeZone = zoneName;
        e.preventDefault();
      });

      document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        move(e.clientX, e.clientY);
      });

      document.addEventListener('mouseup', () => {
        if (isDragging) {
          isDragging = false;
          logoEl.classList.remove('is-dragging');
        }
      });

      // Touch (evitar scroll de pagina mientras se arrastra el logo)
      logoEl.addEventListener('touchstart', (e) => {
        isDragging = true;
        logoEl.classList.add('is-dragging');
        activeZone = zoneName;
        if (e.cancelable) e.preventDefault();
      }, { passive: false });

      document.addEventListener('touchmove', (e) => {
        if (!isDragging || !e.touches || !e.touches[0]) return;
        if (e.cancelable) e.preventDefault();
        move(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: false });

      document.addEventListener('touchend', () => {
        if (isDragging) {
          isDragging = false;
          logoEl.classList.remove('is-dragging');
        }
      });
    }

    makeLogoDraggable(simLogoFront, simZoneFront, 'Frente');
    makeLogoDraggable(simLogoBack, simZoneBack, 'Espalda');

    // C. Posiciones y Diseños Preestablecidos
    simPresetBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        simPresetBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const pos = btn.getAttribute('data-pos');

        if (pos === 'streetwear') {
          // Preset Streetwear: Pocket Front + Big Back (como en la foto de referencia)
          if (simLogoFront) {
            simLogoFront.classList.remove('is-hidden');
            simLogoFront.style.left = '68%';
            simLogoFront.style.top = '30%';
            simLogoFront.style.width = '26%';
          }
          if (simLogoBack) {
            simLogoBack.classList.remove('is-hidden');
            simLogoBack.style.left = '50%';
            simLogoBack.style.top = '48%';
            simLogoBack.style.width = '62%';
          }
          if (simSizeVal) simSizeVal.textContent = 'Streetwear Ratio';
          currentDesignPreset = 'Streetwear (Pocket + Rücken)';
        } else if (pos === 'pocket') {
          if (simLogoFront) {
            simLogoFront.classList.remove('is-hidden');
            simLogoFront.style.left = '68%';
            simLogoFront.style.top = '30%';
            simLogoFront.style.width = '28%';
          }
          if (simLogoBack) simLogoBack.classList.add('is-hidden');
          if (simSizeVal) simSizeVal.textContent = 'Pocket 28%';
          currentDesignPreset = 'Nur Pocket Links';
        } else if (pos === 'front-center') {
          if (simLogoFront) {
            simLogoFront.classList.remove('is-hidden');
            simLogoFront.style.left = '50%';
            simLogoFront.style.top = '42%';
            simLogoFront.style.width = '48%';
          }
          if (simLogoBack) simLogoBack.classList.add('is-hidden');
          if (simSizeVal) simSizeVal.textContent = 'Brust Mitte 48%';
          currentDesignPreset = 'Brust Mitte';
        } else if (pos === 'back-big') {
          if (simLogoFront) simLogoFront.classList.add('is-hidden');
          if (simLogoBack) {
            simLogoBack.classList.remove('is-hidden');
            simLogoBack.style.left = '50%';
            simLogoBack.style.top = '48%';
            simLogoBack.style.width = '68%';
          }
          if (simSizeVal) simSizeVal.textContent = 'Rücken 68%';
          currentDesignPreset = 'Grosser Rückenprint';
        }
        updateDetailsInput();
      });
    });

    // D. Control de Tamaño (Slider)
    if (simSizeSlider) {
      simSizeSlider.addEventListener('input', (e) => {
        const val = e.target.value;
        if (activeZone === 'back' && simLogoBack) {
          simLogoBack.style.width = `${val}%`;
        } else if (simLogoFront) {
          simLogoFront.style.width = `${val}%`;
        }
        if (simSizeVal) simSizeVal.textContent = `${val}%`;
        updateDetailsInput();
      });
    }

    // E. Paleta de Colores de Prenda (Fondo Matices)
    simSwatches.forEach(swatch => {
      swatch.addEventListener('click', () => {
        simSwatches.forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
        const colorKey = swatch.getAttribute('data-color');
        
        if (simDualImg) {
          if (colorKey === 'black') {
            simDualImg.src = 'tshirt-front-back-black.jpg';
            currentColor = 'Schwarz / Black';
          } else {
            simDualImg.src = 'tshirt-front-back-lilac.jpg';
            currentColor = 'Weiss / White';
          }
        }
        updateDetailsInput();
      });
    });

    // F. Botón de Reset
    if (simResetBtn) {
      simResetBtn.addEventListener('click', () => {
        if (simLogoFrontImg) simLogoFrontImg.src = 'tshirt-artwork.svg';
        if (simLogoBackImg) simLogoBackImg.src = 'tshirt-artwork.svg';
        currentLogoName = 'Demo-Logo';
        currentColor = 'Weiss / White';
        currentDesignPreset = 'Streetwear (Pocket + Rücken)';
        activeZone = 'front';

        if (simDualImg) simDualImg.src = 'tshirt-front-back-lilac.jpg';

        if (simLogoFront) {
          simLogoFront.classList.remove('is-hidden');
          simLogoFront.style.left = '68%';
          simLogoFront.style.top = '30%';
          simLogoFront.style.width = '26%';
        }
        if (simLogoBack) {
          simLogoBack.classList.remove('is-hidden');
          simLogoBack.style.left = '50%';
          simLogoBack.style.top = '48%';
          simLogoBack.style.width = '62%';
        }

        if (simSizeSlider) simSizeSlider.value = 50;
        if (simSizeVal) simSizeVal.textContent = 'Streetwear Ratio';

        simPresetBtns.forEach(b => b.classList.remove('active'));
        const streetwearBtn = document.querySelector('.sim-preset-btn[data-pos="streetwear"]');
        if (streetwearBtn) streetwearBtn.classList.add('active');

        simSwatches.forEach(s => s.classList.remove('active'));
        const whiteSwatch = document.querySelector('.sim-swatch[data-color="white"]');
        if (whiteSwatch) whiteSwatch.classList.add('active');

        if (simStatusText) {
          simStatusText.textContent = (window.maticesI18n && typeof window.maticesI18n.getTranslation === 'function')
            ? (window.maticesI18n.getTranslation('sim.ready_chip') || 'Dein Mockup (Vorder- und Rückseite) ist aktiv')
            : 'Dein Mockup (Vorder- und Rückseite) ist aktiv';
        }
        updateDetailsInput();
      });
    }

    updateDetailsInput();
  }

});

// Función global para preseleccionar servicio y scrollear al formulario
window.selectServiceInForm = function(serviceName) {
  const select = document.getElementById('serviceCategorySelect');
  if (select) {
    for (let i = 0; i < select.options.length; i++) {
      if (select.options[i].value === serviceName || select.options[i].text.includes(serviceName)) {
        select.selectedIndex = i;
        break;
      }
    }
  }

  const contactSec = document.getElementById('contacto');
  if (contactSec) {
    contactSec.scrollIntoView({ behavior: 'smooth' });
  }
};
