import React from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { InquirySection } from '@/components/SharedSections';
import { SERVICES_DATA } from '@/lib/moontech-data';

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIdx = SERVICES_DATA.findIndex((s) => s.slug === slug);
  const svc =
    currentIdx >= 0 ? SERVICES_DATA[currentIdx] : SERVICES_DATA[0];
  const nextSvc =
    SERVICES_DATA[(currentIdx >= 0 ? currentIdx + 1 : 1) % SERVICES_DATA.length];

  return (
    <>
      <SiteHeader darkHero />

      <main id="main">
        <section
          className="svc-hero"
          aria-labelledby="svc-hero-title"
          data-nav-theme="dark"
        >
          <img
            src={svc.heroImg}
            width={736}
            height={414}
            alt=""
            loading="eager"
            className="svc-hero__bg"
          />
          <div className="svc-hero__inner">
            <div className="svc-hero__copy" data-reveal="true">
              <p className="svc-hero__eyebrow">{svc.eyebrow}</p>
              <h1 className="svc-hero__title" id="svc-hero-title">
                {svc.title}
              </h1>
              <p className="svc-hero__text">{svc.lead}</p>
              <p className="svc-hero__hl">
                <em>{svc.highlightQuote}</em>
              </p>
            </div>
            <a className="btn btn--primary" href="#contact">
              <span>Discuss your project</span>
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
        </section>

        <section
          className="sec svc-sec"
          aria-labelledby="svc-deliver-title"
        >
          <div className="sec__inner">
            <h2 className="display" id="svc-deliver-title">
              <span className="display__line">What we deliver.</span>
              <em className="display__em">Built around your product.</em>
            </h2>

            <ul className="svc-deliver">
              {svc.deliverables.map((d, idx) => (
                <li key={idx} className="svc-block" data-reveal="true">
                  <img
                    className="svc-block__icon"
                    src="/brand/icon-tick-dark.svg"
                    width={24}
                    height={24}
                    alt=""
                  />
                  <h3 className="svc-block__title">{d.title}</h3>
                  <p className="svc-block__text">{d.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className="sec svc-sec svc-sec--tint"
          aria-labelledby="svc-process-title"
        >
          <div className="sec__inner">
            <h2 className="display" id="svc-process-title">
              <span className="display__line">A clear process.</span>
              <em className="display__em">One team, start to finish.</em>
            </h2>

            <ol className="svc-steps">
              {svc.processSteps.map((step, idx) => (
                <li key={idx} className="svc-step" data-reveal="true">
                  <span className="svc-step__num" aria-hidden="true">
                    0{idx + 1}
                  </span>
                  <div className="svc-block">
                    <h3 className="svc-block__title">{step.title}</h3>
                    <p className="svc-block__text">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="sec svc-sec"
          aria-labelledby="svc-questions-title"
        >
          <div className="sec__inner">
            <h2 className="display" id="svc-questions-title">
              <span className="display__line">Before we start.</span>
              <em className="display__em">A few useful answers.</em>
            </h2>

            <dl className="svc-questions">
              {svc.questions.map((q, idx) => (
                <div key={idx} className="svc-block" data-reveal="true">
                  <dt className="svc-block__title">{q.title}</dt>
                  <dd className="svc-block__text">{q.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <InquirySection />

        <section className="sec svc-next" aria-labelledby="svc-next-title">
          <img
            src="/brand/services-next-bg.webp"
            width={1920}
            height={484}
            alt=""
            loading="lazy"
            className="svc-next__bg"
          />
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
                Next discipline / {nextSvc.num}
              </p>
              <h2 className="display" id="svc-next-title">
                <span className="display__line">{nextSvc.homeTitle}</span>
              </h2>
            </header>
            <Link
              className="btn btn--primary"
              href={`/services/${nextSvc.slug}`}
            >
              <span>Explore {nextSvc.homeTitle}</span>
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
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
