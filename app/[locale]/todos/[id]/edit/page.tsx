import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { updateTask, deleteTask } from "@/lib/actions";
import { getTranslations } from "next-intl/server";
import { ensureDefaultCategories } from "@/lib/categories";
import { getCategoryTranslationKey } from "@/lib/categories";

export default async function EditTaskPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  const taskId = parseInt(id, 10);
  if (Number.isNaN(taskId)) notFound();

  const t = await getTranslations();
  await ensureDefaultCategories();
  const categoryLabel = (name: string) => {
    const translationKey = getCategoryTranslationKey(name);
    return translationKey ? t(`taskForm.categories.${translationKey}`) : name;
  };

  const [task, users, categories] = await Promise.all([
    prisma.task.findUnique({
      where: { id: taskId },
      include: { tags: true },
    }),
    prisma.user.findMany({
      select: { id: true, name: true, email: true },
      orderBy: { name: "asc" },
    }),
    prisma.category.findMany({
      orderBy: { name: "asc" },
    }),
  ]);

  if (!task) notFound();

  const updateTaskWithId = updateTask.bind(null, taskId);
  const tagsValue = task.tags.map((t) => t.name).join(", ");

  return (
    <main className="theme-page min-h-screen bg-[#0b1038] px-4 py-10 text-white sm:py-12">
      <div className="mx-auto max-w-2xl space-y-6">
        <Link href="/todos" className="theme-control inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition hover:border-[#8b5cf6] hover:text-[#7c3aed]">
          {t("taskForm.backToList")}
        </Link>

        <div className="theme-card rounded-3xl border border-white/10 bg-[#111747] p-6 shadow-xl">
          <h1 className="mb-6 text-2xl font-semibold text-white">
            {t("taskForm.editTaskTitle")}
          </h1>

          <form action={updateTaskWithId} className="grid gap-4">
            <div>
              <label className="form-label block text-sm font-medium">{t("taskForm.titleLabel")} *</label>
              <input
                type="text"
                name="title"
                required
                defaultValue={task.title}
                className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="form-label block text-sm font-medium">{t("taskForm.description")}</label>
              <textarea
                name="description"
                rows={3}
                defaultValue={task.description ?? ""}
                className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="form-label block text-sm font-medium">{t("taskForm.status")}</label>
                <select
                  name="status"
                  defaultValue={task.status}
                  className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  <option value="OFFEN">{t("taskForm.statusOpen")}</option>
                  <option value="IN_ARBEIT">{t("taskForm.statusInProgress")}</option>
                  <option value="ERLEDIGT">{t("taskForm.statusDone")}</option>
                </select>
              </div>

              <div>
                <label className="form-label block text-sm font-medium">{t("dashboard.assignedTo")} ({t("taskForm.optional")})</label>
                <select
                  name="userId"
                  defaultValue={task.userId ?? ""}
                  className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  <option value="">{t("taskForm.selectUser")}</option>
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name ?? u.email}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="form-label block text-sm font-medium">{t("taskForm.category")}</label>
                <select
                  name="categoryId"
                  defaultValue={task.categoryId ?? ""}
                  className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  <option value="">{t("taskForm.selectCategory")}</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {categoryLabel(c.name)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="form-label block text-sm font-medium">{t("taskForm.tags")}</label>
                <input
                  type="text"
                  name="tags"
                  defaultValue={tagsValue}
                  className="form-placeholder mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  placeholder={t("taskForm.tagsPlaceholder")}
                />
              </div>
            </div>

            <div>
              <label className="form-label block text-sm font-medium">{t("taskForm.dueDateLabel")}</label>
              <input
                type="date"
                name="dueDate"
                defaultValue={task.dueDate ? task.dueDate.toISOString().slice(0, 10) : ""}
                className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-2xl bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
            >
              {t("taskForm.saveChanges")}
            </button>
          </form>

          <form action={deleteTask.bind(null, task.id, locale)} className="mt-3">
            <button
              type="submit"
              className="w-full rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100"
            >
              {t("taskForm.delete")}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
