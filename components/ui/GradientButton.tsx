import { memo } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '@/constants/theme';
interface GradientButtonProps { title: string; onPress: () => void; icon?: keyof typeof Ionicons.glyphMap; loading?: boolean; rtl?: boolean }
export const GradientButton = memo(function GradientButton({ title, onPress, icon = 'arrow-forward', loading = false, rtl = false }: GradientButtonProps) {
  return <Pressable accessibilityRole="button" accessibilityLabel={title} disabled={loading} onPress={onPress} style={({ pressed }) => [styles.button, { opacity: pressed || loading ? 0.8 : 1, transform: [{ scale: pressed ? 0.985 : 1 }] }]}>
    <LinearGradient colors={theme.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.gradient}>
      <View style={[styles.inner, { flexDirection: rtl ? 'row-reverse' : 'row' }]}>
        <Text style={styles.text}>{title}</Text>
        {loading ? <ActivityIndicator color={theme.colors.white} /> : <Ionicons name={icon === 'arrow-forward' && rtl ? 'arrow-back' : icon} color={theme.colors.white} size={22} />}
      </View>
    </LinearGradient>
  </Pressable>;
});
const styles = StyleSheet.create({
  button: { borderRadius: theme.radius.md, shadowColor: theme.colors.primary, shadowOpacity: 0.22, shadowRadius: 14, shadowOffset: { width: 0, height: 7 }, elevation: 4 },
  gradient: { minHeight: 58, borderRadius: theme.radius.md, paddingHorizontal: theme.spacing.lg, justifyContent: 'center' },
  inner: { alignItems: 'center', justifyContent: 'center', gap: theme.spacing.md },
  text: { color: theme.colors.white, fontSize: 16, fontWeight: '700', includeFontPadding: false },
});
