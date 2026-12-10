import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';
import { translations } from '@/constants/translations';
import { useSession } from '@/hooks/useSession';

export function useLanguageAnnouncements() {
  const { language } = useSession();
  const previousLanguage = useRef(language);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    // Do not announce the initial language or a repeated selection.
    if (previousLanguage.current === language) return;
    previousLanguage.current = language;
    const message = translations[language].languageChanged;
    setAnnouncement(message);
    // Web uses a persistent live region rather than native announcements.
    if (Platform.OS === 'web') return;
    if (Platform.OS === 'ios') {
      AccessibilityInfo.announceForAccessibilityWithOptions(message, { queue: true });
    } else {
      AccessibilityInfo.announceForAccessibility(message);
    }
  }, [language]);

  return { announcement };
}
