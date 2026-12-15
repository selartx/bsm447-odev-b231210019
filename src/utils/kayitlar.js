import AsyncStorage from '@react-native-async-storage/async-storage';

const ANAHTAR = 'kaydedilenler';

export async function kayitlariGetir() {
  const json = await AsyncStorage.getItem(ANAHTAR);
  return json ? JSON.parse(json) : [];
}

export async function kaydet(coin) {
  const liste = await kayitlariGetir();
  liste.push(coin);
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(liste));
}

export async function kayittanCikar(id) {
  const liste = await kayitlariGetir();
  const yeni = liste.filter((c) => c.id !== id);
  await AsyncStorage.setItem(ANAHTAR, JSON.stringify(yeni));
}
