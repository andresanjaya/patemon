"use client";

import React, { Suspense } from "react";
import { usePathname } from "next/navigation";
import { FloatingNavbar } from "./floating-navbar";
import { MarketingClosing } from "@/components/landing/marketing-closing";
import "@/app/editorial-landing.css";
import "@/app/landing-home.css";
import "@/app/planning-entry.css";
import "@/app/public-shell.css";

interface AppShellProps {
  children: React.ReactNode;
}

function AppShellInner({ children }: AppShellProps) {
  const pathname = usePathname();

  // Match workspace dashboards and admin portal (both have dedicated dashboard shells)
  const isDashboardRoute = Boolean(
    pathname &&
    ((pathname.startsWith("/workspace/") &&
      !pathname.startsWith("/workspace/new")) ||
      pathname.startsWith("/admin"))
  );

  if (isDashboardRoute) {
    return <>{children}</>;
  }

  // Home keeps its photo hero, floating navigation, and full closing CTA.
  if (pathname === "/") {
    return <>{children}</>;
  }

  // Auth pages use a dedicated distraction-free 2-side layout without navbar or footer
  const isAuthRoute = Boolean(
    pathname &&
    (pathname === "/login" ||
      pathname === "/register" ||
      pathname === "/reset-password" ||
      pathname === "/update-password")
  );

  if (isAuthRoute) {
    return (
      <div className="il-editorial bg-background text-foreground flex min-h-screen flex-col">
        <main className="flex-1">{children}</main>
      </div>
    );
  }

  // Shared marketing/account shell (/workspaces, /profile, /workspace/new, /pricing, /faq, etc.)
  return (
    <div
      data-editorial-page="public"
      data-public-page={pathname === "/workspaces" ? "workspaces" : undefined}
      className="il-editorial public-shell flex min-h-screen flex-col"
    >
      <FloatingNavbar solid fullWidth />
      <main id="main" className="public-shell-main flex-1">
        {children}
      </main>
      <MarketingClosing variant="simple" />
    </div>
  );
}

/**
 * AppShell separates the public marketing/auth layout from the workspace dashboard layout (Issue #77).
 * - Public/account routes use a full-width navigation and compact editorial footer.
 * - Auth routes render distraction-free without Navbar or Footer.
 * - Workspace routes (/workspace/[weddingId]/*) render children cleanly inside the Demo 10 WorkspaceShell.
 */
export function AppShell(props: AppShellProps) {
  return (
    <Suspense fallback={<div className="flex min-h-screen flex-col" />}>
      <AppShellInner {...props} />
    </Suspense>
  );
}
