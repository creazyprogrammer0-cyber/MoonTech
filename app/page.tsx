'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import {
  TestimonialsSection,
  FaqSection,
  InquirySection,
  RotatingStamp,
} from '@/components/SharedSections';
import ThreeBackground from '@/components/ThreeBackground';

const TECH_ROW_1 = [
  { name: 'React', icon: '/brand/tech/react.svg' },
  { name: 'Next.js', icon: '/brand/tech/nextdotjs.svg' },
  { name: 'TypeScript', icon: '/brand/tech/typescript.svg' },
  { name: 'Tailwind CSS', icon: '/brand/tech/tailwindcss.svg' },
  { name: 'Flutter', icon: '/brand/tech/flutter.svg' },
  { name: 'Figma', icon: '/brand/tech/figma.svg' },
  { name: 'Docker', icon: '/brand/tech/docker.svg' },
  { name: 'Solidity', icon: '/brand/tech/solidity.svg' },
];

const TECH_ROW_2 = [
  { name: 'Node.js', icon: '/brand/tech/nodedotjs.svg' },
  { name: 'NestJS', icon: '/brand/tech/nestjs.svg' },
  { name: 'PostgreSQL', icon: '/brand/tech/postgresql.svg' },
  { name: 'Redis', icon: '/brand/tech/redis.svg' },
  { name: 'GraphQL', icon: '/brand/tech/graphql.svg' },
  { name: 'Socket.io', icon: '/brand/tech/socketdotio.svg' },
  { name: 'Drizzle ORM', icon: '/brand/tech/drizzle.svg' },
];

const COLLAGE_COL_1 = [
  {
    src: '/images/moontech_case_lumina_1795982374953.jpg',
    ratio: '294.67 / 421.74',
  },
  {
    src: '/images/moontech_case_apex_1795982377285.jpg',
    ratio: '294.67 / 199.13',
  },
  {
    src: '/images/moontech_case_velox_1795982378080.jpg',
    ratio: '294.67 / 421.74',
  },
  {
    src: '/images/moontech_studio_reel_1795982378926.jpg',
    ratio: '294.67 / 206.96',
  },
];

const COLLAGE_COL_2 = [
  {
    src: '/images/moontech_case_apex_1795982377285.jpg',
    ratio: '294.67 / 326.96',
  },
  {
    src: '/images/moontech_case_velox_1795982378080.jpg',
    ratio: '294.67 / 199.13',
  },
  {
    src: '/images/moontech_case_lumina_1795982374953.jpg',
    ratio: '294.67 / 348.7',
  },
  {
    src: '/images/moontech_studio_reel_1795982378926.jpg',
    ratio: '294.67 / 199.13',
  },
];

const COLLAGE_COL_3 = [
  {
    src: '/images/moontech_case_velox_1795982378080.jpg',
    ratio: '294.67 / 421.74',
  },
  {
    src: '/images/moontech_case_lumina_1795982374953.jpg',
    ratio: '294.67 / 199.13',
  },
  {
    src: '/images/moontech_case_apex_1795982377285.jpg',
    ratio: '294.67 / 206.96',
  },
  {
    src: '/images/moontech_studio_reel_1795982378926.jpg',
    ratio: '294.67 / 421.74',
  },
];

const DELIVER_ITEMS = [
  {
    num: '01',
    title: 'System Architecture & Planning',
    desc: 'We define the system structure, technical requirements, data flows and delivery roadmap before development begins.',
    chips: [
      'Product discovery',
      'System blueprint',
      'Data flows',
      'Tech stack selection',
      'MVP roadmap',
    ],
    tag: '01 / ARCHITECTURE',
    slug: 'system-architecture-planning',
    img: '/images/moontech_case_velox_1795982378080.jpg',
  },
  {
    num: '02',
    title: 'UI/UX Design',
    desc: 'User flows, wireframes, polished Figma interfaces, prototypes and reusable design systems for web and mobile products.',
    chips: [
      'User research',
      'User flows',
      'Wireframes',
      'Interactive prototypes',
      'Design systems',
    ],
    tag: '02 / DESIGN',
    slug: 'ui-ux-design',
    img: '/images/moontech_case_lumina_1795982374953.jpg',
  },
  {
    num: '03',
    title: 'Backend Development & AI',
    desc: "Business logic, APIs, databases, integrations and AI implementation engineered around the product's real requirements.",
    chips: [
      'REST & GraphQL APIs',
      'Databases',
      'Auth & permissions',
      'Integrations',
      'AI features & LLMs',
    ],
    tag: '03 / BACKEND + AI',
    slug: 'backend-development-ai',
    img: '/images/moontech_case_apex_1795982377285.jpg',
  },
  {
    num: '04',
    title: 'Frontend Development',
    desc: 'Responsive, production-ready interfaces built from the approved design system with clean and maintainable implementation.',
    chips: [
      'React & Next.js',
      'Responsive web apps',
      'Component libraries',
      'API integration',
      'Accessibility',
    ],
    tag: '04 / FRONTEND',
    slug: 'frontend-development',
    img: '/images/moontech_case_lumina_1795982374953.jpg',
  },
  {
    num: '05',
    title: 'SQA & Security Testing',
    desc: 'Unit, integration and end-to-end testing, usability checks and security-focused QA before release.',
    chips: [
      'Functional & regression',
      'End-to-end testing',
      'Cross-device QA',
      'Security checks',
      'Issue reports',
    ],
    tag: '05 / QA',
    slug: 'sqa-security-testing',
    img: '/images/moontech_case_velox_1795982378080.jpg',
  },
  {
    num: '06',
    title: 'Deployment & Ongoing Support',
    desc: 'Production deployment, monitoring, upgrades and ongoing customization so the product keeps improving after launch.',
    chips: [
      'CI/CD pipelines',
      'Cloud deployment',
      'Monitoring',
      'Maintenance',
      'New features',
    ],
    tag: '06 / DEPLOYMENT',
    slug: 'deployment-ongoing-support',
    img: '/images/moontech_case_apex_1795982377285.jpg',
  },
  {
    num: '07',
    title: 'Cybersecurity & Blockchain',
    desc: 'Security assessments and application and cloud hardening for every product, plus smart contracts and on-chain features when blockchain genuinely fits.',
    chips: [
      'Security assessment',
      'Threat modelling',
      'App & cloud hardening',
      'Smart contracts',
      'dApp development',
      'Wallet integration',
      'Tokens & NFTs',
      'EVM chains',
    ],
    tag: '07 / SECURITY + WEB3',
    slug: 'cybersecurity-blockchain',
    img: '/images/moontech_case_velox_1795982378080.jpg',
  },
];

