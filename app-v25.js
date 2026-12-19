"use strict";

/* === Config (Single Source of Truth) === */
const WHATSAPP_NUMBER = "201223862890";
const SITE_URL = "https://20069213.github.io/abdo-web-studio/";

const BASE_PRICES_EGP = {
  "landing": 1500,
  "personal": 2500,
  "custom-website": 3000,
  "business": 3500,
  "restaurant": 4500,
  "online-store": 6000,
  "interactive": 4500,
  "ai": 7500,
  "other": 3000
};

const PKG_BASE_EGP = [1500, 3500, 6000];

const CURRENCY_CONFIG = {
  EGP: { rate: 1, arLabel: "ج.م (مبدئي)", enLabel: "EGP (est.)", sym: "ج.م" },
  SAR: { rate: 0.075, arLabel: "ر.س (تقديري)", enLabel: "SAR (est.)", sym: "ر.س" },
  USD: { rate: 0.02, arLabel: "$ (تقديري)", enLabel: "USD (est.)", sym: "$" }
};

const projectDetails = {
  "abdo-web": {
    title: "ABDO WEB STUDIO",
    category: { ar: "مشروع شخصي • Portfolio", en: "Personal Project • Portfolio" },
    description: {
      ar: "الموقع الشخصي لعبدو سعد، وهو معرض أعمال رقمي لعرض المشاريع والخدمات والمهارات. متجاوب مع الهواتف والكمبيوتر ويضم معرض صور تفاعلي وحاسبة تقديرية.",
      en: "Abdo Saad's personal portfolio website showcasing projects, services and skills with responsive layouts, interactive showcase and an estimator."
    },
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "GitHub Pages"],
    status: { ar: "الحالة: موقع شخصي منشور ويعمل على الإنترنت.", en: "Status: Published personal website available online." },
    url: SITE_URL
  },
  "abdo-food": {
    title: "ABDO FOOD",
    category: { ar: "مشروع تجريبي • مطعم", en: "Demo Project • Restaurant" },
    description: {
      ar: "موقع مطعم تجريبي لعرض الأكلات والمشروبات والحلويات بطريقة منظمة، مع بحث وتصنيفات وسلة طلبات تفاعلية.",
      en: "A restaurant demo website for presenting food, drinks and desserts with search, categories and an interactive order cart."
    },
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    status: { ar: "الحالة: مشروع تجريبي. يمكنك فتح صفحة المطعم لمعاينته.", en: "Status: Demo project. Open the restaurant page to preview it." },
    url: "food.html"
  },
  "abdo-store": {
    title: "ABDO STORE",
    category: { ar: "مشروع تجريبي • متجر إلكتروني", en: "Demo Project • E-commerce" },
    description: {
      ar: "متجر إلكتروني تجريبي لعرض المنتجات وتنظيمها في تصنيفات، مع بحث فوري وسلة مشتريات تفاعلية.",
      en: "An online store demo displaying products in categories with instant search and an interactive shopping cart."
    },
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    status: { ar: "الحالة: مشروع تجريبي. يمكنك فتح صفحة المتجر لمعاينته.", en: "Status: Demo project. Open the store page to preview it." },
    url: "store.html"
  },
  "abdo-edu": {
    title: "ABDO EDUCATION",
    category: { ar: "منصة تعليمية • مشروع حي", en: "Educational Platform • Live Project" },
    description: {
      ar: "منصة تعليمية متكاملة مخصصة لطلاب تانية بكالوريا، توفر ملخصات الدروس والكتب والتقييمات ونظام تسجيل دخول عبر Firebase.",
      en: "An educational platform for second-year secondary students featuring lesson summaries, textbooks, evaluations and Firebase authentication."
    },
    technologies: ["HTML5", "CSS3", "JavaScript", "Firebase Auth", "GitHub Pages"],
    status: { ar: "الحالة: منصة حية ومنشورة على الإنترنت.", en: "Status: Live and published online." },
    url: "https://20069213.github.io/abdo-education/"
  },
  "joes-pizza": {
    title: "Joe's Pizza",
    category: { ar: "موقع خارجي • للإلهام", en: "External Website • Inspiration" },
    description: {
      ar: "موقع مطعم حقيقي يمكن زيارته للاطلاع على طريقة عرض قوائم الطعام. ليس من تنفيذ ABDO WEB STUDIO.",
      en: "An external restaurant website for menu presentation inspiration. Not created by ABDO WEB STUDIO."
    },
    technologies: ["External Website", "Restaurant Design", "Inspiration"],
    status: { ar: "الحالة: موقع خارجي مستقل.", en: "Status: Independent external website." },
    url: "https://www.joespizzanyc.com/"
  },
  "levain": {
    title: "Levain Bakery",
    category: { ar: "موقع خارجي • للإلهام", en: "External Website • Inspiration" },
    description: {
      ar: "موقع مخبوزات حقيقي للاطلاع على عرض المنتجات والصور وتجربة المستخدم. ليس من تنفيذ ABDO WEB STUDIO.",
      en: "An external bakery website for product presentation inspiration. Not created by ABDO WEB STUDIO."
    },
    technologies: ["External Website", "Bakery Design", "Inspiration"],
    status: { ar: "الحالة: موقع خارجي مستقل.", en: "Status: Independent external website." },
    url: "https://levainbakery.com/"
  }
};

/* === State === */
let currentLanguage = "ar";
let currentFilter = "all";
let currentCurrency = "EGP";
let deliverySpeed = "standard";
let speedMult = 1;
let speedDaysDelta = 0;
let activePreviewKey = "studio";
let activeProjectId = null;
let savedFavs = [];
try { savedFavs = JSON.parse(localStorage.getItem("abdo_fav_projects") || "[]"); } catch {}

/* === DOM Refs === */
const langBtn = document.getElementById("langBtn");
const menuBtn = document.getElementById("menuBtn");
const navlinks = document.getElementById("navlinks");
const searchInput = document.getElementById("projectSearch");
const contactForm = document.getElementById("contactForm");
const clientTypeSelect = document.getElementById("clientType");
const estPagesCountEl = document.getElementById("estPagesCount");
const estTimelineTextEl = document.getElementById("estTimelineText");
const estPriceTextEl = document.getElementById("estPriceText");
const costBreakdownBar = document.getElementById("costBreakdownBar");
const briefPreviewLines = document.getElementById("briefPreviewLines");
const waDirectLink = document.getElementById("waDirectLink");
const formStatusEl = document.getElementById("formStatus");
const draftNoteEl = document.getElementById("draftNote");
const toastMsg = document.getElementById("toastMsg");
let toastTimer = null;

function showToast(text) {
  if (!toastMsg) return;
  toastMsg.textContent = text;
  toastMsg.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastMsg.classList.remove("show"), 2600);
}

/* === Preloader === */
const v5Loader = document.getElementById("v5Loader");
if (v5Loader) {
  window.addEventListener("load", () => setTimeout(() => v5Loader.classList.add("done"), 420));
  setTimeout(() => v5Loader.classList.add("done"), 1500);
}

/* === Unified Estimate & Price Calculation === */
function getSelectedPages() {
  return [...document.querySelectorAll('input[name="pages"]:checked')].map(x => x.nextElementSibling.textContent.trim());
}

function getSelectedAddons() {
  return [...document.querySelectorAll('input[name="addons"]:checked')].map(a => ({
    label: a.nextElementSibling?.textContent.trim() || a.value,
    price: parseInt(a.dataset.price || "0", 10)
  }));
}

