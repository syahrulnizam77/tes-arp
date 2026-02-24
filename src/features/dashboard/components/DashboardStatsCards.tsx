import { TrendingUp, TrendingDown, DollarSign, ShieldAlert, Activity } from 'lucide-react';
import { formatCurrency, formatNumber } from '@/shared/utils/formatters';
import type { DashboardStats } from '../types';

interface StatsCardsProps {
  stats: DashboardStats;
}

const cards = [
  {
    title: 'Total Transaksi',
    key: 'totalTransactions' as const,
    icon: Activity,
    format: formatNumber,
    change: '+12.5%',
    positive: true,
  },
  {
    title: 'Total Nominal',
    key: 'totalAmount' as const,
    icon: DollarSign,
    format: formatCurrency,
    change: '+8.2%',
    positive: true,
  },
  {
    title: 'Fraud Terdeteksi',
    key: 'totalFraudDetected' as const,
    icon: ShieldAlert,
    format: formatNumber,
    change: '-3.1%',
    positive: false,
  },
  {
    title: 'Persentase Fraud',
    key: 'fraudPercentage' as const,
    icon: ShieldAlert,
    format: (v: number) => `${v}%`,
    change: '-0.3%',
    positive: false,
  },
];

export function DashboardStatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.key}
          className="rounded-lg border border-border bg-card p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">{card.title}</p>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <card.icon className="h-4 w-4 text-primary" />
            </div>
          </div>
          <p className="mt-2 text-2xl font-bold text-foreground">
            {card.format(stats[card.key])}
          </p>
          <div className="mt-2 flex items-center gap-1">
            {card.positive ? (
              <TrendingUp className="h-3 w-3 text-stat-positive" />
            ) : (
              <TrendingDown className="h-3 w-3 text-stat-negative" />
            )}
            <span
              className={`text-xs font-medium ${
                card.positive ? 'text-stat-positive' : 'text-stat-negative'
              }`}
            >
              {card.change}
            </span>
            <span className="text-xs text-muted-foreground">vs bulan lalu</span>
          </div>
        </div>
      ))}
    </div>
  );
}
