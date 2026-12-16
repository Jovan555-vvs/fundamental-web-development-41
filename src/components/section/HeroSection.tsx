import React from "react";

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-container">
        {/* Layout untuk gambar orang */}
        <div className="hero-media">
          <img src="" alt="Foto profil di bagian hero" className="hero-image" />
        </div>

        {/* Layout untuk judul/konten hero */}
        <div className="hero-content">
          <span className="hero-badge">HELLO!</span>
          <h1 className="hero-title">I&apos;m Jack Norton, a web Designer</h1>
          <p className="hero-credit">
            IMAGE FROM <a href="#credit">FREEPIK</a>
          </p>
          <a href="#profile" className="btn btn-dark">
            READ MORE
          </a>
        </div>
      </div>
    </section>
  );
}
