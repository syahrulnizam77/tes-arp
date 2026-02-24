import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { ChevronDown } from 'lucide-react';
import type { TrendPendapatan } from '../types';

interface TrendPendapatanChartProps {
  data: TrendPendapatan[];
}

const cabangColors: Record<string, string> = {
  Itenas: '#2563EB',
  'Kiara Husada': '#F97316',
  Leles: '#EF4444',
  Assalam: '#22C55E',
  Karangpawitan: '#EC4899',
  Rende: '#06B6D4',
  Leuwigoong: '#8B5CF6',
  Jatinangor: '#EF4444',
};

const cabangNames = Object.keys(cabangColors);

export function TrendPendapatanChart({ data }: TrendPendapatanChartProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
      <div className="mb-1 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-foreground">Trend Pendapatan Bersih</h3>
          <p className="text-xs text-muted-foreground">
            Perbandingan pendapatan bersih bulanan per cabang (dalam juta Rupiah)
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm text-foreground">
          2026
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>

      <div className="flex gap-4">
        {/* Legend on left */}
        <div className="flex flex-col gap-1 pt-8">
          {cabangNames.map((name) => (
            <div key={name} className="flex items-center gap-1.5 whitespace-nowrap">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: cabangColors[name] }}
              />
              <span className="text-xs" style={{ color: cabangColors[name] }}>
                {name}
              </span>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="flex-1">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(220, 9%, 46%)" />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(220, 9%, 46%)" domain={[0, 500]} ticks={[0, 50, 100, 200, 300, 400, 500]} />
              <Tooltip />
              {cabangNames.map((name) => (
                <Line
                  key={name}
                  type="monotone"
                  dataKey={name}
                  stroke={cabangColors[name]}
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
