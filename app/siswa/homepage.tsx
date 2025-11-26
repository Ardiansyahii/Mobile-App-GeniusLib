import { StyleSheet, Text, View, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SiswaHomepage() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
            <Text style={styles.greeting}>Halo, Pelajar!</Text>
            <Text style={styles.subGreeting}>GeniusLab Mobile</Text>
        </View>
        <TouchableOpacity onPress={() => router.replace('/')} style={styles.logoutBtn}>
            <MaterialIcons name="logout" size={20} color="#EF4444" />
        </TouchableOpacity>
      </View>

      <ScrollView>
        <View style={styles.searchBox}>
            <Ionicons name="search" size={20} color="#9CA3AF" />
            <TextInput placeholder="Cari buku atau materi..." style={{marginLeft: 10, flex: 1}} />
        </View>

        <View style={styles.banner}>
            <View style={{flex:1}}>
                <Text style={styles.bannerTitle}>Selamat Datang!</Text>
                <Text style={styles.bannerDesc}>Akses semua materi pembelajaran di GeniusLab.</Text>
            </View>
            <Ionicons name="library" size={50} color="white" style={{opacity:0.9}} />
        </View>

        <Text style={styles.sectionTitle}>Peminjaman Populer</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{paddingLeft: 20, marginBottom:20}}>
            <BookCard title="Biologi Kelas X" color="#E0F2FE" />
            <BookCard title="Fisika Dasar" color="#F3E8FF" />
            <BookCard title="Kimia Organik" color="#DCFCE7" />
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
}

const BookCard = ({title, color}:any) => (
    <View style={[styles.bookCard, {backgroundColor: color}]}>
        <View style={styles.bookPlaceholder} />
        <Text style={styles.bookTitle}>{title}</Text>
    </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth:1, borderColor:'#F3F4F6' },
  greeting: { fontSize: 20, fontWeight: 'bold', color:'#1F2937' },
  subGreeting: { color: '#6B7280' },
  logoutBtn: { padding: 10, backgroundColor: '#FEF2F2', borderRadius: 8 },
  searchBox: { flexDirection: 'row', backgroundColor: '#F9FAFB', margin: 20, padding: 14, borderRadius: 12, borderWidth:1, borderColor:'#E5E7EB' },
  banner: { backgroundColor: '#4F46E5', marginHorizontal: 20, padding: 24, borderRadius: 16, flexDirection: 'row', alignItems: 'center' },
  bannerTitle: { color: 'white', fontWeight: 'bold', fontSize: 18, marginBottom:4 },
  bannerDesc: { color: '#E0E7FF' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', margin: 20, marginBottom: 12 },
  bookCard: { width: 130, marginRight: 16, padding: 12, borderRadius: 12, alignItems: 'center', borderWidth:1, borderColor:'#F3F4F6' },
  bookPlaceholder: { width: 80, height: 100, backgroundColor: 'rgba(255,255,255,0.6)', borderRadius: 8, marginBottom: 12 },
  bookTitle: { fontWeight: 'bold', textAlign: 'center', color:'#374151' }
});