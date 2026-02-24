import { useState, useMemo } from 'react';
import { ChevronDown } from 'lucide-react';
import { FraudInfoBanner } from '../components/FraudInfoBanner';
import { FraudTabs } from '../components/FraudTabs';
import { FraudOverviewCards } from '../components/FraudOverview';
import { FraudTable } from '../components/FraudTable';
import { getMockOverview, getMockTransactions, tabConfigs } from '../api/mockData';
import type { FraudTab } from '../types';

export default function FraudDetectionPage() {
  const [activeTab, setActiveTab] = useState<FraudTab>('obat-tindakan-coret');

  const overview = useMemo(() => getMockOverview(activeTab), [activeTab]);
  const transactions = useMemo(() => getMockTransactions(activeTab), [activeTab]);
  const config = tabConfigs[activeTab];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Fraud Detection</h1>
          <p className="text-sm text-muted-foreground">
            Monitoring dan deteksi anomali transaksi untuk pencegahan fraud
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm text-foreground shadow-sm">
          Semua Cabang
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </button>
      </div>

      {/* Info Banner */}
      <FraudInfoBanner />

      {/* Tabs */}
      <FraudTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Overview */}
      <FraudOverviewCards overview={overview} labels={config.overviewLabels} />

      {/* Table */}
      <FraudTable data={transactions} title={config.title} columns={config.columns} activeTab={activeTab} />
    </div>
  );
}

