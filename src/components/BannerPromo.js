import { StyleSheet, Text, View } from 'react-native';
import { WARNA } from '@/constants/warna';

export default function BannerPromo({ judul, keterangan }) {
  return (
    <View style={styles.wadah}>
      <Text style={styles.judul}>{judul}</Text>
      <Text style={styles.keterangan}>{keterangan}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wadah: {
    backgroundColor: WARNA.utama,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  judul: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.kartu,
  },
  keterangan: {
    fontSize: 13,
    color: WARNA.kartu,
    marginTop: 4,
  },
});
