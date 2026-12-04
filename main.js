 /* ==========================================================================
   PREMIUM AGENCY — SCRIPT PRINCIPAL UNIFIÉ (main.js)
   Configuration, Galerie Studio, Pôles, Modales, Live TikTok, Carrousel 4K,
   Comparateur Avant/Après, Hub Podcast, Simulateurs, Formulaire & Scroll-Top
   ========================================================================== */

const AGENCY_CONFIG = {
  whatsappNumber: "22873223939",
  phoneDisplay: "+228 73 22 39 39",
  formspreeEndpoint: "https://formspree.io/f/mgakbjdr",
  email: "contact@premium-agency.tg",
  address: "Rue 304 TOT (à côté de AKAM BTP Ingénierie), Lomé",
  socials: {
    facebook: "#",
    instagram: "#",
    tiktok: "#",
    youtube: "#",
    linkedin: "#"
  },
  posters: [
    {
      title: "Campagne Visibilité & Relais",
      subtitle: "Jusqu'à 40 000 partages mensuels",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Premium Studio Live & Podcast",
      subtitle: "Plateau TV, Émissions & Directs Boostés",
      image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Digitalisation & Sites Web Pro",
      subtitle: "Sites Vitrines, E-Commerce & SEO/SEA",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80"
    }
  ],
  showcaseItems: [
    {
      num: "N°1",
      tag: "N°1 · STUDIO LIVE",
      title: "Émission Business & Vente en Direct",
      guest: "Diffusion boostée auprès de +2 000 spectateurs qualifiés à Lomé",
      image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
      videoSrc: ""
    },
    {
      num: "N°2",
      tag: "N°2 · PODCAST SIGNATURE",
      title: "Parole aux Entrepreneurs & Dirigeants",
      guest: "Interview plateau 4K & capsules virales pour les réseaux sociaux",
      image: "https://images.unsplash.com/photo-1589903308904-1010c2294adc?auto=format&fit=crop&w=800&q=80",
      videoSrc: ""
    },
    {
      num: "N°3",
      tag: "N°3 · E-COMMERCE & WEB",
      title: "Plateformes Web & Boutiques en Ligne",
      guest: "Sites rapides connectés à WhatsApp Business & référencés sur Google",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      videoSrc: ""
    },
    {
      num: "N°4",
      tag: "N°4 · BRANDING & IDENTITÉ",
      title: "Création de Logos & Chartes Graphiques",
      guest: "Identité visuelle complète Niveaux 1, 2 et 3 + supports imprimés",
      image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80",
      videoSrc: ""
    },
    {
      num: "N°5",
      tag: "N°5 · RELAIS & INFLUENCE",
      title: "Campagnes Statuts WhatsApp & Partages",
      guest: "30 000 à 40 000 partages par mois pour une notoriété immédiate",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80",
      videoSrc: ""
    },
    {
      num: "N°6",
      tag: "N°6 · FORMATION & DIGITAL",
      title: "Coaching d'Équipe & Bureautique Pro",
      guest: "Développement personnel, digitalisation & Pack Office Windows à vie",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
      videoSrc: ""
    }
  ]
};

const POLES_DATA = [
  {
    badge: "Pôle 01 · Création Web & Référencement",
    title: "Sites Vitrines, E-Commerce & Visibilité Google",
    desc: "Votre site travaille pour vous 24h/24, rassure vos clients et transforme vos visiteurs en prospects.",
    items: [
      { name: "Niveau 1 & 2 · Sites Vitrines", role: "Pages essentielles, mobile-first, bouton WhatsApp 1-clic, logo & charte graphique appliqués." },
      { name: "Niveau 3 · Site Pro + SEO & SEA", role: "Gestionnaire de site dédié avec votre accès, classement naturel Google (SEO) et publicité Google (SEA)." },
      { name: "Niveau 4 · Boutique E-Commerce", role: "Catalogue produits, panier, commande reliée à WhatsApp Business et publicité ciblée." },
      { name: "Niveau 5 · Plateforme Sur-Mesure", role: "Design exclusif avec intégration directe de vos vidéos, lives et émissions podcasts." }
    ]
  },
  {
    badge: "Pôle 02 · Studio Live & Podcast",
    title: "Plateau TV, Émissions & Directs Boostés",
    desc: "Prenez la parole en direct et démontrez votre expertise devant une audience qualifiée.",
    items: [
      { name: "Lives Boostés (1 000 à 2 000+ spectateurs)", role: "Diffusion en direct sponsorisée sur les réseaux sociaux pour vendre et répondre aux questions en temps réel." },
      { name: "Podcasts Signature en Studio", role: "Émissions enregistrées en haute définition pour bâtir votre autorité et votre notoriété." },
      { name: "Vidéos Promotionnelles (4 à 12 vidéos)", role: "Scénarisation, tournage et montage percutant pour vos campagnes Facebook, Instagram et TikTok." },
      { name: "Scripts & Préparation Plateau", role: "Accompagnement éditorial pour structurer votre discours et maximiser l'impact." }
    ]
  },
  {
    badge: "Pôle 03 · Promotion & Relais Massifs",
    title: "Diffusion Virale, WhatsApp & Google Maps",
    desc: "Une force de frappe immédiate pour faire connaître vos offres auprès de dizaines de milliers de personnes.",
    items: [
      { name: "Relais de Communication (10 000 à 40 000 partages/mois)", role: "Partage massif de vos publications par notre réseau de diffusion pour toucher un large public." },
      { name: "Publicité sur 20 Statuts WhatsApp / semaine", role: "Diffusion hebdomadaire ciblée avec objectif d'au moins 100 prospects qualifiés à Lomé." },
      { name: "Catalogue WhatsApp Business", role: "Structuration professionnelle de votre vitrine produits directement dans WhatsApp." },
      { name: "Fiche Google Établissement", role: "Référencement local sur Google et Google Maps avec adresse, horaires et contact." }
    ]
  },
  {
    badge: "Pôle 04 · Formation, Bureautique & Print",
    title: "Digitalisation d'Équipe & Supports Terrain",
    desc: "Nous équipons vos collaborateurs et harmonisons votre image en ligne comme sur le terrain.",
    items: [
      { name: "Formation Développement Personnel & Digitalisation", role: "Ateliers pratiques pour faire monter votre équipe en compétence sur les outils numériques." },
      { name: "Activation Pack Office à vie (Word, Excel)", role: "Licences permanentes installées sur PC Windows (3 PC au Platine, 5 PC au Diamant, ou 4 999 F à l'unité)." },
      { name: "Identité Visuelle (Chartes Niveaux 1, 2 & 3)", role: "Création de logo professionnel et règles complètes d'utilisation de votre marque." },
      { name: "Supports Imprimés Assortis", role: "Jusqu'à 200 cartes de visite, 200 flyers et 2 kakémonos professionnels." }
    ]
  }
];

