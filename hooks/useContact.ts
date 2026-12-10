import { useCallback, useState } from 'react';
import { Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { useAlert } from '@/template';
import { whatsappUrl } from '@/services/sessionService';
import { translations } from '@/constants/translations';
import { useSession } from '@/hooks/useSession';
export function useContact() {
  const { language, reset } = useSession();
  const { showAlert } = useAlert();
  const router = useRouter();
  const [opening, setOpening] = useState(false);
  const openWhatsapp = useCallback(async () => {
    if (opening) return;
    setOpening(true);
    try { await Linking.openURL(whatsappUrl); }
    catch { showAlert(translations[language].contactErrorTitle, translations[language].contactError); }
    finally { setOpening(false); }
  }, [opening, language, showAlert]);
  const leave = useCallback(() => { reset(); router.replace('/'); }, [reset, router]);
  return { opening, openWhatsapp, leave };
}
