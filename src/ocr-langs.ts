// The languages text recognition reads and translation offers: the common code the translation
// models use, Tesseract's code, and franc's code for detecting the language of a first pass.
export interface OcrLang {
  common: string;
  label: string;
  tess: string;
  /** Missing when franc does not know the language: it is then picked by hand. */
  franc?: string;
  /** So near a more spoken language that it is only detected for a reader whose browser asks for it. */
  close?: boolean;
  /** Recognized only: the default translation model writes nonsense in it. */
  readOnly?: boolean;
}

export const OCR_LANGS: OcrLang[] = [
  { common: "en", label: "English", tess: "eng", franc: "eng" },
  { common: "fr", label: "Français", tess: "fra", franc: "fra" },
  { common: "ja", label: "日本語", tess: "jpn", franc: "jpn" },
  { common: "es", label: "Español", tess: "spa", franc: "spa" },
  { common: "de", label: "Deutsch", tess: "deu", franc: "deu" },
  { common: "it", label: "Italiano", tess: "ita", franc: "ita" },
  { common: "pt", label: "Português", tess: "por", franc: "por" },
  { common: "nl", label: "Nederlands", tess: "nld", franc: "nld" },
  { common: "ru", label: "Русский", tess: "rus", franc: "rus" },
  { common: "zh", label: "中文", tess: "chi_sim", franc: "cmn" },
  { common: "ko", label: "한국어", tess: "kor", franc: "kor" },
  { common: "ar", label: "العربية", tess: "ara", franc: "arb" },
  { common: "bg", label: "Български", tess: "bul", franc: "bul" },
  { common: "ca", label: "Català", tess: "cat", franc: "cat" },
  { common: "cs", label: "Čeština", tess: "ces", franc: "ces" },
  { common: "da", label: "Dansk", tess: "dan", franc: "dan" },
  { common: "et", label: "Eesti", tess: "est", franc: "ekk" },
  { common: "el", label: "Ελληνικά", tess: "ell", franc: "ell" },
  { common: "fa", label: "فارسی", tess: "fas", franc: "pes" },
  { common: "fi", label: "Suomi", tess: "fin", franc: "fin" },
  { common: "he", label: "עברית", tess: "heb", franc: "heb" },
  { common: "hi", label: "हिन्दी", tess: "hin", franc: "hin" },
  { common: "hr", label: "Hrvatski", tess: "hrv", franc: "hrv" },
  { common: "hu", label: "Magyar", tess: "hun", franc: "hun" },
  { common: "id", label: "Bahasa Indonesia", tess: "ind", franc: "ind" },
  { common: "lt", label: "Lietuvių", tess: "lit", franc: "lit" },
  { common: "lv", label: "Latviešu", tess: "lav", franc: "lvs" },
  { common: "nb", label: "Norsk bokmål", tess: "nor", franc: "nob" },
  { common: "pl", label: "Polski", tess: "pol", franc: "pol" },
  { common: "ro", label: "Română", tess: "ron", franc: "ron" },
  { common: "sk", label: "Slovenčina", tess: "slk", franc: "slk" },
  { common: "sl", label: "Slovenščina", tess: "slv", franc: "slv" },
  { common: "sr", label: "Српски", tess: "srp", franc: "srp" },
  { common: "sv", label: "Svenska", tess: "swe", franc: "swe" },
  { common: "th", label: "ไทย", tess: "tha", franc: "tha" },
  { common: "tr", label: "Türkçe", tess: "tur", franc: "tur" },
  { common: "uk", label: "Українська", tess: "ukr", franc: "ukr" },
  { common: "vi", label: "Tiếng Việt", tess: "vie", franc: "vie" },
  { common: "af", label: "Afrikaans", tess: "afr", franc: "afr", close: true },
  { common: "az", label: "Azərbaycanca", tess: "aze", franc: "azj", readOnly: true },
  { common: "be", label: "Беларуская", tess: "bel", franc: "bel", readOnly: true },
  { common: "bn", label: "বাংলা", tess: "ben", franc: "ben", readOnly: true },
  { common: "bs", label: "Bosanski", tess: "bos", franc: "bos", close: true },
  { common: "cy", label: "Cymraeg", tess: "cym", readOnly: true },
  { common: "ga", label: "Gaeilge", tess: "gle", readOnly: true },
  { common: "gl", label: "Galego", tess: "glg", franc: "glg", close: true },
  { common: "gu", label: "ગુજરાતી", tess: "guj", franc: "guj", readOnly: true },
  { common: "hy", label: "Հայերեն", tess: "hye", franc: "hye", readOnly: true },
  { common: "is", label: "Íslenska", tess: "isl", readOnly: true },
  { common: "ka", label: "ქართული", tess: "kat", franc: "kat", readOnly: true },
  { common: "kk", label: "Қазақша", tess: "kaz", franc: "kaz", readOnly: true },
  { common: "km", label: "ខ្មែរ", tess: "khm", franc: "khm", readOnly: true },
  { common: "kn", label: "ಕನ್ನಡ", tess: "kan", franc: "kan", readOnly: true },
  { common: "mk", label: "Македонски", tess: "mkd", franc: "mkd" },
  { common: "ml", label: "മലയാളം", tess: "mal", franc: "mal", readOnly: true },
  { common: "mn", label: "Монгол", tess: "mon", franc: "khk", readOnly: true },
  { common: "mr", label: "मराठी", tess: "mar", franc: "mar", readOnly: true },
  { common: "ms", label: "Bahasa Melayu", tess: "msa", franc: "zlm", close: true },
  { common: "ne", label: "नेपाली", tess: "nep", franc: "npi", readOnly: true },
  { common: "pa", label: "ਪੰਜਾਬੀ", tess: "pan", franc: "pan", readOnly: true },
  { common: "sq", label: "Shqip", tess: "sqi", franc: "als" },
  { common: "sw", label: "Kiswahili", tess: "swa", franc: "swh", readOnly: true },
  { common: "ta", label: "தமிழ்", tess: "tam", franc: "tam", readOnly: true },
  { common: "tl", label: "Filipino", tess: "fil", franc: "tgl", readOnly: true },
  { common: "ur", label: "اردو", tess: "urd", franc: "urd" },
  { common: "uz", label: "Oʻzbekcha", tess: "uzb", franc: "uzn", readOnly: true },
  { common: "yi", label: "ייִדיש", tess: "yid", franc: "ydd", readOnly: true },
];

