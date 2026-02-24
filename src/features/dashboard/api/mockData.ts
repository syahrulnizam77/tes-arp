import type {
  DashboardStats,
  CabangPemasukan,
  SumberPemasukan,
  TrendPendapatan,
  PersebaranPasien,
  TopObat,
  TopTindakan,
  TopDokter,
} from '../types';

export const mockDashboardStats: DashboardStats = {
  totalPendapatan: 40000000,
  totalPengeluaran: -20000000,
  totalLabaBersih: 15000000,
  penjualanObatBHP: 40000000,
  totalPasien: 1500,
  totalKunjunganPasien: 1500,
  totalTransactions: 0,
  totalAmount: 0,
  totalFraudDetected: 0,
  fraudPercentage: 0
};

export const mockCabangPemasukan: CabangPemasukan[] = [
  { name: 'Itenas', value: 19, color: '#1B3A5C' },
  { name: 'Kiara Husada', value: 15, color: '#2B5F8E' },
  { name: 'Assalam', value: 15, color: '#3D7FBA' },
  { name: 'Jatinangor', value: 14, color: '#5BA3D9' },
  { name: 'Karangpawitan', value: 12, color: '#7BC4F0' },
  { name: 'Leles', value: 10, color: '#95D5F7' },
  { name: 'Leuwigoong', value: 8, color: '#B5E5FC' },
  { name: 'Rende', value: 7, color: '#D0F0FF' },
];

const cabangBarData = [
  { name: 'Jan', Itenas: 85, 'Kiara Husada': 70, Assalam: 65, Jatinangor: 55, Karangpawitan: 50, Leles: 45, Leuwigoong: 40, Rende: 35 },
  { name: 'Feb', Itenas: 90, 'Kiara Husada': 75, Assalam: 60, Jatinangor: 58, Karangpawitan: 48, Leles: 42, Leuwigoong: 38, Rende: 30 },
  { name: 'Mar', Itenas: 88, 'Kiara Husada': 72, Assalam: 68, Jatinangor: 52, Karangpawitan: 55, Leles: 40, Leuwigoong: 35, Rende: 32 },
  { name: 'Apr', Itenas: 92, 'Kiara Husada': 78, Assalam: 62, Jatinangor: 60, Karangpawitan: 45, Leles: 48, Leuwigoong: 42, Rende: 28 },
  { name: 'May', Itenas: 87, 'Kiara Husada': 74, Assalam: 66, Jatinangor: 54, Karangpawitan: 52, Leles: 46, Leuwigoong: 36, Rende: 34 },
  { name: 'Jun', Itenas: 95, 'Kiara Husada': 80, Assalam: 70, Jatinangor: 62, Karangpawitan: 50, Leles: 44, Leuwigoong: 40, Rende: 30 },
  { name: 'Jul', Itenas: 82, 'Kiara Husada': 68, Assalam: 58, Jatinangor: 50, Karangpawitan: 48, Leles: 40, Leuwigoong: 34, Rende: 28 },
  { name: 'Aug', Itenas: 90, 'Kiara Husada': 76, Assalam: 64, Jatinangor: 56, Karangpawitan: 52, Leles: 42, Leuwigoong: 38, Rende: 32 },
  { name: 'Sep', Itenas: 88, 'Kiara Husada': 72, Assalam: 62, Jatinangor: 58, Karangpawitan: 46, Leles: 44, Leuwigoong: 36, Rende: 30 },
  { name: 'Oct', Itenas: 85, 'Kiara Husada': 70, Assalam: 60, Jatinangor: 52, Karangpawitan: 50, Leles: 38, Leuwigoong: 32, Rende: 26 },
  { name: 'Nov', Itenas: 78, 'Kiara Husada': 65, Assalam: 55, Jatinangor: 48, Karangpawitan: 42, Leles: 36, Leuwigoong: 30, Rende: 24 },
  { name: 'Dec', Itenas: 72, 'Kiara Husada': 60, Assalam: 50, Jatinangor: 42, Karangpawitan: 38, Leles: 32, Leuwigoong: 28, Rende: 20 },
];

export { cabangBarData };

export const mockSumberPemasukan: SumberPemasukan[] = [
  { name: 'BPJS', value: 495000000, color: '#22C55E' },
  { name: 'Tunai', value: 495000000, color: '#38BDF8' },
  { name: 'Asuransi', value: 495000000, color: '#F97316' },
];

