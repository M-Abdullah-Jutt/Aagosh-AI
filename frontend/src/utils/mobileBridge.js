import { Capacitor } from '@capacitor/core';

/**
 * Initialize native mobile integrations (StatusBar, Keyboard, Hardware Back Button).
 * Safely no-ops when running in a standard web browser.
 */
export async function initMobileBridge(navigateBack) {
  if (!Capacitor.isNativePlatform()) return () => {};

  const cleanups = [];

  try {
    const { StatusBar, Style } = await import('@capacitor/status-bar');
    await StatusBar.setStyle({ style: Style.Light });
    if (Capacitor.getPlatform() === 'android') {
      await StatusBar.setBackgroundColor({ color: '#ffffff' });
    }
  } catch (err) {
    console.warn('StatusBar plugin unavailable:', err);
  }

  try {
    const { App } = await import('@capacitor/app');
    const listener = await App.addListener('backButton', ({ canGoBack }) => {
      if (canGoBack && typeof navigateBack === 'function') {
        navigateBack();
      } else {
        App.exitApp();
      }
    });
    cleanups.push(() => listener.remove());
  } catch (err) {
    console.warn('App backButton plugin unavailable:', err);
  }

  return () => {
    cleanups.forEach((fn) => {
      try {
        fn();
      } catch {
        // ignore cleanup errors
      }
    });
  };
}

export const isNativeMobile = () => Capacitor.isNativePlatform();
