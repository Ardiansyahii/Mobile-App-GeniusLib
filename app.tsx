import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  TextInput, 
  Modal, 
  ScrollView, 
  Alert, 
  StatusBar,
  Dimensions
} from 'react-native';
import { NavigationContainer, NavigationProp } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

// --- TIPE DATA (TYPESCRIPT) ---
type RootStackParamList = {
  Landing: undefined;
  AdminDashboard: undefined;
  SiswaHomepage: undefined;
  PetugasDashboard: undefined;
};

// Type untuk Navigation
type StackNavigation = NavigationProp<RootStackParamList>;

// --- KONFIGURASI WARNA (Sesuai Screenshot) ---
const COLORS = {
  primary: '#2563EB', // Blue Royal (Header/Buttons)
  secondary: '#10B981', // Green (Tombol Masuk)
  white: '#FFFFFF',
  bgLight: '#F3F4F6', // Background abu-abu muda
  textDark: '#1F2937',
  textGray: '#6B7280',
  border: '#E5E7EB',
  danger: '#EF4444',
  cardShadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  }
};

const Stack = createNativeStackNavigator<RootStackParamList>();

// --- 1. LANDING PAGE & AUTH MODAL ---
function LandingScreen({ navigation }: { navigation: StackNavigation }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Logika Login Sederhana
  const handleLogin = () => {
    if (!username) {
      Alert.alert("Gagal", "Mohon masukkan username!");
      return;
    }

    setModalVisible(false);
    const role = username.toLowerCase();

    // Simulasi Redirect Role
    if (role.includes('admin')) navigation.replace('AdminDashboard');
    else if (role.includes('siswa')) navigation.replace('SiswaHomepage');
    else if (role.includes('petugas')) navigation.replace('PetugasDashboard');
    else navigation.replace('SiswaHomepage'); // Default
    
    // Reset form
    setUsername('');
    setPassword('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.bgLight} />
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* Header Logo Section */}
        <View style={styles.headerSection}>
            <View style={styles.logoContainer}>
                <Ionicons name="book" size={24} color={COLORS.primary} />
                <Text style={styles.headerLogoText}>SchoolLibrary</Text>
            </View>
        </View>

        {/* Hero Card Section (Sesuai Screenshot "Selamat Datang") */}
        <View style={styles.heroContainer}>
          <View style={styles.cardHero}>
            <Text style={styles.heroTitle}>
              Selamat Datang di <Text style={{color: COLORS.primary}}>SchooLibrary</Text>
            </Text>
            <Text style={styles.heroDesc}>
              Sistem manajemen perpustakaan digital terpadu untuk sekolah Anda. Akses buku, kelola peminjaman, dan tingkatkan budaya literasi.
            </Text>

            {/* Tombol Aksi Utama */}
            <TouchableOpacity 
              style={styles.btnGreen} 
              onPress={() => { setIsRegister(false); setModalVisible(true); }}
            >
              <Ionicons name="log-in-outline" size={20} color="white" style={{marginRight: 8}} />
              <Text style={styles.btnTextWhite}>Masuk ke Akun Anda</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.btnOutline}
              onPress={() => { setIsRegister(true); setModalVisible(true); }}
            >
              <Ionicons name="person-add-outline" size={20} color={COLORS.primary} style={{marginRight: 8}} />
              <Text style={styles.btnTextPrimary}>Buat Akun Baru</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Section "Mengapa Memilih" (Sesuai Screenshot) */}
        <View style={styles.featuresContainer}>
            <Text style={styles.sectionHeader}>Mengapa Memilih{'\n'}SchooLibrary?</Text>
            
            <FeatureCard 
                icon="library-books" 
                title="Koleksi Digital Mudah" 
                desc="Akses ribuan judul buku, jurnal, dan sumber daya pendidikan kapan saja."
            />
            <FeatureCard 
                icon="flash-on" 
                title="Peminjaman Cepat" 
                desc="Proses check-in dan check-out otomatis. Tidak ada lagi antrian panjang!"
            />
            <FeatureCard 
                icon="sentiment-satisfied-alt" 
                title="User-Friendly" 
                desc="Antarmuka yang intuitif dan sederhana untuk pelajar dan staf."
            />
            
            <Text style={styles.footerText}>SchoolLibrary System © 2025</Text>
        </View>

      </ScrollView>

      {/* --- MODAL LOGIN / REGISTER --- */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Modal Icon (Arrow Blue) */}
            <View style={styles.modalIconBg}>
                <MaterialIcons name="login" size={30} color="white" />
            </View>

            <Text style={styles.modalTitle}>SchooLibrary</Text>
            <Text style={styles.modalSubtitle}>
              {isRegister ? 'Lengkapi data untuk mendaftar' : 'Masuk ke Akun Anda'}
            </Text>

            {/* Form Input */}
            <View style={{width: '100%', marginTop: 20}}>
                <Text style={styles.labelInput}>Username</Text>
                <View style={styles.inputContainer}>
                    <Ionicons name="person-outline" size={20} color={COLORS.textGray} />
                    <TextInput 
                        placeholder="Masukkan username (admin/siswa/petugas)"
                        style={styles.inputField}
                        value={username}
                        onChangeText={setUsername}
                        autoCapitalize="none"
                    />
                </View>

                <Text style={styles.labelInput}>Password</Text>
                <View style={styles.inputContainer}>
                    <Ionicons name="lock-closed-outline" size={20} color={COLORS.textGray} />
                    <TextInput 
                        placeholder="Masukkan password"
                        style={styles.inputField}
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                    />
                </View>

                {isRegister && (
                    <>
                    <Text style={styles.labelInput}>Konfirmasi Password</Text>
                    <View style={styles.inputContainer}>
                        <Ionicons name="checkmark-circle-outline" size={20} color={COLORS.textGray} />
                        <TextInput placeholder="Ulangi password" style={styles.inputField} secureTextEntry />
                    </View>
                    </>
                )}
            </View>

            <TouchableOpacity style={styles.btnPrimaryFull} onPress={handleLogin}>
                <Text style={styles.btnTextWhite}>{isRegister ? 'Daftar Sekarang' : 'Masuk Sekarang'}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setModalVisible(false)} style={{marginTop: 15}}>
                <Text style={{color: COLORS.textGray}}>Batal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// --- 2. ADMIN DASHBOARD ---
