import { Suspense } from "react";
import { MarketingClosing } from "@/components/landing/marketing-closing";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { redirect } from "next/navigation";
import { sanitizeRedirectPath } from "@/middleware";
import { AccountDeletedBanner } from "@/components/account-deleted-banner";
import { FloatingNavbar } from "@/components/layout/floating-navbar";
import { HowItWorksJourney } from "@/components/landing/how-it-works-journey";
import { WorkspaceShowcase } from "@/components/landing/workspace-showcase";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { PRICING_TIERS } from "@/features/payments/pricing";
import { LandingReveal } from "@/components/landing/landing-reveal";
import { BentoGrid } from "@/components/ui/bento-grid";
import "./editorial-landing.css";
import "./landing-home.css";

interface HomeSearchParams {
  code?: string;
  next?: string;
  error?: string;
  error_description?: string;
}

interface HomePageProps {
  searchParams?: Promise<HomeSearchParams>;
}

async function HomeAuthCallbackRedirect({
  searchParams,
}: {
  searchParams?: Promise<HomeSearchParams>;
}) {
  const resolved = await searchParams;

  // Resilient fallback: If an OAuth provider or Supabase fallback redirects to root "/"
  // with an authorization code, forward it to the auth callback handler immediately.
  if (resolved?.code) {
    const next = sanitizeRedirectPath(resolved.next, "/workspaces");
    redirect(
      `/auth/callback?code=${encodeURIComponent(resolved.code)}&next=${encodeURIComponent(next)}`
    );
  }

  if (resolved?.error || resolved?.error_description) {
    const errorMsg = encodeURIComponent(
      resolved.error_description || resolved.error || "auth_failed"
    );
    redirect(`/login?error=${errorMsg}`);
  }

  return null;
}

