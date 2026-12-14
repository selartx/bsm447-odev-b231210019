import { View, Image, StyleSheet } from 'react-native';

// Coin logosu: API'deki image alanı.
// API büyük boyutlu resmin adresini verir (.../large/...). Küçük gösterilen yerlerde
// adresteki "large" kısmını "small" yaparak çok daha küçük bir dosya indiriyoruz.
export default function CoinLogo({ coin, boyut = 40 }) {
  const adres = boyut > 48 ? coin.image : coin.image.replace('/large/', '/small/');
  const daire = { width: boyut, height: boyut, borderRadius: boyut / 2 };

  // Gri daire, resim yüklenene kadar yer tutucu olarak görünür
  return (
    <View style={[styles.yerTutucu, daire]}>
      <Image source={{ uri: adres }} style={daire} />
    </View>
  );
}

const styles = StyleSheet.create({
  yerTutucu: { backgroundColor: '#e6e9ef', overflow: 'hidden' },
});