function AdminDashboard({ navigation }: { navigation: StackNavigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.dashboardHeader}>
        <View>
          <Text style={styles.roleLabel}>ADMINISTRATOR</Text>
          <Text style={styles.userName}>Pak Budi Santoso</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.replace('Landing')} style={styles.logoutBtn}>
          <MaterialIcons name="logout" size={20} color={COLORS.danger} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{padding: 20}}>
        {/* Stats Grid */}
        <View style={styles.statsRow}>
            <StatBox number="1,204" label="Siswa" color="#E0F2FE" iconColor="#0284C7" icon="people" />
            <StatBox number="8,500" label="Buku" color="#DCFCE7" iconColor="#16A34A" icon="library-books" />
        </View>
        
        <Text style={styles.sectionTitle}>Panel Kontrol</Text>
        <View style={styles.menuContainer}>
            <MenuItem title="Manajemen Pengguna" subtitle="Tambah/Edit Siswa & Guru" icon="manage-accounts" />
            <MenuItem title="Laporan Sirkulasi" subtitle="Statistik Peminjaman" icon="bar-chart" />
            <MenuItem title="Katalog Buku" subtitle="Input Buku Baru" icon="menu-book" />
            <MenuItem title="Pengaturan Sistem" subtitle="Denda & Durasi Pinjam" icon="settings" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// --- 3. SISWA HOMEPAGE ---
