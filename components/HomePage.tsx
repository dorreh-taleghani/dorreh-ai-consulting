import Image from "next/image";
import { site, type Content } from "@/lib/site";
import ChatWidget from "@/components/ChatWidget";

function Logo({ size = 40 }: { size?: number }) {
  return (
    <span className="logo" style={{ width: size, height: size, fontSize: size * 0.5 }} aria-hidden>
      D
    </span>
  );
}

export default function HomePage({ t }: { t: Content }) {
  const fa = t.lang === "fa";
  return (
    <>
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="brand">
            <Logo />
            <span className="brand-text">{t.brand}</span>
          </a>
          <nav className="links">
            <a href="#services">{t.nav.services}</a>
            <a href="#about">{t.nav.about}</a>
            <a href="#contact">{t.nav.contact}</a>
            <a href={t.switchHref} className="lang-switch" hrefLang={fa ? "en" : "fa"} lang={fa ? "en" : "fa"}>
              {t.switchLabel}
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <p className="eyebrow">{t.eyebrow}</p>
              <h1>{t.tagline}</h1>
              <p className="lead">{t.usp[0]} {t.usp[1]}</p>
              <div className="cta-row">
                <a href="#contact" className="btn btn-gold">{t.ctaPrimary}</a>
                <a href="#services" className="btn btn-ghost">{t.ctaSecondary}</a>
              </div>
            </div>
            <div className="hero-visual">
              <Image
                src="/images/clinic-front-desk.jpg"
                alt={t.heroImageAlt}
                width={1248}
                height={832}
                priority
                sizes="(max-width: 900px) 100vw, 520px"
                className="hero-photo"
              />
              <div className="hero-card tile">
                <p className="mini-label">{t.heroCard.label}</p>
                <ul className="flow">
                  {t.heroCard.flow.map((f) => (
                    <li key={f}><span className="dot" />{f}</li>
                  ))}
                </ul>
                <p className="tag-gold">{t.heroCard.tag}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2 className="h2">{t.problemsTitle}</h2>
            <p className="sub">{t.problemsSub}</p>
            <div className="grid4">
              {t.problems.map((p) => (
                <div key={p.title} className="tile pattern">
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="section alt">
          <div className="wrap">
            <h2 className="h2">{t.servicesTitle}</h2>
            <p className="sub">{t.mission}</p>
            <div className="grid2">
              {t.services.map((s, i) => (
                <div key={s.title} className="tile service">
                  <span className="big-num">{t.digits[i]}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <p className="out">{s.out}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <h2 className="h2">{t.stepsTitle}</h2>
            <p className="sub">{t.stepsSub}</p>
            <ol className="steps">
              {t.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="step-n">{t.digits[i]}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <span className="gold-bar" />
            <p className="quote">{t.keyMessages[0]}</p>
          </div>
        </section>

        <section id="about" className="section">
          <div className="wrap about">
            <div>
              <h2 className="h2">{t.aboutTitle}</h2>
              <p>{t.about.pitch}</p>
              <p>{t.about.positioning}</p>
              <ul className="chips">
                {t.about.facts.map((f) => <li key={f}>{f}</li>)}
              </ul>
            </div>
            <div className="tile values">
              <h3 className="small-h">{t.valuesTitle}</h3>
              {t.values.map((v) => (
                <div key={v.title} className="value">
                  <strong>{v.title}</strong>
                  <p>{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="wrap">
            <h2 className="h2">{t.beliefsTitle}</h2>
            <ol className="msgs">
              {t.keyMessages.slice(1).map((m) => <li key={m}>{m}</li>)}
            </ol>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="wrap contact tile">
            <div>
              <h2 className="h2">{t.contactTitle}</h2>
              <p>{t.contactText}</p>
              <p className="muted small">{t.location}</p>
            </div>
            <div className="contact-actions">
              <a className="btn btn-gold" href={`mailto:${site.email}?subject=${encodeURIComponent(t.emailSubject)}`}>{t.emailCta}</a>
              <a className="btn btn-ghost-dark" href={site.telegramBot} target="_blank" rel="noreferrer">{t.telegramCta}</a>
              <a className="btn btn-ghost-dark" href={site.linkedin} target="_blank" rel="noreferrer">{t.linkedinLabel}</a>
              <a className="btn btn-ghost-dark" href={site.instagram} target="_blank" rel="noreferrer">{t.instagramLabel}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span>© {new Date().getFullYear()} {t.brand}</span>
          <span>{t.footerNote}</span>
        </div>
      </footer>

      <ChatWidget t={t.chat} />
    </>
  );
}
