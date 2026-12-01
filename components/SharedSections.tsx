'use client';

import React, { useState, useEffect } from 'react';
import { FAQ_ITEMS } from '@/lib/moontech-data';

export function RotatingStamp() {
  return (
    <div className="stamp" aria-hidden="true">
      <img
        className="stamp__outer"
        src="/brand/stamp-ring-outer.svg"
        width={315}
        height={315}
        alt=""
      />
      <img
        className="stamp__inner"
        src="/brand/stamp-ring-inner.svg"
        width={210}
        height={210}
        alt=""
      />
      <img
        className="stamp__dot"
        src="/brand/stamp-dot.svg"
        width={13}
        height={13}
        alt=""
      />
      <span className="stamp__title">
        MOONTECH
        <br />
        DIGITAL PARTNERS
      </span>
      <span className="stamp__small">
        IDEAS
        <br />
        SYSTEMS
        <br />
        REAL IMPACT
      </span>
    </div>
  );
}

const TESTIMONIAL_SLIDES = [
  {
    id: 'story-1',
    type: 'photo' as const,
    photo: '/images/moontech_client_portrait_1795982380539.jpg',
    quote:
      '“MoonTech delivered an exceptional virtual receptionist call workspace and practice portal. Everything our agents need during a live call now sits cleanly on one screen.”',
    name: 'Mitch Donovan',
    role: 'CEO & Founder, Calliana — United States · Verified Client',
    platform: 'Verified Client Review',
  },
  {
    id: 'story-2',
    type: 'rcard' as const,
    initial: 'B',
    score: '5.0',
    halfStar: false,
    quote:
      '“Built a super sleek, dark-mode SaaS web app landing page and multi-role platform for my startup. Recommended.”',
    name: 'barbara_mo',
    role: 'SaaS platform & landing page · 7 days — United States',
    platform: 'Verified review',
  },
  {
    id: 'story-3',
    type: 'rcard' as const,
    initial: 'E',
    score: '5.0',
    halfStar: false,
    quote:
      '“I asked for a new dashboard design and engineering system, did it on time, and appreciate the attention to detail. Thank you for helping us launch cleanly.”',
    name: 'ermastover',
    role: 'Dashboard design & engineering · Ongoing collaboration — United States',
    platform: 'Verified review',
  },
  {
    id: 'story-4',
    type: 'rcard' as const,
    initial: 'D',
    score: '4.9',
    halfStar: true,
    quote:
      '“Excelente atención, muy colaborador, trabajo excelente y rápido. (In English: Excellent service, very collaborative, excellent and fast work.)”',
    name: 'danilesaurdanet',
    role: 'Full-stack web application · 5 weeks · Ongoing collaboration',
    platform: 'Verified review',
  },
];

