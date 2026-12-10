import { useEffect, useRef, type ReactNode } from 'react';
import { Animated, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { theme } from '@/constants/theme';
interface PageShellProps { children: ReactNode; keyboard?: boolean }
export function PageShell({ children, keyboard = false }: PageShellProps) {
  const progress = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const animation = Animated.timing(progress, { toValue: 1, duration: 280, useNativeDriver: Platform.OS !== 'web' });
    animation.start(); return () => animation.stop();
  }, [progress]);
  return <SafeAreaView edges={['top', 'bottom']} style={styles.safe}>
    <StatusBar style="dark" />
    <View pointerEvents="none" style={styles.orbPink} /><View pointerEvents="none" style={styles.orbBlue} />
    <KeyboardAvoidingView enabled={keyboard} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.flex}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Animated.View style={[styles.content, { opacity: progress, transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [10, 0] }) }] }]}>{children}</Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>;
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background }, flex: { flex: 1 },
  scroll: { paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.lg, paddingBottom: theme.spacing.xl, flexGrow: 1 },
  content: { width: '100%', maxWidth: 960, alignSelf: 'center' },
  orbPink: { position: 'absolute', width: 280, height: 280, borderRadius: 140, backgroundColor: theme.colors.pinkTint, top: -90, right: -120, opacity: 0.8 },
  orbBlue: { position: 'absolute', width: 300, height: 300, borderRadius: 150, backgroundColor: theme.colors.tint, bottom: -160, left: -140 },
});
