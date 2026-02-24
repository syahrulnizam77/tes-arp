import type { FraudTab } from '../types';

interface FraudTabsProps {
  activeTab: FraudTab;
  onTabChange: (tab: FraudTab) => void;
}

const tabs: { id: FraudTab; label: string }[] = [
  { id: 'obat-tindakan-coret', label: 'Obat & Tindakan Coret' },
  { id: 'non-bpjs', label: 'Non BPJS Pembayaran Rp0' },
  { id: 'void-transaksi', label: 'Void Transaksi' },
  { id: 'cancel-appointment', label: 'Cancel Appointment' },
  { id: 'merge-rekam-medis', label: 'Merge Rekam Medis' },
  { id: 'overbudget-kapitasi', label: 'Overbudget Kapitasi BPJS' },
  { id: 'audit-trail', label: 'Audit Trail Rekam Medis' },
];

export function FraudTabs({ activeTab, onTabChange }: FraudTabsProps) {
  return (
    <div className="scrollbar-thin flex gap-1 overflow-x-auto border-b border-border">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`whitespace-nowrap px-4 py-2.5 text-sm font-medium transition-colors ${
            activeTab === tab.id
              ? 'border-b-2 border-primary text-primary'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
