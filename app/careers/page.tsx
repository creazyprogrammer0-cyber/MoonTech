import React from 'react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { InquirySection } from '@/components/SharedSections';

const AREAS = [
  {
    kicker: 'Area 01',
    icon: '/brand/careers/buildings.svg',
    title: 'Product planning & architecture',
    text: 'Turn a product brief into clear requirements, user flows and a thoughtful technical direction.',
    tags: ['Discovery', 'User flows', 'System planning'],
  },
  {
    kicker: 'Area 02',
    icon: '/brand/careers/frame.svg',
    title: 'Product & UI/UX design',
    text: 'Shape an intuitive journey and interface, from early exploration through a coherent design system.',
    tags: ['Research', 'UX flows', 'UI systems'],
  },
  {
    kicker: 'Area 03',
    icon: '/brand/careers/box.svg',
    title: 'Frontend development',
    text: 'Build responsive interfaces with clear states, reusable components and dependable interactions.',
    tags: ['Responsive UI', 'Components', 'Interaction'],
  },
  {
    kicker: 'Area 04',
    icon: '/brand/careers/profile-2user.svg',
    title: 'Backend, AI & quality',
    text: 'Connect product systems, build useful workflows and check the experience end to end.',
    tags: ['APIs', 'AI workflows', 'Quality'],
  },
];

export default function CareersPage() {
  return (
    <>
      <SiteHeader />

      <main id="main">
        <section
          className="sec collage-hero"
          aria-labelledby="collage-hero-title"
        >
          <div className="sec__inner">
            <div className="collage-hero__copy" data-reveal="true">
              <p className="collage-hero__eyebrow">
                Careers at MoonTech Studio
              </p>
              <h1 className="collage-hero__title" id="collage-hero-title">
                <span className="collage-hero__line">Bring your craft to</span>
                <em className="collage-hero__hl">useful digital products.</em>
              </h1>
              <p className="collage-hero__text">
                We work across product thinking, design and engineering. If you
                care about thoughtful digital products, tell us what you could
                bring to the studio.
              </p>
              <a className="btn btn--primary" href="#areas">
                <span>Explore opportunities</span>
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
              </a>
            </div>

            <div className="collage-hero__media" data-reveal="true">
              <figure className="pill pill--main">
                <img
                  src="/images/moontech_studio_reel_1795982378926.jpg"
                  width={1600}
                  height={1200}
                  alt="MoonTech team planning a product at the whiteboard"
                  loading="eager"
                  decoding="async"
                />
                <figcaption className="collage-hero__label">
                  <span className="collage-hero__label-kicker">
                    How we work
                  </span>
                  <strong>A shared product journey</strong>
                  <span>Product · design · engineering</span>
                </figcaption>
              </figure>

              <div className="collage-hero__side">
                <figure className="pill">
                  <img
                    src="/images/moontech_case_velox_1795982378080.jpg"
                    width={539}
                    height={808}
                    alt="Code on a monitor at a developer’s desk"
                    loading="eager"
                    decoding="async"
                  />
                </figure>
                <figure className="pill">
                  <img
                    src="/images/moontech_founder_portrait_1795982380916.jpg"
                    width={1023}
                    height={1537}
                    alt="Portrait of MoonTech’s founder"
                    loading="eager"
                    decoding="async"
                  />
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section
          className="sec cards cards--outlined sec--warm"
          aria-labelledby="careers-work-title"
        >
          <div className="sec__inner">
            <header className="sec-head" data-reveal="true">
              <p className="eyebrow">
                <span className="eyebrow__badge" aria-hidden="true">
                  <img
                    src="/brand/icon-badge.svg"
                    width={18}
                    height={18}
                    alt=""
                  />
                </span>
                The way we work
              </p>
              <h2 className="display" id="careers-work-title">
                <span className="display__line">
                  Good work happens between disciplines.
                </span>
                <em className="display__em">
                  Curiosity, context and care—carried through the work.
                </em>
              </h2>
              <div className="aside-text cards__lede">
                <p>
                  We stay close to the problem and to one another as a product
                  moves from early thinking into design, engineering and
                  quality.
                </p>
              </div>
            </header>

            <ul className="cards__grid">
              <li className="card" data-reveal="true">
                <p className="card__figure">01</p>
                <h3 className="card__title">Stay curious</h3>
                <p className="card__text">
                  Ask what the product needs and who it needs to work for.
                </p>
              </li>
              <li className="card" data-reveal="true">
                <p className="card__figure">02</p>
                <h3 className="card__title">Share the context</h3>
                <p className="card__text">
                  Keep design, engineering and quality connected so decisions
                  make sense across the product.
                </p>
              </li>
              <li className="card" data-reveal="true">
                <p className="card__figure">03</p>
                <h3 className="card__title">Care about the craft</h3>
                <p className="card__text">
                  Pay attention to the states, edge cases and details that make
                  software dependable.
                </p>
              </li>
            </ul>
          </div>
        </section>

        <section
          className="sec areas"
          id="areas"
          aria-labelledby="careers-areas-title"
        >
          <div className="sec__inner">
            <header className="sec-head sec-head--split" data-reveal="true">
              <div className="sec-head__main">
                <p className="eyebrow">
                  <span className="eyebrow__badge" aria-hidden="true">
                    <img
                      src="/brand/icon-badge.svg"
                      width={18}
                      height={18}
                      alt=""
                    />
                  </span>
                  Areas of interest
                </p>
                <h2 className="display" id="careers-areas-title">
                  <span className="display__line">
                    Where your craft could fit.
                  </span>
                  <em className="display__em">
                    Four disciplines, one connected product team.
                  </em>
                </h2>
              </div>
              <div className="aside-text">
                <p>
                  If your work aligns with one of these areas, share a note and
                  a link to what you’ve built.
                </p>
              </div>
            </header>

            <ul className="areas__grid">
              {AREAS.map((a) => (
                <li key={a.kicker} className="area" data-reveal="true">
                  <div className="area__top">
                    <p className="area__kicker">{a.kicker}</p>
                    <span className="area__icon" aria-hidden="true">
                      <img src={a.icon} width={36} height={36} alt="" />
                    </span>
                  </div>
                  <h3 className="area__title">{a.title}</h3>
                  <p className="area__text">{a.text}</p>
                  <p className="area__focus-label">Typical focus</p>
                  <ul className="area__tags">
                    {a.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <a className="btn btn--secondary" href="#contact">
                    <span>Share interest</span>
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
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <InquirySection full mode="careers" />
      </main>

      <SiteFooter />
    </>
  );
}
