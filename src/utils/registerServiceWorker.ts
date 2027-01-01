export interface SwUpdateHandlers {
  onUpdateAvailable?: (applyUpdate: () => void) => void;
  onOfflineReady?: () => void;
}

export function registerServiceWorker(handlers: SwUpdateHandlers = {}): void {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
  // Never interfere with Vite HMR during local `npm run dev`
  if (!import.meta.env.PROD) return;

  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js', { scope: '/' });

      const notifyWaiting = (worker: ServiceWorker | null) => {
        if (!worker || !navigator.serviceWorker.controller) return;
        handlers.onUpdateAvailable?.(() => {
          worker.postMessage({ type: 'SKIP_WAITING' });
        });
      };

      if (registration.waiting) {
        notifyWaiting(registration.waiting);
      }

      registration.addEventListener('updatefound', () => {
        const installing = registration.installing;
        if (!installing) return;
        installing.addEventListener('statechange', () => {
          if (installing.state === 'installed') {
            if (navigator.serviceWorker.controller) {
              notifyWaiting(installing);
            } else {
              handlers.onOfflineReady?.();
            }
          }
        });
      });

      let refreshing = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (refreshing) return;
        refreshing = true;
        window.location.reload();
      });
    } catch (err) {
      console.warn('Service worker registration skipped:', err);
    }
  });
}
