import { useCallback, useState } from 'react';
import { View, Text, Image, FlatList, Pressable, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { fiyatYaz } from '../utils/bicim';
import { kayitlariGetir } from '../utils/kayitlar';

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
          <Image source={{ uri: item.image }} style={styles.logo} />
          <Text style={styles.isim}>{item.name}</Text>
          <Text style={styles.fiyat}>{fiyatYaz(item.current_price)}</Text>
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
  logo: { width: 32, height: 32, marginRight: 12 },
  isim: { flex: 1, fontSize: 16 },
  fiyat: { fontSize: 16, fontWeight: 'bold' },
});
