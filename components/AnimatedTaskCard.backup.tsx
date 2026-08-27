import { getTranslations } from "next-intl/server";

export default async function AnimatedTaskCard() {
  const t = await getTranslations();

  return (
    <div className="relative max-w-md">
      <div className="absolute inset-0 translate-x-3 translate-y-3 -rotate-3 rounded-3xl bg-white/60 ring-1 ring-black/5" />
      <div className="absolute inset-0 -translate-x-2 translate-y-1 rotate-2 rounded-3xl bg-white/80 ring-1 ring-black/5" />

      <div className="relative rounded-3xl bg-white p-6 shadow-xl ring-1 ring-black/5">
        <div className="flex items-center gap-3">
          <div className="status-demo-box relative flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2">
            <svg
              className="status-demo-check h-4 w-4 text-white"
              viewBox="0 0 16 12"
              fill="none"
            >
              <path
                d="M1 6L6 11L15 1"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <p className="font-semibold text-zinc-900">
            {t("home.demoTaskTitle")}
          </p>
        </div>

        <div className="relative mt-5 h-7">
          <span className="status-demo-pill-1 absolute inline-flex rounded-full bg-zinc-200 px-3 py-1 text-xs font-semibold text-zinc-700">
            {t("taskForm.statusOpen")}
          </span>

          <span className="status-demo-pill-2 absolute inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
            {t("taskForm.statusInProgress")}
          </span>

          <span className="status-demo-pill-3 absolute inline-flex rounded-full bg-green-500 px-3 py-1 text-xs font-semibold text-white">
            {t("taskForm.statusDone")}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-600">
            #{t("home.demoTag")}
          </span>

          <span className="text-xs text-zinc-400">
            {t("home.demoCategory")}
          </span>
        </div>
      </div>
    </div>
  );
}
