import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/auth";
import { registerAction, signInWithGoogle } from "@/lib/actions";
import { getTranslations } from "next-intl/server";

export default async function SignupPage() {
  const session = await getSession();
  if (session) redirect("/todos");

  const t = await getTranslations();

  return (
    <main className="theme-page flex min-h-screen items-center justify-center bg-[#0b1038] px-4 text-white">
      <div className="theme-card w-full max-w-md rounded-3xl border border-white/10 bg-[#111747] p-6 shadow-xl">
        <header className="mb-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#c084fc]">
            {t("common.appName")}
          </p>
          <h1 className="mt-3 text-2xl font-semibold text-white">
            {t("common.createAccount")}
          </h1>
        </header>

        <form action={signInWithGoogle}>
          <button
            type="submit"
            className="auth-google w-full rounded-md border border-black/10 bg-black/[0.03] px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-black/[0.08] dark:border-white/15 dark:bg-white/10 dark:!text-white dark:hover:bg-white/15"
          >
            Google
          </button>
        </form>

        <div className="my-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xs text-slate-400">{t("common.or")}</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <form action={registerAction} className="space-y-4">
          <input
            type="text"
            name="name"
            required
            placeholder={t("common.name")}
            className="theme-input w-full rounded-md border border-white/15 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 focus:border-[#8b5cf6] focus:ring-2 focus:ring-[#8b5cf6]/30"
          />
          <input
            type="email"
            name="email"
            required
            placeholder={t("common.email")}
            className="theme-input w-full rounded-md border border-white/15 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 focus:border-[#8b5cf6] focus:ring-2 focus:ring-[#8b5cf6]/30"
          />
          <input
            type="password"
            name="password"
            required
            minLength={8}
            placeholder={t("common.password")}
            className="theme-input w-full rounded-md border border-white/15 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 focus:border-[#8b5cf6] focus:ring-2 focus:ring-[#8b5cf6]/30"
          />
          <button
            type="submit"
            className="theme-auth-primary w-full rounded-md bg-[#8b5cf6] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#7c3aed]"
          >
            {t("common.register")}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-slate-400">
          {t("common.alreadyAccount")} {" "}
          <Link href="/login" className="auth-login-link font-medium text-slate-900 hover:text-slate-700 hover:underline dark:!text-white dark:hover:text-white/80">
            {t("common.login")}
          </Link>
        </p>
      </div>
    </main>
  );
}