function SiswaHomepage({ navigation }: { navigation: StackNavigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.dashboardHeader}>
        <View>
          <Text style={styles.roleLabel}>SISWA - XII RPL 1</Text>
          <Text style={styles.userName}>Ahmad Siswa</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.replace('Landing')} style={styles.logoutBtn}>
          <MaterialIcons name="logout" size={20} color={COLORS.danger} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View style={styles.searchSection}>
            <View style={styles.searchBox}>
                <Ionicons name="search" size={20} color={COLORS.textGray} />
                <TextInput placeholder="Cari buku, pengarang..." style={{flex: 1, marginLeft: 10}} />
            </View>
        </View>

        {/* Banner */}
        <View style={styles.bannerContainer}>
            <View style={styles.bannerContent}>
                <Text style={styles.bannerTitle}>Pekan Literasi!</Text>
                <Text style={styles.bannerDesc}>Baca buku sejarah minggu ini dan dapatkan poin ekstra.</Text>
            </View>
            <FontAwesome5 name="book-reader" size={50} color="rgba(255,255,255,0.8)" />
        </View>

        {/* Kategori */}
        <Text style={styles.sectionTitlePadding}>Jelajahi Kategori</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{paddingLeft: 20, marginBottom: 20}}>
            {['Fiksi', 'Sains', 'Sejarah', 'Komputer', 'Biografi'].map((cat, index) => (
                <View key={index} style={styles.categoryPill}>
                    <Text style={{color: COLORS.primary, fontWeight: '600'}}>{cat}</Text>
                </View>
            ))}
        </ScrollView>

        {/* Buku Populer */}
        <Text style={styles.sectionTitlePadding}>Sedang Populer</Text>
        <View style={styles.bookGrid}>
            <BookCard title="Filosofi Teras" author="Henry Manampiring" color="#FFEDD5" />
            <BookCard title="Laut Bercerita" author="Leila S. Chudori" color="#E0E7FF" />
            <BookCard title="Atomic Habits" author="James Clear" color="#DCFCE7" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// --- 4. PETUGAS DASHBOARD ---
function PetugasDashboard({ navigation }: { navigation: StackNavigation }) {
  return (
    <SafeAreaView style={styles.container}>
       <View style={styles.dashboardHeader}>
        <View>
          <Text style={styles.roleLabel}>PETUGAS PERPUSTAKAAN</Text>
          <Text style={styles.userName}>Ibu Ratna</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.replace('Landing')} style={styles.logoutBtn}>
          <MaterialIcons name="logout" size={20} color={COLORS.danger} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{padding: 20}}>
        {/* Quick Action Grid */}
        <Text style={styles.sectionTitle}>Menu Sirkulasi</Text>
        <View style={styles.gridContainer}>
            <ActionGrid title="Scan Peminjaman" icon="qr-code-scanner" color="#DBEAFE" iconColor={COLORS.primary} />
            <ActionGrid title="Pengembalian" icon="assignment-return" color="#D1FAE5" iconColor="#059669" />
            <ActionGrid title="Cek Member" icon="person-search" color="#FEF3C7" iconColor="#D97706" />
            <ActionGrid title="Denda" icon="monetization-on" color="#FEE2E2" iconColor="#DC2626" />
        </View>

        <Text style={[styles.sectionTitle, {marginTop: 20}]}>Antrian Tugas</Text>
        <View style={styles.taskCard}>
            <View style={styles.taskLeft}>
                <Text style={styles.taskTitle}>Konfirmasi Peminjaman</Text>
                <Text style={styles.taskDesc}>Siswa: Budi (X-TKJ)</Text>
                <Text style={styles.taskDesc}>Buku: Belajar React Native</Text>
            </View>
            <TouchableOpacity style={styles.btnSmall}><Text style={styles.btnSmallText}>Proses</Text></TouchableOpacity>
        </View>
        <View style={styles.taskCard}>
            <View style={styles.taskLeft}>
                <Text style={styles.taskTitle}>Buku Hilang</Text>
                <Text style={styles.taskDesc}>Pelapor: Siti (XI-RPL)</Text>
            </View>
            <TouchableOpacity style={styles.btnSmall}><Text style={styles.btnSmallText}>Cek</Text></TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

// --- REUSABLE COMPONENTS ---
const FeatureCard = ({icon, title, desc}: {icon: any, title: string, desc: string}) => (
    <View style={styles.featureCard}>
        <View style={styles.iconCircle}>
            <MaterialIcons name={icon} size={24} color={COLORS.primary} />
        </View>
        <View style={{flex: 1}}>
            <Text style={styles.featureTitle}>{title}</Text>
            <Text style={styles.featureDesc}>{desc}</Text>
        </View>
    </View>
);

const StatBox = ({number, label, color, iconColor, icon}: any) => (
    <View style={[styles.statBox, {backgroundColor: color}]}>
        <MaterialIcons name={icon} size={28} color={iconColor} />
        <Text style={styles.statNumber}>{number}</Text>
        <Text style={styles.statLabel}>{label}</Text>
    </View>
);

