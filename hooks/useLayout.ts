import { useEffect, useState } from 'react';
import { Dimensions } from 'react-native';
export function useLayout() {
  const [width, setWidth] = useState(375);
  useEffect(() => {
    setWidth(Math.max(1, Dimensions.get('window').width || 375));
    const subscription = Dimensions.addEventListener('change', ({ window }) => setWidth(Math.max(1, window.width || 375)));
    return () => subscription.remove();
  }, []);
  return { wide: width >= 768, width };
}
