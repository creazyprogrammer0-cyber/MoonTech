'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import {
  FaqSection,
  InquirySection,
  TestimonialsSection,
} from '@/components/SharedSections';
import { CASE_STUDIES } from '@/lib/moontech-data';

const FILTERS = ['All Projects', 'Customer Service', 'Sports Tech', 'Logistics'];

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState('All Projects');

  const filteredStudies =
    activeFilter === 'All Projects'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.industry === activeFilter);

  return (
    <>
      <SiteHeader />

      <main id="main">
        <section className="page-hero" aria-labelledby="page-hero-title">
          <img
            src="/brand/case-hero-bg.webp"
            width={1200}
            height={800}
            alt=""
            loading="eager"
            decoding="async"
            className="page-hero__bg"
          />
          <div className="page-hero__inner">
            <h1
              className="page-hero__title"
              id="page-hero-title"
              data-reveal="true"
            >
              <span className="page-hero__line">Works That Speak</span>
              <span className="page-hero__line">
                Things <em className="page-hero__hl">Forward.</em>
              </span>
            </h1>
          </div>
        </section>

        <section className="wgrid" aria-label="Our work">
          <div className="wgrid__bar">
            <div
              className="wgrid__filters"
              role="group"
              aria-label="Filter projects by industry"
            >
              {FILTERS.map((f) => {
                const isActive = activeFilter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    suppressHydrationWarning
                    className="wgrid__filter"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(f)}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="wgrid__inner">
            <ul className="wgrid__list" aria-live="polite">
              {filteredStudies.map((cs) => (
                <li key={cs.slug} className="wgrid__item">
                  <Link className="wcard" href={`/work/${cs.slug}`}>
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
                      <h2 className="wcard__title">
                        {cs.titlePrefix}
                        <em className="wcard__accent">{cs.titleAccent}</em>
                      </h2>
                      <p className="wcard__desc">{cs.summary}</p>
                      <p className="wcard__tags">
                        <span className="wcard__tag">
                          Product design &amp; full-stack development
                        </span>
                        <span className="wcard__dot" aria-hidden="true" />
                        <span className="wcard__tag">{cs.industry}</span>
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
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
