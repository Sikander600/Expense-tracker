const STORAGE_KEY = 'expense-tracker-transactions-v1';

export const loadTransactions = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed;
  } catch (e) {
    console.error('Failed to load from localStorage', e);
    return null;
  }
};

export const saveTransactions = (transactions) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (e) {
    console.error('Failed to save to localStorage', e);
  }
};

// Simple sample data if nothing in storage
export const getSampleTransactions = () => {
  const now = new Date();
  const iso = (offsetDays) =>
    new Date(now.getFullYear(), now.getMonth(), now.getDate() - offsetDays).toISOString();

  return [
    {
      id: '1',
      title: 'Salary',
      amount: 3000,
      category: 'Income',
      type: 'income',
      date: iso(10),
      notes: 'Monthly salary'
    },
    {
      id: '2',
      title: 'Groceries',
      amount: 120,
      category: 'Food',
      type: 'expense',
      date: iso(5),
      notes: 'Supermarket'
    },
    {
      id: '3',
      title: 'Rent',
      amount: 900,
      category: 'Housing',
      type: 'expense',
      date: iso(7),
      notes: 'Apartment rent'
    },
    {
      id: '4',
      title: 'Freelancing',
      amount: 600,
      category: 'Income',
      type: 'income',
      date: iso(3),
      notes: 'Side project'
    },
    {
      id: '5',
      title: 'Transport',
      amount: 60,
      category: 'Transport',
      type: 'expense',
      date: iso(1),
      notes: 'Taxi and metro'
    }
  ];
};

