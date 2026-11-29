import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarHeart,
  CheckCircle2,
  Flower2,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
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
    <div className="relative z-10 mx-auto flex h-full w-full max-w-md flex-col justify-between gap-4">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e4c874]/30 bg-[#e4c874]/10 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-[#e4c874] uppercase">
          <Sparkles className="h-3 w-3" />
          Workspace Pawiwahan
        </span>
        <p className="font-editorial text-[24px] leading-[1.15] font-normal tracking-tight text-white xl:text-[28px]">
          Lanjutkan persiapan suci{" "}
          <em className="text-[#e4c874] italic">bersama keluarga.</em>
        </p>
        <p className="text-xs leading-relaxed text-[#c9d3c7]">
          Pantau kesiapan upacara, banten, anggaran adat, hingga jadwal hari-H
          dalam satu ruang kerja kolaboratif.
        </p>
      </div>

      {/* Floating UI Preview Card */}
      <div className="w-full">
        <Card className="border-white/15 bg-white p-4 text-foreground shadow-2xl">
          <div className="flex items-start justify-between gap-2 border-b border-zinc-200/80 pb-2.5">
            <div>
              <p className="text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
                Memadik · Gianyar
              </p>
              <p className="font-editorial mt-0.5 text-lg font-semibold text-foreground">
                Rama &amp; Sita
              </p>
            </div>
            <Badge className="rounded-full border border-emerald-200 bg-emerald-50 text-[10px] font-semibold text-emerald-800">
              Terhubung
            </Badge>
          </div>

          <div className="mt-3 space-y-1.5 text-xs">
            <div className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-3 py-1.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#233f36]/10 text-foreground">
                  <CalendarHeart className="h-3.5 w-3.5" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Mekala-kalaan</p>
                  <p className="text-[10px] text-zinc-500">
                    Rangkaian Utama · 09:00 WITA
                  </p>
                </div>
              </div>
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            </div>

            <div className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-3 py-1.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-500/15 text-amber-800">
                  <Flower2 className="h-3.5 w-3.5" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    Banten Pejati &amp; Tegenan
                  </p>
                  <p className="text-[10px] text-zinc-500">
                    Serati Ni Wayan Sari
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                Siap
              </span>
            </div>

            <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-3 py-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5 font-medium text-zinc-600">
                  <Wallet className="h-3.5 w-3.5 text-foreground" />
                  Alokasi Anggaran
                </span>
                <span className="font-semibold text-foreground">65%</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200">
                <div className="h-full w-[65%] rounded-full bg-[#233f36]" />
              </div>
            </div>
          </div>
        </Card>

        {/* Floating Mini Readiness Pill */}
        <div
          className="mt-2.5 flex items-center justify-between rounded-2xl border border-white/15 px-3.5 py-2 text-xs shadow-lg backdrop-blur-md"
          style={{ backgroundColor: "rgba(35, 63, 54, 0.92)" }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold"
              style={{ backgroundColor: "#e4c874", color: "#233f36" }}
            >
              84%
            </div>
            <div>
              <p className="font-semibold text-white">Indeks Kesiapan</p>
              <p className="text-[10px] text-[#c9d3c7]">
                12 dari 14 item banten terverifikasi
              </p>
            </div>
          </div>
          <Users className="h-4 w-4 text-[#e4c874]" />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-[#c9d3c7]">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[#e4c874]" />
          Prinsip Desa, Kala, Patra
        </span>
        <span className="text-[#e4c874]">Patemon Workspace</span>
      </div>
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
        <Card className="border-white/15 bg-white p-4 text-foreground shadow-2xl">
          <p className="text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
            Yang Anda Dapatkan
          </p>
          <p className="font-editorial mt-0.5 text-lg font-semibold text-foreground">
            Panduan Terstruktur Bali
          </p>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <span
              className="rounded-full px-2.5 py-0.5 text-[11px] font-medium text-white"
              style={{ backgroundColor: "#233f36" }}
            >
              Memadik
            </span>
            <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-foreground">
              Ngerorod
            </span>
            <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-foreground">
              Nyentana
            </span>
          </div>

          <div className="mt-3 space-y-2 border-t border-zinc-200/80 pt-3 text-xs">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <div>
                <p className="font-semibold text-foreground">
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
                <p className="font-semibold text-foreground">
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
                <p className="font-semibold text-foreground">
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
    <div className="grid min-h-dvh w-full grid-cols-1 lg:grid-cols-2">
      {/* Left Page: Form */}
      <div className="flex min-h-dvh flex-col justify-between bg-white px-6 py-5 sm:px-10 sm:py-6 lg:px-14 lg:py-7">
        <div className="mx-auto flex w-full max-w-md items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-opacity hover:opacity-80"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#e4c874]/40 text-sm text-[#e4c874]"
              style={{ backgroundColor: "#233f36" }}
            >
              ✳
            </span>
            <span className="font-editorial text-xl font-bold tracking-tight">
              patemon<span className="text-amber-600">.</span>
            </span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Beranda</span>
          </Link>
        </div>

        <div className="mx-auto my-auto w-full max-w-md py-4">
          <div className="mb-4 space-y-1">
            <h1 className="font-editorial text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {title}
            </h1>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>

          {children}
        </div>

        <div className="mx-auto w-full max-w-md border-t border-zinc-200/80 pt-3.5 text-center text-xs text-muted-foreground">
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
