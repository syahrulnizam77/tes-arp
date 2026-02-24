import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const data = [
  { name: 'Karangpawitan', tungguDokter: 25, konsultasi: 20, tungguObat: 20 },
  { name: 'Leles', tungguDokter: 22, konsultasi: 18, tungguObat: 18 },
  { name: 'Leuwigoong', tungguDokter: 20, konsultasi: 17, tungguObat: 15 },
  { name: 'Kiara Husada', tungguDokter: 18, konsultasi: 15, tungguObat: 14 },
  { name: 'Rende', tungguDokter: 12, konsultasi: 10, tungguObat: 12 },
  { name: 'Itenas', tungguDokter: 10, konsultasi: 8, tungguObat: 10 },
  { name: 'Jatinangor', tungguDokter: 10, konsultasi: 8, tungguObat: 10 },
  { name: 'Assalam', tungguDokter: 8, konsultasi: 8, tungguObat: 8 },
];

export function TATAnalisisChart() {
  return (
    <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
      <h3 className="text-base font-semibold text-foreground">Turnaround Time (TAT) Analisis</h3>
      <p className="mb-4 text-xs text-muted-foreground">
        Waktu rata-rata layanan per cabang (dalam menit)
      </p>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data} layout="vertical" barGap={2} barSize={14}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" horizontal={false} />
          <XAxis
            type="number"
            tick={{ fontSize: 11 }}
            stroke="hsl(220, 9%, 46%)"
            tickFormatter={(v) => `${v}m`}
          />
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fontSize: 11 }}
            stroke="hsl(220, 9%, 46%)"
            width={110}
          />
          <Tooltip />
          <Legend
            wrapperStyle={{ fontSize: 12 }}
            formatter={(value) => {
              const labels: Record<string, string> = {
                tungguDokter: 'Tunggu Dokter',
                konsultasi: 'Konsultasi',
                tungguObat: 'Tunggu Obat (Farmasi)',
              };
              return labels[value] || value;
            }}
          />
          <Bar dataKey="tungguDokter" name="tungguDokter" fill="#93C5FD" stackId="a" radius={[0, 0, 0, 0]} />
          <Bar dataKey="konsultasi" name="konsultasi" fill="#60A5FA" stackId="a" />
          <Bar dataKey="tungguObat" name="tungguObat" fill="#38BDF8" stackId="a" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
