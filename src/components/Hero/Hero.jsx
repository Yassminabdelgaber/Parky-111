import { Link } from "react-router-dom";
import { useLang } from "../../i18n/LangContext.jsx";
import "./Hero.css";

export default function Hero() {
  const { t, isRTL } = useLang();
  const h = t.hero;

  return (
    <section className={`hero ${isRTL ? "hero--rtl" : "hero--ltr"}`} id="home">
      <div className="hero__image" aria-hidden="true" />
      <div className="hero__shade" aria-hidden="true" />
      <div className="hero__content">
        <div className="hero__eyebrow"><span className="hero__live-dot" />PARKY <i /> SMART PARKING EXPERIENCE</div>
        <h1>{h.titleA}<span>{h.titleB}</span></h1>
        <p>{h.text}</p>
        <div className="hero__cta">
          <Link to={{ pathname: "/", hash: "#download" }} className="btn btn--gold btn--lg">{h.primary}<span aria-hidden="true">↗</span></Link>
          <Link to={{ pathname: "/", hash: "#how" }} className="btn btn--glass btn--lg">{h.secondary}<span className="hero__cta-arrow" aria-hidden="true">⌄</span></Link>
        </div>
        <div className="hero__proof">
          <div className="hero__proof-item"><span className="hero__proof-icon">P</span><span><b>{h.chipFree || (isRTL ? "أماكن انتظار أذكى" : "Smarter parking")}</b><small>{isRTL ? "اختار مكانك بسهولة" : "Choose your spot with ease"}</small></span></div>
          <span className="hero__proof-divider" />
          <div className="hero__proof-item"><span className="hero__proof-icon hero__proof-icon--qr">⌗</span><span><b>{h.chipQr || (isRTL ? "دخول ذكي" : "Smart entry")}</b><small>{isRTL ? "تجربة رقمية أبسط" : "A simpler digital experience"}</small></span></div>
        </div>
      </div>
      <div className="hero__image-caption"><span />{isRTL ? "ركن أذكى. يوم أسهل." : "PARK SMARTER. LIVE EASIER."}</div>
      <a className="hero__scroll" href="#how" aria-label={h.scroll}><span />{isRTL ? "اكتشف التجربة" : "SCROLL TO EXPLORE"}</a>
    </section>
  );
}
