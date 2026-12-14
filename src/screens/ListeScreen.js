import { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';
import { fiyatYaz } from '../utils/bicim';
import CoinLogo from '../components/CoinLogo';

// Varyant c: Dolar ile ilk 30 coin
const API_URL =
  'https://api.coingecko.com/api/v3/coins/markets?per_page=30&vs_currency=usd&page=1';

export default function ListeScreen({ navigation }) {
  const [coinler, setCoinler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);
  const [arama, setArama] = useState('');

  // Boş bağımlılık dizisi: ekran ilk açıldığında yalnızca bir kez çalışır
  // (CoinGecko'nun istek sınırı yüzünden sürekli yenilemiyoruz)
  useEffect(() => {
    fetch(API_URL)
      .then((cevap) => {
        if (!cevap.ok) throw new Error('Sunucu hatası: ' + cevap.status);
        return cevap.json();
      })
      .then((veri) => setCoinler(veri))
      .catch((err) => setHata(err.message))
      .finally(() => setYukleniyor(false));
  }, []);

  if (yukleniyor) {
    return (
      <View style={styles.orta}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (hata) {
    return (
      <View style={styles.orta}>
        <Text>Veri alınamadı: {hata}</Text>
      </View>
    );
  }

  // Arama büyük/küçük harfe duyarsız: iki tarafı da küçük harfe çeviriyoruz
  const filtreli = coinler.filter((coin) =>
    coin.name.toLowerCase().includes(arama.toLowerCase())
  );

  return (
    <View style={styles.ekran}>
      <TextInput
        style={styles.arama}
        placeholder="Coin ara..."
        placeholderTextColor="#999"
        value={arama}
        onChangeText={setArama}
      />
      <FlatList
        data={filtreli}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 12 }}
        renderItem={({ item }) => (
          // Dokununca Detay açılır, coin'in tamamı parametre olarak gönderilir
          <Pressable
            style={styles.kart}
            onPress={() => navigation.navigate('Detay', { coin: item })}
          >
            <Text style={styles.sira}>{item.market_cap_rank}</Text>
            <View style={styles.logo}>
              <CoinLogo coin={item} boyut={40} />
            </View>
            <View style={styles.orta2}>
              <Text style={styles.isim}>{item.name}</Text>
              <Text style={styles.sembol}>{item.symbol.toUpperCase()}</Text>
            </View>
            <View style={styles.sag}>
              <Text style={styles.fiyat}>{fiyatYaz(item.current_price)}</Text>
              <Text
                style={[
                  styles.degisim,
                  { color: item.price_change_percentage_24h >= 0 ? '#2e7d32' : '#c62828' },
                ]}
              >
                {item.price_change_percentage_24h >= 0 ? '▲' : '▼'}{' '}
                %{Math.abs(item.price_change_percentage_24h).toFixed(2).replace('.', ',')}
              </Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: '#f2f4f8' },
  orta: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  // Her coin beyaz, köşeleri yuvarlak, hafif gölgeli bir kart
  kart: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 12,
    marginTop: 8,
    padding: 12,
    borderRadius: 12,
    elevation: 2, // Android gölgesi
    shadowColor: '#000', // iOS gölgesi
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  sira: { width: 26, color: '#999', fontSize: 13 },
  logo: { marginRight: 12 },
  orta2: { flex: 1 },
  isim: { fontSize: 16, fontWeight: '600', color: '#1a1a1a' },
  sembol: { fontSize: 13, color: '#888', marginTop: 2 },
  sag: { alignItems: 'flex-end' },
  fiyat: { fontSize: 16, fontWeight: 'bold', color: '#1a1a1a' },
  degisim: { fontSize: 13, marginTop: 2, fontWeight: '600' },
  arama: {
    marginHorizontal: 12,
    marginTop: 12,
    marginBottom: 4,
    padding: 12,
    backgroundColor: 'white',
    borderRadius: 12,
    fontSize: 16,
  },
});
