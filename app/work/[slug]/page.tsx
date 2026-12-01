import React from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import {
  InquirySection,
  TestimonialsSection,
} from '@/components/SharedSections';
import { CASE_STUDIES } from '@/lib/moontech-data';

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study =
    CASE_STUDIES.find((c) => c.slug === slug) || CASE_STUDIES[0];

  return (
    <>
      <SiteHeader />

      <main id="main">
        <article
          className="study"
          style={{ '--case-bg': study.caseBg } as React.CSSProperties}
        >
          <header className="study__hero">
            <div className="study__inner">
              <nav className="study__crumbs" aria-label="Breadcrumb">
                <Link className="study__back" href="/work">
                  <img
                    src="/brand/icon-back.svg"
                    width={42}
                    height={42}
                    alt=""
                  />
                  <span>All Works</span>
                </Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{study.projectNum}</span>
              </nav>

              <figure className="study__cover">
                <img
                  src={study.coverImg}
                  width={2400}
                  height={1500}
                  alt={study.client}
                  loading="eager"
                />
              </figure>

              <div className="study__facts">
                <dl className="study__meta">
                  <div>
                    <dt>Duration</dt>
                    <dd>{study.duration}</dd>
                  </div>
                  <div>
                    <dt>Client</dt>
                    <dd>{study.client}</dd>
                  </div>
                </dl>

                <ul className="study__tags">
                  {study.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>

              <div className="study__intro">
                <h1 className="study__title">
                  {study.titlePrefix}{' '}
                  <span className="study__title-accent">
                    {study.titleAccent}
                  </span>
                </h1>
                <p className="study__summary">{study.summary}</p>
              </div>
            </div>
          </header>

          <div className="study__inner">
            <div className="study__body">
              <div className="payload-richtext">
                <h2>About the project</h2>
                {study.aboutParagraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                <p>
                  <strong>Our role:</strong> {study.ourRole}
                </p>

                <h2>The problem</h2>
                <ul className="list-bullet">
                  {study.problems.map((prob, idx) => (
                    <li key={idx}>
                      <strong>{prob.bold}</strong> {prob.text}
                    </li>
                  ))}
                </ul>

                <h2>The solution</h2>
                {study.solutionGroups.map((grp, idx) => (
                  <React.Fragment key={idx}>
                    <p>
                      <strong>{grp.heading}</strong>
                    </p>
                    <ul className="list-bullet">
                      {grp.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  </React.Fragment>
                ))}

                <h2>Under the hood</h2>
                <ul className="list-bullet">
                  {study.underTheHood.map((item, idx) => (
                    <li key={idx}>
                      <strong>{item.bold}</strong> {item.text}
                    </li>
                  ))}
                </ul>

                <h2>Where it stands</h2>
                <p>{study.whereItStands}</p>
                <blockquote>
                  “Every screen exists to make daily operations faster, clearer,
                  and impossible to drop on the floor.” — MoonTech Studio
                </blockquote>
              </div>
            </div>

            <div className="study__gallery">
              {study.galleryImgs.map((g, idx) => (
                <figure key={idx}>
                  <img
                    src={g.src}
                    width={2400}
                    height={1566}
                    alt={g.caption}
                    loading="lazy"
                  />
                </figure>
              ))}
            </div>

            <div className="study__cta">
              <p>Building something similarly complex?</p>
              <a className="btn btn--primary" href="#contact">
                <span>Discuss Your Project</span>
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
          </div>
        </article>

        <section
          className="sec study__related"
          aria-labelledby="related-work-title"
        >
          <div className="sec__inner">
            <div className="study__related-head" data-reveal="true">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow__badge" aria-hidden="true">
                    <img
                      src="/brand/icon-badge.svg"
                      width={18}
                      height={18}
                      alt=""
                    />
                  </span>
                  More Selected Work
                </p>
                <h2 className="display" id="related-work-title">
                  <span className="display__line">Explore Other</span>
                  <em className="display__em">Case Studies.</em>
                </h2>
              </div>
              <Link className="btn btn--secondary" href="/work">
                <span>View All Works</span>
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

            <div className="study__related-grid">
              {CASE_STUDIES.map((cs) => (
                <Link
                  key={cs.slug}
                  className="wcard"
                  href={`/work/${cs.slug}`}
                  data-reveal="true"
                >
                  <figure className="wcard__media">
                    <img
                      src={cs.coverImg}
                      width={2400}
                      height={1500}
                      alt={cs.client}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                  <div className="wcard__body">
                    <h3 className="wcard__title">
                      {cs.titlePrefix}
                      <em className="wcard__accent">{cs.titleAccent}</em>
                    </h3>
                    <p className="wcard__desc">{cs.summary}</p>
                    <p className="wcard__tags">
                      <span className="wcard__tag">{cs.duration}</span>
                      <span className="wcard__dot" aria-hidden="true" />
                      <span className="wcard__tag">{cs.industry}</span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <InquirySection />
        <TestimonialsSection />
      </main>

      <SiteFooter />
    </>
  );
}
