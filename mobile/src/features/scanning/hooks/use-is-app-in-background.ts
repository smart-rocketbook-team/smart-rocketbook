import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

/**
 * True while the user is in another app or the screen is locked.
 *
 * The iOS `inactive` state (Control Center, an incoming call banner) does not count, because the
 * app is still visible.
 */
export function useIsAppInBackground(): boolean {
  const [isInBackground, setIsInBackground] = useState(AppState.currentState === 'background');

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      setIsInBackground(state === 'background');
    });
    return () => subscription.remove();
  }, []);

  return isInBackground;
}
