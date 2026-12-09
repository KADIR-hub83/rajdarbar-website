'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

const APK_URL =
  'https://rajdarbarmatka.vercel.app/RajDarBarMatka.apk';



export default function Home() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

    const [referralCode, setReferralCode] = useState('');

useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const ref = params.get('ref');

  if (ref) {
    const normalized = ref
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '')
      .slice(0, 20);

    setReferralCode(normalized);
  }
}, []);

const copyReferralCode = async () => {
  if (!referralCode) return;

  try {
    await navigator.clipboard.writeText(`RDREF:${referralCode}`);
  } catch {
    // Clipboard unavailable; manual referral code remains visible.
  }
};

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem('rd-theme');
    } catch {}
    const initial =
      saved === 'light' || saved === 'dark'
        ? saved
        : window.matchMedia('(prefers-color-scheme: light)').matches
        ? 'light'
        : 'dark';
    setTheme(initial as 'dark' | 'light');
    document.documentElement.setAttribute('data-theme', initial);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('rd-theme', next);
    } catch {}
  };

  return (
    <main>
      <div className="toran" aria-hidden="true" />

      {/* HEADER */}
      <header className="nav shell">
        <a className="brand" href="#home" aria-label="RajDarbar home">
          <span className="brand-mark">रा</span>
          <span className="brand-text">
            Raj<span className="gold">Darbar</span>
            <small>राज दरबार • सन 2010 से</small>
          </span>
        </a>
        <nav className="nav-links">
          <a href="#features">खूबियाँ</a>
          <a href="#how">कैसे चलाएँ</a>
          <a href="#safety">ज़रूरी सूचना</a>
        </nav>
        <div className="nav-right">
          <button
            className="theme-btn"
            onClick={toggleTheme}
            aria-label="Dark / Light mode बदलें"
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
        <a
  className="nav-download"
  href={APK_URL}
  download="rajdarbarmatka.apk"
  onClick={copyReferralCode}
>
            डाउनलोड APK <span>↓</span>
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="hero shell" id="home">
        <div className="hero-copy">
{referralCode && (
  <div className="referral-box">
    <p>🎁 आपको referral invitation मिला है!</p>

    <strong>Referral Code: {referralCode}</strong>

    <p>APK डाउनलोड करें। Signup के समय कोड अपने आप भरने की कोशिश करेगा।</p>

    <button type="button" onClick={copyReferralCode}>
      Referral Code कॉपी करें
    </button>

    <a
      href={APK_URL}
      download="RajDarBarMatka.apk"
      onClick={copyReferralCode}
    >
      APK डाउनलोड करें
    </a>
  </div>
)}       <div className="eyebrow">
            <span className="dot" /> राज दरबार • ANDROID ऐप
          </div>
          <h1>
            आपका अपना <span className="gold-text">राज दरबार</span>,
            <br />
            खेलें Satta Matka Game Online.
          </h1>
          <p className="lead">
            सन 2010 से चला आ रहा नाम, अब एक आसान Android ऐप में। गेम्स, चार्ट और
            फ्री वर्चुअल पॉइंट्स — सब कुछ एक ही जगह।
          </p>
       <div className="actions" id="download">
<a
  className="primary download-green"
  href={APK_URL}
  download="rajdarbarmatka.apk"
  onClick={copyReferralCode}
>
    <span className="download-icon animated-download">↓</span>
    <span>
      Android के लिए डाउनलोड करें
      <strong>APK फ़ाइल • सीधा डाउनलोड</strong>
    </span>
  </a>
</div>
          <p className="version">
            <span className="status-dot" /> Version 1.0.2 • Fast And Secure withdrawal
          </p>
        </div>


<div className="hero-art" aria-label="RajDarbar app model">

  <div className="halo" />

  <div className="model-wrapper">
    <Image
      src="/women.png"
      alt="RajDarbar app model"
      width={700}
      height={850}
      priority
      className="hero-model-image"
    />
  </div>

  <div className="floating-chip chip-one">
    ✦ आसान ऐप
  </div>

  <div className="floating-chip chip-two">
    ● Android
  </div>

</div>

      </section>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>
              ✦ राज दरबार &nbsp; ✦ सन 2010 से &nbsp; ✦ गेम्स &nbsp; ✦ चार्ट &nbsp; ✦ Fast And Secure withdrawal &nbsp;
              ✦ Android APP &nbsp;   ✦ राज दरबार &nbsp; ✦ सन 2010 से &nbsp; ✦ गेम्स &nbsp; ✦ चार्ट &nbsp; ✦ Fast And Secure withdrawal &nbsp;
              ✦ Android APP &nbsp;   ✦ राज दरबार &nbsp; ✦ सन 2010 से &nbsp; ✦ गेम्स &nbsp; ✦ चार्ट &nbsp; ✦ Fast And Secure withdrawal &nbsp;
              ✦ Android APP &nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <section className="feature-section" id="features">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">आपके फ़ोन के लिए बना</p>
            <h2>
              सब कुछ एक ही <span className="gold-text">जगह</span>
            </h2>
            <p>ऐप को सीधा, साफ़ और चलाने में आसान रखा गया है।</p>
          </div>
          <div className="features-grid">
            <article className="feature">
              <div className="feature-icon">🎴</div>
              <h3>गेम्स और चार्ट</h3>
              <p>साफ़ और मोबाइल-फ्रेंडली इंटरफ़ेस में ऐप के सभी सेक्शन आसानी से देखें।</p>
            </article>
            <article className="feature">
              <div className="feature-icon">⭐</div>
              <h3>वर्चुअल पॉइंट्स</h3>
              <p>फ्री वर्चुअल पॉइंट्स के साथ मनोरंजन वाला पॉइंट्स-आधारित अनुभव लें।</p>
            </article>
            <article className="feature">
              <div className="feature-icon">↻</div>
              <h3>नए अपडेट</h3>
              <p>ऐप को हमेशा लेटेस्ट उपलब्ध Android वर्शन पर अपडेट रखें।</p>
            </article>
          </div>
        </div>
      </section>

      {/* HOW */}
      <section className="how-section shell" id="how">
        <div className="section-heading">
          <p className="eyebrow">सिर्फ़ 3 कदम</p>
          <h2>
            ऐप कैसे <span className="gold-text">इंस्टॉल</span> करें
          </h2>
        </div>
        <div className="steps">
          <div className="step">
            <span className="step-no">१</span>
            <h3>APK डाउनलोड करें</h3>
            <p>ऊपर दिए गए डाउनलोड बटन पर टैप करके फ़ाइल सेव करें।</p>
          </div>
          <div className="step">
            <span className="step-no">२</span>
            <h3>इंस्टॉल की अनुमति दें</h3>
            <p>फ़ोन पूछे तो Settings में “इस स्रोत से इंस्टॉल करने की अनुमति” चालू करें।</p>
          </div>
          <div className="step">
            <span className="step-no">३</span>
            <h3>ऐप खोलें</h3>
            <p>इंस्टॉल होने के बाद ऐप खोलें और वर्चुअल पॉइंट्स के साथ शुरू करें।</p>
          </div>
        </div>
      </section>

      {/* NOTICE */}
      <section className="notice-section shell" id="safety">
        <div className="notice">
          <div className="notice-icon">ⓘ</div>
          <div>
            <h3>ज़रूरी सूचना (Points Notice)</h3>
            <ul>
              <li>इस ऐप में सिर्फ़ <b>फ्री वर्चुअल पॉइंट्स</b> हैं। इनकी कोई असली पैसे की कीमत नहीं है।</li>
              <li>पॉइंट्स को पैसे में बदला, बेचा या निकाला नहीं जा सकता।</li>
              <li>यह ऐप केवल <b>18 वर्ष या उससे अधिक</b> उम्र वालों के लिए है।</li>
              <li>कृपया ऐप सिर्फ़ इसी आधिकारिक पेज के डाउनलोड बटन से ही इंस्टॉल करें।</li>
            </ul>
          </div>
        </div>
      </section>

      {/* DOWNLOAD */}
      <section className="download-section shell">
        <div className="download-panel">
          <div>
            <p className="eyebrow">ऐप पाएँ</p>
            <h2>
              राज दरबार में
              <br />
              <span className="gold-text">प्रवेश करें?</span>
            </h2>
            <p>Android APK सीधे अपने फ़ोन में डाउनलोड करें।</p>
          </div>
     <a
  className="primary light-primary"
  href={APK_URL}
  download="rajdarbarmatka.apk"
  onClick={copyReferralCode}
>
            <span className="download-icon">↓</span>
            <span>
              APK डाउनलोड करें
              <strong>सीधा फ़ाइल डाउनलोड</strong>
            </span>
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer shell">
        <a className="brand" href="#home">
          <span className="brand-mark">रा</span>
          <span className="brand-text">
            Raj<span className="gold">Darbar</span>
            <small>राज दरबार • सन 2010 से</small>
          </span>
        </a>
        <span>© {new Date().getFullYear()} RajDarbar. सर्वाधिकार सुरक्षित।</span>
        <a href="#safety">ज़रूरी सूचना</a>
      </footer>
    </main>
  );
}