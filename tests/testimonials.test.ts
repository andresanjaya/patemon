import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { query, createClient } = vi.hoisted(() => {
  const query = {
    from: vi.fn().mockReturnThis(),
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    order: vi.fn().mockReturnThis(),
    limit: vi.fn(),
  };
  return { query, createClient: vi.fn(async () => query) };
});
vi.mock("../src/lib/supabase/server", () => ({ createClient }));

import { TestimonialsSection } from "../src/components/landing/testimonials-section";
import { TestimonialCarousel } from "../src/components/landing/testimonial-carousel";

describe("Published testimonials", () => {
  beforeEach(() => vi.clearAllMocks());

  it("hides empty results and requests only approved public fields", async () => {
    query.limit.mockResolvedValue({ data: [], error: null });
    expect(await TestimonialsSection()).toBeNull();
    expect(query.from).toHaveBeenCalledWith("testimonials");
    expect(query.select).toHaveBeenCalledWith("id, name, quote, tag, location");
    expect(query.eq.mock.calls).toEqual([
      ["published", true],
      ["consent_granted", true],
    ]);
    expect(query.limit).toHaveBeenCalledWith(6);
  });

  it("keeps landing available before migration or during a query failure", async () => {
    const log = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      query.limit.mockResolvedValue({ data: null, error: { code: "42P01" } });
      expect(await TestimonialsSection()).toBeNull();
      expect(log).toHaveBeenCalledWith(
        "Unable to load published testimonials",
        "42P01"
      );
    } finally {
      log.mockRestore();
    }
  });

  it("renders returned quotes safely without dummy data or single-item controls", async () => {
    const items = [
      {
        id: "test-only",
        name: "Test User",
        quote: "<script>test</script>",
        tag: "",
        location: "",
      },
    ];
    query.limit.mockResolvedValue({ data: items, error: null });
    const section = await TestimonialsSection();
    expect(section?.props.id).toBe("testimonials");
    const html = renderToStaticMarkup(section!);
    expect(html).toContain("Test User");
    expect(html).toContain("&lt;script&gt;test&lt;/script&gt;");
    expect(html).not.toContain("Contoh Slot");
    expect(html).not.toContain("Testimoni berikutnya");
    expect(
      renderToStaticMarkup(createElement(TestimonialCarousel, { items: [] }))
    ).toBe("");
    expect(
      renderToStaticMarkup(
        createElement(TestimonialCarousel, {
          items: [...items, { ...items[0], id: "second" }],
        })
      )
    ).toContain("Testimoni berikutnya");
  });
});
