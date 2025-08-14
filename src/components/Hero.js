const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="overlay">
        <div className="container">
          <h1 className="fade-in" style={{ "--delay": ".05s" }}>
            Putuj radi puta, a ne radi cilja…
          </h1>
          <p className="fade-in" style={{ "--delay": ".2s" }}>
            Otkrij održive destinacije, lokalna iskustva i pametne pakete
            putovanja — planiranje bez stresa, uspomene s razlogom.
          </p>
          <div className="hero-cta fade-in" style={{ "--delay": ".35s" }}>
            <a href="#/ponuda" className="btn">
              Istraži ponudu
            </a>
            <a href="#/kontakt" className="btn ghost">
              Kontaktiraj nas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
