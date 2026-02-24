import { format } from 'date-fns';
import { id } from 'date-fns/locale';

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatNumber = (value: number): string => {
  return new Intl.NumberFormat('id-ID').format(value);
};

export const formatDate = (date: string | Date, pattern: string = 'dd/MM/yyyy'): string => {
  return format(new Date(date), pattern, { locale: id });
};
