import { useState } from "react";
import heroPoster from "../assets/img/hero-poster.webp";
import heroVideo from "../assets/video/hero.mp4";

function Hero() {
  const [showVideo] = useState(
    () =>
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !window.matchMedia("(max-width: 768px)").matches,
  );

  return (
    <section id="home" className="hero" data-header-color="dark">
      {showVideo ? (
        <video
          className="hero__video"
          autoPlay
          muted
          loop
          playsInline
          poster={heroPoster}
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
      ) : (
        <img className="hero__video" src={heroPoster} alt="" />
      )}
      <div className="hero__overlay" />
      <div className="hero__content">
        <h1>
          Abitare il futuro,
          <br />
          partendo dalle radici.
        </h1>
        <p>
          Architettura naturale, precisione costruttiva
          <br />e nuovi modi di abitare.
        </p>

        <a className="hero__cta" href="#manifesto">
          Esplora Radici <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

export default Hero;
