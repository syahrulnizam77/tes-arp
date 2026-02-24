import { ChevronDown } from 'lucide-react';
import { OverviewCards } from '../components/OverviewCard';
import { PemasukanCabangChart } from '../components/PemasukanCabangChart';
import { SumberPemasukanChart } from '../components/SumberPemasukanChart';
import { TrendPendapatanChart } from '../components/TrendPendapatanChart';
import { PersebaranPasienSection } from '../components/PersebaranPasienSection';
import { TopSections } from '../components/TopSections';
import { TATAnalisisChart } from '../components/TATAnalisiChart';
import {
  mockDashboardStats,
  mockSumberPemasukan,
  mockTrendPendapatan,
  mockPersebaranPasien,
  mockTopObat,
  mockTopTindakan,
  mockTopDokter,
} from '../api/mockData';

export default function DashboardPage() {
  return (
    <div className="space-y-3">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className='flex flex-col gap-1'>
          <h1 className="text-[24px] leading-9 font-bold text-text-primary">Dashboard</h1>
          <p className="text-sm text-text-secondary">
            Monitoring performa dan analisis bisnis seluruh cabang
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm text-foreground shadow-sm">
            Semua Cabang
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </button>
          <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm text-foreground shadow-sm">
            30 Hari Terakhir
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Overview + Pemasukan per Cabang */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <OverviewCards stats={mockDashboardStats} />
        <PemasukanCabangChart />
      </div>

      {/* Sumber Pemasukan */}
      <SumberPemasukanChart data={mockSumberPemasukan} />

      {/* Trend Pendapatan Bersih */}
      <TrendPendapatanChart data={mockTrendPendapatan} />

      {/* Persebaran Pasien */}
      <PersebaranPasienSection data={mockPersebaranPasien} />

      {/* Top 5 Sections */}
      <TopSections
        topObat={mockTopObat}
        topTindakan={mockTopTindakan}
        topDokter={mockTopDokter}
      />

      {/* TAT Analisis */}
      <TATAnalisisChart />
    </div>
  );
}
