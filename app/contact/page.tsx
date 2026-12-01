import React from 'react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { InquirySection, FaqSection } from '@/components/SharedSections';

export default function ContactPage() {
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
                  Contact MoonTech Studio
                </p>
                <h1 className="display" id="intro-title">
                  <span className="display__line">Tell us what you’re</span>
                  <em className="display__em">thinking about.</em>
                </h1>
              </div>
              <div className="aside-text intro__text">
                <p>
                  Share the idea, challenge or next step on your mind. A little
                  context makes our first conversation more useful.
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

        <InquirySection full />
        <FaqSection />
      </main>

      <SiteFooter />
    </>
  );
}
