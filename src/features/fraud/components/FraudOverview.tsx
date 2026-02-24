import { Users, DollarSign, Info } from 'lucide-react';
import { formatNumber } from '@/shared/utils/formatters';
import type { FraudOverview } from '../types';

interface FraudOverviewCardsProps {
  overview: FraudOverview;
  labels: [string, string, string];
}

export function FraudOverviewCards({ overview, labels }: FraudOverviewCardsProps) {
  const values = [
    overview.totalObatTindakanCoret,
    overview.totalHargaObatDicoret,
    overview.totalHargaProsedurDicoret,
  ];

  const cards = labels.map((label, i) => {
    const isMonetary = values[i] > 10000;
    return {
      label,
      value: isMonetary ? `Rp${formatNumber(values[i])}` : formatNumber(values[i]),
      icon: i === 0 ? Users : DollarSign,
      iconBg: i === 0 ? 'bg-muted' : 'bg-stat-negative/10',
      iconColor: i === 0 ? 'text-muted-foreground' : 'text-stat-negative',
      valueColor: i === 0 ? 'text-foreground' : values[i] > 0 ? 'text-stat-negative' : 'text-foreground',
    };
  });

  return (
    <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <h3 className="text-base font-semibold text-foreground">Overview</h3>
        <Info className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {cards.map((card, i) => (
          <div key={i} className="rounded-lg border border-border p-4">
            <div className="flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.iconBg}`}>
                <card.icon className={`h-5 w-5 ${card.iconColor}`} />
              </div>
              <div className="flex items-center gap-1.5">
                <p className="text-sm font-medium text-muted-foreground">{card.label}</p>
                <Info className="h-3.5 w-3.5 text-muted-foreground" />
              </div>
            </div>
            <p className={`mt-3 text-2xl font-bold ${card.valueColor}`}>
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
