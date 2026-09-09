# Sortify

[Deutsch](README.md) | **Français** | [English](README.en.md)

## Documentation du projet

**Sortify** est une application web permettant de gérer et d'organiser des tâches.

Le projet a été développé dans le cadre d'une formation. L'objectif était de créer une application claire et facile à utiliser permettant de créer, modifier, organiser et suivre ses tâches.

**Auteur :** Roudolf Kouassi

---

## Objectif du projet

Sortify a pour objectif de rendre la gestion quotidienne des tâches plus claire.

Une tâche peut contenir :

- un titre
- une description
- un statut
- une date
- une catégorie
- des tags
- une personne assignée

L'utilisateur peut gérer ses tâches et modifier leur statut directement depuis la liste.

---

## Planification du projet

Le projet a été divisé en six sprints.

### W1 – Lo-Fi Prototype

Création du premier prototype Lo-Fi et planification de l'interface utilisateur.

### W2 – Design des pages principales

Conception et développement des principales pages et composants UI.

### W3 – Authentification & base de données

Mise en place de l'authentification et connexion à PostgreSQL avec Prisma.

### W4 – Fonctions CRUD principales

Implémentation des fonctions CRUD :

- Create – créer
- Read – afficher
- Update – modifier
- Delete – supprimer

### W5 – Approfondissement personnel

Ajout et amélioration de plusieurs fonctionnalités :

- Dark Mode / Light Mode
- interface multilingue
- catégories
- tags
- recherche
- filtres
- carte de tâche animée
- affichage amélioré des statuts

### W6 – Documentation & présentation

Création de la documentation et préparation de la présentation.

---

## Fonctionnalités principales

### Gestion des tâches

Les tâches peuvent être :

- créées
- affichées
- modifiées
- supprimées

### Gestion des statuts

Une tâche peut avoir trois statuts :

- **Ouverte**
- **En cours**
- **Terminée**

Le statut peut être modifié directement depuis la liste des tâches.

La modification est enregistrée dans la base de données et reste disponible après actualisation de la page.

### Catégories

Les tâches peuvent être associées à différentes catégories.

Les catégories sont affichées selon la langue sélectionnée.

### Tags

Les tags permettent d'organiser et d'identifier les tâches.

### Recherche et filtres

La recherche et les filtres permettent de retrouver plus rapidement certaines tâches.

### Date et attribution

La liste affiche directement des informations importantes comme la date et la personne assignée.

---

## Multilingue

Sortify prend en charge trois langues :

- Français
- Allemand
- Anglais

La langue de l'interface peut être modifiée avec le Language Switcher.

Les catégories sont également traduites selon la langue sélectionnée.

---

## Dark Mode / Light Mode

Sortify propose un Light Mode et un Dark Mode.

Le changement de thème se fait avec le Theme Toggle.

---

## Authentification

L'authentification utilise **NextAuth**.

Elle permet de protéger l'accès à l'application.

Les utilisateurs sont liés aux données gérées avec Prisma.

---

## Technologies utilisées

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend / accès aux données

- Next.js Server Actions
- Prisma ORM
- PostgreSQL

### Authentification

- NextAuth
- Prisma Adapter
- Argon2

### Internationalisation

- next-intl

### Autres

- Git
- GitHub
- Vercel

---

## Versions principales

- **Next.js :** 16.2.10
- **React :** 19.2.4
- **TypeScript :** 5
- **Prisma :** 6.19.3
- **PostgreSQL**
- **Node.js**

Les dépendances complètes sont disponibles dans `package.json`.

---

## Base de données

PostgreSQL est utilisé pour la sauvegarde permanente des données.

Prisma sert d'ORM entre l'application et la base de données.

Le schéma se trouve dans :

`prisma/schema.prisma`

---

## Structure du projet

Sortify utilise notamment la structure suivante :

- `app/[locale]/` – pages et layout
- `components/` – composants UI réutilisables
- `lib/` – Server Actions, catégories et Prisma
- `prisma/` – schéma de base de données et seed
- `package.json` – dépendances et scripts npm

---

## Installation locale

### Prérequis

- Node.js
- npm
- une base de données PostgreSQL

### Installation

`git clone https://github.com/kouassirodolphe53-blip/Sortify.git`

`cd Sortify`

`npm install`

### Variables d'environnement

Un fichier `.env.local` est nécessaire pour le développement local.

Par exemple :

`DATABASE_URL=...`

`AUTH_SECRET=...`

**Important :** les vraies valeurs secrètes ne doivent jamais être ajoutées à GitHub ou à cette documentation.

### Démarrer le serveur

`npm run dev`

---

## Commandes npm

- `npm run dev` – serveur de développement
- `npm run build` – Production Build
- `npm run start` – serveur de production
- `npm run lint` – vérification du code

---

## Tests

Les éléments suivants ont notamment été testés :

- connexion
- création de tâches
- affichage
- modification
- suppression
- changement de statut
- persistance après actualisation
- recherche
- filtres
- catégories
- changement de langue
- Dark Mode / Light Mode
- version Production

---

## Feedback et améliorations

Les retours du professeur ont été intégrés au projet.

Parmi les améliorations :

- changement direct du statut dans la liste
- statut plus compact
- couleurs pour les statuts
- icône calendrier pour la date
- icône utilisateur pour l'attribution
- suppression des utilisateurs de test
- suppression des tâches dupliquées
- traduction complète des catégories en allemand, français et anglais

---

## Déploiement

L'application finale a été déployée avec **Vercel**.

Production :

https://sortify-peach-two.vercel.app

Workflow :

**Git → GitHub → Vercel → Production**

---

## Fonctionnalités non implémentées

### Upload de fichiers

Une fonction d'upload de fichiers ou d'images a été testée puis supprimée de la version finale.

Elle ne fait donc pas partie des fonctionnalités finales de Sortify.

### Cron Job

Un Cron Job n'a pas été implémenté et ne fait donc pas partie de la version finale.

---

## Défis rencontrés

Parmi les principaux défis :

- connecter l'authentification à la base de données
- mettre en place les fonctions CRUD
- assurer la persistance des données
- gérer le multilingue
- traduire les catégories
- gérer les statuts
- créer le Light Mode et le Dark Mode
- améliorer l'interface selon les retours

---

## Conclusion

Sortify combine une interface claire avec une architecture fonctionnelle utilisant une base de données.

Le projet comprend l'authentification, la connexion à la base de données, les fonctions CRUD, la gestion des statuts, les catégories, les tags, la recherche, les filtres, le multilingue et le Dark Mode.

Le développement a été réalisé de manière itérative avec des tests et des améliorations basées sur les retours.

---

## Auteur

**Roudolf Kouassi**

Projet : **Sortify**
