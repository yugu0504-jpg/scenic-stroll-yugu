import QRCode from 'qrcode';
import { useEffect, useState } from 'react';

/** A QR code image for `text` (drawn in the browser, nothing is sent anywhere). */
export function QR({ text, size = 200, label }: { text: string; size?: number; label: string }) {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    QRCode.toDataURL(text, { width: size * 2, margin: 1, color: { dark: '#17201B', light: '#FFFFFF' } })
      .then((url) => live && setSrc(url))
      .catch(() => live && setSrc(null));
    return () => {
      live = false;
    };
  }, [text, size]);
  return src ? (
    <img src={src} width={size} height={size} alt={label} style={{ borderRadius: 12, border: '1px solid var(--line)', background: '#fff' }} />
  ) : (
    <div style={{ width: size, height: size, borderRadius: 12, background: 'var(--soft)' }} aria-label={label} />
  );
}
