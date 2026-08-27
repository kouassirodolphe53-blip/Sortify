import Link from "next/link";
import Image from "next/image";
import { clsx } from "clsx";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/auth";
import { signOutAction } from "@/lib/actions";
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

        {/* HEADER */}
        <header className="relative flex items-center justify-between border-b border-black/10 py-4 pr-24 sm:pr-28 dark:border-white/10">
          <Link
            href={`/${locale}`}
            className={`${bricolage.className} text-xl font-bold tracking-tight`}
          >
            Sortify
          </Link>

          <form action={signOutAction}>
            <button
              type="submit"
              className="rounded-md bg-[#8b5cf6] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#7c3aed]"
            >
              {t("common.logout")}
            </button>
          </form>
        </header>

        {/* HERO */}
        <section className="py-20 sm:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-20">

            {/* TEXTE */}
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-[#c084fc]">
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
        <section className="py-12 sm:py-16">
          <div className="theme-card rounded-2xl border p-6 shadow-lg">

            <p className="theme-heading mb-6 text-lg font-semibold">
              {t("dashboard.filters")}
            </p>

            <div className="grid gap-6 sm:grid-cols-3">

              {/* STATUS */}
              <div>
                <label className="theme-secondary mb-1 block text-xs font-medium">
                  {t("taskForm.status")}
                </label>

                <div className="flex flex-wrap gap-2">

                  <a
                    href={buildFilterUrl({
                      status: "",
                    })}
                    className={clsx(
                      "rounded-full px-3 py-1 text-xs font-semibold",
                      !statusFilter
                        ? "bg-[#8b5cf6] text-white"
                        : "theme-control"
                    )}
                  >
                    {t("dashboard.all")}
                  </a>

                  {(
                    [
                      "OFFEN",
                      "IN_ARBEIT",
                      "ERLEDIGT",
                    ] as const
                  ).map((status) => (
                    <a
                      key={status}
                      href={buildFilterUrl({
                        status,
                      })}
                      className={clsx(
                        "rounded-full px-3 py-1 text-xs font-semibold",
                        statusFilter === status
                          ? "bg-[#8b5cf6] text-white"
                          : "theme-control"
                      )}
                    >
                      {statusLabel[status]}
                    </a>
                  ))}
                </div>
              </div>

              {/* CATEGORIES */}
              <div>
                <label className="theme-secondary mb-1 block text-xs font-medium">
                  {t("taskForm.category")}
                </label>

                <div className="flex flex-wrap gap-2">

                  <a
                    href={buildFilterUrl({
                      categoryId: "",
                    })}
                    className={clsx(
                      "rounded-full px-3 py-1 text-xs font-semibold",
                      !categoryFilter
                        ? "bg-[#8b5cf6] text-white"
                        : "theme-control"
                    )}
                  >
                    {t("dashboard.all")}
                  </a>

                  {categories.map((category) => (
                    <a
                      key={category.id}
                      href={buildFilterUrl({
                        categoryId:
                          String(category.id),
                      })}
                      className={clsx(
                        "rounded-full px-3 py-1 text-xs font-semibold",
                        categoryFilter ===
                          String(category.id)
                          ? "bg-[#8b5cf6] text-white"
                          : "theme-control"
                      )}
                    >
                      {categoryLabel(
                        category.name
                      )}
                    </a>
                  ))}
                </div>
              </div>

              {/* TAGS */}
              <div>
                <label className="theme-secondary mb-1 block text-xs font-medium">
                  {t("taskForm.tags")}
                </label>

                <div className="flex flex-wrap gap-2">

                  <a
                    href={buildFilterUrl({
                      tagId: "",
                    })}
                    className={clsx(
                      "rounded-full px-3 py-1 text-xs font-semibold",
                      !tagFilter
                        ? "bg-[#8b5cf6] text-white"
                        : "theme-control"
                    )}
                  >
                    {t("dashboard.all")}
                  </a>

                  {tags.map((tag) => (
                    <a
                      key={tag.id}
                      href={buildFilterUrl({
                        tagId:
                          String(tag.id),
                      })}
                      className={clsx(
                        "rounded-full px-3 py-1 text-xs font-semibold",
                        tagFilter ===
                          String(tag.id)
                          ? "bg-[#8b5cf6] text-white"
                          : "theme-control"
                      )}
                    >
                      #{tag.name}
                    </a>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* TASKS */}
        <section className="py-12 sm:py-16">

          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="theme-heading text-2xl font-bold sm:text-3xl">
              {t("dashboard.tasksSection")}
            </h2>
          </div>

          <div className="grid gap-4">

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
                  /*
                   * IMPORTANT :
                   *
                   * Mode clair  → carte BLEU NUIT
                   * Mode sombre → carte BLANCHE
                   *
                   * La couleur est maintenant entièrement
                   * contrôlée par globals.css.
                   */
                  "theme-task-card flex items-start gap-4 rounded-2xl border p-5 shadow-lg transition-shadow hover:shadow-2xl hover:border-[#8b5cf6]/60 sm:p-6",

                  task.status === "ERLEDIGT"
                    ? "border-l-4 border-green-500 opacity-70"
                    : "border-l-4 border-gray-300"
                )}
              >

                {/* INDICATEUR */}
                <span
                  aria-hidden="true"
                  className={clsx(
                    "mt-2 h-3 w-3 shrink-0 rounded-full ring-4 ring-black/5",
                    task.status === "ERLEDIGT"
                      ? "bg-emerald-400"
                      : "bg-[#8b5cf6]"
                  )}
                />

                <div className="min-w-0 flex-1">

                  <div className="flex flex-wrap items-center justify-between gap-3">

                    {/* TITRE */}
                    <h2 className="theme-task-title text-xl font-semibold">
                      {task.title}
                    </h2>

                    {/* STATUS */}
                    <span
                      className={clsx(
                        "rounded-full px-3 py-1 text-sm font-semibold",
                        statusStyle[task.status]
                      )}
                    >
                      {statusLabel[task.status]}
                    </span>
                  </div>

                  {/* INFORMATIONS */}
                  <div className="theme-task-secondary mt-3 space-y-1 text-sm">
                    <p>
                      {t("dashboard.dueDate")}:{" "}
                      {formatDate(task.dueDate)}
                    </p>

                    <p>
                      {t("dashboard.assignedTo")}:{" "}
                      {task.user
                        ? task.user.name ??
                          task.user.email
                        : t(
                            "dashboard.unassigned"
                          )}
                    </p>

                    {task.category && (
                      <p>
                        {t("taskForm.category")}:{" "}
                        {categoryLabel(
                          task.category.name
                        )}
                      </p>
                    )}
                  </div>

                  {/* TAGS */}
                  {task.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">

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

                </div>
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
                  className="theme-control rounded-md px-5 py-3 text-sm font-semibold transition"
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
                  className="theme-control rounded-md px-5 py-3 text-sm font-semibold transition"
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
