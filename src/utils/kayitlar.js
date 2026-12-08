import AsyncStorage from '@react-native-async-storage/async-storage';

// Tüm kayıtlar tek bir anahtar altında, JSON dizisi olarak saklanır
const ANAHTAR = 'kaydedilenler';

// Kayıtlı coin'leri okur; hiç kayıt yoksa boş dizi döner
export async function kayitlariGetir() {
  const json = await AsyncStorage.getItem(ANAHTAR);
  return json ? JSON.parse(json) : [];
}

// Coin'i listenin sonuna ekler
export async function kaydet(coin) {
  const liste = await kayitlariGetir();
  liste.push(coin);
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(liste));
}

// id'si verilen coin'i listeden çıkarır
export async function kayittanCikar(id) {
  const liste = await kayitlariGetir();
  const yeni = liste.filter((c) => c.id !== id);
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(yeni));
}
