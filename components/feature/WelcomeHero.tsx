import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '@/constants/theme';
import { translations } from '@/constants/translations';
import { useSession } from '@/hooks/useSession';
import { BrandLogo } from '@/components/ui/BrandLogo';
interface WelcomeHeroProps { wide: boolean }
export const WelcomeHero = memo(function WelcomeHero({ wide }: WelcomeHeroProps) {
  const { language } = useSession(); const rtl = language === 'ar'; const t = translations[language];
  const direction = { textAlign: rtl ? 'right' as const : 'left' as const, writingDirection: rtl ? 'rtl' as const : 'ltr' as const };
  return <View style={[styles.hero, wide ? styles.wide : null]}>
    <View style={styles.logo}><BrandLogo width={wide ? 192 : 160} /></View>
    <View style={[styles.eyebrow, { alignSelf: rtl ? 'flex-end' : 'flex-start', flexDirection: rtl ? 'row-reverse' : 'row' }]}><View style={styles.dot} /><Text style={styles.eyebrowText}>{t.eyebrow}</Text></View>
    <Text style={[styles.welcome, direction, wide ? styles.large : null]}>{t.welcome}</Text>
    <View style={[styles.titleRow, { flexDirection: rtl ? 'row-reverse' : 'row' }]}><Text style={[styles.title, wide ? styles.largeTitle : null]}>Instafollow</Text><Text style={styles.heart}>{'♥'}</Text></View>
    <Text style={[styles.subtitle, direction]}>{t.subtitle}</Text>
    <LinearGradient colors={theme.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.banner, wide ? styles.bannerWide : null]}>
      <View style={styles.circle} /><View style={styles.circleSmall} />
      <View style={[styles.bannerContent, { flexDirection: rtl ? 'row-reverse' : 'row' }]}>
        <View style={styles.chatIcon}><Ionicons name="chatbubbles-outline" size={wide ? 36 : 28} color={theme.colors.white} /></View>
        <View style={styles.bannerText}><Text style={[styles.bannerLabel, direction]}>{t.tagline}</Text><Text style={[styles.bannerDescription, direction]}>{t.intro}</Text></View>
      </View>
      {wide ? <View style={[styles.feature, { flexDirection: rtl ? 'row-reverse' : 'row' }]}><Ionicons name="sparkles-outline" size={20} color={theme.colors.white} /><Text style={styles.featureText}>Instafollow</Text></View> : null}
    </LinearGradient>
  </View>;
});
const styles = StyleSheet.create({
  logo: { alignItems: 'center', marginBottom: theme.spacing.lg },
  hero: { marginBottom: theme.spacing.lg }, wide: { flex: 1, paddingTop: theme.spacing.xl, paddingRight: theme.spacing.sm, marginBottom: 0 },
  eyebrow: { alignItems: 'center', gap: theme.spacing.sm, backgroundColor: theme.colors.tint, borderRadius: theme.radius.pill, paddingHorizontal: theme.spacing.sm + theme.spacing.xs, paddingVertical: theme.spacing.sm, marginBottom: theme.spacing.md },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: theme.colors.pink }, eyebrowText: { fontSize: 10, fontWeight: '700', letterSpacing: 1.3, color: theme.colors.primary },
  welcome: { fontSize: 31, fontWeight: '500', color: theme.colors.text, lineHeight: 40, letterSpacing: -0.9 }, large: { fontSize: 40, lineHeight: 50 },
  titleRow: { alignItems: 'center', gap: theme.spacing.sm }, title: { fontSize: 40, fontWeight: '800', letterSpacing: -1.7, color: theme.colors.primary, lineHeight: 50 }, largeTitle: { fontSize: 49, lineHeight: 60 }, heart: { fontSize: 33, color: theme.colors.pink },
  subtitle: { fontSize: 16, lineHeight: 26, color: theme.colors.muted, marginTop: theme.spacing.sm },
  banner: { marginTop: theme.spacing.lg, padding: theme.spacing.md, borderRadius: theme.radius.md, overflow: 'hidden' }, bannerWide: { padding: theme.spacing.lg, minHeight: 238, justifyContent: 'space-between' },
  bannerContent: { gap: theme.spacing.md, alignItems: 'center' }, chatIcon: { height: 56, width: 56, borderRadius: 20, borderWidth: 1, borderColor: theme.colors.white, alignItems: 'center', justifyContent: 'center' }, bannerText: { flex: 1 },
  bannerLabel: { fontSize: 9, fontWeight: '800', letterSpacing: 1.2, color: theme.colors.white, marginBottom: 6 }, bannerDescription: { color: theme.colors.white, fontSize: 13, lineHeight: 21, fontWeight: '500' },
  circle: { position: 'absolute', width: 180, height: 180, borderRadius: 90, backgroundColor: theme.colors.white, opacity: 0.09, right: -50, top: -95 }, circleSmall: { position: 'absolute', width: 130, height: 130, borderRadius: 65, borderWidth: 1, borderColor: theme.colors.white, opacity: 0.15, right: -35, bottom: -60 },
  feature: { gap: theme.spacing.sm, alignItems: 'center', marginTop: theme.spacing.xl }, featureText: { fontSize: 22, fontWeight: '700', color: theme.colors.white, letterSpacing: -0.5 },
});
