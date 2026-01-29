import React, { useMemo } from 'react';
import { Card, CardContent, Typography } from '@mui/material';
import { LineChart, PieChart } from '@mui/x-charts';
import dayjs from 'dayjs';

const ChartsSection = ({ transactions }) => {
  const monthlyData = useMemo(() => {
    const map = new Map();
    transactions.forEach((t) => {
      if (t.type !== 'expense') return;
      const d = dayjs(t.date);
      if (!d.isValid()) return;
      const key = d.format('YYYY-MM');
      map.set(key, (map.get(key) ?? 0) + t.amount);
    });
    const entries = Array.from(map.entries()).sort(([a], [b]) => (a < b ? -1 : 1));
    return {
      xAxis: entries.map(([k]) => k),
      data: entries.map(([, v]) => v)
    };
  }, [transactions]);

  const categoryData = useMemo(() => {
    const map = new Map();
    transactions.forEach((t) => {
      if (t.type !== 'expense') return;
      const key = t.category || 'Other';
      map.set(key, (map.get(key) ?? 0) + t.amount);
    });
    return Array.from(map.entries()).map(([label, value]) => ({ label, value }));
  }, [transactions]);

  return (
    <div className="row g-3 mb-3">
      <div className="col-12 col-lg-8">
        <Card className="h-100">
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Monthly Expense Trend
            </Typography>
            {monthlyData.xAxis.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                Not enough data to display the chart.
              </Typography>
            ) : (
              <LineChart
                height={260}
                xAxis={[
                  {
                    data: monthlyData.xAxis,
                    scaleType: 'point',
                    label: 'Month'
                  }
                ]}
                series={[
                  {
                    data: monthlyData.data,
                    label: 'Expense',
                    area: true,
                    color: '#d32f2f'
                  }
                ]}
              />
            )}
          </CardContent>
        </Card>
      </div>
      <div className="col-12 col-lg-4">
        <Card className="h-100">
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Expense by Category
            </Typography>
            {categoryData.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                Not enough data to display the chart.
              </Typography>
            ) : (
              <PieChart
                height={260}
                series={[
                  {
                    data: categoryData,
                    innerRadius: 30,
                    paddingAngle: 2
                  }
                ]}
                slotProps={{
                  legend: {
                    direction: 'row',
                    position: { vertical: 'bottom', horizontal: 'middle' }
                  }
                }}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ChartsSection;