function computeBudgetAndTimeline() {
  const typeVal = clientTypeSelect?.value || "";
  const pages = getSelectedPages();
  const addons = getSelectedAddons();
  const baseDays = parseInt(clientTypeSelect?.selectedOptions[0]?.dataset.days || "0", 10);
  const cfg = CURRENCY_CONFIG[currentCurrency] || CURRENCY_CONFIG.EGP;

  let timelineText = currentLanguage === "ar" ? "يُحدد بعد اختيار النوع" : "Set after choosing type";
  if (baseDays) {
    const totalDays = Math.max(2, baseDays + Math.max(0, pages.length - 2) + speedDaysDelta);
    const speedLbl = deliverySpeed === "express"
      ? (currentLanguage === "ar" ? "مستعجل" : "Express")
      : (currentLanguage === "ar" ? "قياسي" : "Standard");
    timelineText = currentLanguage === "ar"
      ? `حوالي ${totalDays} - ${totalDays + 2} أيام عمل (${speedLbl})`
      : `Approx. ${totalDays} - ${totalDays + 2} days (${speedLbl})`;
  }

  let priceText = "—";
  let totalConverted = 0;
  if (typeVal && BASE_PRICES_EGP[typeVal]) {
    let totalEgp = BASE_PRICES_EGP[typeVal];
    totalEgp += Math.max(0, pages.length - 3) * 350;
    addons.forEach(a => { totalEgp += a.price; });
    totalConverted = Math.round(totalEgp * speedMult * cfg.rate);
    priceText = `~ ${totalConverted.toLocaleString()} ${cfg.sym}`;
  }

  return { typeVal, pages, addons, timelineText, priceText, totalConverted, cfg };
}

function updateAllEstimates() {
  const { typeVal, pages, addons, timelineText, priceText, cfg } = computeBudgetAndTimeline();

  // Pricing cards currency sync
  document.querySelectorAll(".price-card").forEach((card, idx) => {
    const valEl = card.querySelector(".price-val");
    if (!valEl) return;
    const rawNum = Math.round((PKG_BASE_EGP[idx] || 1500) * cfg.rate);
    const suffix = currentLanguage === "ar" ? cfg.arLabel : cfg.enLabel;
    valEl.innerHTML = `${rawNum.toLocaleString()} <small>${suffix}</small>`;
  });

  if (estPagesCountEl) estPagesCountEl.textContent = String(pages.length);
  if (estTimelineTextEl) estTimelineTextEl.textContent = timelineText;
  if (estPriceTextEl) estPriceTextEl.textContent = priceText;

  // Cost breakdown tags
  if (costBreakdownBar) {
    if (!typeVal || !BASE_PRICES_EGP[typeVal]) {
      costBreakdownBar.classList.remove("has-items");
      costBreakdownBar.innerHTML = "";
    } else {
      const tags = [];
      tags.push(`<span class="cb-tag">${currentLanguage === "ar" ? "الأساس" : "Base"}: <b>${Math.round(BASE_PRICES_EGP[typeVal] * cfg.rate).toLocaleString()} ${cfg.sym}</b></span>`);
      const extraPages = Math.max(0, pages.length - 3);
      if (extraPages > 0) {
        tags.push(`<span class="cb-tag">${currentLanguage === "ar" ? "صفحات إضافية" : "Extra pages"} (${extraPages}): <b>+${Math.round(extraPages * 350 * cfg.rate).toLocaleString()}</b></span>`);
      }
      addons.forEach(a => tags.push(`<span class="cb-tag"><b>${a.label}</b></span>`));
      if (deliverySpeed === "express") {
        tags.push(`<span class="cb-tag">${currentLanguage === "ar" ? "تنفيذ مستعجل" : "Express"}: <b>+25%</b></span>`);
      }
      costBreakdownBar.innerHTML = tags.join("");
      costBreakdownBar.classList.add("has-items");
    }
  }

  // Live brief preview
  if (briefPreviewLines) {
    const n = document.getElementById("clientName")?.value.trim() || "—";
    const t = clientTypeSelect?.selectedOptions[0]?.textContent.trim() || "—";
    const c = document.getElementById("clientCountry")?.value.trim() || "—";
    if (currentLanguage === "ar") {
      briefPreviewLines.innerHTML = `<b>العميل:</b> ${n} | <b>النوع:</b> ${t} | <b>الدولة:</b> ${c}<br><b>الصفحات:</b> ${pages.length ? pages.join("، ") : "لم تُحدد"} | <b>التقدير:</b> ${priceText}`;
    } else {
      briefPreviewLines.innerHTML = `<b>Client:</b> ${n} | <b>Type:</b> ${t} | <b>Country:</b> ${c}<br><b>Pages:</b> ${pages.length ? pages.join(", ") : "None"} | <b>Est.:</b> ${priceText}`;
    }
  }

  // Direct WhatsApp URL sync
  if (waDirectLink) {
    waDirectLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildProjectRequestMessage())}`;
  }

  // Completeness bar
  const pctEl = document.getElementById("completenessPct");
  const fillEl = document.getElementById("completenessFill");
  if (pctEl && fillEl) {
    let score = 0;
    if (document.getElementById("clientName")?.value.trim()) score += 25;
    if (document.getElementById("clientEmail")?.value.trim()) score += 25;
    if (typeVal) score += 25;
    if (document.getElementById("clientCountry")?.value.trim()) score += 15;
    if (pages.length > 0) score += 10;
    pctEl.textContent = `${score}%`;
    fillEl.style.width = `${score}%`;
  }

  // Auto-highlight matching package
  const cards = [...document.querySelectorAll(".price-card")];
  cards.forEach((card, idx) => {
    const match =
      (typeVal === "landing" && idx === 0) ||
      ((typeVal === "business" || typeVal === "custom-website" || typeVal === "personal") && idx === 1) ||
      ((typeVal === "online-store" || typeVal === "restaurant") && idx === 2);
    card.classList.toggle("auto-match", match);
  });
}

function buildProjectRequestMessage() {
  const name = document.getElementById("clientName")?.value.trim() || "---";
  const email = document.getElementById("clientEmail")?.value.trim() || "---";
  const type = clientTypeSelect?.selectedOptions[0]?.textContent.trim() || "---";
  const country = document.getElementById("clientCountry")?.value.trim() || "---";
  const details = document.getElementById("clientMessage")?.value.trim() || "";
  const { pages, addons, timelineText, priceText } = computeBudgetAndTimeline();
  const addonsTxt = addons.length ? addons.map(a => a.label).join("، ") : (currentLanguage === "ar" ? "بدون إضافات" : "None");
  const speedTxt = deliverySpeed === "express" ? (currentLanguage === "ar" ? "مستعجل (+25%)" : "Express (+25%)") : (currentLanguage === "ar" ? "قياسي" : "Standard");

  return currentLanguage === "ar"
    ? `مرحباً ABDO WEB STUDIO، أريد مناقشة مشروع موقع جديد.\n\nالاسم: ${name}\nالبريد الإلكتروني: ${email}\nنوع الموقع: ${type}\nالدولة: ${country}\nالصفحات المطلوبة: ${pages.length ? pages.join("، ") : "لم أحدد بعد"}\nالإضافات: ${addonsTxt}\nسرعة التنفيذ: ${speedTxt}\nالمدة التقديرية: ${timelineText}\nالتكلفة التقديرية (${currentCurrency}): ${priceText}\nتفاصيل إضافية: ${details || "أرغب في مناقشة التفاصيل."}`
    : `Hello ABDO WEB STUDIO, I would like to discuss a new website project.\n\nName: ${name}\nEmail: ${email}\nWebsite type: ${type}\nCountry: ${country}\nRequired pages: ${pages.length ? pages.join(", ") : "Not selected yet"}\nAdd-ons: ${addonsTxt}\nDelivery speed: ${speedTxt}\nEstimated timeline: ${timelineText}\nEstimated budget (${currentCurrency}): ${priceText}\nAdditional details: ${details || "I would like to discuss the details."}`;
}

/* === Language Switcher === */
function setLanguage(lang) {
  currentLanguage = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("en", lang === "en");

  document.querySelectorAll("[data-ar][data-en]").forEach(el => {
    el.textContent = el.dataset[lang];
  });
  document.querySelectorAll("[data-placeholder-ar]").forEach(el => {
    el.placeholder = el.dataset[lang === "ar" ? "placeholderAr" : "placeholderEn"];
  });
  document.querySelectorAll(".sec-dot-btn").forEach(btn => {
    btn.dataset.label = btn.dataset[lang === "ar" ? "labelAr" : "labelEn"] || btn.dataset.label;
  });
  document.querySelectorAll(".copy-card-link").forEach(btn => {
    btn.textContent = lang === "ar" ? "🔗 نسخ الرابط" : "🔗 Copy Link";
  });

  if (langBtn) langBtn.textContent = lang === "ar" ? "EN" : "عربي";
  renderHeroPreview(activePreviewKey);
  updateFilters();
  filterProjects();
  updateRoiCalc();
  updateAllEstimates();
  if (detailsModal?.classList.contains("open") && activeProjectId) renderProjectDetails(activeProjectId);
}
langBtn?.addEventListener("click", () => setLanguage(currentLanguage === "ar" ? "en" : "ar"));

/* === Mobile Menu === */
menuBtn?.addEventListener("click", () => {
  const opened = navlinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(opened));
});
navlinks?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  navlinks.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}));

/* === Hero Interactive Preview Tabs === */
const heroPreviews = {
  studio: { badge: "Portfolio & Web Agency", title: 'ABDO WEB<br><span class="gradient">STUDIO.</span>', cards: [{ i: "⚡", ar: "سريع", en: "Fast" }, { i: "📱", ar: "متجاوب", en: "Responsive" }, { i: "🎨", ar: "احترافي", en: "Modern" }] },
  store: { badge: "E-commerce Experience", title: 'ABDO<br><span class="gradient">STORE.</span>', cards: [{ i: "🛍️", ar: "منتجات", en: "Products" }, { i: "🔎", ar: "بحث ذكي", en: "Search" }, { i: "🛒", ar: "سلة طلب", en: "Cart" }] },
  food: { badge: "Restaurant & Menu", title: 'ABDO<br><span class="gradient">FOOD.</span>', cards: [{ i: "🍕", ar: "منيو", en: "Menu" }, { i: "⚡", ar: "طلب سريع", en: "Order" }, { i: "⭐", ar: "تقييمات", en: "Rated" }] }
};
const mockBadge = document.getElementById("mockBadge");
const mockTitle = document.getElementById("mockTitle");
const mockMiniCards = document.getElementById("mockMiniCards");
function renderHeroPreview(key) {
  activePreviewKey = key;
  const d = heroPreviews[key];
  if (!d || !mockTitle) return;
  mockBadge.textContent = d.badge;
  mockTitle.innerHTML = d.title;
  mockMiniCards.innerHTML = d.cards.map(c => `<div class="mock-mini-card"><i>${c.i}</i>${c[currentLanguage]}</div>`).join("");
}
document.querySelectorAll(".hero-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".hero-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    renderHeroPreview(tab.dataset.preview);
  });
});

/* === Live Particle Canvas in Hero === */
const pCanvas = document.getElementById("heroParticles");
if (pCanvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const ctx = pCanvas.getContext("2d");
  let w = 0, h = 0, pts = [], mouse = { x: -999, y: -999 };
  function resizeP() {
    const hero = document.getElementById("home");
    if (!hero) return;
    w = pCanvas.width = hero.offsetWidth;
    h = pCanvas.height = hero.offsetHeight;
    const count = Math.min(50, Math.floor((w * h) / 20000));
    pts = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.6 + 1
    }));
  }
  resizeP();
  window.addEventListener("resize", resizeP);
  const heroEl = document.getElementById("home");
  heroEl?.addEventListener("mousemove", e => {
    const r = heroEl.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  }, { passive: true });
  heroEl?.addEventListener("mouseleave", () => { mouse.x = -999; mouse.y = -999; });
  function drawParticles() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "#ff7a1a"; ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 120) {
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(255,160,90,${(1 - d / 120) * 0.2})`;
          ctx.lineWidth = 1; ctx.stroke();
        }
      }
    }
    requestAnimationFrame(drawParticles);
  }
  drawParticles();
}