export const mockTrendPendapatan: TrendPendapatan[] = [
  { month: 'Jan', Itenas: 200, 'Kiara Husada': 180, Leles: 100, Assalam: 150, Karangpawitan: 160, Rende: 120, Leuwigoong: 140, Jatinangor: 110 },
  { month: 'Feb', Itenas: 220, 'Kiara Husada': 190, Leles: 110, Assalam: 160, Karangpawitan: 170, Rende: 130, Leuwigoong: 150, Jatinangor: 120 },
  { month: 'Mar', Itenas: 180, 'Kiara Husada': 170, Leles: 90, Assalam: 140, Karangpawitan: 150, Rende: 110, Leuwigoong: 130, Jatinangor: 100 },
  { month: 'Apr', Itenas: 240, 'Kiara Husada': 200, Leles: 120, Assalam: 170, Karangpawitan: 180, Rende: 140, Leuwigoong: 160, Jatinangor: 130 },
  { month: 'Mei', Itenas: 230, 'Kiara Husada': 195, Leles: 115, Assalam: 165, Karangpawitan: 175, Rende: 135, Leuwigoong: 155, Jatinangor: 125 },
  { month: 'Jun', Itenas: 210, 'Kiara Husada': 185, Leles: 105, Assalam: 155, Karangpawitan: 165, Rende: 125, Leuwigoong: 145, Jatinangor: 115 },
  { month: 'Jul', Itenas: 250, 'Kiara Husada': 210, Leles: 130, Assalam: 180, Karangpawitan: 190, Rende: 150, Leuwigoong: 170, Jatinangor: 140 },
  { month: 'Agus', Itenas: 240, 'Kiara Husada': 200, Leles: 125, Assalam: 175, Karangpawitan: 185, Rende: 145, Leuwigoong: 165, Jatinangor: 135 },
  { month: 'Sept', Itenas: 260, 'Kiara Husada': 220, Leles: 135, Assalam: 190, Karangpawitan: 195, Rende: 155, Leuwigoong: 175, Jatinangor: 145 },
  { month: 'Okt', Itenas: 270, 'Kiara Husada': 225, Leles: 140, Assalam: 195, Karangpawitan: 200, Rende: 160, Leuwigoong: 180, Jatinangor: 150 },
  { month: 'Nov', Itenas: 280, 'Kiara Husada': 230, Leles: 145, Assalam: 200, Karangpawitan: 210, Rende: 165, Leuwigoong: 185, Jatinangor: 155 },
  { month: 'Des', Itenas: 300, 'Kiara Husada': 240, Leles: 150, Assalam: 210, Karangpawitan: 220, Rende: 170, Leuwigoong: 190, Jatinangor: 160 },
];

export const mockPersebaranPasien: PersebaranPasien[] = [
  { kota: 'Pekanbaru', jumlah: 1200, color: '#166534' },
  { kota: 'Siak', jumlah: 990, color: '#15803D' },
  { kota: 'Kampar', jumlah: 790, color: '#16A34A' },
  { kota: 'Batam', jumlah: 680, color: '#22C55E' },
  { kota: 'Medan', jumlah: 550, color: '#4ADE80' },
  { kota: 'Bengkalis', jumlah: 400, color: '#86EFAC' },
  { kota: 'Lainnya', jumlah: 100, color: '#BBF7D0' },
];

export const mockTopObat: TopObat[] = [
  { name: 'Paracetamol 500mg', nominal: 45000000, unit: 15000, percentage: 35 },
  { name: 'Paracetamol 500mg', nominal: 45000000, unit: 15000, percentage: 30 },
  { name: 'Paracetamol 500mg', nominal: 45000000, unit: 15000, percentage: 25 },
  { name: 'Paracetamol 500mg', nominal: 45000000, unit: 15000, percentage: 20 },
  { name: 'Paracetamol 500mg', nominal: 45000000, unit: 15000, percentage: 15 },
];

export const mockTopTindakan: TopTindakan[] = [
  { name: 'Konsultasi Dokter Umum', nominal: 45000000, kali: 1700, percentage: 40 },
  { name: 'Konsultasi Dokter Umum', nominal: 45000000, kali: 1700, percentage: 35 },
  { name: 'Konsultasi Dokter Umum', nominal: 45000000, kali: 1700, percentage: 30 },
  { name: 'Konsultasi Dokter Umum', nominal: 45000000, kali: 1700, percentage: 25 },
  { name: 'Konsultasi Dokter Umum', nominal: 45000000, kali: 1700, percentage: 20 },
];

export const mockTopDokter: TopDokter[] = [
  { name: 'Dr. Ahmad Syarif, Sp.PD', spesialis: 'Penyakit Dalam', pendapatan: 125000000, pasien: 850, percentage: 40 },
  { name: 'Dr. Ahmad Syarif, Sp.PD', spesialis: 'Penyakit Dalam', pendapatan: 125000000, pasien: 850, percentage: 35 },
  { name: 'Dr. Ahmad Syarif, Sp.PD', spesialis: 'Penyakit Dalam', pendapatan: 125000000, pasien: 850, percentage: 30 },
  { name: 'Dr. Ahmad Syarif, Sp.PD', spesialis: 'Penyakit Dalam', pendapatan: 125000000, pasien: 850, percentage: 25 },
  { name: 'Dr. Ahmad Syarif, Sp.PD', spesialis: 'Penyakit Dalam', pendapatan: 125000000, pasien: 850, percentage: 20 },
];
