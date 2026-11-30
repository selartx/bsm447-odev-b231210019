import { View, Text, StyleSheet } from 'react-native';

export default function DetayScreen() {
  return (
    <View style={styles.container}>
      <Text>Detay ekranı</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