/* === Live Code Terminal === */
const terminalBody = document.getElementById("terminalBody");
const terminalLines = [
  '<span class="t-cm">// 🚀 Building your next project with ABDO WEB STUDIO</span>',
  '<span class="t-kw">const</span> project = {',
  '  studio: <span class="t-str">"ABDO WEB STUDIO"</span>,',
  '  responsive: <span class="t-kw">true</span>,',
  '  languages: [<span class="t-str">"AR"</span>, <span class="t-str">"EN"</span>],',
  '  features: [<span class="t-str">"Fast"</span>, <span class="t-str">"SEO"</span>, <span class="t-str">"WhatsApp Orders"</span>]',
  '};',
  '',
  '<span class="t-kw">function</span> <span class="t-fn">launchWebsite</span>(config) {',
  '  console.<span class="t-fn">log</span>(<span class="t-str">"✓ Deploying "</span> + config.studio + <span class="t-str">"..."</span>);',
  '  <span class="t-kw">return</span> <span class="t-str">"🎉 Ready for clients!"</span>;',
  '}',
  '<span class="t-fn">launchWebsite</span>(project);'
];
let termTimer = null;
function playTerminal() {
  if (!terminalBody) return;
  clearTimeout(termTimer);
  terminalBody.innerHTML = '<span class="t-cursor"></span>';
  let i = 0;
  function nextLine() {
    if (i >= terminalLines.length) return;
    terminalBody.querySelector(".t-cursor")?.remove();
    const div = document.createElement("div");
    div.innerHTML = terminalLines[i] || "&nbsp;";
    terminalBody.appendChild(div);
    const c = document.createElement("span");
    c.className = "t-cursor";
    terminalBody.appendChild(c);
    i++;
    termTimer = setTimeout(nextLine, 240);
  }
  nextLine();
}
document.getElementById("terminalReplayBtn")?.addEventListener("click", playTerminal);
if (terminalBody && "IntersectionObserver" in window) {
  const tObs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { playTerminal(); tObs.unobserve(terminalBody); }
  }, { threshold: 0.25 });
  tObs.observe(terminalBody);
} else { playTerminal(); }

