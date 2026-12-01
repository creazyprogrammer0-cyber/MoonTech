import React from 'react';
import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="sec footer" aria-label="Site footer">
      <div className="footer__inner">
        <div className="footer__top">
          <img
            className="footer__mark"
            src="/brand/footer/mark.svg"
            width={355}
            height={344}
            alt=""
            aria-hidden="true"
          />
          <div className="footer__brand">
            <img
              className="footer__logo"
              src="/brand/footer/logo.svg"
              width={180}
              height={60}
              alt="MoonTech"
            />
            <p className="footer__about">
              A technology studio working across strategy, product design and
              engineering — for teams building what comes next.
            </p>
            <div className="footer__pill">
              <a className="footer__email" href="mailto:hello@moontech.studio">
                hello@moontech.studio
              </a>
              <Link className="footer__start" href="/contact">
                START A PROJECT
                <span className="footer__start-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M7 17 17 7M8.5 7H17v8.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
            </div>
          </div>

          <nav className="footer__col" aria-label="NAVIGATE">
            <p className="footer__heading">NAVIGATE</p>
            <ul>
              <li>
                <Link href="/work">Our Work</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/how-we-work">How We Work</Link>
              </li>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/careers">Careers</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>

          <nav className="footer__col" aria-label="SERVICES">
            <p className="footer__heading">SERVICES</p>
            <ul>
              <li>
                <Link href="/services/system-architecture-planning">
                  System Architecture &amp; Planning
                </Link>
              </li>
              <li>
                <Link href="/services/ui-ux-design">UI/UX Design</Link>
              </li>
              <li>
                <Link href="/services/backend-development-ai">
                  Backend Development &amp; AI
                </Link>
              </li>
              <li>
                <Link href="/services/frontend-development">
                  Frontend Development
                </Link>
              </li>
              <li>
                <Link href="/services/sqa-security-testing">
                  SQA &amp; Security
                </Link>
              </li>
              <li>
                <Link href="/services/deployment-ongoing-support">
                  Deployment &amp; Ongoing Support
                </Link>
              </li>
              <li>
                <Link href="/services/cybersecurity-blockchain">
                  Cybersecurity &amp; Blockchain
                </Link>
              </li>
            </ul>
          </nav>

          <nav className="footer__col" aria-label="CONTACT">
            <p className="footer__heading">CONTACT</p>
            <ul>
              <li>
                <a href="mailto:hello@moontech.studio">hello@moontech.studio</a>
              </li>
              <li>
                <span>Dhaka, Bangladesh</span>
              </li>
              <li>
                <span>Working worldwide</span>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer__bar">
          <p className="footer__copy">
            © All the rights reserved to @MoonTech
          </p>
          <ul className="footer__socials">
            <li>
              <a
                className="footer__social"
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <img
                  src="/brand/footer/facebook.svg"
                  width={16}
                  height={16}
                  alt=""
                />
              </a>
            </li>
            <li>
              <a
                className="footer__social"
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
              >
                <img
                  src="/brand/footer/twitter.svg"
                  width={16}
                  height={16}
                  alt=""
                />
              </a>
            </li>
            <li>
              <a
                className="footer__social"
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <img
                  src="/brand/footer/instagram.svg"
                  width={16}
                  height={16}
                  alt=""
                />
              </a>
            </li>
            <li>
              <a
                className="footer__social"
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <img
                  src="/brand/footer/linkedin.svg"
                  width={16}
                  height={16}
                  alt=""
                />
              </a>
            </li>
          </ul>
          <p className="footer__legal">
            <Link href="/contact">Terms of Use</Link>
            <span className="footer__sep" aria-hidden="true">
              {' '}
              ⁍{' '}
            </span>
            <Link href="/contact">Privacy Policy</Link>
            <span className="footer__sep" aria-hidden="true">
              {' '}
              ⁍{' '}
            </span>
            <Link href="/work">Sitemap</Link>
          </p>
        </div>
      </div>

      <div className="footer__wordmark" aria-hidden="true">
        <div className="footer__wordmark-row">
          <span className="wordmark wordmark--footer">
            <img
              src="/brand/footer/moontech-wordmark.svg"
              alt=""
              loading="lazy"
              style={
                {
                  '--t': '14%',
                  '--r': '2%',
                  '--b': '14%',
                  '--l': '2%',
                } as React.CSSProperties
              }
            />
          </span>
          <span className="footer__studio">studio</span>
        </div>
      </div>
    </footer>
  );
}
