import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import type { TransactionTrend } from '../types';

interface TransactionChartProps {
  data: TransactionTrend[];
}

export function TransactionChart({ data }: TransactionChartProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
      <h3 className="mb-4 text-base font-semibold text-foreground">Tren Transaksi Bulanan</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
          <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
          <Tooltip
            contentStyle={{
              borderRadius: '8px',
              border: '1px solid hsl(220, 13%, 91%)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            }}
          />
          <Legend />
          <Bar dataKey="transactions" name="Transaksi" fill="hsl(220, 70%, 50%)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="fraud" name="Fraud" fill="hsl(0, 84%, 60%)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
