import { getLocale, getTranslations } from "next-intl/server";

export default async function AnimatedTaskCard() {
  const t = await getTranslations();
  const locale = await getLocale();

  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + 7);

  const formattedDueDate = new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(dueDate);

  return (
    <div className="relative w-full max-w-xl">

      {/* CARTES ARRIÈRE */}
      <div className="absolute inset-0 translate-x-3 translate-y-3 -rotate-2 rounded-2xl bg-white/60 ring-1 ring-black/5" />
      <div className="absolute inset-0 -translate-x-2 translate-y-1 rotate-1 rounded-2xl bg-white/80 ring-1 ring-black/5" />

      {/* CARTE PRINCIPALE */}
      <div className="animated-task-card relative rounded-2xl border px-5 py-4 shadow-xl">

        {/* LIGNE PRINCIPALE */}
        <div className="grid grid-cols-[12px_minmax(0,1fr)_110px] items-center gap-4">

          {/* POINT DE STATUT */}
          <span className="status-demo-box rounded-full" />

          {/* TITRE */}
          <p className="animated-task-title min-w-0 break-words text-base font-semibold leading-tight">
            {t("home.demoTaskTitle")}
          </p>

          {/* STATUT */}
          <div className="relative h-8">
            <span className="status-demo-pill-1 absolute inset-0 flex items-center justify-center rounded-full bg-zinc-200 px-3 text-xs font-semibold text-zinc-700">
              {t("taskForm.statusOpen")}
            </span>

            <span className="status-demo-pill-2 absolute inset-0 flex items-center justify-center rounded-full bg-amber-100 px-3 text-xs font-semibold text-amber-700">
              {t("taskForm.statusInProgress")}
            </span>

            <span className="status-demo-pill-3 absolute inset-0 flex items-center justify-center rounded-full bg-green-500 px-3 text-xs font-semibold text-white">
              {t("taskForm.statusDone")}
            </span>
          </div>
        </div>

        {/* INFORMATIONS */}
        <div className="mt-4 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">

          <span className="animated-task-secondary">
            {t("dashboard.dueDate")}: {formattedDueDate}
          </span>

          <span className="animated-task-secondary sm:text-right">
            {t("dashboard.assignedTo")}: Max Mustermann
          </span>

        </div>

        {/* CATÉGORIE + TAG */}
        <div className="mt-4 flex flex-wrap items-center gap-2">

          <span className="animated-task-category rounded-md border px-3 py-1.5 text-xs font-medium">
            {t("home.demoCategory")}
          </span>

          <span className="animated-task-tag rounded-full px-3 py-1.5 text-xs font-medium">
            #{t("home.demoTag")}
          </span>

        </div>

      </div>
    </div>
  );
}
