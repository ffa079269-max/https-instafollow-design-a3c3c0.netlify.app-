import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PageShell } from '@/components/layout/PageShell';
import { BrandHeader } from '@/components/layout/BrandHeader';
import { WelcomeHero } from '@/components/feature/WelcomeHero';
import { WelcomeForm } from '@/components/feature/WelcomeForm';
import { useLayout } from '@/hooks/useLayout';
import { useSession } from '@/hooks/useSession';
import { translations } from '@/constants/translations';
import { theme } from '@/constants/theme';
export function WelcomePage() {
  const { wide } = useLayout(); const { language } = useSession();
  return <PageShell keyboard>
    <BrandHeader />
    <View style={[styles.content, wide ? { flexDirection: language === 'ar' ? 'row-reverse' : 'row', gap: theme.spacing.xxl, alignItems: 'flex-start' } : null]}>
      <WelcomeHero wide={wide} />
      <WelcomeForm wide={wide} />
    </View>
    <View style={[styles.footer, { flexDirection: language === 'ar' ? 'row-reverse' : 'row' }]}><Ionicons name="lock-closed-outline" size={13} color={theme.colors.muted} /><Text style={styles.footerText}>{translations[language].footer}</Text></View>
  </PageShell>;
}
export default WelcomePage;
const styles = StyleSheet.create({
  content: { width: '100%' },
  footer: { alignItems: 'center', justifyContent: 'center', gap: theme.spacing.sm, marginTop: theme.spacing.lg },
  footerText: { fontSize: 11, color: theme.colors.muted },
});
