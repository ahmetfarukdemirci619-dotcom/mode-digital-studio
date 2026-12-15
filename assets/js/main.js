/* =========================================================
   Mode Digital Studio — app
   ========================================================= */
(function () {
  "use strict";

  const D = window.MDS;
  if (!D) return;
  const { ui, services, projects, concepts, chapters, videos, brochure, links } = D;

  const root = document.documentElement;
  root.classList.add("has-js");

  // Only add the turning sheet when its stylesheet is actually loaded.
  // This keeps the two-page spread intact during a partial deploy.
  const flipReady = (() => {
    try {
      const probe = document.createElement("div");
      probe.className = "book-flip";
      probe.style.cssText = "visibility:hidden";
      document.body.appendChild(probe);
      const ok = getComputedStyle(probe).position === "absolute";
      probe.remove();
      return ok;
    } catch (e) {
      return false;
    }
  })();

  // The page-turn styles travel with this script so the animation still works
  // if an older style.css is deployed. Injected last, so they override it.
  const BOOK_TURN_CSS = `
.book { transform: none !important; transform-style: preserve-3d; }
.book.is-turning-next,
.book.is-turning-prev { animation: none !important; }
.book-reveal {
  position: absolute; inset: 0; z-index: 1;
  pointer-events: none;
  clip-path: inset(0 0 0 100%);
}
.book-reveal img { width: 100%; height: 100%; object-fit: cover; }
.book.is-turning-next .book-reveal { animation: bookRevealNext var(--reveal-ms, 1.82s) linear var(--peel-ms, 0.38s) forwards; }
.book.is-turning-prev .book-reveal { animation: bookRevealPrev var(--reveal-ms, 1.82s) linear var(--peel-ms, 0.38s) forwards; }
@keyframes bookRevealNext {
  0% { clip-path: inset(0 0 0 100%); }
  12% { clip-path: inset(0 0 0 94%); }
  38% { clip-path: inset(0 0 0 41%); }
  51%, 100% { clip-path: inset(0 0 0 0%); }
}
@keyframes bookRevealPrev {
  0% { clip-path: inset(0 100% 0 0); }
  12% { clip-path: inset(0 94% 0 0); }
  38% { clip-path: inset(0 41% 0 0); }
  51%, 100% { clip-path: inset(0 0% 0 0); }
}
.book-flip {
  position: absolute; z-index: 3;
  top: 11px; bottom: 11px; right: 11px;
  width: calc(50% - 11px);
  transform-origin: left center;
  transform-style: preserve-3d;
  opacity: 0;
  pointer-events: none;
  will-change: transform;
}
.book-flip__face {
  position: absolute; inset: 0;
  overflow: hidden;
  border-radius: 7px;
  background: #fff;
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
  animation: bookLiftShadow var(--turn-ms, 2.2s) ease-in-out forwards;
}
.book-flip__face img { width: 100%; height: 100%; object-fit: cover; }
.book-flip__face--blank { background: #f4f2ec; }
.book-flip__face--blank img { display: none; }
.book-flip__back { transform: rotateY(180deg); }
.book-flip__face::after {
  content: ""; position: absolute; inset: 0;
  pointer-events: none;
  background: linear-gradient(90deg, rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.08) 32%, transparent 55%);
  opacity: 0;
}
.book.is-turning-prev .book-flip { left: 11px; right: auto; transform-origin: right center; }
.book.is-turning-prev .book-flip__face::after { background: linear-gradient(270deg, rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.08) 32%, transparent 55%); }
.book-peel {
  position: absolute; z-index: 4;
  right: 0; bottom: 0;
  width: 34%; height: 30%;
  pointer-events: none;
  opacity: 0;
  background: linear-gradient(135deg, #ffffff 0%, #f1efe7 38%, #cfc9b8 100%);
  clip-path: polygon(100% 100%, 100% 100%, 100% 100%);
  transform-origin: 100% 100%;
  filter: drop-shadow(-4px -4px 7px rgba(0, 0, 0, 0.34));
}
.book.is-turning-next .book-peel {
  animation:
    bookPeelGrowNext var(--peel-ms, 0.38s) ease-out forwards,
    bookPeelHide 240ms ease-in var(--peel-ms, 0.38s) forwards;
}
.book.is-turning-prev .book-peel {
  left: 0; right: auto;
  background: linear-gradient(225deg, #ffffff 0%, #f1efe7 38%, #cfc9b8 100%);
  clip-path: polygon(0% 100%, 0% 100%, 0% 100%);
  transform-origin: 0% 100%;
  filter: drop-shadow(4px -4px 7px rgba(0, 0, 0, 0.34));
  animation:
    bookPeelGrowPrev var(--peel-ms, 0.38s) ease-out forwards,
    bookPeelHide 240ms ease-in var(--peel-ms, 0.38s) forwards;
}
.book.is-turning-next .book-flip,
.book.is-turning-prev .book-flip { opacity: 1; }
.book.is-turning-next .book-flip {
  animation:
    bookPeelLiftNext var(--peel-ms, 0.38s) ease-out forwards,
    bookFlipNext var(--flip-ms, 1.82s) linear var(--peel-ms, 0.38s) forwards;
}
.book.is-turning-prev .book-flip {
  animation:
    bookPeelLiftPrev var(--peel-ms, 0.38s) ease-out forwards,
    bookFlipPrev var(--flip-ms, 1.82s) linear var(--peel-ms, 0.38s) forwards;
}
.book.is-turning-next .book-flip__front::after,
.book.is-turning-prev .book-flip__front::after { animation: bookShadeIn var(--flip-ms, 1.82s) ease-in-out var(--peel-ms, 0.38s) forwards; }
.book.is-turning-next .book-flip__back::after,
.book.is-turning-prev .book-flip__back::after { animation: bookShadeOut var(--flip-ms, 1.82s) ease-in-out var(--peel-ms, 0.38s) forwards; }
@keyframes bookPeelGrowNext {
  0% { opacity: 0; clip-path: polygon(100% 100%, 100% 100%, 100% 100%); }
  18% { opacity: 1; }
  100% { opacity: 1; clip-path: polygon(100% 100%, 0% 100%, 100% 0%); }
}
@keyframes bookPeelGrowPrev {
  0% { opacity: 0; clip-path: polygon(0% 100%, 0% 100%, 0% 100%); }
  18% { opacity: 1; }
  100% { opacity: 1; clip-path: polygon(0% 100%, 100% 100%, 0% 0%); }
}
@keyframes bookPeelHide {
  0% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(0.9); }
}
@keyframes bookPeelLiftNext {
  0% { transform: rotateY(0deg); }
  100% { transform: rotateY(-2deg); }
}
@keyframes bookPeelLiftPrev {
  0% { transform: rotateY(0deg); }
  100% { transform: rotateY(2deg); }
}
@keyframes bookLiftShadow {
  0%, 100% { box-shadow: 0 6px 14px rgba(0, 0, 0, 0.24); }
  45% { box-shadow: 0 14px 30px rgba(0, 0, 0, 0.44); }
}
@keyframes bookFlipNext {
  0% { transform: rotateY(-2deg); }
  100% { transform: rotateY(-180deg); }
}
@keyframes bookFlipPrev {
  0% { transform: rotateY(2deg); }
  100% { transform: rotateY(180deg); }
}
@keyframes bookShadeIn { 0% { opacity: 0; } 45% { opacity: 1; } 100% { opacity: 0.85; } }
@keyframes bookShadeOut { 0%, 45% { opacity: 1; } 100% { opacity: 0; } }
`;
  const turnStyle = document.createElement("style");
  turnStyle.id = "mds-book-turn";
  turnStyle.textContent = BOOK_TURN_CSS;
  document.head.appendChild(turnStyle);

  const app = document.getElementById("app");
  const skipLink = document.querySelector(".skip-link");
  const projectDialog = document.getElementById("project-dialog");
  const videoDialog = document.getElementById("video-dialog");
  const bookDialog = document.getElementById("book-dialog");
  const cursor = document.getElementById("cursor-chip");

  /* ---------- helpers ---------- */
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const t = (o) => (o == null ? "" : typeof o === "string" ? o : o[state.lang] ?? o.en);
  const load = (k, fb) => {
    try {
      return localStorage.getItem(k) || fb;
    } catch (e) {
      return fb;
    }
  };
  const save = (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch (e) {}
  };

  const state = {
    lang: load("mds-lang", "en") === "tr" ? "tr" : "en",
    filter: "all",
    showAll: false,
    book: 0,
    menu: false
  };

  const ICON = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.3 4.8 4.9-1.3A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 0 1 6.86 12.4l-.3.47.74 2.75-2.82-.75-.45.26A8.1 8.1 0 1 1 12.04 3.8Zm-3.1 4c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.43 1.03 2.6c.13.16 1.75 2.8 4.3 3.8 2.14.85 2.57.68 3.04.63.46-.04 1.5-.61 1.71-1.2.21-.6.21-1.1.15-1.21-.06-.11-.23-.18-.48-.3-.25-.13-1.5-.74-1.73-.82-.23-.09-.4-.13-.57.12-.17.26-.65.83-.8 1-.15.17-.3.19-.55.06-.25-.12-1.07-.4-2.04-1.26-.75-.67-1.26-1.5-1.41-1.75-.15-.26-.02-.4.11-.52.11-.11.25-.3.38-.44.12-.15.17-.25.25-.42.08-.17.04-.32-.02-.45-.06-.12-.55-1.36-.77-1.86-.2-.47-.4-.41-.55-.42h-.5Z"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 11l5 5 5-5"/><path d="M5 21h14"/></svg>'
  };

  const NAV = [
    { id: "work", label: ui.navWork },
    { id: "videos", label: ui.navVideos },
    { id: "documents", label: ui.navDocuments },
    { id: "about", label: ui.navAbout },
    { id: "contact", label: ui.navContact }
  ];

  const meta = {
    en: {
      title: "Mode Digital Studio · Websites, software and animation by Mode Academy",
      desc: "Mode Digital Studio is the digital production studio of Mode Academy. We build websites, software, games, 3D animation and motion graphics."
    },
    tr: {
      title: "Mode Digital Studio · Mode Academy'nin web, yazılım ve animasyon stüdyosu",
      desc: "Mode Digital Studio, Mode Academy'nin dijital üretim stüdyosudur. Web siteleri, yazılım, oyun, 3D animasyon ve hareketli grafikler üretiyoruz."
    }
  };

  const chapterLabel = (id) => {
    const c = chapters.find((x) => x.id === id);
    return c ? t(c.label) : "";
  };
  const chapterCount = (id) => videos.filter((v) => v.chapter === id).length;
  const driveUrl = (id) => "https://drive.google.com/file/d/" + id + "/view";
  const driveEmbed = (id) => "https://drive.google.com/file/d/" + id + "/preview";

  /* ---------- header ---------- */
  function header() {
    return `
    <header class="site-header" data-header>
      <div class="header-inner">
        <a class="brand" href="#top" aria-label="${esc(t(ui.brandAria))}">
          <svg class="brand-mark mark-icon" aria-hidden="true"><use href="#mark"/></svg>
          <span class="brand-word">MODE DIGITAL STUDIO</span>
        </a>
        <nav class="main-nav" aria-label="${esc(t(ui.mainNav))}">
          ${NAV.map((n) => `<a class="nav-link" href="#${n.id}" data-nav="${n.id}">${esc(t(n.label))}</a>`).join("")}
        </nav>
        <div class="header-actions">
          <div class="lang" role="group" aria-label="${esc(t(ui.langLabel))}">
            <button type="button" data-lang="en" aria-pressed="${state.lang === "en"}">EN</button>
            <button type="button" data-lang="tr" aria-pressed="${state.lang === "tr"}">TR</button>
          </div>
          <a class="btn btn--sun btn--sm" href="${links.whatsapp}" target="_blank" rel="noopener">
            ${esc(t(ui.startProject))}
          </a>
          <button type="button" class="menu-btn" data-menu-toggle aria-expanded="${state.menu}" aria-controls="mobile-menu" aria-label="${esc(state.menu ? t(ui.closeMenu) : t(ui.openMenu))}">
            <span></span><span></span>
          </button>
        </div>
      </div>
    </header>
    <div class="mobile-menu" id="mobile-menu" ${state.menu ? "" : "hidden"}>
      <nav aria-label="${esc(t(ui.mobileNav))}">
        ${NAV.map(
          (n, i) =>
            `<a href="#${n.id}" data-close-menu><span>${String(i + 1).padStart(2, "0")}</span>${esc(t(n.label))}</a>`
        ).join("")}
      </nav>
      <div class="menu-foot">
        <a class="btn btn--sun btn--sm" href="${links.whatsapp}" target="_blank" rel="noopener">${esc(t(ui.startProjectWa))}</a>
        <a class="btn btn--line btn--sm" href="${links.parent}" target="_blank" rel="noopener">${links.parentName} ${ICON.arrow}</a>
      </div>
    </div>`;
  }

  /* ---------- hero ---------- */
  function hero() {
    const liveChips = [
      { p: projects[0], dark: true },
      { p: projects[1], dark: false },
      { p: projects[2], dark: false }
    ];

    return `
    <section class="hero" id="top">
      <div class="hero-bg" aria-hidden="true"></div>
      <div class="hero-spot" data-spot aria-hidden="true"></div>
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <span class="eyebrow">${esc(t(ui.heroEyebrow))}</span>
          <h1 class="hero-title">
            <span class="line"><span>${esc(t(ui.heroLine1))}</span></span>
            <span class="line"><span>${esc(t(ui.heroLine2))}</span></span>
            <span class="line outline"><span>${esc(t(ui.heroLine3))}<i class="caret" aria-hidden="true"></i></span></span>
          </h1>
          <p class="hero-sub">${esc(t(ui.heroSub))}</p>
          <div class="hero-ctas">
            <a class="btn btn--sun" href="#work">${esc(t(ui.seeWork))} <span class="arrow">${ICON.arrow}</span></a>
            <a class="btn btn--ghost" href="${links.whatsapp}" target="_blank" rel="noopener">${esc(t(ui.startProject))}</a>
          </div>
          <a class="scroll-hint" href="#work">
            <span class="mouse" aria-hidden="true"><i></i></span>
            ${esc(t(ui.scrollHint))}
          </a>
        </div>

        <div class="hero-visual" aria-hidden="true">
          <div class="orb-stage" data-orb>
            <div class="orb-halo"></div>
            <div class="orb">
              <svg class="orb-mark mark-icon"><use href="#mark"/></svg>
              <span class="orb-name">MODE ACADEMY</span>
            </div>
            <span class="orbit-dot orbit-dot--a"></span>
            <span class="orbit-dot orbit-dot--b"></span>
            <span class="orbit-dot orbit-dot--c"></span>
          </div>
          <div class="orb-badge">
            <span class="dot"></span>
            <div>
              <b>DIGITAL STUDIO</b>
              <small>İstanbul · Balıkesir</small>
            </div>
          </div>
        </div>
      </div>

      <div class="wrap hero-foot">
        <div class="hero-foot-inner">
          <span class="hero-foot-label"><span class="pulse"></span>${esc(t(ui.liveNow))}</span>
          <div class="site-chips">
            ${liveChips
              .map(
                ({ p, dark }) => `
              <a class="site-chip" href="${esc(p.liveUrl)}" target="_blank" rel="noopener">
                <span class="chip-logo${dark ? " chip-logo--dark" : ""}"><img src="${p.logo}" alt="" width="30" height="30" loading="lazy" /></span>
                <span class="link-draw">${esc(p.name)}</span>
              </a>`
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>

    <div class="marquee" aria-hidden="true">
      <div class="marquee-track">
        ${marqueeGroup()}
        ${marqueeGroup()}
      </div>
    </div>`;
  }

  function marqueeGroup() {
    const words =
      state.lang === "tr"
        ? ["WEB SİTELERİ", "YAZILIM", "OYUNLAR", "3D & ANİMASYON", "HAREKETLİ GRAFİK", "MARKA"]
        : ["WEBSITES", "SOFTWARE", "GAMES", "3D & ANIMATION", "MOTION", "BRAND"];
    return `<div class="marquee-item">${words
      .map((w) => `<strong>${w}</strong><span class="star">✦</span>`)
      .join("")}</div>`;
  }

  /* ---------- work ---------- */
  function statusTag(p) {
    return p.category === "concept"
      ? `<span class="work-status work-status--concept"><span class="dot"></span>${esc(t(ui.concept))}</span>`
      : `<span class="work-status"><span class="dot"></span>${esc(t(ui.live))}</span>`;
  }

  function workCard(p, i) {
    const href = p.liveUrl || p.demoUrl;
    return `
    <article class="work-card${p.size === "sm" ? " work-card--sm" : ""}" data-reveal style="--d:${Math.min(i * 60, 300)}ms">
      <div class="work-card__inner" data-cursor="${esc(t(ui.view))}">
        <div class="work-media">
          <img src="${p.cover}" alt="${esc(p.name)}" loading="lazy" decoding="async" />
          <a class="work-tag" href="${esc(href)}" target="_blank" rel="noopener">${ICON.arrow}${esc(p.category === "concept" ? t(ui.conceptSite) : p.domain)}</a>
          <button type="button" class="work-go" data-project="${p.slug}" aria-label="${esc(p.name)} — ${esc(t(ui.viewProject))}">${ICON.arrow}</button>
        </div>
        <div class="work-body">
          <div class="work-title-row">
            <button type="button" class="work-title" data-project="${p.slug}">${esc(p.name)}</button>
            <span class="work-domain">${esc(p.category === "concept" ? t(ui.conceptSite) : p.domain)}</span>
            ${statusTag(p)}
          </div>
          <p class="work-summary">${esc(t(p.summary))}</p>
        </div>
      </div>
    </article>`;
  }

  function work() {
    return `
    <section class="section section--light" id="work">
      <div class="wrap">
        <div class="section-head">
          <div data-reveal>
            <span class="sec-num">01 — ${esc(t(ui.navWork).toUpperCase())}</span>
            <h2 class="section-title">${esc(t(ui.workTitle))}</h2>
          </div>
          <p class="section-desc" data-reveal style="--d:120ms">${esc(t(ui.workDesc))}</p>
        </div>

        <div class="work-grid">
          ${projects.map((p, i) => workCard(p, i)).join("")}
        </div>

        <div class="section-head concept-head">
          <div data-reveal>
            <span class="sec-num">02 — ${esc(t(ui.concept).toUpperCase())}</span>
            <h2 class="section-title">${esc(t(ui.conceptTitle))}</h2>
          </div>
          <p class="section-desc" data-reveal style="--d:120ms">${esc(t(ui.conceptDesc))}</p>
        </div>

        <div class="work-grid">
          ${concepts.map((p, i) => workCard(p, i)).join("")}
        </div>
      </div>
    </section>`;
  }

  /* ---------- videos ---------- */
  function visibleVideos() {
    if (state.filter === "all") {
      return state.showAll ? videos : videos.slice(0, 9);
    }
    return videos.filter((v) => v.chapter === state.filter);
  }

  function videoCard(v, index) {
    const chapter = chapterLabel(v.chapter);
    return `
    <article class="video-card" data-reveal style="--d:${Math.min(index * 45, 260)}ms">
      <div class="video-media" data-cursor="${esc(t(ui.play))}">
        ${
          v.poster
            ? `<img src="${v.poster}" alt="${esc(t(v.title))}" loading="lazy" decoding="async" />`
            : `<div class="video-placeholder"><svg class="mark-icon" aria-hidden="true"><use href="#mark"/></svg></div>`
        }
        <span class="video-tag">${ICON.play}${esc(chapter)}${v.note ? " · " + esc(t(v.note)) : ""}</span>
        <button type="button" class="video-play" data-video="${index}" aria-label="${esc(t(ui.play))}: ${esc(t(v.title))}">${ICON.play}</button>
        ${
          v.drive
            ? `<a class="video-go" href="${driveUrl(v.drive)}" target="_blank" rel="noopener" aria-label="${esc(t(ui.openInDrive))}">${ICON.arrow}</a>`
            : ""
        }
      </div>
      <div class="video-body">
        <div class="video-title-row">
          <button type="button" class="video-title" data-video="${index}">${esc(t(v.title))}</button>
          ${v.note ? `<span class="video-note">${esc(t(v.note))}</span>` : ""}
        </div>
      </div>
    </article>`;
  }

  function videosSection() {
    const list = visibleVideos();
    const total = videos.length;
    const chaptersWithAll = [{ id: "all", label: ui.all }, ...chapters];

    return `
    <section class="section section--navy" id="videos">
      <div class="wrap">
        <div class="section-head">
          <div data-reveal>
            <span class="sec-num">03 — ${esc(t(ui.navVideos).toUpperCase())}</span>
            <h2 class="section-title">${esc(t(ui.videosTitle))}</h2>
          </div>
          <p class="section-desc" data-reveal style="--d:120ms">${esc(t(ui.videosDesc))}</p>
        </div>

        <div class="filters" role="group" aria-label="${esc(t(ui.filterVideos))}">
          ${chaptersWithAll
            .map(
              (c) => `
            <button type="button" class="chip" data-filter="${c.id}" aria-pressed="${state.filter === c.id}">
              ${esc(t(c.label))}
              <span class="chip-count">${c.id === "all" ? total : chapterCount(c.id)}</span>
            </button>`
            )
            .join("")}
        </div>

        <div class="video-grid">
          ${list.map((v, i) => videoCard(v, videos.indexOf(v))).join("")}
        </div>

        ${
          state.filter === "all" && total > 9
            ? `<div class="show-all">
                <button type="button" class="btn btn--line" data-show-all>
                  ${esc(
                    state.showAll
                      ? t(ui.showFewer)
                      : t(ui.showAll).replace("{n}", String(total))
                  )}
                </button>
              </div>`
            : ""
        }
      </div>
    </section>`;
  }

  /* ---------- documents ---------- */
  const bookIndex = () => Math.min(state.book, brochure.pages.length - 2);

  function bookInner() {
    const i = bookIndex();
    const pages = brochure.pages;
    const left = pages[i];
    const right = pages[i + 1];
    return `
      <div class="book-wrap">
        <div class="book">
          <div class="book-page">
            <img src="${left}" alt="${esc(t(ui.page))} ${i + 1}" loading="lazy" decoding="async" />
          </div>
          ${
            right
              ? `<div class="book-page"><img src="${right}" alt="${esc(t(ui.page))} ${i + 2}" loading="lazy" decoding="async" /></div>`
              : `<div class="book-page book-page--blank" aria-hidden="true"></div>`
          }
          ${
            flipReady
              ? `<div class="book-flip" aria-hidden="true">
                   <div class="book-flip__face book-flip__front"><img alt="" decoding="async" /></div>
                   <div class="book-flip__face book-flip__back"><img alt="" decoding="async" /></div>
                   <div class="book-peel"></div>
                 </div>`
              : ``
          }
        </div>
        <div class="book-controls">
          <button type="button" class="icon-btn" data-book-prev aria-label="${esc(t(ui.previousPage))}" ${i === 0 ? "disabled" : ""}>${ICON.left}</button>
          <div class="book-progress"><span style="--book-progress:${(i + 2) / pages.length}"></span></div>
          <span class="book-count">${i + 1}–${i + 2} / ${pages.length}</span>
          <button type="button" class="icon-btn" data-book-next aria-label="${esc(t(ui.nextPage))}" ${i >= pages.length - 2 ? "disabled" : ""}>${ICON.right}</button>
        </div>
      </div>`;
  }

  function documents() {
    return `
    <section class="section section--night" id="documents">
      <div class="wrap">
        <div class="section-head">
          <div data-reveal>
            <span class="sec-num">04 — ${esc(t(ui.navDocuments).toUpperCase())}</span>
            <h2 class="section-title">${esc(t(ui.docsTitle))}</h2>
            <div class="doc-actions">
              <button type="button" class="btn btn--sun btn--sm" data-book-open>${ICON.doc} ${esc(t(ui.readFullScreen))}</button>
              <a class="btn btn--line btn--sm" href="${brochure.file}" target="_blank" rel="noopener">${ICON.download} ${esc(t(ui.downloadPdf))} <span style="opacity:.6;font-size:.78em">${brochure.fileSize}</span></a>
            </div>
          </div>
          <p class="section-desc" data-reveal style="--d:120ms">${esc(t(ui.docsDesc))}</p>
        </div>

        <div class="book-stage" data-reveal>
          <div data-book-root>${bookInner()}</div>
        </div>
      </div>
    </section>`;
  }

  /* ---------- about ---------- */
  function about() {
    return `
    <section class="section section--night about" id="about">
      <div class="wrap">
        <div class="about-grid">
          <div class="about-sticky">
            <span class="sec-num" data-reveal>05 — ${esc(t(ui.navAbout).toUpperCase())}</span>
            <h2 class="about-title" data-reveal style="--d:80ms">
              ${esc(t(ui.aboutTitle1))}<br />
              <span class="grad">${esc(t(ui.aboutTitle2))}</span>
            </h2>
            <div class="about-copy" data-reveal style="--d:160ms">
              <p>
                ${esc(t(ui.aboutP1Before))}<a href="${links.parent}" target="_blank" rel="noopener">${links.parentName}</a>${esc(t(ui.aboutP1After))}
              </p>
              <p>${esc(t(ui.aboutP2))}</p>
            </div>
            <p class="about-cities" data-reveal style="--d:220ms">${esc(t(ui.cities))}</p>
          </div>

          <div>
            <span class="sec-num" data-reveal>${esc(t(ui.whatWeMake).toUpperCase())}</span>
            <div class="services" data-reveal style="--d:100ms">
              ${services
                .map(
                  (s, i) => `
                <div class="service" data-reveal style="--d:${100 + i * 70}ms">
                  <span class="service-num">${String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 class="service-title">${esc(t(s.title))}</h3>
                    <p class="service-text">${esc(t(s.text))}</p>
                    <div class="service-tools">${s.tools.map((tool) => `<span class="tool">${esc(tool)}</span>`).join("")}</div>
                  </div>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
      <div class="big-word" aria-hidden="true">MODE</div>
    </section>`;
  }

  /* ---------- contact + footer ---------- */
  function contact() {
    return `
    <div class="contact-wrap" id="contact">
      <section class="contact">
        <div class="wrap">
          <div class="contact-grid">
            <div>
              <span class="bubble" data-reveal>${esc(t(ui.contactBubble))}</span>
              <h2 class="contact-title" data-reveal style="--d:80ms">
                <span class="grad">${esc(t(ui.contactTitle))}</span>
              </h2>
              <p class="contact-desc" data-reveal style="--d:150ms">${esc(t(ui.contactDesc))}</p>
              <div class="contact-cta" data-reveal style="--d:220ms">
                <a class="btn btn--sun" href="${links.whatsapp}" target="_blank" rel="noopener">${ICON.wa} ${esc(t(ui.startProjectWa))}</a>
                <a class="btn btn--ghost" href="${links.parent}" target="_blank" rel="noopener">${links.parentName} ${ICON.arrow}</a>
              </div>
              <p class="tagline" data-reveal style="--d:280ms">${esc(t(ui.tagline))}</p>
            </div>

            <div class="contact-visual" aria-hidden="true">
              <div class="contact-halo"></div>
              <div class="host-shadow"></div>
              <div class="mode-seal">
                <svg class="mode-seal-ring" viewBox="0 0 160 160">
                  <defs><path id="mode-seal-path" d="M80,80 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0" /></defs>
                  <text><textPath href="#mode-seal-path" startOffset="0" textLength="386" lengthAdjust="spacing">MODE ACADEMY · DIGITAL STUDIO · MODE ACADEMY · DIGITAL STUDIO · </textPath></text>
                </svg>
              </div>
              <img class="host" src="assets/img/host.webp" alt="" width="360" height="480" loading="lazy" />
              <div class="mini-orb"><svg class="mark-icon"><use href="#mark"/></svg></div>
              <span class="contact-spark contact-spark--a"></span>
              <span class="contact-spark contact-spark--b"></span>
            </div>
          </div>

          <footer class="footer">
            <div class="footer-grid">
              <div class="footer-brand">
                <div class="footer-brand-row">
                  <svg class="mark-icon" aria-hidden="true"><use href="#mark"/></svg>
                  <div>
                    <div class="footer-name">Mode Digital Studio</div>
                    <p class="footer-meta">
                      ${esc(t(ui.partOf))}<a href="${links.parent}" target="_blank" rel="noopener">${links.parentName}</a>${esc(t(ui.partOfAfter))}<br />
                      ${esc(t(ui.cities))}
                    </p>
                  </div>
                </div>
              </div>

              <nav class="footer-nav" aria-label="${esc(t(ui.footerNav))}">
                <ul>
                  ${NAV.map((n) => `<li><a href="#${n.id}">${esc(t(n.label))}</a></li>`).join("")}
                  <li><a href="${links.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></li>
                  <li><a href="${brochure.file}" target="_blank" rel="noopener">${esc(t(ui.downloadPdf))}</a></li>
                </ul>
              </nav>

              <div class="footer-meta">
                <a class="footer-link" href="${links.parent}" target="_blank" rel="noopener">modeacademy.tr</a><br />
                <span>${esc(t(ui.tagline))}</span>
              </div>
            </div>

            <div class="footer-bottom">
              <span>© ${new Date().getFullYear()} Mode Digital Studio</span>
              <a class="back-top" href="#top" data-cursor="${esc(t(ui.backToTop))}">${ICON.up} ${esc(t(ui.backToTop))}</a>
            </div>
          </footer>
        </div>
      </section>
      <div class="footer-word" aria-hidden="true">MODE</div>
    </div>`;
  }

  /* ---------- render ---------- */
  function render() {
    const lang = state.lang;
    root.lang = lang;
    document.title = meta[lang].title;
    document.querySelector('meta[name="description"]').setAttribute("content", meta[lang].desc);
    if (skipLink) skipLink.textContent = t(ui.skip);
    document.body.classList.toggle("menu-open", state.menu);

    app.innerHTML = header() + `<main id="main">` + hero() + work() + videosSection() + documents() + about() + contact() + `</main>`;

    observeReveal();
    observeNav();
    attachHeroPointer();
  }

  /* ---------- reveal ---------- */
  let revealObserver = null;
  function observeReveal() {
    const items = app.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- active nav ---------- */
  let navObserver = null;
  function observeNav() {
    if (!("IntersectionObserver" in window)) return;
    if (navObserver) navObserver.disconnect();
    const links = Array.from(app.querySelectorAll("[data-nav]"));
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((l) => l.classList.toggle("is-active", l.dataset.nav === entry.target.id));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => navObserver.observe(s));
  }

  /* ---------- hero pointer effect ---------- */
  function attachHeroPointer() {
    const section = app.querySelector(".hero");
    const spot = app.querySelector("[data-spot]");
    const orb = app.querySelector("[data-orb]");
    if (!section || !spot || !orb) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    section.addEventListener("mousemove", (e) => {
      const r = section.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      spot.style.setProperty("--mx", x + "%");
      spot.style.setProperty("--my", y + "%");
      orb.style.setProperty("--ry", ((y - 50) / 50) * -5 + "deg");
      orb.style.setProperty("--rx", ((x - 50) / 50) * 7 + "deg");
    });
    section.addEventListener("mouseleave", () => {
      orb.style.setProperty("--ry", "0deg");
      orb.style.setProperty("--rx", "0deg");
    });
  }

  /* ---------- scroll UI ---------- */
  const headerEl = () => app.querySelector("[data-header]");
  const progressEl = document.querySelector(".scroll-progress span");
  let raf = 0;

  function onScroll() {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      if (state.menu && window.innerWidth > 1024) {
        state.menu = false;
        render();
      }
      const h = headerEl();
      if (h) h.classList.toggle("is-scrolled", window.scrollY > 24);
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (progressEl) progressEl.style.setProperty("--progress", max > 0 ? window.scrollY / max : 0);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  /* ---------- modals ---------- */
  let lastTrigger = null;

  function openDialog(dlg, html) {
    lastTrigger = document.activeElement;
    dlg.innerHTML = html;
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }

  function closeDialog(dlg) {
    if (dlg.open) dlg.close();
  }

  [projectDialog, videoDialog, bookDialog].forEach((dlg) => {
    if (!dlg) return;
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) closeDialog(dlg);
    });
    dlg.addEventListener("close", () => {
      dlg.innerHTML = "";
      if (lastTrigger && document.contains(lastTrigger)) {
        try {
          lastTrigger.focus({ preventScroll: true });
        } catch (err) {}
      }
    });
  });

  function findProject(slug) {
    return projects.concat(concepts).find((p) => p.slug === slug);
  }

  function projectModal(slug) {
    const p = findProject(slug);
    if (!p) return;
    const isConcept = p.category === "concept";
    const href = p.liveUrl || p.demoUrl;
    const host = href ? new URL(href).host.replace(/^www\./, "") : "";
    const label = isConcept ? t(ui.conceptSite) : t(ui.webDev);

    openDialog(
      projectDialog,
      `
      <div class="project-modal">
        <div class="project-media">
          <img src="${p.cover}" alt="${esc(p.name)}" />
        </div>
        <div class="project-body">
          <span class="modal-kicker">${esc(label)}</span>
          <h2 class="modal-title">${esc(p.name)}</h2>
          <p class="modal-summary">${esc(t(p.summary))}</p>

          <div class="meta-block">
            <div class="meta-label">${esc(t(ui.insideProject))}</div>
            <div class="tag-list">${p.highlights.map((h) => `<span class="tag">${esc(t(h))}</span>`).join("")}</div>
          </div>

          <div class="meta-block">
            <div class="meta-label">${esc(t(ui.address))}</div>
            <div class="modal-address">${esc(host)}</div>
          </div>

          <div class="modal-actions">
            <a class="btn btn--sun btn--sm" href="${esc(href)}" target="_blank" rel="noopener">
              ${esc(isConcept ? t(ui.openConcept) : t(ui.visitLive))} ${ICON.arrow}
            </a>
            <button type="button" class="btn btn--line btn--sm" data-close>${esc(t(ui.close))}</button>
          </div>
        </div>
        <button type="button" class="modal-close" data-close aria-label="${esc(t(ui.close))}">${ICON.close}</button>
      </div>
      `
    );
  }

  function videoModal(index) {
    const v = videos[index];
    if (!v) return;
    const source = v.drive
      ? `<iframe src="${driveEmbed(v.drive)}" title="${esc(t(v.title))}" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe>`
      : `<video src="${v.src}" poster="${v.poster || ""}" controls autoplay playsinline></video>`;

    openDialog(
      videoDialog,
      `
      <div class="video-modal">
        <div class="video-frame-wrap">
          <div class="video-frame${v.shape === "portrait" ? " video-frame--portrait" : ""}">${source}</div>
        </div>
        <div class="video-modal-foot">
          <div>
            <span class="modal-kicker">${esc(chapterLabel(v.chapter))}${v.note ? " · " + esc(t(v.note)) : ""}</span>
            <h2>${esc(t(v.title))}</h2>
          </div>
          <div class="modal-actions" style="margin:0">
            ${
              v.drive
                ? `<a class="btn btn--line btn--sm" href="${driveUrl(v.drive)}" target="_blank" rel="noopener">${esc(t(ui.openInDrive))} ${ICON.arrow}</a>`
                : ""
            }
            <button type="button" class="btn btn--line btn--sm" data-close>${esc(t(ui.close))}</button>
          </div>
        </div>
        <button type="button" class="modal-close" data-close aria-label="${esc(t(ui.close))}">${ICON.close}</button>
      </div>
      `
    );
  }

  function bookModal() {
    openDialog(
      bookDialog,
      `
      <div class="book-modal">
        <div data-book-root>${bookInner()}</div>
        <button type="button" class="modal-close" data-close aria-label="${esc(t(ui.close))}">${ICON.close}</button>
      </div>
      `
    );
  }

  /* ---------- book paging ---------- */
  function paintBook() {
    document.querySelectorAll("[data-book-root]").forEach((el) => {
      el.innerHTML = bookInner();
    });
  }

  let bookFlipTimer = 0;
  let bookFlipEnd = 0;
  let bookFlipping = false;
  const TURN_MS = 2200;
  const PEEL_MS = 380;
  const FLIP_MS = TURN_MS - PEEL_MS;

  // Synthesised paper sound — no external file needed.
  let audioCtx = null;
  function paperRustle(at, dur, f0, f1, peak) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime + at;
    const buffer = audioCtx.createBuffer(1, Math.ceil(audioCtx.sampleRate * dur), audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = audioCtx.createBufferSource();
    src.buffer = buffer;
    const band = audioCtx.createBiquadFilter();
    band.type = "bandpass";
    band.Q.value = 0.7;
    band.frequency.setValueAtTime(f0, now);
    band.frequency.exponentialRampToValueAtTime(f1, now + dur);
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + dur * 0.22);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(band).connect(gain).connect(audioCtx.destination);
    src.start(now);
    src.stop(now + dur + 0.02);
  }
  function paperSound() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const s = TURN_MS / 1000;
      paperRustle(0, 0.55, 900, 2600, 0.1);          // lift + swish
      paperRustle(s * 0.8, 0.35, 1800, 700, 0.075); // page settles
    } catch (e) {}
  }

  function setFlipFace(face, src, alt) {
    const img = face.querySelector("img");
    face.classList.toggle("book-flip__face--blank", !src);
    if (!img) return;
    if (src) {
      img.src = src;
      img.alt = alt || "";
    } else {
      img.removeAttribute("src");
      img.alt = "";
    }
  }

  // update in place: never replace the DOM while a sheet is turning
  function updateSpread(el, i) {
    const pages = brochure.pages;
    el.querySelectorAll(".book-reveal").forEach((r) => r.remove());
    const sides = el.querySelectorAll(".book-page");
    const left = sides[0];
    const right = sides[1];
    if (left) {
      let img = left.querySelector("img");
      if (!img) { img = document.createElement("img"); left.appendChild(img); }
      img.src = pages[i];
      img.alt = t(ui.page) + " " + (i + 1);
    }
    if (right) {
      right.classList.toggle("book-page--blank", !pages[i + 1]);
      let img = right.querySelector("img");
      if (pages[i + 1]) {
        if (!img) { img = document.createElement("img"); right.appendChild(img); }
        img.src = pages[i + 1];
        img.alt = t(ui.page) + " " + (i + 2);
      } else if (img) {
        img.remove();
      }
    }
    const prev = el.querySelector("[data-book-prev]");
    const nextBtn = el.querySelector("[data-book-next]");
    if (prev) prev.disabled = i === 0;
    if (nextBtn) nextBtn.disabled = i >= pages.length - 2;
    const bar = el.querySelector(".book-progress span");
    if (bar) bar.style.setProperty("--book-progress", String((i + 2) / pages.length));
    const count = el.querySelector(".book-count");
    if (count) count.textContent = `${i + 1}–${i + 2} / ${pages.length}`;
  }

  function bookStep(dir) {
    const max = brochure.pages.length - 2;
    const cur = bookIndex();
    const next = Math.max(0, Math.min(max, cur + dir * 2));
    if (next === cur || bookFlipping) return;

    const active = document.activeElement;
    const focusSel = active && active.closest("[data-book-root]")
      ? (active.matches("[data-book-prev]") ? "[data-book-prev]" : "[data-book-next]")
      : null;

    if (!flipReady || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      state.book = next;
      paintBook();
      return;
    }

    bookFlipping = true;
    window.clearTimeout(bookFlipTimer);
    window.clearTimeout(bookFlipEnd);
    paperSound();

    const pages = brochure.pages;
    // warm the next spread so the turning sheet never shows a blank face
    [pages[next], pages[next + 1]].forEach((src) => {
      if (src) { const pre = new Image(); pre.src = src; }
    });

    document.querySelectorAll("[data-book-root]").forEach((el) => {
      const book = el.querySelector(".book");
      const flip = book && book.querySelector(".book-flip");
      if (!book || !flip) return;
      const front = flip.querySelector(".book-flip__front");
      const back = flip.querySelector(".book-flip__back");
      const sides = book.querySelectorAll(".book-page");
      const covered = sides[dir > 0 ? 1 : 0];
      if (covered) {
        let reveal = covered.querySelector(".book-reveal");
        if (!reveal) {
          reveal = document.createElement("div");
          reveal.className = "book-reveal";
          const img = document.createElement("img");
          img.alt = "";
          img.decoding = "async";
          reveal.appendChild(img);
          covered.appendChild(reveal);
        }
        const revealSrc = dir > 0 ? pages[next + 1] : pages[next];
        const revealNum = dir > 0 ? next + 2 : next + 1;
        const revealImg = reveal.querySelector("img");
        revealImg.src = revealSrc;
        revealImg.alt = t(ui.page) + " " + revealNum;
        // preload so it is ready exactly when the sheet uncovers it
        const pre = new Image();
        pre.src = revealSrc;
      }

      // next: the right sheet turns left. prev: the left sheet turns right.
      if (dir > 0) {
        setFlipFace(front, pages[cur + 1], t(ui.page) + " " + (cur + 2));
        setFlipFace(back, pages[next], t(ui.page) + " " + (next + 1));
      } else {
        setFlipFace(front, pages[cur], t(ui.page) + " " + (cur + 1));
        setFlipFace(back, pages[next + 1], t(ui.page) + " " + (next + 2));
      }

      book.style.setProperty("--turn-ms", TURN_MS + "ms");
      book.style.setProperty("--peel-ms", PEEL_MS + "ms");
      book.style.setProperty("--flip-ms", FLIP_MS + "ms");
      book.style.setProperty("--reveal-ms", FLIP_MS + "ms");
      book.classList.remove("is-turning-next", "is-turning-prev");
      void book.offsetWidth; // restart the animation
      book.classList.add(dir > 0 ? "is-turning-next" : "is-turning-prev");
    });

    state.book = next;

    // swap the spread when the sheet is edge-on, but let the full turn finish
    bookFlipTimer = window.setTimeout(() => {
      document.querySelectorAll("[data-book-root]").forEach((el) => updateSpread(el, next));
    }, PEEL_MS + FLIP_MS / 2);

    bookFlipEnd = window.setTimeout(() => {
      document.querySelectorAll(".book").forEach((book) => book.classList.remove("is-turning-next", "is-turning-prev"));
      if (focusSel) {
        const btn = document.querySelector("[data-book-root] " + focusSel);
        if (btn && !btn.disabled) { try { btn.focus({ preventScroll: true }); } catch (e) {} }
      }
      bookFlipping = false;
    }, TURN_MS + 40);
  }

  /* ---------- cursor chip ---------- */
  if (cursor && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let cx = 0,
      cy = 0;
    document.addEventListener("mousemove", (e) => {
      cx = e.clientX;
      cy = e.clientY;
      cursor.style.translate = cx + "px " + cy + "px";
    });
    document.addEventListener("pointerover", (e) => {
      const host = e.target.closest("[data-cursor]");
      if (!host) return;
      cursor.textContent = host.dataset.cursor;
      cursor.classList.add("is-visible");
      cursor.style.translate = cx + "px " + cy + "px";
    });
    document.addEventListener("pointerout", (e) => {
      const host = e.target.closest("[data-cursor]");
      if (!host) return;
      if (host.contains(e.relatedTarget)) return;
      cursor.classList.remove("is-visible");
    });
  }

  /* ---------- global click ---------- */
  document.addEventListener("click", (e) => {
    const el = (sel) => e.target.closest(sel);

    const langBtn = el("[data-lang]");
    if (langBtn) {
      const next = langBtn.dataset.lang;
      if (next && next !== state.lang) {
        state.lang = next;
        save("mds-lang", next);
        state.menu = false;
        render();
        window.scrollTo({ top: window.scrollY, behavior: "instant" });
      }
      return;
    }

    if (el("[data-menu-toggle]")) {
      state.menu = !state.menu;
      render();
      return;
    }
    if (el("[data-close-menu]")) {
      state.menu = false;
      render();
    }

    const filterBtn = el("[data-filter]");
    if (filterBtn) {
      state.filter = filterBtn.dataset.filter;
      state.showAll = false;
      render();
      return;
    }

    if (el("[data-show-all]")) {
      state.showAll = !state.showAll;
      render();
      return;
    }

    const proj = el("[data-project]");
    if (proj) {
      projectModal(proj.dataset.project);
      return;
    }

    const vid = el("[data-video]");
    if (vid) {
      e.preventDefault();
      videoModal(Number(vid.dataset.video));
      return;
    }

    if (el("[data-book-open]")) {
      bookModal();
      return;
    }
    if (el("[data-book-prev]")) {
      e.preventDefault();
      bookStep(-1);
      return;
    }
    if (el("[data-book-next]")) {
      e.preventDefault();
      bookStep(1);
      return;
    }

    if (el("[data-close]")) {
      closeDialog(projectDialog);
      closeDialog(videoDialog);
      closeDialog(bookDialog);
      return;
    }
  });

  /* keyboard for book */
  document.addEventListener("keydown", (e) => {
    if (!bookDialog.open) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); bookStep(-1); }
    if (e.key === "ArrowRight") { e.preventDefault(); bookStep(1); }
  });

  /* ---------- intro (first visit) ---------- */
  function initIntro() {
    const intro = document.getElementById("intro");
    const video = document.getElementById("intro-video");
    const skip = document.getElementById("intro-skip");
    const bar = document.getElementById("intro-progress");
    const enter = document.getElementById("portal-enter");
    if (!intro || !video) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seenKey = "mds-intro-seen";
    let seen = false;
    try { seen = localStorage.getItem(seenKey) === "1"; } catch (e) {}

    // localize
    const isTR = state.lang === "tr";
    const skipLabel = skip && skip.querySelector(".intro-skip-label");
    if (skipLabel) skipLabel.textContent = isTR ? "Tanıtımı geç" : "Skip intro";
    const enterLabel = enter && enter.querySelector(".portal-enter-label");
    if (enterLabel) enterLabel.textContent = isTR ? "Stüdyoya gir" : "Enter the studio";
    intro.setAttribute("aria-label", isTR ? "Mode Digital Studio'ya hoş geldiniz" : "Welcome to Mode Digital Studio");

    if (seen || reduce) {
      intro.remove();
      return;
    }

    let closed = false;
    let entered = false;
    let endTimer = 0;
    let watch = 0;
    const hardClose = (mark) => {
      if (closed) return;
      closed = true;
      window.clearTimeout(endTimer);
      window.clearInterval(watch);
      if (mark) { try { localStorage.setItem(seenKey, "1"); } catch (e) {} }
      try { video.pause(); } catch (e) {}
      intro.classList.remove("is-active", "portal-ready", "portal-entering", "portal-zoom", "portal-flash", "portal-opening");
      intro.classList.add("is-leaving");
      document.body.classList.remove("intro-playing", "intro-pending");
      window.setTimeout(() => { if (intro && intro.parentNode) intro.remove(); }, 650);
    };

    const show = () => {
      intro.classList.add("is-active");
      intro.setAttribute("aria-hidden", "false");
      document.body.classList.add("intro-playing", "intro-pending");
    };

    const showPortal = () => {
      if (closed) return;
      if (intro.classList.contains("portal-opening") || intro.classList.contains("portal-ready")) return;
      window.clearTimeout(endTimer);
      window.clearInterval(watch);
      if (bar) bar.style.setProperty("--intro-p", "1");
      // 1) fade the host/video away to black (man disappears)
      intro.classList.add("portal-opening");
      try { video.pause(); } catch (e) {}
      video.setAttribute("aria-hidden", "true");
      // force-hide quickly so the man vanishes on black
      window.setTimeout(() => { video.style.opacity = "0"; }, 60);
      // 2) open the portal after the fade-to-black moment
      window.setTimeout(() => {
        if (closed) return;
        intro.classList.add("portal-ready");
        // fully hide video frame
        try { video.removeAttribute("src"); video.load(); } catch (e) {}
        video.style.display = "none";
        if (enter) {
          try { enter.focus({ preventScroll: true }); } catch (e) {}
        }
      }, 900);
    };

    const enterPortal = () => {
      if (closed || entered) return;
      if (!intro.classList.contains("portal-ready")) {
        // if triggered early, reveal portal first, then enter
        showPortal();
        window.setTimeout(() => enterPortal(), 1100);
        return;
      }
      entered = true;
      try { localStorage.setItem(seenKey, "1"); } catch (e) {}
      intro.classList.add("portal-entering");

      // charge up (portal flares), then dive into the portal (camera-in feeling)
      window.setTimeout(() => { intro.classList.add("portal-zoom"); }, 320);
      // bright flash at the moment of passing through
      window.setTimeout(() => { intro.classList.add("portal-flash"); }, 1050);
      // reveal the site behind the light
      window.setTimeout(() => { hardClose(true); }, 1580);
    };

    // progress
    const schedulePortal = () => {
      const dur = video.duration;
      if (!dur || !isFinite(dur)) return;
      const ms = Math.max(0, (dur - 0.6) - video.currentTime) * 1000;
      window.clearTimeout(endTimer);
      endTimer = window.setTimeout(() => { showPortal(); }, ms);
    };
    const syncProgress = () => {
      if (closed) return;
      const dur = video.duration;
      if (!dur || !isFinite(dur)) return;
      const p = Math.min(1, Math.max(0, video.currentTime / dur));
      if (bar) bar.style.setProperty("--intro-p", String(p));
      // reveal portal at the very end for the "portal opens" moment
      if (p > 0.955 || (dur - video.currentTime) < 0.7 || video.ended) showPortal();
    };
    video.addEventListener("timeupdate", syncProgress);
    video.addEventListener("loadedmetadata", () => { syncProgress(); schedulePortal(); });
    video.addEventListener("durationchange", schedulePortal);
    video.addEventListener("seeked", () => { syncProgress(); schedulePortal(); });
    video.addEventListener("playing", schedulePortal);
    video.addEventListener("ended", () => { showPortal(); });
    watch = window.setInterval(() => {
      if (closed) { window.clearInterval(watch); return; }
      syncProgress();
      if (video.ended) showPortal();
    }, 200);
    video.addEventListener("error", () => {
      if (closed || intro.classList.contains("portal-opening") || intro.classList.contains("portal-entering")) return;
      hardClose(false);
    });

    if (skip) skip.addEventListener("click", () => hardClose(true));
    if (enter) enter.addEventListener("click", enterPortal);
    const portal = document.getElementById("intro-portal");
    if (portal) portal.addEventListener("click", enterPortal);
    intro.addEventListener("click", (e) => {
      if (e.target.closest("#intro-skip") || e.target.closest("#portal-enter") || e.target.closest("#intro-portal")) return;
      if (intro.classList.contains("portal-ready")) enterPortal();
    });
    window.addEventListener("keydown", (e) => {
      if (closed) return;
      if (e.key === "Escape") { hardClose(true); return; }
      if ((e.key === "Enter" || e.key === " ") && intro.classList.contains("portal-ready")) {
        e.preventDefault();
        enterPortal();
      }
    });

    // start
    const src = video.getAttribute("data-src");
    if (src) video.src = src;
    video.load();
    show();

    const p = video.play();
    if (p && typeof p.then === "function") {
      p.catch(() => {
        // autoplay blocked: show portal so user can enter manually
        showPortal();
      });
    }

    // safety: if video hangs, don't block forever
    window.setTimeout(() => {
      if (!closed && video.readyState < 2) showPortal();
    }, 4500);
  }
  /* ---------- init ---------- */
  initIntro();
  render();
  onScroll();

  /* smooth anchor offset for browsers without scroll-margin support */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    const target = id && document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    state.menu = false;
    document.body.classList.remove("menu-open");
    try {
      history.replaceState(null, "", "#" + id);
    } catch (err) {}
  });
})();