/** The languages text can be translated from and to. */
export const TRANSLATE_LANGS = OCR_LANGS.filter((l) => !l.readOnly);

/** Traditional Chinese has recognition data of its own; the translation models take it as Chinese. */
export const CHI_TRA = { common: "zh", label: "繁體中文", tess: "chi_tra" };

/** The Tesseract code for a browser language tag, or undefined when there is none. */
export function tessForTag(tag: string): string | undefined {
  const parts = tag.toLowerCase().split("-");
  if (parts[0] === "zh" && parts.some((p) => ["tw", "hk", "mo", "hant"].includes(p))) return CHI_TRA.tess;
  const common = commonForTag(tag);
  return OCR_LANGS.find((l) => l.common === common)?.tess;
}

/** The common code for a browser language tag; older and broader codes map to the one in the list. */
export function commonForTag(tag: string): string {
  const base = tag.toLowerCase().split("-")[0]!;
  return { no: "nb", nn: "nb", iw: "he", in: "id", fil: "tl", ji: "yi" }[base] ?? base;
}

/** The common code of a Tesseract language. */
export const commonForTess = (tess: string): string | undefined =>
  tess === CHI_TRA.tess ? CHI_TRA.common : OCR_LANGS.find((l) => l.tess === tess)?.common;

/**
 * The Tesseract language `text` seems to be in; null when there is too little of it. Close
 * languages score nearly the same on a line or two, so one of `readAs` (what the text was read in,
 * then the reader's other languages) wins when it is near the best, then the more spoken one.
 */
export async function detectTessLang(text: string, readAs: string[]): Promise<string | null> {
  if (text.trim().length < 8) return null; // too little text to detect reliably
  if (/[ðþ]/i.test(text)) return "isl";
  // Letters that only one of the Cyrillic languages has.
  if (/ў/i.test(text)) return "bel";
  if (/[әғқңұһ]/i.test(text)) return "kaz";
  if (/[өү]/i.test(text)) return "mon";
  if (/[іїєґ]/i.test(text)) return "ukr";
  if (/[ѓќѕ]/i.test(text)) return "mkd";
  if (/[ђћ]/i.test(text)) return "srp";
  if (/[ыэё]/i.test(text)) return "rus";
  const { francAll } = await import("franc");
  const scores = new Map<string, number>();
  for (const [code, score] of francAll(text, { only: OCR_LANGS.filter((l) => !l.close || readAs.includes(l.tess)).flatMap((l) => l.franc ?? []) })) {
    let tess = OCR_LANGS.find((l) => l.franc === code)?.tess;
    // Tesseract's Serbian is Cyrillic: Serbian in Latin letters reads best as Croatian.
    if (tess === "srp" && !/[\u0400-\u04ff]/.test(text)) tess = "hrv";
    // Detection can't tell the two Chinese scripts apart.
    if (tess === "chi_sim" && readAs.includes(CHI_TRA.tess)) tess = CHI_TRA.tess;
    if (tess && !scores.has(tess)) scores.set(tess, score);
  }
  const near = (tess: string, by: number): boolean => (scores.get(tess) ?? 0) >= by;
  return readAs.find((t) => near(t, 0.9)) ?? [...OCR_LANGS, CHI_TRA].find((l) => near(l.tess, 0.97))?.tess ?? null;
}
