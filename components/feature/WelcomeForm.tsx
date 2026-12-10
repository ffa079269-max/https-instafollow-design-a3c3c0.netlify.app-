import { memo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '@/constants/theme';
import { translations } from '@/constants/translations';
import { useSession } from '@/hooks/useSession';
import { useWelcome } from '@/hooks/useWelcome';
import { GradientButton } from '@/components/ui/GradientButton';
interface WelcomeFormProps { wide?: boolean }
export const WelcomeForm = memo(function WelcomeForm({ wide = false }: WelcomeFormProps) {
  const { language } = useSession();
  const [focused, setFocused] = useState('');
  const t = translations[language]; const rtl = language === 'ar';
  const { form, consent, update, submit, skip, changeConsent, error } = useWelcome();
  const textDirection = { textAlign: rtl ? 'right' as const : 'left' as const, writingDirection: rtl ? 'rtl' as const : 'ltr' as const };
  const rowDirection = { flexDirection: rtl ? 'row-reverse' as const : 'row' as const };
  return <View style={[styles.wrapper, wide ? styles.wide : null]}>
    <View style={styles.card}>
      <View style={[styles.formHeader, rowDirection]}>
        <View style={styles.headingContent}><Text style={[styles.title, textDirection]}>{t.formTitle}</Text><Text style={[styles.subtitle, textDirection]}>{t.formSubtitle}</Text></View>
        <View style={styles.headingIcon}><Ionicons name="person-outline" size={22} color={theme.colors.primary} /></View>
      </View>
      <View style={styles.fields}>
        <View style={styles.field}>
          <View style={[styles.labelRow, rowDirection]}><Text style={styles.label}>{t.lastName}</Text><Text style={styles.optional}>{t.optional}</Text></View>
          <View style={[styles.inputWrap, rowDirection, focused === 'lastName' ? styles.focused : null]}><Ionicons name="person-outline" size={19} color={theme.colors.muted} /><TextInput onFocus={() => setFocused('lastName')} onBlur={() => setFocused('')} value={form.lastName} onChangeText={value => update('lastName', value)} placeholder={t.lastPlaceholder} placeholderTextColor={theme.colors.muted} accessibilityLabel={t.lastName} autoComplete="family-name" maxLength={60} style={[styles.input, textDirection]} /></View>
        </View>
        <View style={styles.field}>
          <View style={[styles.labelRow, rowDirection]}><Text style={styles.label}>{t.firstName}</Text><Text style={styles.optional}>{t.optional}</Text></View>
          <View style={[styles.inputWrap, rowDirection, focused === 'firstName' ? styles.focused : null]}><Ionicons name="person-outline" size={19} color={theme.colors.muted} /><TextInput onFocus={() => setFocused('firstName')} onBlur={() => setFocused('')} value={form.firstName} onChangeText={value => update('firstName', value)} placeholder={t.firstPlaceholder} placeholderTextColor={theme.colors.muted} accessibilityLabel={t.firstName} autoComplete="given-name" maxLength={60} style={[styles.input, textDirection]} /></View>
        </View>
        <View style={styles.field}>
          <View style={[styles.labelRow, rowDirection]}><Text style={styles.label}>{t.phone}</Text><Text style={styles.optional}>{t.optional}</Text></View>
          <View style={[styles.inputWrap, rowDirection, focused === 'phone' ? styles.focused : null]}><Ionicons name="call-outline" size={19} color={theme.colors.muted} /><TextInput onFocus={() => setFocused('phone')} onBlur={() => setFocused('')} value={form.phone} onChangeText={value => update('phone', value)} placeholder={t.phonePlaceholder} placeholderTextColor={theme.colors.muted} accessibilityLabel={t.phone} keyboardType="phone-pad" autoComplete="tel" maxLength={25} style={[styles.input, { textAlign: 'left', writingDirection: 'ltr' }]} /></View>
        </View>
      </View>
      <View style={[styles.reason, rowDirection]}><Ionicons name="information-circle-outline" size={18} color={theme.colors.primary} /><Text style={[styles.reasonText, textDirection]}>{t.phoneReason}</Text></View>
      <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: consent }} accessibilityLabel={t.consent} onPress={changeConsent} style={({ pressed }) => [styles.consent, rowDirection, { opacity: pressed ? 0.65 : 1 }]}>
        <View style={[styles.checkbox, consent ? styles.checked : null]}>{consent ? <Ionicons name="checkmark" color={theme.colors.white} size={17} /> : null}</View><Text style={[styles.consentText, textDirection]}>{t.consent}</Text>
      </Pressable>
      {error ? <View accessibilityRole="alert" style={[styles.errorRow, rowDirection]}><Ionicons name="alert-circle-outline" size={19} color={theme.colors.error} /><Text style={[styles.errorText, textDirection]}>{error}</Text></View> : null}
      <GradientButton title={t.enter} onPress={submit} rtl={rtl} />
      <Pressable accessibilityRole="button" onPress={skip} style={({ pressed }) => [styles.skip, { opacity: pressed ? 0.6 : 1 }]}><Text style={styles.skipText}>{t.guest}</Text></Pressable>
    </View>
    <View style={[styles.privacy, rowDirection]}><Ionicons name="shield-checkmark-outline" size={17} color={theme.colors.muted} /><Text style={[styles.privacyText, textDirection]}>{t.privacy}</Text></View>
  </View>;
});
const styles = StyleSheet.create({
  wrapper: { width: '100%' }, wide: { flex: 1 },
  card: { padding: theme.spacing.lg, borderRadius: theme.radius.lg, backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.line, shadowColor: theme.colors.shadow, shadowOpacity: 0.045, shadowRadius: 24, shadowOffset: { width: 0, height: 10 }, elevation: 2 },
  formHeader: { alignItems: 'center', gap: theme.spacing.md, marginBottom: theme.spacing.lg }, headingContent: { flex: 1, gap: 6 }, headingIcon: { width: 44, height: 44, borderRadius: 16, backgroundColor: theme.colors.tint, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: '700', color: theme.colors.text }, subtitle: { fontSize: 14, lineHeight: 21, color: theme.colors.muted },
  fields: { gap: theme.spacing.md }, field: { gap: theme.spacing.sm }, labelRow: { alignItems: 'center', justifyContent: 'space-between' },
  label: { fontSize: 14, fontWeight: '600', color: theme.colors.text }, optional: { fontSize: 12, color: theme.colors.muted },
  inputWrap: { alignItems: 'center', borderWidth: 1, borderColor: theme.colors.line, backgroundColor: theme.colors.background, borderRadius: theme.radius.sm, paddingHorizontal: theme.spacing.md, gap: theme.spacing.sm },
  focused: { borderColor: theme.colors.primary, backgroundColor: theme.colors.surface },
  input: { flex: 1, minWidth: 0, minHeight: 52, fontSize: 16, color: theme.colors.text, paddingVertical: theme.spacing.sm, includeFontPadding: false },
  reason: { gap: theme.spacing.sm, marginTop: theme.spacing.md, backgroundColor: theme.colors.tint, padding: theme.spacing.sm + theme.spacing.xs, borderRadius: theme.radius.sm }, reasonText: { flex: 1, fontSize: 12, lineHeight: 19, color: theme.colors.muted },
  consent: { alignItems: 'center', minHeight: 64, gap: theme.spacing.sm, marginVertical: theme.spacing.sm }, checkbox: { width: 22, height: 22, borderWidth: 1.5, borderColor: theme.colors.muted, borderRadius: 7, alignItems: 'center', justifyContent: 'center' }, checked: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary }, consentText: { flex: 1, fontSize: 12, lineHeight: 19, color: theme.colors.muted },
  errorRow: { gap: theme.spacing.sm, marginBottom: theme.spacing.md }, errorText: { flex: 1, color: theme.colors.error, fontSize: 13, lineHeight: 20 },
  skip: { minHeight: 48, justifyContent: 'center', alignItems: 'center', marginTop: theme.spacing.sm }, skipText: { fontSize: 14, fontWeight: '600', color: theme.colors.primary, textAlign: 'center' },
  privacy: { marginTop: theme.spacing.md, paddingHorizontal: theme.spacing.sm, gap: theme.spacing.sm, alignItems: 'flex-start' }, privacyText: { flex: 1, fontSize: 12, lineHeight: 19, color: theme.colors.muted },
});
