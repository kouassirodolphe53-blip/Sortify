"use client";

import { useTransition } from "react";
import { updateTaskCategory } from "@/lib/actions";

type CategoryOption = {
  id: number;
  name: string;
};

type CategorySelectProps = {
  taskId: number;
  value: number | null;
  categories: CategoryOption[];
  locale: string;
};

export default function CategorySelect({
  taskId,
  value,
  categories,
  locale,
}: CategorySelectProps) {
  const [isPending, startTransition] = useTransition();

  function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const categoryId = event.target.value
      ? Number(event.target.value)
      : null;

    startTransition(async () => {
      await updateTaskCategory(taskId, categoryId);
    });
  }

  return (
    <select
      value={value ?? ""}
      onChange={handleChange}
      disabled={isPending}
      onClick={(event) => event.stopPropagation()}
      onMouseDown={(event) => event.stopPropagation()}
      aria-label="Kategorie ändern"
      className="rounded-md border border-current/20 bg-transparent px-2 py-1 text-xs font-medium outline-none transition hover:border-[#8b5cf6] focus:border-[#8b5cf6] disabled:opacity-60"
    >
      <option value="">
        {locale === "de"
          ? "Keine Kategorie"
          : locale === "fr"
            ? "Aucune catégorie"
            : "No category"}
      </option>

      {categories.map((category) => {
        const labels: Record<string, Record<string, string>> = {
          "Travail": {
            de: "Arbeit",
            fr: "Travail",
            en: "Work",
          },
          "Privé": {
            de: "Privat",
            fr: "Privé",
            en: "Private",
          },
          "École": {
            de: "Schule",
            fr: "École",
            en: "School",
          },
          "Santé": {
            de: "Gesundheit",
            fr: "Santé",
            en: "Health",
          },
          "Achats": {
            de: "Einkauf",
            fr: "Achats",
            en: "Shopping",
          },
          "Famille": {
            de: "Familie",
            fr: "Famille",
            en: "Family",
          },
          "Finances": {
            de: "Finanzen",
            fr: "Finances",
            en: "Finance",
          },
          "Maison": {
            de: "Zuhause",
            fr: "Maison",
            en: "Home",
          },
          "Administratif": {
            de: "Verwaltung",
            fr: "Administratif",
            en: "Administration",
          },
          "Projet": {
            de: "Projekt",
            fr: "Projet",
            en: "Project",
          },
          "Autre": {
            de: "Sonstiges",
            fr: "Autre",
            en: "Other",
          },
        };

        const label = labels[category.name]?.[locale] ?? category.name;

        return (
          <option key={category.id} value={category.id}>
            {label}
          </option>
        );
      })}
    </select>
  );
}
