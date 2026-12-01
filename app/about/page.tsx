import React from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export default function AboutPage() {
  return (
    <>
      <SiteHeader />

      <main id="main">
        <section className="sec intro" aria-labelledby="intro-title">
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
                  About MoonTech Studio
                </p>
                <h1 className="display" id="intro-title">
                  <span className="display__line">
                    We design &amp; build digital
                  </span>
                  <em className="display__em">products people want to use.</em>
                </h1>
              </div>
              <div className="aside-text intro__text">
                <p>
                  We build operations software for companies that have outgrown
                  spreadsheets: dashboards, client portals and workflow
                  platforms. Strategy, design and engineering under one roof,
                  with no handover between agencies and no guessing what ships
                  next.
                </p>
              </div>
            </header>
            <figure className="intro__media" data-reveal="true">
              <img
                src="/images/moontech_studio_reel_1795982378926.jpg"
                width={1600}
                height={1200}
                alt="MoonTech team planning a product at the whiteboard"
                loading="eager"
                decoding="async"
              />
            </figure>
          </div>
        </section>

        <section
          className="sec story story--stack sec--white"
          aria-labelledby="about-believe-title"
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
                  What we believe
                </p>
                <h2 className="display" id="about-believe-title">
                  Good products feel simple to use—{' '}
                  <em className="display__em">and thoughtful underneath.</em>
                </h2>
              </div>
              <div className="aside-text">
                <p>
                  That starts with understanding people, not rushing to screens.
                </p>
                <p>
                  We design web and mobile experiences around user needs, with a
                  visual system your product can grow with.
                </p>
              </div>
            </header>

            <div className="story__media" data-reveal="true">
              <div className="story__col">
                <figure className="story__img">
                  <img
                    src="/images/moontech_case_lumina_1795982374953.jpg"
                    width={1199}
                    height={800}
                    alt="Call workspace interface"
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <figure className="story__img">
                  <img
                    src="/images/moontech_case_apex_1795982377285.jpg"
                    width={1118}
                    height={1034}
                    alt="Recruitment platform interface"
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: '50% 30%' }}
                  />
                </figure>
              </div>
              <figure className="story__img story__img--tall">
                <img
                  src="/images/moontech_studio_reel_1795982378926.jpg"
                  width={1600}
                  height={1200}
                  alt="MoonTech team planning a product"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </div>
          </div>
        </section>

        <section
          className="sec story story--pair sec--warm"
          aria-labelledby="about-collab-title"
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
                  How we work
                </p>
                <h2 className="display" id="about-collab-title">
                  Close collaboration,{' '}
                  <em className="display__em">all the way through.</em>
                </h2>
              </div>
              <div className="aside-text">
                <p>
                  Keep product intent visible as work moves from early questions
                  into design, engineering and quality.
                </p>
                <p>
                  Bring us an idea, an existing product or a complex challenge.
                  We’ll help define the right next step.
                </p>
              </div>
            </header>

            <div className="story__media" data-reveal="true">
              <figure className="story__img">
                <img
                  src="/images/moontech_case_velox_1795982378080.jpg"
                  width={1200}
                  height={800}
                  alt="Product team reviewing work together"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <figure className="story__img">
                <img
                  src="/images/moontech_founder_portrait_1795982380916.jpg"
                  width={1023}
                  height={1537}
                  alt="Portrait of MoonTech’s founder"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </div>
          </div>
        </section>

        <section
          className="sec cards cards--figures sec--white"
          aria-labelledby="about-figures-title"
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
                  Six disciplines. One delivery team.
                </p>
                <h2 className="display" id="about-figures-title">
                  <span className="display__line">Six disciplines.</span>
                  <em className="display__em">One delivery team.</em>
                </h2>
              </div>
              <div className="aside-text">
                <p>
                  From the first product decision to the next release, we bring
                  strategy, design and engineering together to build useful
                  digital experiences.
                </p>
              </div>
            </header>

            <ul className="cards__grid">
              <li className="card" data-reveal="true">
                <p className="card__figure">40+</p>
                <h3 className="card__title">Product teams worldwide</h3>
                <p className="card__text">
                  A proven product partner for teams around the world.
                </p>
              </li>
              <li className="card" data-reveal="true">
                <p className="card__figure">06</p>
                <h3 className="card__title">Disciplines. One delivery team.</h3>
                <p className="card__text">
                  Strategy, design, engineering, quality, deployment and
                  support.
                </p>
              </li>
              <li className="card" data-reveal="true">
                <p className="card__figure">Week 01</p>
                <h3 className="card__title">Senior people from day one.</h3>
                <p className="card__text">
                  Senior designers and engineers sit on your product from week
                  one.
                </p>
              </li>
              <li className="card" data-reveal="true">
                <p className="card__figure">No handoff</p>
                <h3 className="card__title">One connected delivery path.</h3>
                <p className="card__text">
                  No handover between agencies. Clear decisions from strategy to
                  build.
                </p>
              </li>
            </ul>
          </div>
        </section>

        <section
          className="sec story story--person sec--warm"
          aria-labelledby="about-founder-title"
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
                  Direct human partnership
                </p>
                <h2 className="display" id="about-founder-title">
                  A real conversation behind{' '}
                  <em className="display__em">every product decision.</em>
                </h2>
              </div>
              <div className="aside-text">
                <p>
                  Arif Mahmud, CEO &amp; Founder, is part of the conversations
                  where product direction takes shape. Clear questions and
                  shared decisions help connect an idea to the work that
                  follows.
                </p>
                <p>Product context · Shared decisions · Clear next steps</p>
              </div>
            </header>

            <div className="story__media" data-reveal="true">
              <figure className="story__img story__img--wide">
                <img
                  src="/images/moontech_studio_reel_1795982378926.jpg"
                  width={1600}
                  height={1200}
                  alt="MoonTech team planning a product at the whiteboard"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <figure className="person">
                <div className="person__photo">
                  <img
                    src="/images/moontech_founder_portrait_1795982380916.jpg"
                    width={1023}
                    height={1537}
                    alt="Arif Mahmud"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <figcaption className="person__caption">
                  <strong>Arif Mahmud</strong>
                  <span>CEO &amp; Founder</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section
          className="sec cards cards--numbered sec--white"
          aria-labelledby="about-values-title"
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
                  Core values
                </p>
                <h2 className="display" id="about-values-title">
                  <span className="display__line">Principles behind every</span>
                  <em className="display__em">product we shape.</em>
                </h2>
              </div>
              <div className="aside-text">
                <p>
                  We keep people in view, connect decisions to context, and
                  build with the next step in mind.
                </p>
              </div>
            </header>

            <ul className="cards__grid">
              <li className="card" data-reveal="true">
                <p className="card__figure">01</p>
                <h3 className="card__title">Start with people</h3>
                <p className="card__text">
                  Understand the need before deciding what to build.
                </p>
              </li>
              <li className="card" data-reveal="true">
                <p className="card__figure">02</p>
                <h3 className="card__title">Keep the context close</h3>
                <p className="card__text">
                  Connect design and engineering decisions as the product takes
                  shape.
                </p>
              </li>
              <li className="card" data-reveal="true">
                <p className="card__figure">03</p>
                <h3 className="card__title">Care beyond launch</h3>
                <p className="card__text">
                  Build with quality and the next product step in mind.
                </p>
              </li>
            </ul>
          </div>
        </section>

        <section className="sec band" aria-labelledby="about-band-title">
          <img
            className="band__bg"
            src="/brand/services-next-bg.webp"
            width={736}
            height={414}
            alt=""
            loading="lazy"
          />
          <div className="sec__inner">
            <div className="band__head" data-reveal="true">
              <p className="eyebrow">
                <span className="eyebrow__badge" aria-hidden="true">
                  <img
                    src="/brand/icon-badge.svg"
                    width={18}
                    height={18}
                    alt=""
                  />
                </span>
                Let’s build what’s next
              </p>
              <h2 className="display" id="about-band-title">
                <span className="display__line">
                  Let’s turn your next idea into
                </span>
                <em className="display__em">a product people can use.</em>
              </h2>
            </div>

            <div className="band__contact" data-reveal="true">
              <a className="band__email" href="mailto:hello@moontech.studio">
                hello@moontech.studio
              </a>
              <Link className="btn btn--primary" href="/contact">
                <span>Start a project</span>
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
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
