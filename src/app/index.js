import { Image, StyleSheet, Text, View } from 'react-native';
import { WARNA } from '@/constants/warna';
import { DAFTAR_PRODUK } from '@/data/produk';

export default function Beranda() {
  const produk = DAFTAR_PRODUK[0];

  return (
    <View style={styles.layar}>
      <Text style={styles.sapaan}>Halo, selamat datang 👋</Text>
      <Text style={styles.judul}>Temukan produk favoritmu</Text>

      <View style={styles.kartu}>
        <View style={styles.wadahGambar}>
          <Image
            source={{ uri: produk.thumbnail }}
            style={styles.gambar}
            resizeMode="contain"
          />
        </View>
        <Text>{produk.title}</Text>
        <Text>${produk.price}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    padding: 16,
  },
  sapaan: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  judul: {
    fontSize: 22,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 4,
    marginBottom: 16,
  },
  kartu: {
    width: '48%',
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    marginBottom: 16,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
  },
  wadahGambar: {
    backgroundColor: WARNA.latarGambar,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 12,
  },
  gambar: {
    width: '100%',
    aspectRatio: 1,
  },
});