window.POSTERS_DATA = window.POSTERS_DATA || [
  {
    src: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=900&q=85",
    fallback: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=900&q=85",
    tag: "CAMPAGNE 01 • VISIBILITÉ 360°",
    title: "Propulsez Votre Marque à Lomé",
    desc: "Sites web haute conversion, référencement Google SEO/SEA et 40 000+ partages mensuels."
  },
  {
    src: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=900&q=85",
    fallback: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=900&q=85",
    tag: "CAMPAGNE 02 • STUDIO LIVE & PODCAST",
    title: "Plateau Direct & Émissions 4K",
    desc: "Passez en direct depuis notre studio (Rue 304 TOT) devant +2 000 spectateurs ciblés."
  },
  {
    src: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=900&q=85",
    fallback: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=900&q=85",
    tag: "CAMPAGNE 03 • ENCOCHE BLEUE ✓",
    title: "Certification Officielle Multi-Réseaux",
    desc: "Obtenez votre badge vérifié officiel sur WhatsApp Business, Facebook, Instagram et TikTok."
  }
];

let currentShowcaseIdx = 0;
let showcaseInterval = null;
let isPlaying = true;

/* ==========================================================================
   FONCTIONS GLOBALES ACCESSIBLES DEPUIS HTML (onclick)
   ========================================================================== */

window.openAdModal = function () {
  const m = document.getElementById("ad-spot-modal");
  if (m) { m.classList.remove("hidden"); m.classList.add("flex"); }
};

window.closeAdModal = function () {
  const m = document.getElementById("ad-spot-modal");
  if (m) { m.classList.add("hidden"); m.classList.remove("flex"); }
};

window.sendAdRequestWhatsApp = function () {
  const company = (document.getElementById("ad-company-input")?.value || "").trim() || "Mon Entreprise";
  const formula = document.getElementById("ad-formula-select")?.value || "";
  const msg = `Bonjour Premium Agency, je souhaite diffuser une publicité sur votre écran d'accueil 4K.%0A• Entreprise : ${encodeURIComponent(company)}%0A• Formule : ${encodeURIComponent(formula)}`;
  window.open(`https://wa.me/${AGENCY_CONFIG.whatsappNumber}?text=${msg}`, "_blank");
  window.closeAdModal();
};

window.openLiveBookingModal = function () {
  const m = document.getElementById("live-booking-modal");
  if (m) { m.classList.remove("hidden"); m.classList.add("flex"); }
};

window.closeLiveBookingModal = function () {
  const m = document.getElementById("live-booking-modal");
  if (m) { m.classList.add("hidden"); m.classList.remove("flex"); }
};

window.sendLiveBookingWhatsApp = function () {
  const company = (document.getElementById("lb-company")?.value || "").trim() || "Mon Entreprise";
  const formula = document.getElementById("lb-formula")?.value || "";
  const datePref = (document.getElementById("lb-date")?.value || "").trim() || "À définir ensemble";
  const msg = `Bonjour Premium Agency, je souhaite réserver ma place pour passer en LIVE sur votre site.%0A• Entreprise : ${encodeURIComponent(company)}%0A• Formule : ${encodeURIComponent(formula)}%0A• Créneau souhaité : ${encodeURIComponent(datePref)}`;
  window.open(`https://wa.me/${AGENCY_CONFIG.whatsappNumber}?text=${msg}`, "_blank");
  window.closeLiveBookingModal();
};

window.toggleRegiePanel = function () {
  const p = document.getElementById("paRegiePanel");
  if (p) p.classList.toggle("hidden");
};

window.applyPhoneLiveStream = function () {
  const url = (document.getElementById("paStreamUrlInput")?.value || "").trim();
  const host = (document.getElementById("paStreamHostInput")?.value || "").trim();
  const container = document.getElementById("paLiveEmbedContainer");
  const hostLabel = document.getElementById("paLiveHostLabel");
  if (host && hostLabel) hostLabel.textContent = host;
  if (!url || !container) return;

  let embedUrl = url;
  const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  if (ytMatch && ytMatch[1]) {
    embedUrl = `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`;
  }
  container.innerHTML = `<iframe src="${embedUrl}" class="w-full h-full border-0" allow="autoplay; fullscreen; camera; microphone" allowfullscreen></iframe>`;
  window.toggleRegiePanel();
};

window.hydratePosterThumbnails = function () {
  const list = window.POSTERS_DATA || [];
  list.forEach((item, idx) => {
    const img = document.getElementById(`poster-img-${idx}`);
    if (!img) return;
    const targetSrc = item.src || item.url || item.image || item.fallback;
    if (targetSrc) {
      img.src = targetSrc;
    }
    img.onerror = function () {
      if (item.fallback && this.src !== item.fallback) {
        this.src = item.fallback;
      }
    };
  });
};

window.openPosterModal = function () {
  const modal = document.getElementById("poster-modal");
  const grid = document.getElementById("poster-modal-grid");
  if (!modal || !grid) return;

  const list = window.POSTERS_DATA || [];
  grid.innerHTML = list.map((p, idx) => {
    const imgSrc = p.src || p.url || p.image || p.fallback || "";
    const fbSrc = p.fallback || "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=900&q=85";
    const title = (p.title || p.alt || `Affiche Officielle 0${idx + 1}`).replace(/</g, "&lt;");
    const tag = (p.tag || `VISUEL 0${idx + 1}`).replace(/</g, "&lt;");
    const desc = (p.desc || "Campagne officielle Premium Agency — Rue 304 TOT, Lomé.").replace(/</g, "&lt;");

    return `
      <div class="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg transition">
        <div>
          <div class="relative aspect-[3/4] bg-brand-dark overflow-hidden">
            <img src="${imgSrc}" onerror="this.onerror=null;this.src='${fbSrc}';" alt="${title}" class="w-full h-full object-cover hover:scale-105 transition duration-500" />
            <span class="absolute top-3 left-3 px-2.5 py-1 rounded bg-brand-red text-white font-display font-bold text-[10px] uppercase tracking-wider">${tag}</span>
          </div>
          <div class="p-4">
            <h4 class="font-display font-extrabold text-brand-dark text-base leading-snug">${title}</h4>
            <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">${desc}</p>
          </div>
        </div>
        <div class="px-4 pb-4">
          <button type="button" onclick="closePosterModal(); selectPack('Campagne : ${title.replace(/'/g, "\\'")}');" class="btn-pill-red w-full flex items-center justify-between pl-4 pr-2 py-2 rounded-full font-display font-bold text-xs cursor-pointer">
            <span>Lancer une campagne similaire</span>
            <span class="arrow-circle w-6 h-6 rounded-full bg-white text-brand-red flex items-center justify-center font-bold">→</span>
          </button>
        </div>
      </div>
    `;
  }).join("");

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
};

