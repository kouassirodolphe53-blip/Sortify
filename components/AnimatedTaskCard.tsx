import { getTranslations } from "next-intl/server";

export default async function AnimatedTaskCard() {
  const t = await getTranslations();

  return (
    <div className="relative max-w-md">

      {/* Cartes arrière */}
      <div className="absolute inset-0 translate-x-3 translate-y-3 -rotate-3 rounded-3xl bg-white/60 ring-1 ring-black/5" />
      <div className="absolute inset-0 -translate-x-2 translate-y-1 rotate-2 rounded-3xl bg-white/80 ring-1 ring-black/5" />

      {/* CARTE PRINCIPALE */}
      <div className="animated-task-card relative rounded-3xl p-6 shadow-xl">

        {/* Titre */}
        <div className="flex items-center gap-3">

          {/* Petit carré animé */}
          <div className="status-demo-box relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-4">

            <svg
              className="status-demo-check h-7 w-7"
              viewBox="0 0 16 12"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 6L6 11L15 1"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

          </div>

          <p className="animated-task-title text-2xl font-bold">
            {t("home.demoTaskTitle")}
          </p>
        </div>

        {/* Statut */}
        <div className="relative mt-10 h-10">

          <span className="status-demo-pill-1 absolute inline-flex rounded-full bg-zinc-200 px-4 py-2 text-sm font-semibold text-zinc-700">
            {t("taskForm.statusOpen")}
          </span>

          <span className="status-demo-pill-2 absolute inline-flex rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-700">
            {t("taskForm.statusInProgress")}
          </span>

          <span className="status-demo-pill-3 absolute inline-flex rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-white">
            {t("taskForm.statusDone")}
          </span>

        </div>

        {/* Tag + catégorie */}
        <div className="mt-10 flex flex-wrap items-center gap-3">

          <span className="rounded-full bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-600">
            #{t("home.demoTag")}
          </span>

          <span className="animated-task-secondary text-sm">
            {t("home.demoCategory")}
          </span>

        </div>

      </div>
    </div>
  );
}
