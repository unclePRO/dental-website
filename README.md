# Dental Clinic Website

A sleek, minimalistic, and high-performance website built for a modern dental practice. It features an Apple-inspired "Pure Clinical" aesthetic (all-white background, high-contrast typography, and glassmorphism) to communicate hygiene, precision, and high-end care.

## 🛠 Tech Stack

*   **Framework:** Next.js (App Router)
*   **Styling:** Tailwind CSS v4 (Native CSS variables)
*   **Database ORM:** Prisma
*   **Icons:** Lucide React

## 🎨 Design System: "Pure Clinical"

*   **Canvas:** Pure white (`#ffffff`) across all sections.
*   **Typography:** Inter/Geist Sans. Deep zinc (`#18181b`) for headings, soft zinc (`#71717a`) for paragraphs.
*   **Separation:** No alternating background colors. Sections are separated by aggressive whitespace (`py-24`) and micro-shadows on cards.
*   **Navigation:** Frosted-glass translucent header (`backdrop-blur-md`).

## 🚀 Getting Started

Follow these steps to set up the project locally.

### 1. Clone the repository
```bash
git clone https://github.com/unclePRO/dental-website
cd dental-website
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up the database environment
Create a `.env` file in the root directory and add your database URL:
```env
DATABASE_URL="your_postgresql_or_database_connection_string_here"
```

### 4. Initialize Prisma
Push the schema to your database and generate the Prisma Client:
```bash
npx prisma db push
npx prisma generate
```

### 5. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Folder Structure

```text
dental-website/
├── prisma/               # Prisma schema and database migrations
│   └── schema.prisma 
├── src/                  # Application source code
│   ├── app/              # Next.js App Router pages and global CSS
│   ├── components/       # Reusable UI components (Navbar, Footer, Cards)
│   └── lib/              # Utility files (e.g., prisma.js client)
├── .env                  # Environment variables (git-ignored)
├── package.json
└── prisma.config.js      # Prisma configuration
```

## 🤝 Contributors

*   arnavpola
*   unclePRO