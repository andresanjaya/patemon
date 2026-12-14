"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Accordion } from "radix-ui";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button, buttonVariants } from "@/components/ui/button";

interface ShowcaseModule {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  caption: string;
}

const SHOWCASE_MODULES: ShowcaseModule[] = [
  {
    id: "overview",
    number: "01",
    title: "Ringkasan & upacara",
    subtitle: "Skor kesiapan 6 dimensi & agenda terdekat.",
    href: "/workspace/demo",
    imageSrc: "/images/landing/dashboard-overview.webp",
    imageAlt:
      "Tampilan asli dashboard Ringkasan Pernikahan Patemon dengan skor kesiapan, tugas prioritas, agenda terdekat, dan daftar banten",
    caption:
      "Tampilan asli dashboard Patemon · Ringkasan & Prioritas (Data demo)",
  },
  {
    id: "banten",
    number: "02",
    title: "Banten & sarana",
    subtitle: "Katalog sarana ritual, pengadaan & tinjauan adat.",
    href: "/workspace/demo/banten",
    imageSrc: "/images/landing/dashboard-banten.webp",
    imageAlt:
      "Tampilan asli modul Banten & Sarana Patemon dengan katalog upakara, metode pengadaan, dan status tinjauan adat",
    caption: "Tampilan asli dashboard Patemon · Banten & Sarana (Data demo)",
  },
  {
    id: "tasks",
    number: "03",
    title: "Tugas & checklist",
    subtitle: "Pembagian PIC, tenggat & progres tugas keluarga.",
    href: "/workspace/demo/tasks",
    imageSrc: "/images/landing/dashboard-tasks.webp",
    imageAlt:
      "Tampilan asli modul Tugas & Checklist Patemon dengan daftar tugas, penanggung jawab, tenggat, dan status penyelesaian",
    caption: "Tampilan asli dashboard Patemon · Tugas & Checklist (Data demo)",
  },
  {
    id: "budget",
    number: "04",
    title: "Anggaran & vendor",
    subtitle: "Porsi Purusa-Pradana, cicilan DP & vendor.",
    href: "/workspace/demo/budget",
    imageSrc: "/images/landing/dashboard-budget.webp",
    imageAlt:
      "Tampilan asli modul Anggaran & Biaya Patemon dengan pemisahan porsi Purusa, Pradana, Bersama, dan status pembayaran",
    caption:
      "Tampilan asli dashboard Patemon · Anggaran Purusa & Pradana (Data demo)",
  },
];

export function WorkspaceShowcase() {
  const reducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState(SHOWCASE_MODULES[0].id);
  const active =
    SHOWCASE_MODULES.find((mod) => mod.id === activeId) ?? SHOWCASE_MODULES[0];

  return (
    <div className="ws-grid">
      <div className="ws-left">
        <span className="eyebrow ws-eyebrow">
          RUANG KERJA PAWIWAHAN · 10 MODUL
        </span>
        <h2 id="feature-heading" className="ws-heading">
          Lihat progres.
          <br />
          <span className="ws-heading-accent">Tentukan prioritas.</span>
        </h2>
        <p className="ws-lead">
          Dari upacara dan banten hingga anggaran Purusa-Pradana, seluruh
          persiapan terpantau jelas tanpa pindah aplikasi.
        </p>

        <Accordion.Root
          type="single"
          value={active.id}
          onValueChange={setActiveId}
          className="ws-accordion"
          aria-label="Pilih pratinjau modul dashboard Patemon"
        >
          {SHOWCASE_MODULES.map((mod) => (
            <Accordion.Item
              key={mod.id}
              value={mod.id}
              className="ws-accordion-item"
            >
              <Accordion.Header className="ws-accordion-heading">
                <Accordion.Trigger asChild>
                  <Button variant="ghost" className="ws-accordion-trigger">
                    <span className="ws-module-number">{mod.number}</span>
                    <span className="ws-module-title">{mod.title}</span>
                    <ChevronDown
                      className="ws-accordion-chevron"
                      aria-hidden="true"
                    />
                  </Button>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content
                className="ws-accordion-content"
                aria-hidden={active.id !== mod.id}
              >
                <p className="ws-module-description">{mod.subtitle}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>

        <Link
          href={active.href}
          className={buttonVariants({
            className: "button saffron ws-cta font-semibold",
          })}
        >
          <span>Jelajahi Demo Interaktif</span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>

      <figure className="ws-stage" aria-label={`Pratinjau ${active.title}`}>
        <div className="ws-laptop">
          <a
            className="ws-frame"
            href={active.imageSrc}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Buka gambar HD ${active.title} (tab baru)`}
            title="Buka gambar HD"
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: reducedMotion ? 0 : 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: reducedMotion ? 0 : -16 }}
                transition={{ duration: reducedMotion ? 0 : 0.18 }}
              >
                <Image
                  src={active.imageSrc}
                  alt={active.imageAlt}
                  width={2880}
                  height={1800}
                  unoptimized
                  className="ws-screenshot"
                />
              </motion.div>
            </AnimatePresence>
          </a>
        </div>
        <figcaption className="ws-caption" aria-live="polite">
          {active.caption}
        </figcaption>
      </figure>
    </div>
  );
}
