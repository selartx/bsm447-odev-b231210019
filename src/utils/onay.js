import { Alert } from 'react-native';

// ek kural 4: silmeden önce onay
export function silmeOnayi(isim, silFonksiyonu) {
  Alert.alert('Emin misiniz?', isim + ' kaydedilenlerden çıkarılacak.', [
    { text: 'Vazgeç', style: 'cancel' },
    { text: 'Çıkar', style: 'destructive', onPress: silFonksiyonu },
  ]);
}