/* === Portfolio Filters, Search, Favorites & Copy Links === */
function updateFilters() {
  document.querySelectorAll(".filter").forEach(btn => {
    const active = btn.dataset.filter === currentFilter;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}
function updateFilterCounts() {
  const cards = [...document.querySelectorAll(".project")];
  document.querySelectorAll(".filter").forEach(btn => {
    const f = btn.dataset.filter;
    const n = f === "all" ? cards.length : (f === "favorites" ? savedFavs.length : cards.filter(c => c.dataset.category === f).length);
    let badge = btn.querySelector(".filter-count");
    if (!badge) { badge = document.createElement("span"); badge.className = "filter-count"; btn.appendChild(badge); }
    badge.textContent = String(n);
  });
}
function filterProjects() {
  const search = (searchInput?.value || "").trim().toLowerCase();
  let count = 0;
  document.querySelectorAll(".project").forEach((card, idx) => {
    const cat = card.dataset.category;
    const text = (card.dataset.name + " " + card.querySelector("h3").textContent + " " + card.querySelector("p").textContent).toLowerCase();
    const isFav = savedFavs.includes(idx);
    const catOk = currentFilter === "all" || (currentFilter === "favorites" ? isFav : cat === currentFilter);
    const show = catOk && (!search || text.includes(search));
    card.style.display = show ? "" : "none";
    if (show) count++;
  });
  const empty = document.getElementById("emptyMessage");
  if (empty) empty.style.display = count ? "none" : "block";
}
document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", () => {
  currentFilter = btn.dataset.filter;
  updateFilters(); filterProjects();
}));
searchInput?.addEventListener("input", filterProjects);

const favBtns = [...document.querySelectorAll(".fav-btn")];
function syncFavButtons() {
  favBtns.forEach((btn, idx) => {
    const active = savedFavs.includes(idx);
    btn.classList.toggle("saved", active);
    btn.textContent = active ? "♥" : "♡";
  });
}
favBtns.forEach((btn, idx) => {
  btn.addEventListener("click", e => {
    e.stopPropagation();
    savedFavs = savedFavs.includes(idx) ? savedFavs.filter(x => x !== idx) : [...savedFavs, idx];
    try { localStorage.setItem("abdo_fav_projects", JSON.stringify(savedFavs)); } catch {}
    syncFavButtons(); updateFilterCounts();
    if (currentFilter === "favorites") filterProjects();
    showToast(savedFavs.includes(idx) ? (currentLanguage === "ar" ? "تم حفظ المشروع في المفضلة ♥" : "Saved to favorites ♥") : (currentLanguage === "ar" ? "تمت الإزالة من المفضلة" : "Removed from favorites"));
  });
});
syncFavButtons(); updateFilterCounts();

document.querySelectorAll(".project-info").forEach(info => {
  const catSpan = info.querySelector(".project-category");
  const linkEl = info.querySelector(".project-actions a[href]");
  if (!catSpan || !linkEl) return;
  const row = document.createElement("div");
  row.className = "project-meta-row";
  catSpan.parentNode.insertBefore(row, catSpan);
  row.appendChild(catSpan);
  const shareBtn = document.createElement("button");
  shareBtn.type = "button";
  shareBtn.className = "copy-card-link";
  shareBtn.textContent = "🔗 نسخ الرابط";
  shareBtn.addEventListener("click", async e => {
    e.stopPropagation();
    const rawHref = linkEl.getAttribute("href") || "";
    const fullUrl = rawHref.startsWith("http") ? rawHref : new URL(rawHref, SITE_URL).href;
    try {
      await navigator.clipboard.writeText(fullUrl);
      showToast(currentLanguage === "ar" ? "تم نسخ رابط المشروع" : "Project link copied");
    } catch { showToast(fullUrl); }
  });
  row.appendChild(shareBtn);
});

/* === Project Details Modal & Lightbox === */
const detailsModal = document.getElementById("detailsModal");
const detailsClose = document.getElementById("detailsClose");
function renderProjectDetails(projectId) {
  const p = projectDetails[projectId];
  if (!p) return;
  document.getElementById("detailsTitle").textContent = p.title;
  document.getElementById("detailsCategory").textContent = p.category[currentLanguage];
  document.getElementById("detailsDescription").textContent = p.description[currentLanguage];
  document.getElementById("detailsStatus").textContent = p.status[currentLanguage];
  const techWrap = document.getElementById("detailsTech");
  techWrap.replaceChildren();
  p.technologies.forEach(t => { const s = document.createElement("span"); s.textContent = t; techWrap.appendChild(s); });
  const visit = document.getElementById("detailsVisit");
  visit.href = p.url;
}
document.querySelectorAll(".details-trigger").forEach(btn => btn.addEventListener("click", () => {
  activeProjectId = btn.dataset.project;
  renderProjectDetails(activeProjectId);
  detailsModal.classList.add("open");
  detailsModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}));
function closeProjectDetails() {
  detailsModal.classList.remove("open");
  detailsModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
detailsClose?.addEventListener("click", closeProjectDetails);
document.getElementById("detailsDone")?.addEventListener("click", closeProjectDetails);
detailsModal?.addEventListener("click", e => { if (e.target === detailsModal) closeProjectDetails(); });

const imageLightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
document.querySelectorAll(".project-image img").forEach(img => {
  img.addEventListener("click", () => {
    lightboxImage.src = img.currentSrc || img.src;
    lightboxImage.alt = img.alt;
    lightboxCaption.textContent = img.closest(".project")?.querySelector("h3")?.textContent || "";
    imageLightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  });
});
function closeLightbox() { imageLightbox.classList.remove("open"); document.body.style.overflow = ""; }
document.getElementById("imageLightboxClose")?.addEventListener("click", closeLightbox);
imageLightbox?.addEventListener("click", e => { if (e.target === imageLightbox) closeLightbox(); });

/* === Project Comparison === */
const compareChks = [...document.querySelectorAll(".compare-chk")];
const compareBar = document.getElementById("compareBar");
const comparePills = document.getElementById("comparePills");
const compareModal = document.getElementById("compareModal");
function getComparedIds() { return compareChks.filter(c => c.checked).map(c => c.dataset.cmp); }
function updateCompareBar() {
  const ids = getComparedIds();
  compareBar?.classList.toggle("active", ids.length >= 2);
  if (comparePills) comparePills.innerHTML = ids.map(id => `<span class="compare-pill">${projectDetails[id]?.title || id}</span>`).join("");
}
compareChks.forEach(chk => chk.addEventListener("change", () => {
  if (getComparedIds().length > 3) {
    chk.checked = false;
    showToast(currentLanguage === "ar" ? "يمكنك مقارنة حتى 3 مشاريع كحد أقصى" : "Max 3 projects");
  }
  updateCompareBar();
}));
document.getElementById("openCompareModalBtn")?.addEventListener("click", () => {
  const ids = getComparedIds();
  if (ids.length < 2) return;
  const rows = [
    { ar: "التصنيف", en: "Category", fn: id => projectDetails[id]?.category[currentLanguage] || "—" },
    { ar: "التقنيات", en: "Tech Stack", fn: id => (projectDetails[id]?.technologies || []).join(" • ") },
    { ar: "الحالة", en: "Status", fn: id => projectDetails[id]?.status[currentLanguage] || "—" }
  ];
  let tbl = `<table class="compare-table"><thead><tr><th>${currentLanguage === "ar" ? "المعيار" : "Criteria"}</th>${ids.map(id => `<th>${projectDetails[id]?.title || id}</th>`).join("")}</tr></thead><tbody>`;
  rows.forEach(r => { tbl += `<tr><td><strong>${r[currentLanguage]}</strong></td>${ids.map(id => `<td>${r.fn(id)}</td>`).join("")}</tr>`; });
  document.getElementById("compareTableWrap").innerHTML = tbl + "</tbody></table>";
  compareModal.classList.add("open");
});
function closeCompare() { compareModal?.classList.remove("open"); }
document.getElementById("compareClose")?.addEventListener("click", closeCompare);
document.getElementById("compareDone")?.addEventListener("click", closeCompare);
compareModal?.addEventListener("click", e => { if (e.target === compareModal) closeCompare(); });

/* === Showcase Carousel === */
const showcaseSlides = [...document.querySelectorAll(".showcase-slide")];
const showcaseDots = document.getElementById("showcaseDots");
const showcaseCount = document.getElementById("showcaseCount");
const showcaseFrame = document.getElementById("showcaseFrame");
const showcaseProgressFill = document.getElementById("showcaseProgressFill");
let showcaseIndex = 0, showcaseTimer = null, manualPause = false;

showcaseSlides.forEach((_, idx) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "showcase-dot" + (idx === 0 ? " active" : "");
  dot.addEventListener("click", () => { showShowcase(idx); restartShowcaseTimer(); });
  showcaseDots?.appendChild(dot);
});
function animateShowcaseProgress() {
  if (!showcaseProgressFill) return;
  showcaseProgressFill.style.transition = "none";
  showcaseProgressFill.style.width = "0%";
  if (manualPause) return;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    showcaseProgressFill.style.transition = "width 3s linear";
    showcaseProgressFill.style.width = "100%";
  }));
}
function showShowcase(nextIndex) {
  const oldIndex = showcaseIndex;
  nextIndex = (nextIndex + showcaseSlides.length) % showcaseSlides.length;
  if (nextIndex === oldIndex) return;
  const oldSlide = showcaseSlides[oldIndex];
  const newSlide = showcaseSlides[nextIndex];
  oldSlide.classList.remove("active"); oldSlide.classList.add("exit-right");
  newSlide.classList.remove("exit-right"); newSlide.classList.add("active");
  showcaseIndex = nextIndex;
  [...showcaseDots.children].forEach((d, i) => d.classList.toggle("active", i === showcaseIndex));
  showcaseCount.textContent = `${String(showcaseIndex + 1).padStart(2, "0")} / ${String(showcaseSlides.length).padStart(2, "0")}`;
  animateShowcaseProgress();
  setTimeout(() => oldSlide.classList.remove("exit-right"), 800);
}
function startShowcaseTimer() {
  if (showcaseTimer || manualPause || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  showcaseTimer = setInterval(() => showShowcase(showcaseIndex + 1), 3000);
  animateShowcaseProgress();
}
function stopShowcaseTimer() { clearInterval(showcaseTimer); showcaseTimer = null; }
function restartShowcaseTimer() { stopShowcaseTimer(); startShowcaseTimer(); }
document.getElementById("showcaseNext")?.addEventListener("click", () => { showShowcase(showcaseIndex + 1); restartShowcaseTimer(); });
document.getElementById("showcasePrev")?.addEventListener("click", () => { showShowcase(showcaseIndex - 1); restartShowcaseTimer(); });
const pauseBtn = document.getElementById("showcasePauseBtn");
pauseBtn?.addEventListener("click", () => {
  manualPause = !manualPause;
  pauseBtn.textContent = manualPause ? "▶" : "❚❚";
  if (manualPause) { stopShowcaseTimer(); if (showcaseProgressFill) showcaseProgressFill.style.width = "0%"; }
  else startShowcaseTimer();
});
let touchStartX = 0;
showcaseFrame?.addEventListener("touchstart", e => { touchStartX = e.touches[0].clientX; }, { passive: true });
showcaseFrame?.addEventListener("touchend", e => {
  const diff = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(diff) > 45) { showShowcase(diff > 0 ? showcaseIndex - 1 : showcaseIndex + 1); restartShowcaseTimer(); }
}, { passive: true });
startShowcaseTimer();

