"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe2, Loader2, X } from "lucide-react";

export const LANGUAGES = [
  { code: "en", label: "English", native: "English", flag: "us" },
  { code: "id", label: "Indonesian", native: "Bahasa Indonesia", flag: "id" },
  { code: "zh-CN", label: "Mandarin Chinese", native: "中文（简体）", flag: "cn" },
  { code: "es", label: "Spanish", native: "Español", flag: "es" },
  { code: "hi", label: "Hindi", native: "हिन्दी", flag: "in" },
] as const;

type LangCode = (typeof LANGUAGES)[number]["code"];

const STORAGE_KEY = "gdp-lang";
const CACHE_KEY = "gdp-i18n-cache-v1";
const originals = new WeakMap<Text, string>();
const applied = new WeakMap<Text, string>();
const attrOriginals = new WeakMap<Element, Map<string, string>>();
let cache: Record<string, string> | null = null;

function loadCache() {
  if (cache) return cache;
  try {
    cache = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}") as Record<string, string>;
  } catch {
    cache = {};
  }
  return cache;
}

function saveCache() {
  try {
    const entries = Object.entries(loadCache());
    const trimmed = Object.fromEntries(entries.slice(-2500));
    cache = trimmed;
    localStorage.setItem(CACHE_KEY, JSON.stringify(trimmed));
  } catch {
    /* storage full/unavailable: translation still works for this session */
  }
}

const SKIP_SELECTOR =
  "script, style, noscript, textarea, [data-no-translate], .language-ui";

function translatable(value: string) {
  const core = value.trim();
  if (core.length < 2) return false;
  if (!/[A-Za-zÀ-ÿ]/.test(core)) return false;
  if (/^(https?:\/\/|www\.|[\w.+-]+@[\w-]+\.)/.test(core)) return false;
  return true;
}

function collectTextNodes(): Text[] {
  const nodes: Text[] = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || parent.closest(SKIP_SELECTOR)) return NodeFilter.FILTER_REJECT;
      return translatable(node.nodeValue || "")
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT;
    },
  });
  let node: Node | null;
  while ((node = walker.nextNode())) nodes.push(node as Text);
  return nodes;
}

type ChromeTranslator = { translate: (text: string) => Promise<string> };
const chromeTranslators = new Map<string, Promise<ChromeTranslator | null>>();

function chromeTranslator(target: LangCode) {
  if (!chromeTranslators.has(target)) {
    chromeTranslators.set(
      target,
      (async () => {
        const api = (window as unknown as {
          Translator?: {
            availability: (o: object) => Promise<string>;
            create: (o: object) => Promise<ChromeTranslator>;
          };
        }).Translator;
        if (!api) return null;
        const options = { sourceLanguage: "en", targetLanguage: target };
        if ((await api.availability(options)) === "unavailable") return null;
        return api.create(options);
      })().catch(() => null),
    );
  }
  return chromeTranslators.get(target)!;
}