const BUILD_STAGES = [
  {
    num: '01',
    title: 'Architecture & Planning',
    tools: [
      '/brand/tech/figma.svg',
      '/brand/tech/postgresql.svg',
      '/brand/tech/docker.svg',
    ],
    chips: ['System blueprint', 'Scope map', 'Tech stack'],
  },
  {
    num: '02',
    title: 'UI/UX Design',
    tools: [
      '/brand/tech/figma.svg',
      '/brand/tech/react.svg',
      '/brand/tech/tailwindcss.svg',
    ],
    chips: ['User flows', 'Prototype', 'Design system'],
  },
  {
    num: '03',
    title: 'Backend & AI',
    tools: [
      '/brand/tech/nodedotjs.svg',
      '/brand/tech/nestjs.svg',
      '/brand/tech/postgresql.svg',
    ],
    chips: ['API layer', 'Database', 'AI workflows'],
  },
  {
    num: '04',
    title: 'Frontend Development',
    tools: [
      '/brand/tech/react.svg',
      '/brand/tech/nextdotjs.svg',
      '/brand/tech/typescript.svg',
    ],
    chips: ['Responsive UI', 'Components', 'Live state'],
  },
  {
    num: '05',
    title: 'SQA & Security',
    tools: [
      '/brand/tech/typescript.svg',
      '/brand/tech/docker.svg',
      '/brand/tech/solidity.svg',
    ],
    chips: ['Test plan', 'QA report', 'Security checks'],
  },
  {
    num: '06',
    title: 'Deployment & Support',
    tools: [
      '/brand/tech/docker.svg',
      '/brand/tech/redis.svg',
      '/brand/tech/postgresql.svg',
    ],
    chips: ['CI/CD', 'Cloud deploy', 'Monitoring'],
  },
];

