import Link from "next/link";
import Image from "next/image";
import { clsx } from "clsx";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/auth";
import { signOutAction } from "@/lib/actions";
import CategorySelect from "@/components/CategorySelect";
import StatusSelect from "@/components/StatusSelect";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Bricolage_Grotesque } from "next/font/google";
import { ensureDefaultCategories } from "@/lib/categories";
import { getCategoryTranslationKey } from "@/lib/categories";
import type { Task, User, Category, Tag, Status } from "@prisma/client";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const PAGE_SIZE = 20;

const localeMap: Record<string, string> = {
  de: "de-DE",
  en: "en-US",
  fr: "fr-FR",
};

export default async function TodosPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;

  const session = await getSession();

  if (!session) {
    redirect(`/${locale}/login`);
  }

  const setupTaskTitles = [
    "Lo-Fi erstellen",
    "Prototyp erstellen",
    "Webseite designen und umsetzen",
    "Datenbank anbinden",
    "Haupt-CRUD-Funktion umsetzen",
    "Eigene Vertiefung hinzufügen",
    "Dokumentation erstellen",
    "Projekt präsentieren",
  ];

  const userId = session.user?.id;

  if (userId) {
    await ensureDefaultCategories();

    await prisma.$transaction(async (transaction) => {
      for (const title of [...setupTaskTitles].reverse()) {
        const existingTask = await transaction.task.findFirst({
          where: {
            title,
            userId,
          },
          select: {
            id: true,
          },
        });

        if (!existingTask) {
          await transaction.task.create({
            data: {
              title,
              status: "OFFEN",
              userId,
            },
          });
        }
      }
    });
  }

  const t = await getTranslations();

  const statusLabel: Record<string, string> = {
    OFFEN: t("taskForm.statusOpen"),
    IN_ARBEIT: t("taskForm.statusInProgress"),
    ERLEDIGT: t("taskForm.statusDone"),
  };

  const categoryLabel = (name: string) => {
    const translationKey = getCategoryTranslationKey(name);

    return translationKey
      ? t(`taskForm.categories.${translationKey}`)
      : name;
  };

  const displayName =
    session.user?.name ?? session.user?.email ?? "";

  const statusStyle: Record<string, string> = {
    OFFEN: "bg-gray-200 text-gray-700",
    IN_ARBEIT: "bg-amber-100 text-amber-700",
    ERLEDIGT: "bg-green-500 text-white",
  };

  const formatDate = (date: Date | null) =>
    date
      ? new Date(date).toLocaleDateString(
          localeMap[locale] ?? "de-DE",
          {
            weekday: "short",
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          }
        )
      : t("dashboard.noDueDate");

  const resolvedSearchParams = await searchParams;

  const getParam = (key: string) => {
    const value = resolvedSearchParams?.[key];

    return Array.isArray(value)
      ? value[0]
      : value;
  };

  const rawPage = getParam("page");

  let page = parseInt(
    String(rawPage ?? "1"),
    10
  );

  if (Number.isNaN(page) || page < 1) {
    page = 1;
  }

  const statusFilter = getParam("status") || "";
  const categoryFilter = getParam("categoryId") || "";
  const tagFilter = getParam("tagId") || "";
  const newTaskId = getParam("newTask") || "";

  const where: {
    status?: Status;
    categoryId?: number;
    tags?: {
      some: {
        id: number;
      };
    };
  } = {};

  if (statusFilter) {
    where.status = statusFilter as Status;
  }

  if (categoryFilter) {
    where.categoryId = parseInt(categoryFilter, 10);
  }

  if (tagFilter) {
    where.tags = {
      some: {
        id: parseInt(tagFilter, 10),
      },
    };
  }

  const totalCount = await prisma.task.count({
    where,
  });

  const totalPages = Math.max(
    1,
    Math.ceil(totalCount / PAGE_SIZE)
  );

  if (page > totalPages) {
    page = totalPages;
  }

  const skip = (page - 1) * PAGE_SIZE;

  const [tasks, categories, tags] = await Promise.all([
    prisma.task.findMany({
      where,
      orderBy: {
        createdAt: "desc",
      },
      include: {
        user: true,
        category: true,
        tags: true,
      },
      skip,
      take: PAGE_SIZE,
    }) as Promise<
      (Task & {
        user: User | null;
        category: Category | null;
        tags: Tag[];
      })[]
    >,

    prisma.category.findMany({
      orderBy: {
        name: "asc",
      },
    }),

    prisma.tag.findMany({
      orderBy: {
        name: "asc",
      },
    }),
  ]);

  const buildFilterUrl = (
    overrides: Record<string, string>
  ) => {
    const params = new URLSearchParams();

    const merged = {
      status: statusFilter,
      categoryId: categoryFilter,
      tagId: tagFilter,
      page: "",
      ...overrides,
    };

    if (merged.status) {
      params.set("status", merged.status);
    }

    if (merged.categoryId) {
      params.set(
        "categoryId",
        merged.categoryId
      );
    }

    if (merged.tagId) {
      params.set(
        "tagId",
        merged.tagId
      );
    }

    if (merged.page) {
      params.set(
        "page",
        merged.page
      );
    }

    const queryString = params.toString();

    return `/${locale}/todos${
      queryString
        ? `?${queryString}`
        : ""
    }`;
  };

  return (
    <main className="theme-page min-h-screen py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">

        {/* LOGOUT */}
        <form
          action={signOutAction}
          className="fixed right-24 top-4 z-50 sm:right-28"
        >
          <input type="hidden" name="locale" value={locale} />
          <button
            type="submit"
            className="rounded-md bg-[#8b5cf6] px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#7c3aed]"
          >
            {t("common.logout")}
          </button>
        </form>

        {/* HERO */}
        <section className="py-12 sm:py-16">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-20">

            {/* TEXTE */}
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-[#8b5cf6] dark:text-white">
                {t("dashboard.welcome", {
                  name: displayName,
                })}
              </p>

              <h1 className="theme-heading mt-4 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
                {t("dashboard.title")}
              </h1>

              <p className="theme-secondary mt-8 max-w-xl text-base leading-7 sm:text-lg">
                {t("dashboard.description")}
              </p>

              <div className="mt-8">
                <Link
                  href={`/${locale}/todos/new`}
                  className="rounded-md bg-[#8b5cf6] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#7c3aed]"
                >
                  {t("dashboard.newTask")}
                </Link>
              </div>
            </div>

            {/* ILLUSTRATION */}
            <div className="relative mt-2 aspect-[1152/768] w-full max-w-[520px] justify-self-center sm:mt-0 lg:justify-self-end">
              <Image
                src="/fc0860d0-bdb1-4d1d-9a08-73d76c8f29af.png"
                alt=""
                fill
                sizes="(max-width: 1023px) 100vw, 520px"
                className="object-contain"
                priority
              />
            </div>
          </div>
        </section>

        {/* FILTRES */}
        <section className="py-8 sm:py-10">
          <div className="theme-card rounded-2xl border p-4 shadow-lg sm:p-5">

            <div className="flex flex-col gap-4 lg:flex-row lg:items-end">

              {/* STATUS */}
              <div className="flex-1">
                <label className="theme-secondary mb-1 block text-xs font-medium">
                  {t("taskForm.status")}
                </label>
                <select
                  name="status"
                  defaultValue={statusFilter}
                  form="task-filters"
                  className="theme-control w-full rounded-md px-3 py-2 text-sm font-medium"
                >
                  <option value="">{t("dashboard.all")}</option>
                  <option value="OFFEN">{t("taskForm.statusOpen")}</option>
                  <option value="IN_ARBEIT">{t("taskForm.statusInProgress")}</option>
                  <option value="ERLEDIGT">{t("taskForm.statusDone")}</option>
                </select>
              </div>

              {/* CATEGORY */}
              <div className="flex-1">
                <label className="theme-secondary mb-1 block text-xs font-medium">
                  {t("taskForm.category")}
                </label>
                <select
                  name="categoryId"
                  defaultValue={categoryFilter}
                  form="task-filters"
                  className="theme-control w-full rounded-md px-3 py-2 text-sm font-medium"
                >
                  <option value="">{t("dashboard.all")}</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {categoryLabel(category.name)}
                    </option>
                  ))}
                </select>
              </div>

              {/* TAGS */}
              <div className="flex-1">
                <label className="theme-secondary mb-1 block text-xs font-medium">
                  {t("taskForm.tags")}
                </label>
                <select
                  name="tagId"
                  defaultValue={tagFilter}
                  form="task-filters"
                  className="theme-control w-full rounded-md px-3 py-2 text-sm font-medium"
                >
                  <option value="">{t("dashboard.all")}</option>
                  {tags.map((tag) => (
                    <option key={tag.id} value={tag.id}>
                      #{tag.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* APPLY */}
              <form
                id="task-filters"
                action={`/${locale}/todos`}
                method="get"
              >
                <button
                  type="submit"
                  className="w-full rounded-md bg-[#8b5cf6] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#7c3aed] lg:w-auto"
                >
                  {t("dashboard.filters")}
                </button>
              </form>

            </div>
          </div>
        </section>

        {/* TASKS */}
        <section className="py-8 sm:py-10">
          <div className="mb-5 flex items-end justify-between gap-4">
            <h2 className="theme-heading text-2xl font-bold sm:text-3xl">
              {t("dashboard.tasksSection")}
            </h2>
          </div>

          <div className="grid gap-2">
            {tasks.length === 0 && (
              <p className="theme-secondary py-8 text-center">
                {t("dashboard.noTasks")}
              </p>
            )}

            {tasks.map((task) => (
              <Link
                key={task.id}
                href={`/${locale}/todos/${task.id}/edit`}
                className={clsx(
                  "theme-task-card grid grid-cols-1 items-center gap-3 rounded-xl border px-4 py-3 shadow-sm transition hover:border-[#8b5cf6]/60 hover:shadow-md lg:grid-cols-[12px_minmax(0,1fr)_110px_180px_180px_160px_180px]",
                  task.status === "ERLEDIGT"
                    ? "border-l-4 border-green-500 opacity-70"
                    : "border-l-4 border-gray-300"
                )}
              >
                {/* STATUS-PUNKT */}
                <span
                  aria-hidden="true"
                  className={clsx(
                    "h-3 w-3 shrink-0 rounded-full ring-4 ring-black/5",
                    task.status === "ERLEDIGT"
                      ? "bg-emerald-400"
                      : task.status === "IN_ARBEIT"
                        ? "bg-amber-400"
                        : "bg-gray-400"
                  )}
                />

                {/* TITRE */}
                <div className="flex min-w-0 items-center gap-2">
                  <h2 className="theme-task-title min-w-0 break-words text-base font-semibold leading-tight lg:whitespace-normal">
                    {task.title}
                  </h2>

                  {String(task.id) === newTaskId && (
                    <span className="shrink-0 rounded-full bg-[#8b5cf6] px-2 py-1 text-[10px] font-bold text-white">
                      {t("dashboard.newTask")}
                    </span>
                  )}
                </div>

                {/* STATUS */}
<StatusSelect
  taskId={task.id}
  value={task.status}
/>
                {/* DATE */}
                <span
                  className="theme-task-secondary flex shrink-0 items-center gap-2 text-xs"
                  title={t("dashboard.dueDate")}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="3" y="4" width="18" height="17" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                  <span>{formatDate(task.dueDate)}</span>
                </span>

                {/* ASSIGNATION */}
                <span
                  className="theme-task-secondary flex shrink-0 items-center gap-2 text-xs"
                  title={t("dashboard.assignedTo")}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21c0-4 3.5-7 8-7s8 3 8 7" />
                  </svg>
                  <span>
                    {task.user
                      ? task.user.name ?? task.user.email
                      : t("dashboard.unassigned")}
                  </span>
                </span>

                {/* CATÉGORIE */}
                <CategorySelect
                  taskId={task.id}
                  value={task.category?.id ?? null}
                  categories={categories}
                  locale={locale}
                />

                {/* TAGS */}
                {task.tags.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1">
                    {task.tags.map((tag) => (
                      <span
                        key={tag.id}
                        className="theme-tag rounded-full px-2 py-1 text-xs font-medium"
                      >
                        #{tag.name}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            ))}
          </div>
        </section>

        {/* PAGINATION */}
        <section className="border-t border-black/10 py-12 dark:border-white/10">

          <div className="theme-card flex items-center justify-between rounded-2xl border p-4 shadow-lg">

            {/* PREVIOUS */}
            <div>
              {page > 1 ? (
                <a
                  href={buildFilterUrl({
                    page: String(page - 1),
                  })}
                  className="theme-control rounded-md px-5 py-3 text-sm font-semibold transition hover:bg-[#8b5cf6] hover:text-white dark:hover:bg-white/10 dark:hover:text-white"
                >
                  {t("dashboard.back")}
                </a>
              ) : (
                <button
                  className="theme-control rounded-md px-5 py-3 text-sm font-semibold opacity-50"
                  disabled
                >
                  {t("dashboard.back")}
                </button>
              )}
            </div>

            {/* PAGE */}
            <div className="theme-secondary text-sm">
              {t("dashboard.pageInfo", {
                page,
                totalPages,
              })}
            </div>

            {/* NEXT */}
            <div>
              {page < totalPages ? (
                <a
                  href={buildFilterUrl({
                    page: String(page + 1),
                  })}
                  className="theme-control rounded-md px-5 py-3 text-sm font-semibold transition hover:bg-[#8b5cf6] hover:text-white dark:hover:bg-white/10 dark:hover:text-white"
                >
                  {t("dashboard.next")}
                </a>
              ) : (
                <button
                  className="theme-control rounded-md px-5 py-3 text-sm font-semibold opacity-50"
                  disabled
                >
                  {t("dashboard.next")}
                </button>
              )}
            </div>

          </div>
        </section>

      </div>
    </main>
  );
}
