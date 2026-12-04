// Shared validation for one language object against English. Used by check-languages.mjs
// (all languages) and add-language.mjs (the AI agent, which feeds errors back to the model).
export const MIN_WORDS = 24;   // a card has 24 phrases + the free centre square
export const MAX_LEN = 40;     // longer phrases don't fit a square on phones
import { TOPIC_KEYS } from '../languages/index.js';
// Every topic with its own word list (not the generated "mixed" or player-made "custom"); follows TOPIC_KEYS so new themes are checked automatically.
export const TOPICS = TOPIC_KEYS.filter(k => !['mixed', 'custom'].includes(k));

const placeholders = s => [...String(s).matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort().join(',');

// AI output is untrusted: the site escapes all text, but we still reject markup, links and control characters
// so nothing that looks like code, a script or a phishing link can reach a pull request unnoticed.
const UNSAFE = [
  [/[<>]/, 'contains < or > (markup)'],
  [/https?:\/\/|www\.|javascript:|data:/i, 'contains a link'],
  [/[\u0000-\u0008\u000B-\u001F\u007F\u202A-\u202E\u2066-\u2069]/, 'contains control or text-direction characters'],
];
const unsafe = s => (UNSAFE.find(([re]) => re.test(String(s))) || [])[1];

export function validateLanguage(code, L, en, topics = TOPICS) {
  const errors = [], warnings = [];
  if (L.code !== code) errors.push(`code is "${L.code}" but it is registered as "${code}"`);
  if (!/^[a-z]{2,3}(-[A-Z]{2})?$/.test(code)) errors.push('code must be an ISO code like "pl" or a regional one like "pt-BR"');
  if (!L.label || unsafe(L.label) || String(L.label).length > 30) errors.push('label (the language name written in that language) is missing, too long or unsafe');
  if (!['ltr', 'rtl'].includes(L.dir)) errors.push('dir must be "ltr" or "rtl"');

  for (const [key, text] of Object.entries(en.ui)) {
    const v = L.ui?.[key];
    if (typeof v !== 'string' || !v.trim()) { errors.push(`ui["${key}"] is missing`); continue; }
    const bad = unsafe(v); if (bad) errors.push(`ui["${key}"] ${bad}`);
    if (placeholders(v) !== placeholders(text)) errors.push(`ui["${key}"] must keep exactly the placeholders {${placeholders(text)}}`);
  }
  for (const key of Object.keys(L.ui || {})) if (!(key in en.ui)) warnings.push(`ui["${key}"] is not used (not in English)`);

  for (const t of topics) {
    const d = L.topics?.[t];
    if (!d) { errors.push(`topics.${t} is missing`); continue; }
    if (typeof d.free !== 'string' || !d.free.trim()) errors.push(`topics.${t}.free is missing`);
    const words = Array.isArray(d.words) ? d.words.filter(w => typeof w === 'string') : [];
    const unique = new Set(words.map(w => w.trim()));
    if (unique.size < MIN_WORDS) errors.push(`topics.${t} has ${unique.size} unique phrases, needs at least ${MIN_WORDS}`);
    if (unique.size !== words.length) errors.push(`topics.${t} has duplicate phrases`);
    for (const w of [d.free, ...words]) { const bad = unsafe(w); if (bad) errors.push(`topics.${t}: "${String(w).slice(0, 40)}" ${bad}`); }
    const long = words.filter(w => w.length > MAX_LEN);
    if (long.length) errors.push(`topics.${t} has phrases over ${MAX_LEN} characters: ${long.join(' | ')}`);
    const bare = String(d.free || '').replace(/^(★\s*|FREE:\s*)/, '');
    if (unique.has(bare)) errors.push(`topics.${t}.free "${bare}" is also in the word list`);
  }
  return { errors, warnings };
}

// Writes a language object as a readable languages/<code>.js module.
export function languageModule(L) {
  const q = s => JSON.stringify(s);
  let out = `// ${L.label}: website text (ui) and bingo phrases (topics).\n// See docs/ADDING_A_LANGUAGE.md before editing. Phrases are written for this culture, not translated.\nexport default {\n  code: ${q(L.code)},\n  label: ${q(L.label)},\n  dir: ${q(L.dir)},\n  ui: {\n`;
  for (const [k, v] of Object.entries(L.ui)) out += `    ${q(k)}: ${q(v)},\n`;
  out += `  },\n  topics: {\n`;
  for (const k of TOPICS) out += `    ${k}: {\n      free: ${q(L.topics[k].free)},\n      words: [\n${L.topics[k].words.map(w => '        ' + q(w) + ',').join('\n')}\n      ],\n    },\n`;
  return out + `  },\n};\n`;
}
