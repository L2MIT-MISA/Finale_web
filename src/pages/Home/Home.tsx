import { useEffect } from "react";
import { useLang } from "../../i18n/LanguageContext";
import Hero from "./Hero";
import Gallery from "./Gallery";
import Steps, { type Step } from "./Steps";
import Download from "./Download";
import Footer from "./Footer";
import { searchFromHome } from "./navigation";
import "./Home.css";

const shortcutQueries = ["Trouver une pharmacie à Antananarivo", "Préparer un itinéraire à Madagascar", "Couverture réseau à Madagascar", "Trouver un commissariat à Antananarivo"];
const shortcutPaths = ["M12 3v18M3 12h18", "M3 6h18M3 12h12M3 18h6m8-3 4 3-4 3", "M3 9a14 14 0 0 1 18 0M6 13a9 9 0 0 1 12 0M9 17a4 4 0 0 1 6 0M12 21h.01", "M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Zm-4 9 3 3 5-6"];

export default function Home() {
  const { t } = useLang();

  useEffect(() => {
    try {
      const target = sessionStorage.getItem("connecteo-scroll");
      if (target) {
        sessionStorage.removeItem("connecteo-scroll");
        const timer = window.setTimeout(() => document.getElementById(target)?.scrollIntoView(), 60);
        return () => window.clearTimeout(timer);
      }
    } catch { /* Stockage indisponible. */ }
  }, []);

  function pickStep(step: Step) {
    if (step.target) document.getElementById(step.target)?.scrollIntoView({ behavior: "smooth" });
    else if (step.example) searchFromHome(step.example);
  }

  return (
    <div id="page-accueil">
      <main>
        <Hero />
        <nav className="home-shortcuts" aria-label={t.home.allServices}>
          <div className="home-container home-shortcuts__inner">
            {t.home.shortcuts.map((label, index) => (
              <button key={label} type="button" onClick={() => searchFromHome(shortcutQueries[index])}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={shortcutPaths[index]} /></svg>
                <span>{label}</span>
                <span className="home-shortcuts__arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        </nav>
        <Gallery />
        <section className="home-feature" aria-labelledby="home-feature-title">
          <div className="home-container home-feature__grid">
            <div className="home-feature__media"><img src="/images/hero.jpg" alt="Route à Madagascar" loading="lazy" /><span>{t.home.territory}</span></div>
            <div className="home-feature__copy">
              <p className="eyebrow">{t.home.featureEyebrow}</p>
              <h2 id="home-feature-title">{t.home.featureTitle}</h2>
              <p>{t.home.featureText}</p>
              <ul>{t.home.featureFacts.map(fact => <li key={fact}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>{fact}</li>)}</ul>
              <a className="home-text-link" href="#pages/About">{t.home.featureAction}<span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>
        <section className="home-workflow home-container" aria-labelledby="home-steps-title">
          <p className="eyebrow">{t.steps.label}</p>
          <h2 id="home-steps-title">{t.home.stepsTitle}</h2>
          <Steps onPick={pickStep} />
        </section>
        <Download />
      </main>
      <Footer />
    </div>
  );
}
