// Self-contained i18n for imageview so the library is a complete multilingual product on
// its own. Detects the locale from the browser preferred-languages list (base language,
// first match), English fallback. Adding a language = add a dict to LOCALES; hosts may
// force one via setLocale() or override individual strings via the viewer options.
import nl from "./locales/nl";
import sv from "./locales/sv";
import nb from "./locales/nb";
import da from "./locales/da";
import uk from "./locales/uk";
import cs from "./locales/cs";
import sk from "./locales/sk";
import bg from "./locales/bg";
import sr from "./locales/sr";
import hr from "./locales/hr";
import hu from "./locales/hu";
import he from "./locales/he";
import ar from "./locales/ar";
import fa from "./locales/fa";
import zhTW from "./locales/zh-TW";

export type Dict = Record<string, string>;

const en: Dict = {
  cannotDisplay: "This image could not be displayed by your browser.",
  nothingToDisplay: "Nothing to display.",
  qrCode: "QR code",
  copy: "Copy",
  copied: "Copied",
  newDocument: "New document",
  close: "Close",
  extractText: "Extract text (OCR)",
  ocrLanguage: "Language",
  ocrLoading: "Loading OCR engine…",
  ocrRecognizing: "Recognizing…",
  ocrNoText: "No text found.",
  translate: "Translate",
  translateTo: "Translate to",
  translating: "Translating…",
  translateLoading: "Loading translation model…",
  contact: "Contact",
  addToContacts: "Add to contacts",
  email: "Email",
  phone: "Phone",
  website: "Website",
  extractRegion: "Extract text from a selected area (drag the handles)",
  ocrAuto: "Auto-detect",
  zoom: "Zoom",
  fullscreen: "Fullscreen",
  exitFullscreen: "Exit fullscreen",
};

const fr: Dict = {
  cannotDisplay: "Cette image n'a pas pu être affichée par votre navigateur.",
  nothingToDisplay: "Rien à afficher.",
  qrCode: "QR code",
  copy: "Copier",
  copied: "Copié",
  newDocument: "Nouveau document",
  close: "Fermer",
  extractText: "Extraire le texte (OCR)",
  ocrLanguage: "Langue",
  ocrLoading: "Chargement du moteur OCR…",
  ocrRecognizing: "Reconnaissance…",
  ocrNoText: "Aucun texte détecté.",
  translate: "Traduire",
  translateTo: "Traduire vers",
  translating: "Traduction…",
  translateLoading: "Chargement du modèle de traduction…",
  contact: "Contact",
  addToContacts: "Ajouter aux contacts",
  email: "E-mail",
  phone: "Téléphone",
  website: "Site web",
  extractRegion: "Extraire le texte d'une zone sélectionnée (déplacez les poignées)",
  ocrAuto: "Détection automatique",
  zoom: "Zoom",
  fullscreen: "Plein écran",
  exitFullscreen: "Quitter le plein écran",
};

const ja: Dict = {
  cannotDisplay: "この画像はお使いのブラウザーでは表示できませんでした。",
  nothingToDisplay: "表示するものがありません。",
  qrCode: "QRコード",
  copy: "コピー",
  copied: "コピーしました",
  newDocument: "新規ドキュメント",
  close: "閉じる",
  extractText: "テキスト抽出 (OCR)",
  ocrLanguage: "言語",
  ocrLoading: "OCRエンジンを読み込み中…",
  ocrRecognizing: "認識中…",
  ocrNoText: "テキストが見つかりませんでした。",
  translate: "翻訳",
  translateTo: "翻訳先",
  translating: "翻訳中…",
  translateLoading: "翻訳モデルを読み込み中…",
  contact: "連絡先",
  addToContacts: "連絡先に追加",
  email: "メール",
  phone: "電話",
  website: "ウェブサイト",
  extractRegion: "選択した範囲のテキストを抽出 (ハンドルをドラッグ)",
  ocrAuto: "自動検出",
  zoom: "ズーム",
  fullscreen: "全画面表示",
  exitFullscreen: "全画面表示を終了",
};