export function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TESTIMONIAL_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const handlePrev = () => {
    setActiveIdx(
      (prev) =>
        (prev - 1 + TESTIMONIAL_SLIDES.length) % TESTIMONIAL_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % TESTIMONIAL_SLIDES.length);
  };

  return (
    <section
      className="sec testi"
      id="testimonials"
      aria-labelledby="testi-title"
    >
      <div className="sec__inner">
        <div className={`testi__slider ${paused ? 'is-paused' : ''}`}>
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
                Client Stories
              </p>
              <h2 className="display" id="testi-title">
                <span className="display__line">VERIFIED CLIENT</span>
                <em className="display__em">ENDORSEMENTS.</em>
              </h2>
            </div>

            <div className="sec-head__aside">
              <div className="arrows">
                <button
                  className="arrow"
                  type="button"
                  suppressHydrationWarning
                  aria-label="Previous story"
                  onClick={handlePrev}
                >
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M19 12H5M11 6l-6 6 6 6"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  className="arrow"
                  type="button"
                  suppressHydrationWarning
                  aria-label="Next story"
                  onClick={handleNext}
                >
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M5 12h14M13 6l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  className="testi__toggle"
                  type="button"
                  suppressHydrationWarning
                  aria-label="Pause the stories"
                  aria-pressed={paused}
                  onClick={() => setPaused((p) => !p)}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M8 5h3v14H8zM13 5h3v14h-3z"
                      fill="currentColor"
                    />
                  </svg>
                </button>
              </div>
              <p className="sub sub--narrow">
                We value each and every client’s feedback which helps us to
                improve.
              </p>
            </div>
          </header>

          <div
            className="testi__dots"
            role="group"
            aria-label="Choose a story"
          >
            {TESTIMONIAL_SLIDES.map((s, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  suppressHydrationWarning
                  className={`testi__dot ${isActive ? 'is-active' : ''} ${
                    isActive && !paused ? 'is-running' : ''
                  }`}
                  aria-label={`Story ${idx + 1} of ${TESTIMONIAL_SLIDES.length}`}
                  aria-current={isActive ? 'true' : 'false'}
                  style={{ '--dur': '6000ms' } as React.CSSProperties}
                  onClick={() => setActiveIdx(idx)}
                >
                  <span />
                </button>
              );
            })}
          </div>

          <div className="testi__viewport">
            <div
              className="testi__track"
              aria-live="off"
              style={
                {
                  '--active-idx': activeIdx,
                } as React.CSSProperties
              }
            >
              {TESTIMONIAL_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <article
                    key={slide.id}
                    className={`testi__slide ${isActive ? 'is-active' : ''}`}
                    aria-roledescription="slide"
                    aria-label={`Story ${idx + 1} of ${TESTIMONIAL_SLIDES.length}`}
                    aria-hidden={!isActive}
                    onClick={() => {
                      if (!isActive) setActiveIdx(idx);
                    }}
                  >
                    <figure className="testi__media">
                      {slide.type === 'photo' ? (
                        <img
                          src={slide.photo}
                          width={1236}
                          height={1272}
                          alt={slide.name}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="rcard">
                          <span className="rcard__avatar" aria-hidden="true">
                            {slide.initial}
                          </span>
                          <p className="rcard__rating">
                            <span
                              className="stars"
                              role="img"
                              aria-label={`Rated ${slide.score} out of 5`}
                            >
                              <span className="star">
                                <img src="/brand/star-full.svg" alt="" />
                              </span>
                              <span className="star">
                                <img src="/brand/star-full.svg" alt="" />
                              </span>
                              <span className="star">
                                <img src="/brand/star-full.svg" alt="" />
                              </span>
                              <span className="star">
                                <img src="/brand/star-full.svg" alt="" />
                              </span>
                              <span className="star">
                                <img
                                  src={
                                    slide.halfStar
                                      ? '/brand/star-half.svg'
                                      : '/brand/star-full.svg'
                                  }
                                  alt=""
                                />
                              </span>
                            </span>
                            <strong>{slide.score}</strong>
                          </p>
                          <p className="rcard__platform">{slide.platform}</p>
                          <a className="rcard__verify" href="#contact">
                            Verified Client
                            <svg
                              viewBox="0 0 24 24"
                              width={14}
                              height={14}
                              aria-hidden="true"
                            >
                              <path
                                d="M7 17 17 7M8 7h9v9"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </a>
                        </div>
                      )}
                    </figure>

                    <div className="testi__body">
                      <blockquote className="testi__quote">
                        <p>{slide.quote}</p>
                      </blockquote>
                      <div className="testi__person">
                        <div>
                          <p className="testi__name">{slide.name}</p>
                          <p className="testi__role">{slide.role}</p>
                          {slide.type === 'photo' && (
                            <a className="testi__verify" href="#contact">
                              Verified Client Endorsement
                              <svg
                                viewBox="0 0 24 24"
                                width={14}
                                height={14}
                                aria-hidden="true"
                              >
                                <path
                                  d="M7 17 17 7M8 7h9v9"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section className="sec faq" id="faq" aria-labelledby="faq-title">
      <img
        className="faq__knot"
        src="/brand/faq-knot.webp"
        width={501}
        height={511}
        alt=""
        aria-hidden="true"
        loading="lazy"
      />
      <RotatingStamp />

      <div className="sec__inner">
        <header className="sec-head sec-head--split" data-reveal="true">
          <div className="sec-head__main faq__main">
            <p className="eyebrow">
              <span className="eyebrow__badge" aria-hidden="true">
                <img
                  src="/brand/icon-badge.svg"
                  width={18}
                  height={18}
                  alt=""
                />
              </span>
              FAQ / Before we start
            </p>
            <h2 className="display" id="faq-title">
              Questions before we build?{' '}
              <em className="display__em">Good. Ask them early.</em>
            </h2>
          </div>
          <div className="sec-head__aside">
            <p className="sub">
              Clear answers on scope, product design, engineering, AI, QA and
              what happens after launch.
            </p>
          </div>
        </header>

        <div className="faq__body">
          <aside className="help" data-reveal="true">
            <img
              src="/images/moontech_case_velox_1795982378080.jpg"
              width={736}
              height={414}
              alt=""
              loading="lazy"
              decoding="async"
              className="help__bg"
            />
            <span className="help__avatars" aria-hidden="true">
              <img
                src="/images/moontech_founder_portrait_1795982380916.jpg"
                width={928}
                height={1152}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <img
                src="/images/moontech_client_portrait_1795982380539.jpg"
                width={1376}
                height={768}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <img
                src="/images/moontech_studio_reel_1795982378926.jpg"
                width={1264}
                height={848}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </span>
            <h3 className="help__title">
              Still figuring out the brief?{' '}
              <em>That’s a valid starting point.</em>
            </h3>
            <p className="help__text">
              Tell us what exists, what feels stuck, and what you want the
              product to do next. We can help define the right first step.
            </p>
            <a className="btn btn--signal" href="#contact">
              <span>START A CONVERSATION</span>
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
          </aside>

          <div className="acc">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIdx === idx;
              const qId = `faq-q-${idx}`;
              const aId = `faq-a-${idx}`;
              return (
                <div
                  key={idx}
                  className={`acc__item ${isOpen ? 'is-open' : ''}`}
                >
                  <h3 className="acc__q">
                    <button
                      type="button"
                      suppressHydrationWarning
                      id={qId}
                      aria-expanded={isOpen}
                      aria-controls={aId}
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    >
                      {item.q}
                      <span className="acc__icon" aria-hidden="true">
                        <img
                          className="acc__plus"
                          src="/brand/icon-plus.svg"
                          alt=""
                        />
                        <img
                          className="acc__minus"
                          src="/brand/icon-minus.svg"
                          alt=""
                        />
                      </span>
                    </button>
                  </h3>
                  <div
                    className="acc__panel"
                    id={aId}
                    role="region"
                    aria-labelledby={qId}
                  >
                    <div>
                      <p>{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function InquirySection({
  full = false,
  mode = 'project',
}: {
  full?: boolean;
  mode?: 'project' | 'careers';
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dial, setDial] = useState('+880');
  const [phone, setPhone] = useState('');
  const [budget, setBudget] = useState('$10k - $20k');
  const [details, setDetails] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !details.trim()) {
      setStatusMsg('Please fill in your name, email, and project details.');
      return;
    }
    setStatusMsg(
      `Thank you, ${name}! Your message has been received by MoonTech Studio. We’ll reply within 1 business day.`
    );
  };

  const budgetOptions = [
    'Less than $5k',
    '$5k - $10k',
    '$10k - $20k',
    '$20k - $50k',
    'More than $50k',
  ];

  return (
    <section
      className={`sec inquiry ${full ? 'inquiry--full' : ''}`}
      id="contact"
      aria-labelledby="inquiry-title"
    >
      <div className="sec__inner">
        {full ? (
          <h2 className="visually-hidden" id="inquiry-title">
            Tell us what you’re building.
          </h2>
        ) : (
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
              Start a project / Project inquiry
            </p>
            <h2 className="display" id="inquiry-title">
              <span className="display__line">
                Tell us what you’re building.
              </span>
              <em className="display__em">A few useful details are enough.</em>
            </h2>
            <p className="sub">
              We use the context to understand the problem before suggesting
              scope, timeline or the right next step.
            </p>
          </header>
        )}

        <div className="inquiry__card" data-reveal="true">
          <div className="inquiry__side">
            <div className="inquiry__prep">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow__badge" aria-hidden="true">
                  <img
                    src="/brand/icon-badge.svg"
                    width={18}
                    height={18}
                    alt=""
                  />
                </span>
                Before you send it
              </p>
              <h3 className="inquiry__title">
                {mode === 'careers'
                  ? 'Three things help us get to know you.'
                  : 'Three things make the first conversation useful.'}
              </h3>
              <ol className="steps">
                {mode === 'careers' ? (
                  <>
                    <li>
                      <span className="steps__num">01</span>
                      <span>
                        <strong>What do you do best?</strong>
                        The craft you bring — design, engineering, quality or
                        planning.
                      </span>
                    </li>
                    <li>
                      <span className="steps__num">02</span>
                      <span>
                        <strong>What have you built?</strong>A portfolio, a
                        repository or a product you worked on.
                      </span>
                    </li>
                    <li>
                      <span className="steps__num">03</span>
                      <span>
                        <strong>What would you like to work on?</strong>
                        The kind of products and teams that bring out your best
                        work.
                      </span>
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <span className="steps__num">01</span>
                      <span>
                        <strong>What exists today?</strong>A new idea, a current
                        product, or a system that already has users.
                      </span>
                    </li>
                    <li>
                      <span className="steps__num">02</span>
                      <span>
                        <strong>What is getting in the way?</strong>
                        User problems, technical debt, missing workflows, or
                        delivery bottlenecks.
                      </span>
                    </li>
                    <li>
                      <span className="steps__num">03</span>
                      <span>
                        <strong>What should change?</strong>
                        The result you want for users, the team, or the
                        business.
                      </span>
                    </li>
                  </>
                )}
              </ol>
            </div>

            <figure className="inquiry__person">
              <img
                src="/images/moontech_founder_portrait_1795982380916.jpg"
                width={1023}
                height={1537}
                alt="Arif Mahmud"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <strong>Arif Mahmud</strong>
                <span>CEO &amp; Founder</span>
              </figcaption>
            </figure>
          </div>

          <form
            className="form"
            noValidate
            suppressHydrationWarning
            onSubmit={handleSubmit}
          >
            <div className="field">
              <label htmlFor="f-name">Full Name</label>
              <input
                id="f-name"
                type="text"
                suppressHydrationWarning
                autoComplete="name"
                placeholder="E.G. ALEX MORGAN"
                required
                maxLength={120}
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form__row">
              <div className="field">
                <label htmlFor="f-email">Your Email</label>
                <input
                  id="f-email"
                  type="email"
                  suppressHydrationWarning
                  autoComplete="email"
                  placeholder="yourmail@gmail.com"
                  required
                  maxLength={160}
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="f-phone">Whatsapp Number</label>
                <div className="field__phone">
                  <img
                    src="/brand/icon-whatsapp.svg"
                    width={20}
                    height={20}
                    alt=""
                    aria-hidden="true"
                  />
                  <select
                    name="dial"
                    aria-label="Country code"
                    suppressHydrationWarning
                    value={dial}
                    onChange={(e) => setDial(e.target.value)}
                  >
                    <option value="+880">+880</option>
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                    <option value="+61">+61</option>
                    <option value="+91">+91</option>
                    <option value="+971">+971</option>
                    <option value="+966">+966</option>
                    <option value="+49">+49</option>
                  </select>
                  <input
                    id="f-phone"
                    type="tel"
                    suppressHydrationWarning
                    autoComplete="tel-national"
                    placeholder="123 456 7890"
                    maxLength={30}
                    name="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {mode !== 'careers' && (
              <fieldset className="field budget">
                <legend>Project Budget</legend>
                <div className="budget__chips">
                  {budgetOptions.map((opt) => (
                    <label key={opt}>
                      <input
                        type="radio"
                        suppressHydrationWarning
                        name="budget"
                        value={opt}
                        checked={budget === opt}
                        onChange={() => setBudget(opt)}
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            <div className="field">
              <label htmlFor="f-details">Project Details</label>
              <textarea
                id="f-details"
                name="details"
                suppressHydrationWarning
                rows={3}
                placeholder="I want to redesign my website....."
                required
                maxLength={5000}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
              />
            </div>

            <div className="form__actions">
              <button
                className="btn btn--secondary"
                type="submit"
                suppressHydrationWarning
              >
                <span>
                  {mode === 'careers' ? 'Share interest' : 'Send Inquiry'}
                </span>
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
              </button>
              <p className="form__status" role="status" aria-live="polite">
                {statusMsg}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
