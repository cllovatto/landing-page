(() => {
  "use strict";

  // Email, photo, LinkedIn and CV paths live in config.js (shared with cv.html)
  const CONFIG = window.SITE;

  /* ------------------------------------------------------------------------
     Interface copy
     ------------------------------------------------------------------------ */
  const UI = {
    en: {
      locale: "en-US",
      title: "Clayton Lovatto — Senior DevOps Engineer",
      description:
        "Senior DevOps Engineer with 25+ years in software engineering: Kubernetes, CI/CD, cloud, security and reliability for enterprise web products.",
      skip: "Skip to content",
      nav: { skills: "Skills", experience: "Experience", education: "Education", contact: "Contact" },
      role: "Senior DevOps Engineer",
      facts: {
        location: "Campinas/SP, Brazil",
        work: "Remote / Hybrid",
        languages: "English (C1/C2) · Portuguese (native)",
      },
      cv: "Download resume",
      emailMe: "Email me",
      copyEmail: "Copy email",
      copied: "Copied",
      copyFailed: "Press ⌘C / Ctrl+C",
      linkedin: "LinkedIn",
      whatsappOnly: "(WhatsApp only)",
      whatsappGreeting: "Hi Clayton, I found your page at clayton.lovatto.dev.",
      experience: {
        title: "Experience",
        present: "Present",
      },
      skills: {
        title: "Skills matrix",
        lede: "What I work with, grouped by area.",
        filter: "Filter by depth",
        filterGroup: "Filter skills",
        search: "Search skills",
        noMatch: (q) => `No skills match “${q}”.`,
        clear: "Show all",
        showLevel: (level) => `Show only ${level.toLowerCase()} skills`,
        levels: { 2: "Working knowledge", 1: "Surface knowledge" },
        count: (n, total, plural) => `Showing ${n} of ${total} ${plural === "one" ? "skill" : "skills"}`,
      },
      education: { title: "Education" },
      contact: {
        title: "Let’s talk",
        lede: "The quickest way to reach me is email, WhatsApp or LinkedIn.",
      },
      footer: { top: "Back to top" },
      switchLang: "Switch to Portuguese (Brazil)",
      theme: { toLight: "Switch to light mode", toDark: "Switch to dark mode" },
    },
    pt: {
      locale: "pt-BR",
      title: "Clayton Lovatto — Engenheiro DevOps Sênior",
      description:
        "Engenheiro DevOps Sênior com mais de 25 anos em engenharia de software: Kubernetes, CI/CD, cloud, segurança e confiabilidade para produtos web corporativos.",
      skip: "Pular para o conteúdo",
      nav: { skills: "Habilidades", experience: "Experiência", education: "Formação", contact: "Contato" },
      role: "Engenheiro DevOps Sênior",
      facts: {
        location: "Campinas/SP, Brasil",
        work: "Remoto / Híbrido",
        languages: "Inglês (C1/C2) · Português (nativo)",
      },
      cv: "Baixar CV",
      emailMe: "Enviar e-mail",
      copyEmail: "Copiar e-mail",
      copied: "Copiado",
      copyFailed: "Use ⌘C / Ctrl+C",
      linkedin: "LinkedIn",
      whatsappOnly: "(apenas WhatsApp)",
      whatsappGreeting: "Olá, Clayton! Vi sua página clayton.lovatto.dev.",
      experience: {
        title: "Experiência",
        present: "Atual",
      },
      skills: {
        title: "Matriz de habilidades",
        lede: "Com o que trabalho, agrupado por área.",
        filter: "Filtrar por nível",
        filterGroup: "Filtrar habilidades",
        search: "Buscar habilidades",
        noMatch: (q) => `Nenhuma habilidade encontrada para “${q}”.`,
        clear: "Mostrar todas",
        showLevel: (level) => `Mostrar só habilidades de nível ${level.toLowerCase()}`,
        levels: { 2: "Conhecimento prático", 1: "Conhecimento básico" },
        count: (n, total, plural) => `Exibindo ${n} de ${total} ${plural === "one" ? "habilidade" : "habilidades"}`,
      },
      education: { title: "Formação" },
      contact: {
        title: "Vamos conversar",
        lede: "O jeito mais rápido de falar comigo é por e-mail, WhatsApp ou LinkedIn.",
      },
      footer: { top: "Voltar ao topo" },
      switchLang: "Mudar para inglês",
      theme: { toLight: "Mudar para o modo claro", toDark: "Mudar para o modo escuro" },
    },
  };

  /* ------------------------------------------------------------------------
     Icons (static, trusted markup)
     ------------------------------------------------------------------------ */
  const ICON_PATHS = {
    download: '<path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 20h14"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    external: '<path d="M8 16 16 8m0 0H9.5M16 8v6.5"/>',
    pin: '<path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    laptop: '<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2.5 19h19"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
    chat: '<path d="M12 20a8 8 0 1 0-6.9-4L4 20l4.1-1.1A8 8 0 0 0 12 20Z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/>',
  };
  const icon = (name) => {
    const t = document.createElement("template");
    t.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON_PATHS[name]}</svg>`;
    return t.content.firstChild;
  };

  /* ------------------------------------------------------------------------
     DOM helpers — all data goes in through textContent, never innerHTML
     ------------------------------------------------------------------------ */
  function el(tag, props = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue;
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k === "style") for (const [p, val] of Object.entries(v)) node.style.setProperty(p, val);
      else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? "" : v);
    }
    for (const c of [].concat(children)) if (c != null && c !== false) node.append(c);
    return node;
  }

  /** "**Lead:** rest" → [<strong>Lead:</strong>, " rest"] */
  function rich(text) {
    return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? el("strong", { text: part }) : part));
  }

  const enter = (delay, rise, kind) => ({
    "data-enter": kind || "",
    style: { "--d": `${delay}ms`, ...(rise != null ? { "--rise": `${rise}px` } : {}) },
  });

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  const store = {
    get(key) {
      try { return localStorage.getItem(key); } catch { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch { /* private mode etc. */ }
    },
  };

  function initialLang() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (fromUrl === "en" || fromUrl === "pt") return fromUrl;
    const saved = store.get("lang");
    if (saved === "en" || saved === "pt") return saved;
    const prefs = navigator.languages || [navigator.language || "en"];
    return prefs.some((l) => /^pt\b/i.test(l)) ? "pt" : "en";
  }

  // Optional ?theme=light|dark override (handy for screenshots and sharing a look)
  // A saved theme (or ?theme=) is applied by the inline script in <head>, before first paint.

  const LEVELS = [1, 2]; // surface knowledge, working knowledge
  const state = { lang: initialLang(), level: loadLevelFilter(), query: "", jobsSeen: new Set() };

  /* ------------------------------------------------------------------------
     Formatting
     ------------------------------------------------------------------------ */
  const fmtNumber = (n, t) => new Intl.NumberFormat(t.locale).format(n);

  function fmtMonthYear(month, year, t) {
    const parts = new Intl.DateTimeFormat(t.locale, { month: "short", year: "numeric" })
      .formatToParts(new Date(Date.UTC(year, month - 1, 15)));
    const m = parts.find((p) => p.type === "month").value.replace(/\.$/, "");
    return `${m.charAt(0).toUpperCase()}${m.slice(1)} ${year}`;
  }

  function fmtRange(dates, t) {
    const found = [...dates.matchAll(/(\d{2})\/(\d{4})/g)].map((m) => fmtMonthYear(+m[1], +m[2], t));
    if (found.length === 2) return `${found[0]} – ${found[1]}`;
    if (found.length === 1) return `${found[0]} – ${t.experience.present}`;
    return dates;
  }

  /* ------------------------------------------------------------------------
     Sections
     ------------------------------------------------------------------------ */
  function cvSection(cv, type) {
    return cv.sections.flatMap((s) => s.items).filter((i) => i.type === type);
  }

  function emailActions(t, { primary = false, address = false } = {}) {
    if (!CONFIG.email) return [];
    const live = el("span", { class: "visually-hidden", "aria-live": "polite" });
    const copy = el("button", { type: "button", class: "btn" }, [
      el("span", { class: "btn-label" }, [icon("copy"), el("span", { text: t.copyEmail })]),
      live,
    ]);
    let timer;
    const swap = (iconName, text) => {
      const label = copy.querySelector(".btn-label");
      copy.setAttribute("data-swapping", "");
      setTimeout(() => {
        label.replaceChildren(icon(iconName), el("span", { text }));
        live.textContent = text === t.copyEmail ? "" : text;
        copy.removeAttribute("data-swapping");
      }, 120);
    };
    copy.addEventListener("click", async () => {
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(CONFIG.email);
        swap("check", t.copied);
      } catch {
        swap("copy", t.copyFailed);
      }
      timer = setTimeout(() => swap("copy", t.copyEmail), 1800);
    });
    return [
      el("a", { class: primary ? "btn btn-primary" : "btn", href: `mailto:${CONFIG.email}` }, [icon("mail"), address ? CONFIG.email : t.emailMe]),
      copy,
    ];
  }

  function renderHero(cv, t) {
    const avatar = el("div", { class: "avatar", ...enter(0, null, "fade") }, [
      el("span", { class: "avatar-initials", "aria-hidden": "true", text: "CL" }),
    ]);
    if (CONFIG.photo) {
      const img = el("img", {
        src: CONFIG.photo,
        alt: "Clayton Lovatto",
        width: 176,
        height: 176,
        decoding: "async",
      });
      img.addEventListener("error", () => img.remove(), { once: true });
      avatar.append(img);
    }

    const summary = cvSection(cv, "text")[0]?.text || "";

    return el("section", { class: "hero container", "aria-labelledby": "hero-title" }, [
      // Photo and name side by side
      el("div", { class: "hero-id" }, [avatar, el("h1", { id: "hero-title", text: cv.header.name, ...enter(0, 14) })]),
      el("p", { class: "hero-role", text: t.role, ...enter(100, 10) }),
      el("p", { class: "hero-summary", text: glue(summary), ...enter(170, 6) }),
      el("div", { class: "hero-actions", ...enter(220, 4) }, [
        el("a", { class: "btn btn-primary", href: CONFIG.cv[state.lang], download: "" }, [icon("download"), t.cv]),
        ...emailActions(t),
        el("a", { class: "btn", href: CONFIG.linkedin, target: "_blank", rel: "noopener" }, [t.linkedin, icon("external")]),
      ]),
      el("ul", { class: "facts", ...enter(260, null, "fade") }, [
        el("li", {}, [icon("pin"), t.facts.location]),
        el("li", {}, [icon("laptop"), t.facts.work]),
        el("li", {}, [icon("globe"), t.facts.languages]),
      ]),
    ]);
  }

  /** Keep one-letter words ("I", "a", "e", "o", "à") on the line of the word after
      them, so no line of prose ends on a stranded "I"; and keep number ranges
      ("5–6") whole rather than breaking after the dash. */
  const glue = (text) =>
    text.replace(/(?<=^|\s)(\S) /gu, "$1\u00A0").replace(/(\d)–(\d)/gu, "$1–\u2060$2");

  function sectionHead(id, title, lede) {
    return el("div", { class: "section-head" }, [el("h2", { id, text: title }), lede && el("p", { text: glue(lede) })]);
  }

  /* Each period is its own card on the timeline rail. A card swipes in from the
     right as it scrolls into view (once), its date fades in and the node on the
     rail pops in just after. Cards already seen stay put across re-renders. */
  function renderExperience(cv, t) {
    const jobs = cvSection(cv, "job");
    const items = jobs.map((job, i) =>
      el("li", { class: job.bullets?.length ? "job" : "job is-compact", "data-index": String(i) }, [
        el("p", { class: "job-when" }, [el("span", { class: "job-company", text: job.company }), fmtRange(job.dates, t)]),
        el("div", { class: "job-card" }, [
          el("h3", { text: job.title }),
          el("p", { class: "job-intro", text: job.intro }),
          job.bullets?.length ? el("ul", { class: "job-bullets" }, job.bullets.map((b) => el("li", {}, rich(b)))) : null,
        ]),
      ])
    );
    const list = el("ol", { class: "jobs" }, items);

    const motion = !reduceMotion.matches && "IntersectionObserver" in window;
    if (motion && items.some((_, i) => !state.jobsSeen.has(i))) {
      list.setAttribute("data-pending", "");
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            e.target.classList.add("is-in");
            state.jobsSeen.add(+e.target.dataset.index);
            io.unobserve(e.target);
          }
        },
        { rootMargin: "0px 0px -10% 0px" }
      );
      items.forEach((item, i) => (state.jobsSeen.has(i) ? item.classList.add("is-in") : io.observe(item)));
    }

    return el("section", { class: "section container", id: "experience", "aria-labelledby": "experience-title" }, [
      sectionHead("experience-title", t.experience.title, t.experience.lede),
      list,
    ]);
  }

  /* Skills matrix ------------------------------------------------------------ */
  function meter(level, t) {
    return el(
      "span",
      { class: "meter", role: "img", "aria-label": t.skills.levels[level], title: t.skills.levels[level] },
      dots(level)
    );
  }

  const dots = (level) => LEVELS.map((i) => el("i", { class: i <= level ? "" : "off" }));

  // The chosen depth survives reloads, like the PRS filter; null shows everything
  function loadLevelFilter() {
    const saved = Number(store.get("skills.level"));
    return LEVELS.includes(saved) ? saved : null;
  }

  /* Cards arrive like the PRS summary: fade up 8px, staggered by column so the
     grid resolves left to right (a card lower in a column starts with the top
     one). Played once when the matrix first scrolls into view, then on every
     filter change, so rows dropping out read as a re-sort rather than a jump. */
  function playCards(areas) {
    if (reduceMotion.matches || typeof Element.prototype.animate !== "function") return;
    const shown = areas.filter((a) => !a.hidden);
    const columns = [...new Set(shown.map((a) => a.offsetLeft))].sort((a, b) => a - b);
    for (const area of shown) {
      for (const running of area.getAnimations()) running.cancel();
      area.animate(
        [
          { opacity: 0, transform: "translateY(8px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 300, easing: "cubic-bezier(0.23, 1, 0.32, 1)", delay: columns.indexOf(area.offsetLeft) * 70, fill: "backwards" }
      );
    }
  }

  /** Case- and accent-insensitive form used for search: "Segurança" → "seguranca" */
  const fold = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

  /** Fill `node` with `text`, wrapping every occurrence of the folded query in <mark>. */
  function highlight(node, text, q) {
    if (!q) return node.replaceChildren(text);
    // Fold one character at a time so offsets in the folded string map back to the original
    let folded = "";
    const origin = [];
    for (let i = 0; i < text.length; i++) {
      const f = fold(text[i]);
      folded += f;
      for (let k = 0; k < f.length; k++) origin.push(i);
    }
    const parts = [];
    let from = 0;
    for (let at = folded.indexOf(q); at !== -1; at = folded.indexOf(q, at + q.length)) {
      const start = origin[at];
      const end = origin[at + q.length - 1] + 1;
      if (start > from) parts.push(text.slice(from, start));
      parts.push(el("mark", { text: text.slice(start, end) }));
      from = end;
    }
    parts.push(text.slice(from));
    node.replaceChildren(...parts);
  }

  function renderSkills(t) {
    let n = 0;
    const rows = [];

    // Search looks at the skill in both languages and at its area's title
    const skillRow = (areaTitle) => ([name, level, ptName]) => {
      n += 1;
      const label = state.lang === "pt" && ptName ? ptName : name;
      const nameEl = el("span", { class: "skill-name", text: label });
      const row = el("li", { class: "skill", "data-level": String(level) }, [
        meter(level, t),
        el("span", { class: "skill-num", "aria-hidden": "true", text: String(n) }),
        nameEl,
      ]);
      rows.push({ row, nameEl, label, level, hay: fold([name, ptName || "", areaTitle.en, areaTitle.pt].join("\n")) });
      return row;
    };

    const areas = window.SKILLS.map((area, ai) => {
      const titleId = `area-${ai}`;
      return el("section", { class: "area", "aria-labelledby": titleId }, [
        el("h3", { id: titleId, text: area.title[state.lang] }),
        el("ul", {}, area.skills.map(skillRow(area.title))),
      ]);
    });

    const total = rows.length;
    const plural = new Intl.PluralRules(t.locale);
    const count = el("span", { class: "filters-count", "aria-live": "polite" });
    const clear = el("button", {
      type: "button",
      class: "filters-clear",
      text: t.skills.clear,
      onclick: () => {
        state.level = null;
        apply(true);
      },
    });

    // One chip per depth, carrying its own dots: the chips are the legend
    const chips = LEVELS.map((level) =>
      el(
        "button",
        {
          type: "button",
          class: "chip",
          "data-level": String(level),
          onclick: () => {
            // Exclusive: one depth at a time; pressing the chosen one again shows all
            state.level = state.level === level ? null : level;
            apply(true);
          },
        },
        [el("span", { class: "meter", "aria-hidden": "true" }, dots(level)), t.skills.levels[level]]
      )
    );

    const empty = el("p", { class: "matrix-empty", hidden: true });

    // Narrows as you type; Esc clears. No card animation here: typing is too
    // frequent an interaction to replay motion on every keystroke.
    const search = el("input", {
      type: "search",
      placeholder: t.skills.search,
      "aria-label": t.skills.search,
      autocomplete: "off",
      spellcheck: "false",
      enterkeyhint: "search",
      value: state.query,
      oninput: () => {
        state.query = search.value;
        apply();
      },
      onkeydown: (e) => {
        if (e.key !== "Escape" || !search.value) return;
        e.preventDefault();
        search.value = state.query = "";
        apply();
      },
    });

    // Rows of other depths, or not matching the search, are hidden, as in PRS,
    // and an area with nothing left goes with them. Numbers stay put.
    function apply(animate = false) {
      const q = fold(state.query.trim());
      let shown = 0;
      for (const r of rows) {
        const match = (state.level === null || state.level === r.level) && (!q || r.hay.includes(q));
        r.row.hidden = !match;
        if (match) shown += 1;
        highlight(r.nameEl, r.label, match ? q : "");
      }
      empty.hidden = shown > 0;
      if (!shown) empty.textContent = t.skills.noMatch(state.query.trim());
      for (const area of areas) area.hidden = !area.querySelector(".skill:not([hidden])");
      for (const chip of chips) {
        // Every depth on screen reads as chosen: all three with nothing filtered
        const chosen = state.level === +chip.dataset.level;
        chip.setAttribute("aria-pressed", String(state.level === null || chosen));
        chip.title = chosen ? t.skills.clear : t.skills.showLevel(t.skills.levels[chip.dataset.level]);
      }
      clear.hidden = state.level === null;
      count.textContent = t.skills.count(fmtNumber(shown, t), fmtNumber(total, t), plural.select(total));
      store.set("skills.level", state.level === null ? "" : String(state.level));
      if (animate && state.skillsSeen) playCards(areas);
    }

    apply();

    // First arrival: hold the cards back until the matrix scrolls into view
    const matrix = el("div", { class: "matrix" }, areas);
    if (!state.skillsSeen && !reduceMotion.matches && "IntersectionObserver" in window) {
      matrix.setAttribute("data-pending", "");
      const io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io.disconnect();
          state.skillsSeen = true;
          matrix.removeAttribute("data-pending");
          playCards(areas);
        },
        { rootMargin: "0px 0px -10% 0px" }
      );
      requestAnimationFrame(() => io.observe(matrix));
    } else {
      state.skillsSeen = true;
    }

    return el("section", { class: "section container", id: "skills", "aria-labelledby": "skills-title" }, [
      sectionHead("skills-title", t.skills.title, t.skills.lede),
      el("div", { class: "filters", role: "group", "aria-label": t.skills.filterGroup }, [
        el("label", { class: "filters-search" }, [icon("search"), search]),
        el("span", { class: "filters-label", text: `${t.skills.filter}:` }),
        ...chips,
        clear,
        count,
      ]),
      matrix,
      empty,
    ]);
  }

  const SVG_NS = "http://www.w3.org/2000/svg";

  function renderEducation(cv, t) {
    const items = cvSection(cv, "text")
      .slice(1)
      .map((i) => i.text.split(/\s+[–-]\s+/))
      .filter((p) => p.length >= 3)
      .sort((a, b) => +b[2] - +a[2]);
    return el("section", { class: "section container", id: "education", "aria-labelledby": "education-title" }, [
      sectionHead("education-title", t.education.title),
      el(
        "ul",
        { class: "edu" },
        items.map(([title, school, year]) =>
          el("li", {}, [
            el("p", { class: "edu-year", text: year }),
            el("p", { class: "edu-title", text: title }),
            el("p", { class: "edu-school", text: school }),
          ])
        )
      ),
    ]);
  }

  function renderContact(t) {
    return el("div", { class: "container" }, [
      el("section", { class: "contact", id: "contact", "aria-labelledby": "contact-title" }, [
        el("h2", { id: "contact-title", text: t.contact.title }),
        el("p", { text: glue(t.contact.lede) }),
        el("div", { class: "hero-actions" }, [
          ...emailActions(t, { primary: true, address: true }),
          CONFIG.phone &&
            el(
              "a",
              {
                class: "btn",
                href: `https://wa.me/${CONFIG.phone.replace(/\D/g, "")}?text=${encodeURIComponent(t.whatsappGreeting)}`,
                target: "_blank",
                rel: "noopener",
              },
              [icon("chat"), CONFIG.phone, el("span", { class: "btn-sub", text: t.whatsappOnly })]
            ),
          el("a", { class: CONFIG.email ? "btn" : "btn btn-primary", href: CONFIG.linkedin, target: "_blank", rel: "noopener" }, [t.linkedin, icon("external")]),
          el("a", { class: "btn", href: CONFIG.cv[state.lang], download: "" }, [icon("download"), t.cv]),
        ]),
      ]),
    ]);
  }

  /* ------------------------------------------------------------------------
     Background line art — after ~/git/clayton/psi-site: fine accent lines that
     draw in once when their section first shows, then sway slowly; scrolling
     adds a little "wind". A mask cuts soft holes around loose text so a line
     never runs through words. Cards are opaque and simply sit on top.
     ------------------------------------------------------------------------ */
  // [shape, …geometry, soft?, sway variant] in a 1440×900 box
  const LINE_ART = {
    hero: {
      fit: "slice",
      items: [
        ["circle", 1185, 330, 300, true, "b"],
        ["circle", 1185, 330, 372, false, ""],
        ["path", "M-60 770 C 300 650 560 870 880 750 S 1300 630 1500 710", true, "c"],
      ],
    },
    experience: {
      fit: "none",
      items: [
        ["path", "M-85 145 C 230 15 535 272 810 148 S 1240 40 1525 130", false, ""],
        ["path", "M-85 207 C 250 78 550 330 830 207 S 1260 100 1525 190", true, "b"],
      ],
    },
    skills: {
      fit: "slice",
      items: [
        ["path", "M-60 140 C 260 40 520 260 820 150 S 1260 40 1500 120", false, ""],
        ["path", "M-60 200 C 280 100 540 320 840 210 S 1270 100 1500 180", true, "b"],
        ["circle", 1320, 760, 210, true, "c"],
      ],
    },
    education: {
      fit: "none",
      items: [
        ["path", "M-85 158 C 275 38 490 240 785 144 S 1230 31 1525 142", false, ""],
        ["path", "M-85 222 C 285 100 515 305 805 206 S 1250 92 1525 203", true, "c"],
      ],
    },
    contact: {
      fit: "slice",
      edge: "bottom",
      items: [
        ["path", "M-60 300 C 240 160 480 420 760 280 S 1220 120 1500 260", false, ""],
        ["path", "M-60 370 C 280 240 520 490 800 350 S 1240 200 1500 330", true, "b"],
        ["circle", 180, 760, 200, true, "c"],
      ],
    },
  };
  const LINE_HOSTS = [
    ["hero", () => document.querySelector(".hero")],
    ["experience", () => document.getElementById("experience")],
    ["skills", () => document.getElementById("skills")],
    ["education", () => document.getElementById("education")],
    ["contact", () => document.getElementById("contact")?.parentElement],
  ];
  // Text inside these sits on an opaque surface already: no hole needed
  const OPAQUE = ".area, .job-card, .filters, .contact, .edu li, .btn, .visually-hidden";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let drawings = [];
  let lineObserver = null;

  function svgNode(tag, attrs) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    return node;
  }

  function lineArt({ fit, edge, items }) {
    const svg = svgNode("svg", {
      class: `lines${edge ? ` lines--${edge}` : ""}`,
      viewBox: "0 0 1440 900",
      preserveAspectRatio: fit === "none" ? "none" : "xMidYMid slice",
      "aria-hidden": "true",
      focusable: "false",
    });
    items.forEach((item, i) => {
      const [shape, ...rest] = item;
      const [soft, sway] = rest.slice(-2);
      const g = svgNode("g", { class: sway ? `sway sway--${sway}` : "sway" });
      const common = { pathLength: "1", style: `--i:${i}`, ...(soft ? { class: "soft" } : {}) };
      const node =
        shape === "circle"
          ? svgNode("circle", { cx: rest[0], cy: rest[1], r: rest[2], ...common })
          : svgNode("path", { d: rest[0], ...common, ...(fit === "none" ? { "vector-effect": "non-scaling-stroke" } : {}) });
      g.append(node);
      svg.append(g);
    });
    return svg;
  }

  function buildMask(svg) {
    const box = svg.getBoundingClientRect();
    const w = Math.round(box.width);
    const h = Math.round(box.height);
    if (!w || !h) return;
    const PAD = 10;
    const holes = [];
    const range = document.createRange();
    const walker = document.createTreeWalker(svg.parentElement, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) =>
        n.nodeValue.trim() && !n.parentElement.closest(OPAQUE) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP,
    });
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      range.selectNodeContents(n);
      for (const r of range.getClientRects()) {
        if (!r.width || !r.height) continue;
        const x = r.left - box.left - PAD;
        const y = r.top - box.top - PAD;
        holes.push(`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(r.width + 2 * PAD).toFixed(1)}" height="${(r.height + 2 * PAD).toFixed(1)}" rx="${PAD}"/>`);
      }
    }
    const avatar = svg.parentElement.querySelector(".avatar")?.getBoundingClientRect();
    if (avatar) {
      holes.push(`<circle cx="${(avatar.left - box.left + avatar.width / 2).toFixed(1)}" cy="${(avatar.top - box.top + avatar.height / 2).toFixed(1)}" r="${(avatar.width / 2 + PAD).toFixed(1)}"/>`);
    }
    const mask =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
      `<defs><filter id="f" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="6"/></filter>` +
      `<mask id="m"><rect width="${w}" height="${h}" fill="#fff"/><g fill="#000" filter="url(#f)">${holes.join("")}</g></mask></defs>` +
      `<rect width="${w}" height="${h}" mask="url(#m)"/></svg>`;
    const url = `url("data:image/svg+xml,${encodeURIComponent(mask)}")`;
    svg.style.maskImage = svg.style.webkitMaskImage = url;
    svg.style.maskSize = svg.style.webkitMaskSize = "100% 100%";
    svg.style.maskRepeat = svg.style.webkitMaskRepeat = "no-repeat";
  }

  let maskTimer = 0;
  function scheduleMasks(delay = 120) {
    clearTimeout(maskTimer);
    maskTimer = setTimeout(() => drawings.forEach(buildMask), delay);
  }

  let windFrame = 0;
  function updateWind() {
    windFrame = 0;
    for (const d of drawings) {
      const { top, bottom, height } = d.getBoundingClientRect();
      if (bottom < 0 || top > window.innerHeight) continue;
      const position = (window.innerHeight - 2 * top - height) / (window.innerHeight + height);
      d.style.setProperty("--wind-x", `${(position * 72).toFixed(1)}px`);
      d.style.setProperty("--wind-y", `${(Math.sin((position * Math.PI) / 2) * 30).toFixed(1)}px`);
    }
  }
  function scheduleWind() {
    if (!reduceMotion.matches && !windFrame) windFrame = requestAnimationFrame(updateWind);
  }

  function decorate() {
    lineObserver?.disconnect();
    drawings = [];
    for (const [key, find] of LINE_HOSTS) {
      const host = find();
      if (!host) continue;
      const svg = lineArt(LINE_ART[key]);
      host.classList.add("has-lines");
      host.prepend(svg);
      drawings.push(svg);
    }
    // After a language switch everything is already on screen: no second draw-in
    if (document.documentElement.classList.contains("no-enter") || !("IntersectionObserver" in window)) {
      drawings.forEach((d) => d.classList.add("drawn"));
    } else {
      lineObserver = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            e.target.classList.add("drawn");
            lineObserver.unobserve(e.target);
          }
        },
        { threshold: 0.12 }
      );
      drawings.forEach((d) => lineObserver.observe(d));
    }
    scheduleWind();
    scheduleMasks();
    scheduleMasks(900); // again once the hero entrance has settled
  }

  window.addEventListener("resize", () => {
    scheduleWind();
    scheduleMasks();
  });
  reduceMotion.addEventListener?.("change", scheduleWind);
  document.fonts?.ready.then(() => scheduleMasks());

  /* ------------------------------------------------------------------------
     Shell
     ------------------------------------------------------------------------ */
  function render() {
    const t = UI[state.lang];
    const cv = window.CV[state.lang];

    document.documentElement.lang = state.lang === "pt" ? "pt-BR" : "en";
    document.title = t.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.description);
    document.querySelector(".skip-link").textContent = t.skip;

    document.getElementById("nav").replaceChildren(
      ...Object.entries(t.nav).map(([id, label]) => el("a", { href: `#${id}`, text: label }))
    );
    syncLocaleToggle(t);
    syncThemeToggle();

    document.getElementById("app").replaceChildren(
      renderHero(cv, t),
      renderSkills(t),
      renderExperience(cv, t),
      renderEducation(cv, t),
      renderContact(t)
    );

    document.getElementById("footer").replaceChildren(
      el("span", { text: `© ${new Date().getFullYear()} Clayton Lovatto · ${t.facts.location}` })
    );
    toTop.title = t.footer.top;
    toTop.setAttribute("aria-label", t.footer.top);
    decorate();
  }

  /* ------------------------------------------------------------------------
     Language and theme toggles — after PRS: one round button each, every state
     drawn at once; the one on show sits upright, the others are faded and spun
     out, so a press turns one into the other.
     ------------------------------------------------------------------------ */
  const localeToggle = document.getElementById("locale-toggle");
  const themeToggle = document.getElementById("theme-toggle");
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const THEME_COLOR = { light: "#f9f9f7", dark: "#0d0d0d" };

  function syncLocaleToggle(t) {
    for (const code of localeToggle.querySelectorAll(".locale-code")) {
      const shown = code.dataset.lang === state.lang;
      code.classList.toggle("is-shown", shown);
      shown ? code.removeAttribute("aria-hidden") : code.setAttribute("aria-hidden", "true");
    }
    localeToggle.title = t.switchLang;
    localeToggle.setAttribute("aria-label", t.switchLang);
  }

  const currentTheme = () => document.documentElement.dataset.theme || (darkQuery.matches ? "dark" : "light");

  function syncThemeToggle() {
    const t = UI[state.lang];
    const dark = currentTheme() === "dark";
    themeToggle.querySelector(".theme-icon").classList.toggle("is-dark", dark);
    themeToggle.setAttribute("aria-pressed", String(dark));
    themeToggle.title = dark ? t.theme.toLight : t.theme.toDark;
    themeToggle.setAttribute("aria-label", themeToggle.title);
    // The browser chrome follows the page, not just the system setting
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.content = THEME_COLOR[currentTheme()];
    }
  }

  /* A language switch, like PRS: the content on screen fades out quickly, the
     text is swapped, and the new text settles in with the PRS area entrance
     (fade in from 5px above, 380ms). The code on the button turns at once,
     not after the fade. Reduced motion swaps in place. */
  const swapTargets = ["nav", "app", "footer"].map((id) => document.getElementById(id));
  let switching = null;

  async function switchLanguage() {
    if (switching) return;
    state.lang = state.lang === "en" ? "pt" : "en";
    store.set("lang", state.lang);
    syncLocaleToggle(UI[state.lang]);
    // The hero's choreographed entrance is a once-per-visit moment
    document.documentElement.classList.add("no-enter");
    if (reduceMotion.matches || typeof Element.prototype.animate !== "function") {
      render();
      return;
    }
    switching = Promise.all(
      swapTargets.map(
        (node) =>
          node.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: "cubic-bezier(0.4, 0, 1, 1)", fill: "forwards" })
            .finished
      )
    );
    try {
      await switching;
      render();
      for (const node of swapTargets) {
        for (const running of node.getAnimations()) running.cancel();
        node.animate(
          [
            { opacity: 0, transform: "translateY(-5px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 380, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
        );
      }
    } finally {
      switching = null;
    }
  }

  localeToggle.addEventListener("click", switchLanguage);

  themeToggle.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    store.set("theme", next);
    syncThemeToggle();
  });

  // Until the toggle is pressed the page follows the system, live
  darkQuery.addEventListener?.("change", syncThemeToggle);

  const header = document.querySelector(".site-header");
  const toTop = document.getElementById("to-top");
  const syncScrolled = () => {
    header.toggleAttribute("data-scrolled", window.scrollY > 4);
    toTop.toggleAttribute("data-shown", window.scrollY > 4);
  };
  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        syncScrolled();
        updateWind();
        ticking = false;
      });
    },
    { passive: true }
  );

  render();
  syncScrolled(); // a reload can land mid-page
  // The toggles' first state is set, not animated: transitions switch on after the first frame
  requestAnimationFrame(() => requestAnimationFrame(() => document.querySelector(".toggles").setAttribute("data-ready", "")));
})();
