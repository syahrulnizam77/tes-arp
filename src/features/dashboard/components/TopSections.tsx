import { useState } from 'react';
import { Info } from 'lucide-react';
import { formatNumber } from '@/shared/utils/formatters';
import type { TopObat, TopTindakan, TopDokter } from '../types';

interface TopSectionsProps {
  topObat: TopObat[];
  topTindakan: TopTindakan[];
  topDokter: TopDokter[];
}

export function TopSections({ topObat, topTindakan, topDokter }: TopSectionsProps) {
  const [obatTab, setObatTab] = useState<'omzet' | 'profit'>('omzet');

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Top 5 Obat Terlaris */}
      <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
        <div className="mb-3 flex rounded-lg border border-border">
          <button
            onClick={() => setObatTab('omzet')}
            className={`flex-1 px-3 py-1.5 text-sm font-medium transition-colors ${
              obatTab === 'omzet'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground'
            }`}
          >
            Omzet
          </button>
          <button
            onClick={() => setObatTab('profit')}
            className={`flex-1 px-3 py-1.5 text-sm font-medium transition-colors ${
              obatTab === 'profit'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground'
            }`}
          >
            Profit
          </button>
        </div>
        <div className="flex items-center gap-2">
          <h3 className="text-base font-semibold text-foreground">Top 5 Obat Terlaris</h3>
          <Info className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="mt-4 space-y-4">
          {topObat.map((item, i) => (
            <div key={i} className="rounded-lg border border-border p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{item.name}</span>
                <span className="text-sm font-bold text-foreground">
                  Rp {formatNumber(item.nominal)}
                </span>
              </div>
              <div className="text-right text-xs text-muted-foreground">
                {formatNumber(item.unit)} unit
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-accent">
                <div
                  className="h-1.5 rounded-full bg-[#38BDF8]"
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top 5 Tindakan Medis */}
      <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-semibold text-foreground">Top 5 Tindakan Medis</h3>
          <Info className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="mt-4 space-y-4">
          {topTindakan.map((item, i) => (
            <div key={i} className="rounded-lg border border-border p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">{item.name}</span>
                <span className="text-sm font-bold text-foreground">
                  Rp {formatNumber(item.nominal)}
                </span>
              </div>
              <div className="text-right text-xs text-muted-foreground">
                {formatNumber(item.kali)} kali
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-accent">
                <div
                  className="h-1.5 rounded-full bg-[#38BDF8]"
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top 5 Dokter */}
      <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-semibold text-foreground">Top 5 Dokter Berdasarkan Pendapatan</h3>
          <Info className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="mt-4 space-y-4">
          {topDokter.map((item, i) => (
            <div key={i} className="rounded-lg border border-border p-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-foreground">{item.name}</span>
                  <p className="text-xs text-muted-foreground">{item.spesialis}</p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-foreground">
                    Rp {formatNumber(item.pendapatan)}
                  </span>
                  <p className="text-xs text-muted-foreground">{item.pasien} pasien</p>
                </div>
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-accent">
                <div
                  className="h-1.5 rounded-full bg-[#38BDF8]"
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
