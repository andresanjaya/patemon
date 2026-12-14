# Patemon Design System v1.1 ("Botanical Emerald & Marigold")

Logo aktif: [panduan identitas](public/brand/guide.html), [master SVG](public/brand/patemon-logo.svg), dan [versi reverse](public/brand/patemon-logo-reverse.svg). Gunakan `BrandLogo` untuk identitas aplikasi. Palet logo mengikuti referensi Andre (Deep Teal, Terracotta, Saffron Gold, Sand Ivory); token UI di bawah tetap berlaku.

Standar sistem desain resmi untuk Patemon (Platform Manajemen Pawiwahan Hindu Bali), dengan warna utama menggunakan **`primary-500` (`#1F5C45`)** dan **`secondary-500` (`#ECC054`)**.

Referensi visual live di FigCraft:
- **Design System Spec Board:** `figcraft://node/266287972353`
- **Standardized Landing Page:** `figcraft://node/266287972610`

---

## 1. Color Tokens (WCAG AA Verified)

### Primary: Botanical Emerald (`primary-500` = Main Green)
Hijau botanikal Bali yang hidup, segar, dan tidak terlalu gelap — digunakan langsung pada surface hijau utama (Showcase, Live WITA, Pricing Pro, Footer) maupun aksen teks di atas permukaan terang.

| Token | Hex | Role | WCAG AA Contrast |
|---|---|---|---|
| `--color-primary-700` | `#143F2F` | Deep anchor / dark hover | 11.70:1 vs `#FFFFFF` |
| `--color-primary-600` | `#184A37` | Inset card / active tab di dalam `primary-500` | 10.13:1 vs `#FFFFFF` · 5.90:1 vs `#ECC054` |
| `--color-primary-500` ★ | `#1F5C45` | **Main Brand Green** (surface utama, heading baris-2, eyebrow, link) | 7.85:1 vs `#FFFFFF` · 7.46:1 vs `#FAF9F6` |
| `--color-primary-400` | `#2F755A` | Subtle structural border di dalam `primary-500` | Structural hairline |
| `--color-primary-100` | `#E8F3EE` | Soft botanical pill / highlight tint | 6.91:1 vs `#1F5C45` |

### Secondary: Luminous Marigold (`secondary-500` = Main Gold)
Emas marigold Bali yang cerah, hangat, dan tetap elegan — lulus kontras AA baik sebagai tombol CTA (teks gelap) maupun aksen di atas `primary-500`.

| Token | Hex | Role | WCAG AA Contrast |
|---|---|---|---|
| `--color-secondary-500` ★ | `#ECC054` | **Main Secondary Gold** (Primary CTA, badges, aksen di atas `primary-500`) | 9.52:1 vs `#18221D` · 4.57:1 vs `#1F5C45` |
| `--color-secondary-600` | `#D6A83A` | Primary CTA hover state | 7.41:1 vs `#18221D` |
| `--color-secondary-100` | `#FDF5DF` | Soft gold badge fill | 8.54:1 vs `#5E420B` |
| `--color-secondary-900` | `#5E420B` | High-contrast text on soft gold pill | 8.54:1 vs `#FDF5DF` |

### Neutrals: Warm Limestone

| Token | Hex | Role | WCAG AA Contrast |
|---|---|---|---|
| `--color-canvas` | `#FAF9F6` | Main page ground | 15.52:1 vs `#18221D` |
| `--color-surface` | `#F2F0EA` | Secondary section band (Testimonials, Pricing) | 14.30:1 vs `#18221D` |
| `--color-card` | `#FFFFFF` | Elevated card white | 16.20:1 vs `#18221D` |
| `--color-border` | `#E4E1D8` | Standard 1px warm border | Structural hairline |
| `--color-border-strong` | `#D2CEC2` | Secondary control border / inactive dots | Structural |
| `--color-ink` | `#18221D` | Primary ink (headings, body emphasis) | 15.52:1 vs `#FAF9F6` |
| `--color-muted` | `#4E5A54` | Secondary body copy & captions | 6.84:1 vs `#FAF9F6` |
| `--color-muted-dark` | `#E2EFE9` | Secondary text on `primary-500` | 6.64:1 vs `#1F5C45` |
| `--color-obsidian` | `#1A1816` | Warm neutral Hero base & photo scrim | Zero green cast |

### Semantic Status

| Token | Background | Foreground | Usage |
|---|---|---|---|
| `success` | `#E8F3EE` | `#1F5C45` | `Disetujui Adat`, selesai (6.91:1) |
| `warning` | `#FDF5DF` | `#5E420B` | `Perlu Ditinjau`, perhatian (8.54:1) |
| `neutral` | `#EFECE4` | `#4E5A54` | `Cek Dresta Banjar`, netral (6.30:1) |

---

## 2. Typography Scale (8 Standardized Steps)

- **Sans-serif Utama:** `Manrope` / `Helvetica Neue`
- **Serif Brand & Emosi:** `Playfair Display` — dibatasi hanya untuk **wordmark `patemon.`**, **Hero peak italic** (*Tertata. Tenang. Damai.*), dan **Closing peak italic** (*Hadir seutuhnya di hari bahagia.*).

| Role | Font & Weight | Size / Line-Height | Tracking | Usage |
|---|---|---|---|---|
| `Display / Hero` | Sans Regular + Playfair Italic | `64px / 70px` | `-0.03em` | Hero `<h1>` |
| `H2 / Section` | Sans Bold + Reg Accent | `40px / 46px` | `-0.025em` | Semua section heading |
| `H3 / Card Title` | Sans Bold | `20px / 26px` | `-0.015em` | Judul kartu utama & pricing |
| `Body Lead` | Sans Regular | `16px / 26px` | `0` | Subheadline hero & intro utama |
| `Body Default` | Sans Regular | `14px / 22px` | `0` | Deskripsi kartu, FAQ, kutipan |
| `UI Label / CTA` | Sans Bold | `14px / 18px` | `0` | Tombol & tautan aksi |
| `Caption / Meta` | Sans Medium | `12px / 18px` | `0` | Metadata, output chip, footer |
| `Eyebrow / Micro` | Sans Bold Uppercase | `11px / 16px` | `+0.12em` | Kicker section & label status |

---

## 3. Spacing, Margin, Radius & Sizes (Strict 8px Grid)

- **Layout:** Artboard `1440px` · Content Margin X `64px`, max-width `1344px` · Section Gap `40px` · Band Padding `56px × 48px`
- **Shell publik:** Beranda memakai navbar floating dan footer `full` dengan gutter `32px` desktop, `24px` pada lebar `640–767px`, `12px` di bawah `640px`. Halaman publik lain memakai navbar sticky dalam alur layout dan footer `simple`, keduanya selebar layar tanpa sudut membulat. Logo memakai `BrandLogo` terbaru. Layout login dan dashboard tetap khusus.
- **Cards & Gaps:** Card Padding `32px` (Pricing/Featured) / `24px` (Standard) · Row Padding `14px × 16px` · Split Gap `48px` · Grid Gap `24px` (2–3 col) / `16px` (4 col)
- **Radii & Controls:** `r-band 32px` · `r-card 20px` · `r-inner 14px` · `r-pill 999px` · CTA Button `48px` · Carousel Controls `40×40px` · Status Badge `28px`
