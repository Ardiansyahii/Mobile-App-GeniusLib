import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PetugasDashboard() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Petugas GeniusLab</Text>
        <TouchableOpacity onPress={() => router.replace('/')} style={styles.logoutBtn}>
            <MaterialIcons name="logout" size={24} color="#EF4444" />
        </TouchableOpacity>
      </View>

      <View style={{padding: 20}}>
        <Text style={styles.label}>Menu Operasional</Text>
        <View style={styles.grid}>
            <GridBtn title="Scan Peminjaman" icon="qr-code-scanner" color="#DBEAFE" />
            <GridBtn title="Verifikasi Data" icon="verified-user" color="#D1FAE5" />
            <GridBtn title="Cari Anggota" icon="person-search" color="#FEF3C7" />
            <GridBtn title="Input Denda" icon="attach-money" color="#FEE2E2" />
        </View>
      </View>
    </SafeAreaView>
  );
}

const GridBtn = ({title, icon, color}:any) => (
    <TouchableOpacity style={[styles.gridBtn, {backgroundColor: color}]}>
        <MaterialIcons name={icon} size={32} color="#1F2937" />
        <Text style={styles.gridText}>{title}</Text>
    </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { padding: 20, flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderColor: '#eee', alignItems:'center' },
  title: { fontSize: 20, fontWeight: 'bold', color:'#1F2937' },
  logoutBtn: { padding: 8 },
  label: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, marginTop: 10, color:'#374151' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  gridBtn: { width: '48%', padding: 24, borderRadius: 16, alignItems: 'center', marginBottom: 16, elevation:1 },
  gridText: { marginTop: 12, fontWeight: '600', color:'#1F2937' }
});