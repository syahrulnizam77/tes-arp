import { useState } from 'react';
import { Info } from 'lucide-react';
import type { PersebaranPasien } from '../types';

interface PersebaranPasienProps {
  data: PersebaranPasien[];
}

export function PersebaranPasienSection({ data }: PersebaranPasienProps) {
  const [activeTab, setActiveTab] = useState<'jumlah' | 'pendapatan'>('jumlah');

  return (
    <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-semibold text-foreground">Persebaran Pasien</h3>
          <Info className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="flex rounded-lg border border-border">
          <button
            onClick={() => setActiveTab('jumlah')}
            className={`px-4 py-1.5 text-sm font-medium transition-colors ${
              activeTab === 'jumlah'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground'
            }`}
          >
            Jumlah Pasien
          </button>
          <button
            onClick={() => setActiveTab('pendapatan')}
            className={`px-4 py-1.5 text-sm font-medium transition-colors ${
              activeTab === 'pendapatan'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground'
            }`}
          >
            Pendapatan per Kota
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-8">
        {/* Map placeholder */}
        <div className="flex items-center justify-center rounded-lg bg-accent/50 p-8">
          <div className="text-center text-sm text-muted-foreground">
            <p className="text-lg font-semibold text-foreground">Peta Indonesia</p>
            <p className="mt-1">Visualisasi persebaran pasien</p>
          </div>
        </div>

        {/* City list */}
        <div>
          <div className="mb-3 flex items-center justify-between text-xs font-medium text-muted-foreground">
            <span>Kota</span>
            <span>JUMLAH PASIEN</span>
          </div>
          <div className="space-y-4">
            {data.map((item) => (
              <div key={item.kota} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-foreground">{item.kota}</span>
                </div>
                <span className="text-sm font-semibold text-foreground">
                  {new Intl.NumberFormat('id-ID').format(item.jumlah)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
