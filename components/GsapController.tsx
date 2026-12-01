'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function GsapController() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Hero [data-intro] staggered entrance
      const introEls = gsap.utils.toArray<HTMLElement>('[data-intro="true"]');
      if (introEls.length > 0) {
        gsap.fromTo(
          introEls,
          {
            y: 32,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      // 2. ScrollTrigger reveals for all [data-reveal="true"] elements
      const revealEls = gsap.utils.toArray<HTMLElement>('[data-reveal="true"]');
      revealEls.forEach((el) => {
        gsap.fromTo(
          el,
          {
            y: 40,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // 3. Staggered cards and grid items (.case, .stage, .pcard, .card, .area, .wcard, .svc-row)
      const cardGroups = gsap.utils.toArray<HTMLElement>(
        '.work__list, .build__cards, .principles__grid, .cards__grid, .areas__grid, .wgrid__list, .svc-deliver'
      );
      cardGroups.forEach((group) => {
        const children = Array.from(group.children) as HTMLElement[];
        if (children.length === 0) return;
        gsap.fromTo(
          children,
          {
            y: 36,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // 4. Animated stat counters (.stat__num[data-count])
      const statNums = gsap.utils.toArray<HTMLElement>(
        '.stat__num[data-count]'
      );
      statNums.forEach((numEl) => {
        const target = parseFloat(numEl.getAttribute('data-count') || '0');
        const suffix = numEl.getAttribute('data-suffix') || '';
        if (!target) return;

        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: numEl,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
          onUpdate: () => {
            numEl.textContent = `${Math.round(counter.val)}${suffix}`;
          },
        });
      });

      // 5. SVG wire draw-in animation in .build__wires
      const wires = gsap.utils.toArray<SVGPathElement>('.build__wires .wire');
      if (wires.length > 0) {
        wires.forEach((path) => {
          try {
            const len = path.getTotalLength();
            gsap.set(path, {
              strokeDasharray: len,
              strokeDashoffset: len,
            });
            gsap.to(path, {
              strokeDashoffset: 0,
              duration: 1.4,
              ease: 'power2.inOut',
              scrollTrigger: {
                trigger: '.build__map',
                start: 'top 80%',
                toggleActions: 'play none none none',
              },
            });
          } catch {
            // fallback if SVG path not rendered
          }
        });
      }

      // 6. Selected Work sticky bar (.work__bar.stick-bar) and active project counter (01..03)
      const stickBar = document.querySelector<HTMLElement>('.work__bar.stick-bar');
      const countEl = document.querySelector<HTMLElement>('.work__bar-count');
      const caseCards = gsap.utils.toArray<HTMLElement>('.work__list .case');
      if (stickBar && caseCards.length > 0) {
        ScrollTrigger.create({
          trigger: '.work__list',
          start: 'top 120px',
          end: 'bottom 240px',
          onToggle: (self) => {
            stickBar.classList.toggle('is-stuck', self.isActive);
          },
        });

        caseCards.forEach((card, idx) => {
          ScrollTrigger.create({
            trigger: card,
            start: 'top 55%',
            end: 'bottom 55%',
            onEnter: () => {
              if (countEl) {
                countEl.innerHTML = `0${idx + 1} <span>/ 0${caseCards.length}</span>`;
              }
            },
            onEnterBack: () => {
              if (countEl) {
                countEl.innerHTML = `0${idx + 1} <span>/ 0${caseCards.length}</span>`;
              }
            },
          });
        });
      }

      // 7. Subtle parallax on section media frames (.story__img img, .case__media img)
      const parallaxImgs = gsap.utils.toArray<HTMLElement>(
        '.case__media img, .reel__poster'
      );
      parallaxImgs.forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.06 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      // 7. Magnetic hover physics on primary CTA buttons
      const magneticBtns = gsap.utils.toArray<HTMLElement>(
        '.btn--primary, .btn--signal, .btn--ink'
      );
      magneticBtns.forEach((btn) => {
        const xTo = gsap.quickTo(btn, 'x', {
          duration: 0.4,
          ease: 'power3.out',
        });
        const yTo = gsap.quickTo(btn, 'y', {
          duration: 0.4,
          ease: 'power3.out',
        });

        const onMove = (e: MouseEvent) => {
          const rect = btn.getBoundingClientRect();
          const relX = e.clientX - (rect.left + rect.width / 2);
          const relY = e.clientY - (rect.top + rect.height / 2);
          xTo(relX * 0.18);
          yTo(relY * 0.22);
        };

        const onLeave = () => {
          xTo(0);
          yTo(0);
        };

        btn.addEventListener('mousemove', onMove);
        btn.addEventListener('mouseleave', onLeave);
      });

      // 8. Horizontal scroll progress bar scrubbed across #main sections
      const progressBar = document.querySelector<HTMLElement>(
        '.main-scroll-progress__bar'
      );
      const mainContainer = document.getElementById('main');
      if (progressBar && mainContainer) {
        gsap.fromTo(
          progressBar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: mainContainer,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.15,
            },
          }
        );
      }
    });

    return () => {
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