export default function HomePage() {
  const [activeSvcIdx, setActiveSvcIdx] = useState(0);
  const [showFloatBar, setShowFloatBar] = useState(false);
  const [reelModalOpen, setReelModalOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      setShowFloatBar(y > 540 && y < docHeight - 1600);

      const mainEl = document.getElementById('main');
      if (mainEl) {
        const rect = mainEl.getBoundingClientRect();
        const totalScrollable = Math.max(
          1,
          mainEl.offsetHeight - window.innerHeight
        );
        const scrolled = Math.min(
          totalScrollable,
          Math.max(0, -rect.top)
        );
        setScrollProgress(Math.round((scrolled / totalScrollable) * 100));
      } else {
        const maxScroll = Math.max(1, docHeight - window.innerHeight);
        setScrollProgress(
          Math.min(100, Math.max(0, Math.round((y / maxScroll) * 100)))
        );
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const activeSvc = DELIVER_ITEMS[activeSvcIdx] || DELIVER_ITEMS[0];

  return (
    <>
      <SiteHeader />

      <main id="main">
        {/* Subtle Horizontal Scroll Progress Bar at top of main container */}
        <div
          className="main-scroll-progress"
          role="progressbar"
          aria-label="Homepage section scroll progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={scrollProgress}
        >
          <div
            className="main-scroll-progress__bar"
            style={{ transform: `scaleX(${scrollProgress / 100})` }}
          />
        </div>

        {/* 1. HERO SECTION */}
        <section
          className="hero"
          id="hero"
          aria-labelledby="hero-title"
        >
          <ThreeBackground variant="light" />
          <div className="collage" aria-hidden="true" data-intro="true">
            <div className="collage__panel">
              <div className="collage__col collage__col--1">
                {[...COLLAGE_COL_1, ...COLLAGE_COL_1].map((card, i) => (
                  <div
                    key={i}
                    className="ph"
                    style={{ aspectRatio: card.ratio }}
                  >
                    <img
                      src={card.src}
                      alt=""
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
              <div className="collage__col collage__col--2">
                {[...COLLAGE_COL_2, ...COLLAGE_COL_2].map((card, i) => (
                  <div
                    key={i}
                    className="ph"
                    style={{ aspectRatio: card.ratio }}
                  >
                    <img
                      src={card.src}
                      alt=""
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
              <div className="collage__col collage__col--3">
                {[...COLLAGE_COL_3, ...COLLAGE_COL_3].map((card, i) => (
                  <div
                    key={i}
                    className="ph"
                    style={{ aspectRatio: card.ratio }}
                  >
                    <img
                      src={card.src}
                      alt=""
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
              <div className="collage__fade collage__fade--top" />
              <div className="collage__fade collage__fade--bottom" />
            </div>
          </div>

          <div className="hero__content">
            <div className="hero__text">
              <div className="hero__glass">
                <p className="trust" data-intro="true">
                  <span>Trusted by</span>
                  <span className="trust__badge">40+</span>
                  <span className="avatars" aria-hidden="true">
                    <span className="avatar">
                      <img
                        src="/images/moontech_founder_portrait_1795982380916.jpg"
                        width={928}
                        height={1152}
                        alt=""
                        loading="eager"
                        decoding="async"
                      />
                    </span>
                    <span className="avatar">
                      <img
                        src="/images/moontech_client_portrait_1795982380539.jpg"
                        width={1376}
                        height={768}
                        alt=""
                        loading="eager"
                        decoding="async"
                      />
                    </span>
                    <span className="avatar">
                      <img
                        src="/images/moontech_studio_reel_1795982378926.jpg"
                        width={1264}
                        height={848}
                        alt=""
                        loading="eager"
                        decoding="async"
                      />
                    </span>
                  </span>
                  <span>product teams worldwide</span>
                </p>

                <h1 className="headline" id="hero-title">
                  <span className="headline__line" data-intro="true">
                    We design &amp; build
                  </span>
                  <span className="headline__line" data-intro="true">
                    digital products
                  </span>
                  <span className="headline__line" data-intro="true">
                    people <em className="headline__hl">want to use.</em>
                  </span>
                </h1>

                <p className="lede" data-intro="true">
                  We build operations software for companies that have outgrown
                  spreadsheets: dashboards, client portals and workflow
                  platforms. Strategy, design and engineering under one roof,
                  with no handover between agencies and no guessing what ships
                  next.
                </p>
              </div>
            </div>

            <div className="hero__ctas" data-intro="true">
              <a className="btn btn--primary" href="#contact">
                <span>Book Intro Call</span>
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
              <Link className="btn btn--secondary" href="/work">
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
        </section>

        {/* FLOATING BOTTOM CTA BAR */}
        <div className={`hero-float ${showFloatBar ? 'is-visible' : ''}`}>
          <a className="btn btn--primary" href="#contact">
            <span>Book Intro Call</span>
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
          <Link className="btn btn--secondary" href="/work">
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

        {/* 2. STATEMENT SECTION */}
        <section className="statement" aria-label="What we believe">
          <div className="statement__inner">
            <h2 className="statement__title">
              <span className="statement__line">Not more software.</span>
              <span className="statement__line">
                Better tools{' '}
                <span className="statement__accent">
                  <span className="statement__accent-text">
                    for real people.
                  </span>
                  <svg
                    className="statement__swash"
                    viewBox="0 0 528 7"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M.6 6.1C1.4 4.6 3 3.6 6.4 3.3 70 2.2 190 1.3 300 1.5c90 .2 170 1.2 227.4 2.6-.1.9-.3 1.4-.8 1.6C470 4.5 390 3.7 300 3.4 190 3.1 80 3.7 8 4.6 5 4.8 3 5.4 1.9 6.6z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
              </span>
            </h2>
          </div>
        </section>

        {/* 3. CLIENTS / TECHNOLOGY MARQUEE */}
        <section className="clients" aria-labelledby="clients-title">
          <div className="clients__inner">
            <div className="clients__head">
              <span className="clients__badge" aria-hidden="true">
                <img
                  src="/brand/icon-badge.svg"
                  width={18}
                  height={18}
                  alt=""
                />
              </span>
              <h2 className="clients__title" id="clients-title">
                The technology behind what we build
              </h2>
            </div>

            <div className="clients__rows">
              <div
                className="loop"
                data-dir="left"
                aria-label="Client logos, row 1"
                role="region"
              >
                <div
                  className="loop__track"
                  style={{ '--dur': '40.00s' } as React.CSSProperties}
                >
                  {[0, 1].map((dup) => (
                    <ul
                      key={dup}
                      className="loop__set"
                      aria-hidden={dup === 1 ? 'true' : undefined}
                    >
                      {TECH_ROW_1.map((t) => (
                        <li key={t.name}>
                          <span className="logo-slot">
                            <img
                              src={t.icon}
                              width={48}
                              height={48}
                              alt=""
                              loading="eager"
                              decoding="async"
                              className="logo-slot__icon"
                            />
                            <span className="logo-slot__label">{t.name}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>

              <div
                className="loop"
                data-dir="right"
                aria-label="Client logos, row 2"
                role="region"
              >
                <div
                  className="loop__track"
                  style={{ '--dur': '40.00s' } as React.CSSProperties}
                >
                  {[0, 1].map((dup) => (
                    <ul
                      key={dup}
                      className="loop__set"
                      aria-hidden={dup === 1 ? 'true' : undefined}
                    >
                      {TECH_ROW_2.map((t) => (
                        <li key={t.name}>
                          <span className="logo-slot">
                            <img
                              src={t.icon}
                              width={48}
                              height={48}
                              alt=""
                              loading="eager"
                              decoding="async"
                              className="logo-slot__icon"
                            />
                            <span className="logo-slot__label">{t.name}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. CLIENT PROOF & STATS */}
        <section className="sec proof" aria-label="Client proof">
          <div className="sec__inner proof__inner">
            <figure className="proof__person" data-reveal="true">
              <img
                src="/images/moontech_client_portrait_1795982380539.jpg"
                width={1236}
                height={1272}
                alt="Mitch Donovan"
                loading="lazy"
                decoding="async"
                className="proof__photo"
              />
              <figcaption>
                <strong className="proof__name">Mitch Donovan</strong>
                <span className="proof__role">
                  CEO &amp; Founder, Calliana
                  <br />
                  United States · Verified Client
                </span>
              </figcaption>
            </figure>

            <div className="proof__main">
              <blockquote className="proof__quote" data-reveal="true">
                <p>
                  <span className="proof__mark" aria-hidden="true">
                    “{' '}
                  </span>
                  MoonTech delivered an exceptional call workspace and client
                  portal. Everything our team needs now lives on one clean
                  screen.
                  <span className="proof__mark" aria-hidden="true">
                    ”
                  </span>
                </p>
              </blockquote>

              <ul className="proof__badges" data-reveal="true">
                <li className="proof__badge">
                  <a className="proof__rating-link" href="#testimonials">
                    <img
                      src="/brand/mark-z-green.svg"
                      width={80}
                      height={80}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="proof__badge-img is-round"
                    />
                    <div className="proof__rating">
                      <span
                        className="stars"
                        role="img"
                        aria-label="5.0 out of 5 stars"
                      >
                        {[0, 1, 2, 3, 4].map((st) => (
                          <span key={st} className="star">
                            <img src="/brand/star-full.svg" alt="" />
                          </span>
                        ))}
                      </span>
                      <span className="proof__score">
                        <strong>5.0</strong> / 5.0 client rating
                      </span>
                    </div>
                  </a>
                </li>
                <li className="proof__rule" aria-hidden="true">
                  <img
                    src="/brand/rule-v-grey.svg"
                    width={1}
                    height={115}
                    alt=""
                  />
                </li>
                <li className="proof__badge">
                  <span className="proof__badge-label">
                    Top product design studio 2026
                  </span>
                  <img
                    src="/brand/mark-z-orange.svg"
                    width={80}
                    height={80}
                    alt="MoonTech product design studio badge"
                    loading="lazy"
                    decoding="async"
                    className="proof__badge-img"
                  />
                </li>
                <li className="proof__rule" aria-hidden="true">
                  <img
                    src="/brand/rule-v-grey.svg"
                    width={1}
                    height={115}
                    alt=""
                  />
                </li>
                <li className="proof__badge">
                  <span className="proof__badge-label">
                    Full-stack engineering partner
                  </span>
                  <img
                    src="/brand/mark-z-green.svg"
                    width={80}
                    height={80}
                    alt="MoonTech full-stack engineering badge"
                    loading="lazy"
                    decoding="async"
                    className="proof__badge-img is-round"
                  />
                </li>
              </ul>
            </div>
          </div>

          <div className="stats">
            <div className="stats__inner">
              <div className="stat" data-reveal="true">
                <p className="stat__num" data-count="150" data-suffix="+">
                  150+
                </p>
                <p className="stat__label">Countries served</p>
              </div>
              <img
                className="stat__rule"
                src="/brand/rule-v-white.svg"
                width={1}
                height={170}
                alt=""
                aria-hidden="true"
              />
              <div className="stat" data-reveal="true">
                <p className="stat__num" data-count="14" data-suffix="+">
                  14+
                </p>
                <p className="stat__label">Projects shipped</p>
              </div>
              <img
                className="stat__rule"
                src="/brand/rule-v-white.svg"
                width={1}
                height={170}
                alt=""
                aria-hidden="true"
              />
              <div className="stat" data-reveal="true">
                <p className="stat__num" data-count="98" data-suffix="%">
                  98%
                </p>
                <p className="stat__label">Client retention</p>
              </div>
              <img
                className="stat__rule"
                src="/brand/rule-v-white.svg"
                width={1}
                height={170}
                alt=""
                aria-hidden="true"
              />
              <div className="stat" data-reveal="true">
                <p className="stat__num" data-count="5" data-suffix="+">
                  5+
                </p>
                <p className="stat__label">Years building</p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. SELECTED WORK SECTION */}
        <section className="sec work" id="work" aria-labelledby="work-title">
          <div className="sec__inner">
            <div className="work__stack">
              <header className="work__head" data-reveal="true">
                <div className="work__intro">
                  <p className="eyebrow">
                    <span className="eyebrow__badge" aria-hidden="true">
                      <img
                        src="/brand/icon-badge.svg"
                        width={18}
                        height={18}
                        alt=""
                      />
                    </span>
                    Selected work
                  </p>
                  <p className="sub">
                    Real platforms we have designed and built, for logistics,
                    sports recruitment and customer service.
                  </p>
                </div>
                <h2 className="display work__title" id="work-title">
                  <span className="display__line">Work that solves</span>
                  <em className="display__em">real problems.</em>
                </h2>
                <Link className="btn btn--ink" href="/work">
                  <span>All Works</span>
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
              </header>

              <div className="work__bar stick-bar" aria-hidden="true">
                <div className="stick-bar__in">
                  <span className="stick-bar__label">
                    <span className="eyebrow__badge">
                      <img
                        src="/brand/icon-badge.svg"
                        width={18}
                        height={18}
                        alt=""
                      />
                    </span>
                    <span className="stick-bar__text">Selected work</span>
                  </span>
                  <span className="stick-bar__title display">
                    Work that solves{' '}
                    <em className="display__em">real problems.</em>
                  </span>
                  <span className="stick-bar__end work__bar-count">
                    01 <span>/ 03</span>
                  </span>
                </div>
              </div>

              <div className="work__list">
                <article
                  className="case"
                  style={{ '--case-bg': '#fbe9e0' } as React.CSSProperties}
                >
                  <div className="case__body">
                    <p className="case__kicker">
                      <span className="case__num">
                        <span className="case__num-word">Project</span>
                        <span className="case__num-digits">01</span>
                      </span>
                      <span className="case__client">Calliana</span>
                    </p>
                    <h3 className="case__title">
                      Calliana — Virtual Receptionist Call Platform
                    </h3>
                    <p className="case__desc">
                      A browser-based call workspace for virtual receptionists:
                      caller ID, client context, scripts, calendars and
                      voicemail in one place.
                    </p>
                    <dl className="case__meta">
                      <div>
                        <dt>Scope</dt>
                        <dd>
                          Agent call workspace · Client portal · Admin panel ·
                          Scripts, calendar, voicemail &amp; messaging
                        </dd>
                      </div>
                      <div>
                        <dt>Duration</dt>
                        <dd>3 months</dd>
                      </div>
                    </dl>
                    <Link
                      className="case__person"
                      href="/work/calliana-virtual-receptionist-call-platform"
                    >
                      <span className="case__person-text">
                        <strong>Calliana</strong>
                      </span>
                      <span className="case__go" aria-hidden="true">
                        <svg viewBox="0 0 20 20" fill="none">
                          <path
                            d="M6 14 14 6M7.5 6H14v6.5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="visually-hidden">
                        View the Calliana case study
                      </span>
                    </Link>
                  </div>
                  <figure className="case__media">
                    <img
                      src="/images/moontech_case_lumina_1795982374953.jpg"
                      width={2400}
                      height={1500}
                      alt="Calliana platform"
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                </article>

                <article
                  className="case"
                  style={{ '--case-bg': '#e6effc' } as React.CSSProperties}
                >
                  <div className="case__body">
                    <p className="case__kicker">
                      <span className="case__num">
                        <span className="case__num-word">Project</span>
                        <span className="case__num-digits">02</span>
                      </span>
                      <span className="case__client">Supreme Prospects</span>
                    </p>
                    <h3 className="case__title">
                      Supreme Prospects — Athletic Recruitment Platform
                    </h3>
                    <p className="case__desc">
                      A multi-tenant recruitment platform for athletes, parents,
                      scouts, coaches and compliance staff, with recruiting
                      rules built into every message.
                    </p>
                    <dl className="case__meta">
                      <div>
                        <dt>Scope</dt>
                        <dd>
                          Six role portals · Compliance &amp; messaging engine ·
                          Talent scoring pipeline · Mobile field grading
                        </dd>
                      </div>
                    </dl>
                    <Link
                      className="case__person"
                      href="/work/supreme-prospects-athletic-recruitment-platform"
                    >
                      <span className="case__person-text">
                        <strong>Supreme Prospects</strong>
                      </span>
                      <span className="case__go" aria-hidden="true">
                        <svg viewBox="0 0 20 20" fill="none">
                          <path
                            d="M6 14 14 6M7.5 6H14v6.5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="visually-hidden">
                        View the Supreme Prospects case study
                      </span>
                    </Link>
                  </div>
                  <figure className="case__media">
                    <img
                      src="/images/moontech_case_apex_1795982377285.jpg"
                      width={2400}
                      height={1500}
                      alt="Supreme Prospects brand banner"
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                </article>

                <article
                  className="case"
                  style={{ '--case-bg': '#e4f2ee' } as React.CSSProperties}
                >
                  <div className="case__body">
                    <p className="case__kicker">
                      <span className="case__num">
                        <span className="case__num-word">Project</span>
                        <span className="case__num-digits">03</span>
                      </span>
                      <span className="case__client">Nexus Courier</span>
                    </p>
                    <h3 className="case__title">
                      Nexus Courier — Logistics Operations Platform
                    </h3>
                    <p className="case__desc">
                      An enterprise courier platform connecting clients,
                      dispatchers and drivers. We built its admin and corporate
                      client dashboards.
                    </p>
                    <dl className="case__meta">
                      <div>
                        <dt>Scope</dt>
                        <dd>
                          Admin dashboard · Corporate client dashboard · Order
                          management &amp; tracking · Role-based navigation
                        </dd>
                      </div>
                      <div>
                        <dt>Duration</dt>
                        <dd>6 months</dd>
                      </div>
                    </dl>
                    <Link
                      className="case__person"
                      href="/work/nexus-courier-logistics-platform"
                    >
                      <span className="case__person-text">
                        <strong>Nexus Courier</strong>
                      </span>
                      <span className="case__go" aria-hidden="true">
                        <svg viewBox="0 0 20 20" fill="none">
                          <path
                            d="M6 14 14 6M7.5 6H14v6.5"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="visually-hidden">
                        View the Nexus Courier case study
                      </span>
                    </Link>
                  </div>
                  <figure className="case__media">
                    <img
                      src="/images/moontech_case_velox_1795982378080.jpg"
                      width={2400}
                      height={1500}
                      alt="Nexus Courier brand banner"
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* 6. WHY MOONTECH SECTION */}
        <section className="sec why" id="studio" aria-labelledby="why-title">
          <div className="sec__inner">
            <header className="sec-head sec-head--center" data-reveal="true">
              <p className="eyebrow">
                <span className="eyebrow__badge" aria-hidden="true">
                  <img
                    src="/brand/icon-badge.svg"
                    width={18}
                    height={18}
                    alt=""
                  />
                </span>
                What sets us apart
              </p>
              <h2 className="display" id="why-title">
                <span className="display__line">
                  Why MoonTech? Because your
                </span>
                <em className="display__em">growth is a shared outcome.</em>
              </h2>
              <p className="sub">
                A senior product team stays close from the first question to
                launch and beyond — fewer handoffs, clearer decisions, and
                better momentum.
              </p>
            </header>

            <div className="reel reel--poster" data-reveal="true">
              <img
                className="reel__poster"
                src="/images/moontech_studio_reel_1795982378926.jpg"
                alt=""
                loading="lazy"
                decoding="async"
              />
              <p className="reel__caption">
                <span className="reel__caption-tag">Client video</span>
                Marlin, Principal of MBMG LLC
              </p>
              <button
                type="button"
                suppressHydrationWarning
                className="reel__play"
                aria-label="Play video: Marlin, Principal of MBMG LLC"
                onClick={() => setReelModalOpen(true)}
              >
                <span className="reel__play-inner">
                  <span className="reel__play-icon">
                    <img
                      src="/brand/icon-play-circle.svg"
                      width={24}
                      height={24}
                      alt=""
                    />
                  </span>
                  PLAY
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* 7. TESTIMONIALS SECTION */}
        <TestimonialsSection />

        {/* 8. HOW WE DELIVER (7 SERVICES) */}
        <section
          className="sec deliver"
          id="expertise"
          aria-labelledby="deliver-title"
        >
          <div className="sec__inner">
            <div className="deliver__stack">
              <header className="sec-head sec-head--center" data-reveal="true">
                <p className="eyebrow eyebrow--light">
                  <span className="eyebrow__badge" aria-hidden="true">
                    <img
                      src="/brand/icon-badge.svg"
                      width={18}
                      height={18}
                      alt=""
                    />
                  </span>
                  How we deliver
                </p>
                <h2 className="display display--light" id="deliver-title">
                  <span className="display__line">
                    From architecture to launch.
                  </span>
                  <span className="display__hl">One team,</span>{' '}
                  <em className="display__em">engineered end to end.</em>
                </h2>
                <p className="sub sub--dim">
                  We plan the system, design the experience, build the frontend
                  and backend, implement AI where it adds real value, test
                  rigorously, secure and deploy — with the same team staying
                  involved.
                </p>
              </header>

              <div className="deliver__bar" aria-hidden="true">
                <p className="deliver__bar-head">
                  <span className="deliver__active">
                    {activeSvc.num} / 07
                  </span>
                  <span className="deliver__bar-title">{activeSvc.title}</span>
                </p>
                <figure className="deliver__frame">
                  <img src={activeSvc.img} alt="" loading="lazy" />
                </figure>
              </div>

              <div className="deliver__body">
                <ol className="deliver__list">
                  {DELIVER_ITEMS.map((item, idx) => {
                    const isActive = idx === activeSvcIdx;
                    return (
                      <li
                        key={item.slug}
                        className={`svc ${isActive ? 'is-active' : ''}`}
                        onMouseEnter={() => setActiveSvcIdx(idx)}
                        onClick={() => setActiveSvcIdx(idx)}
                      >
                        <h3 className="svc__title">{item.title}</h3>
                        <p className="svc__desc">{item.desc}</p>
                        <ul className="svc__chips" aria-label="Key features">
                          {item.chips.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                        <div className="svc__meta">
                          <span className="svc__tag">{item.tag}</span>
                          <Link
                            className="svc__link"
                            href={`/services/${item.slug}`}
                          >
                            EXPLORE
                            <svg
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
                      </li>
                    );
                  })}
                </ol>

                <aside className="deliver__preview" aria-hidden="true">
                  <figure className="deliver__frame">
                    <img src={activeSvc.img} alt="" loading="lazy" />
                  </figure>
                  <p className="deliver__caption">
                    <span className="deliver__active">
                      ACTIVE DISCIPLINE / {activeSvc.num}
                    </span>
                    <span className="deliver__hint">
                      Hover a discipline to explore how we deliver
                    </span>
                  </p>
                </aside>
              </div>
            </div>
          </div>
        </section>

        {/* 9. HOW WE BUILD (6 STAGES + HUB + WIRES) */}
        <section
          className="sec build"
          id="process"
          aria-labelledby="build-title"
        >
          <img
            className="build__bg"
            src="/brand/build-bg.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
          />
          <div className="sec__inner">
            <header className="sec-head sec-head--center" data-reveal="true">
              <p className="eyebrow">
                <span className="eyebrow__badge" aria-hidden="true">
                  <img
                    src="/brand/icon-badge.svg"
                    width={18}
                    height={18}
                    alt=""
                  />
                </span>
                How we build
              </p>
              <h2 className="display" id="build-title">
                <span className="display__line">
                  One connected delivery system.
                </span>
                <em className="display__em">From plan to production.</em>
              </h2>
              <p className="sub">
                Architecture, design, engineering, QA and deployment stay
                connected in one delivery loop — fewer handoffs, fewer surprises
                and a clearer path to launch.
              </p>
            </header>

            <div className="build__stage">
              <div className="build__tools" aria-hidden="true">
                <div className="loop build__row" data-dir="left">
                  <div
                    className="loop__track"
                    style={{ '--dur': '40.00s' } as React.CSSProperties}
                  >
                    {[0, 1].map((dup) => (
                      <ul key={dup} className="loop__set">
                        {TECH_ROW_1.map((t, i) => (
                          <li key={i}>
                            <span className="build__tile">
                              <img
                                src={t.icon}
                                width={168}
                                height={168}
                                alt=""
                                loading="lazy"
                                decoding="async"
                              />
                            </span>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                </div>

                <div className="loop build__row" data-dir="right">
                  <div
                    className="loop__track"
                    style={{ '--dur': '40.00s' } as React.CSSProperties}
                  >
                    {[0, 1].map((dup) => (
                      <ul key={dup} className="loop__set">
                        {TECH_ROW_2.map((t, i) => (
                          <li key={i}>
                            <span className="build__tile">
                              <img
                                src={t.icon}
                                width={168}
                                height={168}
                                alt=""
                                loading="lazy"
                                decoding="async"
                              />
                            </span>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                </div>
              </div>

              <div className="build__map">
                <div className="build__hub">
                  <img
                    src="/brand/mark-z-orange.svg"
                    width={60}
                    height={60}
                    alt="MoonTech"
                  />
                </div>

                <svg
                  className="build__wires"
                  viewBox="0 120 1664 155"
                  fill="none"
                  aria-hidden="true"
                >
                  <path className="wire" d="M832 126V176" />
                  <path className="wire" d="M128.7 176H1535.3" />
                  <path
                    className="wire"
                    d="M128.7 176c0 12-8 20-17 20s-13-7-13-13c0-9 9-13 16-9 9 5 14 16 14 32v58M121.7 259l7 7 7-7"
                  />
                  <path
                    className="wire"
                    d="M410 176c0 12-8 20-17 20s-13-7-13-13c0-9 9-13 16-9 9 5 14 16 14 32v58M403 259l7 7 7-7"
                  />
                  <path
                    className="wire"
                    d="M691.3 176c0 12-8 20-17 20s-13-7-13-13c0-9 9-13 16-9 9 5 14 16 14 32v58M684.3 259l7 7 7-7"
                  />
                  <path
                    className="wire"
                    d="M972.7 176c0 12-8 20-17 20s-13-7-13-13c0-9 9-13 16-9 9 5 14 16 14 32v58M965.7 259l7 7 7-7"
                  />
                  <path
                    className="wire"
                    d="M1254 176c0 12-8 20-17 20s-13-7-13-13c0-9 9-13 16-9 9 5 14 16 14 32v58M1247 259l7 7 7-7"
                  />
                  <path
                    className="wire"
                    d="M1535.3 176c0 12-8 20-17 20s-13-7-13-13c0-9 9-13 16-9 9 5 14 16 14 32v58M1528.3 259l7 7 7-7"
                  />
                </svg>

                <ol
                  className="build__cards"
                  style={{ '--stages': 6 } as React.CSSProperties}
                >
                  {BUILD_STAGES.map((st) => (
                    <li key={st.num} className="stage">
                      <div className="stage__top">
                        <span className="stage__num">{st.num}</span>
                        <h3 className="stage__title">{st.title}</h3>
                        <span className="stage__tools">
                          {st.tools.map((t, idx) => (
                            <img
                              key={idx}
                              src={t}
                              width={48}
                              height={48}
                              alt=""
                              loading="lazy"
                              decoding="async"
                            />
                          ))}
                        </span>
                      </div>
                      <p className="stage__label">DELIVERS</p>
                      <ul className="chips">
                        {st.chips.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <footer className="build__foot" data-reveal="true">
              <p className="sub">
                One connected workflow. Clear ownership at every stage.
              </p>
              <Link className="btn btn--signal" href="/services">
                <span>EXPLORE OUR PROCESS</span>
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
            </footer>
          </div>
        </section>

        {/* 10. DELIVERY PRINCIPLES & ORBIT */}
        <section
          className="sec principles"
          aria-labelledby="principles-title"
        >
          <img
            className="principles__deco"
            src="/brand/principles-deco.svg"
            width={800}
            height={800}
            alt=""
            aria-hidden="true"
          />
          <RotatingStamp />

          <div className="sec__inner">
            <header className="sec-head sec-head--split" data-reveal="true">
              <div className="sec-head__main principles__main">
                <p className="eyebrow">
                  <span className="eyebrow__badge" aria-hidden="true">
                    <img
                      src="/brand/icon-badge.svg"
                      width={18}
                      height={18}
                      alt=""
                    />
                  </span>
                  Delivery principles
                </p>
                <h2 className="display" id="principles-title">
                  Speed comes from structure.{' '}
                  <em className="display__em">Not shortcuts.</em>
                </h2>
              </div>
              <div className="sec-head__aside">
                <p className="sub">
                  We reduce delay by making important decisions early, keeping
                  design and engineering connected, testing throughout the
                  build, and carrying ownership through deployment.
                </p>
              </div>
            </header>

            <div className="principles__grid">
              <article className="pcard pcard--dark">
                <div className="pcard__copy">
                  <p className="pcard__kicker">01 / Architecture first</p>
                  <h3 className="pcard__title">
                    Architecture before <em>implementation</em>
                  </h3>
                  <p className="pcard__desc">
                    We define scope, system boundaries, data flow, integrations
                    and the tech stack before development starts — reducing
                    rework later.
                  </p>
                  <Link
                    className="pcard__link"
                    href="/services/system-architecture-planning"
                  >
                    PLAN SMARTER{' '}
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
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

                <div className="orbit" aria-hidden="true">
                  <img
                    className="orbit__ring"
                    src="/brand/orbit-ring.png"
                    alt=""
                  />
                  <img
                    className="orbit__tick orbit__tick--n"
                    src="/brand/orbit-tick-n.svg"
                    alt=""
                  />
                  <img
                    className="orbit__tick orbit__tick--s"
                    src="/brand/orbit-tick-s.svg"
                    alt=""
                  />
                  <img
                    className="orbit__tick orbit__tick--e"
                    src="/brand/orbit-tick-e.svg"
                    alt=""
                  />
                  <img
                    className="orbit__tick orbit__tick--w"
                    src="/brand/orbit-tick-w.svg"
                    alt=""
                  />
                  <span className="orbit__hub">
                    <img src="/brand/mark-z-green.svg" alt="" />
                  </span>
                  <span className="orbit__node orbit__node--api">
                    <img src="/brand/orbit-api.webp" alt="" loading="lazy" />
                    API
                  </span>
                  <span className="orbit__node orbit__node--web">
                    <img src="/brand/orbit-web.webp" alt="" loading="lazy" />
                    WEB
                  </span>
                  <span className="orbit__node orbit__node--db">
                    <span className="orbit__db">
                      <img src="/brand/orbit-db.svg" alt="" />
                    </span>
                    DB
                  </span>
                  <span className="orbit__node orbit__node--ai">
                    <img src="/brand/orbit-ai.webp" alt="" loading="lazy" />
                    AI
                  </span>
                </div>
              </article>

              <article
                className="pcard pcard--fill"
                style={{ '--pcard-bg': '#fff' } as React.CSSProperties}
              >
                <div className="pcard__copy">
                  <p className="pcard__kicker">02 / Design → code</p>
                  <h3 className="pcard__title">
                    The design system <em>survives the handoff</em>
                  </h3>
                  <p className="pcard__desc">
                    Reusable Figma components, interaction states and responsive
                    rules stay connected to implementation instead of being
                    reinterpreted from screenshots.
                  </p>
                  <Link className="pcard__link" href="/services/ui-ux-design">
                    From Design to Reality{' '}
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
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
                <figure className="pcard__media pcard__media--fill">
                  <img
                    src="/images/moontech_case_lumina_1795982374953.jpg"
                    width={2178}
                    height={1464}
                    alt="A Figma design next to the matching code"
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </article>

              <article
                className="pcard"
                style={{ '--pcard-bg': '#fdf2e9' } as React.CSSProperties}
              >
                <div className="pcard__copy">
                  <p className="pcard__kicker">03 / full-stack alignment</p>
                  <h3 className="pcard__title">
                    Frontend and backend <em>stay connected</em>
                  </h3>
                  <p className="pcard__desc">
                    We build UI implementation, APIs, databases, and
                    integrations as one system, keeping design and engineering
                    in sync.
                  </p>
                  <Link className="pcard__link" href="/services">
                    PLAN SMARTER{' '}
                    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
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
                <figure className="pcard__media pcard__media--shadow">
                  <img
                    src="/images/moontech_case_apex_1795982377285.jpg"
                    width={1536}
                    height={1024}
                    alt="An interface connected to an API, database and integrations"
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </article>

              <article
                className="pcard"
                style={{ '--pcard-bg': '#ebf2fc' } as React.CSSProperties}
              >
                <div className="pcard__copy">
                  <p className="pcard__kicker">04 / Quality throughout</p>
                  <h3 className="pcard__title">
                    QA is part of the build, <em>not the last week</em>
                  </h3>
                  <p className="pcard__desc">
                    Functional QA, responsive checks, edge states, security and
                    performance review happen alongside development — not after
                    everything is “done.”
                  </p>
                </div>
                <figure className="pcard__media pcard__media--shadow">
                  <img
                    src="/images/moontech_case_velox_1795982378080.jpg"
                    width={2244}
                    height={1350}
                    alt="QA checklist: functional, responsive, edge cases, security and performance"
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </article>

              <article
                className="pcard"
                style={{ '--pcard-bg': '#f4f7fc' } as React.CSSProperties}
              >
                <div className="pcard__copy">
                  <p className="pcard__kicker">05 / Ownership after launch</p>
                  <h3 className="pcard__title">
                    Deployment is a stage, <em>not a goodbye</em>
                  </h3>
                  <p className="pcard__desc">
                    We handle cloud deployment, CI/CD, monitoring and
                    post-launch support so the same context stays with the
                    product after release.
                  </p>
                </div>
                <figure className="pcard__media">
                  <img
                    src="/images/moontech_studio_reel_1795982378926.jpg"
                    width={3608}
                    height={3766}
                    alt="CI/CD to cloud deploy, monitoring and live"
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: '50% 58%' }}
                  />
                </figure>
              </article>

              <article
                className="pcard"
                style={{ '--pcard-bg': '#eef0fa' } as React.CSSProperties}
              >
                <div className="pcard__copy">
                  <p className="pcard__kicker">06 / Support for what’s next</p>
                  <h3 className="pcard__title">
                    Support continues <em>after launch</em>
                  </h3>
                  <p className="pcard__desc">
                    We provide ongoing support, iteration, fixes, and long-term
                    product ownership to help you grow with confidence.
                  </p>
                </div>
                <figure className="pcard__media pcard__media--shadow">
                  <img
                    src="/images/moontech_case_lumina_1795982374953.jpg"
                    width={1536}
                    height={1024}
                    alt="Ongoing engineering support and product iteration"
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </article>
            </div>
          </div>
        </section>

        {/* 11. DELIVERY MODEL COMPARISON TABLE */}
        <section className="sec compare" aria-labelledby="compare-title">
          <img
            className="compare__bg"
            src="/brand/compare-bg.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
          />
          <div className="sec__inner">
            <header className="sec-head sec-head--center" data-reveal="true">
              <p className="eyebrow">
                <span className="eyebrow__badge" aria-hidden="true">
                  <img
                    src="/brand/icon-badge.svg"
                    width={18}
                    height={18}
                    alt=""
                  />
                </span>
                Why MoonTech
              </p>
              <h2 className="display" id="compare-title">
                <span className="display__line">
                  A connected team. Better outcomes.
                </span>
                <em className="display__em">Built to move products forward.</em>
              </h2>
              <p className="sub sub--soft">
                A typical digital product can involve separate strategy, design,
                frontend, backend, QA and deployment teams. MoonTech keeps those
                disciplines in one delivery loop.
              </p>
            </header>

            <div className="cmp-scroll">
              <div
                className="cmp"
                role="table"
                aria-label="Delivery model comparison"
                style={{ '--cols': 6 } as React.CSSProperties}
              >
                <div className="cmp__row cmp__row--head" role="row">
                  <span className="cmp__label" role="columnheader">
                    Delivery Model
                  </span>
                  <span className="cmp__cell" role="columnheader">
                    <span className="cmp__col">Strategy</span>
                  </span>
                  <span className="cmp__cell" role="columnheader">
                    <span className="cmp__col">Design</span>
                  </span>
                  <span className="cmp__cell" role="columnheader">
                    <span className="cmp__col">Engineering</span>
                  </span>
                  <span className="cmp__cell" role="columnheader">
                    <span className="cmp__col">QA</span>
                  </span>
                  <span className="cmp__cell" role="columnheader">
                    <span className="cmp__col">Launch</span>
                  </span>
                  <span className="cmp__cell" role="columnheader">
                    <span className="cmp__col">Support</span>
                  </span>
                </div>

                <div className="cmp__body">
                  {/* MoonTech Row */}
                  <div
                    className="cmp__row cmp__row--zee"
                    role="row"
                    data-reveal="true"
                  >
                    <div className="cmp__label" role="rowheader">
                      <span
                        className="cmp__bubble"
                        style={
                          {
                            '--ring': '#fd5600',
                            '--glow': 'rgba(253, 86, 0, 0.16)',
                          } as React.CSSProperties
                        }
                      >
                        <img
                          src="/brand/mark-z-green.svg"
                          width={55}
                          height={55}
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                      </span>
                      <span className="cmp__name">
                        <strong>
                          <span className="o">M</span>oon
                          <span className="o">T</span>ech
                        </strong>
                        <span>
                          One integrated team across architecture, UI/UX,
                          frontend, backend + AI, SQA, deployment and ongoing
                          support.
                        </span>
                      </span>
                    </div>
                    {[0, 1, 2, 3, 4, 5].map((c) => (
                      <span key={c} className="cmp__cell" role="cell">
                        <img
                          className="cmp__mark"
                          src="/brand/icon-tick-circle.svg"
                          alt="Included"
                        />
                      </span>
                    ))}
                  </div>

                  {/* In-house hiring */}
                  <div className="cmp__row" role="row" data-reveal="true">
                    <div className="cmp__label" role="rowheader">
                      <span
                        className="cmp__bubble"
                        style={
                          {
                            '--ring': '#2563eb',
                            '--glow': 'rgba(37, 99, 235, 0.14)',
                          } as React.CSSProperties
                        }
                      >
                        <img
                          src="/brand/tech/icon-team-3.svg"
                          width={48}
                          height={48}
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                      </span>
                      <span className="cmp__name">
                        <strong>In-house hiring</strong>
                        <span>
                          Deep internal context, but usually needs several
                          specialist hires, onboarding and day-to-day
                          management.
                        </span>
                      </span>
                    </div>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark cmp__mark--check"
                        src="/brand/icon-check.svg"
                        alt="Included"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark cmp__mark--check"
                        src="/brand/icon-check.svg"
                        alt="Included"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark cmp__mark--check"
                        src="/brand/icon-check.svg"
                        alt="Included"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark cmp__mark--dot"
                        src="/brand/icon-dot.svg"
                        alt="Partial"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark cmp__mark--dot"
                        src="/brand/icon-dot.svg"
                        alt="Partial"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark cmp__mark--check"
                        src="/brand/icon-check.svg"
                        alt="Included"
                      />
                    </span>
                  </div>

                  {/* Large agencies */}
                  <div className="cmp__row" role="row" data-reveal="true">
                    <div className="cmp__label" role="rowheader">
                      <span
                        className="cmp__bubble"
                        style={
                          {
                            '--ring': '#0d9488',
                            '--glow': 'rgba(13, 148, 136, 0.14)',
                          } as React.CSSProperties
                        }
                      >
                        <img
                          src="/brand/tech/icon-buildings-3.svg"
                          width={48}
                          height={48}
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                      </span>
                      <span className="cmp__name">
                        <strong>Large agencies</strong>
                        <span>
                          Broad capability, but delivery can involve more
                          layers, handoffs and account-managed communication.
                        </span>
                      </span>
                    </div>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark cmp__mark--check"
                        src="/brand/icon-check.svg"
                        alt="Included"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark cmp__mark--check"
                        src="/brand/icon-check.svg"
                        alt="Included"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark cmp__mark--dot"
                        src="/brand/icon-dot.svg"
                        alt="Partial"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark cmp__mark--dot"
                        src="/brand/icon-dot.svg"
                        alt="Partial"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark cmp__mark--check"
                        src="/brand/icon-check.svg"
                        alt="Included"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark cmp__mark--dot"
                        src="/brand/icon-dot.svg"
                        alt="Partial"
                      />
                    </span>
                  </div>

                  {/* Freelancers */}
                  <div className="cmp__row" role="row" data-reveal="true">
                    <div className="cmp__label" role="rowheader">
                      <span
                        className="cmp__bubble"
                        style={{ '--ring': '#fd5600' } as React.CSSProperties}
                      >
                        <img
                          src="/brand/tech/icon-user-3.svg"
                          width={48}
                          height={48}
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                      </span>
                      <span className="cmp__name">
                        <strong>Freelancers</strong>
                        <span>
                          Fast and flexible for focused tasks; full-cycle
                          consistency, QA and long-term ownership can vary.
                        </span>
                      </span>
                    </div>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark cmp__mark--dot"
                        src="/brand/icon-dot.svg"
                        alt="Partial"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark cmp__mark--check"
                        src="/brand/icon-check.svg"
                        alt="Included"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark cmp__mark--dot"
                        src="/brand/icon-dot.svg"
                        alt="Partial"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark"
                        src="/brand/icon-x-circle.svg"
                        alt="Not covered"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark"
                        src="/brand/icon-x-circle.svg"
                        alt="Not covered"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark cmp__mark--dot"
                        src="/brand/icon-dot.svg"
                        alt="Partial"
                      />
                    </span>
                  </div>

                  {/* DIY / no-code tools */}
                  <div className="cmp__row" role="row" data-reveal="true">
                    <div className="cmp__label" role="rowheader">
                      <span
                        className="cmp__bubble"
                        style={
                          {
                            '--ring': '#fdc72e',
                            '--glow': 'rgba(253, 199, 46, 0.14)',
                          } as React.CSSProperties
                        }
                      >
                        <img
                          src="/brand/tech/icon-box-3.svg"
                          width={48}
                          height={48}
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                      </span>
                      <span className="cmp__name">
                        <strong>DIY / no-code tools</strong>
                        <span>
                          Useful for simple sites and prototypes; limited for
                          complex systems, custom workflows and long-term
                          ownership.
                        </span>
                      </span>
                    </div>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark"
                        src="/brand/icon-x-circle.svg"
                        alt="Not covered"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark cmp__mark--dot"
                        src="/brand/icon-dot.svg"
                        alt="Partial"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark"
                        src="/brand/icon-x-circle.svg"
                        alt="Not covered"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark"
                        src="/brand/icon-x-circle.svg"
                        alt="Not covered"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark cmp__mark--check"
                        src="/brand/icon-check.svg"
                        alt="Included"
                      />
                    </span>
                    <span className="cmp__cell" role="cell">
                      <img
                        className="cmp__mark"
                        src="/brand/icon-x-circle.svg"
                        alt="Not covered"
                      />
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <ul className="cmp-key" aria-hidden="true">
              <li>
                <img
                  className="cmp__mark cmp__mark--check"
                  src="/brand/icon-check.svg"
                  alt=""
                />
                Included
              </li>
              <li>
                <img
                  className="cmp__mark cmp__mark--dot"
                  src="/brand/icon-dot.svg"
                  alt=""
                />
                Partial
              </li>
              <li>
                <img
                  className="cmp__mark"
                  src="/brand/icon-x-circle.svg"
                  alt=""
                />
                Not covered
              </li>
            </ul>
          </div>
        </section>

        {/* 12. SHOWREEL / MULTI-ROW PRODUCT TICKER */}
        <section className="sec showreel" aria-labelledby="showreel-title">
          <div className="sec__inner showreel__inner">
            <header className="sec-head sec-head--center" data-reveal="true">
              <p className="eyebrow">
                <span className="eyebrow__badge" aria-hidden="true">
                  <img
                    src="/brand/icon-badge.svg"
                    width={18}
                    height={18}
                    alt=""
                  />
                </span>
                More of what we build
              </p>
              <h2 className="display" id="showreel-title">
                <span className="display__line">
                  Different problems. One product team.
                </span>
                <em className="display__em">From first idea to what ships.</em>
              </h2>
              <p className="sub sub--soft">
                A quick reel across the products, interfaces and systems we help
                clients plan, design, build, test and launch.
              </p>
            </header>

            <div
              className="loop ticker"
              data-dir="left"
              aria-label="Capabilities"
              role="region"
            >
              <div
                className="loop__track"
                style={{ '--dur': '40.00s' } as React.CSSProperties}
              >
                {[0, 1].map((dup) => (
                  <ul
                    key={dup}
                    className="loop__set"
                    aria-hidden={dup === 1 ? 'true' : undefined}
                  >
                    <li>
                      <span>Product Strategy</span>
                    </li>
                    <li>
                      <span>UI/UX Design</span>
                    </li>
                    <li>
                      <span>Design Systems</span>
                    </li>
                    <li>
                      <span>SaaS Platforms</span>
                    </li>
                    <li>
                      <span>AI Products</span>
                    </li>
                    <li>
                      <span>Mobile Apps</span>
                    </li>
                    <li>
                      <span>CRM &amp; Internal Tools</span>
                    </li>
                  </ul>
                ))}
              </div>
            </div>

            <div
              className="loop ticker ticker--media"
              data-dir="left"
              aria-label="Recent product work"
              role="region"
            >
              <div
                className="loop__track"
                style={{ '--dur': '40.00s' } as React.CSSProperties}
              >
                {[0, 1].map((dup) => (
                  <ul
                    key={dup}
                    className="loop__set"
                    aria-hidden={dup === 1 ? 'true' : undefined}
                  >
                    <li>
                      <img
                        src="/images/moontech_case_lumina_1795982374953.jpg"
                        width={1199}
                        height={686}
                        alt="Calliana Virtual Receptionist Workspace"
                        loading="lazy"
                        decoding="async"
                      />
                    </li>
                    <li>
                      <img
                        src="/images/moontech_case_apex_1795982377285.jpg"
                        width={1200}
                        height={1456}
                        alt="Supreme Prospects Athletic Recruitment"
                        loading="lazy"
                        decoding="async"
                      />
                    </li>
                    <li>
                      <img
                        src="/images/moontech_case_velox_1795982378080.jpg"
                        width={1199}
                        height={800}
                        alt="Nexus Courier Logistics Control Tower"
                        loading="lazy"
                        decoding="async"
                      />
                    </li>
                    <li>
                      <img
                        src="/images/moontech_studio_reel_1795982378926.jpg"
                        width={736}
                        height={546}
                        alt="MoonTech Engineering Studio"
                        loading="lazy"
                        decoding="async"
                      />
                    </li>
                  </ul>
                ))}
              </div>
            </div>

            <div
              className="loop ticker ticker--navy"
              data-dir="right"
              aria-label="Engineering services"
              role="region"
            >
              <div
                className="loop__track"
                style={{ '--dur': '40.00s' } as React.CSSProperties}
              >
                {[0, 1].map((dup) => (
                  <ul
                    key={dup}
                    className="loop__set"
                    aria-hidden={dup === 1 ? 'true' : undefined}
                  >
                    <li>
                      <span>System Architecture</span>
                    </li>
                    <li>
                      <span>Backend Development</span>
                    </li>
                    <li>
                      <span>Frontend Development</span>
                    </li>
                    <li>
                      <span>SQA &amp; Security</span>
                    </li>
                    <li>
                      <span>Cloud &amp; DevOps</span>
                    </li>
                    <li>
                      <span>Deployment</span>
                    </li>
                    <li>
                      <span>Ongoing Support</span>
                    </li>
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 13. FAQ SECTION */}
        <FaqSection />

        {/* 14. PROJECT INQUIRY SECTION */}
        <InquirySection />
      </main>

      {/* 15. FOOTER */}
      <SiteFooter />

      {/* STUDIO REEL LIGHTBOX MODAL */}
      {reelModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Inside MoonTech Studio"
          onClick={() => setReelModalOpen(false)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#0e0e0d] text-white rounded-xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#fd5600] font-semibold">
                  CLIENT VIDEO &amp; STUDIO REEL
                </p>
                <h3 className="text-lg font-semibold">
                  Marlin, Principal of MBMG LLC — Working with MoonTech
                </h3>
              </div>
              <button
                type="button"
                suppressHydrationWarning
                className="px-3 py-1.5 text-sm rounded bg-white/10 hover:bg-white/20"
                onClick={() => setReelModalOpen(false)}
              >
                Close
              </button>
            </div>
            <div className="p-6 space-y-4">
              <img
                src="/images/moontech_studio_reel_1795982378926.jpg"
                alt="MoonTech Studio Team"
                className="w-full h-72 object-cover rounded-lg"
              />
              <p className="text-sm text-gray-300 leading-relaxed">
                “A senior product team stays close from the first question to
                launch and beyond — fewer handoffs, clearer decisions, and
                better momentum.”
              </p>
              <div className="flex justify-end gap-3 pt-2">
                <a
                  href="#contact"
                  className="btn btn--primary"
                  onClick={() => setReelModalOpen(false)}
                >
                  <span>Start a Project With Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
