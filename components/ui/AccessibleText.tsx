import { memo } from 'react';
import { Text, type TextProps } from 'react-native';
import { useSession } from '@/hooks/useSession';

// A multiplier of zero means no upper limit: respect the system text size.
export const AccessibleText = memo(function AccessibleText({ accessibilityLanguage, ...props }: TextProps) {
  const { language } = useSession();
  return (
    <Text
      {...props}
      allowFontScaling
      maxFontSizeMultiplier={0}
      accessibilityLanguage={accessibilityLanguage ?? (language === 'ar' ? 'ar' : 'fr-FR')}
    />
  );
});
