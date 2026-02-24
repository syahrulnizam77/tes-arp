import type { FraudTransaction, FraudOverview, FraudTransactionDetail, FraudTab, TabConfig } from '../types';

// ── Overview data per tab ──
const overviewByTab: Record<FraudTab, FraudOverview> = {
  'obat-tindakan-coret': {
    totalObatTindakanCoret: 1500,
    totalHargaObatDicoret: 25000000,
    totalHargaProsedurDicoret: 25000000,
  },
  'non-bpjs': {
    totalObatTindakanCoret: 320,
    totalHargaObatDicoret: 0,
    totalHargaProsedurDicoret: 18500000,
  },
  'void-transaksi': {
    totalObatTindakanCoret: 87,
    totalHargaObatDicoret: 12400000,
    totalHargaProsedurDicoret: 9800000,
  },
  'cancel-appointment': {
    totalObatTindakanCoret: 245,
    totalHargaObatDicoret: 0,
    totalHargaProsedurDicoret: 0,
  },
  'merge-rekam-medis': {
    totalObatTindakanCoret: 56,
    totalHargaObatDicoret: 0,
    totalHargaProsedurDicoret: 0,
  },
  'overbudget-kapitasi': {
    totalObatTindakanCoret: 134,
    totalHargaObatDicoret: 45000000,
    totalHargaProsedurDicoret: 32000000,
  },
  'audit-trail': {
    totalObatTindakanCoret: 2100,
    totalHargaObatDicoret: 0,
    totalHargaProsedurDicoret: 0,
  },
};

// ── Tab config (labels for overview cards & table columns) ──
export const tabConfigs: Record<FraudTab, TabConfig> = {
  'obat-tindakan-coret': {
    title: 'Obat & Tindakan Coret',
    overviewLabels: ['Total Obat & Tindakan Coret', 'Total Harga Obat Dicoret', 'Total Harga Prosedur Dicoret'],
    columns: ['Daftar', 'Appointment', 'Pasien', 'Cabang', 'Nama Obat', 'Total Harga Obat', 'Prosedur', 'Total Harga Prosedur'],
  },
  'non-bpjs': {
    title: 'Non BPJS Pembayaran Rp0',
    overviewLabels: ['Total Transaksi Rp0', 'Total Harga Obat', 'Total Harga Prosedur'],
    columns: ['Daftar', 'Appointment', 'Pasien', 'Cabang', 'Jenis Pembayaran', 'Total Tagihan', 'Status', 'Kasir'],
  },
  'void-transaksi': {
    title: 'Void Transaksi',
    overviewLabels: ['Total Void Transaksi', 'Total Nilai Obat Void', 'Total Nilai Prosedur Void'],
    columns: ['Daftar', 'Tanggal Void', 'Pasien', 'Cabang', 'Alasan Void', 'Total Nilai', 'Di-void Oleh', 'Status'],
  },
  'cancel-appointment': {
    title: 'Cancel Appointment',
    overviewLabels: ['Total Cancel Appointment', 'Total Harga Obat', 'Total Harga Prosedur'],
    columns: ['Daftar', 'Tanggal Cancel', 'Pasien', 'Cabang', 'Dokter', 'Alasan Cancel', 'Di-cancel Oleh', 'Status'],
  },
  'merge-rekam-medis': {
    title: 'Merge Rekam Medis',
    overviewLabels: ['Total Merge RM', 'Total Harga Obat', 'Total Harga Prosedur'],
    columns: ['Daftar', 'Tanggal Merge', 'Pasien Asal', 'Pasien Tujuan', 'Cabang', 'Jumlah RM', 'Di-merge Oleh', 'Status'],
  },
  'overbudget-kapitasi': {
    title: 'Overbudget Kapitasi BPJS',
    overviewLabels: ['Total Overbudget', 'Total Kelebihan Obat', 'Total Kelebihan Prosedur'],
    columns: ['Daftar', 'Periode', 'Cabang', 'Budget Kapitasi', 'Realisasi', 'Selisih', 'Persentase', 'Status'],
  },
  'audit-trail': {
    title: 'Audit Trail Rekam Medis',
    overviewLabels: ['Total Perubahan RM', 'Total Harga Obat', 'Total Harga Prosedur'],
    columns: ['Daftar', 'Tanggal Ubah', 'Pasien', 'Cabang', 'Field Diubah', 'Nilai Lama', 'Nilai Baru', 'Diubah Oleh'],
  },
};

