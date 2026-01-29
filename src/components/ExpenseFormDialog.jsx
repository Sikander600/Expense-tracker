import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  ToggleButton,
  ToggleButtonGroup,
  Stack
} from '@mui/material';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';

const DEFAULT_FORM = {
  title: '',
  amount: '',
  category: '',
  type: 'expense',
  date: dayjs(),
  notes: ''
};

const CATEGORIES = [
  'Income',
  'Food',
  'Housing',
  'Transport',
  'Utilities',
  'Entertainment',
  'Health',
  'Shopping',
  'Other'
];

const ExpenseFormDialog = ({ open, onClose, onSave, initialData }) => {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        ...initialData,
        amount: String(initialData.amount),
        date: dayjs(initialData.date)
      });
    } else {
      setForm(DEFAULT_FORM);
    }
    setErrors({});
  }, [initialData, open]);

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleTypeChange = (_e, value) => {
    if (value) {
      setForm((prev) => ({ ...prev, type: value }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    const amountNum = Number(form.amount);
    if (!form.amount || Number.isNaN(amountNum) || amountNum <= 0) {
      newErrors.amount = 'Amount must be a positive number';
    }
    if (!form.category) newErrors.category = 'Category is required';
    if (!form.date || !dayjs(form.date).isValid()) {
      newErrors.date = 'Valid date is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const amountNum = Number(form.amount);

    onSave({
      ...initialData,
      title: form.title.trim(),
      amount: amountNum,
      category: form.category,
      type: form.type,
      date: dayjs(form.date).toISOString(),
      notes: form.notes.trim()
    });
  };

  const handleCancel = () => {
    onClose();
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Dialog open={open} onClose={handleCancel} fullWidth maxWidth="sm">
        <DialogTitle>{initialData ? 'Edit Transaction' : 'Add Transaction'}</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Stack spacing={2} sx={{ mt: 0.5 }}>
            <ToggleButtonGroup
              exclusive
              color="primary"
              value={form.type}
              onChange={handleTypeChange}
              size="small"
            >
              <ToggleButton value="income">Income</ToggleButton>
              <ToggleButton value="expense">Expense</ToggleButton>
            </ToggleButtonGroup>

            <TextField
              label="Title"
              value={form.title}
              onChange={handleChange('title')}
              error={!!errors.title}
              helperText={errors.title}
              fullWidth
            />
            <TextField
              label="Amount"
              type="number"
              value={form.amount}
              onChange={handleChange('amount')}
              error={!!errors.amount}
              helperText={errors.amount}
              fullWidth
              inputProps={{ min: 0, step: '0.01' }}
            />
            <TextField
              select
              label="Category"
              value={form.category}
              onChange={handleChange('category')}
              error={!!errors.category}
              helperText={errors.category}
              fullWidth
            >
              {CATEGORIES.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat}
                </MenuItem>
              ))}
            </TextField>
            <DatePicker
              label="Date"
              value={form.date}
              onChange={(value) => setForm((prev) => ({ ...prev, date: value }))}
              slotProps={{
                textField: {
                  error: !!errors.date,
                  helperText: errors.date,
                  fullWidth: true
                }
              }}
            />
            <TextField
              label="Notes"
              value={form.notes}
              onChange={handleChange('notes')}
              multiline
              minRows={2}
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancel}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>
            {initialData ? 'Save changes' : 'Add'}
          </Button>
        </DialogActions>
      </Dialog>
    </LocalizationProvider>
  );
};

export default ExpenseFormDialog;

