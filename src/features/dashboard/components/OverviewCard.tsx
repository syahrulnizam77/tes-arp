import { TrendingUp, Wallet, DollarSign, Pill, Users, UserCheck } from 'lucide-react';
import { formatNumber } from '@/shared/utils/formatters';
import type { DashboardStats } from '../types';
import InfoIcon from '@/shared/Icons/InfoIcon';

interface OverviewCardsProps {
  stats: DashboardStats;
}

const cards = [
  {
    title: 'Total Pendapatan',
    key: 'totalPendapatan' as const,
    icon: Wallet,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    format: (v: number) => `Rp${formatNumber(Math.abs(v))}`,
    valueColor: 'text-foreground',
    change: '2.45%',
    positive: true,
  },
  {
    title: 'Total Pengeluaran',
    key: 'totalPengeluaran' as const,
    icon: DollarSign,
    iconBg: 'bg-stat-negative/10',
    iconColor: 'text-stat-negative',
    format: (v: number) => `-Rp${formatNumber(Math.abs(v))}`,
    valueColor: 'text-stat-negative',
    change: '2.45%',
    positive: true,
  },
  {
    title: 'Total Laba Bersih',
    key: 'totalLabaBersih' as const,
    icon: TrendingUp,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    format: (v: number) => `Rp${formatNumber(Math.abs(v))}`,
    valueColor: 'text-foreground',
    change: '2.45%',
    positive: true,
  },
  {
    title: 'Penjualan Obat/BHP',
    key: 'penjualanObatBHP' as const,
    icon: Pill,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    format: (v: number) => `Rp${formatNumber(Math.abs(v))}`,
    valueColor: 'text-foreground',
    change: '2.45%',
    positive: true,
  },
  {
    title: 'Total Pasien',
    key: 'totalPasien' as const,
    icon: Users,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    format: (v: number) => formatNumber(v),
    valueColor: 'text-foreground',
    change: '2.45%',
    positive: true,
  },
  {
    title: 'Total Kunjungan Pasien',
    key: 'totalKunjunganPasien' as const,
    icon: UserCheck,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    format: (v: number) => formatNumber(v),
    valueColor: 'text-foreground',
    change: '2.45%',
    positive: true,
  },
];

export function OverviewCards({ stats }: OverviewCardsProps) {
  return (
    <div className="rounded-tr-2xl rounded-bl-2xl rounded-br-2xl bg-card">
      <div className="p-5 border border-b flex items-center gap-2.5">
        <h3 className="text-[18px] font-semibold text-foreground">Overview</h3>
        <InfoIcon className="h-5 w-5 text-muted-foreground" />
      </div>
      <div className="p-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <div
            key={card.key}
            className="rounded-lg border border-border bg-card p-4"
          >
            <div className="flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.iconBg}`}>
                <card.icon className={`h-5 w-5 ${card.iconColor}`} />
              </div>
              <div className="flex items-center gap-1.5">
                <p className="text-sm font-medium text-muted-foreground">{card.title}</p>
                <InfoIcon className="h-3.5 w-3.5 text-muted-foreground" />
              </div>
            </div>
            <p className={`mt-3 text-2xl font-bold ${card.valueColor}`}>
              {card.format(stats[card.key])}
            </p>
            <div className="mt-3 flex items-center gap-1.5">
              <TrendingUp className="h-3.5 w-3.5 text-stat-positive" />
              <span className="text-xs font-medium text-stat-positive">
                {card.change}
              </span>
              <span className="text-xs text-muted-foreground">dari Desember</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
