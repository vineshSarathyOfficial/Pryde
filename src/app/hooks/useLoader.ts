'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export const useLoader = () => {
  const [loading, setLoading] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const getPathnameFromUrl = (url: string) => {
      try {
        return new URL(url, window.location.origin).pathname;
      } catch {
        return url.split('?')[0].split('#')[0];
      }
    };

    const handleStart = (url: string) => {
      const targetPathname = getPathnameFromUrl(url);
      if (targetPathname !== pathname) {
        Promise.resolve().then(() => {
          setLoading(true);
        });
      }
    };
    const handleComplete = () => {
      Promise.resolve().then(() => {
        setLoading(false);
      });
    };

    // For client-side navigation
    const originalPush = history.pushState;
    history.pushState = function (...args) {
      handleStart(args[2] as string);
      originalPush.apply(this, args);
    };

    const originalReplace = history.replaceState;
    history.replaceState = function (...args) {
      handleStart(args[2] as string);
      originalReplace.apply(this, args);
    };

    window.addEventListener('popstate', handleComplete);
    
    // This is a workaround for initial load, may need adjustment
    const timeoutId = setTimeout(() => {
      handleComplete();
    }, 100);


    return () => {
      history.pushState = originalPush;
      history.replaceState = originalReplace;
      window.removeEventListener('popstate', handleComplete);
      clearTimeout(timeoutId);
    };
  }, [pathname]);

  useEffect(() => {
    setLoading(false);
  }, [pathname]);


  return loading;
};
