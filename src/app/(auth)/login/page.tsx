import { Suspense } from "react";
import Link from "next/link";
import { AuthSplitShell } from "@/features/auth/components/auth-split-shell";
import { LoginForm } from "@/features/auth/components/login-form";

interface LoginPageProps {
  searchParams: Promise<{ redirectTo?: string; error?: string }>;
}

async function LoginFormWithParams({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  return (
    <LoginForm redirectTo={params.redirectTo} initialError={params.error} />
  );
}

export default function LoginPage(props: LoginPageProps) {
  return (
    <AuthSplitShell
      mode="login"
      title="Masuk ke Patemon"
      description="Akses workspace perencanaan pernikahan keluarga Anda"
      footer={
        <p>
          Belum memiliki akun?{" "}
          <Link
            href="/register"
            className="text-foreground font-semibold underline-offset-4 hover:underline"
          >
            Daftar sekarang
          </Link>
        </p>
      }
    >
      <Suspense fallback={<LoginForm />}>
        <LoginFormWithParams searchParams={props.searchParams} />
      </Suspense>
    </AuthSplitShell>
  );
}
