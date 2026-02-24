import { Info } from 'lucide-react';

export function FraudInfoBanner() {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-info-border bg-info-bg p-4">
      <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-info-fg" />
      <p className="text-sm text-info-fg">
        <strong>Catatan:</strong> Data fraud terdeteksi periode Februari 2024. Memastikan platform
        detektisi mencangkup dan me-review seluruh cabang.
      </p>
    </div>
  );
}
