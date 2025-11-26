import React, { useState } from 'react';
import { 
  StyleSheet, Text, View, TouchableOpacity, TextInput, 
  Modal, ScrollView, Alert, Image 
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

// Warna Tema GeniusLab
const COLORS = {
  primary: '#4F46E5', // Indigo Modern
  secondary: '#10B981', // Emerald Green
  white: '#FFFFFF',
  textDark: '#1F2937',
  textGray: '#6B7280',
  bgLight: '#F3F4F6'
};

export default function LandingPage() {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  
  // State Form
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Logika Login (Auth)
  const handleLogin = () => {
    if (!username || !password) {
      Alert.alert("Gagal", "Username dan Password tidak boleh kosong!");
      return;
    }
    
    // Simulasi Login Berhasil
    setModalVisible(false);
    const role = username.toLowerCase();
    
    // Routing Berdasarkan Role (Monolithic logic)
    if (role.includes('admin')) {
        router.replace('/admin/dashboard');
    } else if (role.includes('siswa')) {
        router.replace('/siswa/homepage');
    } else if (role.includes('petugas')) {
        router.replace('/petugas/dashboard');
    } else {
        // Fallback default jika user mengetik nama sembarang
        Alert.alert("Info", "Login sebagai Tamu/Siswa (Default)");
        router.replace('/siswa/homepage');
    }

    // Reset Form
    setUsername('');
    setPassword('');
  };

  // Logika Register (Simulasi)
  const handleRegister = () => {
      if(!username || !password) {
          Alert.alert("Error", "Lengkapi data pendaftaran!");
          return;
      }
      Alert.alert("Sukses", "Akun berhasil dibuat! Silakan Login.");
      setIsRegister(false); // Kembali ke mode login
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Logo */}
        <View style={styles.headerSection}>
            <View style={styles.logoContainer}>
                <Ionicons name="flask" size={24} color={COLORS.primary} />
                <Text style={styles.headerLogoText}>GeniusLab</Text>
            </View>
        </View>

        {/* Hero Card */}
        <View style={styles.heroContainer}>
          <View style={styles.cardHero}>
            <Text style={styles.heroTitle}>
              Sistem Informasi Sekolah <Text style={{color: COLORS.primary}}>GeniusLab</Text>
            </Text>
            <Text style={styles.heroDesc}>
              Platform manajemen pendidikan terpadu. Kelola perpustakaan, nilai, dan administrasi dalam satu genggaman.
            </Text>
            
            <TouchableOpacity style={styles.btnPrimary} onPress={() => { setIsRegister(false); setModalVisible(true); }}>
              <Ionicons name="log-in-outline" size={20} color="white" style={{marginRight: 8}} />
              <Text style={styles.btnTextWhite}>Masuk ke Portal</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnOutline} onPress={() => { setIsRegister(true); setModalVisible(true); }}>
              <Ionicons name="person-add-outline" size={20} color={COLORS.primary} style={{marginRight: 8}} />
              <Text style={styles.btnTextPrimary}>Daftar Akun Baru</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Fitur Unggulan (Menjawab UI/UX) */}
        <View style={styles.featuresContainer}>
            <Text style={styles.sectionHeader}>Keunggulan Sistem</Text>
            <FeatureCard icon="cloud-done" title="Data Terintegrasi" desc="Satu database untuk seluruh kebutuhan sekolah." />
            <FeatureCard icon="security" title="Aman & Cepat" desc="Enkripsi data siswa dan guru dengan akses cepat." />
            <FeatureCard icon="devices" title="Multi Platform" desc="Dapat diakses melalui Mobile dan Web." />
            
            <Text style={styles.footerText}>GeniusLab Project v1.0 © 2025</Text>
        </View>
      </ScrollView>

      {/* MODAL LOGIN / REGISTER */}
      <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalIconBg}><MaterialIcons name="lock" size={30} color="white" /></View>
            <Text style={styles.modalTitle}>Portal GeniusLab</Text>
            <Text style={{color: COLORS.textGray, marginBottom:20, textAlign:'center'}}>
                {isRegister ? 'Lengkapi identitas untuk mendaftar' : 'Masukkan kredensial Anda'}
            </Text>
            
            <View style={{width: '100%'}}>
                <Text style={styles.labelInput}>Username / Role</Text>
                <TextInput 
                    style={styles.inputField} 
                    value={username} 
                    onChangeText={setUsername} 
                    autoCapitalize="none" 
                    placeholder="Ketik: admin, siswa, atau petugas" 
                />
                
                <Text style={styles.labelInput}>Password</Text>
                <TextInput 
                    style={styles.inputField} 
                    secureTextEntry 
                    value={password} 
                    onChangeText={setPassword} 
                    placeholder="******" 
                />
            </View>

            <TouchableOpacity 
                style={styles.btnFull} 
                onPress={isRegister ? handleRegister : handleLogin}
            >
                <Text style={styles.btnTextWhite}>{isRegister ? 'Daftar Sekarang' : 'Masuk Sistem'}</Text>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => setModalVisible(false)} style={{marginTop: 15}}>
                <Text style={{color: COLORS.textGray, textDecorationLine:'underline'}}>Tutup</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// Komponen UI Tambahan