window.closePosterModal = function () {
  const modal = document.getElementById("poster-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.style.overflow = "";
};

window.toggleDrawer = function (open) {
  const drawer = document.getElementById("fullscreen-drawer");
  if (!drawer) return;
  if (open) {
    drawer.classList.remove("hidden");
    drawer.classList.add("flex");
    document.body.style.overflow = "hidden";
  } else {
    drawer.classList.add("hidden");
    drawer.classList.remove("flex");
    document.body.style.overflow = "";
  }
};

window.selectPack = function (packName) {
  const sel = document.getElementById("lead-pack");
  if (sel) {
    let found = false;
    Array.from(sel.options).forEach(opt => {
      if (opt.value === packName || opt.text.includes(packName)) {
        sel.value = opt.value;
        found = true;
      }
    });
    if (!found) {
      const opt = new Option(packName, packName, true, true);
      sel.add(opt);
    }
  }
  document.getElementById("audit")?.scrollIntoView({ behavior: "smooth" });
};

window.toggleFaq = function (btn) {
  const content = btn.nextElementSibling;
  const icon = btn.querySelector("span:last-child");
  if (!content) return;
  content.classList.toggle("hidden");
  if (icon) icon.textContent = content.classList.contains("hidden") ? "+" : "−";
};

window.selectShowcase = function (idx) {
  currentShowcaseIdx = idx;
  renderShowcase();
};

window.toggleShowcaseAutoplay = function () {
  isPlaying = !isPlaying;
  const icon = document.getElementById("showcase-play-icon");
  if (icon) icon.textContent = isPlaying ? "❚❚" : "▶";
};

window.openActiveMedia = function () {
  const active = AGENCY_CONFIG.showcaseItems[currentShowcaseIdx];
  const modal = document.getElementById("media-modal");
  const body = document.getElementById("media-modal-body");
  if (!modal || !body || !active) return;

  document.getElementById("media-modal-tag").textContent = active.tag;
  document.getElementById("media-modal-title").textContent = active.title;

  if (active.videoSrc) {
    if (active.videoSrc.includes("youtube.com") || active.videoSrc.includes("youtu.be")) {
      body.innerHTML = `<iframe class="w-full aspect-video" src="${active.videoSrc}" frameborder="0" allowfullscreen></iframe>`;
    } else {
      body.innerHTML = `<video class="w-full max-h-[70vh]" controls autoplay src="${active.videoSrc}"></video>`;
    }
  } else {
    body.innerHTML = `<img class="w-full max-h-[70vh] object-contain" src="${active.image}" alt="${active.title}" />`;
  }

  modal.classList.remove("hidden");
  modal.classList.add("flex");
};

window.closeMediaModal = function () {
  const modal = document.getElementById("media-modal");
  const body = document.getElementById("media-modal-body");
  if (body) body.innerHTML = "";
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
};

window.switchDarkTab = function (index) {
  document.querySelectorAll(".dark-tab").forEach((btn, idx) => {
    if (idx === index) {
      btn.classList.add("border-white", "text-white");
      btn.classList.remove("border-transparent", "text-slate-400");
    } else {
      btn.classList.remove("border-white", "text-white");
      btn.classList.add("border-transparent", "text-slate-400");
    }
  });

  const pole = POLES_DATA[index];
  const panel = document.getElementById("dark-tab-panel");
  if (!pole || !panel) return;

  panel.innerHTML = `
    <p class="text-xs font-bold text-blue-400 uppercase tracking-wider">${pole.badge}</p>
    <h3 class="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1.5">${pole.title}</h3>
    <p class="text-slate-300 text-sm sm:text-base mt-2">${pole.desc}</p>
    <div class="mt-6">
      <span class="text-[11px] font-bold uppercase tracking-widest text-slate-400 block mb-3">DÉTAIL DES PRESTATIONS</span>
      <div class="divide-y divide-white/10 border-t border-b border-white/10">
        ${pole.items.map(it => `
          <div class="py-4">
            <p class="font-display font-bold text-white text-base sm:text-lg">${it.name}</p>
            <p class="text-sm text-slate-400 mt-1">${it.role}</p>
          </div>
        `).join("")}
      </div>
    </div>
  `;
};

/* ==========================================================================
   FONCTIONS INTERNES D'INITIALISATION
   ========================================================================== */

function renderShowcase() {
  const items = AGENCY_CONFIG.showcaseItems;
  const active = items[currentShowcaseIdx];
  const mainImg = document.getElementById("showcase-main-img");
  if (!mainImg || !active) return;

  mainImg.src = active.image;
  document.getElementById("showcase-overlay-tag").textContent = active.tag;
  document.getElementById("showcase-overlay-title").textContent = active.title;
  document.getElementById("showcase-caption-tag").textContent = active.tag;
  document.getElementById("showcase-caption-title").textContent = active.title;
  document.getElementById("showcase-caption-guest").textContent = active.guest;

  const badge = document.getElementById("showcase-media-badge");
  if (badge) badge.textContent = active.videoSrc ? "▶ Lancer la vidéo" : "🔍 Agrandir le visuel";

  const thumbsContainer = document.getElementById("showcase-thumbs-grid");
  if (thumbsContainer) {
    thumbsContainer.innerHTML = "";
    for (let i = 1; i <= 4; i++) {
      const idx = (currentShowcaseIdx + i) % items.length;
      const item = items[idx];
      thumbsContainer.innerHTML += `
        <div onclick="selectShowcase(${idx})" class="relative rounded-xl overflow-hidden shadow-md bg-brand-dark cursor-pointer group min-h-[150px]">
          <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-300" />
          <div class="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent"></div>
          <div class="absolute bottom-2.5 left-3 right-3 text-white">
            <span class="text-[10px] font-bold text-red-400 block">${item.num}</span>
            <p class="font-display font-bold text-xs leading-tight line-clamp-2">${item.title}</p>
          </div>
        </div>
      `;
    }
  }

  const tabsContainer = document.getElementById("showcase-tabs");
  if (tabsContainer) {
    tabsContainer.innerHTML = items.map((item, idx) => `
      <button onclick="selectShowcase(${idx})" class="pb-2 px-1 font-display font-bold text-xs sm:text-sm border-b-2 transition cursor-pointer shrink-0 ${
        idx === currentShowcaseIdx ? "border-brand-red text-brand-dark" : "border-transparent text-slate-400 hover:text-brand-dark"
      }">
        ${item.num}
      </button>
    `).join("");
  }
}

function startShowcaseAutoplay() {
  if (showcaseInterval) clearInterval(showcaseInterval);
  showcaseInterval = setInterval(() => {
    if (isPlaying) {
      currentShowcaseIdx = (currentShowcaseIdx + 1) % AGENCY_CONFIG.showcaseItems.length;
      renderShowcase();
    }
  }, 4500);
}

function startCountdown() {
  const dEl = document.getElementById("cd-days");
  if (!dEl) return;
  const targetTime = Date.now() + (4 * 86400 + 14 * 3600 + 20 * 60 + 55) * 1000;
  setInterval(() => {
    const diff = Math.max(0, targetTime - Date.now());
    document.getElementById("cd-days").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    document.getElementById("cd-hours").textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
    document.getElementById("cd-mins").textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    document.getElementById("cd-secs").textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  }, 1000);
}

function initScrollAnimations() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal-on-scroll").forEach(el => observer.observe(el));
}