const MenuItem = ({title, subtitle, icon}: any) => (
    <TouchableOpacity style={styles.menuItem}>
        <View style={styles.menuIconBg}>
            <MaterialIcons name={icon} size={24} color={COLORS.primary} />
        </View>
        <View style={{flex: 1}}>
            <Text style={styles.menuTitle}>{title}</Text>
            <Text style={styles.menuSubtitle}>{subtitle}</Text>
        </View>
        <MaterialIcons name="chevron-right" size={24} color={COLORS.textGray} />
    </TouchableOpacity>
);

const BookCard = ({title, author, color}: any) => (
    <View style={[styles.bookCard, {backgroundColor: color}]}>
        <View style={styles.bookPlaceholder}>
             <FontAwesome5 name="book" size={20} color="rgba(0,0,0,0.2)" />
        </View>
        <View style={{flex: 1, marginLeft: 12}}>
            <Text style={styles.bookTitle}>{title}</Text>
            <Text style={styles.bookAuthor}>{author}</Text>
        </View>
    </View>
);

const ActionGrid = ({title, icon, color, iconColor}: any) => (
    <TouchableOpacity style={[styles.actionGrid, {backgroundColor: color}]}>
        <MaterialIcons name={icon} size={32} color={iconColor} />
        <Text style={styles.actionText}>{title}</Text>
    </TouchableOpacity>
);

