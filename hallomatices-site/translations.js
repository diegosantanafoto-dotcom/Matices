/**
 * matices — Translations & Multi-Language Engine
 * Unterstützte Sprachen: Deutsch (DE) & English (EN) [mit Spanisch (ES) Fallback]
 */

const translations = {
  de: {
    meta: {
      title: "matices — Textildruck, Kleidung & Social Media Content | St. Gallen 🇨🇭",
      desc: "matices: Personalisierte Kleidung und Social-Media-Content in St. Gallen, Schweiz. Hochwertiger DTF-Textildruck, Reels, Fotografie und Social-Media-Betreuung."
    },
    nav: {
      home: "Start",
      apparel: "Textildruck",
      content: "Content & Social",
      works: "Arbeiten",
      contact: "Kontakt",
      cta: "Offerte anfragen",
      location: "St. Gallen"
    },
    rail: {
      home: "Start",
      apparel: "Textildruck",
      content: "Content & Social",
      works: "Arbeiten",
      contact: "Kontakt"
    },
    hero: {
      phrases: [
        "Personalisierte Kleidung",
        "Content für Social Media",
        "Kleidung mit deinem Logo",
        "Reels & Fotografie",
        "Merchandise für Events",
        "Design & Kataloge"
      ],
      lead: "Wir drucken dein Logo auf hochwertige Kleidung für dein Team oder Event. Wir produzieren Reels, Fotos, Kataloge und Designs und betreuen deine Social-Media-Kanäle.",
      cta_apparel: "Kleidung mit meinem Logo",
      cta_content: "Ich brauche Content",
      chip1: "Gekämmte Baumwolle 240-380 GSM",
      chip2: "DTF · Stickerei (Bordado) · Vinilo Textil",
      chip3: "9:16 Video & Social Media",
      tshirt_pill: "Cursor bewegen zum Personalisieren",
      badge_camiseta: "01 // T-SHIRT OVERSIZE",
      badge_buso: "02 // HOODIE / BUSO MIT KAPUZE",
      badge_polo: "02 // POLO SHIRT PREMIUM",
      switch_pill: "T-Shirt ↔ Hoodie · Hover zum Wechseln"
    },
    apparel: {
      kicker: "// 01. TEXTILDRUCK & KLEIDUNG",
      tag: "DTF · STICKEREI · VINILO TEXTIL",
      title: "Personalisierte Kleidung.",
      lead: "Wir personalisieren Kleidung mit 3 professionellen Veredelungstechniken in Schweizer Spitzenqualität: DTF (Direct to Film), edle Stickerei (Bordado) und randscharfe Textilfolie / Vinilo:",
      tech_dtf_title: "DTF (Direct to Film)",
      tech_dtf_desc: "Fotorealistische Farbverläufe, ultraelastisch & +50 Wäschen",
      tech_embroidery_title: "Stickerei (Bordado)",
      tech_embroidery_desc: "Edle 3D-Garnveredelung & maximale Langlebigkeit",
      tech_vinyl_title: "Vinilo Textil (Flexfolie)",
      tech_vinyl_desc: "Intensive Deckkraft & randscharfe Vektorlogos",
      card1: {
        tag_num: "01",
        tag_expand: "// TEAMS & UNTERNEHMEN",
        badge: "INDUSTRIELLE QUALITÄT",
        title: "Arbeitskleidung mit deinem Logo",
        subtitle: "T-Shirts, Hoodies, Polos & Schürzen für dein Team",
        desc: "Strapazierfähige Arbeitskleidung für Werkstätten, Ateliers, Cafés, Gastronomie und Unternehmen. Gefertigt für den täglichen Einsatz mit Textildruck, der häufigem Waschen standhält ohne Form oder Farbe zu verlieren.",
        spec1: "• Gekämmte Baumwolle & schwere Stoffe von 240 bis 380 GSM",
        spec2: "• Veredelung nach Wahl: DTF, edle Stickerei (Bordado) oder Vinilo Textil",
        spec3: "• Staffelpreise von Kleinmengen bis zu Grossbestellungen",
        btn: "Offerte anfragen"
      },
      card2: {
        tag_num: "02",
        tag_expand: "// EVENTS & LAUNCHES",
        badge: "PREMIUM MERCHANDISE",
        title: "Kleidung für Events",
        subtitle: "Launches, Festivals, Communities, Kirchen & Merch",
        desc: "Exklusive Capsule-Kollektionen für Events, Konferenzen, Festivals, Gemeinden, Kirchen und Modemarken. Moderne Oversize- und Boxy-Schnitte, hochwertige Veredelung und verkaufsfertige Lieferung.",
        spec1: "• Ab 1 Einzelstück bis zu Grossauflagen",
        spec2: "• 3 Techniken verfügbar: DTF-Druck, Stickerei & Textil-Vinilo",
        spec3: "• Einzeln gefaltet und verpackt – direkt eventbereit",
        btn: "Offerte anfragen"
      }
    },
    content: {
      kicker: "// 02. CONTENT & SOCIAL MEDIA",
      tag: "DIGITAL & MEDIA",
      title: "Content und Social Media.",
      lead: "Wir erstellen den visuellen Content, den deine Marke braucht, um auf Instagram und TikTok aufzufallen und Kunden zu gewinnen:",
      card1: {
        tag_num: "01",
        tag_expand: "// REELS & FOTOS",
        badge: "FORMAT 9:16 4K",
        title: "Reels und Fotos",
        subtitle: "Vertikales Video mit viralem Rhythmus & Produktfotos",
        desc: "Dynamische Videos mit starken Hooks in den ersten 3 Sekunden, Trend-Audios, animierten Untertiteln und professionellem Color Grading. Dazu Produkt- und Lifestyle-Shootings für deinen Feed.",
        spec1: "• Virale Hooks für den Algorithmus",
        spec2: "• Hochauflösende Fotos für den Feed",
        btn: "Offerte anfragen"
      },
      card2: {
        tag_num: "02",
        tag_expand: "// DESIGN & BRANDING",
        badge: "ART DIRECTION",
        title: "Design und Kataloge",
        subtitle: "Visuelle Identität, Lookbooks & Verkaufsunterlagen",
        desc: "Gestaltung von digitalen und gedruckten Katalogen für deine Kollektionen, Lookbooks, Produktdatenblätter, Logo-Anpassungen für Textildruck und Werbemittel.",
        spec1: "• Digital- und Druckformate",
        spec2: "• Interaktive PDF-Lookbooks",
        btn: "Offerte anfragen"
      },
      card3: {
        tag_num: "03",
        tag_expand: "// SOCIAL MEDIA",
        badge: "MONATSPLÄNE",
        title: "Social Media Betreuung",
        subtitle: "Laufende Strategie, Publishing & Community",
        desc: "Wir übernehmen deine digitale Präsenz Monat für Monat: Content-Planung, überzeugende Texte, terminierte Veröffentlichungen, interaktive Stories und Performance-Analyse.",
        spec1: "• Fester Monatsplan",
        spec2: "• Maximale Zeitersparnis für dein Business",
        btn: "Offerte anfragen"
      }
    },
    works: {
      kicker: "// 03. PROJEKTE & PORTFOLIO",
      tag: "MADE IN SWITZERLAND",
      title: "Arbeiten.",
      lead: "Entdecke reale Kundenprojekte in zwei Kernbereichen: Textildruck und Audiovisueller Content:",
      tab_all: "Alle Arbeiten",
      tab_apparel: "Textildruck",
      tab_content: "Content & Social",
      by: "by",
      view_gallery: "Galerie ansehen",
      inquire_project: "Offerte für dieses Projekt anfragen",
      close: "Schliessen",
      card1: {
        tag_num: "KLEIDUNG",
        tag_expand: "// HIGHLIGHT-PROJEKT",
        badge: "DTF TEXTIL SUISSE",
        client: "Somos Kirche 🇨🇭",
        service_tag: "Offizielle Community-Shirts",
        title: "T-Shirts für Somos Kirche",
        desc: "Produktion von T-Shirts aus schwerer gekämmter Baumwolle für die Gemeinschaft Somos Kirche in der Schweiz. Elastischer, weicher Textil-DTF-Druck auf Brust und Rücken mit garantierter Waschbeständigkeit von über 50 Wäschen.",
        spec1: "• Weicher Thermotransfer",
        spec2: "• Community-Auflage mit Einzelverpackung",
        spec3: "• 240 GSM Baumwolle im Boxy Cut"
      },
      card2: {
        tag_num: "CONTENT",
        tag_expand: "// HIGHLIGHT-PROJEKT",
        badge: "VÍDEO 9:16 & FOTOGRAFIE",
        client: "Content-Produktion",
        service_tag: "9:16 Vertikales Video & Feed-Ästhetik",
        title: "Audiovisuelle Einblicke & Social Media",
        desc: "Art Direction und audiovisuelle Produktion für Schweizer Marken und Creators. Dynamische Reels mit 3-Sekunden-Hooks, redaktionelle Produktfotos für den Feed und hochkonvertierende Werbemittel.",
        spec1: "• Format 9:16 in 4K",
        spec2: "• Art Direction & Lookbook",
        spec3: "• Strategische Feed-Planung"
      }
    },
    sim: {
      kicker: "✨ LIVE DTF SIMULATOR",
      live_text: "Frente & Espalda",
      title: "Platziere dein Logo auf der Kleidung",
      desc: "Lade dein Logo (PNG / SVG) hoch und bewege es frei auf der Vorder- und Rückseite:",
      drag_hint: "Ziehen",
      drag_chest: "Brust",
      drag_back: "Rücken",
      tag_front: "FRENTE",
      tag_back: "ESPALDA",
      change_logo: "Logo ändern",
      upload_btn: "📁 Eigenes Logo hochladen (PNG / SVG)",
      reset_title: "Zurücksetzen",
      pos_label: "Position & Design:",
      pos_streetwear: "Streetwear (Pocket + Rücken)",
      pos_pocket: "Nur Pocket Links",
      pos_front_center: "Brust Mitte",
      pos_back_big: "Grosser Rückenprint",
      size_label: "Logo-Grösse:",
      color_label: "Farbe der Kleidung:",
      ready_chip: "Dein Mockup (Vorder- und Rückseite) ist aktiv"
    },
    contact: {
      kicker: "KONTAKT & ATELIER IN DER SCHWEIZ",
      title: "Kontakt.",
      subtitle: "Standort St. Gallen 🇨🇭. Wir versenden personalisierte Kleidung mit deinem Logo in die ganze Schweiz und koordinieren Videoproduktion sowie Social-Media-Betreuung.",
      chip_loc_title: "Standort:",
      chip_loc_text: "St. Gallen, Schweiz 🇨🇭",
      chip_loc_note: "* Schneller Versand in alle Schweizer Kantone",
      chip_wa_title: "Direktes WhatsApp:",
      chip_wa_note: "Schnelle Antwort & unverbindliche Beratung",
      chip_time_title: "Schneller Service:",
      chip_time_text: "Offerte innerhalb von 24h",
      chip_time_note: "Beratung zu Textilien, Mustern und Content-Strategie",
      direct_wa: "Direkt via WhatsApp schreiben",
      form_title: "Offerte anfordern",
      form_subtitle: "Erzähl uns von deinem Projekt und erhalte ein transparentes Angebot.",
      field_name_label: "Dein Name oder Firma *",
      field_name_ph: "z. B. Laura Schmidt / Studio Alpine",
      field_phone_label: "WhatsApp oder Telefon (Schweiz) *",
      field_phone_ph: "z. B. 078 123 45 67",
      field_service_label: "Was brauchst du? *",
      opt_placeholder: "Dienstleistung wählen...",
      opt_1: "Arbeitskleidung mit Logo",
      opt_2: "Event-Kleidung / Merchandising",
      opt_3: "Reels & Fotografie für Social Media",
      opt_4: "Grafikdesign & Kataloge",
      opt_5: "Komplette Social-Media-Betreuung",
      opt_6: "Kombi-Paket: Kleidung + Video-Content",
      field_notes_label: "Projektdetails (optional)",
      field_notes_ph: "Ungefähre Stückzahl, Art des Events oder gewünschter Content...",
      submit_btn: "Anfrage via WhatsApp & E-Mail senden →",
      trust_note: "🔒 Unverbindlich · Antwort innerhalb von 24 Arbeitsstunden.",
      toast_text: "¡Anfrage an hallomatices@gmail.com gesendet! WhatsApp wird mit deinen Projektdetails geöffnet..."
    },
    quickbar: {
      tag: "DIREKTANFRAGE",
      text: "Kleidung für dein Team oder Content für Social Media? Hier anfragen"
    },
    footer: {
      slogan: "Kreativität und Details.",
      desc: "Atelier spezialisiert auf personalisierte Kleidung mit deinem Logo und Content-Erstellung für Social Media in St. Gallen, Schweiz.",
      rights: "© 2026 matices. Alle Rechte vorbehalten.",
      col1_title: "Textildruck",
      col1_l1: "Arbeitskleidung mit Logo",
      col1_l2: "Kleidung für Events & Merch",
      col1_l3: "Oversize Hoodies",
      col1_l4: "Tote Bags & DTF Caps",
      col2_title: "Content & Social",
      col2_l1: "Reels & Fotos (9:16)",
      col2_l2: "Design & Lookbooks",
      col2_l3: "Monatliche Betreuung",
      col2_l4: "Portfolio & Arbeiten",
      col3_title: "Standort",
      col3_note: "* Beratung und Versand in die ganze Schweiz"
    },
    wa_message: {
      greeting: "Hallo matices! Ich möchte eine Offerte anfragen:",
      name_label: "Name / Firma",
      phone_label: "Telefon",
      service_label: "Dienstleistung",
      details_label: "Was wir brauchen",
      loc_footer: "Standort: St. Gallen, Schweiz 🇨🇭",
      closing: "Ich freue mich auf Ihre Rückmeldung!"
    }
  },
  en: {
    meta: {
      title: "matices — Custom Apparel, Branding & Social Media Content | St. Gallen 🇨🇭",
      desc: "matices: Custom branded apparel and social media content in St. Gallen, Switzerland. Premium DTF textile printing, reels, photography, and social management."
    },
    nav: {
      home: "Home",
      apparel: "Custom Apparel",
      content: "Content & Social",
      works: "Works",
      contact: "Contact",
      cta: "Request Quote",
      location: "St. Gallen"
    },
    rail: {
      home: "Home",
      apparel: "Custom Apparel",
      content: "Content & Social",
      works: "Works",
      contact: "Contact"
    },
    hero: {
      phrases: [
        "Custom Apparel",
        "Social Media Content",
        "Clothing with your Logo",
        "Reels & Photography",
        "Event Merch",
        "Design & Lookbooks"
      ],
      lead: "We print your logo on premium apparel for your team or event. We produce reels, photos, catalogs, and designs, and manage your social media channels.",
      cta_apparel: "Apparel with my logo",
      cta_content: "I need content",
      chip1: "Combed Cotton 240-380 GSM",
      chip2: "DTF · Embroidery · Textile Vinyl",
      chip3: "9:16 Video & Social Media",
      tshirt_pill: "Hover to customize",
      badge_camiseta: "01 // OVERSIZED T-SHIRT",
      badge_buso: "02 // HOODIE SWEATSHIRT",
      badge_polo: "02 // PREMIUM POLO SHIRT",
      switch_pill: "T-Shirt ↔ Hoodie · Hover to switch"
    },
    apparel: {
      kicker: "// 01. CUSTOM APPAREL",
      tag: "DTF · EMBROIDERY · TEXTILE VINYL",
      title: "Custom Apparel.",
      lead: "We customize apparel with 3 professional Swiss-quality techniques: DTF (Direct to Film), premium Embroidery (Bordado), and razor-sharp Textile Vinyl (Flexfolie):",
      tech_dtf_title: "DTF (Direct to Film)",
      tech_dtf_desc: "Photorealistic gradients, ultra-flexible & 50+ washes",
      tech_embroidery_title: "Embroidery (Bordado)",
      tech_embroidery_desc: "Textured 3D thread finish & maximum durability",
      tech_vinyl_title: "Textile Vinyl (Flexfolie)",
      tech_vinyl_desc: "Bold solid colors & razor-sharp vector logos",
      card1: {
        tag_num: "01",
        tag_expand: "// TEAMS & COMPANIES",
        badge: "INDUSTRIAL DURABILITY",
        title: "Workwear with your logo",
        subtitle: "T-Shirts, Hoodies, Polos & Aprons for your Team",
        desc: "Durable corporate apparel for workshops, studios, cafés, gastronomy, and businesses. Crafted for daily wear with heat transfers that endure frequent washing without fading or peeling.",
        spec1: "• Combed cotton & heavy blends from 240 to 380 GSM",
        spec2: "• Choice of technique: DTF, premium Embroidery, or Textile Vinyl",
        spec3: "• Tiered pricing from single pieces to bulk orders",
        btn: "Request quote"
      },
      card2: {
        tag_num: "02",
        tag_expand: "// EVENTS & RELEASES",
        badge: "BESPOKE MERCHANDISE",
        title: "Apparel for events",
        subtitle: "Product Launches, Festivals, Communities, Churches & Merch",
        desc: "Exclusive capsule runs for events, conferences, festivals, communities, churches, and clothing brands. Modern boxy silhouettes, signature finishes, ready for distribution.",
        spec1: "• From a single 1-off sample to high-volume production",
        spec2: "• 3 techniques available: DTF print, Embroidery & Textile Vinyl",
        spec3: "• Individual folding and packaging ready for distribution",
        btn: "Request quote"
      }
    },
    content: {
      kicker: "// 02. CONTENT & SOCIAL MEDIA",
      tag: "DIGITAL & MEDIA",
      title: "Content & Social Media.",
      lead: "We create the visual content your brand needs to stand out, engage, and convert on Instagram and TikTok:",
      card1: {
        tag_num: "01",
        tag_expand: "// REELS & PHOTOS",
        badge: "9:16 4K FORMAT",
        title: "Reels & Photography",
        subtitle: "Vertical Video with Viral Pacing & Product Photography",
        desc: "Dynamic videos engineered with 3-second hook intros, trending audio, animated captions, and pro color grading. Paired with product and lifestyle shoots for your feed.",
        spec1: "• Viral hooks optimized for algorithm",
        spec2: "• High-res editorial photos for feed",
        btn: "Request quote"
      },
      card2: {
        tag_num: "02",
        tag_expand: "// DESIGN & BRANDING",
        badge: "ART DIRECTION",
        title: "Design & Lookbooks",
        subtitle: "Visual Identity, Lookbooks & Marketing Collateral",
        desc: "Design of digital and print lookbooks for your apparel collections, editorial layouts, technical tech-packs, logo adaptation for printing, and commercial banners.",
        spec1: "• Digital & print-ready formats",
        spec2: "• Interactive PDF lookbooks",
        btn: "Request quote"
      },
      card3: {
        tag_num: "03",
        tag_expand: "// SOCIAL MEDIA",
        badge: "MONTHLY PLANS",
        title: "Social Media Management",
        subtitle: "Ongoing Strategy, Scheduling & Community Growth",
        desc: "We handle your digital presence month by month: monthly content calendar planning, compelling copywriting, scheduled posting, interactive stories, and analytics.",
        spec1: "• Closed monthly calendar",
        spec2: "• Save valuable time for your business",
        btn: "Request quote"
      }
    },
    works: {
      kicker: "// 03. CASE STUDIES & PORTFOLIO",
      tag: "MADE IN SWITZERLAND",
      title: "Works.",
      lead: "Explore real client projects in two areas: Custom apparel and Audiovisual content:",
      tab_all: "All Projects",
      tab_apparel: "Custom Apparel",
      tab_content: "Content & Social",
      by: "by",
      view_gallery: "View Gallery",
      inquire_project: "Inquire About This Project",
      close: "Close",
      card1: {
        tag_num: "APPAREL",
        tag_expand: "// FEATURED CASE",
        badge: "DTF TEXTILE SUISSE",
        client: "Somos Kirche 🇨🇭",
        service_tag: "Official Community Apparel",
        title: "Somos Kirche Community T-Shirts",
        desc: "High-density combed cotton t-shirt production for the Somos Kirche community in Switzerland. Ultra-flexible, soft-touch DTF textile prints on chest and back with vivid color accuracy and 50+ wash durability.",
        spec1: "• Ultra-soft thermal transfer",
        spec2: "• Community batch with polybags",
        spec3: "• 240 GSM boxy cut cotton"
      },
      card2: {
        tag_num: "CONTENT",
        tag_expand: "// FEATURED CASE",
        badge: "9:16 VIDEO & PHOTOGRAPHY",
        client: "Content Production",
        service_tag: "9:16 Vertical Video & Aesthetic Feed",
        title: "Audiovisual Showcase & Social Media",
        desc: "Art direction and audiovisual production for brands and creators in Switzerland. High-energy Reels with 3-second viral hooks, editorial product photography for Instagram feeds, and high-conversion assets.",
        spec1: "• 9:16 4K vertical format",
        spec2: "• Art direction & lookbook",
        spec3: "• Strategic feed curation"
      }
    },
    sim: {
      kicker: "✨ LIVE DTF SIMULATOR",
      live_text: "Front & Back",
      title: "Place your logo on the apparel",
      desc: "Upload your logo (PNG / SVG) and position it freely on the front and back:",
      drag_hint: "Drag",
      drag_chest: "Chest",
      drag_back: "Back",
      tag_front: "FRONT",
      tag_back: "BACK",
      change_logo: "Change logo",
      upload_btn: "📁 Upload your logo (PNG / SVG)",
      reset_title: "Reset",
      pos_label: "Position & Design:",
      pos_streetwear: "Streetwear (Pocket + Back)",
      pos_pocket: "Left Pocket Only",
      pos_front_center: "Chest Center",
      pos_back_big: "Large Back Print",
      size_label: "Logo Size:",
      color_label: "Garment Color:",
      ready_chip: "Your mockup (front and back) is active"
    },
    contact: {
      kicker: "CONTACT & ATELIER IN SWITZERLAND",
      title: "Contact.",
      subtitle: "Based in St. Gallen 🇨🇭. We ship custom branded apparel across all of Switzerland and provide audiovisual production and social media management.",
      chip_loc_title: "Location:",
      chip_loc_text: "St. Gallen, Switzerland 🇨🇭",
      chip_loc_note: "* Fast delivery to all Swiss cantons",
      chip_wa_title: "Direct WhatsApp:",
      chip_wa_note: "Fast response & free advice without obligation",
      chip_time_title: "Fast Turnaround:",
      chip_time_text: "Quotes within 24 hours",
      chip_time_note: "Consulting on fabrics, samples, and content strategy",
      direct_wa: "Chat via Direct WhatsApp",
      form_title: "Request a Quote",
      form_subtitle: "Tell us about your project and we'll send a clear estimate.",
      field_name_label: "Your Name or Company *",
      field_name_ph: "e.g. Laura Schmidt / Studio Alpine",
      field_phone_label: "WhatsApp or Phone (Switzerland) *",
      field_phone_ph: "e.g. 078 123 45 67",
      field_service_label: "What do you need? *",
      opt_placeholder: "Select a service...",
      opt_1: "Workwear with my logo",
      opt_2: "Event apparel / Merchandising",
      opt_3: "Reels & photography for social",
      opt_4: "Graphic design & lookbooks",
      opt_5: "Full social media management",
      opt_6: "Combo pack: Apparel + Audiovisual content",
      field_notes_label: "Project Details (optional)",
      field_notes_ph: "Approximate number of pieces, type of event, or what content you need...",
      submit_btn: "Send inquiry via WhatsApp & Email →",
      trust_note: "🔒 No obligation · Reply within 24 business hours.",
      toast_text: "Inquiry sent to hallomatices@gmail.com! WhatsApp is opening with your project details..."
    },
    quickbar: {
      tag: "DIRECT INQUIRY",
      text: "Apparel for your team or social media content? Click here to inquire"
    },
    footer: {
      slogan: "Creativity and details.",
      desc: "Studio specialized in custom branded apparel and social media content creation in St. Gallen, Switzerland.",
      rights: "© 2026 matices. All rights reserved.",
      col1_title: "Custom Apparel",
      col1_l1: "Workwear with logo",
      col1_l2: "Event apparel & merch",
      col1_l3: "Oversize hoodies",
      col1_l4: "Tote bags & DTF caps",
      col2_title: "Content & Social",
      col2_l1: "Reels & photos (9:16)",
      col2_l2: "Fashion lookbooks & design",
      col2_l3: "Monthly management",
      col2_l4: "Portfolio & cases",
      col3_title: "Location",
      col3_note: "* Consultation and shipping across Switzerland"
    },
    wa_message: {
      greeting: "Hello matices! I'd like to request a quote:",
      name_label: "Name / Company",
      phone_label: "Phone",
      service_label: "Service",
      details_label: "Project details",
      loc_footer: "Location: St. Gallen, Switzerland 🇨🇭",
      closing: "Looking forward to your reply!"
    }
  }
};

