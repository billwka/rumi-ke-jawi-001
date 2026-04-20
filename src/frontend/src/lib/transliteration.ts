/**
 * Rumi-to-Jawi transliteration engine
 * Built-in mapping for standard Malay Rumi text
 */

export interface CustomRule {
  id: string;
  rumi: string;
  jawi: string;
}

// Comprehensive Rumi-to-Jawi character and word mappings
// Based on standard Dewan Bahasa dan Pustaka (DBP) guidelines

// Common Malay words - direct word lookups (highest priority)
const WORD_MAP: Record<string, string> = {
  // Greetings & common expressions
  selamat: "سلامت",
  pagi: "ڤاڬي",
  petang: "ڤتڠ",
  malam: "مالم",
  tengahari: "تڠاهاري",
  hari: "هاري",
  jumaat: "جمعة",
  sabtu: "سبتو",
  ahad: "أحد",
  isnin: "إثنين",
  selasa: "ثلاثاء",
  rabu: "رابو",
  khamis: "خميس",

  // Pronouns
  saya: "سايا",
  aku: "اكو",
  kamu: "كامو",
  awak: "اوق",
  dia: "دية",
  kami: "كامي",
  kita: "كيتا",
  mereka: "مريک",
  engkau: "اڠكاو",

  // Common verbs
  makan: "ماكن",
  minum: "مينوم",
  pergi: "ڤرڬي",
  datang: "داتڠ",
  beli: "بلي",
  jual: "جوال",
  baca: "باچ",
  tulis: "توليس",
  tidur: "تيدور",
  bangun: "باڠون",
  duduk: "دودوق",
  berdiri: "برديري",
  dengar: "دڠر",
  lihat: "ليهت",
  tanya: "تانيا",
  jawab: "جاوب",
  ada: "ادا",
  tidak: "تيدق",
  boleh: "بوله",
  hendak: "هندق",
  mahu: "ماهو",
  tahu: "تاهو",
  faham: "فهم",

  // Common nouns
  rumah: "رومه",
  sekolah: "سكوله",
  kereta: "کريتا",
  buku: "بوکو",
  kerja: "کرجا",
  duit: "دوءيت",
  wang: "واڠ",
  nama: "نام",
  orang: "اوراڠ",
  kanak: "كانق",
  budak: "بودق",
  lelaki: "للاکي",
  perempuan: "ڤرمڤوان",
  ibu: "ايبو",
  bapa: "باڤا",
  abang: "اباڠ",
  kakak: "ككق",
  adik: "اديق",
  kawan: "كاون",
  guru: "ڬورو",
  doktor: "دوکتور",
  negara: "نڬارا",
  malaysia: "مليسيا",
  kuala: "کوالا",
  lumpur: "لومڤور",
  melayu: "ملايو",

  // Adjectives
  bagus: "باڬوس",
  baik: "بايق",
  buruk: "بوروق",
  besar: "بسر",
  kecil: "كچيل",
  panjang: "ڤنجڠ",
  pendek: "ڤندق",
  tinggi: "تيڠڬي",
  rendah: "رنده",
  cantik: "چنتيق",
  hodoh: "هودوه",
  murah: "موره",
  mahal: "مهل",
  baru: "بارو",
  lama: "لام",
  cepat: "چڤت",
  lambat: "لمبت",

  // Numbers
  satu: "ساتو",
  dua: "دوا",
  tiga: "تيڬا",
  empat: "امڤت",
  lima: "ليما",
  enam: "انم",
  tujuh: "توجوه",
  lapan: "لاڤن",
  sembilan: "سمبيلن",
  sepuluh: "سڤولوه",

  // Conjunctions & prepositions
  dan: "دان",
  atau: "اتاو",
  tetapi: "تتاڤي",
  tapi: "تاڤي",
  kerana: "كران",
  sebab: "سبب",
  untuk: "اونتوق",
  dengan: "دڠن",
  pada: "ڤاد",
  dari: "داري",
  daripada: "داريڤاد",
  kepada: "کڤاد",
  oleh: "اوله",
  tentang: "تنتڠ",
  antara: "انتارا",
  dalam: "دالم",
  luar: "لوار",
  atas: "اتس",
  bawah: "باوه",
  depan: "دڤن",
  belakang: "بلاكڠ",
  kiri: "كيري",
  kanan: "کانن",
};

// Digraph and trigraph mappings (multi-char Rumi → Jawi)
const DIGRAPH_MAP: [string, string][] = [
  // Trigraphs first
  ["ngg", "ڠڬ"],
  ["kh", "خ"],
  ["gh", "غ"],
  ["ng", "ڠ"],
  ["ny", "ڽ"],
  ["sy", "ش"],
  ["ch", "چ"],
];

// Single character mappings
const CHAR_MAP: Record<string, string> = {
  a: "ا",
  b: "ب",
  c: "چ",
  d: "د",
  e: "ي", // schwa 'e'
  f: "ف",
  g: "ڬ",
  h: "ه",
  i: "ي",
  j: "ج",
  k: "ک",
  l: "ل",
  m: "م",
  n: "ن",
  o: "و",
  p: "ڤ",
  q: "ق",
  r: "ر",
  s: "س",
  t: "ت",
  u: "و",
  v: "ۏ",
  w: "و",
  x: "ز",
  y: "ي",
  z: "ز",
};

/**
 * Transliterate a single word using built-in rules
 */
function transliterateWord(word: string): string {
  const lower = word.toLowerCase();

  // Check word map first
  if (WORD_MAP[lower]) {
    return WORD_MAP[lower];
  }

  // Character-by-character with digraph awareness
  let result = "";
  let i = 0;
  while (i < lower.length) {
    let matched = false;

    // Try digraphs/trigraphs
    for (const [rumi, jawi] of DIGRAPH_MAP) {
      if (lower.startsWith(rumi, i)) {
        result += jawi;
        i += rumi.length;
        matched = true;
        break;
      }
    }

    if (!matched) {
      const ch = lower[i];
      result += CHAR_MAP[ch] ?? ch;
      i++;
    }
  }

  return result;
}

/**
 * Apply custom rules to a word (exact match or substring replacement)
 */
function applyCustomRules(word: string, rules: CustomRule[]): string | null {
  const lower = word.toLowerCase();
  for (const rule of rules) {
    if (rule.rumi.toLowerCase() === lower) {
      return rule.jawi;
    }
  }
  return null;
}

/**
 * Apply suffix rule: words ending with "lah" (case-insensitive) have the
 * trailing 3 characters transliterated as "له" and the remainder processed
 * through the normal engine.
 * Returns null if the suffix rule does not apply.
 */
function applySuffixLah(word: string): string | null {
  if (word.length > 3 && word.toLowerCase().endsWith("lah")) {
    const stem = word.slice(0, -3);
    return `${transliterateWord(stem)}له`;
  }
  return null;
}

/**
 * Main transliteration function
 * Applies custom rules first, then suffix rule for "lah", falls back to built-in engine
 */
export function transliterate(
  text: string,
  customRules: CustomRule[] = [],
): string {
  if (!text.trim()) return "";

  // Process word by word to preserve whitespace and punctuation
  return text.replace(/[\w'-]+/g, (word) => {
    // 1. Try custom rules first (highest priority)
    const custom = applyCustomRules(word, customRules);
    if (custom !== null) return custom;

    // 2. Apply suffix "lah" → "له" rule
    const suffixed = applySuffixLah(word);
    if (suffixed !== null) return suffixed;

    // 3. Fall back to built-in engine
    return transliterateWord(word);
  });
}
