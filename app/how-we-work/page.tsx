import React from 'react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { InquirySection } from '@/components/SharedSections';

const STAGES = [
  {
    num: '01',
    title: 'Architecture & planning',
    text: 'We map users, data and rules before writing code. On Supreme Prospects, that meant planning six role portals, the recruiting rules and per-sport grading forms as configuration, so new sports can be added without new code.',
  },
  {
    num: '02',
    title: 'UI/UX design',
    text: 'We design every screen around the job of the person using it. For Calliana we designed the agent, client and admin sides, with everything an agent needs during a live call on one screen.',
  },
  {
    num: '03',
    title: 'Frontend development',
    text: 'We turn the design into fast, responsive interfaces. For Nexus Courier we built the admin and corporate client dashboards in Next.js and TypeScript: orders, tracking, dispatch and proof of delivery.',
  },
  {
    num: '04',
    title: 'Backend development',
    text: 'We build the APIs, databases, permissions and integrations behind the screens — from multi-tenant PostgreSQL schemas to real-time WebSocket event streams and third-party adapters.',
  },
  {
    num: '05',
    title: 'SQA & security testing',
    text: 'We verify every role, workflow and edge case before release: functional QA, automated regression suites, cross-device checks and application security reviews.',
  },
  {
    num: '06',
    title: 'Deployment & ongoing care',
    text: 'We set up containerized cloud environments, CI/CD pipelines, monitoring and backups, then stay involved to ship new features and improvements after launch.',
  },
];

const CONSTANTS = [
  {
    num: '01',
    title: 'Direct access to the people building',
    text: 'You talk to the designer, the engineers and the project lead doing the work — not an account manager reading off a status sheet.',
  },
  {
    num: '02',
    title: 'Working software every two weeks',
    text: 'Progress is shown on a live staging link you can click through yourself, not in slide decks or percentage-complete reports.',
  },
  {
    num: '03',
    title: 'Everything in your accounts',
    text: 'Code lives in your repository, designs in your Figma, infrastructure in your cloud. There is no lock-in to undo later.',
  },
];

export default function HowWeWorkPage() {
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
                  How we work
                </p>
                <h1 className="display" id="intro-title">
                  <span className="display__line">A clear process.</span>
                  <em className="display__em">No black boxes.</em>
                </h1>
              </div>
              <div className="aside-text intro__text">
                <p>
                  From the first conversation to post-launch support, every
                  stage has a clear purpose, a named deliverable, and a moment
                  where we check in before moving on.
                </p>
              </div>
            </header>
            <figure className="intro__media" data-reveal="true">
              <img
                src="/images/moontech_case_apex_1795982377285.jpg"
                width={2400}
                height={1182}
                alt="Supreme Prospects dashboard in light and dark mode"
                loading="eager"
                decoding="async"
              />
            </figure>
          </div>
        </section>

        <section
          className="sec cards cards--numbered sec--white"
          aria-labelledby="hww-stages-title"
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
                  Six disciplines, one engagement
                </p>
                <h2 className="display" id="hww-stages-title">
                  <span className="display__line">Six stages.</span>
                  <em className="display__em">One team the whole way.</em>
                </h2>
              </div>
              <div className="aside-text">
                <p>
                  Each stage builds on the one before, and the same people carry
                  the context forward.
                </p>
              </div>
            </header>

            <ul className="cards__grid">
              {STAGES.map((st) => (
                <li key={st.num} className="card" data-reveal="true">
                  <p className="card__figure">{st.num}</p>
                  <h3 className="card__title">{st.title}</h3>
                  <p className="card__text">{st.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className="sec cards cards--outlined sec--warm"
          aria-labelledby="hww-principles-title"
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
                What stays constant
              </p>
              <h2 className="display" id="hww-principles-title">
                <span className="display__line">What happens</span>
                <em className="display__em">between the stages.</em>
              </h2>
            </header>

            <ul className="cards__grid">
              {CONSTANTS.map((c) => (
                <li key={c.num} className="card" data-reveal="true">
                  <p className="card__figure">{c.num}</p>
                  <h3 className="card__title">{c.title}</h3>
                  <p className="card__text">{c.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <InquirySection />
      </main>

      <SiteFooter />
    </>
  );
}
