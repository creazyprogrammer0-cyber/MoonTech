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
          </div>
        </article>

        <InquirySection />
        <TestimonialsSection />
      </main>

      <SiteFooter />
    </>
  );
}
