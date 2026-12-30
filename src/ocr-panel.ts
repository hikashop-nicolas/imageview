// The OCR panel: a bottom sheet that recognizes the image's text via localml/ocr
// (Tesseract.js, loaded on demand), with a language picker, a live progress line, the
// recognized text in an editable box, and copy / new-document actions.

import { CHI_TRA, commonForTag, commonForTess, detectTessLang, OCR_LANGS, tessForTag, TRANSLATE_LANGS } from "./ocr-langs";
import type { OcrRun } from "localml/ocr";
import type { TranslateRun } from "localml/translate";
import { createRegionSelector, type Region } from "./region";

export interface OcrPanelHandlers {
  // Adds a "new document" action; source distinguishes the recognized text from a translation.
  onExtractText?: (text: string, source: "ocr" | "translate") => void;
  onClose: () => void;
}

export interface OcrPanel {
  el: HTMLElement;
  destroy(): void;
}

// Default translation target: the browser's language if it differs from the source, else English
// (or French when the source is already English).
function defaultTarget(srcCommon: string): string {
  const langs = typeof navigator !== "undefined" ? navigator.languages ?? [navigator.language] : [];
  for (const l of langs) {
    const code = commonForTag(l || "");
    if (TRANSLATE_LANGS.some((t) => t.common === code) && code !== srcCommon) return code;
  }
  return srcCommon === "en" ? "fr" : "en";
}

// Rasterize the selected region of the image to a canvas before OCR. Drawing to a canvas
// (rather than passing the <img>) also makes SVG and every browser-renderable format OCR-able,
// since Tesseract throws when handed an SVG <img> directly.
function cropToCanvas(img: HTMLImageElement, r: Region): HTMLCanvasElement | HTMLImageElement {
  const w = Math.round(r.w);
  const h = Math.round(r.h);
  if (!w || !h) return img;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return img;
  ctx.drawImage(img, r.x, r.y, r.w, r.h, 0, 0, w, h);
  return canvas;
}

/** The recognition languages of the browser's languages, in order; English when it has none. */
function readerLangs(): string[] {
  const langs = typeof navigator !== "undefined" ? navigator.languages ?? [navigator.language] : [];
  const known = langs.map((l) => tessForTag(l || "")).filter((t) => t !== undefined);
  return known.length ? known : ["eng"];
}

function labelSpan(text: string): HTMLElement {
  const s = document.createElement("span");
  s.className = "iv-row-label";
  s.textContent = text;
  return s;
}

function row(children: HTMLElement[]): HTMLElement {
  const r = document.createElement("div");
  r.className = "iv-panel-row";
  r.append(...children);
  return r;
}

// One accordion page: a clickable header + a collapsible body.
function accSection(title: string, children: HTMLElement[]): { sec: HTMLElement; head: HTMLButtonElement; body: HTMLElement } {
  const sec = document.createElement("div");
  sec.className = "iv-acc-sec";
  const head = document.createElement("button");
  head.type = "button";
  head.className = "iv-acc-head";
  const t = document.createElement("span");
  t.textContent = title;
  const chev = document.createElement("span");
  chev.className = "iv-acc-chev";
  chev.textContent = "▾";
  head.append(t, chev);
  const body = document.createElement("div");
  body.className = "iv-acc-body";
  body.append(...children);
  sec.append(head, body);
  return { sec, head, body };
}