const es: Dict = {
  cannotDisplay: "Su navegador no pudo mostrar esta imagen.",
  nothingToDisplay: "No hay nada que mostrar.",
  qrCode: "Código QR",
  copy: "Copiar",
  copied: "Copiado",
  newDocument: "Nuevo documento",
  close: "Cerrar",
  extractText: "Extraer el texto (OCR)",
  ocrLanguage: "Idioma",
  ocrLoading: "Cargando el motor de OCR…",
  ocrRecognizing: "Reconociendo…",
  ocrNoText: "No se encontró texto.",
  translate: "Traducir",
  translateTo: "Traducir a",
  translating: "Traduciendo…",
  translateLoading: "Cargando el modelo de traducción…",
  contact: "Contacto",
  addToContacts: "Añadir a los contactos",
  email: "Correo electrónico",
  phone: "Teléfono",
  website: "Sitio web",
  extractRegion: "Extraer el texto de un área seleccionada (arrastre los tiradores)",
  ocrAuto: "Detección automática",
  zoom: "Zoom",
  fullscreen: "Pantalla completa",
  exitFullscreen: "Salir de pantalla completa",
};

const de: Dict = {
  cannotDisplay: "Ihr Browser konnte dieses Bild nicht anzeigen.",
  nothingToDisplay: "Nichts anzuzeigen.",
  qrCode: "QR-Code",
  copy: "Kopieren",
  copied: "Kopiert",
  newDocument: "Neues Dokument",
  close: "Schließen",
  extractText: "Text auslesen (OCR)",
  ocrLanguage: "Sprache",
  ocrLoading: "OCR-Engine wird geladen…",
  ocrRecognizing: "Wird erkannt…",
  ocrNoText: "Kein Text gefunden.",
  translate: "Übersetzen",
  translateTo: "Übersetzen nach",
  translating: "Wird übersetzt…",
  translateLoading: "Übersetzungsmodell wird geladen…",
  contact: "Kontakt",
  addToContacts: "Zu den Kontakten hinzufügen",
  email: "E-Mail",
  phone: "Telefon",
  website: "Website",
  extractRegion: "Text aus einem gewählten Bereich auslesen (an den Griffen ziehen)",
  ocrAuto: "Automatisch erkennen",
  zoom: "Zoom",
  fullscreen: "Vollbild",
  exitFullscreen: "Vollbild beenden",
};

const pt: Dict = {
  cannotDisplay: "O seu navegador não conseguiu mostrar esta imagem.",
  nothingToDisplay: "Não há nada para mostrar.",
  qrCode: "Código QR",
  copy: "Copiar",
  copied: "Copiado",
  newDocument: "Novo documento",
  close: "Fechar",
  extractText: "Extrair o texto (OCR)",
  ocrLanguage: "Idioma",
  ocrLoading: "A carregar o motor de OCR…",
  ocrRecognizing: "A reconhecer…",
  ocrNoText: "Não foi encontrado texto.",
  translate: "Traduzir",
  translateTo: "Traduzir para",
  translating: "A traduzir…",
  translateLoading: "A carregar o modelo de tradução…",
  contact: "Contacto",
  addToContacts: "Adicionar aos contactos",
  email: "E-mail",
  phone: "Telefone",
  website: "Sítio web",
  extractRegion: "Extrair o texto de uma área selecionada (arraste as pegas)",
  ocrAuto: "Detetar automaticamente",
  zoom: "Zoom",
  fullscreen: "Tela cheia",
  exitFullscreen: "Sair da tela cheia",
};