/* === ROI Calculator, Presets, Wizard, Currency & Speed === */
const roiSlider = document.getElementById("roiSlider");
function updateRoiCalc() {
  if (!roiSlider) return;
  const v = parseInt(roiSlider.value || "30", 10);
  const leads = Math.round(v * 30 * 0.06);
  document.getElementById("roiVisitorsVal").textContent = currentLanguage === "ar" ? `${v} زائر/يوم` : `${v} visits/day`;
  document.getElementById("roiLeadsOut").textContent = currentLanguage === "ar" ? `~ ${leads} تواصل/شهر` : `~ ${leads} leads/mo`;
  document.getElementById("roiClarityOut").textContent = v >= 150
    ? (currentLanguage === "ar" ? "توسّع ونمو سريع 🚀" : "High scale growth 🚀")
    : v >= 60 ? (currentLanguage === "ar" ? "حضور قوي ومستقر 🔥" : "Strong steady reach 🔥")
    : (currentLanguage === "ar" ? "بداية واضحة وفعّالة ⚡" : "Clear & effective start ⚡");
}
roiSlider?.addEventListener("input", updateRoiCalc);

document.querySelectorAll("[data-service-select]").forEach(link => {
  link.addEventListener("click", () => {
    if (clientTypeSelect) clientTypeSelect.value = link.dataset.serviceSelect;
    updateAllEstimates();
  });
});

document.querySelectorAll(".scope-chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".scope-chip").forEach(c => c.classList.remove("picked"));
    chip.classList.add("picked");
    if (clientTypeSelect) clientTypeSelect.value = chip.dataset.goal;
    updateAllEstimates();
    showToast(currentLanguage === "ar" ? "تم تحديد الباقة المناسبة وتحديث النموذج" : "Package highlighted & form updated");
  });
});

document.querySelectorAll(".curr-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    currentCurrency = btn.dataset.curr || "EGP";
    document.querySelectorAll(".curr-btn").forEach(b => b.classList.toggle("active", b === btn));
    updateAllEstimates();
    showToast(currentLanguage === "ar" ? `تم تحويل العرض التقديري إلى ${currentCurrency}` : `Switched to ${currentCurrency}`);
  });
});

document.querySelectorAll(".speed-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    deliverySpeed = btn.dataset.speed || "standard";
    speedMult = parseFloat(btn.dataset.mult || "1");
    speedDaysDelta = parseInt(btn.dataset.daysDelta || "0", 10);
    document.querySelectorAll(".speed-btn").forEach(b => b.classList.toggle("active", b === btn));
    updateAllEstimates();
  });
});

const presetConfigs = {
  clinic: { type: "business", pages: ["الرئيسية", "من نحن", "الخدمات", "تواصل معنا"], msgAr: "موقع تعريفي لعيادة/مركز طبي لعرض الخدمات ومواعيد العمل وسهولة التواصل.", msgEn: "Clinic/medical center website showcasing services, hours and contact." },
  cafe: { type: "restaurant", pages: ["الرئيسية", "المنتجات", "معرض الصور", "تواصل معنا"], msgAr: "موقع لكافيه أو مطعم لعرض المنيو بالصور والأسعار واستقبال الطلبات.", msgEn: "Cafe/restaurant website with menu photos, prices and orders." },
  clothing: { type: "online-store", pages: ["الرئيسية", "المنتجات", "من نحن", "تواصل معنا"], msgAr: "متجر إلكتروني لبراند ملابس لعرض التشكيلات والمقاسات مع سلة طلبات.", msgEn: "Online clothing store with collections, sizes and a cart." },
  portfolio: { type: "personal", pages: ["الرئيسية", "من نحن", "معرض الصور", "تواصل معنا"], msgAr: "موقع شخصي لعرض الأعمال والمهارات وربط حسابات التواصل.", msgEn: "Personal portfolio showcasing work, skills and social links." }
};
document.querySelectorAll(".preset-pill").forEach(pill => pill.addEventListener("click", () => {
  const cfg = presetConfigs[pill.dataset.preset];
  if (!cfg) return;
  clientTypeSelect.value = cfg.type;
  document.querySelectorAll('input[name="pages"]').forEach(c => { c.checked = cfg.pages.includes(c.value); });
  document.getElementById("clientMessage").value = currentLanguage === "ar" ? cfg.msgAr : cfg.msgEn;
  updateAllEstimates(); saveFormDraft();
  showToast(currentLanguage === "ar" ? "تم تعبئة النموذج حسب الفكرة المختارة" : "Form pre-filled");
}));

