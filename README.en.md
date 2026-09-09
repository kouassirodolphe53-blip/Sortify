# Sortify

[Deutsch](README.md) | [Français](README.fr.md) | 🇬🇧 **English**

## Project Documentation

**Sortify** is a web application for managing and organizing tasks.

The project was developed as part of a training program. The goal was to create a clear and easy-to-use application that allows users to create, edit, organize, and track their tasks.

**Author:** Roudolf Kouassi

---

## Project Goal

Sortify aims to make daily task management clearer and more organized.

A task can contain:

- a title
- a description
- a status
- a date
- a category
- tags
- an assigned person

Users can manage their tasks and change their status directly from the task list.

---

## Project Planning

The project was divided into six sprints.

### W1 – Lo-Fi Prototype

Creation of the first Lo-Fi prototype and planning of the basic user interface.

### W2 – Main Page Design

Design and development of the main pages and UI components.

### W3 – Authentication & Database

Implementation of authentication and connection to PostgreSQL using Prisma.

### W4 – Main CRUD Functions

Implementation of the basic CRUD functions:

- Create – create tasks
- Read – display tasks
- Update – edit tasks
- Delete – delete tasks

### W5 – Personal Development

Addition and improvement of several features:

- Dark Mode / Light Mode
- multilingual interface
- categories
- tags
- search
- filters
- animated task card
- improved status display

### W6 – Documentation & Presentation

Creation of the project documentation and preparation of the presentation.

---

## Main Features

### Task Management

Tasks can be:

- created
- displayed
- edited
- deleted

### Status Management

A task can have three statuses:

- **Open**
- **In Progress**
- **Completed**

The status can be changed directly from the task list.

The change is saved in the database and remains after refreshing the page.

### Categories

Tasks can be assigned to different categories.

Categories are displayed according to the selected language.

### Tags

Tags provide an additional way to organize and identify tasks.

### Search and Filters

Search and filters make it easier to find specific tasks.

### Date and Assignment

The task list directly displays important information such as the date and assigned person.

---

## Multilingual Support

Sortify supports three languages:

- English
- German
- French

The interface language can be changed using the Language Switcher.

Categories are also translated according to the selected language.

---

## Dark Mode / Light Mode

Sortify provides both Light Mode and Dark Mode.

The theme can be changed using the Theme Toggle.

---

## Authentication

Authentication is implemented with **NextAuth**.

It provides protected access to the application.

User data is connected to the data managed with Prisma.

---

## Technologies Used

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend / Data Access

- Next.js Server Actions
- Prisma ORM
- PostgreSQL

### Authentication

- NextAuth
- Prisma Adapter
- Argon2

### Internationalization

- next-intl

### Other

- Git
- GitHub
- Vercel

---

## Main Versions

- **Next.js:** 16.2.10
- **React:** 19.2.4
- **TypeScript:** 5
- **Prisma:** 6.19.3
- **PostgreSQL**
- **Node.js**

The complete dependencies are available in `package.json`.

---

## Database

PostgreSQL is used for permanent data storage.

Prisma acts as the ORM between the application and the database.

The database schema is located at:

`prisma/schema.prisma`

---

## Project Structure

Sortify mainly uses the following structure:

- `app/[locale]/` – pages and layout
- `components/` – reusable UI components
- `lib/` – Server Actions, categories, and Prisma
- `prisma/` – database schema and seed
- `package.json` – dependencies and npm scripts

---

## Local Installation

### Requirements

- Node.js
- npm
- a PostgreSQL database

### Installation

`git clone https://github.com/kouassirodolphe53-blip/Sortify.git`

`cd Sortify`

`npm install`

### Environment Variables

A `.env.local` file is required for local development.

For example:

`DATABASE_URL=...`

`AUTH_SECRET=...`

**Important:** real secret values must never be added to GitHub or to this documentation.

### Start the Development Server

`npm run dev`

---

## npm Commands

- `npm run dev` – development server
- `npm run build` – production build
- `npm run start` – production server
- `npm run lint` – code checking

---

## Testing

The following areas were tested:

- login
- task creation
- task display
- task editing
- task deletion
- status changes
- data persistence after refresh
- search
- filters
- categories
- language switching
- Dark Mode / Light Mode
- production version

---

## Feedback and Improvements

Feedback from the professor was integrated into the project.

The improvements include:

- direct status changes in the task list
- more compact status display
- status colors
- calendar icon for the date
- user icon for assignment
- removal of test users
- removal of duplicate tasks
- complete translation of categories into German, French, and English

---

## Deployment

The final application was deployed with **Vercel**.

Production:

https://sortify-peach-two.vercel.app

Workflow:

**Git → GitHub → Vercel → Production**

---

## Features Not Implemented

### File Upload

A file and image upload feature was tested and then removed from the final version.

It is therefore not part of the final Sortify functionality.

### Cron Job

A Cron Job was not implemented and is therefore not part of the final version.

---

## Challenges

Some of the main challenges were:

- connecting authentication to the database
- implementing CRUD functions
- ensuring data persistence
- managing multilingual support
- translating categories
- managing task statuses
- creating Light Mode and Dark Mode
- improving the interface based on feedback

---

## Conclusion

Sortify combines a clear user interface with a functional application architecture using a database.

The project includes authentication, database integration, CRUD functions, status management, categories, tags, search, filters, multilingual support, and Dark Mode.

The development was carried out iteratively, with testing and improvements based on feedback.

---

## Author

**Roudolf Kouassi**

Project: **Sortify**