const ru: Dict = {
  cannotDisplay: "Ваш браузер не смог показать это изображение.",
  nothingToDisplay: "Показывать нечего.",
  qrCode: "QR-код",
  copy: "Копировать",
  copied: "Скопировано",
  newDocument: "Новый документ",
  close: "Закрыть",
  extractText: "Распознать текст (OCR)",
  ocrLanguage: "Язык",
  ocrLoading: "Загрузка модуля OCR…",
  ocrRecognizing: "Распознавание…",
  ocrNoText: "Текст не найден.",
  translate: "Перевести",
  translateTo: "Перевести на",
  translating: "Перевод…",
  translateLoading: "Загрузка модели перевода…",
  contact: "Контакт",
  addToContacts: "Добавить в контакты",
  email: "Эл. почта",
  phone: "Телефон",
  website: "Сайт",
  extractRegion: "Распознать текст в выбранной области (потяните за маркеры)",
  ocrAuto: "Определить автоматически",
  zoom: "Масштаб",
  fullscreen: "Полноэкранный режим",
  exitFullscreen: "Выйти из полноэкранного режима",
};

const zh: Dict = {
  cannotDisplay: "您的浏览器无法显示此图像。",
  nothingToDisplay: "没有可显示的内容。",
  qrCode: "二维码",
  copy: "复制",
  copied: "已复制",
  newDocument: "新建文档",
  close: "关闭",
  extractText: "提取文字（OCR）",
  ocrLanguage: "语言",
  ocrLoading: "正在加载 OCR 引擎…",
  ocrRecognizing: "正在识别…",
  ocrNoText: "未找到文字。",
  translate: "翻译",
  translateTo: "翻译成",
  translating: "正在翻译…",
  translateLoading: "正在加载翻译模型…",
  contact: "联系人",
  addToContacts: "添加到联系人",
  email: "电子邮件",
  phone: "电话",
  website: "网站",
  extractRegion: "从选定区域提取文字（拖动手柄）",
  ocrAuto: "自动检测",
  zoom: "缩放",
  fullscreen: "全屏",
  exitFullscreen: "退出全屏",
};

const it: Dict = {
  cannotDisplay: "Il browser non è riuscito a visualizzare questa immagine.",
  nothingToDisplay: "Niente da visualizzare.",
  qrCode: "Codice QR",
  copy: "Copia",
  copied: "Copiato",
  newDocument: "Nuovo documento",
  close: "Chiudi",
  extractText: "Estrai testo (OCR)",
  ocrLanguage: "Lingua",
  ocrLoading: "Caricamento del motore OCR…",
  ocrRecognizing: "Riconoscimento…",
  ocrNoText: "Nessun testo trovato.",
  translate: "Traduci",
  translateTo: "Traduci in",
  translating: "Traduzione…",
  translateLoading: "Caricamento del modello di traduzione…",
  contact: "Contatto",
  addToContacts: "Aggiungi ai contatti",
  email: "E-mail",
  phone: "Telefono",
  website: "Sito web",
  extractRegion: "Estrai il testo da un'area selezionata (trascina le maniglie)",
  ocrAuto: "Rilevamento automatico",
  zoom: "Zoom",
  fullscreen: "Schermo intero",
  exitFullscreen: "Esci da schermo intero",
};

const pl: Dict = {
  cannotDisplay: "Przeglądarka nie mogła wyświetlić tego obrazu.",
  nothingToDisplay: "Brak zawartości do wyświetlenia.",
  qrCode: "Kod QR",
  copy: "Kopiuj",
  copied: "Skopiowano",
  newDocument: "Nowy dokument",
  close: "Zamknij",
  extractText: "Wyodrębnij tekst (OCR)",
  ocrLanguage: "Język",
  ocrLoading: "Wczytywanie silnika OCR…",
  ocrRecognizing: "Rozpoznawanie…",
  ocrNoText: "Nie znaleziono tekstu.",
  translate: "Przetłumacz",
  translateTo: "Przetłumacz na",
  translating: "Tłumaczenie…",
  translateLoading: "Wczytywanie modelu tłumaczenia…",
  contact: "Kontakt",
  addToContacts: "Dodaj do kontaktów",
  email: "E-mail",
  phone: "Telefon",
  website: "Strona internetowa",
  extractRegion: "Wyodrębnij tekst z zaznaczonego obszaru (przeciągnij uchwyty)",
  ocrAuto: "Wykryj automatycznie",
  zoom: "Powiększenie",
  fullscreen: "Pełny ekran",
  exitFullscreen: "Zamknij pełny ekran",
};

