import Link from "next/link";
import { KeyRound, ArrowLeft } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";

export default function ResetPasswordPage() {
  return (
    <div className="container mx-auto flex min-h-screen max-w-md items-center justify-center px-4 py-12">
      <Card className="w-full rounded-2xl border-[#d5d9ca] bg-white shadow-md">
        <CardHeader className="pb-4 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#233f36]/10 text-[#233f36]">
            <KeyRound className="h-6 w-6" />
          </div>
          <CardTitle className="font-editorial text-2xl font-bold text-[#233f36]">
            Lupa Kata Sandi?
          </CardTitle>
          <CardDescription>
            Masukkan email Anda untuk menerima instruksi pemulihan kata sandi
          </CardDescription>
        </CardHeader>

        <CardContent>
          <ResetPasswordForm />
        </CardContent>

        <CardFooter className="flex justify-center border-t border-[#ecece4] pt-4 text-center text-xs text-[#546359]">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 font-medium text-[#233f36] underline-offset-4 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke halaman Masuk
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
