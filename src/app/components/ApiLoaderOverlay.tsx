"use client";

import { useEffect, useState } from "react";
import { useApiLoaderStore } from "../store/useApiLoaderStore";

const ApiLoaderOverlay = () => {
  const { isVisible } = useApiLoaderStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setMounted(true);
      return;
    }

    const timer = setTimeout(() => {
      setMounted(false);
    }, 180);

    return () => clearTimeout(timer);
  }, [isVisible]);

  if (!mounted && !isVisible) {
    return null;
  }

  return (
    <div
      className={`api-loader-overlay ${isVisible ? "api-loader-overlay-enter" : "api-loader-overlay-exit"}`}
      aria-live="polite"
      aria-busy={isVisible}
    >
      <div className="api-loader-card">
        <div className="api-loader-premium">
          <span className="api-loader-premium-blur" />
          <span className="api-loader-premium-orbit api-loader-premium-orbit-one" />
          <span className="api-loader-premium-orbit api-loader-premium-orbit-two" />
          <span className="api-loader-premium-core" />
        </div>
      </div>
    </div>
  );
};

export default ApiLoaderOverlay;
