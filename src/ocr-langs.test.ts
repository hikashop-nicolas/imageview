import { describe, expect, it } from "vitest";
import { TRANSLATE_LANGS as MODEL_LANGS } from "localml/translate";
import { commonForTag, commonForTess, detectTessLang, OCR_LANGS, tessForTag, TRANSLATE_LANGS } from "./ocr-langs";

describe("recognition languages", () => {
  it("lists each language once", () => {
    for (const key of ["common", "label", "tess"] as const) expect(new Set(OCR_LANGS.map((l) => l[key])).size).toBe(OCR_LANGS.length);
    const franc = OCR_LANGS.flatMap((l) => l.franc ?? []);
    expect(new Set(franc).size).toBe(franc.length);
  });

  it("translates only what the translation library offers", () => {
    expect(TRANSLATE_LANGS.map((l) => l.common).sort()).toEqual(MODEL_LANGS.map((l) => l.code).sort());
  });

  it("maps browser language tags", () => {
    expect(tessForTag("hu-HU")).toBe("hun");
    expect(["no", "nn-NO", "nb"].map(tessForTag)).toEqual(["nor", "nor", "nor"]);
    expect(["zh-CN", "zh-TW", "zh-Hant-HK"].map(tessForTag)).toEqual(["chi_sim", "chi_tra", "chi_tra"]);
    expect(tessForTag("xx")).toBeUndefined();
    expect([commonForTag("iw"), commonForTess("chi_tra"), commonForTess("hun")]).toEqual(["he", "zh", "hu"]);
  });

  it("detects the language of a first pass", async () => {
    const hu = "A konyvtar minden hetkoznap reggel nyolctol este hatig tart nyitva. Kerjuk, hogy a konyveket hozza vissza.";
    expect(await detectTessLang(hu, ["eng"])).toBe("hun"); // read in English, so without its accents
    expect(await detectTessLang("The library is open every weekday until six in the evening.", ["hun"])).toBe("eng");
    expect(await detectTessLang("Biblioteka je otvorena svakog radnog dana od osam ujutru do šest uveče.", ["eng"])).toBe("hrv");
    expect(await detectTessLang("abc", ["eng"])).toBeNull();
  });

  it("tells the Cyrillic languages and Icelandic apart by their letters", async () => {
    const texts = { bel: "Кожны чалавек мае права на жыццё, свабоду і асабістую недатыкальнасць, паводле ўсіх законаў.", mkd: "Библиотеката е отворена секој ден, а ноќе е затворена.", srp: "Библиотека је отворена сваког дана, а ноћу је затворена.", ukr: "Бібліотека відкрита щодня, а її читачі приходять зранку.", isl: "Bókasafnið er opið alla virka daga og það er lokað um helgar." };
    for (const [tess, text] of Object.entries(texts)) expect(await detectTessLang(text, ["eng"])).toBe(tess);
  });

  it("takes a close language only for its own readers", async () => {
    const nl = "De bibliotheek is elke werkdag open van acht uur 's ochtends tot zes uur 's avonds.";
    expect(await detectTessLang(nl, ["eng"])).toBe("nld");
    const af = "Die biblioteek is elke weeksdag oop van agtuur die oggend tot sesuur die aand, en niemand hoef te betaal nie.";
    expect([await detectTessLang(af, ["afr"]), await detectTessLang(af, ["eng"])]).toEqual(["afr", "nld"]);
  });

  it("prefers the reader's language among close ones", async () => {
    const no = "Biblioteket er åpent alle hverdager fra åtte om morgenen til seks om kvelden.";
    expect(await detectTessLang(no, ["nor"])).toBe("nor");
    expect(await detectTessLang("圖書館每個工作日從早上八點開放到晚上六點。", ["chi_tra"])).toBe("chi_tra");
    expect(await detectTessLang("Пожалуйста, верните взятые книги не позднее чем через три недели.", ["eng"])).toBe("rus");
  });
});