function initBroadcastCarousel() {
  const hero = document.getElementById("broadcastCarousel");
  if (!hero) return;

  const slides = Array.from(hero.querySelectorAll(".bh-slide"));
  const chaptersContainer = document.getElementById("bhChapters");
  const prevBtn = document.getElementById("bhPrev");
  const nextBtn = document.getElementById("bhNext");
  const playPauseBtn = document.getElementById("bhPlayPauseBtn");
  const muteBtn = document.getElementById("bhMuteBtn");
  const counterEl = document.getElementById("bhCounter");

  let current = 0;
  let isPaused = false;
  let isMuted = true;
  let startTime = 0;
  let elapsedBeforePause = 0;
  let rafId = null;

  const pad = n => String(n).padStart(2, "0");

  const chapters = slides.map((slide, idx) => {
    const label = slide.dataset.label || `${pad(idx + 1)} • DIFFUSION`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "bh-chapter" + (idx === 0 ? " active" : "");
    btn.innerHTML = `<span class="bh-chapter-label">${label}</span><div class="bh-bar-bg"><div class="bh-bar-fill"></div></div>`;
    btn.addEventListener("click", () => switchSlide(idx));
    chaptersContainer.appendChild(btn);
    return { btn, fill: btn.querySelector(".bh-bar-fill") };
  });

  function updateCounter() {
    if (counterEl) counterEl.textContent = `${pad(current + 1)} / ${pad(slides.length)}`;
  }

  function syncVideos() {
    slides.forEach((slide, idx) => {
      const video = slide.querySelector("video");
      if (!video) return;
      video.muted = isMuted;
      if (idx === current && !isPaused) video.play().catch(() => {});
      else video.pause();
    });
  }

  function animateBar(timestamp) {
    if (isPaused) return;
    if (!startTime) startTime = timestamp - elapsedBeforePause;
    const duration = parseInt(slides[current].dataset.duration || 7000, 10);
    const elapsed = timestamp - startTime;
    chapters[current].fill.style.width = Math.min((elapsed / duration) * 100, 100) + "%";
    if (elapsed >= duration) switchSlide((current + 1) % slides.length);
    else rafId = requestAnimationFrame(animateBar);
  }

  function switchSlide(nextIndex) {
    cancelAnimationFrame(rafId);
    slides[current].classList.remove("active");
    chapters[current].btn.classList.remove("active");
    chapters[current].fill.style.width = "0%";
    current = (nextIndex + slides.length) % slides.length;
    slides[current].classList.add("active");
    chapters[current].btn.classList.add("active");
    const activeVideo = slides[current].querySelector("video");
    if (activeVideo) activeVideo.currentTime = 0;
    elapsedBeforePause = 0;
    startTime = 0;
    updateCounter();
    syncVideos();
    if (!isPaused) rafId = requestAnimationFrame(animateBar);
  }

  prevBtn?.addEventListener("click", () => switchSlide(current - 1));
  nextBtn?.addEventListener("click", () => switchSlide(current + 1));

  playPauseBtn?.addEventListener("click", () => {
    isPaused = !isPaused;
    playPauseBtn.textContent = isPaused ? "▶" : "❚❚";
    if (isPaused) {
      cancelAnimationFrame(rafId);
      elapsedBeforePause = performance.now() - startTime;
    } else {
      startTime = 0;
      rafId = requestAnimationFrame(animateBar);
    }
    syncVideos();
  });

  muteBtn?.addEventListener("click", () => {
    isMuted = !isMuted;
    muteBtn.textContent = isMuted ? "🔇" : "🔊";
    syncVideos();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") switchSlide(current - 1);
    if (e.key === "ArrowRight") switchSlide(current + 1);
  });

  let touchX = 0;
  hero.addEventListener("touchstart", e => { touchX = e.changedTouches[0].screenX; }, { passive: true });
  hero.addEventListener("touchend", e => {
    const diff = touchX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 45) diff > 0 ? switchSlide(current + 1) : switchSlide(current - 1);
  }, { passive: true });

  updateCounter();
  syncVideos();
  rafId = requestAnimationFrame(animateBar);
}

function initLiveInteractions() {
  const liveBanner = document.getElementById("paLiveBanner");
  if (liveBanner) {
    liveBanner.innerHTML = `
      <span class="pa-live-pill">🔴 LIVE INTERACTIF</span>
      <span>Regardez nos directs gratuitement sur le site ou réservez votre passage plateau !</span>
      <a href="#live-tv" style="text-decoration:underline;font-weight:700;color:#fff;">Accéder au Live →</a>
    `;
  }

  const likeBtn = document.getElementById("paLikeLiveBtn");
  const likesCountEl = document.getElementById("paLiveLikesCount");
  const heartsZone = document.getElementById("paHeartsZone");
  const chatForm = document.getElementById("paLiveChatForm");
  const chatFeed = document.getElementById("paLiveChatFeed");
  const shareBtn = document.getElementById("paShareLiveBtn");

  let likesCount = 8420;
  const heartEmojis = ["❤️", "🔥", "👏", "💎", "🚀"];

  function spawnHeart() {
    if (!heartsZone) return;
    const h = document.createElement("span");
    h.className = "pa-floating-heart";
    h.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    h.style.left = Math.floor(Math.random() * 42) + "px";
    heartsZone.appendChild(h);
    setTimeout(() => h.remove(), 2400);
  }

  if (likeBtn && likesCountEl) {
    likeBtn.addEventListener("click", () => {
      likesCount++;
      likesCountEl.textContent = likesCount.toLocaleString("fr-FR");
      spawnHeart();
      setTimeout(spawnHeart, 140);
    });
    setInterval(spawnHeart, 2200);
  }

  if (chatForm && chatFeed) {
    chatForm.addEventListener("submit", e => {
      e.preventDefault();
      const nameInput = document.getElementById("paLiveChatName");
      const msgInput = document.getElementById("paLiveChatInput");
      const author = (nameInput?.value || "").trim() || "Visiteur";
      const text = (msgInput?.value || "").trim();
      if (!text) return;

      const item = document.createElement("div");
      item.className = "pa-tl-msg";
      item.innerHTML = `<strong class="text-red-400">${author.replace(/</g, "&lt;")} :</strong> ${text.replace(/</g, "&lt;")}`;
      chatFeed.appendChild(item);
      chatFeed.scrollTop = chatFeed.scrollHeight;
      msgInput.value = "";
      spawnHeart();
    });
  }

  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      const shareUrl = window.location.origin + window.location.pathname + "#live-tv";
      if (navigator.share) {
        navigator.share({ title: "Live Direct — Premium Agency", url: shareUrl }).catch(() => {});
      } else {
        navigator.clipboard?.writeText(shareUrl);
        alert("Lien du Live copié ! Partagez-le sur WhatsApp ou Facebook.");
      }
    });
  }
}

