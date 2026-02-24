export interface DashboardStats {
  totalPendapatan: number;
  totalPengeluaran: number;
  totalLabaBersih: number;
  penjualanObatBHP: number;
  totalPasien: number;
  totalKunjunganPasien: number;
}

export interface CabangPemasukan {
  name: string;
  value: number;
  color: string;
}

export interface SumberPemasukan {
  name: string;
  value: number;
  color: string;
}

export interface TrendPendapatan {
  month: string;
  [cabang: string]: number | string;
}

export interface PersebaranPasien {
  kota: string;
  jumlah: number;
  color: string;
}

export interface TopObat {
  name: string;
  nominal: number;
  unit: number;
  percentage: number;
}

export interface TopTindakan {
  name: string;
  nominal: number;
  kali: number;
  percentage: number;
}

export interface TopDokter {
  name: string;
  spesialis: string;
  pendapatan: number;
  pasien: number;
  percentage: number;
}

export interface CategoryDistribution {
  name: string;
  value: number;
  color: string;
}

export interface DashboardStats {
  totalTransactions: number;
  totalAmount: number;
  totalFraudDetected: number;
  fraudPercentage: number;
  // add any other existing properties here
}
export interface TransactionTrend {
  month: string;
  transactions: number;
  fraud: number;
}