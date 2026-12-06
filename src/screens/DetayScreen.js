import { View, Text, Image, StyleSheet } from 'react-native';

// Seçilen coin, Liste ekranından navigasyon parametresiyle geliyor (global değişken yok)
export default function DetayScreen({ route }) {
  const { coin } = route.params;

  return (
    <View style={styles.container}>
      <Image source={{ uri: coin.image }} style={styles.logo} />
      <Text style={styles.baslik}>{coin.name}</Text>
      <Text style={styles.fiyat}>${coin.current_price}</Text>

      <Satir etiket="24s en yüksek" deger={'$' + coin.high_24h} />
      <Satir etiket="24s en düşük" deger={'$' + coin.low_24h} />
      <Satir etiket="24s değişim" deger={'%' + coin.price_change_percentage_24h} />
      <Satir etiket="Piyasa değeri" deger={'$' + coin.market_cap} />
      <Satir etiket="Hacim (24s)" deger={'$' + coin.total_volume} />
    </View>
  );
}

// Etiket solda, değer sağda olan tek bir bilgi satırı
function Satir({ etiket, deger }) {
  return (
    <View style={styles.satir}>
      <Text style={styles.etiket}>{etiket}</Text>
      <Text style={styles.deger}>{deger}</Text>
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