// Helper function to resolve nested key e.g. "hero.lead"
function getTranslationValue(lang, path) {
  const keys = path.split('.');
  let current = translations[lang];
  for (const k of keys) {
    if (current && current[k] !== undefined) {
      current = current[k];
    } else {
      return null;
    }
  }
  return current;
}

// Current active language
let currentLang = 'de';

function applyLanguage(lang) {
  if (!translations[lang]) lang = 'de';
  currentLang = lang;
  document.documentElement.lang = lang;

  // 1. Update Title & Meta Description
  if (translations[lang].meta) {
    document.title = translations[lang].meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', translations[lang].meta.desc);
  }

  // 2. Update all elements with data-i18n
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = getTranslationValue(lang, key);
    if (val !== null && typeof val === 'string') {
      el.textContent = val;
    }
  });

  // 3. Update HTML elements with data-i18n-html (preserves markup like strong, spans)
  const htmlElements = document.querySelectorAll('[data-i18n-html]');
  htmlElements.forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    const val = getTranslationValue(lang, key);
    if (val !== null && typeof val === 'string') {
      el.innerHTML = val;
    }
  });

  // 4. Update Placeholders with data-i18n-ph
  const phElements = document.querySelectorAll('[data-i18n-ph]');
  phElements.forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    const val = getTranslationValue(lang, key);
    if (val !== null && typeof val === 'string') {
      el.setAttribute('placeholder', val);
    }
  });

  // 5. Update Aria Labels with data-i18n-aria
  const ariaElements = document.querySelectorAll('[data-i18n-aria]');
  ariaElements.forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    const val = getTranslationValue(lang, key);
    if (val !== null && typeof val === 'string') {
      el.setAttribute('aria-label', val);
    }
  });

  // 6. Update Language Switcher UI Active State
  const switchBtns = document.querySelectorAll('.lang-switch-btn');
  switchBtns.forEach(btn => {
    const btnLang = btn.getAttribute('data-lang');
    if (btnLang === lang) {
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
    } else {
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');
    }
  });

  // 7. Update Rotating Vapor Phrases in window.maticesVapor
  if (window.maticesVapor && typeof window.maticesVapor.updatePhrases === 'function') {
    window.maticesVapor.updatePhrases(translations[lang].hero.phrases);
  }

  // 8. Save language preference
  try {
    localStorage.setItem('matices_lang', lang);
  } catch (e) {
    // localStorage might be unavailable in private modes
  }

  // Dispatch custom event for any other listeners
  window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
}

function initLanguageSwitcher() {
  // Determine starting language: stored preference -> browser language -> default 'de'
  let savedLang = null;
  try {
    savedLang = localStorage.getItem('matices_lang');
  } catch (e) {}

  if (!savedLang || !translations[savedLang]) {
    const browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
    if (browserLang.startsWith('en')) {
      savedLang = 'en';
    } else {
      savedLang = 'de'; // Default to German for Swiss St. Gallen
    }
  }

  // Wire click events on switch buttons
  const switchBtns = document.querySelectorAll('.lang-switch-btn');
  switchBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetLang = btn.getAttribute('data-lang');
      if (targetLang && targetLang !== currentLang) {
        applyLanguage(targetLang);
      }
    });
  });

  // Apply chosen language on boot
  applyLanguage(savedLang);
}

// Global accessor
window.maticesI18n = {
  applyLanguage,
  getCurrentLanguage: () => currentLang,
  getTranslation: (path) => getTranslationValue(currentLang, path),
  getWaMessageConfig: () => translations[currentLang].wa_message
};

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLanguageSwitcher);
} else {
  initLanguageSwitcher();
}