// ── Detail data (shared for obat-tindakan-coret) ──
const mockDetails: FraudTransactionDetail[] = [
  {
    namaObat: 'ABBOTIC 125 MG/5 ML SIRUP (hardcode)',
    jumlah: 2,
    hargaObat: 12000,
    totalHargaObat: 24000,
    dicatatOleh: 'Juli Nurafmi',
    tanggalCatat: 'Jam 18-02-2026 (15:06)',
    dicoretOleh: 'Ami',
    tanggalCoret: '18-02-2026 (15:08)',
  },
  {
    namaObat: 'ABBOTIC 125 MG/5 ML',
    jumlah: 2,
    hargaObat: 12000,
    totalHargaObat: 24000,
    dicatatOleh: 'Juli Nurafmi',
    tanggalCatat: 'Jam 18-02-2026 (15:06)',
    dicoretOleh: 'Ami',
    tanggalCoret: '18-02-2026 (15:08)',
  },
  {
    namaObat: 'ABBOTIC 125 MG/5 ML',
    jumlah: 2,
    hargaObat: 12000,
    totalHargaObat: 24000,
    dicatatOleh: 'Juli Nurafmi',
    tanggalCatat: 'Jam 18-02-2026 (15:06)',
    dicoretOleh: 'Ami',
    tanggalCoret: '18-02-2026 (15:08)',
  },
];

// ── Transaction generators per tab ──
const names = ['Budi Santoso', 'Siti Aminah', 'Andi Wijaya', 'Dewi Lestari', 'Rudi Hartono'];
const branches = ['Jatinangor', 'Itenas', 'Cimahi', 'Bandung'];

function generateObatTindakanCoret(): FraudTransaction[] {
  return Array.from({ length: 10 }, (_, i) => ({
    id: `OTC-${String(i + 1).padStart(4, '0')}`,
    daftar: '03/02/2026',
    appointment: '03/02/2026',
    pasien: names[i % names.length],
    cabang: branches[i % branches.length],
    namaObat: i === 0 ? 'ABBOTIC 125 & 3 Obat Lainnya' : 'ABBOTIC 125 MG/5 ML SIRUP...',
    totalHargaObat: 2750000,
    prosedur: i === 1 ? 'Konsultasi Umum & Diagnosa' : 'Konsultasi Umum',
    totalHargaProsedur: 2750000,
    details: i <= 1 ? mockDetails : undefined,
  }));
}

function generateNonBpjs(): FraudTransaction[] {
  const jenisPembayaran = ['Tunai', 'BPJS', 'Asuransi Swasta'];
  return Array.from({ length: 8 }, (_, i) => ({
    id: `NBPJS-${String(i + 1).padStart(4, '0')}`,
    daftar: '05/02/2026',
    appointment: '05/02/2026',
    pasien: names[(i + 1) % names.length],
    cabang: branches[(i + 2) % branches.length],
    namaObat: jenisPembayaran[i % jenisPembayaran.length],
    totalHargaObat: 0,
    prosedur: 'Selesai',
    totalHargaProsedur: 0,
  }));
}

