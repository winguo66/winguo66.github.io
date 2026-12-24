// English / 中文 switch. Loaded synchronously in <head> (see _includes/i18n.liquid).
//
// Body text is written twice, in .lang-en / .lang-zh blocks, and CSS hides one of them.
// Short text from the theme and front matter is swapped here using the window.siteI18n table.
(() => {
  const STORAGE_KEY = "lang";
  const root = document.documentElement;
  const table = window.siteI18n;
  const normalize = (text) => text.replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
  const zh = new Map(Object.entries(table.zh).map(([en, value]) => [normalize(en), value]));

  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const DATE = /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* (\d{1,2}), (\d{4})/g;
  // Text with a date or number in it, only looked for in these theme-generated places.
  const PATTERN_SCOPE = ".post-meta, .news th, .archive th, .cv .badge, footer";
  const translatePatterns = (text) =>
    text
      .replace(DATE, (_, month, day, year) => `${year}年${MONTHS.indexOf(month) + 1}月${Number(day)}日`)
      .replace(/Created on /, "发布于 ")
      .replace(/last updated on /, "最后更新于 ")
      .replace(/(\d+) min read/, "阅读约 $1 分钟")
      .replace(/(\d{4}) - Present/, "$1 - 至今")
      .replace(/© Copyright (\d{4}) (.+?)\./, "© $1 $2 版权所有。");

  // Never touch hand-written article text, code, or the toggle itself.
  const SKIP = "script, style, pre, code, .lang-en, .lang-zh, #markdown-content, #lang-toggle, .toc-link";
  const ATTRIBUTES = ["title", "aria-label", "placeholder"];

  let lang = "en";
  try {
    if (localStorage.getItem(STORAGE_KEY) === "zh") lang = "zh";
  } catch {
    // Storage blocked: the switch still works, it just isn't remembered.
  }

  const translate = (text, usePatterns) => {
    const clean = normalize(text);
    if (!clean) return text;
    const exact = zh.get(clean);
    if (exact === undefined) return usePatterns ? translatePatterns(text) : text;
    return text.match(/^\s*/)[0] + exact + text.match(/\s*$/)[0];
  };

  // Remember the English original of everything we change, so switching back is exact.
  const originals = new WeakMap();
  const swap = (owner, key, current, usePatterns, write) => {
    let saved = originals.get(owner);
    if (!saved) originals.set(owner, (saved = {}));
    if (!saved[key] || (current !== saved[key].en && current !== saved[key].zh)) {
      saved[key] = { en: current, zh: translate(current, usePatterns) };
    }
    if (current !== saved[key][lang]) write(saved[key][lang]);
  };

  const applyTo = (node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const parent = node.parentElement;
      if (!parent || parent.closest(SKIP)) return;
      swap(node, "text", node.data, !!parent.closest(PATTERN_SCOPE), (value) => (node.data = value));
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || node.closest(SKIP)) return;
    ATTRIBUTES.forEach((name) => {
      if (node.hasAttribute(name)) swap(node, name, node.getAttribute(name), false, (value) => node.setAttribute(name, value));
    });
    node.childNodes.forEach(applyTo);
  };

  const applyTitle = () => {
    swap(document, "title", document.title, false, (value) => (document.title = value));
  };
  // "projects | Win Guo": translate the part before the site name.
  const titleParts = document.title.split(" | ");
  if (titleParts.length > 1) {
    const page = titleParts[0];
    if (zh.has(normalize(page))) zh.set(normalize(document.title), [translate(page), ...titleParts.slice(1)].join(" | "));
  }

  const applyToggle = () => {
    const button = document.getElementById("lang-toggle");
    if (!button) return;
    const toZh = lang === "en";
    const label = toZh ? "中文" : "EN";
    // Only write on a real change: the observer below also calls this, and would trigger itself.
    if (button.textContent === label) return;
    button.textContent = label;
    button.lang = toZh ? "zh-CN" : "en";
    button.title = toZh ? "切换到中文" : "Switch to English";
    button.setAttribute("aria-label", button.title);
  };

  // The CV sidebar is built from the headings, so copy their text again after a switch.
  const applyToc = () => {
    document.querySelectorAll("#toc-sidebar .toc-link").forEach((link) => {
      const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (heading) link.textContent = heading.textContent.trim();
    });
  };

  const applySearch = () => {
    const search = document.querySelector("ninja-keys");
    if (!search || !Array.isArray(search.data)) return;
    // The key hints ("to select", ...) sit in nested shadow roots that the body walk cannot reach.
    const hints = (scope) => {
      scope.querySelectorAll("*").forEach((element) => {
        if (element.classList.contains("help")) element.childNodes.forEach(applyTo);
        if (element.shadowRoot) hints(element.shadowRoot);
      });
    };
    if (search.shadowRoot) hints(search.shadowRoot);
    search.data = search.data.map((item) => {
      const en = item.en || { title: item.title, description: item.description, section: item.section };
      const news = table.news[item.id];
      const pick = (text) => (text && lang === "zh" ? translate(text, false) : text);
      return {
        ...item,
        en,
        title: news ? news[lang] : pick(en.title),
        description: pick(en.description),
        section: pick(en.section),
      };
    });
  };

  const apply = () => {
    root.lang = lang === "zh" ? "zh-CN" : "en";
    root.dataset.lang = lang;
    applyTitle();
    if (!document.body) return;
    applyTo(document.body);
    applyToggle();
    applyToc();
    applySearch();
  };

  apply();

  // Translate elements as the parser adds them, before they are painted.
  new MutationObserver((records) => {
    if (lang === "en") return;
    records.forEach((record) => {
      record.addedNodes.forEach((node) => {
        if (node.isConnected) applyTo(node);
      });
    });
    if (document.readyState === "loading") applyToggle();
  }).observe(root, { childList: true, subtree: true });

  document.addEventListener("DOMContentLoaded", () => {
    // The theme derives heading ids from their text and drops non-Latin letters, which would leave
    // Chinese headings without one. Set the same ids from the English text first.
    if (document.getElementById("toc-sidebar")) {
      document.querySelectorAll('[role="main"] :is(h2, h3):not([id])').forEach((heading) => {
        const saved = heading.firstChild && originals.get(heading.firstChild);
        const text = saved?.text ? saved.text.en : heading.textContent;
        heading.id = text
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "");
      });
    }
    apply();
    document.getElementById("lang-toggle")?.addEventListener("click", () => {
      lang = lang === "en" ? "zh" : "en";
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // See above.
      }
      apply();
    });
  });
})();
