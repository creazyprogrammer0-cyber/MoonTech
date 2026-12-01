import React from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import {
  FaqSection,
  InquirySection,
  TestimonialsSection,
} from '@/components/SharedSections';
import { SERVICES_DATA } from '@/lib/moontech-data';
import ThreeBackground from '@/components/ThreeBackground';

export default function ServicesPage() {
  return (
    <>
      <SiteHeader darkHero />

      <main id="main">
        <section
          className="dark-hero is-gl"
          aria-labelledby="dark-hero-title"
          data-nav-theme="dark"
        >
          <img
            src="/brand/compare-bg.webp"
            width={1024}
            height={547}
            alt=""
            loading="eager"
            decoding="async"
            className="dark-hero__bg"
          />
          <ThreeBackground variant="dark" />
          <img
            src="/brand/orbit-web.webp"
            width={1874}
            height={1874}
            alt=""
            loading="eager"
            decoding="async"
            className="dark-hero__visual"
          />

          <div className="dark-hero__inner">
            <div className="dark-hero__copy" data-reveal="true">
              <p className="dark-hero__eyebrow">
                Our services / Strategy · Design · Engineering
              </p>
              <h1 className="dark-hero__title" id="dark-hero-title">
                Everything your next product needs.{' '}
                <em className="dark-hero__hl">One connected team.</em>
              </h1>
              <p className="dark-hero__text">
                From the first product decision to the next release, we bring
                strategy, design and engineering together to build useful
                digital experiences.
              </p>
              <div className="dark-hero__ctas">
                <a className="btn btn--primary" href="#contact">
                  <span>Start a project</span>
                  <svg
                    className="btn__icon"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M6.667 1.667v2.5M13.333 1.667v2.5M2.917 7.575h14.166M17.5 7.083v7.084c0 2.5-1.25 4.166-4.167 4.166H6.667c-2.917 0-4.167-1.666-4.167-4.166V7.083c0-2.5 1.25-4.166 4.167-4.166h6.666c2.917 0 4.167 1.666 4.167 4.166Z"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeMiterlimit="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M13.08 11.417h.007M13.08 13.917h.007M9.996 11.417h.008M9.996 13.917h.008M6.912 11.417h.008M6.912 13.917h.008"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
                <Link className="btn btn--outline-light" href="/work">
                  <span>Explore Our Works</span>
                  <svg
                    className="btn__icon"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 14 14 6M7.5 6H14v6.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="sec svc-list" aria-label="Our services">
          <div className="sec__inner">
            <header className="svc-list__head" data-reveal="true">
              <p className="eyebrow">
                <span className="eyebrow__badge" aria-hidden="true">
                  <img
                    src="/brand/icon-badge.svg"
                    width={18}
                    height={18}
                    alt=""
                  />
                </span>
                <span>
                  <span className="svc-list__eyebrow-line">
                    Seven disciplines.
                  </span>
                  <span className="svc-list__eyebrow-line">
                    One delivery team.
                  </span>
                </span>
              </p>
              <p className="svc-list__intro">
                Bring us an idea, an existing product or a complex challenge.
                We’ll help define the right next step.
              </p>
            </header>

            <div className="svc-list__rows">
              {SERVICES_DATA.map((svc, sIdx) => (
                <article
                  key={svc.slug}
                  className="svc-row"
                  aria-labelledby={`svc-${sIdx + 1}`}
                  data-reveal="true"
                >
                  <figure className="svc-row__media">
                    <img
                      src={svc.heroImg}
                      width={1600}
                      height={1200}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>

                  <div className="svc-row__body">
                    <p className="svc-row__kicker">
                      <span className="eyebrow__badge" aria-hidden="true">
                        <img
                          src="/brand/icon-badge.svg"
                          width={18}
                          height={18}
                          alt=""
                        />
                      </span>
                      {svc.eyebrow}
                    </p>

                    <h3 className="svc-row__title" id={`svc-${sIdx + 1}`}>
                      {svc.titleBefore}
                      <em>{svc.titleAccent}</em>
                      {svc.titleAfter}
                    </h3>

                    <p className="svc-row__summary">{svc.lead}</p>

                    <div className="svc-row__list">
                      {svc.accordionItems.map((item, idx) => (
                        <details
                          key={idx}
                          className="svc-item"
                          open={idx === 0}
                        >
                          <summary>
                            <span className="svc-item__num">0{idx + 1}</span>
                            <img
                              className="svc-item__mark"
                              src="/brand/icon-diamond.svg"
                              width={12}
                              height={12}
                              alt=""
                            />
                            <span className="svc-item__title">
                              {item.title}
                            </span>
                          </summary>
                          <p className="svc-item__text">{item.body}</p>
                        </details>
                      ))}
                    </div>

                    <p className="svc-row__tagline">{svc.highlightQuote}</p>

                    <Link
                      className="btn btn--signal"
                      href={`/services/${svc.slug}`}
                      aria-label={`Explore This Service: ${svc.title}`}
                    >
                      <span>Explore This Service</span>
                      <svg
                        className="btn__icon"
                        viewBox="0 0 20 20"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M6 14 14 6M7.5 6H14v6.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <FaqSection />
        <InquirySection />
        <TestimonialsSection />
      </main>

      <SiteFooter />
    </>
  );
}