const ko: Dict = {
  cannotDisplay: "브라우저에서 이 이미지를 표시할 수 없습니다.",
  nothingToDisplay: "표시할 항목이 없습니다.",
  qrCode: "QR 코드",
  copy: "복사",
  copied: "복사됨",
  newDocument: "새 문서",
  close: "닫기",
  extractText: "텍스트 추출 (OCR)",
  ocrLanguage: "언어",
  ocrLoading: "OCR 엔진을 불러오는 중…",
  ocrRecognizing: "인식하는 중…",
  ocrNoText: "텍스트를 찾을 수 없습니다.",
  translate: "번역",
  translateTo: "번역할 언어",
  translating: "번역하는 중…",
  translateLoading: "번역 모델을 불러오는 중…",
  contact: "연락처",
  addToContacts: "연락처에 추가",
  email: "이메일",
  phone: "전화",
  website: "웹사이트",
  extractRegion: "선택한 영역에서 텍스트 추출 (핸들을 끌어 조정)",
  ocrAuto: "자동 감지",
  zoom: "확대/축소",
  fullscreen: "전체 화면",
  exitFullscreen: "전체 화면 종료",
};

const tr: Dict = {
  cannotDisplay: "Bu görüntü tarayıcınız tarafından görüntülenemedi.",
  nothingToDisplay: "Görüntülenecek bir şey yok.",
  qrCode: "QR kodu",
  copy: "Kopyala",
  copied: "Kopyalandı",
  newDocument: "Yeni belge",
  close: "Kapat",
  extractText: "Metni çıkar (OCR)",
  ocrLanguage: "Dil",
  ocrLoading: "OCR motoru yükleniyor…",
  ocrRecognizing: "Tanınıyor…",
  ocrNoText: "Metin bulunamadı.",
  translate: "Çevir",
  translateTo: "Hedef dil",
  translating: "Çevriliyor…",
  translateLoading: "Çeviri modeli yükleniyor…",
  contact: "Kişi",
  addToContacts: "Kişilere ekle",
  email: "E-posta",
  phone: "Telefon",
  website: "Web sitesi",
  extractRegion: "Seçilen alandaki metni çıkarın (tutamaçları sürükleyin)",
  ocrAuto: "Otomatik algıla",
  zoom: "Yakınlaştırma",
  fullscreen: "Tam ekran",
  exitFullscreen: "Tam ekrandan çık",
};

const LOCALES: Record<string, Dict> = { en, fr, ja, es, de, pt, ru, zh, it, pl, ko, tr, nl, sv, nb, da, uk, cs, sk, bg, sr, hr, hu, he, ar, fa, "zh-TW": zhTW };

let active: Dict = en;

function detect(): Dict {
  const langs = typeof navigator !== "undefined" ? navigator.languages ?? [navigator.language] : [];
  for (const l of langs) {
    const base = localeOf((l || ""));
    if (LOCALES[base]) return LOCALES[base];
  }
  return en;
}

active = detect();

// Force a locale (e.g. "fr"); unknown codes fall back to English.
export function setLocale(code: string): void {
  active = LOCALES[localeOf(code)] ?? en;
}

export function t(key: string): string {
  return active[key] ?? en[key] ?? key;
}

// Build a translator that layers per-instance overrides on top of the active locale.
export function translator(overrides?: Dict): (key: string) => string {
  return (key) => overrides?.[key] ?? t(key);
}

/** Dictionary code for a language tag: zh-TW/HK/MO/Hant is Traditional Chinese, no/nn Bokmål, iw Hebrew. */
function localeOf(tag: string): string {
  const parts = tag.toLowerCase().split("-");
  const base = parts[0]!;
  if (base === "zh" && parts.some((p) => p === "tw" || p === "hk" || p === "mo" || p === "hant")) return "zh-TW";
  if (base === "no" || base === "nn") return "nb";
  return base === "iw" ? "he" : base;
}
