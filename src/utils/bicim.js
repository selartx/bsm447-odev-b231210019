export const SIMGE = '$';

export function fiyatYaz(sayi) {
  return SIMGE + sayi.toLocaleString('tr-TR');
}

// 1250000 -> $1,25 Mn
export function kisalt(sayi) {
  if (sayi >= 1e12) return SIMGE + (sayi / 1e12).toFixed(2).replace('.', ',') + ' Tn';
  if (sayi >= 1e9) return SIMGE + (sayi / 1e9).toFixed(2).replace('.', ',') + ' Mr';
  if (sayi >= 1e6) return SIMGE + (sayi / 1e6).toFixed(2).replace('.', ',') + ' Mn';
  return fiyatYaz(sayi);
}
