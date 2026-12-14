"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface TestimonialItem {
  id: string;
  tag: string;
  quote: string;
  name: string;
  location: string;
}

export function TestimonialCarousel({ items }: { items: TestimonialItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = items.length;

  if (!total) return null;

  const goTo = (index: number) => {
    setActiveIndex((index + total) % total);
  };

  return (
    <div
      className="tc-shell"
      role="region"
      aria-roledescription="carousel"
      aria-labelledby="testimonials-heading"
    >
      <div className="tc-head">
        <div className="tc-head-left">
          <div className="tc-eyebrow-row">
            <span className="eyebrow">CERITA PASANGAN &amp; KELUARGA</span>
          </div>
          <h2 id="testimonials-heading">Persiapan adat jadi lebih tenang.</h2>
        </div>

        {total > 1 && (
          <div className="tc-controls" aria-label="Navigasi carousel testimoni">
            <span className="tc-counter" aria-live="polite">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <Button
              variant="ghost"
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              className="tc-arrow-btn tc-arrow-btn--light"
              aria-label="Testimoni sebelumnya"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              className="tc-arrow-btn tc-arrow-btn--dark"
              aria-label="Testimoni berikutnya"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        )}
      </div>

      <div className="tc-track">
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <article
              key={item.id}
              className={`tc-card ${isActive ? "is-active" : ""}`}
              aria-current={isActive ? "true" : undefined}
            >
              {item.tag && <span className="tc-tag">{item.tag}</span>}
              <blockquote className="tc-quote">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <div className="tc-author">
                <span className="tc-avatar" aria-hidden="true">
                  {item.name
                    .trim()
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((part) => Array.from(part)[0])
                    .join("")}
                </span>
                <div className="tc-author-meta">
                  <strong>{item.name}</strong>
                  <span>{item.location}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {total > 1 && (
        <div
          className="tc-dots"
          role="group"
          aria-label="Pilih slide testimoni"
        >
          {items.map((item, idx) => (
            <Button
              key={item.id}
              variant="ghost"
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Pilih testimoni ${idx + 1}: ${item.tag}`}
              aria-current={idx === activeIndex ? "true" : undefined}
              className={`tc-dot ${idx === activeIndex ? "is-active" : ""}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
