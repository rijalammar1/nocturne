const rupiah = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });

export const formatCurrency = (amount: number) => rupiah.format(amount);

export const formatLongDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

export const formatMonthTitle = (month: Date) =>
  month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }).toUpperCase();
