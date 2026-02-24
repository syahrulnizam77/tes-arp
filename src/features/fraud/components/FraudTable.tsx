import { useState, Fragment, useEffect } from 'react';
import { Plus, Minus, ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Calendar, Printer, Info } from 'lucide-react';
import type { FraudTransaction, FraudTab } from '../types';

interface FraudTableProps {
  data: FraudTransaction[];
  title: string;
  columns: string[];
  activeTab: FraudTab;
}

export function FraudTable({ data, title, columns, activeTab }: FraudTableProps) {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  // Reset state when tab changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setExpandedRow(null);
    setCurrentPage(1);
  }, [activeTab]);

  const totalPages = Math.ceil(data.length / rowsPerPage);
  const startIdx = (currentPage - 1) * rowsPerPage;
  const visibleData = data.slice(startIdx, startIdx + rowsPerPage);

  const toggleRow = (id: string) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  const showExpandButton = activeTab === 'obat-tindakan-coret';

  // Map column names to row field values
  const getRowValues = (row: FraudTransaction): string[] => {
    if (activeTab === 'obat-tindakan-coret') {
      return [
        row.daftar,
        row.appointment,
        row.pasien,
        row.cabang,
        row.namaObat,
        `Rp ${new Intl.NumberFormat('id-ID').format(row.totalHargaObat)}`,
        row.prosedur,
        `Rp ${new Intl.NumberFormat('id-ID').format(row.totalHargaProsedur)}`,
      ];
    }
    // Generic: map fields in order
    return [
      row.daftar,
      row.appointment,
      row.pasien,
      row.cabang || '-',
      row.namaObat || '-',
      row.totalHargaObat ? (row.totalHargaObat > 1000 ? `Rp ${new Intl.NumberFormat('id-ID').format(row.totalHargaObat)}` : String(row.totalHargaObat)) : '-',
      row.prosedur || '-',
      row.totalHargaProsedur ? `Rp ${new Intl.NumberFormat('id-ID').format(row.totalHargaProsedur)}` : '-',
    ];
  };

  // Columns that should show as links (for obat-tindakan-coret)
  const linkColumns = activeTab === 'obat-tindakan-coret' ? [4, 6] : []; // Nama Obat & Prosedur
  // Columns that should show as negative (red)
  const negativeColumns = activeTab === 'obat-tindakan-coret' ? [5, 7] : []; // Total Harga Obat & Prosedur

  return (
    <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        <Info className="h-4 w-4 text-muted-foreground" />
      </div>

      {/* Filters */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div>
            <label className="mb-1 block text-xs text-muted-foreground">Tanggal Awal</label>
            <div className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-foreground">
              <span>04/02/2026</span>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted-foreground">Tanggal Akhir</label>
            <div className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-foreground">
              <span>04/02/2026</span>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>
          <button className="mt-5 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-accent">
            Terapkan
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            Export Data
            <ChevronDown className="h-4 w-4" />
          </button>
          <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-accent">
            <Printer className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-table-header">
              {showExpandButton && (
                <th className="w-10 px-3 py-3 text-left font-medium text-muted-foreground"></th>
              )}
              {columns.map((col) => (
                <th key={col} className="px-3 py-3 text-left font-medium text-muted-foreground">
                  {col} ↕
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleData.map((row) => {
              const values = getRowValues(row);
              return (
                <Fragment key={row.id}>
                  <tr className="border-b border-border hover:bg-table-row-hover">
                    {showExpandButton && (
                      <td className="px-3 py-3">
                        <button
                          onClick={() => toggleRow(row.id)}
                          className={`flex h-7 w-7 items-center justify-center rounded border transition-colors ${
                            expandedRow === row.id
                              ? 'border-muted-foreground text-muted-foreground'
                              : 'border-primary text-primary'
                          }`}
                        >
                          {expandedRow === row.id ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </button>
                      </td>
                    )}
                    {values.map((val, i) => (
                      <td
                        key={i}
                        className={`px-3 py-3 ${
                          negativeColumns.includes(i)
                            ? 'text-stat-negative'
                            : linkColumns.includes(i)
                            ? ''
                            : 'text-foreground'
                        }`}
                      >
                        {linkColumns.includes(i) ? (
                          <a href="#" className="text-primary hover:underline">{val}</a>
                        ) : (
                          val
                        )}
                      </td>
                    ))}
                  </tr>

                  {/* Expanded detail (only for obat-tindakan-coret) */}
                  {showExpandButton && expandedRow === row.id && row.details && (
                    <tr>
                      <td colSpan={columns.length + 1} className="bg-accent/30 px-6 py-4">
                        <div className="grid grid-cols-2 gap-6">
                          {/* Obat Details */}
                          <div className="space-y-4">
                            {row.details.map((detail, i) => (
                              <div key={i} className="rounded-lg border border-border bg-card p-4">
                                <div className="mb-2 rounded bg-muted px-3 py-1.5 text-sm font-semibold text-foreground">
                                  {detail.namaObat}
                                </div>
                                <ul className="space-y-1 text-sm text-foreground">
                                  <li>• Jumlah : {detail.jumlah}</li>
                                  <li>• Harga Obat : Rp{new Intl.NumberFormat('id-ID').format(detail.hargaObat)}</li>
                                  <li>• Total Harga Obat : Rp{new Intl.NumberFormat('id-ID').format(detail.totalHargaObat)}</li>
                                  <li>• Dicatat Oleh : {detail.dicatatOleh}</li>
                                  <li className="ml-3">{detail.tanggalCatat}</li>
                                  <li className="text-stat-negative">• Dicoret oleh {detail.dicoretOleh} jam</li>
                                  <li className="ml-3 text-stat-negative">{detail.tanggalCoret}</li>
                                </ul>
                              </div>
                            ))}
                          </div>

                          {/* Prosedur Details */}
                          <div className="space-y-4">
                            <div className="rounded-lg border border-border bg-card p-4">
                              <div className="mb-2 rounded bg-muted px-3 py-1.5 text-sm font-semibold text-foreground">
                                Konsultasi Umum
                              </div>
                              <ul className="space-y-1 text-sm text-foreground">
                                <li>• Harga prosedur : Rp120.000</li>
                                <li>• Diskon prosedure : Rp20.000</li>
                                <li>• Total Harga: Rp100.000</li>
                                <li>• Dicatat Oleh : Juli Nurafmi</li>
                                <li className="ml-3">Jam 18-02-2026 (15:06)</li>
                                <li className="text-stat-negative">• Dicoret oleh Ami jam</li>
                                <li className="ml-3 text-stat-negative">18-02-2026 (15:08)</li>
                              </ul>
                            </div>
                            <div className="rounded-lg border border-border bg-card p-4">
                              <div className="mb-2 rounded bg-muted px-3 py-1.5 text-sm font-semibold text-foreground">
                                Diagnosa
                              </div>
                              <ul className="space-y-1 text-sm text-foreground">
                                <li>• Harga prosedur : Rp120.000</li>
                                <li>• Diskon prosedure : Rp20.000</li>
                                <li>• Total Harga: Rp100.000</li>
                                <li>• Dicatat Oleh : Juli Nurafmi</li>
                                <li className="ml-3">Jam 18-02-2026 (15:06)</li>
                                <li className="text-stat-negative">• Dicoret oleh Ami jam</li>
                                <li className="ml-3 text-stat-negative">18-02-2026 (15:08)</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-4 flex items-center justify-end gap-4 text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <span>Jumlah baris perhalaman :</span>
          <select className="rounded border border-border bg-card px-2 py-1 text-foreground">
            <option>5</option>
            <option>10</option>
            <option>20</option>
          </select>
        </div>
        <span className="text-muted-foreground">
          {startIdx + 1} - {Math.min(startIdx + rowsPerPage, data.length)} dari{' '}
          <strong className="text-foreground">{data.length}</strong> data
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
            className="flex h-8 w-8 items-center justify-center rounded border border-border text-muted-foreground hover:bg-accent disabled:opacity-50"
          >
            <ChevronsLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="flex h-8 w-8 items-center justify-center rounded border border-border text-muted-foreground hover:bg-accent disabled:opacity-50"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="flex h-8 w-8 items-center justify-center rounded border border-border text-muted-foreground hover:bg-accent disabled:opacity-50"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => setCurrentPage(totalPages)}
            disabled={currentPage === totalPages}
            className="flex h-8 w-8 items-center justify-center rounded border border-border text-muted-foreground hover:bg-accent disabled:opacity-50"
          >
            <ChevronsRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

