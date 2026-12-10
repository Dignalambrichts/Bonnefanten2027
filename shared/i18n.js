/* Shared NL/EN layer. No network, no dependencies.
   Every screen calls BF.i18n.init() and marks text with data-i18n="key".
   Content strings live in the JSON files, not in the markup. */

(function () {
  const STORE_KEY = "bf-lang";
  const DEFAULT = "nl";
  let dict = {};
  let lang = DEFAULT;

  function apply(root) {
    (root || document).querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const val = dict[key];
      if (typeof val !== "string") return;
      if (el.dataset.i18nAttr) el.setAttribute(el.dataset.i18nAttr, val);
      else el.textContent = val;
    });
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-lang-btn]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.langBtn === lang));
    });
    document.dispatchEvent(new CustomEvent("bf:lang", { detail: { lang } }));
  }

  async function init(opts) {
    const src = (opts && opts.src) || "../content/ui.json";
    const res = await fetch(src);
    const all = await res.json();
    /* ?lang=en forces a language, handy for setting up a kiosk */
    const forced = new URLSearchParams(location.search).get("lang");
    lang = forced && all[forced] ? forced : (localStorage.getItem(STORE_KEY) || DEFAULT);
    dict = all[lang] || all[DEFAULT];
    window.BF.i18n.dict = dict;
    document.querySelectorAll("[data-lang-btn]").forEach((b) => {
      b.addEventListener("click", () => setLang(b.dataset.langBtn, all));
    });
    apply();
    return lang;
  }

  function setLang(next, all) {
    if (!all || !all[next]) return;
    lang = next;
    dict = all[next];
    window.BF.i18n.dict = dict;
    localStorage.setItem(STORE_KEY, next);
    apply();
  }

  window.BF = window.BF || {};
  window.BF.i18n = {
    init,
    apply,
    get lang() { return lang; },
    get dict() { return dict; },
    set dict(v) { dict = v; },
    /* pick a localized field from a content object: t(item, "title") */
    t(obj, field) {
      if (!obj) return "";
      const bag = obj[lang] || obj[DEFAULT] || {};
      return bag[field] != null ? bag[field] : "";
    },
    get all() { return dict; }
  };
})();
