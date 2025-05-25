// hooks/useNavigationBlocker.js
import { useEffect } from 'react';
import { useBeforeUnload } from 'react-router-dom';

export function useNavigationBlocker(blockNavigation, message = 'Are you sure you want to leave? Your test progress may be lost.') {
  // Handle browser tab close/refresh
  useBeforeUnload(
    blockNavigation
      ? (e) => {
          e.preventDefault();
          e.returnValue = message;
          return message;
        }
      : undefined
  );

  // Handle internal navigation
  useEffect(() => {
    if (!blockNavigation) return;

    const handleClick = (e) => {
      const anchor = e.target.closest('a');
      if (anchor && anchor.href) {
        const href = anchor.getAttribute('href');
        if (href.startsWith('/') && href !== window.location.pathname) {
          e.preventDefault();
          if (!window.confirm(message)) {
            return;
          }
          window.location.href = href;
        }
      }
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [blockNavigation, message]);
}