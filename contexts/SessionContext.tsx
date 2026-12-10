import { createContext, useCallback, useMemo, useState, type ReactNode } from 'react';
import { type Language } from '@/constants/translations';
import { emptyProfile, normalizeProfile, type Profile } from '@/services/sessionService';
interface SessionContextValue {
  language: Language; setLanguage: (language: Language) => void;
  profile: Profile; entered: boolean; enter: (profile: Profile) => void; reset: () => void;
}
export const SessionContext = createContext<SessionContextValue | undefined>(undefined);
export function SessionProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('fr');
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [entered, setEntered] = useState(false);
  const enter = useCallback((value: Profile) => { setProfile(normalizeProfile(value)); setEntered(true); }, []);
  const reset = useCallback(() => { setProfile(emptyProfile); setEntered(false); }, []);
  const value = useMemo(() => ({ language, setLanguage, profile, entered, enter, reset }), [language, profile, entered, enter, reset]);
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}
