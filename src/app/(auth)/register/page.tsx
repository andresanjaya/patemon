import { Suspense } from "react";
import Link from "next/link";
import { AuthSplitShell } from "@/features/auth/components/auth-split-shell";
import { RegisterForm } from "@/features/auth/components/register-form";

interface RegisterPageProps {
  searchParams: Promise<{ error?: string }>;
}

async function RegisterFormWithParams({ searchParams }: RegisterPageProps) {
  const params = await searchParams;
  return <RegisterForm initialError={params.error} />;
}

export default function RegisterPage(props: RegisterPageProps) {
  return (
    <AuthSplitShell
      mode="register"
      title="Mulai Rencana Pawiwahan"
      description="Buat akun untuk memulai workspace persiapan pernikahan adat Anda"
      footer={
        <p>
          Sudah memiliki akun?{" "}
          <Link
            href="/login"
            className="text-foreground font-semibold underline-offset-4 hover:underline"
          >
            Masuk di sini
          </Link>
        </p>
      }
    >
      <Suspense fallback={<RegisterForm />}>
        <RegisterFormWithParams searchParams={props.searchParams} />
      </Suspense>
    </AuthSplitShell>
  );
}
