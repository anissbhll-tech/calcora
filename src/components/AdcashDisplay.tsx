
import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    aclib?: {
      runBanner: (options: { zoneId: string }) => void;
    };
  }
}

interface AdcashDisplayProps {
  zoneId: string;
}

export function AdcashDisplay({ zoneId }: AdcashDisplayProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let attempts = 0;
    let timer: number | undefined;

    const renderAd = () => {
      if (!container.isConnected) return;

      if (window.aclib?.runBanner) {
        const script = document.createElement('script');
        script.type = 'text/javascript';
        script.textContent =
          `aclib.runBanner({ zoneId: '${zoneId}' });`;

        container.appendChild(script);
      } else if (attempts < 40) {
        attempts += 1;
        timer = window.setTimeout(renderAd, 250);
      }
    };

    renderAd();

    return () => {
      if (timer !== undefined) {
        window.clearTimeout(timer);
      }
      container.replaceChildren();
    };
  }, [zoneId]);

  return (
    <div
      ref={containerRef}
      className="my-6 flex w-full justify-center overflow-hidden"
      aria-label="Advertisement"
    />
  );
}
