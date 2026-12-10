import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '@/constants/theme';
import { translations } from '@/constants/translations';
import { useSession } from '@/hooks/useSession';
import { useContact } from '@/hooks/useContact';
import { GradientButton } from '@/components/ui/GradientButton';
interface HomeContentProps { wide: boolean }
export const HomeContent = memo(function HomeContent({ wide }: HomeContentProps) {
  const { language, profile } = useSession(); const rtl = language === 'ar'; const t = translations[language];
  const { opening, openWhatsapp, leave } = useContact();
  const direction = { textAlign: rtl ? 'right' as const : 'left' as const, writingDirection: rtl ? 'rtl' as const : 'ltr' as const };
  const row = { flexDirection: rtl ? 'row-reverse' as const : 'row' as const };
  return <View>
    <View style={styles.intro}>
      <View style={[styles.session, row, { alignSelf: rtl ? 'flex-end' : 'flex-start' }]}><View style={styles.dot} /><Text style={styles.sessionLabel}>{profile.firstName || profile.lastName ? t.session : t.guestSession}</Text></View>
      <Text style={[styles.title, direction]}>{t.welcome} <Text style={styles.brandTitle}>Instafollow</Text><Text style={styles.heart}>{' ♥'}</Text></Text>
      <Text style={[styles.subtitle, direction]}>{profile.firstName || profile.lastName ? `${t.hello}, ${profile.firstName || profile.lastName}.` : t.homeSubtitle}</Text>
    </View>
    <View style={[styles.columns, wide ? row : styles.vertical]}>
      <LinearGradient colors={[theme.colors.violet, theme.colors.primary, theme.colors.blue]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.heroCard, wide ? styles.half : null]}>
        <View style={styles.orb} /><View style={styles.ring} />
        <View style={[styles.heroHeader, row]}><Text style={styles.heroLabel}>{t.cardLabel}</Text><Ionicons name="sparkles-outline" color={theme.colors.white} size={23} /></View>
        <Text style={[styles.heroTitle, direction]}>{t.cardTitle}</Text>
        <Text style={[styles.heroBody, direction]}>{t.cardBody}</Text>
        <View style={[styles.heroBottom, row]}><View style={styles.heroIcon}><Ionicons name="chatbubble-ellipses-outline" color={theme.colors.white} size={25} /></View><Text style={styles.heroSignature}>INSTAFOLLOW</Text></View>
      </LinearGradient>
      <View style={[styles.contactCard, wide ? styles.half : null]}>
        <View style={[styles.contactIconRow, row]}><View style={styles.contactIcon}><Ionicons name="logo-whatsapp" size={29} color={theme.colors.success} /></View><View style={styles.smallTag}><Text style={styles.smallTagText}>WhatsApp</Text></View></View>
        <Text style={[styles.contactTitle, direction]}>{t.contactTitle}</Text>
        <Text style={[styles.contactBody, direction]}>{t.contactBody}</Text>
        <View style={styles.cta}><GradientButton title={t.whatsapp} icon="logo-whatsapp" rtl={rtl} onPress={openWhatsapp} loading={opening} /></View>
        <View style={[styles.contactNote, row]}><Ionicons name="open-outline" size={14} color={theme.colors.muted} /><Text style={styles.noteText}>{t.contactNote}</Text></View>
      </View>
    </View>
    <View style={[styles.personal, row]}><View style={styles.personalIcon}><Ionicons name="heart-outline" size={24} color={theme.colors.pink} /></View><View style={styles.infoText}><Text style={[styles.infoTitle, direction]}>{t.personalTitle}</Text><Text style={[styles.infoBody, direction]}>{t.personalBody}</Text></View></View>
    <View style={[styles.private, row]}><Ionicons name="shield-checkmark-outline" size={21} color={theme.colors.primary} /><View style={styles.infoText}><Text style={[styles.privateTitle, direction]}>{t.privateTitle}</Text><Text style={[styles.privateBody, direction]}>{t.privateBody}</Text></View></View>
    <Pressable accessibilityRole="button" onPress={leave} style={({ pressed }) => [styles.back, row, { opacity: pressed ? 0.6 : 1 }]}><Ionicons name={rtl ? 'arrow-forward' : 'arrow-back'} size={17} color={theme.colors.muted} /><Text style={styles.backText}>{t.back}</Text></Pressable>
  </View>;
});
const styles = StyleSheet.create({
  intro: { marginBottom: theme.spacing.lg }, session: { alignItems: 'center', gap: theme.spacing.sm, marginBottom: theme.spacing.md }, dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: theme.colors.success }, sessionLabel: { color: theme.colors.muted, fontSize: 12, fontWeight: '500' },
  title: { fontSize: 32, lineHeight: 43, fontWeight: '600', color: theme.colors.text, letterSpacing: -1 }, brandTitle: { color: theme.colors.primary, fontWeight: '800' }, heart: { color: theme.colors.pink }, subtitle: { color: theme.colors.muted, fontSize: 16, lineHeight: 26, marginTop: theme.spacing.sm },
  columns: { gap: theme.spacing.lg, alignItems: 'stretch' }, vertical: { flexDirection: 'column' }, half: { flex: 1 },
  heroCard: { borderRadius: theme.radius.lg, padding: theme.spacing.lg, overflow: 'hidden', minHeight: 290 }, heroHeader: { alignItems: 'center', justifyContent: 'space-between', gap: theme.spacing.sm }, heroLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5, color: theme.colors.white, flex: 1 }, heroTitle: { fontSize: 42, lineHeight: 48, letterSpacing: -1.5, fontWeight: '700', color: theme.colors.white, marginTop: theme.spacing.lg }, heroBody: { fontSize: 16, lineHeight: 26, color: theme.colors.white, marginTop: theme.spacing.md }, heroBottom: { alignItems: 'center', gap: theme.spacing.md, marginTop: theme.spacing.lg }, heroIcon: { height: 46, width: 46, borderRadius: 16, borderWidth: 1, borderColor: theme.colors.white, alignItems: 'center', justifyContent: 'center' }, heroSignature: { color: theme.colors.white, fontSize: 11, fontWeight: '700', letterSpacing: 2 },
  orb: { position: 'absolute', width: 230, height: 230, borderRadius: 115, backgroundColor: theme.colors.white, opacity: 0.07, right: -100, top: -70 }, ring: { position: 'absolute', width: 260, height: 260, borderRadius: 130, borderWidth: 1, borderColor: theme.colors.white, opacity: 0.12, right: -100, bottom: -90 },
  contactCard: { padding: theme.spacing.lg, borderRadius: theme.radius.lg, backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.line, shadowColor: theme.colors.shadow, shadowOpacity: 0.045, shadowRadius: 20, shadowOffset: { width: 0, height: 8 }, elevation: 2 }, contactIconRow: { alignItems: 'center', justifyContent: 'space-between' }, contactIcon: { height: 56, width: 56, backgroundColor: theme.colors.successTint, alignItems: 'center', justifyContent: 'center', borderRadius: theme.radius.md }, smallTag: { backgroundColor: theme.colors.successTint, paddingHorizontal: theme.spacing.sm + theme.spacing.xs, paddingVertical: 6, borderRadius: theme.radius.pill }, smallTagText: { color: theme.colors.success, fontSize: 11, fontWeight: '600' }, contactTitle: { fontSize: 25, fontWeight: '700', letterSpacing: -0.6, color: theme.colors.text, marginTop: theme.spacing.lg }, contactBody: { color: theme.colors.muted, fontSize: 16, lineHeight: 26, marginTop: theme.spacing.sm }, cta: { marginTop: theme.spacing.lg }, contactNote: { alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: theme.spacing.md }, noteText: { fontSize: 11, color: theme.colors.muted },
  personal: { padding: theme.spacing.lg, gap: theme.spacing.md, marginTop: theme.spacing.lg, backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.line, borderRadius: theme.radius.md }, personalIcon: { width: 44, height: 44, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.pinkTint }, infoText: { flex: 1 }, infoTitle: { fontSize: 16, lineHeight: 24, fontWeight: '600', color: theme.colors.text }, infoBody: { fontSize: 14, lineHeight: 23, color: theme.colors.muted, marginTop: 6 },
  private: { padding: theme.spacing.md, gap: theme.spacing.md, marginTop: theme.spacing.md, borderRadius: theme.radius.md, backgroundColor: theme.colors.tint }, privateTitle: { fontSize: 13, lineHeight: 20, fontWeight: '600', color: theme.colors.primary }, privateBody: { fontSize: 12, lineHeight: 20, color: theme.colors.muted, marginTop: theme.spacing.xs },
  back: { minHeight: 48, alignItems: 'center', justifyContent: 'center', gap: theme.spacing.sm, marginTop: theme.spacing.lg }, backText: { fontSize: 13, color: theme.colors.muted },
});
