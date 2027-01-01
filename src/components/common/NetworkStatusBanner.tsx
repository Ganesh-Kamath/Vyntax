import React, { useState, useEffect } from 'react';
import { Icon } from '../ui/Icon';

export const NetworkStatusBanner: React.FC = () => {
  const [isOffline, setIsOffline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [updateHandler, setUpdateHandler] = useState<(() => void) | null>(null);

  useEffect(() => {
    const goOnline = () => setIsOffline(false);
    const goOffline = () => setIsOffline(true);
    const onSwUpdate = (e: Event) => {
      const detail = (e as CustomEvent<{ applyUpdate?: () => void }>).detail;
      if (detail?.applyUpdate) {
        setUpdateHandler(() => detail.applyUpdate!);
      }
    };

    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    window.addEventListener('vyntax-sw-update', onSwUpdate);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
      window.removeEventListener('vyntax-sw-update', onSwUpdate);
    };
  }, []);

  if (!isOffline && !updateHandler) return null;

  return (
    <aside
      aria-label="Application network and update status"
      style={{
        position: 'fixed',
        bottom: '74px',
        right: '16px',
        zIndex: 90,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        maxWidth: 'calc(100vw - 32px)'
      }}
    >
      {isOffline && (
        <div
          role="status"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 14px',
            borderRadius: '10px',
            backgroundColor: 'var(--bg-surface-elevated)',
            border: '1.5px solid var(--warning-border)',
            color: 'var(--warning-text)',
            fontSize: '0.8rem',
            fontWeight: 700,
            boxShadow: 'var(--shadow-md)'
          }}
        >
          <Icon name="wifi-off" size={16} />
          <span>Offline mode — lessons &amp; Python run from local cache</span>
        </div>
      )}

      {updateHandler && (
        <div
          role="status"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '8px 14px',
            borderRadius: '10px',
            backgroundColor: 'var(--bg-surface-elevated)',
            border: '1.5px solid var(--brand-border)',
            color: 'var(--text-primary)',
            fontSize: '0.8rem',
            fontWeight: 700,
            boxShadow: 'var(--shadow-md)'
          }}
        >
          <Icon name="refresh" size={15} style={{ color: 'var(--brand-primary)' }} />
          <span>App update available</span>
          <button
            type="button"
            onClick={() => updateHandler()}
            style={{
              padding: '4px 10px',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: 'var(--brand-primary)',
              color: 'var(--text-on-brand)',
              fontWeight: 800,
              fontSize: '0.75rem',
              cursor: 'pointer'
            }}
          >
            Reload
          </button>
        </div>
      )}
    </aside>
  );
};
