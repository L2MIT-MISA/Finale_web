import { useLang } from "../../i18n/LanguageContext";

export default function Download() {
  const { t } = useLang();
  const d = t.downloadSection;
  return (
    <section className="home-download" id="telecharger" aria-labelledby="home-download-title">
      <div className="home-container home-download__inner">
        <div className="home-download__copy">
          <p className="eyebrow">CONNECTÉO MOBILE</p>
          <h2 id="home-download-title">{d.title}</h2>
          <p>{d.text}</p>
          <ul>{d.tags.map(tag => <li key={tag}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>{tag}</li>)}</ul>
        </div>
        <div className="home-download__actions">
          <a href="#pages/Download" className="home-button home-button--light">{d.primary}<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 20h16" /></svg></a>
          <span>Android · iOS · HarmonyOS</span>
        </div>
      </div>
    </section>
  );
}