function initBeforeAfterSlider() {
  const box = document.getElementById("paBaBox");
  const beforeLayer = document.getElementById("paBaBefore");
  const divider = document.getElementById("paBaDivider");
  if (!box || !beforeLayer || !divider) return;

  let dragging = false;
  function setSliderPos(clientX) {
    const rect = box.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    beforeLayer.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    divider.style.left = pct + "%";
  }
  box.addEventListener("pointerdown", e => { dragging = true; box.setPointerCapture(e.pointerId); setSliderPos(e.clientX); });
  box.addEventListener("pointermove", e => { if (dragging) setSliderPos(e.clientX); });
  box.addEventListener("pointerup", e => { dragging = false; if (box.hasPointerCapture(e.pointerId)) box.releasePointerCapture(e.pointerId); });
}

function initPodcastHub() {
  const audio = document.getElementById("paPodcastAudio");
  if (!audio) return;

  const PODCASTS_DATA = [
    {
      id: 1,
      title: "Comment doubler ses ventes locales grâce au digital à Lomé",
      desc: "Avec l'équipe Premium Agency · Épisode 01",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      coverUrl: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
      lyrics: "Bienvenue dans le studio de Premium Agency...\n\nPour doubler ses ventes locales, il faut comprendre une chose : vos clients sont sur leur téléphone.\n\nLe digital, ce n'est pas juste un site web. C'est un écosystème. C'est le site, c'est le Live, c'est l'encoche bleue.\n\n[Refrain]\nQuand vous avez un site pro, un badge vérifié sur WhatsApp, et que vous passez en direct... vous devenez une autorité.",
      duration: "03:45"
    },
    {
      id: 2,
      title: "L'importance de l'Encoche Bleue pour une PME",
      desc: "Avec l'équipe Premium Agency · Épisode 02",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
      coverUrl: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80",
      lyrics: "Pourquoi le badge bleu change tout ?\n\n1. La confiance instantanée.\n2. La protection contre l'usurpation.\n3. L'augmentation de la portée organique.\n\nDans cet épisode, nous décryptons le processus complet d'obtention.",
      duration: "04:12"
    },
    {
      id: 3,
      title: "Réussir son premier Live commercial",
      desc: "Avec l'équipe Premium Agency · Épisode 03",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
      coverUrl: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=800&q=80",
      lyrics: "Le trac avant un Live ? C'est normal.\n\nVoici les 3 étapes clés :\n- La préparation du script.\n- L'échauffement de l'audience.\n- L'offre irrésistible à la fin.\n\nRéservez votre passage plateau avec Premium Agency.",
      duration: "05:30"
    }
  ];

  let currentEpisodeIndex = 0;

  const playBtn = document.getElementById("paPodcastPlayNew");
  const prevBtn = document.getElementById("paPrevBtn");
  const nextBtn = document.getElementById("paNextBtn");
  const icon = document.getElementById("paPodcastIcon");
  const progress = document.getElementById("paPodcastProgress");
  const currentTimeEl = document.getElementById("paPodcastCurrentTime");
  const durationEl = document.getElementById("paPodcastDuration");
  const playlistContainer = document.getElementById("paPodcastPlaylist");
  const playlistCount = document.getElementById("paPlaylistCount");

  const titleEl = document.getElementById("paPodcastTitle");
  const descEl = document.getElementById("paPodcastDesc");
  const coverImg = document.getElementById("paPodcastCover");

  const dlAudio = document.getElementById("paDlAudio");
  const dlCover = document.getElementById("paDlCover");
  const dlLyrics = document.getElementById("paDlLyrics");
  const lyricsTitle = document.getElementById("paLyricsTitle");
  const lyricsContent = document.getElementById("paLyricsContent");

  const formatTime = time => {
    if (isNaN(time)) return "00:00";
    const m = Math.floor(time / 60);
    const s = Math.floor(time % 60);
    return `${m < 10 ? "0" : ""}${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const loadEpisode = (index, autoPlay = false) => {
    currentEpisodeIndex = index;
    const ep = PODCASTS_DATA[index];

    titleEl.textContent = ep.title;
    descEl.textContent = ep.desc;
    coverImg.src = ep.coverUrl;
    lyricsTitle.textContent = "📄 Paroles : " + ep.title;
    lyricsContent.textContent = ep.lyrics;

    audio.src = ep.audioUrl;
    durationEl.textContent = ep.duration || "00:00";
    progress.value = 0;
    progress.style.background = "linear-gradient(to right, #B91C1C 0%, rgba(255,255,255,0.2) 0%)";
    currentTimeEl.textContent = "00:00";

    dlAudio.removeAttribute("href");
    dlCover.removeAttribute("href");
    dlLyrics.removeAttribute("href");

    document.querySelectorAll(".pa-playlist-item").forEach((item, i) => {
      if (i === index) {
        item.classList.add("bg-white/10", "border-brand-red");
        item.classList.remove("border-transparent");
      } else {
        item.classList.remove("bg-white/10", "border-brand-red");
        item.classList.add("border-transparent");
      }
    });

    if (autoPlay) audio.play();
  };

  const renderPlaylist = () => {
    playlistCount.textContent = PODCASTS_DATA.length;
    playlistContainer.innerHTML = PODCASTS_DATA.map((ep, i) => `
      <button class="pa-playlist-item w-full text-left flex items-center gap-3 p-2.5 rounded-xl border border-transparent hover:bg-white/5 transition group" onclick="window.playEpisode(${i})">
        <div class="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
          <img src="${ep.coverUrl}" class="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition flex items-center justify-center">
            <span class="text-white text-xs opacity-0 group-hover:opacity-100 transition">▶</span>
          </div>
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-bold text-white truncate">${ep.title}</p>
          <p class="text-[11px] text-slate-400 truncate mt-0.5">${ep.desc}</p>
        </div>
        <div class="text-[11px] font-mono text-slate-500 shrink-0">${ep.duration}</div>
      </button>
    `).join("");
  };

  const downloadMedia = async (url, filename) => {
    if (!url) return;
    try {
      const response = await fetch(url, { mode: "cors" });
      const blob = await response.blob();
      let ext = "jpg";
      if (blob.type.includes("video")) ext = "mp4";
      else if (blob.type.includes("audio")) ext = "mp3";
      else if (blob.type.includes("png")) ext = "png";
      else if (blob.type.includes("webp")) ext = "webp";

      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = `${filename}.${ext}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      window.open(url, "_blank");
    }
  };

  dlAudio?.addEventListener("click", () => {
    const ep = PODCASTS_DATA[currentEpisodeIndex];
    downloadMedia(ep.audioUrl, `Podcast - ${ep.title}`);
  });

  dlCover?.addEventListener("click", () => {
    const ep = PODCASTS_DATA[currentEpisodeIndex];
    downloadMedia(ep.coverUrl, `Media - ${ep.title}`);
  });

  window.playEpisode = index => loadEpisode(index, true);

  playBtn?.addEventListener("click", () => {
    if (audio.paused) audio.play();
    else audio.pause();
  });

  prevBtn?.addEventListener("click", () => {
    const newIndex = currentEpisodeIndex - 1 < 0 ? PODCASTS_DATA.length - 1 : currentEpisodeIndex - 1;
    loadEpisode(newIndex, true);
  });

  nextBtn?.addEventListener("click", () => {
    const newIndex = currentEpisodeIndex + 1 >= PODCASTS_DATA.length ? 0 : currentEpisodeIndex + 1;
    loadEpisode(newIndex, true);
  });

  audio.addEventListener("play", () => { icon.textContent = "⏸"; });
  audio.addEventListener("pause", () => { icon.textContent = "▶"; });
  audio.addEventListener("ended", () => {
    const newIndex = currentEpisodeIndex + 1 >= PODCASTS_DATA.length ? 0 : currentEpisodeIndex + 1;
    loadEpisode(newIndex, true);
  });

  audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
      const percent = (audio.currentTime / audio.duration) * 100;
      progress.value = percent;
      progress.style.background = `linear-gradient(to right, #B91C1C ${percent}%, rgba(255,255,255,0.2) ${percent}%)`;
      currentTimeEl.textContent = formatTime(audio.currentTime);
    }
  });

  audio.addEventListener("loadedmetadata", () => {
    durationEl.textContent = formatTime(audio.duration);
  });

  progress?.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
  });

  document.getElementById("paBtnLyrics")?.addEventListener("click", () => {
    document.getElementById("paLyricsModal")?.classList.remove("hidden");
  });

  dlLyrics?.addEventListener("click", e => {
    e.preventDefault();
    const ep = PODCASTS_DATA[currentEpisodeIndex];
    const lyricsBlob = new Blob([ep.lyrics], { type: "text/plain;charset=utf-8" });
    const lyricsUrl = URL.createObjectURL(lyricsBlob);
    const a = document.createElement("a");
    a.href = lyricsUrl;
    a.download = `Paroles - ${ep.title}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(lyricsUrl);
  });

  renderPlaylist();
  loadEpisode(0, false);

  window.updatePodcastHub = newData => {
    if (Array.isArray(newData) && newData.length > 0) {
      PODCASTS_DATA.length = 0;
      newData.forEach(ep => PODCASTS_DATA.push(ep));
      renderPlaylist();
      loadEpisode(0, false);
    }
  };
}

function initSimulatorsAndTools() {
  const goalEl = document.getElementById("sim-goal");
  const studioEl = document.getElementById("sim-studio");
  const budgetEl = document.getElementById("sim-budget");
  const outputEl = document.getElementById("sim-output");

  if (goalEl && outputEl) {
    function updateRecommendation() {
      const goal = goalEl.value, studio = studioEl.value, budget = budgetEl.value;
      let packName = "Pack Gold (128 900 F CFA - 3 mois)";
      let title = "Pack Gold — 128 900 F CFA (3 mois)";
      let reason = "Idéal pour générer des prospects : Site Pro Niveau 3, SEO/SEA offerts, 4 vidéos + 1 podcast/mois, dossier Encoche Bleue et 30 000 partages.";

      if (goal === "domination" || budget === "high") {
        packName = "Pack Diamant (240 900 F CFA - 6 mois)";
        title = "Pack Diamant — 240 900 F CFA (6 mois)";
        reason = "Notre formule Prestige 360° : Site Premium Niveau 5, Certification Multi-réseaux Encoche Bleue, 4 lives/mois, 12 vidéos, 3 podcasts et 5 licences Office à vie.";
      } else if (goal === "ecommerce") {
        packName = "Pack Platine (183 900 F CFA - 4 mois)";
        title = "Pack Platine — 183 900 F CFA (4 mois)";
        reason = "Inclut votre boutique E-Commerce Niveau 4, 1 Certification Encoche Bleue offerte, 8 vidéos promo, 40 000 partages/mois et vos supports imprimés.";
      } else if (budget === "low" && studio === "no") {
        packName = "Pack Bronze (59 900 F CFA - 1 mois)";
        title = "Pack Bronze — 59 900 F CFA (1 mois)";
        reason = "Parfait pour démarrer proprement : Site vitrine essentiel, fiche Google Maps, gestion réseaux sociaux et 10 000 partages.";
      } else if (budget === "low" && studio === "yes") {
        packName = "Pack Argent (89 900 F CFA - 2 mois)";
        title = "Pack Argent — 89 900 F CFA (2 mois)";
        reason = "Inclut votre Logo gratuit, Site vitrine personnalisé Niveau 2 et 2 Lives boostés (1 000 spectateurs).";
      }

      outputEl.innerHTML = `
        <div>
          <span class="text-[11px] uppercase tracking-wider text-red-300 font-bold">✨ Recommandation Premium Agency</span>
          <p class="font-display text-lg font-extrabold text-white mt-0.5">${title}</p>
          <p class="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">${reason}</p>
        </div>
        <button type="button" onclick="selectPack('${packName}')" class="btn-pill-red inline-flex items-center gap-3 pl-5 pr-2 py-2.5 rounded-full font-display font-bold text-xs sm:text-sm shrink-0 cursor-pointer">
          <span>Sélectionner ce pack</span>
          <span class="arrow-circle w-7 h-7 rounded-full bg-white text-brand-red flex items-center justify-center font-bold">→</span>
        </button>
      `;
    }
    goalEl.addEventListener("change", updateRecommendation);
    studioEl.addEventListener("change", updateRecommendation);
    budgetEl.addEventListener("change", updateRecommendation);
    updateRecommendation();
  }

  const tabsEl = document.getElementById("paMpTabs");
  const cardEl = document.getElementById("paMpCard");
  if (tabsEl && cardEl) {
    const mobilePacksData = [
      { name: "Bronze", price: "59 900 F CFA", duration: "1 mois", badge: "Démarrage rapide", value: "Pack Bronze (59 900 F CFA - 1 mois)", items: ["Site vitrine essentiel Niveau 1 (1 an)", "Fiche Google Maps officielle", "Gestion réseaux sociaux + Audit gratuit", "10 000 partages mensuels via nos relais", "Encoche Bleue en option"] },
      { name: "Argent", price: "89 900 F CFA", duration: "2 mois", badge: "Visibilité locale", value: "Pack Argent (89 900 F CFA - 2 mois)", items: ["Tout le Pack Bronze inclus", "Site vitrine personnalisé Niveau 2", "Logo gratuit + Charte Graphique Niv. 1", "2 Lives boostés (1 000 spectateurs)", "10 000 partages / mois"] },
      { name: "Gold ★", price: "128 900 F CFA", duration: "3 mois", badge: "Le plus choisi", value: "Pack Gold (128 900 F CFA - 3 mois)", items: ["Site Pro Niveau 3 + SEO & SEA gratuits", "4 vidéos promo + 1 podcast / mois", "2 Lives boostés + 30 000 partages / mois", "Accompagnement dossier Encoche Bleue ✓", "20 statuts WhatsApp / semaine"] },
      { name: "Platine", price: "183 900 F CFA", duration: "4 mois", badge: "E-Commerce & Badge ✓", value: "Pack Platine (183 900 F CFA - 4 mois)", items: ["Site E-Commerce Niveau 4 qui vend", "Certification Encoche Bleue (1 réseau) ✓", "8 vidéos promo + 2 podcasts + 3 lives", "40 000 partages / mois + Print complet", "Formation équipe + 3 Pack Office à vie"] },
      { name: "Diamant", price: "240 900 F CFA", duration: "6 mois", badge: "Prestige 360°", value: "Pack Diamant (240 900 F CFA - 6 mois)", items: ["Site Premium Niveau 5 + SEO prioritaire", "Certification Multi-réseaux Encoche Bleue ✓", "4 lives/mois (+2 000 spectateurs) + 12 vidéos", "200 cartes + 200 flyers + 2 kakémonos", "Formation équipe + 5 Pack Office à vie"] }
    ];

    function renderMobilePack(idx) {
      const p = mobilePacksData[idx];
      Array.from(tabsEl.children).forEach((btn, i) => btn.classList.toggle("active", i === idx));
      cardEl.innerHTML = `
        <div class="flex items-center justify-between">
          <span class="badge-red">${p.badge}</span>
          <span class="text-xs text-slate-300 font-semibold">Durée : ${p.duration}</span>
        </div>
        <h4 class="font-display text-2xl font-extrabold text-white mt-3">Pack ${p.name.replace(" ★", "")}</h4>
        <p class="font-display text-3xl font-extrabold text-red-400 mt-1">${p.price}</p>
        <ul class="mt-4 space-y-2 text-sm text-slate-200">
          ${p.items.map(it => `<li class="flex items-start gap-2"><span class="text-emerald-400 font-bold">✓</span><span>${it}</span></li>`).join("")}
        </ul>
        <button type="button" onclick="selectPack('${p.value}')" class="btn-pill-red w-full mt-5 flex items-center justify-between pl-6 pr-2.5 py-3 rounded-full font-display font-bold text-sm cursor-pointer">
          <span>Choisir ce pack</span>
          <span class="arrow-circle w-8 h-8 rounded-full bg-white text-brand-red flex items-center justify-center font-bold">→</span>
        </button>
      `;
    }

    mobilePacksData.forEach((p, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pa-mp-tab" + (idx === 2 ? " active" : "");
      b.textContent = p.name;
      b.addEventListener("click", () => renderMobilePack(idx));
      tabsEl.appendChild(b);
    });
    renderMobilePack(2);
  }

  const avgRange = document.getElementById("roiAvgRange");
  const clientsRange = document.getElementById("roiClientsRange");
  if (avgRange && clientsRange) {
    const avgVal = document.getElementById("roiAvgVal");
    const clientsVal = document.getElementById("roiClientsVal");
    const totalRev = document.getElementById("roiTotalRevenue");
    const quarterRev = document.getElementById("roiQuarterRevenue");

    function calcRoi() {
      const avg = parseInt(avgRange.value, 10);
      const cls = parseInt(clientsRange.value, 10);
      const monthly = avg * cls;
      avgVal.textContent = avg.toLocaleString("fr-FR") + " F CFA";
      clientsVal.textContent = cls + " clients";
      totalRev.textContent = monthly.toLocaleString("fr-FR") + " F CFA / mois";
      quarterRev.innerHTML = `Soit <strong>${(monthly * 3).toLocaleString("fr-FR")} F CFA</strong> sur la durée d'un Pack Gold (3 mois).`;
    }
    avgRange.addEventListener("input", calcRoi);
    clientsRange.addEventListener("input", calcRoi);
  }

  const qPack = document.getElementById("quotePackSelect");
  const qQty = document.getElementById("quoteOfficeQty");
  if (qPack && qQty) {
    const qTotal = document.getElementById("quoteTotalDisplay");
    const qCopy = document.getElementById("quoteCopyBtn");
    const qWa = document.getElementById("quoteWaBtn");

    function getQuoteSummary() {
      const opt = qPack.options[qPack.selectedIndex];
      const base = parseInt(opt.value, 10);
      const label = opt.dataset.label;
      const qty = Math.max(0, parseInt(qQty.value || "0", 10));
      const total = base + qty * 4999;
      qTotal.textContent = total.toLocaleString("fr-FR") + " F CFA";
      return { label, qty, total };
    }
    qPack.addEventListener("change", getQuoteSummary);
    qQty.addEventListener("input", getQuoteSummary);

    qCopy?.addEventListener("click", () => {
      const { label, qty, total } = getQuoteSummary();
      const txt = `DEVIS PREMIUM AGENCY\n• Formule : ${label}\n• Licences Pack Office à vie : ${qty}\n• Total : ${total.toLocaleString("fr-FR")} F CFA`;
      navigator.clipboard?.writeText(txt);
      qCopy.textContent = "✓ Copié !";
      setTimeout(() => { qCopy.textContent = "Copier"; }, 2000);
    });

    qWa?.addEventListener("click", () => {
      const { label, qty, total } = getQuoteSummary();
      const msg = `Bonjour Premium Agency, voici le devis que j'ai généré sur votre site :%0A• Formule : ${encodeURIComponent(label)}%0A• Licences Office à vie : ${qty}%0A• Total estimé : ${encodeURIComponent(total.toLocaleString("fr-FR") + " F CFA")}`;
      window.open(`https://wa.me/${AGENCY_CONFIG.whatsappNumber}?text=${msg}`, "_blank");
    });
  }

  const toastEl = document.getElementById("paSocialToast");
  const toastMsg = document.getElementById("paToastMsg");
  const toastClose = document.getElementById("paToastClose");
  let toastDismissed = false;

  toastClose?.addEventListener("click", () => {
    toastDismissed = true;
    toastEl?.classList.remove("show");
  });

  const liveEvents = [
    "Demande d'activation Encoche Bleue WhatsApp & Instagram enregistrée à Lomé.",
    "Une entreprise vient de réserver sa place pour passer en Live sur le site.",
    "Un commerce à Tokoin vient de souscrire au Pack Gold (3 mois).",
    "Nouvelle demande d'Audit Gratuit enregistrée à Totsi.",
    "Activation de 3 licences Pack Office à vie confirmée à Lomé."
  ];
  let eventIdx = 0;

  function triggerToast() {
    if (toastDismissed || !toastEl || !toastMsg) return;
    toastMsg.textContent = liveEvents[eventIdx % liveEvents.length];
    eventIdx++;
    toastEl.classList.add("show");
    setTimeout(() => toastEl.classList.remove("show"), 5500);
  }

  setTimeout(triggerToast, 7000);
  setInterval(triggerToast, 26000);
}

