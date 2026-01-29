## Expense Tracker Dashboard (React + MUI + Bootstrap)

Modern responsive expense tracker built with **React**, **Vite**, **Material UI**, **Bootstrap**, and **localStorage** (no backend).

### Tech Stack

- **React** (functional components + hooks)
- **Vite** for bundling and dev server
- **Material UI (MUI)** for UI components, dialogs, tables, date pickers, charts
- **Bootstrap 5** for layout and responsive grid
- **localStorage** for persistence (frontend only)

### Features

- **Dashboard layout**
  - Top navbar with **dark/light mode toggle**
  - Responsive grid-based main content using Bootstrap
- **Expense management**
  - Add **income** and **expense** transactions
  - Fields: title, amount, category, type, date, notes
  - MUI **Dialog** for add/edit
  - Basic **validation** with inline errors
- **Dashboard summary**
  - **Total Balance**, **Total Income**, **Total Expense** cards
- **Table view**
  - MUI Table with sorting, edit, delete
  - Search by title
- **Charts**
  - Monthly expense **line chart**
  - Category **pie chart**
- **Filters**
  - Filter by type, category, and date range
  - Clear-all filters button
- **UX enhancements**
  - Snackbar notifications for add/edit/delete
  - Confirmation dialog on delete
  - Smooth material transitions and responsive for mobile
- **State + persistence**
  - `useState` / `useEffect` for state and side effects
  - localStorage persistence with sample seed data

### Getting Started

#### 1. Install dependencies

From the project root (`d:\\Desktop\\expense`):

```bash
npm install
```

#### 2. Run the dev server

```bash
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`) in your browser.

#### 3. Build for production

```bash
npm run build
npm run preview
```

### Project Structure

- `index.html` – Vite entry HTML
- `vite.config.js` – Vite configuration
- `src/main.jsx` – React entry point, MUI ThemeProvider
- `src/theme.jsx` – Light/dark theme setup and context
- `src/App.jsx` – Main layout, routing of UI sections and core state
- `src/utils/storage.js` – LocalStorage helpers + sample data
- `src/components/Navbar.jsx` – Top bar with theme toggle
- `src/components/SummaryCards.jsx` – Dashboard summary cards
- `src/components/ExpenseFormDialog.jsx` – Add/edit dialog form
- `src/components/FiltersBar.jsx` – Filters and search UI
- `src/components/ExpenseTable.jsx` – Transactions table with sorting and actions
- `src/components/ChartsSection.jsx` – Monthly and category charts

### Customization Tips

- Update categories in `ExpenseFormDialog.jsx`.
- Adjust chart styles or types in `ChartsSection.jsx`.
- Modify theme colors and shapes in `theme.jsx`.

Screenshot:
![cartoon](./image.png)


