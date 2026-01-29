import React from 'react';
import { TextField, MenuItem, Stack, IconButton, Tooltip } from '@mui/material';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import ClearAllIcon from '@mui/icons-material/ClearAll';

const FiltersBar = ({
  categories,
  filters,
  onFiltersChange,
  onClearFilters
}) => {
  const handleChange = (field) => (event) => {
    onFiltersChange({ ...filters, [field]: event.target.value });
  };

  const handleDateChange = (field) => (value) => {
    onFiltersChange({ ...filters, [field]: value });
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={1.5}
        alignItems={{ xs: 'stretch', md: 'center' }}
        className="mb-3"
      >
        <TextField
          label="Search by title"
          size="small"
          fullWidth
          value={filters.search}
          onChange={handleChange('search')}
        />
        <TextField
          select
          label="Type"
          size="small"
          value={filters.type}
          onChange={handleChange('type')}
          sx={{ minWidth: 130 }}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="income">Income</MenuItem>
          <MenuItem value="expense">Expense</MenuItem>
        </TextField>
        <TextField
          select
          label="Category"
          size="small"
          value={filters.category}
          onChange={handleChange('category')}
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="">All</MenuItem>
          {categories.map((cat) => (
            <MenuItem key={cat} value={cat}>
              {cat}
            </MenuItem>
          ))}
        </TextField>
        <DatePicker
          label="From"
          value={filters.fromDate}
          onChange={handleDateChange('fromDate')}
          slotProps={{
            textField: {
              size: 'small',
              sx: { minWidth: 150 }
            }
          }}
        />
        <DatePicker
          label="To"
          value={filters.toDate}
          onChange={handleDateChange('toDate')}
          slotProps={{
            textField: {
              size: 'small',
              sx: { minWidth: 150 }
            }
          }}
        />
        <Tooltip title="Clear filters">
          <IconButton onClick={onClearFilters}>
            <ClearAllIcon />
          </IconButton>
        </Tooltip>
      </Stack>
    </LocalizationProvider>
  );
};

export default FiltersBar;

