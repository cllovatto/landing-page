/* Renders window.CV[lang] as a print-ready CV. ?lang=en|pt */
(() => {
  "use strict";

  const lang = new URLSearchParams(location.search).get("lang") === "pt" ? "pt" : "en";
  const L = {
    en: { htmlLang: "en", locale: "en-US", title: "Clayton Lovatto — CV", whatsappOnly: "WhatsApp only" },
    pt: { htmlLang: "pt-BR", locale: "pt-BR", title: "Clayton Lovatto — Currículo", whatsappOnly: "apenas WhatsApp" },
  }[lang];
  const cv = window.CV[lang];
  const site = window.SITE || {};

  function el(tag, cls, children) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    for (const c of [children ?? []].flat(Infinity)) if (c != null && c !== false) node.append(c);
    return node;
  }

  /** "**Lead:** rest" → [<strong>Lead:</strong>, " rest"] */
  const rich = (text) => text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? el("strong", "", part) : part));

  /** "Label: value" → "value" */
  const unlabel = (s) => s.replace(/^[^:]{1,40}:\s*/, "").trim();

  function fmtMonthYear(month, year) {
    const parts = new Intl.DateTimeFormat(L.locale, { month: "short", year: "numeric" })
      .formatToParts(new Date(Date.UTC(year, month - 1, 15)));
    const m = parts.find((p) => p.type === "month").value.replace(/\.$/, "");
    return `${m.charAt(0).toUpperCase()}${m.slice(1)} ${year}`;
  }

  /** "01/2025 – Present" → "Jan 2025 – Present"; words are kept from the source */
  const fmtRange = (dates) => dates.replace(/(\d{2})\/(\d{4})/g, (_, m, y) => fmtMonthYear(+m, +y));

  function link(href, text) {
    const a = el("a", "", text);
    a.href = href;
    return a;
  }

  function header() {
    const [roleLine, ...rest] = cv.header.lines;
    const meta = rest.flatMap((line) => line.split(" | ")).map(unlabel);
    // Two link lines: how to reach me (email, WhatsApp), then where to read more (site, LinkedIn)
    const reach = [];
    if (site.email) reach.push(link(`mailto:${site.email}`, site.email));
    if (site.phone) reach.push(link(`https://wa.me/${site.phone.replace(/\D/g, "")}`, `${site.phone} (${L.whatsappOnly})`));
    const web = cv.header.links.map(([, url]) => link(url, url.replace(/^https?:\/\/(www\.)?/, "")));
    const linkLine = (items) => items.length && el("ul", "meta links", items.map((a) => el("li", "", a)));
    return el("header", "head", [
      el("h1", "name", cv.header.name),
      el("p", "role", unlabel(roleLine)),
      el("ul", "meta", meta.map((m) => el("li", "", m))),
      linkLine(reach),
      linkLine(web),
    ]);
  }

  function job(item) {
    return el("article", item.bullets ? "job" : "job job-short", [
      el("div", "job-head", [
        el("h3", "", [el("span", "job-title", item.title), el("span", "job-company", item.company)]),
        el("span", "dates", fmtRange(item.dates)),
      ]),
      item.intro && el("p", "intro", item.intro),
      item.bullets && el("ul", "bullets", item.bullets.map((b) => el("li", "", rich(b)))),
    ]);
  }

  /** One row per skills-matrix area (skills.js, shared with the site), strongest first */
  function skills() {
    return el(
      "dl",
      "skills",
      (window.SKILLS || []).map((area) =>
        el("div", "skill-row", [
          el("dt", "", area.title[lang]),
          el("dd", "", area.skills.map(([en, , pt]) => (lang === "pt" && pt) || en).join("\u00A0· ")),
        ])
      )
    );
  }

  function education(items) {
    const rows = items
      .map((i) => {
        const parts = i.text.split(" – ");
        const year = /^\d{4}$/.test(parts.at(-1)) ? parts.pop() : "";
        return { degree: parts.shift(), school: parts.join(" – "), year };
      })
      .sort((a, b) => b.year.localeCompare(a.year));
    return el(
      "ul",
      "edu",
      rows.map((r) =>
        el("li", "", [
          el("div", "", [el("span", "edu-degree", r.degree), el("span", "edu-school", r.school)]),
          el("span", "dates", r.year),
        ])
      )
    );
  }

  function section(s) {
    const types = new Set(s.items.map((i) => i.type));
    let body;
    if (types.has("job")) body = s.items.map(job);
    else if (types.has("skills")) body = skills();
    else if (s.items.every((i) => / – \d{4}$/.test(i.text))) body = education(s.items);
    else body = s.items.map((i) => el("p", "summary", rich(i.text)));
    return el("section", "", [el("h2", "", s.title), body]);
  }

  document.documentElement.lang = L.htmlLang;
  document.title = L.title;
  document.getElementById("cv").replaceChildren(header(), ...cv.sections.map(section));
  document.fonts.ready.then(() => (document.documentElement.dataset.ready = "1"));
})();
