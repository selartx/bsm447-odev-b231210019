import { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  ActivityIndicator,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';
import { fiyatYaz } from '../utils/bicim';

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
    <View style={{ flex: 1 }}>
      <TextInput
        style={styles.arama}
        placeholder="Coin ara..."
        value={arama}
        onChangeText={setArama}
      />
      <FlatList
        data={filtreli}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          // Dokununca Detay açılır, coin'in tamamı parametre olarak gönderilir
          <Pressable
            style={styles.satir}
            onPress={() => navigation.navigate('Detay', { coin: item })}
          >
            <Text style={styles.sira}>{item.market_cap_rank}</Text>
            <Image source={{ uri: item.image }} style={styles.logo} />
            <Text style={styles.isim}>{item.name}</Text>
            <Text style={styles.fiyat}>{fiyatYaz(item.current_price)}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  orta: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  sira: { width: 30, color: '#888' },
  logo: { width: 32, height: 32, marginRight: 12 },
  isim: { flex: 1, fontSize: 16 },
  fiyat: { fontSize: 16, fontWeight: 'bold' },
  arama: {
    margin: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
  },
});
