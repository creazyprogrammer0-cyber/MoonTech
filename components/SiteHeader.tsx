'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

function RollLink({
  href,
  label,
  hasPopup,
  isCurrent,
}: {
  href: string;
  label: string;
  hasPopup?: boolean;
  isCurrent?: boolean;
}) {
  return (
    <Link
      className="roll"
      href={href}
      aria-haspopup={hasPopup ? 'true' : undefined}
      aria-current={isCurrent ? 'page' : undefined}
    >
      <span className="roll__clip">
        <span className="roll__track">
          <span>{label}</span>
          <span aria-hidden="true">{label}</span>
        </span>
      </span>
    </Link>
  );
}

const MENU_SERVICES = [
  {
    slug: 'system-architecture-planning',
    icon: '/brand/menu/layers-3.svg',
    name: 'System architecture & planning',
    note: 'Architecture blueprint',
    isLast: false,
  },
  {
    slug: 'ui-ux-design',
    icon: '/brand/menu/pen-tool.svg',
    name: 'UI/UX design',
    note: 'Product experience',
    isLast: false,
  },
  {
    slug: 'backend-development-ai',
    icon: '/brand/menu/file-code-2.svg',
    name: 'Backend development & AI',
    note: 'Connected services',
    isLast: true,
  },
  {
    slug: 'frontend-development',
    icon: '/brand/menu/monitor-smartphone.svg',
    name: 'Frontend development',
    note: 'Responsive interfaces',
    isLast: false,
  },
  {
    slug: 'sqa-security-testing',
    icon: '/brand/menu/square-mouse-pointer.svg',
    name: 'SQA & security testing',
    note: 'Release readiness',
    isLast: false,
  },
  {
    slug: 'deployment-ongoing-support',
    icon: '/brand/menu/cloud-cog.svg',
    name: 'Deployment & ongoing support',
    note: 'Continuous improvement',
    isLast: true,
  },
  {
    slug: 'cybersecurity-blockchain',
    icon: '/brand/menu/shield-check.svg',
    name: 'Cybersecurity & blockchain',
    note: 'Security first, Web3 where it fits',
    isLast: true,
  },
];

export default function SiteHeader({ darkHero = false }: { darkHero?: boolean }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDarkHeroRoute =
    darkHero || (pathname ? pathname.startsWith('/services') : false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerClasses = [
    'site-header',
    isDarkHeroRoute && !scrolled ? 'is-on-dark' : '',
    scrolled ? 'is-scrolled' : '',
    mobileOpen ? 'is-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className={headerClasses}>
        <div className="nav">
          <div className="nav__inner">
            <Link className="logo" href="/" aria-label="MoonTech home">
              <img
                src="/brand/logo-zeetech.svg"
                width={180}
                height={60}
                alt="MoonTech"
              />
              <img
                className="logo__light"
                src="/brand/logo-zeetech-light.svg"
                width={180}
                height={60}
                alt=""
              />
            </Link>

            <nav className="nav__links" aria-label="Primary">
              <RollLink
                href="/work"
                label="Our Work"
                isCurrent={pathname?.startsWith('/work')}
              />

              <div className="nav__drop">
                <RollLink
                  href="/services"
                  label="Services"
                  hasPopup
                  isCurrent={pathname?.startsWith('/services')}
                />
                <div className="svc-menu">
                  <p className="svc-menu__label">Services</p>
                  <ul className="svc-menu__grid">
                    {MENU_SERVICES.map((svc) => (
                      <li
                        key={svc.slug}
                        className={svc.isLast ? 'is-last' : undefined}
                      >
                        <Link
                          className="svc-menu__item"
                          href={`/services/${svc.slug}`}
                        >
                          <img
                            src={svc.icon}
                            width={32}
                            height={32}
                            alt=""
                          />
                          <span className="svc-menu__copy">
                            <span className="svc-menu__name">
                              {svc.name} →
                            </span>
                            <span className="svc-menu__note">{svc.note}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <RollLink
                href="/how-we-work"
                label="How We Work"
                isCurrent={pathname === '/how-we-work'}
              />
              <RollLink
                href="/about"
                label="About Us"
                isCurrent={pathname === '/about'}
              />
              <RollLink
                href="/careers"
                label="Careers"
                isCurrent={pathname === '/careers'}
              />
              <RollLink
                href="/contact"
                label="Contact Us"
                isCurrent={pathname === '/contact'}
              />
            </nav>

            <Link className="btn btn--primary btn--nav" href="/contact">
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

            <button
              className="nav__burger"
              type="button"
              suppressHydrationWarning
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span />
              <span />
            </button>

            <div
              className="mobile-menu"
              id="mobile-menu"
              hidden={!mobileOpen}
            >
              <Link href="/work" onClick={() => setMobileOpen(false)}>
                Our Work
              </Link>
              <div className="mobile-menu__group">
                <Link href="/services" onClick={() => setMobileOpen(false)}>
                  Services
                </Link>
                <ul className="mobile-menu__sub">
                  {MENU_SERVICES.map((svc) => (
                    <li key={svc.slug}>
                      <Link
                        href={`/services/${svc.slug}`}
                        onClick={() => setMobileOpen(false)}
                      >
                        {svc.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <Link href="/how-we-work" onClick={() => setMobileOpen(false)}>
                How We Work
              </Link>
              <Link href="/about" onClick={() => setMobileOpen(false)}>
                About Us
              </Link>
              <Link href="/careers" onClick={() => setMobileOpen(false)}>
                Careers
              </Link>
              <Link href="/contact" onClick={() => setMobileOpen(false)}>
                Contact Us
              </Link>
              <Link
                className="btn btn--primary"
                href="/contact"
                onClick={() => setMobileOpen(false)}
              >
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
        </div>
      </header>
    </>
  );
}