async function fetchTranslation(text: string, target: LangCode): Promise<string> {
  // 1) On-device Chrome Translator when available.
  const local = await chromeTranslator(target);
  if (local) {
    try {
      return await local.translate(text);
    } catch {
      /* fall through */
    }
  }
  // 2) Google Translate web endpoint.
  try {
    const url =
      "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en" +
      `&tl=${encodeURIComponent(target)}&dt=t&q=${encodeURIComponent(text)}`;
    const response = await fetch(url);
    if (response.ok) {
      const data = (await response.json()) as [Array<[string]>];
      const out = data[0].map((part) => part[0]).join("");
      if (out.trim()) return out;
    }
  } catch {
    /* fall through */
  }
  // 3) MyMemory fallback (short strings only; quota-guarded).
  if (text.length <= 450) {
    const pair = target === "zh-CN" ? "zh-CN" : target;
    const response = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${pair}`,
    );
    if (response.ok) {
      const data = (await response.json()) as {
        responseData?: { translatedText?: string };
      };
      const out = data.responseData?.translatedText || "";
      if (out && !/MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(out)) return out;
    }
  }
  throw new Error("translation unavailable");
}

async function translateStrings(strings: string[], target: LangCode) {
  const store = loadCache();
  const missing = strings.filter((s) => !store[`${target}:${s}`]);
  // Batch by lines to keep request count low; fall back per-string on mismatch.
  let batch: string[] = [];
  let size = 0;
  const batches: string[][] = [];
  for (const s of missing) {
    if (size + s.length > 1400 && batch.length) {
      batches.push(batch);
      batch = [];
      size = 0;
    }
    batch.push(s.replace(/\s*\n\s*/g, " "));
    size += s.length + 1;
  }
  if (batch.length) batches.push(batch);

  for (const group of batches) {
    const joined = group.join("\n");
    let lines: string[] | null = null;
    try {
      const out = await fetchTranslation(joined, target);
      const split = out.split("\n");
      if (split.length === group.length) lines = split;
    } catch {
      lines = null;
    }
    if (lines) {
      group.forEach((s, i) => {
        store[`${target}:${s}`] = lines![i].trim() || s;
      });
    } else {
      for (const s of group) {
        try {
          store[`${target}:${s}`] = (await fetchTranslation(s, target)).trim() || s;
        } catch {
          store[`${target}:${s}`] = s; // honest fallback: keep original
        }
      }
    }
  }
  saveCache();
  return store;
}

let applying = false;
let observer: MutationObserver | null = null;
let currentLang: LangCode = "en";
let debounce: ReturnType<typeof setTimeout> | null = null;

async function applyLanguage(target: LangCode): Promise<boolean> {
  currentLang = target;
  document.documentElement.lang = target === "zh-CN" ? "zh-CN" : target;
  const nodes = collectTextNodes();

  if (target === "en") {
    applying = true;
    for (const node of nodes) {
      const original = originals.get(node);
      if (original !== undefined && node.nodeValue !== original) node.nodeValue = original;
    }
    document.querySelectorAll("[placeholder],[title],[aria-label]").forEach((el) => {
      const saved = attrOriginals.get(el);
      saved?.forEach((value, attr) => el.setAttribute(attr, value));
    });
    applying = false;
    return true;
  }

  // Record originals (fresh React-rendered text becomes the new original).
  const cores = new Set<string>();
  for (const node of nodes) {
    const value = node.nodeValue || "";
    if (applied.get(node) !== value) originals.set(node, value);
    const core = (originals.get(node) || value).trim().replace(/\s*\n\s*/g, " ");
    if (translatable(core)) cores.add(core);
  }

  let store: Record<string, string>;
  try {
    store = await translateStrings([...cores], target);
  } catch {
    return false;
  }
  if (currentLang !== target) return true; // superseded by a newer choice

  applying = true;
  let changed = 0;
  for (const node of nodes) {
    const original = originals.get(node) || node.nodeValue || "";
    const core = original.trim().replace(/\s*\n\s*/g, " ");
    const translated = store[`${target}:${core}`];
    if (!translated || translated === core) continue;
    const lead = original.match(/^\s*/)?.[0] || "";
    const tail = original.match(/\s*$/)?.[0] || "";
    const next = `${lead}${translated}${tail}`;
    if (node.nodeValue !== next) {
      node.nodeValue = next;
      changed += 1;
    }
    applied.set(node, next);
  }

  // Attributes: placeholder / title / aria-label.
  const attrEls = [...document.querySelectorAll("[placeholder],[title]")].filter(
    (el) => !el.closest(SKIP_SELECTOR),
  );
  const attrCores = new Set<string>();
  for (const el of attrEls) {
    for (const attr of ["placeholder", "title"]) {
      const value = el.getAttribute(attr);
      if (!value || !translatable(value)) continue;
      let saved = attrOriginals.get(el);
      if (!saved) {
        saved = new Map();
        attrOriginals.set(el, saved);
      }
      if (!saved.has(attr)) saved.set(attr, value);
      attrCores.add(saved.get(attr)!.trim());
    }
  }
  if (attrCores.size) {
    const attrStore = await translateStrings([...attrCores], target).catch(() => store);
    for (const el of attrEls) {
      attrOriginals.get(el)?.forEach((value, attr) => {
        const translated = attrStore[`${target}:${value.trim()}`];
        if (translated) el.setAttribute(attr, translated);
      });
    }
  }
  applying = false;
  return changed > 0 || cores.size === 0;
}

function watchDom() {
  if (observer) return;
  observer = new MutationObserver(() => {
    if (applying || currentLang === "en") return;
    if (debounce) clearTimeout(debounce);
    debounce = setTimeout(() => void applyLanguage(currentLang), 350);
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
}

export default function LanguageSwitcher({ variant }: { variant: "drawer" | "desktop" }) {
  const [lang, setLang] = useState<LangCode>("en");
  const [pending, setPending] = useState<LangCode | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const mounted = useRef(false);

  useEffect(() => {
    if (mounted.current) return;
    mounted.current = true;
    watchDom();
    const saved = localStorage.getItem(STORAGE_KEY) as LangCode | null;
    if (saved && LANGUAGES.some((l) => l.code === saved) && saved !== "en") {
      setLang(saved);
      void applyLanguage(saved);
    }
  }, []);

  const confirm = useCallback(async () => {
    if (!pending) return;
    setBusy(true);
    const ok = await applyLanguage(pending);
    setBusy(false);
    if (ok) {
      setLang(pending);
      try {
        localStorage.setItem(STORAGE_KEY, pending);
      } catch {
        /* ignore */
      }
      setPending(null);
      setNotice(null);
    } else {
      setNotice("Translation unavailable right now. Text stays in English — try again.");
    }
  }, [pending]);

  const pendingMeta = LANGUAGES.find((l) => l.code === pending);
  const activeMeta = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  return (
    <div className={`language-ui language-${variant}`} data-no-translate>
      {variant === "drawer" ? (
        <>
          <p className="language-heading">
            <Globe2 size={16} /> Language / Bahasa
          </p>
          <button
            type="button"
            className="language-single"
            aria-haspopup="dialog"
            aria-expanded={pickerOpen}
            aria-label={`Language: ${activeMeta.native}. Change language`}
            onClick={() => setPickerOpen(true)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="language-flag" src={`/flags/${activeMeta.flag}.svg`} alt="" width={28} height={21} />
            <span>{activeMeta.native}</span>
            <ChevronDown size={16} className="language-check" />
          </button>
          {pickerOpen && (
            <div className="language-confirm-overlay" role="dialog" aria-modal="true" aria-label="Choose language">
              <button
                type="button"
                className="language-confirm-backdrop"
                aria-label="Close language picker"
                onClick={() => setPickerOpen(false)}
              />
              <div className="language-confirm-card language-picker-card">
                <button
                  type="button"
                  className="language-confirm-close"
                  aria-label="Close language picker"
                  onClick={() => setPickerOpen(false)}
                >
                  <X size={18} />
                </button>
                <h3>Choose language</h3>
                <div className="language-picker-list" role="listbox" aria-label="Language">
                  {LANGUAGES.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      role="option"
                      aria-selected={lang === item.code}
                      className={lang === item.code ? "is-active" : undefined}
                      onClick={() => {
                        setPickerOpen(false);
                        if (item.code !== lang) setPending(item.code);
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="language-flag" src={`/flags/${item.flag}.svg`} alt="" width={28} height={21} loading="lazy" />
                      <span>{item.native}</span>
                      {lang === item.code && <Check size={16} className="language-check" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="language-pills language-pills-desktop" role="listbox" aria-label="Language">
          {LANGUAGES.map((item) => (
            <button
              key={item.code}
              type="button"
              role="option"
              aria-selected={lang === item.code}
              title={item.native}
              className={lang === item.code ? "is-active" : undefined}
              onClick={() => item.code !== lang && setPending(item.code)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="language-flag" src={`/flags/${item.flag}.svg`} alt="" width={22} height={17} loading="lazy" />
              {item.code === "zh-CN" ? "中文" : item.code.toUpperCase()}
            </button>
          ))}
        </div>
      )}

      {pending && pendingMeta && (
        <div className="language-confirm-overlay" role="dialog" aria-modal="true" aria-label="Confirm language change">
          <button
            type="button"
            className="language-confirm-backdrop"
            aria-label="Cancel"
            onClick={() => !busy && setPending(null)}
          />
          <div className="language-confirm-card">
            <button
              type="button"
              className="language-confirm-close"
              aria-label="Cancel"
              onClick={() => !busy && setPending(null)}
            >
              <X size={18} />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="language-confirm-flag" src={`/flags/${pendingMeta.flag}.svg`} alt="" width={56} height={42} />
            <h3>
              {pending === "id"
                ? "Ganti bahasa?"
                : pending === "es"
                  ? "¿Cambiar idioma?"
                  : pending === "zh-CN"
                    ? "切换语言？"
                    : pending === "hi"
                      ? "भाषा बदलें?"
                      : "Change language?"}
            </h3>
            <p>
              {pending === "id"
                ? `Semua tulisan di situs ini akan berubah ke ${pendingMeta.native}.`
                : pending === "es"
                  ? `Todo el texto de este sitio cambiará a ${pendingMeta.native}.`
                  : pending === "zh-CN"
                    ? `本站所有文字将切换为${pendingMeta.native}。`
                    : pending === "hi"
                      ? `इस साइट का सारा टेक्स्ट ${pendingMeta.native} में बदल जाएगा।`
                      : `All text on this site will change to ${pendingMeta.native}.`}
            </p>
            {notice && <p className="language-confirm-notice">{notice}</p>}
            <div className="language-confirm-actions">
              <button type="button" className="language-btn-ghost" disabled={busy} onClick={() => setPending(null)}>
                {pending === "id" ? "Batal" : pending === "es" ? "Cancelar" : pending === "zh-CN" ? "取消" : pending === "hi" ? "रद्द करें" : "Cancel"}
              </button>
              <button type="button" className="language-btn-primary" disabled={busy} onClick={() => void confirm()}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="language-flag" src={`/flags/${pendingMeta.flag}.svg`} alt="" width={24} height={18} />
                {busy && <Loader2 size={16} className="language-spin" />}
                {busy
                  ? pending === "id"
                    ? "Menerjemahkan…"
                    : "Translating…"
                  : pending === "id"
                    ? "Ya, ganti"
                    : pending === "es"
                      ? "Sí, cambiar"
                      : pending === "zh-CN"
                        ? "确认切换"
                        : pending === "hi"
                          ? "हाँ, बदलें"
                          : "Yes, change"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
