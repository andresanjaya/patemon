import { readFileSync, readdirSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { BrandLogo } from "../src/components/brand-logo";

describe("Patemon identity", () => {
  it("uses accessible, scalable logo files for light and dark backgrounds", () => {
    for (const inverse of [false, true]) {
      const html = renderToStaticMarkup(createElement(BrandLogo, { inverse }));
      expect(html).toContain(
        `/brand/patemon-logo${inverse ? "-reverse" : ""}.svg`
      );
      expect(html).toContain('alt="Patemon — Wedding Planner Bali"');
      expect(html).toContain('width="195"');
      expect(html).toContain('height="48"');
      expect(html).not.toContain("/_next/image");
    }
  });

  it("ships standalone paths without external fonts, scripts, or embedded raster artwork", () => {
    for (const file of readdirSync("public/brand").filter((name) =>
      name.endsWith(".svg")
    )) {
      const source = readFileSync(`public/brand/${file}`, "utf8");
      expect(source, file).toContain('viewBox="');
      expect(source, file).toContain("<path");
      expect(source, file).not.toMatch(
        /<(?:text|image|script)\b|(?:href|onload)=|d="[^"]*</
      );
    }
    expect(readFileSync("src/app/icon.svg", "utf8")).toBe(
      readFileSync("public/brand/patemon-app-icon.svg", "utf8")
    );
  });
});
