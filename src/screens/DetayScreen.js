import { View, Text, Image, StyleSheet } from 'react-native';
import { fiyatYaz, kisalt } from '../utils/bicim';

// Seçilen coin, Liste ekranından navigasyon parametresiyle geliyor (global değişken yok)
export default function DetayScreen({ route }) {
  const { coin } = route.params;

  // 24 saatlik değişim pozitifse yeşil ▲, negatifse kırmızı ▼
  const degisim = coin.price_change_percentage_24h;
  const artti = degisim >= 0;
  const degisimYazi = (artti ? '▲ %' : '▼ %') + Math.abs(degisim).toFixed(2);

  return (
    <View style={styles.container}>
      <Image source={{ uri: coin.image }} style={styles.logo} />
      <Text style={styles.baslik}>{coin.name}</Text>
      <Text style={styles.fiyat}>{fiyatYaz(coin.current_price)}</Text>

      <Satir etiket="24s en yüksek" deger={fiyatYaz(coin.high_24h)} />
      <Satir etiket="24s en düşük" deger={fiyatYaz(coin.low_24h)} />
      <Satir
        etiket="24s değişim"
        deger={degisimYazi}
        renk={artti ? 'green' : 'red'}
      />
      <Satir etiket="Piyasa değeri" deger={kisalt(coin.market_cap)} />
      <Satir etiket="Hacim (24s)" deger={kisalt(coin.total_volume)} />
    </View>
  );
}

// Etiket solda, değer sağda olan tek bir bilgi satırı
function Satir({ etiket, deger, renk }) {
  return (
    <View style={styles.satir}>
      <Text style={styles.etiket}>{etiket}</Text>
      <Text style={[styles.deger, renk && { color: renk }]}>{deger}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: 'center' },
  logo: { width: 80, height: 80, marginBottom: 12 },
  baslik: { fontSize: 24, fontWeight: 'bold' },
  fiyat: { fontSize: 20, marginBottom: 20 },
  satir: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  etiket: { color: '#666' },
  deger: { fontWeight: 'bold' },
});
