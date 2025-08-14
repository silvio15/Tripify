import { useEffect } from "react";

/* UI */
const Header = () => {
  useEffect(() => {
    const header = document.getElementById("siteHeader");
    const hero = document.getElementById("hero");
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          header.classList.remove("solid");
        } else {
          header.classList.add("solid");
          header.classList.remove("glass");
        }
      },
      { threshold: 0.4 }
    );
    if (hero) obs.observe(hero);
    const onScroll = () => {
      if (header.classList.contains("solid")) return;
      const y = window.scrollY || document.documentElement.scrollTop;
      if (y > 10) header.classList.add("glass");
      else header.classList.remove("glass");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      obs.disconnect();
    };
  }, []);
  return (
    <header id="siteHeader" className="site-header">
      <div className="container">
        <nav>
          <a href="#/" className="brand" aria-label="Tripify početna">
            <svg
              className="brand-logo"
              viewBox="0 0 64 64"
              role="img"
              aria-label="Tripify logo"
            >
              <defs>
                <linearGradient id="g" x1="0" x2="1">
                  <stop offset="0" stopColor="#2e8b57" />
                  <stop offset="1" stopColor="#206c43" />
                </linearGradient>
              </defs>
              <circle cx="32" cy="32" r="30" fill="url(#g)" />
              <path
                d="M32 14c7 0 12 5 12 12 0 10-12 24-12 24S20 36 20 26c0-7 5-12 12-12z"
                fill="#fff"
                opacity=".9"
              />
              <circle cx="32" cy="26" r="5" fill="#2e8b57" />
            </svg>
            <span className="brand-text">Tripify</span>
          </a>
          <ul>
            <li>
              <a href="#/">Početna</a>
            </li>
            <li>
              <a href="#/ponuda">Ponuda</a>
            </li>
            <li>
              <a href="#/kontakt">Kontakt</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