const wizardConfigs = {
  starter: { type: "landing", pages: ["الرئيسية", "تواصل معنا"], msgAr: "محتاج صفحة هبوط سريعة وواضحة لعرض الخدمة وربط زر التواصل.", msgEn: "Need a fast landing page." },
  growth: { type: "business", pages: ["الرئيسية", "من نحن", "الخدمات", "تواصل معنا"], msgAr: "محتاج موقع تعريفي للشركة أو النشاط يعرض الخدمات ويوضح الثقة للعملاء.", msgEn: "Need a business website." },
  commerce: { type: "online-store", pages: ["الرئيسية", "المنتجات", "معرض الصور", "تواصل معنا"], msgAr: "محتاج عرض منتجات أو منيو بتصنيفات واضحة وبحث وسلة طلبات سهلة.", msgEn: "Need an online store/menu." }
};
document.querySelectorAll(".wizard-step-btn").forEach(btn => btn.addEventListener("click", () => {
  const cfg = wizardConfigs[btn.dataset.wiz];
  if (!cfg) return;
  document.querySelectorAll(".wizard-step-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  clientTypeSelect.value = cfg.type;
  document.querySelectorAll('input[name="pages"]').forEach(c => { c.checked = cfg.pages.includes(c.value); });
  document.getElementById("clientMessage").value = currentLanguage === "ar" ? cfg.msgAr : cfg.msgEn;
  updateAllEstimates(); saveFormDraft();
}));

/* === Readiness Checklist & Auto-Save Draft === */
const readinessChks = [...document.querySelectorAll(".readiness-chk")];
function syncReadiness() {
  const checked = readinessChks.filter(c => c.checked);
  const rc = document.getElementById("readinessCount");
  if (rc) rc.textContent = `${checked.length} / ${readinessChks.length}`;
  const msgEl = document.getElementById("clientMessage");
  if (msgEl) {
    const labels = checked.map(c => c.dataset[currentLanguage]).filter(Boolean);
    const prefix = currentLanguage === "ar" ? "نقاط جاهزية مختارة: " : "Readiness notes: ";
    const lines = msgEl.value.split("\n").filter(l => !l.startsWith("نقاط جاهزية مختارة:") && !l.startsWith("Readiness notes:"));
    if (labels.length) lines.push(prefix + labels.join("، "));
    msgEl.value = lines.join("\n").trim();
  }
  saveFormDraft(); updateAllEstimates();
}
readinessChks.forEach(c => c.addEventListener("change", syncReadiness));
document.getElementById("clearReadinessBtn")?.addEventListener("click", () => {
  readinessChks.forEach(c => { c.checked = false; });
  syncReadiness();
});

function saveFormDraft() {
  try {
    const data = {
      name: document.getElementById("clientName").value,
      email: document.getElementById("clientEmail").value,
      type: clientTypeSelect.value,
      country: document.getElementById("clientCountry").value,
      msg: document.getElementById("clientMessage").value
    };
    localStorage.setItem("abdo_web_studio_draft", JSON.stringify(data));
    if (draftNoteEl) draftNoteEl.textContent = currentLanguage === "ar" ? "تم حفظ مسودتك تلقائياً ✓" : "Draft auto-saved ✓";
  } catch {}
}
try {
  const raw = localStorage.getItem("abdo_web_studio_draft");
  if (raw) {
    const d = JSON.parse(raw);
    if (d.name) document.getElementById("clientName").value = d.name;
    if (d.email) document.getElementById("clientEmail").value = d.email;
    if (d.type) clientTypeSelect.value = d.type;
    if (d.country) document.getElementById("clientCountry").value = d.country;
    if (d.msg) document.getElementById("clientMessage").value = d.msg;
  }
} catch {}

["clientName", "clientEmail", "clientCountry", "clientMessage"].forEach(id => {
  document.getElementById(id)?.addEventListener("input", () => { saveFormDraft(); updateAllEstimates(); });
});
clientTypeSelect?.addEventListener("change", () => { saveFormDraft(); updateAllEstimates(); });
document.querySelectorAll('input[name="pages"], input[name="addons"]').forEach(chk => chk.addEventListener("change", updateAllEstimates));

document.getElementById("resetDraftBtn")?.addEventListener("click", () => {
  try { localStorage.removeItem("abdo_web_studio_draft"); } catch {}
  contactForm.reset();
  if (draftNoteEl) draftNoteEl.textContent = "";
  updateAllEstimates();
  showToast(currentLanguage === "ar" ? "تم مسح المسودة" : "Draft cleared");
});

/* === Form Actions (WhatsApp, Copy, Print, TXT, Email) === */
contactForm?.addEventListener("submit", e => {
  e.preventDefault();
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildProjectRequestMessage())}`;
  formStatusEl.textContent = currentLanguage === "ar" ? "تم تجهيز رسالة المشروع لواتساب." : "Message prepared for WhatsApp.";
  showToast(formStatusEl.textContent);
  window.open(url, "_blank", "noopener,noreferrer");
});
document.getElementById("copySummaryBtn")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(buildProjectRequestMessage());
    const msg = currentLanguage === "ar" ? "تم نسخ ملخص المشروع إلى الحافظة." : "Project summary copied.";
    formStatusEl.textContent = msg; showToast(msg);
  } catch { showToast("تعذر النسخ تلقائياً"); }
});
document.getElementById("printBriefBtn")?.addEventListener("click", () => { updateAllEstimates(); window.print(); });
document.getElementById("dlBriefBtn")?.addEventListener("click", () => {
  const blob = new Blob([buildProjectRequestMessage()], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "abdo-web-studio-brief.txt";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  showToast(currentLanguage === "ar" ? "تم تحميل ملف الملخص TXT" : "Brief TXT downloaded");
});
document.getElementById("emailDraftBtn")?.addEventListener("click", () => {
  const subject = currentLanguage === "ar" ? "طلب مشروع جديد - ABDO WEB STUDIO" : "New Project Request - ABDO WEB STUDIO";
  window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildProjectRequestMessage())}`;
});
document.getElementById("waNumberCopyBtn")?.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText("01223862890"); showToast(currentLanguage === "ar" ? "تم نسخ الرقم: 01223862890" : "Phone copied: +20 122 386 2890"); } catch {}
});
document.getElementById("shareSiteBtn")?.addEventListener("click", async () => {
  try {
    if (navigator.share) await navigator.share({ title: "ABDO WEB STUDIO", url: SITE_URL });
    else { await navigator.clipboard.writeText(SITE_URL); showToast(currentLanguage === "ar" ? "تم نسخ رابط الموقع!" : "Link copied!"); }
  } catch {}
});

