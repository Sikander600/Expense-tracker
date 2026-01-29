import React, { useEffect, useMemo, useState } from 'react';
import { Container, Fab, Snackbar, Alert } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import dayjs from 'dayjs';
import Navbar from './components/Navbar';
import SummaryCards from './components/SummaryCards';
import ExpenseFormDialog from './components/ExpenseFormDialog';
import ExpenseTable from './components/ExpenseTable';
import ChartsSection from './components/ChartsSection';
import FiltersBar from './components/FiltersBar';
import { useColorModeTheme } from './theme';
import { getSampleTransactions, loadTransactions, saveTransactions } from './utils/storage';

const App = () => {
  const { mode, toggleColorMode } = useColorModeTheme();

  const [transactions, setTransactions] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    type: '',
    category: '',
    fromDate: null,
    toDate: null
  });
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  // Load from localStorage (or sample data) on first render
  useEffect(() => {
    const stored = loadTransactions();
    if (stored && stored.length > 0) {
      setTransactions(stored);
    } else {
      const sample = getSampleTransactions();
      setTransactions(sample);
      saveTransactions(sample);
    }
  }, []);

  // Persist whenever transactions change
  useEffect(() => {
    if (transactions.length) {
      saveTransactions(transactions);
    }
  }, [transactions]);

  const handleAddClick = () => {
    setEditing(null);
    setDialogOpen(true);
  };

  const handleEdit = (item) => {
    setEditing(item);
    setDialogOpen(true);
  };

  const handleSave = (item) => {
    setDialogOpen(false);

    if (item.id) {
      // Edit existing
      setTransactions((prev) =>
        prev.map((t) => (t.id === item.id ? { ...t, ...item } : t))
      );
      setSnackbar({
        open: true,
        message: 'Transaction updated',
        severity: 'success'
      });
    } else {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setTransactions((prev) => [...prev, { ...item, id }]);
      setSnackbar({
        open: true,
        message: 'Transaction added',
        severity: 'success'
      });
    }
  };

  const handleDelete = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    setSnackbar({
      open: true,
      message: 'Transaction deleted',
      severity: 'info'
    });
  };

  const handleFiltersChange = (next) => setFilters(next);
  const handleClearFilters = () =>
    setFilters({ search: '', type: '', category: '', fromDate: null, toDate: null });

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      if (filters.type && t.type !== filters.type) return false;
      if (filters.category && t.category !== filters.category) return false;

      const d = dayjs(t.date);
      if (filters.fromDate && d.isBefore(filters.fromDate, 'day')) return false;
      if (filters.toDate && d.isAfter(filters.toDate, 'day')) return false;

      if (
        filters.search &&
        !t.title.toLowerCase().includes(filters.search.toLowerCase())
      )
        return false;

      return true;
    });
  }, [transactions, filters]);

  const { totalIncome, totalExpense } = useMemo(() => {
    return filteredTransactions.reduce(
      (acc, t) => {
        if (t.type === 'income') acc.totalIncome += t.amount;
        else acc.totalExpense += t.amount;
        return acc;
      },
      { totalIncome: 0, totalExpense: 0 }
    );
  }, [filteredTransactions]);

  const allCategories = useMemo(
    () =>
      Array.from(
        new Set(
          transactions
            .map((t) => t.category)
            .filter(Boolean)
            .sort()
        )
      ),
    [transactions]
  );

  return (
    <>
      <Navbar mode={mode} onToggleTheme={toggleColorMode} />
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <SummaryCards totalIncome={totalIncome} totalExpense={totalExpense} />

        <ChartsSection transactions={filteredTransactions} />

        <FiltersBar
          categories={allCategories}
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onClearFilters={handleClearFilters}
        />

        <ExpenseTable
          rows={filteredTransactions}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <Fab
          color="primary"
          aria-label="add"
          onClick={handleAddClick}
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24
          }}
        >
          <AddIcon />
        </Fab>

        <ExpenseFormDialog
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          onSave={handleSave}
          initialData={editing}
        />

        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            severity={snackbar.severity}
            onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
            sx={{ width: '100%' }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </>
  );
};

export default App;

