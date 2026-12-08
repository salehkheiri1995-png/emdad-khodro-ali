import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import LoginForm from "@/components/admin/LoginForm";
import { isAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "ورود به پنل مدیریت",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect("/admin");
  const settings = await getSettings();

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink px-5 py-16">
      <div className="grid-pattern absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-amber/10 blur-3xl" aria-hidden="true" />
      <div className="relative w-full max-w-md">
        <Link href="/" className="mb-8 flex items-center justify-center gap-3 text-white">
          <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-amber">
            {settings.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={settings.logo} alt="" className="h-full w-full object-contain p-1.5" />
            ) : (
              <span className="text-lg font-black text-ink">ا</span>
            )}
          </span>
          <span>
            <span className="block text-lg font-black">{settings.businessName}</span>
            <span className="block text-xs text-white/60">پنل مدیریت محتوا</span>
          </span>
        </Link>
        <div className="card p-6 sm:p-8">
          <h1 className="text-xl font-black text-ink">ورود به پنل</h1>
          <p className="mt-1 pb-4 text-sm text-ink/65">برای مدیریت محتوا رمز عبور را وارد کنید.</p>
          <LoginForm />
        </div>
        <p className="mt-5 text-center text-xs text-white/60">
          <Link href="/" className="hover:text-amber-700">بازگشت به سایت</Link>
        </p>
      </div>
    </div>
  );
}
