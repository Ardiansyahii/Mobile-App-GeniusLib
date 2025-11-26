import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AdminDashboard() {
  const router = useRouter();

  // Logika Logout
  const handleLogout = () => {
      router.replace('/');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.roleLabel}>ADMINISTRATOR</Text>
          <Text style={styles.userName}>GeniusLab Admin</Text>
        </View>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
          <MaterialIcons name="logout" size={20} color="#EF4444" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{padding: 20}}>
        {/* Statistik */}
        <View style={styles.statsRow}>
            <StatBox number="1,204" label="Total Siswa" color="#E0F2FE" icon="people" />
            <StatBox number="450" label="Koleksi Buku" color="#DCFCE7" icon="library-books" />
        </View>
        
        {/* --- FITUR UTAMA (SESUAI SOAL CRUD) --- */}
        <Text style={styles.sectionTitle}>Master Data (CRUD)</Text>
        
        <TouchableOpacity 
            style={styles.menuItemPrimary}
            onPress={() => router.push('/admin/manajemen-buku')}
        >
             <View style={styles.menuIconBgPrimary}>
                <MaterialIcons name="edit-note" size={28} color="white" />
            </View>
            <View style={{flex: 1}}>
                <Text style={styles.menuTitlePrimary}>Manajemen Buku</Text>
                <Text style={styles.menuSubtitlePrimary}>Tambah, Edit, Hapus Data</Text>
            </View>
            <MaterialIcons name="arrow-forward-ios" size={16} color="white" />
        </TouchableOpacity>
        {/* -------------------------------------- */}

        <Text style={styles.sectionTitle}>Menu Lainnya</Text>
        <MenuItem title="Data Guru & Staf" subtitle="Kelola pengguna sistem" icon="supervisor-account" />
        <MenuItem title="Laporan Absensi" subtitle="Rekap kehadiran siswa" icon="fact-check" />
        <MenuItem title="Pengaturan Sistem" subtitle="Konfigurasi aplikasi" icon="settings" />
      </ScrollView>
    </SafeAreaView>
  );
}

// Komponen Pembantu
const StatBox = ({number, label, color, icon}:any) => (
    <View style={[styles.statBox, {backgroundColor: color}]}>
        <MaterialIcons name={icon} size={28} color="#1F2937" />
        <Text style={styles.statNumber}>{number}</Text>
        <Text style={styles.statLabel}>{label}</Text>
    </View>
);

const MenuItem = ({title, subtitle, icon}:any) => (
    <TouchableOpacity style={styles.menuItem}>
        <View style={styles.iconContainer}>
            <MaterialIcons name={icon} size={24} color="#4F46E5" />
        </View>
        <View style={{flex: 1}}>
            <Text style={styles.menuTitle}>{title}</Text>
            <Text style={styles.menuSubtitle}>{subtitle}</Text>
        </View>
        <MaterialIcons name="chevron-right" size={24} color="#9CA3AF" />
    </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { padding: 20, backgroundColor: 'white', flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderColor: '#F3F4F6', elevation: 2 },
  roleLabel: { fontSize: 12, color: '#6B7280', fontWeight: 'bold', letterSpacing: 1 },
  userName: { fontSize: 18, fontWeight: 'bold', color: '#1F2937' },
  logoutBtn: { padding: 10, backgroundColor: '#FEF2F2', borderRadius: 8 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  statBox: { width: '48%', padding: 16, borderRadius: 16, alignItems: 'center', elevation: 2 },
  statNumber: { fontSize: 24, fontWeight: 'bold', marginTop: 8, color: '#1F2937' },
  statLabel: { fontSize: 12, color: '#4B5563' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, marginTop: 10, color: '#1F2937' },
  
  // Menu Biasa
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: 'white', borderRadius: 12, marginBottom: 12, elevation: 1 },
  iconContainer: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#EEF2FF', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  menuTitle: { fontSize: 16, fontWeight: '600', color: '#1F2937' },
  menuSubtitle: { fontSize: 12, color: '#6B7280' },

  // Menu Primary (CRUD Focus)
  menuItemPrimary: { flexDirection: 'row', alignItems: 'center', padding: 20, backgroundColor: '#4F46E5', borderRadius: 16, marginBottom: 20, elevation: 4, shadowColor: '#4F46E5', shadowOpacity: 0.3, shadowRadius: 8 },
  menuIconBgPrimary: { width: 50, height: 50, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  menuTitlePrimary: { fontSize: 18, fontWeight: 'bold', color: 'white' },
  menuSubtitlePrimary: { fontSize: 12, color: '#E0E7FF' },
});