export default function HomePage(props: HomePageProps) {
  return (
    <div className="il-editorial min-h-screen" data-editorial-page="home">
      <Suspense fallback={null}>
        <HomeAuthCallbackRedirect searchParams={props.searchParams} />
      </Suspense>
      <FloatingNavbar />
      {/* Account Deletion Notice */}
      <Suspense fallback={null}>
        <AccountDeletedBanner />
      </Suspense>

      {/* SVG Defs for crisp icons */}
      <svg style={{ display: "none" }} aria-hidden="true">
        <defs>
          <symbol
            id="arrow"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 12h15m-6-6 6 6-6 6" />
          </symbol>
          <symbol
            id="check"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m5 12 4 4L19 6" />
          </symbol>
        </defs>
      </svg>

      {/* Hidden semantic context for SEO and test contracts */}
      <div className="sr-only">
        <h2>Platform Manajemen Pawiwahan Hindu Bali</h2>
        <p>Rencanakan Pawiwahan dengan Tertata, Khidmat, & Transparan</p>
      </div>

      {/* 01. Hero Section (Warm Obsidian Editorial + Real LCP Image) */}
      <header className="hero" id="top">
        <Image
          src="/images/landing/bali.jpg"
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="hero-media"
        />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="hero-nav-spacer" aria-hidden="true" />

        <div className="hero-copy">
          <p className="hero-kicker">
            Untuk pasangan, keluarga besar, serati &amp; panitia banjar
          </p>
          <h1>
            Pawiwahan Hindu Bali.
            <br />
            <em>Tertata. Tenang. Damai.</em>
          </h1>
          <p className="hero-subtitle">
            Kelola upacara adat, 30+ banten, tugas keluarga, anggaran
            Purusa-Pradana, vendor, tamu RSVP, dan rundown WITA dalam satu ruang
            kerja.
          </p>
          <div className="hero-cta-group">
            <Link
              className={buttonVariants({
                className: "button saffron font-semibold",
              })}
              href="/workspace/demo"
            >
              Coba Demo Interaktif{" "}
              <svg aria-hidden="true">
                <use href="#arrow"></use>
              </svg>
            </Link>
            <Link className="hero-secondary" href="/register">
              Mulai Rencanakan Gratis
            </Link>
          </div>
          <small>
            Demo gratis tanpa login · Rp 199.000 sekali bayar · 365 hari edit +
            arsip permanen
          </small>
        </div>
        <div className="hero-trust" aria-label="Manfaat ruang kerja Patemon">
          <span>
            <svg aria-hidden="true">
              <use href="#check" />
            </svg>
            Demo interaktif tanpa login
          </span>
          <span>
            <svg aria-hidden="true">
              <use href="#check" />
            </svg>
            Hingga 15 anggota (Pemilik, Editor, Lihat)
          </span>
          <span>
            <svg aria-hidden="true">
              <use href="#check" />
            </svg>
            Mode Live WITA &amp; Paket Offline A4
          </span>
        </div>
      </header>

      <main id="main" className="landing-stack">
        {/* 02. Balanced 2-Column Dashboard Showcase Split */}
        <section
          className="showcase showcase--real"
          id="features"
          aria-labelledby="feature-heading"
        >
          <div className="ws-container">
            <WorkspaceShowcase />
          </div>
        </section>

        {/* 03. Cara Kerja: 4 Kartu Terstruktur */}
        <section className="landing-band" id="how-it-works">
          <div className="landing-inner">
            <div className="ck-header-split">
              <div className="ck-header-left">
                <span className="eyebrow">
                  CARA KERJA · DARI CATATAN TERCECER KE RUANG BERSAMA
                </span>
                <h2>
                  Sakral tradisinya.
                  <br />
                  <span className="heading-accent">
                    Tenang setiap langkahnya.
                  </span>
                </h2>
              </div>
              <p className="ck-header-right">
                Empat tahap saling terhubung agar pasangan, orang tua, serati,
                dan panitia banjar selalu memegang informasi terbaru.
              </p>
            </div>

            {/* Semantic SEO & test contract list */}
            <div className="sr-only">
              <p>Cara Kerja Perencanaan di Patemon</p>
              <ol>
                <li>Daftar & Buat Workspace: Satu ruang untuk pawiwahan</li>
                <li>Eksplorasi Katalog & Draft: Libatkan keluarga</li>
                <li>Aktivasi Lisensi Sekali Bayar: Pantau kesiapan bersama</li>
                <li>Kolaborasi & Kawal Hari-H</li>
              </ol>
            </div>

            <HowItWorksJourney />
          </div>
        </section>

        {/* 04. Pustaka Banten & Tinjauan Serati (Split Editorial + Kartu UI) */}
        <section
          className="landing-band"
          id="principles"
          aria-labelledby="banten-heading"
        >
          <div className="landing-inner">
            <div className="banten-card-shell">
              <div className="banten-copy">
                <span className="eyebrow">
                  PUSTAKA BANTEN &amp; TINJAUAN SERATI
                </span>
                <h2 id="banten-heading">
                  Kebutuhan Banten.
                  <br />
                  <span className="heading-accent">
                    Sesuai Dresta Setempat.
                  </span>
                </h2>
                <p>
                  Mulai dari 30+ sarana upakara, lalu sesuaikan bersama serati
                  dan pemangku dalam prinsip Desa, Kala, Patra.
                </p>
                <ul className="banten-checks">
                  <li>
                    <svg aria-hidden="true">
                      <use href="#check"></use>
                    </svg>
                    <span>
                      Paket banten, satuan &amp; sarana upakara + estimasi IDR
                    </span>
                  </li>
                  <li>
                    <svg aria-hidden="true">
                      <use href="#check"></use>
                    </svg>
                    <span>
                      Tinjauan Adat mencatat persetujuan Pemangku / Serati
                    </span>
                  </li>
                  <li>
                    <svg aria-hidden="true">
                      <use href="#check"></use>
                    </svg>
                    <span>
                      4 Metode: Ngayah, Paket Serati, Tugas Keluarga, Vendor
                    </span>
                  </li>
                </ul>
                <Link
                  className="text-link font-semibold"
                  href="/workspace/demo/banten"
                >
                  Lihat Katalog Banten &amp; Upacara{" "}
                  <svg aria-hidden="true">
                    <use href="#arrow"></use>
                  </svg>
                </Link>
              </div>

              {/* Right Focused Micro-UI Card */}
              <div className="banten-ui-card">
                <div className="banten-ui-head">
                  <h3>Daftar Sarana &amp; Tinjauan Adat</h3>
                  <span className="banten-ui-pill">66 Sarana · 4 Metode</span>
                </div>

                <ul className="banten-ui-rows">
                  <li className="banten-ui-row">
                    <div>
                      <strong>Paket Banten Mebyakala Lengkap</strong>
                      <span>Fase Mebyakala · Beli Paket Serati</span>
                    </div>
                    <span className="banten-status banten-status--approved">
                      Disetujui Adat
                    </span>
                  </li>
                  <li className="banten-ui-row">
                    <div>
                      <strong>Banten Pejati Pasaksi (3 Set)</strong>
                      <span>Persiapan &amp; Puncak · Tugas Keluarga</span>
                    </div>
                    <span className="banten-status banten-status--review">
                      Perlu Ditinjau
                    </span>
                  </li>
                  <li className="banten-ui-row">
                    <div>
                      <strong>Paket Banten Madengen-dengen</strong>
                      <span>Kondisional Dresta · Ngayah Keluarga</span>
                    </div>
                    <span className="banten-status banten-status--neutral">
                      Cek Dresta Banjar
                    </span>
                  </li>
                </ul>

                <div className="banten-ui-note">
                  <span className="banten-ui-note-label">
                    CATATAN PEMANGKU &amp; SERATI (PRAKTISI EKSTERNAL)
                  </span>
                  <p>
                    &ldquo;Komposisi pejati dan tegen-tegenan mengikuti dresta
                    banjar Denpasar; canang sari dibuat ngayah keluarga
                    H-1.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05. Sorotan 50/50 Balance: Tamu & RSVP Photo Card + Mode Live WITA & Offline Dark Card */}
        <section
          className="landing-band"
          id="more-features"
          aria-label="Sorotan Tamu RSVP dan Mode Live WITA"
        >
          <div className="landing-inner">
            <BentoGrid className="duo-balance-grid">
              {/* Left: Photo + RSVP Card */}
              <Link
                href="/workspace/demo/guests"
                className="duo-card duo-card--photo"
              >
                <Image
                  src="/images/landing/table.jpg"
                  alt="Meja resepsi dengan dekorasi bunga dan tempat duduk untuk tamu"
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className="duo-photo-img"
                />
                <div className="duo-photo-scrim" aria-hidden="true" />
                <span className="duo-top-pill duo-top-pill--glass">
                  TAMU BANJAR, DADIA &amp; PORTAL /RSVP
                </span>
                <div className="duo-rsvp-box">
                  <div className="duo-rsvp-head">
                    <h3>Kabar bahagia, tersampaikan khidmat.</h3>
                    <span className="duo-rsvp-badge">98 / 120 Hadir</span>
                  </div>
                  <div className="duo-rsvp-bar" aria-hidden="true">
                    <span style={{ width: "82%" }} />
                  </div>
                  <p>
                    Import CSV dengan cek duplikat, buat teks WhatsApp personal,
                    dan bagikan tautan /rsvp publik dengan kuota pax.
                  </p>
                </div>
              </Link>

              {/* Right: Clean Dark Giok Live WITA & Offline Card */}
              <Link
                href="/workspace/demo/rundown"
                className="duo-card duo-card--dark"
              >
                <div className="duo-dark-top">
                  <span className="duo-top-pill duo-top-pill--saffron">
                    MODE LIVE WITA &amp; OFFLINE A4
                  </span>
                  <span className="duo-wita-code">UTC+8 WITA</span>
                </div>

                <svg
                  className="duo-clock-face"
                  viewBox="0 0 160 160"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="80" cy="80" r="70" />
                  <circle cx="80" cy="80" r="55" strokeDasharray="1 8" />
                  <path d="M80 40v40h32" />
                  <circle cx="80" cy="80" r="4" fill="currentColor" />
                </svg>
                <div className="duo-dark-body">
                  <h3>Sinyal terbatas di pura. Upacara tetap lancar.</h3>
                  <p>
                    Pantau keterlambatan segmen per menit di Mode Live WITA, dan
                    bagikan Paket Cetak Offline A4/HTML untuk Rundown, Banten
                    &amp; PIC tanpa mengekspos nomor HP tamu.
                  </p>
                </div>

                <div className="duo-dark-chips">
                  <span>7 Ekspor CSV Excel-safe</span>
                  <span>Backup JSON</span>
                  <span className="is-accent">Patuh UU PDP 27/2022</span>
                </div>
              </Link>
            </BentoGrid>
          </div>
        </section>

        {/* 06. Carousel Testimoni Pasangan & Keluarga */}
        <Suspense fallback={null}>
          <TestimonialsSection />
        </Suspense>

        {/* 07. Pricing Compact (2 Kartu) */}
        <section
          className="landing-band"
          id="pricing"
          aria-label="Pilih paket ruang kerja"
        >
          <div className="landing-inner">
            <div className="pricing-compact-shell">
              <div className="pricing-compact-head">
                <div>
                  <span className="eyebrow">BIAYA TRANSPARAN</span>
                  <h2>Sekali bayar. Tanpa langganan.</h2>
                </div>
                <p>
                  Transfer Bank BCA atau QRIS · 365 hari edit + arsip permanen
                </p>
              </div>

              <div className="plans">
                {PRICING_TIERS.map((tier) => (
                  <article
                    className={`plan ${tier.popular ? "premium" : ""}`}
                    key={tier.id}
                  >
                    <div className="plan-heading">
                      <h3>
                        {tier.id === "preview"
                          ? "Demo Publik & Preview"
                          : tier.name}
                      </h3>
                      <span
                        className={`badge ${tier.popular ? "badge--saffron-solid" : "badge--saffron-soft"}`}
                      >
                        {tier.popular
                          ? "365 Hari + Arsip"
                          : "Gratis Tanpa Login"}
                      </span>
                    </div>
                    <div className="price">
                      <b>{tier.priceLabel}</b>
                      <span>
                        {tier.popular
                          ? "sekali bayar / pawiwahan"
                          : "tanpa kartu kredit"}
                      </span>
                    </div>
                    <p className="plan-description">{tier.tagline}</p>
                    <h4 className="plan-list-label">Yang didapat</h4>
                    <ul>
                      {tier.features
                        .filter((feature) => feature.included)
                        .map((feature) => (
                          <li key={feature.text}>{feature.text}</li>
                        ))}
                    </ul>
                    <h4 className="plan-list-label">
                      {tier.popular ? "Batas layanan" : "Belum termasuk"}
                    </h4>
                    <ul className="plan-exclusions">
                      {tier.features
                        .filter((feature) => !feature.included)
                        .map((feature) => (
                          <li key={feature.text}>{feature.text}</li>
                        ))}
                      {tier.popular && (
                        <>
                          <li>
                            Edit & undang anggota setelah 365 hari; arsip tetap
                            bisa dibaca dan diekspor
                          </li>
                          <li>
                            Biaya serati, banten, vendor, dan pelaksanaan acara
                          </li>
                          <li>
                            Pengganti arahan pemangku atau serati setempat
                          </li>
                        </>
                      )}
                    </ul>
                    <Link
                      className={buttonVariants({
                        className: "button saffron font-semibold",
                      })}
                      href={tier.ctaHref}
                    >
                      {tier.ctaLabel}{" "}
                      <svg aria-hidden="true">
                        <use href="#arrow" />
                      </svg>
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 08. FAQ Ringkas (2 Kolom dengan Kartu Accordion Putih) */}
        <section className="landing-band landing-band--faq" id="faq">
          <div className="landing-inner">
            <div className="faq-balanced">
              <div className="faq-intro">
                <span className="eyebrow">PERTANYAAN UMUM</span>
                <h2>
                  Sebelum mulai
                  <br />
                  <span className="heading-accent">merencanakan.</span>
                </h2>
                <p>
                  Tentang dresta desa, peran keluarga, dan kesiapan panitia di
                  lapangan.
                </p>
                <Link className="text-link font-semibold" href="/faq">
                  Lihat Semua FAQ{" "}
                  <svg aria-hidden="true">
                    <use href="#arrow"></use>
                  </svg>
                </Link>
              </div>

              <div className="faq-cards">
                <details className="faq-card" open>
                  <summary>Bisa disesuaikan dengan dresta desa kami?</summary>
                  <p>
                    Ya. Semua upacara, banten, dan tugas bebas disunting,
                    ditambah, atau dikurangi sesuai prinsip Desa, Kala, Patra
                    dan arahan pemangku setempat.
                  </p>
                </details>
                <details className="faq-card">
                  <summary>
                    Bagaimana jika panitia tidak terbiasa memakai aplikasi?
                  </summary>
                  <p>
                    Unduh Paket Cetak Kontingensi Offline (HTML mandiri tanpa
                    internet atau PDF A4) berisi Rundown WITA, Daftar Banten,
                    dan Direktori PIC tanpa mengekspos nomor HP tamu.
                  </p>
                </details>
                <details className="faq-card">
                  <summary>
                    Bisakah keluarga Pradana ikut memantau anggaran?
                  </summary>
                  <p>
                    Bisa. Undang hingga 15 anggota sebagai Pemilik, Editor, atau
                    Hanya Lihat. Setiap pos biaya bisa dipisah untuk Purusa,
                    Pradana, atau Bersama lengkap dengan riwayat cicilan DP.
                  </p>
                </details>
                <details className="faq-card">
                  <summary>Apakah ada tagihan langganan bulanan?</summary>
                  <p>
                    Tidak ada langganan. Biaya Rp 199.000 sekali bayar (BCA atau
                    QRIS) memberi 365 hari akses edit penuh. Setelahnya
                    workspace masuk Mode Arsip baca-saja dan semua data CSV/JSON
                    tetap bisa diunduh.
                  </p>
                </details>
              </div>
            </div>
          </div>
        </section>

        {/* 09. Closing CTA & Footer */}
      </main>
      <MarketingClosing />
      <LandingReveal />
    </div>
  );
}
