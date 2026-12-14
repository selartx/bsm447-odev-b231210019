import { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { fiyatYaz, kisalt } from '../utils/bicim';
import { kayitlariGetir, kaydet, kayittanCikar } from '../utils/kayitlar';
import { silmeOnayi } from '../utils/onay';
import CoinLogo from '../components/CoinLogo';

// Seçilen coin, Liste ekranından navigasyon parametresiyle geliyor (global değişken yok)
export default function DetayScreen({ route }) {
  const { coin } = route.params;
  const [kayitli, setKayitli] = useState(false);

  // Ekran açılınca bu coin daha önce kaydedilmiş mi diye bakıyoruz
  useEffect(() => {
    kayitlariGetir().then((liste) => {
      setKayitli(liste.some((c) => c.id === coin.id));
    });
  }, [coin.id]);

  // Düğmeye basınca kayıtlıysa önce onay sorulur, değilse kaydedilir
  async function dugmeyeBasildi() {
    if (kayitli) {
      silmeOnayi(coin.name, async () => {
        await kayittanCikar(coin.id);
        setKayitli(false);
      });
    } else {
      await kaydet(coin);
      setKayitli(true);
    }
  }

  // 24 saatlik değişim pozitifse yeşil ▲, negatifse kırmızı ▼
  const degisim = coin.price_change_percentage_24h;
  const artti = degisim >= 0;
  const degisimYazi = (artti ? '▲ %' : '▼ %') + Math.abs(degisim).toFixed(2).replace('.', ',');

  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <CoinLogo coin={coin} boyut={80} />
      </View>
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

      <Pressable
        style={[styles.dugme, kayitli && styles.dugmeCikar]}
        onPress={dugmeyeBasildi}
      >
        <Text style={styles.dugmeYazi}>
          {kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>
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
  logo: { marginBottom: 12 },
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
  dugme: {
    marginTop: 24,
    backgroundColor: '#2e7d32',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  dugmeCikar: { backgroundColor: '#c62828' },
  dugmeYazi: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});
