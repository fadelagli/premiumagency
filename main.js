/* ==========================================================================
   PREMIUM AGENCY — SCRIPT PRINCIPAL (main.js)
   Modifiez simplement l'objet AGENCY_CONFIG ci-dessous pour gérer vos liens,
   numéros, affiches et vidéos/images dans assets/.
   ========================================================================== */

const AGENCY_CONFIG = {
  // 1. Numéro WhatsApp officiel (Format international sans + ni espace)
  whatsappNumber: "22873223939",

  // 2. Numéro de téléphone affiché sur le site
  phoneDisplay: "+228 73 22 39 39",

  // 3. Endpoint Formspree pour réception par Email
  formspreeEndpoint: "https://formspree.io/f/mgakbjdr",

  // 4. Email & Adresse affichés
  email: "contact@premium-agency.tg",
  address: "Lomé, Togo",

  // 5. VOS RÉSEAUX SOCIAUX (Collez vos liens complets entre les guillemets)
  socials: {
    facebook: "#",   // <-- COLLEZ VOTRE LIEN FACEBOOK ICI
    instagram: "#",  // <-- COLLEZ VOTRE LIEN INSTAGRAM ICI
    tiktok: "#",     // <-- COLLEZ VOTRE LIEN TIKTOK ICI
    youtube: "#",    // <-- COLLEZ VOTRE LIEN YOUTUBE ICI
    linkedin: "#"    // <-- COLLEZ VOTRE LIEN LINKEDIN ICI
  },

  // 6. VOS 3 AFFICHES OFFICIELLES (Deck en éventail sous le Hero)
  // Pour utiliser vos propres images : mettez-les dans assets/images/ et écrivez ex: "assets/images/affiche-1.jpg"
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

  // 7. GALERIE MÉDIAS STUDIO & RÉALISATIONS (N°1 à N°6)
  // - image : chemin local ("assets/images/media-1.jpg") ou URL
  // - videoSrc : optionnel ! Chemin vidéo MP4 local ("assets/videos/live-1.mp4") ou lien Embed YouTube
  showcaseItems: [
    {
      num: "N°1",
      tag: "N°1 · STUDIO LIVE",
      title: "Émission Business & Vente en Direct",
      guest: "Diffusion boostée auprès de +2 000 spectateurs qualifiés à Lomé",
      image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
      videoSrc: "" // Ex: "assets/videos/emission-live.mp4"
    },
    {
      num: "N°2",
      tag: "N°2 · PODCAST SIGNATURE",
      title: "Parole aux Entrepreneurs & Dirigeants",
      guest: "Interview plateau 4K & capsules virales pour les réseaux sociaux",
      image: "https://images.unsplash.com/photo-1589903308904-1010c2294adc?auto=format&fit=crop&w=800&q=80",
      videoSrc: "" // Ex: "assets/videos/podcast-1.mp4"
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

// Données des 4 Pôles d'expertise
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

let currentShowcaseIdx = 0;
let showcaseInterval = null;
let isPlaying = true;

document.addEventListener("DOMContentLoaded", () => {
  // 1. Injection des coordonnées et réseaux sociaux partout sur la page
  document.querySelectorAll(".js-phone-display").forEach(el => (el.textContent = AGENCY_CONFIG.phoneDisplay));
  document.querySelectorAll(".js-email-display").forEach(el => (el.textContent = AGENCY_CONFIG.email));
  document.querySelectorAll(".js-address-display").forEach(el => (el.textContent = AGENCY_CONFIG.address));

  document.querySelectorAll("[data-social]").forEach(link => {
    const network = link.getAttribute("data-social");
    if (AGENCY_CONFIG.socials[network]) {
      link.href = AGENCY_CONFIG.socials[network];
    }
  });

  // 2. Injection des 3 affiches du Hero
  AGENCY_CONFIG.posters.forEach((p, idx) => {
    const img = document.getElementById("poster-img-" + idx);
    if (img) img.src = p.image;
  });

  // 3. Initialisation Galerie Studio & Onglets
  renderShowcase();
  startShowcaseAutoplay();
  switchDarkTab(0);
  initScrollAnimations();
  startCountdown();
});

// ==========================================================================
// GALERIE MÉDIAS INTERACTIVE (N°1 à N°6 + LECTURE VIDÉO/IMAGE)
// ==========================================================================
function renderShowcase() {
  const items = AGENCY_CONFIG.showcaseItems;
  const active = items[currentShowcaseIdx];

  document.getElementById("showcase-main-img").src = active.image;
  document.getElementById("showcase-overlay-tag").textContent = active.tag;
  document.getElementById("showcase-overlay-title").textContent = active.title;
  document.getElementById("showcase-caption-tag").textContent = active.tag;
  document.getElementById("showcase-caption-title").textContent = active.title;
  document.getElementById("showcase-caption-guest").textContent = active.guest;

  const badge = document.getElementById("showcase-media-badge");
  badge.textContent = active.videoSrc ? "▶ Lancer la vidéo" : "🔍 Agrandir le visuel";

  const thumbsContainer = document.getElementById("showcase-thumbs-grid");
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

  const tabsContainer = document.getElementById("showcase-tabs");
  tabsContainer.innerHTML = items
    .map(
      (item, idx) => `
    <button onclick="selectShowcase(${idx})" class="pb-2 px-1 font-display font-bold text-xs sm:text-sm border-b-2 transition cursor-pointer shrink-0 ${
        idx === currentShowcaseIdx ? "border-brand-red text-brand-dark" : "border-transparent text-slate-400 hover:text-brand-dark"
      }">
      ${item.num}
    </button>
  `
    )
    .join("");
}

function selectShowcase(idx) {
  currentShowcaseIdx = idx;
  renderShowcase();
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

function toggleShowcaseAutoplay() {
  isPlaying = !isPlaying;
  document.getElementById("showcase-play-icon").textContent = isPlaying ? "❚❚" : "▶";
}

function openActiveMedia() {
  const active = AGENCY_CONFIG.showcaseItems[currentShowcaseIdx];
  const modal = document.getElementById("media-modal");
  const body = document.getElementById("media-modal-body");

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
}

function closeMediaModal() {
  const modal = document.getElementById("media-modal");
  document.getElementById("media-modal-body").innerHTML = "";
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

// ==========================================================================
// ONGLETS SECTION SOMBRE, CHRONOGRAMME, MENU DRAWER & AFFICHES
// ==========================================================================
function switchDarkTab(index) {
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
  document.getElementById("dark-tab-panel").innerHTML = `
    <p class="text-xs font-bold text-blue-400 uppercase tracking-wider">${pole.badge}</p>
    <h3 class="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1.5">${pole.title}</h3>
    <p class="text-slate-300 text-sm sm:text-base mt-2">${pole.desc}</p>
    <div class="mt-6">
      <span class="text-[11px] font-bold uppercase tracking-widest text-slate-400 block mb-3">DÉTAIL DES PRESTATIONS</span>
      <div class="divide-y divide-white/10 border-t border-b border-white/10">
        ${pole.items
          .map(
            it => `
          <div class="py-4">
            <p class="font-display font-bold text-white text-base sm:text-lg">${it.name}</p>
            <p class="text-sm text-slate-400 mt-1">${it.role}</p>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  `;
}

function toggleExtraSteps() {
  const extra = document.getElementById("extra-steps");
  const icon = document.getElementById("extra-steps-icon");
  const label = document.getElementById("extra-steps-label");
  const isHidden = extra.classList.contains("hidden");
  extra.classList.toggle("hidden");
  icon.textContent = isHidden ? "−" : "+";
  label.textContent = isHidden ? "Réduire le processus" : "Voir le processus complet";
}

function toggleDrawer(open) {
  const drawer = document.getElementById("fullscreen-drawer");
  if (open) {
    drawer.classList.remove("hidden");
    drawer.classList.add("flex");
    document.body.style.overflow = "hidden";
  } else {
    drawer.classList.add("hidden");
    drawer.classList.remove("flex");
    document.body.style.overflow = "";
  }
}

function openPosterModal() {
  const grid = document.getElementById("poster-modal-grid");
  grid.innerHTML = AGENCY_CONFIG.posters
    .map(
      p => `
    <div class="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
      <img src="${p.image}" alt="${p.title}" class="w-full h-64 object-cover" />
      <div class="p-4">
        <h4 class="font-display font-bold text-brand-dark text-sm">${p.title}</h4>
        <p class="text-xs text-slate-500 mt-1">${p.subtitle}</p>
      </div>
    </div>
  `
    )
    .join("");
  const modal = document.getElementById("poster-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closePosterModal() {
  const modal = document.getElementById("poster-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function toggleFaq(btn) {
  const content = btn.nextElementSibling;
  const icon = btn.querySelector("span:last-child");
  content.classList.toggle("hidden");
  icon.textContent = content.classList.contains("hidden") ? "+" : "−";
}

function selectPack(packName) {
  document.getElementById("lead-pack").value = packName;
  document.getElementById("audit").scrollIntoView({ behavior: "smooth" });
}

// ==========================================================================
// FORMULAIRE DOUBLE ENVOI : FORMSPREE (EMAIL) + WHATSAPP SIMULTANÉS
// ==========================================================================
document.getElementById("lead-form").addEventListener("submit", async function (e) {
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

  // Préparation du message WhatsApp
  const waText = `Bonjour *Premium Agency*,

Je souhaite démarrer un accompagnement :
• *Nom :* ${name}
• *Entreprise :* ${company}
• *Téléphone :* ${phone}${email ? `
• *Email :* ${email}` : ""}
• *Formule choisie :* ${pack}
• *Objectif :* ${msg || "Audit et lancement"}`;
  const waNumber = AGENCY_CONFIG.whatsappNumber.replace(/[^0-9]/g, "");
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waText)}`;

  // État chargement bouton
  submitBtn.disabled = true;
  submitText.textContent = "Envoi en cours (Email & WhatsApp)...";

  // 1. Envoi asynchrone vers Formspree (réception Email)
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

  // 2. Ouverture immédiate de WhatsApp avec le message pré-rempli
  window.open(waUrl, "_blank");

  submitBtn.disabled = false;
  submitText.textContent = "Valider (Email + WhatsApp instantané)";
});

// ==========================================================================
// COMPTEUR TEMPS RÉEL & ANIMATIONS AU SCROLL
// ==========================================================================
function startCountdown() {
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
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".reveal-on-scroll").forEach(el => observer.observe(el));
}

 document.addEventListener('DOMContentLoaded', () => {
  const hero = document.getElementById('broadcastCarousel');
  if (!hero) return;

  const slides = Array.from(hero.querySelectorAll('.bh-slide'));
  const chaptersContainer = document.getElementById('bhChapters');
  const prevBtn = document.getElementById('bhPrev');
  const nextBtn = document.getElementById('bhNext');
  const playPauseBtn = document.getElementById('bhPlayPauseBtn');
  const muteBtn = document.getElementById('bhMuteBtn');
  const counterEl = document.getElementById('bhCounter');

  let current = 0;
  let isPaused = false;
  let isMuted = true;
  let startTime = 0;
  let elapsedBeforePause = 0;
  let rafId = null;

  const pad = (n) => String(n).padStart(2, '0');

  // 1. Créer les chapitres de progression en bas
  const chapters = slides.map((slide, idx) => {
    const label = slide.dataset.label || `${pad(idx + 1)} • DIFFUSION`;
    const btn = document.createElement('button');
    btn.className = 'bh-chapter' + (idx === 0 ? ' active' : '');
    btn.innerHTML = `
      <span class="bh-chapter-label">${label}</span>
      <div class="bh-bar-bg"><div class="bh-bar-fill"></div></div>
    `;
    btn.addEventListener('click', () => switchSlide(idx));
    chaptersContainer.appendChild(btn);
    return {
      btn,
      fill: btn.querySelector('.bh-bar-fill')
    };
  });

  function updateCounter() {
    if (counterEl) {
      counterEl.textContent = `${pad(current + 1)} / ${pad(slides.length)}`;
    }
  }

  function syncVideos() {
    slides.forEach((slide, idx) => {
      const video = slide.querySelector('video');
      if (!video) return;
      video.muted = isMuted;
      if (idx === current && !isPaused) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }

  function animateBar(timestamp) {
    if (isPaused) return;
    if (!startTime) startTime = timestamp - elapsedBeforePause;

    const duration = parseInt(slides[current].dataset.duration || 7000, 10);
    const elapsed = timestamp - startTime;
    const progress = Math.min((elapsed / duration) * 100, 100);

    chapters[current].fill.style.width = progress + '%';

    if (elapsed >= duration) {
      switchSlide((current + 1) % slides.length);
    } else {
      rafId = requestAnimationFrame(animateBar);
    }
  }

  function switchSlide(nextIndex) {
    cancelAnimationFrame(rafId);

    // Réinitialiser la slide précédente
    slides[current].classList.remove('active');
    chapters[current].btn.classList.remove('active');
    chapters[current].fill.style.width = '0%';

    // Activer la nouvelle slide
    current = (nextIndex + slides.length) % slides.length;
    slides[current].classList.add('active');
    chapters[current].btn.classList.add('active');

    const activeVideo = slides[current].querySelector('video');
    if (activeVideo) activeVideo.currentTime = 0;

    elapsedBeforePause = 0;
    startTime = 0;
    updateCounter();
    syncVideos();

    if (!isPaused) {
      rafId = requestAnimationFrame(animateBar);
    }
  }

  // Boutons Flèches
  prevBtn.addEventListener('click', () => switchSlide(current - 1));
  nextBtn.addEventListener('click', () => switchSlide(current + 1));

  // Bouton Play / Pause
  playPauseBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    playPauseBtn.textContent = isPaused ? '▶' : '❚❚';
    if (isPaused) {
      cancelAnimationFrame(rafId);
      elapsedBeforePause = performance.now() - startTime;
    } else {
      startTime = 0;
      rafId = requestAnimationFrame(animateBar);
    }
    syncVideos();
  });

  // Bouton Son ON / OFF pour les vidéos publicitaires
  muteBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    muteBtn.textContent = isMuted ? '🔇' : '🔊';
    syncVideos();
  });

  // Navigation au clavier (Flèches gauche / droite)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') switchSlide(current - 1);
    if (e.key === 'ArrowRight') switchSlide(current + 1);
  });

  // Swipe tactile sur mobile
  let touchX = 0;
  hero.addEventListener('touchstart', (e) => {
    touchX = e.changedTouches[0].screenX;
  }, { passive: true });

  hero.addEventListener('touchend', (e) => {
    const diff = touchX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? switchSlide(current + 1) : switchSlide(current - 1);
    }
  }, { passive: true });

  // Démarrage
  updateCounter();
  syncVideos();
  rafId = requestAnimationFrame(animateBar);



    // =========================================================================
    // 1. GESTION COMPLÈTE & AUTONOME DE "NOS AFFICHES & CAMPAGNES"
    // =========================================================================
    window.POSTERS_DATA = window.POSTERS_DATA || [
      {
        src: "assets/images/affiche-1.jpg",
        fallback: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=900&q=85",
        tag: "CAMPAGNE 01 • VISIBILITÉ 360°",
        title: "Propulsez Votre Marque à Lomé",
        desc: "Sites web haute conversion, référencement Google SEO/SEA et 40 000+ partages mensuels."
      },
      {
        src: "assets/images/affiche-2.jpg",
        fallback: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=900&q=85",
        tag: "CAMPAGNE 02 • STUDIO LIVE & PODCAST",
        title: "Plateau Direct & Émissions 4K",
        desc: "Passez en direct depuis notre studio (Rue 304 TOT) devant +2 000 spectateurs ciblés."
      },
      {
        src: "assets/images/affiche-3.jpg",
        fallback: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=900&q=85",
        tag: "CAMPAGNE 03 • ENCOCHE BLEUE ✓",
        title: "Certification Officielle Multi-Réseaux",
        desc: "Obtenez votre badge vérifié officiel sur WhatsApp Business, Facebook, Instagram et TikTok."
      }
    ];

    window.hydratePosterThumbnails = function() {
      const list = window.POSTERS_DATA || [];
      list.forEach((item, idx) => {
        const img = document.getElementById(`poster-img-${idx}`);
        if (!img) return;
        const targetSrc = item.src || item.url || item.image || item.fallback;
        if (targetSrc && (!img.getAttribute('src') || img.getAttribute('src') === '')) {
          img.src = targetSrc;
        }
        img.onerror = function() {
          if (item.fallback && this.src !== item.fallback) {
            this.src = item.fallback;
          }
        };
      });
    };

    window.openPosterModal = function() {
      const modal = document.getElementById('poster-modal');
      const grid = document.getElementById('poster-modal-grid');
      if (!modal || !grid) return;

      const list = window.POSTERS_DATA || [];
      grid.innerHTML = list.map((p, idx) => {
        const imgSrc = p.src || p.url || p.image || p.fallback || '';
        const fbSrc = p.fallback || 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=900&q=85';
        const title = (p.title || p.alt || `Affiche Officielle 0${idx + 1}`).replace(/</g, '&lt;');
        const tag = (p.tag || `VISUEL 0${idx + 1}`).replace(/</g, '&lt;');
        const desc = (p.desc || 'Campagne officielle Premium Agency — Rue 304 TOT, Lomé.').replace(/</g, '&lt;');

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
      }).join('');

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden';
    };

    window.closePosterModal = function() {
      const modal = document.getElementById('poster-modal');
      if (!modal) return;
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = '';
    };

    // =========================================================================
    // 2. FALLBACKS FLUIDES POUR MENU, PÔLES, FAQ, PACKS & COMPTEUR
    // =========================================================================
    window.toggleDrawer = window.toggleDrawer || function(open) {
      const d = document.getElementById('fullscreen-drawer');
      if (!d) return;
      if (open) { d.classList.remove('hidden'); d.classList.add('flex'); document.body.style.overflow = 'hidden'; }
      else { d.classList.add('hidden'); d.classList.remove('flex'); document.body.style.overflow = ''; }
    };

    window.selectPack = window.selectPack || function(packLabel) {
      const sel = document.getElementById('lead-pack');
      if (sel) {
        let found = false;
        Array.from(sel.options).forEach(opt => {
          if (opt.value === packLabel || opt.text.includes(packLabel)) {
            sel.value = opt.value;
            found = true;
          }
        });
        if (!found) {
          const opt = new Option(packLabel, packLabel, true, true);
          sel.add(opt);
        }
      }
      document.getElementById('audit')?.scrollIntoView({ behavior: 'smooth' });
    };

    window.toggleFaq = window.toggleFaq || function(btn) {
      const content = btn.nextElementSibling;
      const icon = btn.querySelector('span:last-child');
      if (!content) return;
      const isHidden = content.classList.contains('hidden');
      content.classList.toggle('hidden', !isHidden);
      if (icon) icon.textContent = isHidden ? '−' : '+';
    };

    document.addEventListener('DOMContentLoaded', () => {
      window.hydratePosterThumbnails();

      // Fermeture des modales au clic sur le fond sombre ou touche Échap
      ['poster-modal', 'live-booking-modal', 'media-modal', 'ad-spot-modal'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('click', (e) => {
            if (e.target === el) {
              el.classList.add('hidden');
              el.classList.remove('flex');
              document.body.style.overflow = '';
            }
          });
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          window.closePosterModal();
          if (typeof closeLiveBookingModal === 'function') closeLiveBookingModal();
          if (typeof closeAdModal === 'function') closeAdModal();
          window.toggleDrawer(false);
        }
      });

      // Swipe tactile sur le Carrousel 4K pour mobile
      const carousel = document.getElementById('broadcastCarousel');
      if (carousel) {
        let touchStartX = 0;
        carousel.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
        carousel.addEventListener('touchend', (e) => {
          const diff = e.changedTouches[0].screenX - touchStartX;
          if (Math.abs(diff) > 45) {
            if (diff < 0) document.getElementById('bhNext')?.click();
            else document.getElementById('bhPrev')?.click();
          }
        }, { passive: true });
      }

      // Bouton Haut de Page avec pourcentage de progression circulaire
      const scrollBtn = document.getElementById('paScrollTopBtn');
      const progressCircle = document.getElementById('paScrollTopCircle');
      const pctLabel = document.getElementById('paScrollTopPct');
      const circumference = 2 * Math.PI * 22; // 138.23

      function updateScrollProgress() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100))) : 0;

        if (progressCircle) {
          progressCircle.style.strokeDashoffset = circumference - (pct / 100) * circumference;
        }
        if (pctLabel) {
          pctLabel.textContent = pct + '%';
        }
        if (scrollBtn) {
          scrollBtn.classList.toggle('visible', scrollTop > 260);
        }
      }

      window.addEventListener('scroll', updateScrollProgress, { passive: true });
      updateScrollProgress();

      scrollBtn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
});