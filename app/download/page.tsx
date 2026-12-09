'use client';

import { useEffect, useState } from 'react';

const APK_URL = '/RajDarBarMatka.apk';

export default function DownloadPage() {
  const [ref, setRef] = useState('');

  useEffect(() => {
    const code = (new URLSearchParams(window.location.search).get('ref') || '')
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '');
    setRef(code);
  }, []);

  const onDownload = () => {
    if (ref && navigator.clipboard) {
      navigator.clipboard.writeText(`RDREF:${ref}`).catch(() => {});
    }
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        background: '#1a0f0a',
        color: '#fff',
        fontFamily: 'sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        padding: 24,
        textAlign: 'center',
      }}
    >
      <h1 style={{ color: '#F5C76B' }}>RajDarbar</h1>

      {ref ? (
        <>
          <p>Your friend's referral code</p>
          <div
            style={{
              fontSize: 30,
              fontWeight: 900,
              letterSpacing: 3,
              color: '#22C55E',
              border: '1px dashed #555',
              borderRadius: 12,
              padding: '14px 24px',
            }}
          >
            {ref}
          </div>
        </>
      ) : null}

      <a
        href={APK_URL}
        download
        onClick={onDownload}
        style={{
          background: '#16A34A',
          color: '#fff',
          padding: '16px 32px',
          borderRadius: 14,
          fontWeight: 800,
          textDecoration: 'none',
          fontSize: 17,
        }}
      >
        Download App (APK)
      </a>

      <p style={{ color: '#A1A7B5', fontSize: 13, maxWidth: 300 }}>
        Install karne ke baad app kholein aur Signup karein. Code apne aap bhar jayega,
        nahi bhare to upar wala code daal dein.
      </p>
    </main>
  );
}