export function buildOcrPanel(
  img: HTMLImageElement,
  root: HTMLElement,
  tr: (key: string) => string,
  handlers: OcrPanelHandlers,
): OcrPanel {
  const el = document.createElement("div");
  el.className = "iv-panel";

  const closeBtn = document.createElement("button");
  closeBtn.className = "iv-panel-close";
  closeBtn.type = "button";
  closeBtn.setAttribute("aria-label", tr("close"));
  closeBtn.textContent = "×";
  closeBtn.addEventListener("click", handlers.onClose);

  // --- OCR controls ---
  const langSel = document.createElement("select");
  langSel.setAttribute("aria-label", tr("ocrLanguage"));
  langSel.add(new Option(tr("ocrAuto"), "auto"));
  for (const l of [...OCR_LANGS, CHI_TRA]) langSel.add(new Option(l.label, l.tess));
  langSel.value = "auto"; // auto-detect by default

  const prog = document.createElement("div");
  prog.className = "iv-panel-prog";
  const text = document.createElement("textarea");
  text.spellcheck = false;

  const actions = document.createElement("div");
  actions.className = "iv-panel-actions";
  const copy = document.createElement("button");
  copy.className = "iv-card-btn";
  copy.type = "button";
  copy.textContent = tr("copy");
  copy.addEventListener("click", () => {
    void navigator.clipboard?.writeText(text.value).then(() => {
      copy.textContent = tr("copied");
      window.setTimeout(() => (copy.textContent = tr("copy")), 1200);
    });
  });
  actions.appendChild(copy);
  if (handlers.onExtractText) {
    const nd = document.createElement("button");
    nd.className = "iv-card-btn";
    nd.type = "button";
    nd.textContent = tr("newDocument");
    nd.addEventListener("click", () => handlers.onExtractText!(text.value, "ocr"));
    actions.appendChild(nd);
  }

  // --- translation controls ---
  const tgtSel = document.createElement("select");
  for (const l of TRANSLATE_LANGS) tgtSel.add(new Option(l.label, l.common));
  // Follows the language of the text until the reader picks one.
  let targetPicked = false;
  const suggestTarget = (): void => {
    if (!targetPicked) tgtSel.value = defaultTarget(commonForTess(langSel.value) ?? "en");
  };
  suggestTarget();
  tgtSel.addEventListener("change", () => (targetPicked = true));
  const tBtn = document.createElement("button");
  tBtn.className = "iv-card-btn";
  tBtn.type = "button";
  tBtn.textContent = tr("translate");

  const tProg = document.createElement("div");
  tProg.className = "iv-panel-prog";
  const tOut = document.createElement("textarea");
  tOut.spellcheck = false;
  const tActions = document.createElement("div");
  tActions.className = "iv-panel-actions";
  const tCopy = document.createElement("button");
  tCopy.className = "iv-card-btn";
  tCopy.type = "button";
  tCopy.textContent = tr("copy");
  tCopy.addEventListener("click", () => {
    void navigator.clipboard?.writeText(tOut.value).then(() => {
      tCopy.textContent = tr("copied");
      window.setTimeout(() => (tCopy.textContent = tr("copy")), 1200);
    });
  });
  tActions.appendChild(tCopy);
  if (handlers.onExtractText) {
    const tNd = document.createElement("button");
    tNd.className = "iv-card-btn";
    tNd.type = "button";
    tNd.textContent = tr("newDocument");
    tNd.addEventListener("click", () => handlers.onExtractText!(tOut.value, "translate"));
    tActions.appendChild(tNd);
  }

  // Accordion: page 1 = OCR (open by default), page 2 = Translate (locked until there is
  // recognized text). Clicking a header switches pages; the open body + its textarea flex to
  // fill the panel, so a taller panel gives a taller text area.
  const acc = document.createElement("div");
  acc.className = "iv-acc";
  const ocrSec = accSection(tr("extractText"), [row([labelSpan(tr("ocrLanguage")), langSel]), prog, text, actions]);
  const transSec = accSection(tr("translate"), [row([labelSpan(tr("translateTo")), tgtSel, tBtn]), tProg, tOut, tActions]);
  transSec.head.disabled = true;
  acc.append(ocrSec.sec, transSec.sec);
  el.append(closeBtn, acc);

  const setOpen = (which: "ocr" | "translate"): void => {
    ocrSec.sec.classList.toggle("open", which === "ocr");
    transSec.sec.classList.toggle("open", which === "translate");
  };
  ocrSec.head.addEventListener("click", () => setOpen("ocr"));
  transSec.head.addEventListener("click", () => {
    if (!transSec.head.disabled) setOpen("translate");
  });
  setOpen("ocr");

  // The Translate page is only reachable once there is text in a language the model knows; keep it in sync as OCR fills the
  // box or the user edits it.
  const updateTranslateAvail = (): void => {
    const has = !!text.value.trim() && !OCR_LANGS.some((l) => l.tess === langSel.value && l.readOnly);
    transSec.head.disabled = !has;
    if (!has && transSec.sec.classList.contains("open")) setOpen("ocr");
  };
  text.addEventListener("input", updateTranslateAvail);

  let run: OcrRun | null = null;
  let tRun: TranslateRun | null = null;
  let disposed = false;

  // Resizable selection over the image; OCR runs on the selected region (default: whole image).
  const selector = createRegionSelector(img, () => void recognize());
  root.appendChild(selector.el);

  async function translate(): Promise<void> {
    const source = text.value.trim();
    if (!source) {
      tProg.textContent = tr("ocrNoText");
      return;
    }
    tRun?.cancel();
    tOut.value = "";
    tProg.textContent = tr("translateLoading");
    const { runTranslate, DEFAULT_TRANSLATE_MODEL } = await import("localml/translate");
    if (disposed) return;
    const lines = source.split("\n");
    const srcCommon = commonForTess(langSel.value) ?? "en";
    tRun = runTranslate(
      lines,
      { model: DEFAULT_TRANSLATE_MODEL, srcLang: srcCommon, tgtLang: tgtSel.value },
      {
        onProgress: (p) => {
          const pct = Math.round(p.ratio * 100);
          tProg.textContent = p.stage === "download" ? `${tr("translateLoading")} ${pct}%` : `${tr("translating")} ${pct}%`;
        },
        onPartial: (start, texts) => {
          const cur = tOut.value ? tOut.value.split("\n") : [];
          texts.forEach((tx, k) => (cur[start + k] = tx ?? ""));
          tOut.value = cur.join("\n");
        },
      },
    );
    tRun.done.finally(() => {
      if (!disposed) tProg.textContent = "";
    });
  }

  tBtn.addEventListener("click", () => void translate());

  let latest = 0;
  async function recognize(): Promise<void> {
    const mine = ++latest; // a newer recognize() (language change) supersedes this one
    run?.cancel();
    text.value = "";
    prog.textContent = tr("ocrLoading");
    const { runOcr } = await import("localml/ocr");
    if (disposed) return;
    const onProgress = (p: { stage: "load" | "recognize"; ratio: number }): void => {
      prog.textContent = p.stage === "recognize"
        ? `${tr("ocrRecognizing")} ${Math.round(p.ratio * 100)}%`
        : tr("ocrLoading");
    };
    const pass = async (lang: string): Promise<string> => {
      run = runOcr(cropToCanvas(img, selector.getRegion()), { lang, onProgress });
      return (await run.done).text;
    };
    try {
      const auto = langSel.value === "auto";
      const firstLang = auto ? readerLangs()[0]! : langSel.value;
      let result = await pass(firstLang);
      if (disposed) return;
      if (auto) {
        // Detect the language from the first pass; reflect it in the picker and, if it differs,
        // recognize once more in the detected language for a better read.
        const detected = await detectTessLang(result, readerLangs());
        if (detected) {
          langSel.value = detected;
          if (detected !== firstLang) {
            result = await pass(detected);
            if (disposed) return;
          }
        }
      }
      suggestTarget();
      const trimmed = result.trim();
      text.value = trimmed;
      updateTranslateAvail();
      prog.textContent = trimmed ? "" : tr("ocrNoText");
    } catch (e) {
      if (disposed || mine !== latest) return;
      // A cancel, or a model download the host refused, is not an empty result: say nothing.
      prog.textContent = e instanceof Error && e.message === "cancelled" ? "" : tr("ocrNoText");
    }
  }

  langSel.addEventListener("change", () => void recognize());
  void recognize();

  return {
    el,
    destroy: () => {
      disposed = true;
      run?.cancel();
      tRun?.cancel();
      selector.destroy();
      el.remove();
    },
  };
}
