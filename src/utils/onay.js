import { Alert } from 'react-native';

// Ek kural 4: Kaydedilenlerden çıkarmadan önce onay sorulur.
// "Vazgeç"e basılırsa hiçbir şey yapılmaz, kayıt yerinde kalır.
export function silmeOnayi(isim, silFonksiyonu) {
  Alert.alert('Emin misiniz?', isim + ' kaydedilenlerden çıkarılacak.', [
    { text: 'Vazgeç', style: 'cancel' },
    { text: 'Çıkar', style: 'destructive', onPress: silFonksiyonu },
  ]);
}
