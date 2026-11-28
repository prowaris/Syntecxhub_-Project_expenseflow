<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Manrope&weight=800&size=42&pause=900&color=4778F5&center=true&vCenter=true&width=650&height=75&lines=Waris+Ali;Frontend+Developer+%7C+BCA+Student" alt="Waris Ali — Frontend Developer and BCA Student" />

### Building thoughtful digital experiences, one project at a time.

<p>
  <img src="https://img.shields.io/badge/PROJECT-EXPENSEFLOW-3568CE?style=for-the-badge&labelColor=101828" alt="Project ExpenseFlow" />
  <img src="https://img.shields.io/badge/STATUS-READY%20TO%20DEPLOY-20A779?style=for-the-badge&labelColor=101828" alt="Ready to deploy" />
</p>

<p>
  <a href="#-overview">Overview</a> •
  <a href="#-features">Features</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-deployment">Deployment</a>
</p>

</div>

---

## 💸 Overview

**ExpenseFlow** is a clean, responsive personal expense tracker built with React. It gives users a simple dashboard to record spending, review totals, and find transactions by description or category.

The interface uses a focused dashboard layout, a calm color palette, and responsive components to keep expense tracking straightforward on desktop and mobile.

## ✨ Features

- **Expense dashboard** — view total spending, current-month spending, and transaction count.
- **Add expenses** — enter a description, amount, category, and date.
- **Transaction management** — browse and delete recorded expenses.
- **Search & filter** — search by description and filter by category.
- **Local persistence** — saves expense data in browser `localStorage`.
- **Demo data** — loads sample transactions through a small mock API on first visit.
- **Responsive UI** — adapts to desktop, tablet, and mobile screens.
- **INR formatting** — displays amounts using Indian Rupee formatting.

## 🧰 Tech Stack

| Technology | Purpose |
| --- | --- |
| React 18 | Component-based user interface |
| Vite 6 | Development server and build tool |
| JavaScript (ES Modules) | Application logic |
| CSS3 | Responsive styling |
| Lucide React | Interface icons |
| Browser localStorage | Client-side data persistence |

## 🧠 React Concepts Used

This project demonstrates several useful React hooks:

- `useState` — manages expenses, form fields, search, filters, loading, and errors.
- `useEffect` — loads initial demo data and persists expense changes.
- `useRef` — focuses the description field when needed.
- `useMemo` — calculates totals and derives filtered transactions.
- `useCallback` — memoizes expense and search handlers.

## 📁 Project Structure

```text
expenseflow/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── src/
    ├── App.jsx
    ├── App.css
    ├── main.jsx
    └── api/
        └── mockApi.js
```

## 🚀 Getting Started

### Prerequisites

Make sure you have **Node.js** (LTS recommended) and **npm** installed.

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/expenseflow.git
cd expenseflow
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL printed in your terminal (Vite usually uses `http://localhost:5173`).

### 4. Create a production build

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## ☁️ Deployment

### Deploy with Vercel

1. Push this project to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/) and choose **Add New → Project**.
3. Import your ExpenseFlow GitHub repository.
4. Keep the framework preset as **Vite**.
5. Use `npm run build` as the build command and `dist` as the output directory.
6. Select **Deploy**.

The included `vercel.json` provides the SPA rewrite configuration.

## 💾 Data & Demo Notes

- On the first visit, ExpenseFlow loads example transactions from `src/api/mockApi.js`.
- After that, saved browser data takes priority and is stored locally under the `expenseflow-expenses-v1` key.
- Data is stored in the current browser only. It is **not** synced between devices or backed by a server.
- Clearing browser site data may remove locally saved expenses.
- The mock API simulates a request; connect a real backend if you want accounts and cloud synchronization.

## 🛣️ Possible Next Improvements

- Edit an existing transaction.
- Add charts and category-wise spending insights.
- Export transactions to CSV.
- Add monthly budgets and spending limits.
- Add authentication and cloud database synchronization.

## 👨‍💻 About the Developer

<div align="center">

### <span style="color:#4778F5">Waris Ali</span>

**BCA Student · Aspiring Software Developer**

Interested in frontend development, software engineering, and building useful products.

[![GitHub](https://img.shields.io/badge/GitHub-View%20Profile-181717?style=for-the-badge&logo=github)](https://github.com/YOUR-USERNAME)

</div>

---

<div align="center">

**Designed & developed by Waris Ali**

<sub>If you find this project useful, consider giving the repository a ⭐</sub>

</div>
