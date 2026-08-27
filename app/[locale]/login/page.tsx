import Image from "next/image";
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
    <main className="theme-page flex min-h-screen items-center justify-center px-4 py-10">
      <div className="flex w-full max-w-5xl items-center justify-center gap-10 lg:gap-16">

        {/* IMAGE GAUCHE */}
        <div className="hidden w-64 shrink-0 lg:block">
          <Image
            src="/fc0860d0-bdb1-4d1d-9a08-73d76c8f29af.png"
            alt="Illustration de gestion des tâches"
            width={520}
            height={520}
            className="h-auto w-full object-contain"
            priority
          />
        </div>

        {/* FORMULAIRE */}
        <div className="theme-card w-full max-w-md rounded-3xl border p-6 shadow-xl sm:p-8">

          <header className="mb-7 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#c084fc]">
              {t("common.appName")}
            </p>

            <h1 className="theme-login-title mt-3 text-2xl font-semibold">
              {t("common.login")}
            </h1>
          </header>

          <form action={signInWithGoogle}>
            <button
              type="submit"
              className="w-full rounded-md border border-black/10 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
            >
              Google
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-black/10 dark:bg-white/10" />

            <span className="text-xs text-slate-500 dark:text-slate-400">
              {t("common.or")}
            </span>

            <div className="h-px flex-1 bg-black/10 dark:bg-white/10" />
          </div>

          <form action={signInAction} className="space-y-4">

            <input
              type="email"
              name="email"
              required
              placeholder={t("common.email")}
              className="theme-input w-full rounded-md border border-black/10 bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#8b5cf6] focus:ring-2 focus:ring-[#8b5cf6]/30 dark:border-white/15 dark:bg-white/10 dark:text-white dark:placeholder:text-slate-400"
            />

            <input
              type="password"
              name="password"
              required
              placeholder={t("common.password")}
              className="theme-input w-full rounded-md border border-black/10 bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#8b5cf6] focus:ring-2 focus:ring-[#8b5cf6]/30 dark:border-white/15 dark:bg-white/10 dark:text-white dark:placeholder:text-slate-400"
            />

            <button
              type="submit"
              className="w-full rounded-md bg-[#8b5cf6] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#7c3aed] dark:text-white"
            >
              {t("common.login")}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
            {t("common.noAccount")}{" "}
            <Link
              href="/signup"
              className="font-semibold text-[#7c3aed] transition hover:text-[#6d28d9] hover:underline dark:text-[#c084fc] dark:hover:text-[#d8b4fe]"
            >
              {t("common.register")}
            </Link>
          </p>

          {/* IMAGE BAS */}
          <div className="mt-8 flex justify-center lg:hidden">
            <Image
              src="/garcon-ordinateur.png"
              alt="Garçon travaillant sur un ordinateur"
              width={420}
              height={420}
              className="h-auto w-56 object-contain"
            />
          </div>

        </div>

        {/* IMAGE DROITE */}
        <div className="hidden w-64 shrink-0 lg:block">
          <Image
            src="/garcon-ordinateur.png"
            alt="Garçon travaillant sur un ordinateur"
            width={420}
            height={420}
            className="h-auto w-full object-contain"
          />
        </div>

      </div>
    </main>
  );
}
