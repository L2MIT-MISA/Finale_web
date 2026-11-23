import "./Footer.css";
import { useLang } from "../../i18n/LanguageContext";
import { memoriserLaPageActuelle } from "../../services/auth";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="home-footer">
      <div className="home-container">
        <div className="home-footer__grid">
          <div className="home-footer__brand">
            <a href="#pages/Home" className="home-brand" aria-label={t.footer.backToTop} onClick={event => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}><svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="6" fill="currentColor" /><path d="M10 16h12M16 10v12" stroke="#fff" strokeWidth="2" /></svg>Connectéo<span>.</span></a>
            <p>{t.home.footerDescription}</p>
          </div>
          <nav aria-label={t.footer.secondaryNav}>
            <h3>{t.home.navigation}</h3>
            <a href="#pages/Search">{t.nav.map}</a>
            <a href="#pages/Download">{t.footer.download}</a>
            <a href="#pages/About">{t.footer.about}</a>
            <a href="#pages/Auth" onClick={memoriserLaPageActuelle}>{t.footer.connect}</a>
          </nav>
          <nav aria-label={t.home.legal}>
            <h3>{t.home.legal}</h3>
            <a href="#pages/Confidentialite">{t.footer.privacy}</a>
            <a href="#pages/ConditionsUtilisation">{t.footer.terms}</a>
            <a href="#pages/SuppressionDonnees">{t.footer.deletion}</a>
          </nav>
        </div>
        <div className="home-footer__bottom"><span>© {new Date().getFullYear()} Connectéo</span><span>{t.footer.note}</span><span>{t.home.territory}</span></div>
      </div>
    </footer>
  );
}
