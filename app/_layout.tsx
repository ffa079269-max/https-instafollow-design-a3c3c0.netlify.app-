import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AlertProvider } from '@/template';
import { SessionProvider } from '@/contexts/SessionContext';

export function RootLayout() {
  return (
    <AlertProvider>
      <SafeAreaProvider>
        <SessionProvider>
          <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="home" />
          </Stack>
        </SessionProvider>
      </SafeAreaProvider>
    </AlertProvider>
  );
}
export default RootLayout;