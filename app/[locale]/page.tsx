import Link from "next/link";
import { getSession } from "@/auth";
import { getTranslations } from "next-intl/server";
import { Bricolage_Grotesque } from "next/font/google";
import AnimatedTaskCard from "@/components/AnimatedTaskCard";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export default async function HomePage() {
  const session = await getSession();
  const t = await getTranslations();

  const features = [
    {
      number: "01",
      title: t("home.feature1Title"),
      desc: t("home.feature1Desc"),
    },
    {
      number: "02",
      title: t("home.feature2Title"),
      desc: t("home.feature2Desc"),
    },
    {
      number: "03",
      title: t("home.feature3Title"),
      desc: t("home.feature3Desc"),
    },
    {
      number: "04",
      title: t("home.feature4Title"),
      desc: t("home.feature4Desc"),
    },
  ];

  return (
    <main className="theme-page min-h-screen bg-[#0b1038] text-white">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">

        {/* HEADER */}
        <header className="relative flex items-center justify-between border-b border-white/10 py-5 pr-24 sm:pr-28">

          <Link
            href="/"
            className={`${bricolage.className} text-xl font-bold tracking-tight`}
          >
            Sortify
          </Link>

          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-3 sm:flex">

            <span className="hero-top-button rounded-md bg-[#b83cff] px-3 py-1 text-[10px] font-bold uppercase tracking-wide">
              Web-Anwendung
            </span>

            <span className="hero-top-button rounded-md bg-[#7c3aed] px-3 py-1 text-[10px] font-bold uppercase tracking-wide">
              To-Do Management
            </span>
          </div>

        </header>

        {/* HERO */}
        <section className="py-16 sm:py-20">

          <div className="max-w-4xl">

            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#c084fc]">
              {t("home.eyebrow")}
            </p>

            <h1
              className={`${bricolage.className} text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl`}
            >
              {t("home.headlineLine1")}
              <br />
              <span className="text-[#c084fc]">
                {t("home.headlineLine2")}
              </span>
            </h1>

            {/* PURPLE LINE */}
            <div className="mt-8 h-[2px] w-full bg-[#8b5cf6]" />

            <p className="mt-8 max-w-2xl text-base leading-7 hero-description sm:text-lg">
              {t("home.subtitle")}
            </p>

            <div className="mt-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <div className="w-full">
                <AnimatedTaskCard />
              </div>

              <div className="flex justify-center lg:justify-end">
                <img
                  src="/fc0860d0-bdb1-4d1d-9a08-73d76c8f29af.png"
                  alt="Illustration de gestion des tâches"
                  className="w-full max-w-[420px] object-contain"
                />
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {session ? (
                <Link
                  href="/todos"
                  className="rounded-md bg-[#8b5cf6] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#7c3aed]"
                >
                  {t("home.goToTasks")}
                </Link>
              ) : (
                <>
                  <Link
                    href="/signup"
                    className="rounded-md bg-[#8b5cf6] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#7c3aed]"
                  >
                    {t("common.register")}
                  </Link>
                  <Link
                    href="/login"
                    className="rounded-md border border-[#8b5cf6] bg-white px-6 py-3 text-sm font-semibold text-[#7c3aed] transition hover:bg-[#f5f3ff]"
                  >
                    {t("common.login")}
                  </Link>
                </>
              )}
            </div>

          </div>

        </section>

        {/* PROJECT OVERVIEW */}
        <section className="border-t border-white/10 py-12">

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {features.map((feature) => (
              <div
                key={feature.number}
                className="group rounded-lg border border-white/10 bg-white/[0.03] p-5 transition hover:border-[#8b5cf6]/60 hover:bg-white/[0.05]"
              >

                <span className="text-xs font-bold text-[#a78bfa]">
                  {feature.number}
                </span>

                <h3 className="hero-feature-title mt-4 text-base font-semibold">
                  {feature.title}
                </h3>

                <p className="hero-feature-description mt-2 text-sm leading-6">
                  {feature.desc}
                </p>

              </div>
            ))}

          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="border-t border-white/10 py-12">

          <div className="space-y-5">

            <div className="flex gap-5 border-l-2 border-[#8b5cf6] pl-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#a78bfa]">
                  Schritt 01
                </p>

                <h3 className="hero-step-title mt-1 font-semibold">
                  Aufgaben erstellen
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-400">
                  Neue Aufgaben können schnell und übersichtlich angelegt
                  werden.
                </p>
              </div>
            </div>

            <div className="flex gap-5 border-l-2 border-[#8b5cf6] pl-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#a78bfa]">
                  Schritt 02
                </p>

                <h3 className="hero-step-title mt-1 font-semibold">
                  Aufgaben organisieren
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-400">
                  Aufgaben können kategorisiert und nach ihrem Status
                  organisiert werden.
                </p>
              </div>
            </div>

            <div className="flex gap-5 border-l-2 border-[#8b5cf6] pl-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#a78bfa]">
                  Schritt 03
                </p>

                <h3 className="hero-step-title mt-1 font-semibold">
                  Fortschritt verfolgen
                </h3>

                <p className="mt-1 text-sm leading-6 text-slate-400">
                  Der aktuelle Stand jeder Aufgabe bleibt jederzeit
                  nachvollziehbar.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-white/10 py-8">

          <div className="flex flex-col gap-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">

            <span>
              © 2026 Sortify
            </span>

            <span>
              {t("home.footerTagline")}
            </span>

          </div>

        </footer>

      </div>
    </main>
  );
}