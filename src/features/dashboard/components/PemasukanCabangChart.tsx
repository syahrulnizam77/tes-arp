import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Info } from 'lucide-react';
import { cabangBarData, mockCabangPemasukan } from '../api/mockData';

export function PemasukanCabangChart() {
  return (
    <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <h3 className="text-base font-semibold text-foreground">Pemasukan per Cabang</h3>
        <Info className="h-4 w-4 text-muted-foreground" />
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={cabangBarData} barSize={18}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="hsl(220, 9%, 46%)" />
          <YAxis tick={{ fontSize: 11 }} stroke="hsl(220, 9%, 46%)" />
          <Tooltip />
          {mockCabangPemasukan.map((cabang) => (
            <Bar
              key={cabang.name}
              dataKey={cabang.name}
              stackId="a"
              fill={cabang.color}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="mt-4 grid grid-cols-4 gap-x-4 gap-y-2">
        {mockCabangPemasukan.map((cabang) => (
          <div key={cabang.name} className="flex items-center gap-2 text-xs">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: cabang.color }}
            />
            <span className="text-muted-foreground">{cabang.name}</span>
            <span className="font-medium text-foreground">{cabang.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
