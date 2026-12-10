export interface Profile { firstName: string; lastName: string; phone: string }
export const emptyProfile: Profile = { firstName: '', lastName: '', phone: '' };
export const whatsappUrl = 'https://wa.me/instfolo?s=p';
export function normalizeProfile(profile: Profile): Profile {
  return { firstName: profile.firstName.trim(), lastName: profile.lastName.trim(), phone: profile.phone.trim() };
}
export function validateProfile(profile: Profile, consent: boolean): 'consent' | 'phone' | null {
  const clean = normalizeProfile(profile);
  if ((clean.firstName || clean.lastName || clean.phone) && !consent) return 'consent';
  if (clean.phone) {
    const number = clean.phone.replace(/[\s().-]/g, '');
    if (!/^\+?\d{7,15}$/.test(number)) return 'phone';
  }
  return null;
}
