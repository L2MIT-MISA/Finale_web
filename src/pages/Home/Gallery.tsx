import { useLang } from "../../i18n/LanguageContext";
import { GALLERY_SLIDES } from "./galleryData";
import { searchFromHome } from "./navigation";

export default function Gallery() {
  const { t } = useLang();
  return (
    <section className="home-services home-container" id="galerie" aria-labelledby="home-services-title">
      <div className="home-section-head">
        <div>
          <p className="eyebrow">{t.home.servicesEyebrow}</p>
          <h2 id="home-services-title">{t.gallery.title}</h2>
          <p className="home-section-intro">{t.home.servicesIntro}</p>
        </div>
        <a className="home-text-link" href="#pages/Search">{t.home.allServices}<span aria-hidden="true">↗</span></a>
      </div>
      <div className="home-services__grid">
        {GALLERY_SLIDES.map((slide, index) => {
          const caption = t.gallery.slides[index] ?? slide;
          return (
            <button className="service-card" type="button" key={slide.id} onClick={() => searchFromHome(slide.query)}>
              <span className="service-card__image"><img src={slide.src} alt="" loading="lazy" /><span className="service-card__index" aria-hidden="true">0{index + 1}</span></span>
              <span className="service-card__body"><span className="service-card__title">{caption.title}<span className="service-card__arrow" aria-hidden="true">↗</span></span><span className="service-card__text">{caption.place}</span></span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