const FeatureCard = ({icon, title, desc}:any) => (
    <View style={styles.featureCard}>
        <View style={styles.iconCircle}><MaterialIcons name={icon} size={24} color={COLORS.primary} /></View>
        <View style={{flex: 1}}>
            <Text style={styles.featureTitle}>{title}</Text>
            <Text style={styles.featureDesc}>{desc}</Text>
        </View>
    </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  headerSection: { padding: 20, backgroundColor: COLORS.white },
  logoContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#EEF2FF', alignSelf: 'flex-start', padding: 10, borderRadius: 10 },
  headerLogoText: { marginLeft: 8, color: COLORS.primary, fontWeight: 'bold', fontSize: 18 },
  heroContainer: { padding: 20 },
  cardHero: { backgroundColor: COLORS.white, borderRadius: 20, padding: 24, elevation: 4, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10 },
  heroTitle: { fontSize: 28, fontWeight: '800', color: COLORS.textDark, textAlign: 'center', marginBottom: 12 },
  heroDesc: { textAlign: 'center', color: COLORS.textGray, marginBottom: 24, lineHeight: 22 },
  btnPrimary: { backgroundColor: COLORS.primary, paddingVertical: 15, borderRadius: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  btnOutline: { backgroundColor: COLORS.white, borderWidth: 1.5, borderColor: COLORS.primary, paddingVertical: 15, borderRadius: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  btnTextWhite: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  btnTextPrimary: { color: COLORS.primary, fontWeight: 'bold', fontSize: 16 },
  featuresContainer: { padding: 20 },
  sectionHeader: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, color: COLORS.textDark },
  featureCard: { backgroundColor: COLORS.white, padding: 16, borderRadius: 16, marginBottom: 16, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB' },
  iconCircle: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#EEF2FF', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  featureTitle: { fontWeight: 'bold', fontSize: 16, color: COLORS.textDark },
  featureDesc: { fontSize: 13, color: COLORS.textGray, marginTop: 4 },
  footerText: { textAlign: 'center', marginTop: 20, color: '#9CA3AF', fontSize: 12 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalContent: { backgroundColor: COLORS.white, width: '100%', borderRadius: 24, padding: 24, alignItems: 'center', elevation: 10 },
  modalIconBg: { width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center', marginTop: -56, marginBottom: 16, borderWidth: 4, borderColor: COLORS.white },
  modalTitle: { fontSize: 22, fontWeight: 'bold', color: COLORS.textDark },
  labelInput: { alignSelf: 'flex-start', fontWeight: '600', marginBottom: 8, marginTop: 12, color: COLORS.textDark },
  inputField: { backgroundColor: '#F3F4F6', borderRadius: 12, padding: 14, width: '100%', borderWidth: 1, borderColor: '#E5E7EB' },
  btnFull: { backgroundColor: COLORS.primary, width: '100%', paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginTop: 24 }
});