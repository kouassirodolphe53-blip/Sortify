import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/auth";
import { signInAction, signInWithGoogle } from "@/lib/actions";
import { getTranslations } from "next-intl/server";

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect("/todos");

  const t = await getTranslations();

  return (
    <main className="theme-page flex min-h-screen items-center justify-center bg-[#0b1038] px-4 text-white">
      <div className="theme-card w-full max-w-md rounded-3xl border border-white/10 bg-[#111747] p-6 shadow-xl sm:p-8">
        <header className="mb-7 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#c084fc]">
            {t("common.appName")}
          </p>
          <h1 className="mt-3 text-2xl font-semibold text-white">
            {t("common.login")}
          </h1>
        </header>

        <form action={signInWithGoogle}>
          <button
            type="submit"
            className="w-full rounded-md border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
          >
            Google
          </button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xs text-slate-400">{t("common.or")}</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <form action={signInAction} className="space-y-4">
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
            placeholder={t("common.password")}
            className="theme-input w-full rounded-md border border-white/15 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-400 focus:border-[#8b5cf6] focus:ring-2 focus:ring-[#8b5cf6]/30"
          />
          <button
            type="submit"
            className="theme-auth-primary w-full rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#0b1038] transition hover:bg-[#7c3aed]"
          >
            {t("common.login")}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          {t("common.noAccount")} {" "}
          <Link href="/signup" className="font-semibold text-white hover:text-white/80 hover:underline">
            {t("common.register")}
          </Link>
        </p>
      </div>
    </main>
  );
}