// --- NAVIGATION SETUP ---
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Landing" component={LandingScreen} />
        <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
        <Stack.Screen name="SiswaHomepage" component={SiswaHomepage} />
        <Stack.Screen name="PetugasDashboard" component={PetugasDashboard} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// --- STYLESHEET ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  
  // Header
  headerSection: {
      padding: 20,
      backgroundColor: COLORS.white,
      borderBottomWidth: 1,
      borderBottomColor: '#F3F4F6'
  },
  logoContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#EFF6FF', alignSelf: 'flex-start', padding: 8, borderRadius: 8 },
  headerLogoText: { marginLeft: 8, color: COLORS.primary, fontWeight: 'bold', fontSize: 16 },

  // Hero
  heroContainer: { padding: 20 },
  cardHero: {
      backgroundColor: COLORS.white,
      borderRadius: 20,
      padding: 24,
      ...COLORS.cardShadow
  },
  heroTitle: { fontSize: 28, fontWeight: '800', color: COLORS.textDark, textAlign: 'center', marginBottom: 12 },
  heroDesc: { textAlign: 'center', color: COLORS.textGray, lineHeight: 22, marginBottom: 24 },
  
  // Buttons
  btnGreen: {
      backgroundColor: COLORS.secondary,
      paddingVertical: 14,
      borderRadius: 12,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 12,
      elevation: 2
  },
  btnOutline: {
      backgroundColor: COLORS.white,
      borderWidth: 1.5,
      borderColor: COLORS.primary,
      paddingVertical: 14,
      borderRadius: 12,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center'
  },
  btnTextWhite: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  btnTextPrimary: { color: COLORS.primary, fontWeight: 'bold', fontSize: 16 },

  // Features
  featuresContainer: { padding: 20, paddingTop: 0 },
  sectionHeader: { fontSize: 22, fontWeight: 'bold', color: COLORS.textDark, textAlign: 'center', marginBottom: 20 },
  featureCard: {
      backgroundColor: COLORS.white,
      padding: 16,
      borderRadius: 16,
      marginBottom: 16,
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#F3F4F6'
  },
  iconCircle: {
      width: 50, height: 50, borderRadius: 25,
      backgroundColor: '#EFF6FF',
      justifyContent: 'center', alignItems: 'center',
      marginRight: 16
  },
  featureTitle: { fontWeight: 'bold', fontSize: 16, color: COLORS.textDark, marginBottom: 4 },
  featureDesc: { fontSize: 13, color: COLORS.textGray, lineHeight: 18 },
  footerText: { textAlign: 'center', marginTop: 20, color: '#9CA3AF', fontSize: 12 },

  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalContent: {
      backgroundColor: COLORS.white,
      width: '100%',
      borderRadius: 24,
      padding: 24,
      alignItems: 'center',
      ...COLORS.cardShadow
  },
  modalIconBg: {
      width: 60, height: 60, borderRadius: 30, backgroundColor: COLORS.primary,
      justifyContent: 'center', alignItems: 'center', marginTop: -50, marginBottom: 16,
      borderWidth: 4, borderColor: COLORS.white
  },
  modalTitle: { fontSize: 24, fontWeight: 'bold', color: COLORS.textDark },
  modalSubtitle: { color: COLORS.textGray, marginTop: 4 },
  labelInput: { alignSelf: 'flex-start', color: COLORS.textDark, fontWeight: '600', marginBottom: 6, marginTop: 12 },
  inputContainer: {
      flexDirection: 'row', alignItems: 'center',
      backgroundColor: COLORS.white, borderWidth: 1, borderColor: '#D1D5DB',
      borderRadius: 12, paddingHorizontal: 12, height: 50, width: '100%'
  },
  inputField: { flex: 1, marginLeft: 10, height: '100%' },
  btnPrimaryFull: {
      backgroundColor: COLORS.primary, width: '100%', paddingVertical: 14,
      borderRadius: 12, alignItems: 'center', marginTop: 24,
      shadowColor: COLORS.primary, shadowOpacity: 0.3, shadowRadius: 5, elevation: 4
  },

  // Dashboards Generic
  dashboardHeader: {
      padding: 20, backgroundColor: COLORS.white,
      flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
      borderBottomWidth: 1, borderBottomColor: '#E5E7EB'
  },
  roleLabel: { fontSize: 12, color: COLORS.textGray, fontWeight: 'bold', letterSpacing: 1 },
  userName: { fontSize: 18, color: COLORS.textDark, fontWeight: 'bold' },
  logoutBtn: { padding: 8, backgroundColor: '#FEF2F2', borderRadius: 8 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 12 },
  sectionTitlePadding: { fontSize: 18, fontWeight: 'bold', color: COLORS.textDark, marginBottom: 12, paddingHorizontal: 20, marginTop: 20 },

  // Admin Specific
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  statBox: { width: '48%', padding: 16, borderRadius: 16, alignItems: 'center' },
  statNumber: { fontSize: 24, fontWeight: 'bold', color: COLORS.textDark, marginTop: 8 },
  statLabel: { fontSize: 12, color: COLORS.textGray },
  menuContainer: { backgroundColor: COLORS.white, borderRadius: 16, padding: 8 },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  menuIconBg: { width: 40, height: 40, borderRadius: 8, backgroundColor: '#EFF6FF', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  menuTitle: { fontSize: 16, fontWeight: '600', color: COLORS.textDark },
  menuSubtitle: { fontSize: 12, color: COLORS.textGray },

  // Siswa Specific
  searchSection: { padding: 20, backgroundColor: COLORS.white },
  searchBox: { flexDirection: 'row', backgroundColor: '#F3F4F6', borderRadius: 12, padding: 12, alignItems: 'center' },
  bannerContainer: { backgroundColor: COLORS.primary, margin: 20, borderRadius: 16, padding: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  bannerContent: { flex: 1, paddingRight: 10 },
  bannerTitle: { color: 'white', fontWeight: 'bold', fontSize: 18, marginBottom: 4 },
  bannerDesc: { color: '#DBEAFE', fontSize: 13 },
  categoryPill: { backgroundColor: '#EFF6FF', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 10, borderWidth: 1, borderColor: '#DBEAFE' },
  bookGrid: { paddingHorizontal: 20 },
  bookCard: { flexDirection: 'row', padding: 12, borderRadius: 12, marginBottom: 12, alignItems: 'center' },
  bookPlaceholder: { width: 40, height: 55, backgroundColor: 'rgba(255,255,255,0.4)', borderRadius: 4, justifyContent: 'center', alignItems: 'center' },
  bookTitle: { fontWeight: 'bold', color: COLORS.textDark, fontSize: 15 },
  bookAuthor: { color: COLORS.textGray, fontSize: 12 },

  // Petugas Specific
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  actionGrid: { width: '48%', padding: 20, borderRadius: 16, alignItems: 'center', marginBottom: 16 },
  actionText: { marginTop: 8, fontWeight: '600', color: COLORS.textDark },
  taskCard: { backgroundColor: COLORS.white, padding: 16, borderRadius: 12, flexDirection: 'row', alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: '#E5E7EB' },
  taskLeft: { flex: 1 },
  taskTitle: { fontWeight: 'bold', fontSize: 15 },
  taskDesc: { fontSize: 12, color: COLORS.textGray },
  btnSmall: { backgroundColor: COLORS.primary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  btnSmallText: { color: 'white', fontSize: 12, fontWeight: 'bold' }
});