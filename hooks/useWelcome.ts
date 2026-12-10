import { useCallback, useState } from 'react';
import { useRouter } from 'expo-router';
import { translations } from '@/constants/translations';
import { emptyProfile, validateProfile, type Profile } from '@/services/sessionService';
import { useSession } from '@/hooks/useSession';
export function useWelcome() {
  const router = useRouter();
  const { language, enter } = useSession();
  const [form, setForm] = useState<Profile>({ ...emptyProfile });
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<'consent' | 'phone' | null>(null);
  const update = useCallback((key: keyof Profile, value: string) => { setForm(previous => ({ ...previous, [key]: value })); setError(null); }, []);
  const submit = useCallback(() => {
    const invalid = validateProfile(form, consent);
    setError(invalid);
    if (invalid) return;
    enter(form); router.replace('/home');
  }, [form, consent, enter, router]);
  const skip = useCallback(() => { setForm({ ...emptyProfile }); enter(emptyProfile); router.replace('/home'); }, [enter, router]);
  const changeConsent = useCallback(() => { setConsent(previous => !previous); setError(null); }, []);
  return { form, consent, update, submit, skip, changeConsent, error: error ? translations[language][error === 'phone' ? 'phoneError' : 'consentError'] : '' };
}
