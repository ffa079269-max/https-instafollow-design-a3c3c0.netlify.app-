import { memo } from 'react';
import { StyleSheet } from 'react-native';
import { Image } from 'expo-image';

interface BrandLogoProps {
  width?: number;
}

export const BrandLogo = memo(function BrandLogo({ width = 160 }: BrandLogoProps) {
  return (
    <Image
      source={require('@/assets/instafollow-logo.png')}
      contentFit="contain"
      transition={200}
      accessible
      accessibilityRole="image"
      accessibilityLabel="Instafollow"
      style={[styles.logo, { width: Math.max(1, width) }]}
    />
  );
});

const styles = StyleSheet.create({
  logo: { aspectRatio: 2 / 3, maxWidth: '100%', flexShrink: 1 },
});
