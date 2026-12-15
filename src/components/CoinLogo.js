import { View, Image, StyleSheet } from 'react-native';

// küçük yerlerde large yerine small resmi kullan
export default function CoinLogo({ coin, boyut = 40 }) {
  const adres = boyut > 48 ? coin.image : coin.image.replace('/large/', '/small/');
  const daire = { width: boyut, height: boyut, borderRadius: boyut / 2 };

  return (
    <View style={[styles.yerTutucu, daire]}>
      <Image source={{ uri: adres }} style={daire} />
    </View>
  );
}

const styles = StyleSheet.create({
  yerTutucu: { backgroundColor: '#e6e9ef', overflow: 'hidden' },
});
