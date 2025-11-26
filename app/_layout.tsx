import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="admin/dashboard" />
        <Stack.Screen name="admin/manajemen-buku" />
        <Stack.Screen name="siswa/homepage" />
        <Stack.Screen name="petugas/dashboard" />
      </Stack>
    </>
  );
}