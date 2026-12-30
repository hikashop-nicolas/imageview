import { describe, expect, it } from "vitest";
import { commonForTag, commonForTess, detectTessLang, OCR_LANGS, tessForTag } from "./ocr-langs";

describe("recognition languages", () => {
  it("lists each language once", () => {
    for (const key of ["common", "label", "tess", "franc"] as const) expect(new Set(OCR_LANGS.map((l) => l[key])).size).toBe(OCR_LANGS.length);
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

  it("prefers the reader's language among close ones", async () => {
    const no = "Biblioteket er åpent alle hverdager fra åtte om morgenen til seks om kvelden.";
    expect(await detectTessLang(no, ["nor"])).toBe("nor");
    expect(await detectTessLang("圖書館每個工作日從早上八點開放到晚上六點。", ["chi_tra"])).toBe("chi_tra");
    expect(await detectTessLang("Пожалуйста, верните взятые книги не позднее чем через три недели.", ["eng"])).toBe("rus");
  });
});
