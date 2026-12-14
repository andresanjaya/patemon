import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("../src/lib/supabase/client", () => ({ createClient: vi.fn() }));
vi.mock("../src/features/auth/actions", () => ({
  getCurrentUserAction: vi.fn(),
}));
vi.mock("../src/features/workspaces/actions", () => ({
  getUserWorkspaces: vi.fn(),
}));
vi.mock("next/navigation", () => ({ usePathname: () => "/privacy" }));

import { FloatingNavbar } from "../src/components/layout/floating-navbar";
import PrivacyPage from "../src/app/privacy/page";
import { MarketingClosing } from "../src/components/landing/marketing-closing";
import { AppShell } from "../src/components/layout/app-shell";
import FAQPage from "../src/app/faq/page";

describe("Landing navigation (Issue #119)", () => {
  it("renders privacy with one solid navigation, one main, and the shared footer", () => {
    const html = renderToStaticMarkup(
      createElement(AppShell, null, createElement(PrivacyPage))
    );
    expect(html.match(/<aside\b/g)).toHaveLength(1);
    expect(html.match(/<main\b/g)).toHaveLength(1);
    expect(html.match(/<footer\b/g)).toHaveLength(1);
    expect(html).toContain('data-floating="true"');
    expect(html).toContain("landing-navbar--full-width");
    expect(html.match(/<aside[^>]*>/)?.[0]).toContain("sticky");
    expect(html.match(/<aside[^>]*>/)?.[0]).not.toMatch(/\bfixed\b/);
    expect(html.match(/role="region"/g)).toHaveLength(4);
    expect(html).toContain("Kebijakan Privasi &amp; Perlindungan Data Pribadi");
    expect(html).toContain("Kembali ke Beranda");
    expect(html).toMatch(/\bmarketing-closing--simple(?:\s|")/);
    expect(html).not.toContain("Kurangi beban administrasi.");
    expect(html).not.toMatch(/<a\b[^>]*>\s*<button\b/);
  });
  it("renders all help answers in native keyboard-accessible disclosures", () => {
    const html = renderToStaticMarkup(createElement(FAQPage));
    expect(html.match(/<details\b/g)).toHaveLength(10);
    expect(html.match(/<summary\b/g)).toHaveLength(10);
    expect(html.match(/<section\b/g)).toHaveLength(4);
    expect(html).toContain("Tanya via WhatsApp");
    expect(html).not.toMatch(/<a\b[^>]*>\s*<button\b/);
  });
  it("keeps the full footer CTA while the simple variant keeps navigation and the new logo", () => {
    const full = renderToStaticMarkup(createElement(MarketingClosing));
    const simple = renderToStaticMarkup(
      createElement(MarketingClosing, { variant: "simple" })
    );
    expect(full).toContain("Kurangi beban administrasi.");
    expect(full).toContain("closing-actions");
    expect(simple).not.toContain("closing-actions");
    for (const html of [full, simple]) {
      expect(html.match(/<footer\b/g)).toHaveLength(1);
      expect(html).toContain("/brand/patemon-logo-reverse.svg");
      expect(html).toContain('href="/privacy"');
      expect(html).toContain('href="/terms"');
      expect(html).toContain("Bantuan WhatsApp");
    }
  });
  it("renders navigation before hydration without hidden focus targets", () => {
    const html = renderToStaticMarkup(createElement(FloatingNavbar));
    expect(html).toContain('data-floating="false"');
    expect(html.match(/<aside[^>]*>/)?.[0]).toMatch(/\babsolute\b/);
    expect(html).not.toContain("opacity-0");
    expect(html.match(/<aside[^>]*>/)?.[0]).not.toContain(
      "pointer-events-none"
    );
    for (const href of ["/login", "/pricing", "/faq"]) {
      expect(html).toContain(`href="${href}"`);
    }
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('aria-controls="');
    expect(html).not.toContain('class="floating-nav-panel');
  });

  it("uses one responsive breakpoint for toggle, panel and resize cleanup", () => {
    const css = readFileSync("src/app/editorial-landing.css", "utf8");
    const component = readFileSync(
      "src/components/layout/floating-navbar.tsx",
      "utf8"
    );
    const mobile = css.slice(css.indexOf("@media (max-width: 1280px)"));
    expect(mobile).toContain(".floating-nav-toggle");
    expect(mobile).toContain(".floating-nav-panel");
    expect(mobile).toContain(".floating-nav-menu");
    expect(component).toContain("(min-width: 1281px)");
    expect(component).not.toContain("md:hidden");
    expect(component).toContain("menuToggleRef.current?.focus()");
  });

  it("mounts only one navigation, outside clipped hero", () => {
    const page = readFileSync("src/app/page.tsx", "utf8");
    expect(page.match(/<FloatingNavbar\s*\/>/g)).toHaveLength(1);
    expect(page.indexOf("<FloatingNavbar />")).toBeLessThan(
      page.indexOf('<header className="hero"')
    );
    expect(page).not.toContain('aria-label="Main navigation"');
  });
});