function initLeadForm() {
  const form = document.getElementById("lead-form");
  if (!form) return;

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const submitBtn = document.getElementById("lead-submit-btn");
    const submitText = document.getElementById("lead-submit-text");
    const statusBox = document.getElementById("form-status");

    const name = document.getElementById("lead-name").value.trim();
    const company = document.getElementById("lead-company").value.trim();
    const phone = document.getElementById("lead-phone").value.trim();
    const email = document.getElementById("lead-email").value.trim();
    const pack = document.getElementById("lead-pack").value;
    const msg = document.getElementById("lead-message").value.trim();

    const waText = `Bonjour *Premium Agency*,\n\nJe souhaite démarrer un accompagnement :\n• *Nom :* ${name}\n• *Entreprise :* ${company}\n• *Téléphone :* ${phone}${email ? `\n• *Email :* ${email}` : ""}\n• *Formule choisie :* ${pack}\n• *Objectif :* ${msg || "Audit et lancement"}`;
    const waNumber = AGENCY_CONFIG.whatsappNumber.replace(/[^0-9]/g, "");
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waText)}`;

    submitBtn.disabled = true;
    submitText.textContent = "Envoi en cours (Email & WhatsApp)...";

    try {
      const formData = new FormData(this);
      await fetch(AGENCY_CONFIG.formspreeEndpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });

      statusBox.className = "rounded-xl p-3.5 text-sm font-medium bg-emerald-500/20 border border-emerald-500/40 text-emerald-200";
      statusBox.textContent = "✓ Demande enregistrée par email ! Ouverture de WhatsApp en cours...";
      statusBox.classList.remove("hidden");
    } catch (err) {
      statusBox.className = "rounded-xl p-3.5 text-sm font-medium bg-amber-500/20 border border-amber-500/40 text-amber-200";
      statusBox.textContent = "Redirection vers WhatsApp pour finaliser votre demande...";
      statusBox.classList.remove("hidden");
    }

    window.open(waUrl, "_blank");
    submitBtn.disabled = false;
    submitText.textContent = "Valider (Email + WhatsApp instantané)";
  });
}

function initScrollTopAndModals() {
  ["poster-modal", "live-booking-modal", "media-modal", "ad-spot-modal"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("click", e => {
        if (e.target === el) {
          el.classList.add("hidden");
          el.classList.remove("flex");
          document.body.style.overflow = "";
        }
      });
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      window.closePosterModal();
      window.closeLiveBookingModal();
      window.closeAdModal();
      window.closeMediaModal();
      window.toggleDrawer(false);
    }
  });

  const btn = document.getElementById("paScrollTopBtn");
  const circle = document.getElementById("paScrollTopCircle");
  const pctEl = document.getElementById("paScrollTopPct");
  if (!btn || !circle || !pctEl) return;

  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  circle.style.strokeDasharray = `${circumference}`;

  function onScrollUpdate() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    const maxScroll = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100))) : 0;

    circle.style.strokeDashoffset = circumference - (pct / 100) * circumference;
    pctEl.textContent = pct + "%";
    btn.classList.toggle("visible", scrollTop > 180);
  }

  window.addEventListener("scroll", onScrollUpdate, { passive: true });
  window.addEventListener("resize", onScrollUpdate, { passive: true });
  onScrollUpdate();

  btn.addEventListener("click", e => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ==========================================================================
   POINT D'ENTRÉE UNIQUE AU CHARGEMENT DU DOM
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".js-phone-display").forEach(el => (el.textContent = AGENCY_CONFIG.phoneDisplay));
  document.querySelectorAll(".js-email-display").forEach(el => (el.textContent = AGENCY_CONFIG.email));
  document.querySelectorAll(".js-address-display").forEach(el => (el.textContent = AGENCY_CONFIG.address));
  document.querySelectorAll("[data-social]").forEach(link => {
    const network = link.getAttribute("data-social");
    if (AGENCY_CONFIG.socials[network]) link.href = AGENCY_CONFIG.socials[network];
  });

  AGENCY_CONFIG.posters.forEach((p, idx) => {
    const img = document.getElementById("poster-img-" + idx);
    if (img) img.src = p.image;
  });
  window.hydratePosterThumbnails();

  renderShowcase();
  startShowcaseAutoplay();
  window.switchDarkTab(0);
  initScrollAnimations();
  startCountdown();
  initBroadcastCarousel();
  initLiveInteractions();
  initBeforeAfterSlider();
  initPodcastHub();
  initSimulatorsAndTools();
  initLeadForm();
  initScrollTopAndModals();
});