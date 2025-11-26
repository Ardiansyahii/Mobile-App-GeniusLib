import React, { useState } from 'react';
import { 
  StyleSheet, Text, View, FlatList, TouchableOpacity, 
  Modal, TextInput, Alert 
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

// Interface Data
interface Book { id: string; judul: string; penulis: string; kategori: string; }

export default function ManajemenBuku() {
  const router = useRouter();
  
  // 1. READ (Data Dummy Awal)
  const [books, setBooks] = useState<Book[]>([
    { id: '1', judul: 'Pemrograman Mobile', penulis: 'Tim IT', kategori: 'Teknologi' },
    { id: '2', judul: 'Sejarah Indonesia', penulis: 'Kemdikbud', kategori: 'Sejarah' },
    { id: '3', judul: 'Matematika Diskrit', penulis: 'Rinaldi Munir', kategori: 'Sains' },
  ]);

  // State Modal Form
  const [modalVisible, setModalVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  
  // State Input
  const [judul, setJudul] = useState('');
  const [penulis, setPenulis] = useState('');
  const [kategori, setKategori] = useState('');

  // 2. CREATE (Tambah Data)
  const handleAddBook = () => {
    if (!judul || !penulis || !kategori) { 
        Alert.alert("Validasi Error", "Semua field harus diisi!"); 
        return; 
    }
    
    const newBook: Book = { 
        id: Date.now().toString(), 
        judul, 
        penulis, 
        kategori 
    };
    
    setBooks([newBook, ...books]); // Tambah ke paling atas
    resetForm();
    Alert.alert("Sukses", "Data buku berhasil ditambahkan!");
  };

  // 3. UPDATE (Edit Data)
  const openEditModal = (book: Book) => {
    setJudul(book.judul); 
    setPenulis(book.penulis); 
    setKategori(book.kategori);
    setEditId(book.id); 
    setIsEditing(true); 
    setModalVisible(true);
  };

  const handleUpdateBook = () => {
    if (!judul || !penulis) return;

    const updatedBooks = books.map(item => 
        item.id === editId ? { ...item, judul, penulis, kategori } : item
    );
    
    setBooks(updatedBooks);
    resetForm();
    Alert.alert("Sukses", "Data buku berhasil diperbarui!");
  };

  // 4. DELETE (Hapus Data)
  const handleDeleteBook = (id: string) => {
    Alert.alert("Konfirmasi Hapus", "Data yang dihapus tidak bisa dikembalikan.", [
      { text: "Batal", style: "cancel" },
      { 
          text: "Hapus", 
          style: 'destructive', 
          onPress: () => {
              setBooks(books.filter(item => item.id !== id));
              Alert.alert("Terhapus", "Data buku telah dihapus.");
          } 
      }
    ]);
  };

  // Reset Form Helper
  const resetForm = () => {
    setJudul(''); setPenulis(''); setKategori(''); 
    setEditId(null); setIsEditing(false); setModalVisible(false);
  };

  // Render List Item
  const renderItem = ({ item }: { item: Book }) => (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.bookTitle}>{item.judul}</Text>
        <Text style={styles.bookAuthor}>Penulis: {item.penulis}</Text>
        <View style={styles.badgeContainer}>
            <Text style={styles.badgeText}>{item.kategori}</Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row' }}>
        <TouchableOpacity onPress={() => openEditModal(item)} style={[styles.btnAction, {backgroundColor: '#F59E0B'}]}>
          <MaterialIcons name="edit" size={20} color="white" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleDeleteBook(item.id)} style={[styles.btnAction, {backgroundColor: '#EF4444'}]}>
          <MaterialIcons name="delete" size={20} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Back */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Manajemen Data Buku</Text>
        <View style={{width: 40}} /> 
      </View>

      {/* List Data */}
      <FlatList 
        data={books} 
        keyExtractor={item => item.id} 
        renderItem={renderItem} 
        contentContainerStyle={{padding: 20, paddingBottom: 100}} 
        ListEmptyComponent={
            <Text style={{textAlign:'center', marginTop:50, color:'gray'}}>Tidak ada data buku.</Text>
        }
      />

      {/* FAB (Floating Action Button) - Create */}
      <TouchableOpacity style={styles.fab} onPress={() => { resetForm(); setModalVisible(true); }}>
        <MaterialIcons name="add" size={30} color="white" />
      </TouchableOpacity>

      {/* MODAL FORM */}
      <Modal animationType="fade" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>{isEditing ? 'Edit Data Buku' : 'Tambah Buku Baru'}</Text>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                    <MaterialIcons name="close" size={24} color="gray" />
                </TouchableOpacity>
            </View>

            <Text style={styles.label}>Judul Buku</Text>
            <TextInput style={styles.input} value={judul} onChangeText={setJudul} placeholder="Contoh: Algoritma Dasar" />
            
            <Text style={styles.label}>Nama Penulis</Text>
            <TextInput style={styles.input} value={penulis} onChangeText={setPenulis} placeholder="Nama Pengarang" />
            
            <Text style={styles.label}>Kategori</Text>
            <TextInput style={styles.input} value={kategori} onChangeText={setKategori} placeholder="Contoh: Teknologi" />

            <TouchableOpacity style={styles.btnSave} onPress={isEditing ? handleUpdateBook : handleAddBook}>
                <Text style={styles.btnSaveText}>SIMPAN DATA</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, backgroundColor: 'white', elevation: 2 },
  backBtn: { padding: 8 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1F2937' },
  
  // Card Styles
  card: { backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 2, shadowColor:'#000', shadowOpacity:0.05, shadowRadius:5 },
  bookTitle: { fontSize: 16, fontWeight: 'bold', color: '#1F2937' },
  bookAuthor: { fontSize: 14, color: '#6B7280', marginTop: 4 },
  badgeContainer: { backgroundColor: '#E0E7FF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, alignSelf: 'flex-start', marginTop: 8 },
  badgeText: { color: '#4F46E5', fontSize: 12, fontWeight: 'bold' },
  btnAction: { width: 40, height: 40, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginLeft: 10 },
  
  // FAB
  fab: { position: 'absolute', bottom: 30, right: 30, backgroundColor: '#4F46E5', width: 64, height: 64, borderRadius: 32, justifyContent: 'center', alignItems: 'center', elevation: 6, shadowColor:'#4F46E5', shadowOpacity:0.4, shadowRadius:10 },
  
  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  modalContent: { backgroundColor: 'white', borderRadius: 20, padding: 24, elevation: 5 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#1F2937' },
  label: { fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 6, marginTop: 10 },
  input: { backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 10, padding: 12, fontSize: 16 },
  btnSave: { backgroundColor: '#4F46E5', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 24 },
  btnSaveText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});