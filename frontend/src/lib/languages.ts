/** Every language Whisper can transcribe (the 100 codes faster-whisper accepts).
 *  Must match backend/tonelens/core/speech.py LANGUAGES (a backend test enforces this list there). */
export const LANGUAGES: Record<string, string> = {
  af: "Afrikaans", am: "Amharic", ar: "Arabic", as: "Assamese", az: "Azerbaijani", ba: "Bashkir",
  be: "Belarusian", bg: "Bulgarian", bn: "Bengali", bo: "Tibetan", br: "Breton", bs: "Bosnian",
  ca: "Catalan", cs: "Czech", cy: "Welsh", da: "Danish", de: "German", el: "Greek", en: "English",
  es: "Spanish", et: "Estonian", eu: "Basque", fa: "Persian", fi: "Finnish", fo: "Faroese",
  fr: "French", gl: "Galician", gu: "Gujarati", ha: "Hausa", haw: "Hawaiian", he: "Hebrew",
  hi: "Hindi", hr: "Croatian", ht: "Haitian Creole", hu: "Hungarian", hy: "Armenian",
  id: "Indonesian", is: "Icelandic", it: "Italian", ja: "Japanese", jw: "Javanese", ka: "Georgian",
  kk: "Kazakh", km: "Khmer", kn: "Kannada", ko: "Korean", la: "Latin", lb: "Luxembourgish",
  ln: "Lingala", lo: "Lao", lt: "Lithuanian", lv: "Latvian", mg: "Malagasy", mi: "Maori",
  mk: "Macedonian", ml: "Malayalam", mn: "Mongolian", mr: "Marathi", ms: "Malay", mt: "Maltese",
  my: "Burmese", ne: "Nepali", nl: "Dutch", nn: "Norwegian Nynorsk", no: "Norwegian", oc: "Occitan",
  pa: "Punjabi", pl: "Polish", ps: "Pashto", pt: "Portuguese", ro: "Romanian", ru: "Russian",
  sa: "Sanskrit", sd: "Sindhi", si: "Sinhala", sk: "Slovak", sl: "Slovenian", sn: "Shona",
  so: "Somali", sq: "Albanian", sr: "Serbian", su: "Sundanese", sv: "Swedish", sw: "Swahili",
  ta: "Tamil", te: "Telugu", tg: "Tajik", th: "Thai", tk: "Turkmen", tl: "Tagalog", tr: "Turkish",
  tt: "Tatar", uk: "Ukrainian", ur: "Urdu", uz: "Uzbek", vi: "Vietnamese", yi: "Yiddish",
  yo: "Yoruba", zh: "Chinese", yue: "Cantonese",
};

/** Shown at the top of the picker; the rest follow alphabetically. */
export const COMMON_LANGUAGES = ["en", "hi", "ur", "bn", "ta", "te", "mr", "gu", "kn", "ml", "pa", "ne"];

/** Picker label: Hindi also covers Hinglish (Hindi-English code-switching). */
export const pickerLabel = (code: string) => (code === "hi" ? "Hindi / Hinglish" : LANGUAGES[code] ?? code);

export const OTHER_LANGUAGES = Object.keys(LANGUAGES)
  .filter((c) => !COMMON_LANGUAGES.includes(c))
  .sort((a, b) => LANGUAGES[a].localeCompare(LANGUAGES[b]));

export const LANGUAGE_COUNT = Object.keys(LANGUAGES).length;