function generateVoidTransaksi(): FraudTransaction[] {
  const alasan = ['Salah input', 'Pasien batal', 'Duplikasi data', 'Koreksi harga'];
  return Array.from({ length: 7 }, (_, i) => ({
    id: `VOID-${String(i + 1).padStart(4, '0')}`,
    daftar: '10/02/2026',
    appointment: '10/02/2026',
    pasien: names[(i + 2) % names.length],
    cabang: branches[i % branches.length],
    namaObat: alasan[i % alasan.length],
    totalHargaObat: 1500000 + i * 250000,
    prosedur: 'Dr. ' + ['Ahmad', 'Budi', 'Clara'][i % 3],
    totalHargaProsedur: 0,
  }));
}

function generateCancelAppointment(): FraudTransaction[] {
  const alasan = ['Pasien tidak datang', 'Jadwal bentrok', 'Dokter berhalangan', 'Permintaan pasien'];
  return Array.from({ length: 9 }, (_, i) => ({
    id: `CAN-${String(i + 1).padStart(4, '0')}`,
    daftar: '12/02/2026',
    appointment: '12/02/2026',
    pasien: names[i % names.length],
    cabang: branches[(i + 1) % branches.length],
    namaObat: 'Dr. ' + ['Ahmad', 'Budi', 'Clara', 'Diana'][i % 4],
    totalHargaObat: 0,
    prosedur: alasan[i % alasan.length],
    totalHargaProsedur: 0,
  }));
}

function generateMergeRM(): FraudTransaction[] {
  return Array.from({ length: 5 }, (_, i) => ({
    id: `MRG-${String(i + 1).padStart(4, '0')}`,
    daftar: '15/02/2026',
    appointment: `RM-${1000 + i}`,
    pasien: names[i % names.length],
    cabang: names[(i + 2) % names.length],
    namaObat: branches[i % branches.length],
    totalHargaObat: 2 + i,
    prosedur: 'Admin ' + ['Rina', 'Sari', 'Tono'][i % 3],
    totalHargaProsedur: 0,
  }));
}

function generateOverbudget(): FraudTransaction[] {
  return Array.from({ length: 6 }, (_, i) => ({
    id: `OVB-${String(i + 1).padStart(4, '0')}`,
    daftar: '01/02/2026',
    appointment: 'Februari 2026',
    pasien: branches[i % branches.length],
    cabang: '',
    namaObat: String(50000000 + i * 5000000),
    totalHargaObat: 55000000 + i * 5000000,
    prosedur: `${((55000000 + i * 5000000) / (50000000 + i * 5000000) * 100).toFixed(1)}%`,
    totalHargaProsedur: 0,
  }));
}

function generateAuditTrail(): FraudTransaction[] {
  const fields = ['Diagnosa', 'Resep Obat', 'Tindakan', 'Alergi', 'Riwayat'];
  return Array.from({ length: 12 }, (_, i) => ({
    id: `AUD-${String(i + 1).padStart(4, '0')}`,
    daftar: '18/02/2026',
    appointment: '18/02/2026',
    pasien: names[i % names.length],
    cabang: branches[i % branches.length],
    namaObat: fields[i % fields.length],
    totalHargaObat: 0,
    prosedur: 'Dr. ' + ['Ahmad', 'Budi', 'Clara'][i % 3],
    totalHargaProsedur: 0,
  }));
}

// ── Public API ──
export function getMockOverview(tab: FraudTab): FraudOverview {
  return overviewByTab[tab];
}

export function getMockTransactions(tab: FraudTab): FraudTransaction[] {
  const generators: Record<FraudTab, () => FraudTransaction[]> = {
    'obat-tindakan-coret': generateObatTindakanCoret,
    'non-bpjs': generateNonBpjs,
    'void-transaksi': generateVoidTransaksi,
    'cancel-appointment': generateCancelAppointment,
    'merge-rekam-medis': generateMergeRM,
    'overbudget-kapitasi': generateOverbudget,
    'audit-trail': generateAuditTrail,
  };
  return generators[tab]();
}

// Keep backward compat exports
export const mockFraudOverview = overviewByTab['obat-tindakan-coret'];
export const mockFraudTransactions = generateObatTindakanCoret();
