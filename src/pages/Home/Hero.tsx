import { useState, type FormEvent } from "react";
import { useLang } from "../../i18n/LanguageContext";
import { HERO_BACKGROUND } from "./galleryData";
import { searchFromHome } from "./navigation";

export default function Hero() {
  const [query, setQuery] = useState("");
  const { t } = useLang();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (query.trim()) searchFromHome(query.trim());
  }

  return (
    <section className="hero" id="accueil" aria-labelledby="home-title">
      <img className="hero__image" src={HERO_BACKGROUND} alt="" fetchPriority="high" />
      <div className="hero__shade" aria-hidden="true" />
      <div className="home-container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow"><span aria-hidden="true" />{t.home.eyebrow}</p>
          <h1 id="home-title">{t.home.title}<br /><span>{t.home.titleAccent}</span></h1>
          <p className="hero__lead">{t.home.lead}</p>
          <form className="hero-search" role="search" onSubmit={handleSubmit}>
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4.5 4.5" />
            </svg>
            <input id="home-query" type="search" placeholder={t.hero.searchPlaceholder} aria-label={t.hero.searchLabel} value={query} onChange={event => setQuery(event.target.value)} autoComplete="off" />
            <button type="submit" disabled={!query.trim()} aria-label={t.hero.searchSubmit}>
              <span>{t.hero.searchSubmit}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
            </button>
          </form>
          <div className="hero__suggestions">
            <span>{t.home.popular}</span>
            {t.home.examples.map(example => <button key={example.query} type="button" onClick={() => searchFromHome(example.query)}>{example.label}</button>)}
          </div>
        </div>
        <span className="hero__location">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
          Antananarivo, {t.home.territory}
        </span>
      </div>
    </section>
  );
}
