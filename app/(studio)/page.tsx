"use client";

import { Faq } from "@/components/Faq";
import { InquiryForm } from "@/components/InquiryForm";
import { useCopy } from "@/components/LanguageProvider";
import { Packages } from "@/components/Packages";
import { SiteHeader } from "@/components/SiteHeader";

export default function HomePage() {
  const copy = useCopy();

  return (
    <>
      <a className="skip" href="#main">
        {copy.skip}
      </a>
      <SiteHeader />
      <main id="main">
        <section className="hero" id="top">
          <div className="hero-copy-block">
            <p className="eyebrow">{copy.hero.eyebrow}</p>
            <h1>
              {copy.hero.titleLead}
              <br />
              <em>{copy.hero.titleEm}</em>
            </h1>
            <p className="hero-kicker">{copy.hero.kicker}</p>
            <p className="hero-copy">{copy.hero.body}</p>
            <p className="exclusivity">{copy.hero.exclusivity}</p>
            <div className="actions">
              <a className="btn dark" href="#inquire">
                {copy.hero.primaryCta}
              </a>
              <a className="btn ghost" href="#inquire">
                {copy.hero.secondaryCta}
              </a>
            </div>
          </div>
          <figure className="hero-machine">
            <img
              src="/images/after-the-beep-machine.jpg"
              alt={copy.hero.photoAlt}
              width={1152}
              height={864}
            />
            <figcaption>{copy.hero.photoCaption}</figcaption>
          </figure>
        </section>

        <section className="meet" id="phone">
          <figure className="meet-photo">
            <img
              src="/images/packages/tabletop.jpg"
              alt={copy.meet.photoAlt}
              width={1152}
              height={864}
            />
          </figure>
          <div className="meet-copy">
            <p className="eyebrow">{copy.meet.eyebrow}</p>
            <h2>
              {copy.meet.titleLead}
              <br />
              <em>{copy.meet.titleEm}</em>
            </h2>
            <p className="lede">{copy.meet.body}</p>
            <p className="steps-line">{copy.meet.stepsLine}</p>
            <ol className="steps meet-steps">
              {copy.meet.steps.map((step) => (
                <li key={step.n}>
                  <b>{step.n}</b>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="statement">
          <p className="eyebrow">{copy.statement.eyebrow}</p>
          <h2>
            {copy.statement.line1}
            <br />
            {copy.statement.line2}
          </h2>
          <p>{copy.statement.body}</p>
        </section>

        <div className="marquee" aria-hidden="true">
          <span>{copy.marquee}</span>
        </div>

        <section className="how" id="how">
          <div className="section-intro">
            <p className="eyebrow">{copy.how.eyebrow}</p>
            <h2>
              {copy.how.titleLead}
              <br />
              <em>{copy.how.titleEm}</em>
            </h2>
            <p className="lede">{copy.how.body}</p>
          </div>
          <ol className="steps">
            {copy.how.steps.map((step) => (
              <li key={step.n}>
                <b>{step.n}</b>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="experiences" id="experiences">
          <div className="section-intro">
            <p className="eyebrow">{copy.experiences.eyebrow}</p>
            <h2>
              {copy.experiences.titleLead}
              <br />
              <em>{copy.experiences.titleEm}</em>
            </h2>
          </div>
          <div className="cards">
            {copy.experiences.cards.map((card) => (
              <a href={card.href} key={card.n}>
                <span>{card.n}</span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <b>{card.cta}</b>
              </a>
            ))}
          </div>
        </section>

        <Packages />

        <section className="houyat-banner" id="wedding-guide">
          <div className="houyat-banner-copy">
            <p className="eyebrow">{copy.houyatBanner.eyebrow}</p>
            <h2>
              {copy.houyatBanner.titleLead}
              <br />
              <em>{copy.houyatBanner.titleEm}</em>
            </h2>
            <p className="lede">{copy.houyatBanner.body}</p>
            <div className="actions">
              <a className="btn dark" href="/houyat">
                {copy.houyatBanner.directoryCta}
              </a>
              <a className="btn ghost" href="/houyat/dates">
                {copy.houyatBanner.datesCta}
              </a>
            </div>
          </div>
        </section>

        <section className="brands" id="brands">
          <div className="split-copy">
            <p className="eyebrow">{copy.brands.eyebrow}</p>
            <h2>
              {copy.brands.titleLead}
              <br />
              <em>{copy.brands.titleEm}</em>
            </h2>
            <p className="lede">
              {copy.brands.bodyBefore}
              <em>{copy.brands.bodyEm}</em>
              {copy.brands.bodyAfter}
            </p>
            <ul className="brand-points">
              {copy.brands.points.map((point) => (
                <li key={point.title}>
                  <strong>{point.title}</strong> {point.body}
                </li>
              ))}
            </ul>
            <a className="btn light" href="#inquire">
              {copy.brands.cta}
            </a>
          </div>
          <aside className="aside-card cream-card">
            <p className="eyebrow">{copy.brands.cardEyebrow}</p>
            <h3>{copy.brands.cardTitle}</h3>
            <p>{copy.brands.cardBody}</p>
          </aside>
        </section>

        <section className="weddings" id="weddings">
          <div className="split-copy">
            <p className="eyebrow">{copy.weddings.eyebrow}</p>
            <h2>
              {copy.weddings.titleLead}
              <br />
              <em>{copy.weddings.titleEm}</em>
            </h2>
            <p className="zh-sub">{copy.weddings.sub}</p>
            <p className="lede">{copy.weddings.body}</p>
            <p className="perfect-for">{copy.weddings.perfect}</p>
            <div className="coverage">
              {copy.weddings.places.map((place) => (
                <span key={place}>{place}</span>
              ))}
            </div>
            <a className="btn dark" href="#inquire">
              {copy.weddings.cta}
            </a>
          </div>
          <aside className="aside-card ink-card">
            <p className="eyebrow">{copy.weddings.cardEyebrow}</p>
            <h3>{copy.weddings.cardTitle}</h3>
            <p>{copy.weddings.cardBody}</p>
          </aside>
        </section>

        <InquiryForm />
        <Faq />

        <section className="cta">
          <p className="eyebrow">{copy.closing.eyebrow}</p>
          <h2>
            {copy.closing.titleLead}
            <br />
            {copy.closing.titleEnd}
          </h2>
          <a className="btn light" href="#inquire">
            {copy.closing.cta}
          </a>
        </section>
      </main>

      <footer>
        <div>
          <img src="/logo-footer-wordmark.png" alt={copy.logoAlt} />
        </div>
        <div>
          <p>
            {copy.footer.line1}
            <br />
            {copy.footer.line2}
          </p>
          <p>{copy.footer.place}</p>
        </div>
        <div className="footer-links">
          <a href="#phone">{copy.footer.phone}</a>
          <a href="#how">{copy.footer.how}</a>
          <a href="#packages">{copy.footer.packages}</a>
          <a href="#brands">{copy.footer.brands}</a>
          <a href="#weddings">{copy.footer.weddings}</a>
          <a href="#inquire">{copy.footer.inquire}</a>
          <a className="footer-houyat" href="/houyat">
            {copy.footer.houyat}
          </a>
          <a className="footer-houyat" href="/houyat/dates">
            {copy.footer.houyatDates}
          </a>
        </div>
        <div>
          <p>{copy.footer.instagram}</p>
          <a href="https://www.instagram.com/afterthebeepstudio.ca" target="_blank" rel="noreferrer">
            @afterthebeepstudio.ca
          </a>
          <p className="footer-site">afterthebeepstudio.ca</p>
        </div>
      </footer>
    </>
  );
}
