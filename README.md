# Kripto Takip · BSM447 Dönem Ödevi

React Native + Expo ile yazılmış, CoinGecko'dan piyasa değerine göre ilk 30 kripto parayı dolar cinsinden listeleyen uygulama.

| | |
|---|---|
| **Öğrenci no** | B231210019 |
| **Konu** | K20 · Kripto Para Takibi (CoinGecko) |
| **Varyant** | c · Dolar ile ilk 30 |
| **Ek kural** | 4 · Silerken onay |
| **Kalıcı veri** | AsyncStorage |

## Ekranlar

| Ekran | Ne yapar |
|---|---|
| **Liste** | CoinGecko'dan ilk 30 coin uygulama açılışında bir kez çekilir ve FlatList ile listelenir (sıra, logo, isim, fiyat). Üstteki arama kutusu listeyi büyük/küçük harfe duyarsız süzer. |
| **Detay** | Seçilen coin navigasyon parametresiyle (`route.params`) gelir. 24 saatlik en yüksek/en düşük fiyat, değişim (pozitifse yeşil ▲, negatifse kırmızı ▼), piyasa değeri ve hacim gösterilir; büyük sayılar kısaltılır (1,25 Mn). "Kaydet / Kaydedilenlerden çıkar" düğmesi buradadır. |
| **Kaydedilenler** | Kaydedilen coin'ler AsyncStorage'da saklanır; uygulama kapatılıp açılınca yerinde durur. |

Düzen: Liste ve Kaydedilenler alt sekmelerde (Bottom Tab Navigator); Detay, Stack Navigator ile bunların üstünde açılır.

**Ek kural 4 · Silerken onay:** Kaydedilenlerden çıkarırken (Detay'daki düğme ya da Kaydedilenler'deki "Sil") "Emin misiniz?" sorulur; "Vazgeç"e basılırsa kayıt yerinde kalır.

## Proje yapısı

```
App.js                         Navigasyon: Bottom Tab + Stack
src/screens/ListeScreen.js     Veri çekme, arama, liste
src/screens/DetayScreen.js     Ayrıntılar, kaydet / çıkar
src/screens/KaydedilenlerScreen.js
src/utils/bicim.js             $ simgesi, fiyat biçimi, sayı kısaltma
src/utils/kayitlar.js          AsyncStorage okuma / yazma
src/utils/onay.js              "Emin misiniz?" onay penceresi
```

## Çalıştırma

```bash
npm install
npx expo start
```

APK: `eas build -p android --profile preview`

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](screenshots/liste.png) | ![Detay](screenshots/detay.png) | ![Kaydedilenler](screenshots/kaydedilenler.png) |

## Bağlantılar

- **APK:** APK_BAGLANTISI
- **Ekran kaydı (≤ 1 dk):** EKRAN_KAYDI_BAGLANTISI
