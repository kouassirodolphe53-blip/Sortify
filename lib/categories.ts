import { prisma } from "@/lib/prisma";

const categoryNames = [
  { name: "Travail", aliases: ["Arbeit"] },
  { name: "Privé", aliases: ["Privat"] },
  { name: "École", aliases: ["Ecole"] },
  { name: "Santé", aliases: [] },
];

const categoryTranslationKeys: Record<string, string> = {
  Privat: "private",
  "Privé": "private",
  Ecole: "school",
  "École": "school",
  Arbeit: "work",
  Travail: "work",
  Familie: "family",
  Famille: "family",
  Einkäufe: "shopping",
  Achats: "shopping",
  Finanzen: "finances",
  Finances: "finances",
  Gesundheit: "health",
  Santé: "health",
  Haus: "home",
  Maison: "home",
  Administrativ: "administrative",
  Administratif: "administrative",
  Projekt: "project",
  Projet: "project",
  Sonstiges: "other",
  Autre: "other",
};

export function getCategoryTranslationKey(name: string) {
  return categoryTranslationKeys[name];
}

export async function ensureDefaultCategories() {
  for (const category of categoryNames) {
    const existingCategory = await prisma.category.findFirst({
      where: { name: { in: [category.name, ...category.aliases] } },
      orderBy: { id: "asc" },
    });

    if (!existingCategory) {
      await prisma.category.upsert({
        where: { name: category.name },
        update: {},
        create: { name: category.name },
      });
    } else if (existingCategory.name !== category.name) {
      const canonicalCategory = await prisma.category.findUnique({
        where: { name: category.name },
        select: { id: true },
      });
      if (!canonicalCategory) {
        await prisma.category.update({
          where: { id: existingCategory.id },
          data: { name: category.name },
        });
      }
    }
  }
}
