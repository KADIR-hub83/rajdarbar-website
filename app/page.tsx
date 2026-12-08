const APK_URL = 'https://github.com/KADIR-hub83/RajDarbar-Android-APK/releases/download/v1.0.1/RAJDARBARMatka.apk';

export default function Home() {
  return (
    <main>
      <header className="nav shell">
        <a className="brand" href="#home" aria-label="RajDarbar home"><span className="brand-mark">R</span><span>Raj<span className="gold">Darbar</span><small>MATKA APP</small></span></a>
        <nav><a href="#features">Features</a><a href="#download">Download</a><a href="#safety">Points notice</a></nav>
        <a className="nav-download" href={APK_URL}>Download APK <span>↗</span></a>
      </header>

      <section className="hero shell" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="dot"/> RAJDARBAR ANDROID APP</div>
          <h1>Your RajDarbar.<br/><span>Right in your pocket.</span></h1>
          <p className="lead">A clean, easy-to-use app experience with games, charts and free virtual points—all in one place.</p>
          <div className="actions" id="download"><a className="primary" href={APK_URL} download="rajdarbarmatka.apk"><span className="download-icon">↓</span><span>Download for Android<strong>APK file · Android</strong></span></a><a className="secondary" href="#features">Explore app <span>→</span></a></div>
          <p className="version"><span className="status-dot"/> Android APK available · Direct download</p>
        </div>
        <div className="hero-art" aria-label="RajDarbar app decorative illustration">
          <div className="halo"/><div className="app-card"><div className="app-top"><span className="mini-mark">R</span><span className="menu-dots">•••</span></div><p className="app-label">WELCOME TO</p><h2>Raj<span>Darbar</span></h2><div className="gold-line"/><div className="app-stat"><span>VIRTUAL POINTS</span><strong>••••</strong></div><div className="app-bottom"><span>Games & charts</span><span className="arrow-round">↗</span></div></div>
          <div className="floating-chip chip-one"><span>✦</span> Simple experience</div><div className="floating-chip chip-two"><span className="tiny-gold">●</span> Android app</div>
        </div>
      </section>

      <section className="feature-section" id="features"><div className="shell"><div className="section-heading"><p className="eyebrow">MADE FOR YOUR PHONE</p><h2>Everything in one <span>place.</span></h2><p>Designed to keep the app experience straightforward and accessible.</p></div><div className="features-grid"><article className="feature"><div className="feature-icon">▦</div><h3>Games & charts</h3><p>Browse app sections through a clear, mobile-friendly interface.</p></article><article className="feature"><div className="feature-icon">◈</div><h3>Virtual points</h3><p>Explore a points-based experience with free virtual points.</p></article><article className="feature"><div className="feature-icon">↻</div><h3>App updates</h3><p>Keep your app up to date with the latest available Android release.</p></article></div></div></section>

      <section className="download-section shell"><div className="download-panel"><div><p className="eyebrow">GET THE APP</p><h2>Ready to enter<br/><span>RajDarbar?</span></h2><p>Download the Android APK directly to your device.</p></div><a className="primary light-primary" href={APK_URL} download="rajdarbarmatka.apk"><span className="download-icon">↓</span><span>Download APK<strong>Direct file download</strong></span></a></div></section>

 

      <footer className="footer shell"><a className="brand" href="#home"><span className="brand-mark">R</span><span>Raj<span className="gold">Darbar</span><small>MATKA APP</small></span></a><span>© {new Date().getFullYear()} RajDarbar. All rights reserved.</span><a href="#safety">Points notice</a></footer>
    </main>
  );
}
