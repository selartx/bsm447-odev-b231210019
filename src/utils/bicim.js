// Varyant c: Dolar. Para birimi simgesi tek yerden değişsin diye burada.
export const SIMGE = '$';

// Fiyatı Türkçe biçimde yazar: 91234.5 → "$91.234,5"
export function fiyatYaz(sayi) {
  return SIMGE + sayi.toLocaleString('tr-TR');
}

// Büyük sayıları kısaltır: 1250000 → "$1,25 Mn", 2500000000 → "$2,50 Mr"
export function kisalt(sayi) {
  if (sayi >= 1e12) return SIMGE + (sayi / 1e12).toFixed(2).replace('.', ',') + ' Tn';
  if (sayi >= 1e9) return SIMGE + (sayi / 1e9).toFixed(2).replace('.', ',') + ' Mr';
  if (sayi >= 1e6) return SIMGE + (sayi / 1e6).toFixed(2).replace('.', ',') + ' Mn';
  return fiyatYaz(sayi);
}
