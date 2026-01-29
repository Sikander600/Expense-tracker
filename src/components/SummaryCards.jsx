import React from 'react';
import { Card, CardContent, Typography, Stack, Chip } from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';

const SummaryCard = ({ title, amount, color, icon, subtitle }) => (
  <Card className="mb-3 mb-md-0 h-100">
    <CardContent>
      <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
        <Stack spacing={0.5}>
          <Typography variant="subtitle2" color="text.secondary">
            {title}
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            ${amount.toFixed(2)}
          </Typography>
          {subtitle && (
            <Typography variant="caption" color="text.secondary">
              {subtitle}
            </Typography>
          )}
        </Stack>
        <Chip
          icon={icon}
          label={title}
          sx={{
            bgcolor: color + '22',
            color,
            '& .MuiChip-icon': { color }
          }}
        />
      </Stack>
    </CardContent>
  </Card>
);

const SummaryCards = ({ totalIncome, totalExpense }) => {
  const balance = totalIncome - totalExpense;

  return (
    <div className="row g-3 mb-3">
      <div className="col-12 col-md-4">
        <SummaryCard
          title="Total Balance"
          amount={balance}
          color="#1976d2"
          icon={<AccountBalanceWalletIcon />}
          subtitle="Income - Expense"
        />
      </div>
      <div className="col-12 col-md-4">
        <SummaryCard
          title="Total Income"
          amount={totalIncome}
          color="#2e7d32"
          icon={<ArrowUpwardIcon />}
          subtitle="All income entries"
        />
      </div>
      <div className="col-12 col-md-4">
        <SummaryCard
          title="Total Expense"
          amount={totalExpense}
          color="#d32f2f"
          icon={<ArrowDownwardIcon />}
          subtitle="All expense entries"
        />
      </div>
    </div>
  );
};

export default SummaryCards;

