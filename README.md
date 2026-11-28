# ExpenseFlow

A responsive React expense tracker built with Vite. It demonstrates all five requested React hooks:

- `useState` — form fields, expenses, filters and loading state
- `useEffect` — initial data fetch from a mock API
- `useRef` — focus management for the expense title field
- `useMemo` — totals, category summaries and filtered transactions
- `useCallback` — stable add, delete and form-reset handlers

The demo API returns sample transactions. Changes are saved in `localStorage`, so added and deleted expenses remain after refreshing the browser.

## Run locally

Install Node.js (LTS), then:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

Create a production build:

```bash
npm run build
npm run preview
```

## Deploy to GitHub

1. Create a new empty repository on GitHub.
2. Extract this ZIP and open the extracted `expenseflow` folder in VS Code.
3. Open the terminal in that folder and run:

```bash
git init
git add .
git commit -m "Initial ExpenseFlow app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your own GitHub repository URL.

## Deploy to Vercel

1. Sign in to Vercel using GitHub.
2. Select **Add New → Project** and import your ExpenseFlow repository.
3. Vercel should detect Vite automatically.
4. Confirm these settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
5. Select **Deploy**.

The included `vercel.json` supports client-side routes if you add them later.

## Notes

- No API key or environment variables are required.
- Sample data is provided by `src/api/mockApi.js`.
- This is a front-end demo. `localStorage` is specific to each browser/device; it does not sync data between users or devices.
