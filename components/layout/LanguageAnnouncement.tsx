import { Platform, StyleSheet } from 'react-native';
import { AccessibleText } from '@/components/ui/AccessibleText';
import { useLanguageAnnouncements } from '@/hooks/useLanguageAnnouncements';

export function LanguageAnnouncement() {
  const { announcement } = useLanguageAnnouncements();
  if (Platform.OS !== 'web') return null;
  return (
    <AccessibleText accessibilityLiveRegion="polite" style={styles.liveRegion}>
      {announcement}
    </AccessibleText>
  );
}

const styles = StyleSheet.create({
  // Visually hidden, but still available to assistive technology.
  liveRegion: { position: 'absolute', width: 1, height: 1, overflow: 'hidden' },
});
