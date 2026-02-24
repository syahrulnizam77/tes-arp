import { useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { Info } from 'lucide-react';
import type { SumberPemasukan } from '../types';

interface SumberPemasukanChartProps {
  data: SumberPemasukan[];
}

export function SumberPemasukanChart({ data }: SumberPemasukanChartProps) {
  const [activeView, setActiveView] = useState<'nominal' | 'persentase'>('nominal');

  return (
    <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
      {/* Tabs */}
      <div className="mb-4 flex items-center justify-center gap-1 border-b border-border">
        {['Jenis Pemasukan', 'Sumber Pemasukan', 'Pemasukan per Departemen'].map((tab, i) => (
          <button
            key={tab}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              i === 1
                ? 'border-b-2 border-primary text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-semibold text-foreground">Sumber Pemasukan</h3>
          <Info className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="flex rounded-lg border border-border">
          <button
            onClick={() => setActiveView('nominal')}
            className={`px-4 py-1.5 text-sm font-medium transition-colors ${
              activeView === 'nominal'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground'
            }`}
          >
            Nominal
          </button>
          <button
            onClick={() => setActiveView('persentase')}
            className={`px-4 py-1.5 text-sm font-medium transition-colors ${
              activeView === 'persentase'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground'
            }`}
          >
            Persentase
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-8">
        <ResponsiveContainer width={200} height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={90}
              paddingAngle={3}
              dataKey="value"
              nameKey="name"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        <div className="flex-1 space-y-4">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-foreground">{item.name}</span>
              </div>
              <span className="text-sm font-semibold text-foreground">
                Rp{new Intl.NumberFormat('id-ID').format(item.value)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
