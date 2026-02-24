export interface FraudTransaction {
  id: string;
  daftar: string;
  appointment: string;
  pasien: string;
  cabang: string;
  namaObat: string;
  totalHargaObat: number;
  prosedur: string;
  totalHargaProsedur: number;
  details?: FraudTransactionDetail[];
}

export interface FraudTransactionDetail {
  namaObat: string;
  jumlah: number;
  hargaObat: number;
  totalHargaObat: number;
  dicatatOleh: string;
  tanggalCatat: string;
  dicoretOleh: string;
  tanggalCoret: string;
}

export interface FraudProsedurDetail {
  namaProsedur: string;
  hargaProsedur: number;
  diskonProsedur: number;
  totalHarga: number;
  dicatatOleh: string;
  tanggalCatat: string;
  dicoretOleh: string;
  tanggalCoret: string;
}

export interface FraudOverview {
  totalObatTindakanCoret: number;
  totalHargaObatDicoret: number;
  totalHargaProsedurDicoret: number;
}

export interface TabConfig {
  title: string;
  overviewLabels: [string, string, string];
  columns: string[];
}

export type FraudTab =
  | 'obat-tindakan-coret'
  | 'non-bpjs'
  | 'void-transaksi'
  | 'cancel-appointment'
  | 'merge-rekam-medis'
  | 'overbudget-kapitasi'
  | 'audit-trail';
