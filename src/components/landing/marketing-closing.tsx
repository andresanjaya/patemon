import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { buttonVariants } from "@/components/ui/button";
import { formatSupportWhatsAppLink } from "@/features/payments/support";
import { cn } from "@/lib/utils";

export function MarketingClosing({
  variant = "full",
}: {
  variant?: "full" | "simple";
}) {
  return (
    <section
      className={cn(
        "closing marketing-closing marketing-closing--home",
        variant === "simple" && "marketing-closing--simple"
      )}
    >
      {variant === "full" && (
        <>
          <span className="eyebrow">AWAL CERITA BAHAGIA KALIAN</span>
          <h2>
            Kurangi beban administrasi.
            <br />
            <em>Hadir seutuhnya di hari bahagia.</em>
          </h2>
          <p>
            Jelajahi demo tanpa login bersama keluarga. Aktifkan ruang privat
            saat siap.
            <br />
            Rp 199.000 sekali bayar (365 hari edit + arsip).
          </p>
          <div className="closing-actions">
            <Link
              href="/workspace/demo"
              className={buttonVariants({
                className: "button saffron closing-primary",
              })}
            >
              Coba Demo Interaktif <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </>
      )}

      <footer className="site-footer">
        <div className="footer">
          <Link className="logo" aria-label="Patemon home" href="/#top">
            <BrandLogo inverse />
          </Link>
          <nav className="footer-links" aria-label="Footer navigation">
            <Link href="/#features">Fitur Utama</Link>
            <Link href="/#how-it-works">Cara Kerja</Link>
            <Link href="/#principles">Prinsip Adat</Link>
            <Link href="/pricing">Biaya &amp; Paket</Link>
            <Link href="/faq">Bantuan / FAQ</Link>
            <Link href="/workspace/demo">Demo Interaktif</Link>
            <a
              href={formatSupportWhatsAppLink({ category: "other" })}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-support inline-flex items-center gap-1.5"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Bantuan WhatsApp</span>
            </a>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© 2026 patemon. Tradisi terjaga, keluarga terhubung.</span>
          <span className="footer-legal">
            <Link href="/privacy">Privasi (UU PDP)</Link>
            <Link href="/terms">Syarat &amp; Ketentuan</Link>
          </span>
        </div>
      </footer>
    </section>
  );
}