/* === Command Palette, Quick Chat & Shortcuts === */
const cmdModal = document.getElementById("cmdModal");
const cmdInput = document.getElementById("cmdInput");
const cmdList = document.getElementById("cmdList");
const quickJumpItems = [
  { ar: "الرئيسية", en: "Home", href: "#home" },
  { ar: "شاشة الكود الحية", en: "Live Code Terminal", href: "#live-code" },
  { ar: "من أنا", en: "About Me", href: "#about" },
  { ar: "معرض الأعمال", en: "Portfolio", href: "#projects" },
  { ar: "معرض الصور المتحرك", en: "Interactive Showcase", href: "#showcase" },
  { ar: "دراسات الحالة", en: "Case Studies", href: "#case-studies" },
  { ar: "الخدمات", en: "Services", href: "#services" },
  { ar: "الباقات والأسعار", en: "Packages & Pricing", href: "#packages" },
  { ar: "الأسئلة الشائعة", en: "FAQ", href: "#faq" },
  { ar: "نموذج طلب مشروع", en: "Project Request Form", href: "#contact" }
];
let cmdIdx = 0;
function renderCmdList(q = "") {
  const s = q.trim().toLowerCase();
  const list = quickJumpItems.filter(it => !s || it.ar.toLowerCase().includes(s) || it.en.toLowerCase().includes(s) || it.href.includes(s));
  cmdIdx = 0;
  cmdList.innerHTML = list.map((it, i) => `<button type="button" class="cmd-item ${i === 0 ? "selected" : ""}" data-href="${it.href}"><span>${it[currentLanguage]}</span><small>${it.href}</small></button>`).join("") || `<div style="padding:14px;text-align:center;color:#8493a3">${currentLanguage === "ar" ? "لا توجد نتائج" : "No results"}</div>`;
  cmdList.querySelectorAll(".cmd-item").forEach(b => b.addEventListener("click", () => {
    cmdModal.classList.remove("open");
    document.querySelector(b.dataset.href)?.scrollIntoView({ behavior: "smooth" });
  }));
}
function openCmd() { cmdModal?.classList.add("open"); cmdInput.value = ""; renderCmdList(""); setTimeout(() => cmdInput.focus(), 30); }
document.getElementById("openCmdBtn")?.addEventListener("click", openCmd);
document.getElementById("cmdCloseBtn")?.addEventListener("click", () => cmdModal?.classList.remove("open"));
cmdModal?.addEventListener("click", e => { if (e.target === cmdModal) cmdModal.classList.remove("open"); });
cmdInput?.addEventListener("input", () => renderCmdList(cmdInput.value));
cmdInput?.addEventListener("keydown", e => {
  const items = [...cmdList.querySelectorAll(".cmd-item")];
  if (!items.length) return;
  if (e.key === "ArrowDown") { e.preventDefault(); cmdIdx = (cmdIdx + 1) % items.length; items.forEach((el, i) => el.classList.toggle("selected", i === cmdIdx)); }
  else if (e.key === "ArrowUp") { e.preventDefault(); cmdIdx = (cmdIdx - 1 + items.length) % items.length; items.forEach((el, i) => el.classList.toggle("selected", i === cmdIdx)); }
  else if (e.key === "Enter") { e.preventDefault(); items[cmdIdx]?.click(); }
});

const shortcutsModal = document.getElementById("shortcutsModal");
document.getElementById("shortcutsCloseBtn")?.addEventListener("click", () => shortcutsModal?.classList.remove("open"));
shortcutsModal?.addEventListener("click", e => { if (e.target === shortcutsModal) shortcutsModal.classList.remove("open"); });

document.addEventListener("keydown", e => {
  const tag = document.activeElement?.tagName;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openCmd(); }
  else if ((e.key === "?" || (e.key.toLowerCase() === "h" && !e.ctrlKey && !e.metaKey)) && tag !== "INPUT" && tag !== "TEXTAREA") {
    e.preventDefault(); shortcutsModal?.classList.toggle("open");
  } else if (e.key === "Escape") {
    cmdModal?.classList.remove("open");
    shortcutsModal?.classList.remove("open");
    closeProjectDetails(); closeLightbox(); closeCompare();
  }
});

