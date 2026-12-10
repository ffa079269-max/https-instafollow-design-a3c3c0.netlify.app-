import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { theme } from '@/constants/theme';
import { translations } from '@/constants/translations';
import { useSession } from '@/hooks/useSession';
interface BrandHeaderProps { compact?: boolean }
export const BrandHeader = memo(function BrandHeader({ compact = false }: BrandHeaderProps) {
  const { language, setLanguage } = useSession();
  const rtl = language === 'ar';
  return <View style={[styles.header, { flexDirection: rtl ? 'row-reverse' : 'row' }]}>
    <View style={styles.brand}>
      <BrandLogo width={compact ? 56 : 64} />
    </View>
    <View accessibilityLabel={translations[language].language} style={styles.selector}>
      <Pressable accessibilityRole="button" accessibilityLabel="Français" accessibilityState={{ selected: language === 'fr' }} onPress={() => setLanguage('fr')} style={({ pressed }) => [styles.language, language === 'fr' ? styles.selected : null, { opacity: pressed ? 0.65 : 1 }]}><Text style={[styles.languageText, language === 'fr' ? styles.selectedText : null]}>FR</Text></Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="العربية" accessibilityState={{ selected: language === 'ar' }} onPress={() => setLanguage('ar')} style={({ pressed }) => [styles.language, language === 'ar' ? styles.selected : null, { opacity: pressed ? 0.65 : 1 }]}><Text style={[styles.languageText, language === 'ar' ? styles.selectedText : null]}>عربي</Text></Pressable>
    </View>
  </View>;
});
const styles = StyleSheet.create({
  header: { alignItems: 'center', justifyContent: 'space-between', gap: theme.spacing.sm, marginBottom: theme.spacing.xl },
  brand: { flexShrink: 1 },
  selector: { flexDirection: 'row', backgroundColor: theme.colors.surface, padding: theme.spacing.xs, borderRadius: theme.radius.pill, borderWidth: 1, borderColor: theme.colors.line },
  language: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center', borderRadius: theme.radius.pill },
  selected: { backgroundColor: theme.colors.tint }, languageText: { color: theme.colors.muted, fontSize: 14, fontWeight: '600' }, selectedText: { color: theme.colors.primary },
});
