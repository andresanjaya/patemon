import { BrandLogo } from "@/components/brand-logo";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import "@/app/planning-entry.css";
import {
  ArrowLeft,
  CalendarHeart,
  CheckCircle2,
  Flower2,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Card } from "@/components/ui/card";

interface AuthSplitShellProps {
  mode: "login" | "register";
  title: string;
  description: string;
  footer: React.ReactNode;
  children: React.ReactNode;
}

function LoginVisualShowcase() {
  return (
    <div className="login-showcase relative z-10">
      <span className="login-kicker">
        RUANG BERSAMA, PERSIAPAN LEBIH TENANG
      </span>
      <h2>
        Tradisi terjaga.
        <br />
        <em>Keluarga terhubung.</em>
      </h2>
      <p>
        Lanjutkan rencana upacara, banten, dan anggaran. Satu tempat untuk
        menyatukan persiapan keluarga.
      </p>
      <Link
        href="/workspace/demo"
        className="login-product-preview"
        aria-label="Jelajahi contoh dashboard Patemon"
      >
        <span className="login-preview-bar">
          <span aria-hidden="true">{"\u25CF \u25CF \u25CF"}</span> Pratinjau
          workspace demo
        </span>
        <Image
          src="/images/landing/dashboard-overview.webp"
          alt="Dashboard demo Patemon: kesiapan pawiwahan, tugas, dan ringkasan anggaran"
          width={2880}
          height={1800}
          sizes="50vw"
          unoptimized
        />
      </Link>
      <div className="login-feature-list">
        <span>
          <Flower2 aria-hidden="true" />
          Banten sesuai dresta
        </span>
        <span>
          <Users aria-hidden="true" />
          Kolaborasi keluarga
        </span>
        <span>
          <CalendarHeart aria-hidden="true" />
          Rundown WITA
        </span>
      </div>
      <p className="login-adat-note">
        <ShieldCheck aria-hidden="true" />
        Tetap mengutamakan arahan pemangku dan serati setempat.
      </p>
    </div>
  );
}

function RegisterVisualShowcase() {
  return (
    <div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col justify-between gap-4">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e4c874]/30 bg-[#e4c874]/10 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-[#e4c874] uppercase">
          <Sparkles className="h-3 w-3" />
          Mulai Gratis
        </span>
        <p className="font-editorial text-[24px] leading-[1.15] font-normal tracking-tight text-white xl:text-[28px]">
          Satu ruang tenang untuk{" "}
          <em className="text-[#e4c874] italic">seluruh persiapan adat.</em>
        </p>
        <p className="text-xs leading-relaxed text-[#c9d3c7]">
          Buat akun untuk menyusun rangkaian upacara sesuai dresta keluarga dan
          berkolaborasi dengan orang tua maupun panitia.
        </p>
      </div>

      {/* Floating Setup Preview Card */}
      <div className="w-full">
        <Card className="text-foreground border-white/15 bg-white p-4 shadow-2xl">
          <p className="text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
            Yang Anda Dapatkan
          </p>
          <p className="font-editorial text-foreground mt-0.5 text-lg font-semibold">
            Panduan Terstruktur Bali
          </p>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <span
              className="rounded-full px-2.5 py-0.5 text-[11px] font-medium text-white"
              style={{ backgroundColor: "#233f36" }}
            >
              Memadik
            </span>
            <span className="text-foreground rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium">
              Ngerorod
            </span>
            <span className="text-foreground rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium">
              Nyentana
            </span>
          </div>

          <div className="mt-3 space-y-2 border-t border-zinc-200/80 pt-3 text-xs">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <div>
                <p className="text-foreground font-semibold">
                  Katalog 30+ Sarana &amp; Banten
                </p>
                <p className="text-[11px] text-zinc-500">
                  Sesuaikan pengadaan: Ngayah, Serati, atau Beli.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <div>
                <p className="text-foreground font-semibold">
                  Kolaborasi Keluarga &amp; PIC
                </p>
                <p className="text-[11px] text-zinc-500">
                  Undang keluarga dengan peran Pemilik, Editor, atau Pelihat.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <div>
                <p className="text-foreground font-semibold">
                  Buku Anggaran &amp; Rundown Hari-H
                </p>
                <p className="text-[11px] text-zinc-500">
                  Transparansi biaya Purusa, Pradana, dan daftar tamu RSVP.
                </p>
              </div>
            </div>
          </div>
        </Card>

        <div
          className="mt-2.5 flex items-center justify-between rounded-2xl border border-white/15 px-3.5 py-2 text-xs shadow-lg backdrop-blur-md"
          style={{ backgroundColor: "rgba(35, 63, 54, 0.92)" }}
        >
          <div>
            <p className="font-semibold text-white">
              Sekali Bayar per Pawiwahan
            </p>
            <p className="text-[10px] text-[#c9d3c7]">
              Coba gratis dulu · Tanpa biaya langganan bulanan
            </p>
          </div>
          <span
            className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
            style={{ backgroundColor: "#e4c874", color: "#233f36" }}
          >
            Rp 199rb
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-[#c9d3c7]">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[#e4c874]" />
          Data privat per keluarga
        </span>
        <span className="text-[#e4c874]">Tradisi terjaga</span>
      </div>
    </div>
  );
}

export function AuthSplitShell({
  mode,
  title,
  description,
  footer,
  children,
}: AuthSplitShellProps) {
  return (
    <div
      data-auth-mode={mode}
      className="grid min-h-dvh w-full grid-cols-1 lg:grid-cols-2"
    >
      {/* Left Page: Form */}
      <div className="flex min-h-dvh flex-col justify-between bg-white px-6 py-5 sm:px-10 sm:py-6 lg:px-14 lg:py-7">
        <div className="mx-auto flex w-full max-w-md items-center justify-between">
          <Link
            href="/"
            className="text-foreground inline-flex items-center gap-2 text-sm font-semibold transition-opacity hover:opacity-80"
          >
            <BrandLogo />
          </Link>

          <Link
            href="/"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Beranda</span>
          </Link>
        </div>

        <div className="mx-auto my-auto w-full max-w-md py-4">
          <div className="mb-4 space-y-1">
            <h1 className="font-editorial text-foreground text-2xl font-bold tracking-tight sm:text-3xl">
              {title}
            </h1>
            <p className="text-muted-foreground text-sm">{description}</p>
          </div>

          {children}
        </div>

        <div className="text-muted-foreground mx-auto w-full max-w-md border-t border-zinc-200/80 pt-3.5 text-center text-xs">
          {footer}
        </div>
      </div>

      {/* Right Page: Visual Showcase */}
      <div
        className="relative hidden min-h-dvh overflow-hidden px-8 py-6 text-white lg:flex lg:flex-col lg:justify-center xl:px-14 xl:py-7"
        style={{
          background:
            "linear-gradient(155deg, #1b322b 0%, #233f36 58%, #182c26 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#e4c874]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#314a41]/60 blur-3xl"
        />
        {mode === "login" ? (
          <LoginVisualShowcase />
        ) : (
          <RegisterVisualShowcase />
        )}
      </div>
    </div>
  );
}