const quickChatModal = document.getElementById("quickChatModal");
const qcTextarea = document.getElementById("qcTextarea");
document.getElementById("openQuickChatBtn")?.addEventListener("click", () => quickChatModal?.classList.toggle("open"));
document.getElementById("qcCloseBtn")?.addEventListener("click", () => quickChatModal?.classList.remove("open"));
document.querySelectorAll(".qc-preset").forEach(btn => btn.addEventListener("click", () => {
  qcTextarea.value = btn.dataset[currentLanguage === "ar" ? "qAr" : "qEn"] || btn.textContent;
}));
document.getElementById("qcSendBtn")?.addEventListener("click", () => {
  const txt = qcTextarea.value.trim() || (currentLanguage === "ar" ? "مرحباً ABDO WEB STUDIO، أريد استفساراً سريعاً." : "Hello ABDO WEB STUDIO, I have a quick question.");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(txt)}`, "_blank", "noopener,noreferrer");
});

/* === Scroll Progress, Back to Top, Scrollspy & Reveal === */
const scrollProgressBar = document.getElementById("scrollProgressBar");
const backToTopBtn = document.getElementById("backToTopBtn");
window.addEventListener("scroll", () => {
  const top = window.scrollY || document.documentElement.scrollTop;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollProgressBar) scrollProgressBar.style.width = (max > 0 ? Math.min(100, (top / max) * 100) : 0) + "%";
  backToTopBtn?.classList.toggle("visible", top > 420);
}, { passive: true });
backToTopBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const navLinksAll = [...document.querySelectorAll('.navlinks a[href^="#"]')];
const secDotsAll = [...document.querySelectorAll(".sec-dot-btn")];
secDotsAll.forEach(btn => btn.addEventListener("click", () => document.querySelector(btn.dataset.target)?.scrollIntoView({ behavior: "smooth" })));

if ("IntersectionObserver" in window) {
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); revealObs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));

  const spyObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = "#" + e.target.id;
        navLinksAll.forEach(a => a.classList.toggle("active-link", a.getAttribute("href") === id));
        secDotsAll.forEach(b => b.classList.toggle("active", b.dataset.target === id));
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  secDotsAll.forEach(b => { const t = document.querySelector(b.dataset.target); if (t) spyObs.observe(t); });
} else {
  document.querySelectorAll(".reveal").forEach(el => el.classList.add("show"));
}

/* === Live Egypt Clock === */
const liveClockTime = document.getElementById("liveClockTime");
function updateEgyptClock() {
  if (!liveClockTime) return;
  try { liveClockTime.textContent = new Date().toLocaleTimeString("en-GB", { timeZone: "Africa/Cairo", hour12: false }); }
  catch { liveClockTime.textContent = new Date().toLocaleTimeString("en-GB", { hour12: false }); }
}
updateEgyptClock();
setInterval(updateEgyptClock, 1000);

/* === Init === */
setLanguage("ar");

/* === v23 Animated Stat Counters === */
const statCounters=[...document.querySelectorAll(".stat strong[data-count]")];
if(statCounters.length){
 const runCounter=el=>{
  const target=parseInt(el.dataset.count||"0",10);
  const suffix=el.dataset.suffix||"";
  let current=0;
  const step=Math.max(1,Math.ceil(target/28));
  const timer=setInterval(()=>{
   current+=step;
   if(current>=target){
    el.textContent=target+suffix;
    clearInterval(timer);
   }else{
    el.textContent=current+suffix;
   }
  },32);
 };
 if("IntersectionObserver" in window){
  const cObs=new IntersectionObserver(entries=>{
   entries.forEach(e=>{
    if(e.isIntersecting){runCounter(e.target);cObs.unobserve(e.target);}
   });
  },{threshold:0.35});
  statCounters.forEach(el=>cObs.observe(el));
 }else{
  statCounters.forEach(runCounter);
 }
}
/* === v24 Accent Swatches, Subtle SFX, Live Preview Modal & Network Status === */
(function(){
 const ACCENTS={
  orange:{accent:"#ff7a1a",light:"#ffad5c",soft:"#ffc078",dark:"#e85b0c",bg:"#2b1b12",border:"#633719"},
  cyan:{accent:"#06b6d4",light:"#22d3ee",soft:"#67e8f9",dark:"#0891b2",bg:"#0e262d",border:"#155e75"},
  purple:{accent:"#a855f7",light:"#c084fc",soft:"#d8b4fe",dark:"#9333ea",bg:"#231333",border:"#581c87"},
  green:{accent:"#22c55e",light:"#4ade80",soft:"#86efac",dark:"#16a34a",bg:"#0f291a",border:"#14532d"}
 };
 const root=document.documentElement;
 function applyAccent(name){
  const p=ACCENTS[name]||ACCENTS.orange;
  root.style.setProperty("--accent",p.accent);
  root.style.setProperty("--accent-light",p.light);
  root.style.setProperty("--accent-soft",p.soft);
  root.style.setProperty("--accent-dark",p.dark);
  root.style.setProperty("--accent-bg",p.bg);
  root.style.setProperty("--accent-border",p.border);
  document.querySelectorAll(".swatch-btn").forEach(b=>b.classList.toggle("active",b.dataset.accent===name));
  try{localStorage.setItem("abdo_accent",name);}catch{}
 }
 document.querySelectorAll(".swatch-btn").forEach(b=>b.addEventListener("click",()=>{applyAccent(b.dataset.accent);playClickSfx();}));
 try{const saved=localStorage.getItem("abdo_accent");if(saved)applyAccent(saved);}catch{}

 let sfxMuted=false;
 try{sfxMuted=localStorage.getItem("abdo_sfx_muted")==="1";}catch{}
 const sfxBtn=document.getElementById("sfxBtn");
 function syncSfxBtn(){if(!sfxBtn)return;sfxBtn.classList.toggle("muted",sfxMuted);sfxBtn.textContent=sfxMuted?"🔇":"🔊";}
 function playClickSfx(){
  if(sfxMuted)return;
  try{
   const AudioCtx=window.AudioContext||window.webkitAudioContext;
   if(!AudioCtx)return;
   const ctx=new AudioCtx();
   const osc=ctx.createOscillator();
   const gain=ctx.createGain();
   osc.type="sine";osc.frequency.value=520;
   gain.gain.setValueAtTime(0.03,ctx.currentTime);
   gain.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+0.06);
   osc.connect(gain);gain.connect(ctx.destination);
   osc.start();osc.stop(ctx.currentTime+0.06);
  }catch{}
 }
 sfxBtn?.addEventListener("click",()=>{sfxMuted=!sfxMuted;try{localStorage.setItem("abdo_sfx_muted",sfxMuted?"1":"0");}catch{}syncSfxBtn();});
 syncSfxBtn();

 const qpModal=document.getElementById("quickPreviewModal");
 const qpFrame=document.getElementById("qpFrame");
 const qpTitle=document.getElementById("qpTitle");
 const qpDesc=document.getElementById("qpDesc");
 const qpOpenNew=document.getElementById("qpOpenNew");
 document.querySelectorAll(".qp-trigger").forEach(btn=>btn.addEventListener("click",()=>{
  const id=btn.dataset.qp;
  const info=projectDetails[id];
  if(!info||!qpModal)return;
  qpTitle.textContent=info.title;
  qpDesc.textContent=info.description[currentLanguage]||info.description.ar;
  qpFrame.src=info.url;
  qpOpenNew.href=info.url;
  qpModal.classList.add("open");
  qpModal.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
  playClickSfx();
 }));
 function closeQp(){
  if(!qpModal)return;
  qpModal.classList.remove("open");
  qpModal.setAttribute("aria-hidden","true");
  if(qpFrame)qpFrame.src="";
  document.body.style.overflow="";
 }
 document.getElementById("qpClose")?.addEventListener("click",closeQp);
 document.getElementById("qpDone")?.addEventListener("click",closeQp);
 qpModal?.addEventListener("click",e=>{if(e.target===qpModal)closeQp();});

 window.addEventListener("offline",()=>showToast(currentLanguage==="ar"?"انقطع الاتصال بالإنترنت — يمكنك متابعة التصفح":"You are offline — cached content remains available"));
 window.addEventListener("online",()=>showToast(currentLanguage==="ar"?"عاد الاتصال بالإنترنت ✓":"Back online ✓"));
})();


/* === v25 Dark/Light Mode Toggle & Instant Price Estimator === */
(function(){
 const modeBtn=document.getElementById("themeModeBtn");
 function applyMode(mode){
  const isLight=mode==="light";
  document.body.classList.toggle("light-mode",isLight);
  if(modeBtn) modeBtn.textContent=isLight?"🌙":"☀️";
  try{localStorage.setItem("abdo_theme_mode",mode);}catch{}
 }
 modeBtn?.addEventListener("click",()=>{
  const next=document.body.classList.contains("light-mode")?"dark":"light";
  applyMode(next);
 });
 try{
  const savedMode=localStorage.getItem("abdo_theme_mode");
  if(savedMode==="light") applyMode("light");
 }catch{}

 const estOpts=[...document.querySelectorAll(".est-opt")];
 const estFeats=[...document.querySelectorAll(".est-feat")];
 const estTotalDisplay=document.getElementById("estTotalDisplay");
 const estDaysDisplay=document.getElementById("estDaysDisplay");
 const estWhatsappBtn=document.getElementById("estWhatsappBtn");
 let selectedEstOpt=estOpts[0]||null;

 function updateEstimator(){
  if(!selectedEstOpt||!estTotalDisplay||!estDaysDisplay) return;
  const basePrice=parseInt(selectedEstOpt.dataset.price||"1500",10);
  const baseDays=parseInt(selectedEstOpt.dataset.days||"4",10);
  let extraPrice=0, extraDays=0;
  const pickedFeats=[];
  estFeats.forEach(ch=>{
   if(ch.checked){
    extraPrice+=parseInt(ch.dataset.price||"0",10);
    extraDays+=parseInt(ch.dataset.days||"0",10);
    pickedFeats.push(ch.value);
   }
  });
  const cfg=CURRENCY_CONFIG[currentCurrency]||CURRENCY_CONFIG.EGP;
  const total=Math.round((basePrice+extraPrice)*cfg.rate);
  const minDays=baseDays+extraDays;
  estTotalDisplay.textContent=`${total.toLocaleString()} ${cfg.sym}`;
  estDaysDisplay.textContent=currentLanguage==="ar"?`${minDays} - ${minDays+2} أيام`:`${minDays} - ${minDays+2} days`;
  const typeLabel=selectedEstOpt.dataset[currentLanguage]||selectedEstOpt.textContent.trim();
  const featsTxt=pickedFeats.length?pickedFeats.join("، "):"بدون إضافات";
  const msg=currentLanguage==="ar"
   ?`مرحباً ABDO WEB STUDIO، أريد طلب موقع حسب الحاسبة:
- النوع: ${typeLabel}
- المميزات: ${featsTxt}
- التقدير: ${total.toLocaleString()} ${cfg.sym}
- المدة: ${minDays}-${minDays+2} أيام`
   :`Hello ABDO WEB STUDIO, estimator brief:
- Type: ${typeLabel}
- Features: ${featsTxt}
- Est.: ${total.toLocaleString()} ${cfg.sym}
- Timeline: ${minDays}-${minDays+2} days`;
  if(estWhatsappBtn) estWhatsappBtn.href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
 }
 estOpts.forEach(btn=>btn.addEventListener("click",()=>{
  estOpts.forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");
  selectedEstOpt=btn;
  updateEstimator();
 }));
 estFeats.forEach(ch=>ch.addEventListener("change",updateEstimator));
 updateEstimator();
})();
