import { useCallback, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { fiyatYaz } from '../utils/bicim';
import { kayitlariGetir, kayittanCikar } from '../utils/kayitlar';
import { silmeOnayi } from '../utils/onay';
import CoinLogo from '../components/CoinLogo';

export default function KaydedilenlerScreen({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]);

  // Sekmeye her geçildiğinde kayıtları AsyncStorage'dan yeniden okuyoruz.
  // useEffect yetmez: sekme ekranı bir kez açılır ve açık kalır,
  // Detay'da yapılan kaydet/çıkar işlemleri burada görünmez.
  useFocusEffect(
    useCallback(() => {
      kayitlariGetir().then(setKayitlar);
    }, [])
  );

  // Satırdaki "Sil"e basılınca onay sorulur; "Çıkar" denirse liste yenilenir
  function sil(coin) {
    silmeOnayi(coin.name, async () => {
      await kayittanCikar(coin.id);
      setKayitlar(await kayitlariGetir());
    });
  }

  if (kayitlar.length === 0) {
    return (
      <View style={styles.orta}>
        <Text style={styles.bos}>Henüz kaydedilen coin yok.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={kayitlar}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Pressable
          style={styles.satir}
          onPress={() => navigation.navigate('Detay', { coin: item })}
        >
          <View style={styles.logo}>
            <CoinLogo coin={item} boyut={32} />
          </View>
          <Text style={styles.isim}>{item.name}</Text>
          <Text style={styles.fiyat}>{fiyatYaz(item.current_price)}</Text>
          <Pressable style={styles.sil} onPress={() => sil(item)}>
            <Text style={styles.silYazi}>Sil</Text>
          </Pressable>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  orta: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  bos: { color: '#888', fontSize: 16 },
  satir: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  logo: { marginRight: 12 },
  isim: { flex: 1, fontSize: 16 },
  fiyat: { fontSize: 16, fontWeight: 'bold' },
  sil: {
    marginLeft: 12,
    backgroundColor: '#c62828',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  silYazi: { color: 'white', fontWeight: 'bold' },
});
