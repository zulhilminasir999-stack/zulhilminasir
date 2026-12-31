import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { WordsStagger } from "../registry/spell-ui/words-stagger";

export function CreativeApproach() {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRef = useRef<HTMLDivElement>(null);
  const mobileHeadingRef = useRef<HTMLHeadingElement>(null);
  const desktopHeadingRef = useRef<HTMLHeadingElement>(null);
  const isMobileTitleInView = useInView(mobileHeadingRef, { once: false, amount: 0.2 });
  const isDesktopTitleInView = useInView(desktopHeadingRef, { once: false, amount: 0.2 });
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    let ticking = false;
    let rafId = 0;

    const updateOpacity = () => {
      ticking = false;
      const windowHeight = window.innerHeight;
      const windowWidth = window.innerWidth;
      const isMobile = windowWidth < 768;
      
      const titleBottom = titleRef.current 
        ? titleRef.current.getBoundingClientRect().bottom 
        : (isMobile ? 65 : 0);

      // On mobile, determine active step based on reading position
      let closestIdx = 0;
      let minDistance = Infinity;
      const readingTarget = isMobile ? titleBottom + (windowHeight - titleBottom) * 0.35 : windowHeight / 2;

      // First pass: Find the active step currently in primary reading focus
      itemRefs.current.forEach((item, idx) => {
        if (!item) return;
        const rect = item.getBoundingClientRect();
        const itemCenter = rect.top + rect.height / 2;
        const distanceFromTarget = Math.abs(readingTarget - itemCenter);
        
        if (distanceFromTarget < minDistance) {
          minDistance = distanceFromTarget;
          closestIdx = idx;
        }
      });

      // Second pass: Apply opacities & handle mobile Step 4 scrolling the sticky title upward
      if (isMobile) {
        const step4 = itemRefs.current[steps.length - 1];
        if (step4 && titleRef.current) {
          const step4Rect = step4.getBoundingClientRect();
          const step4Center = step4Rect.top + step4Rect.height * 0.5;

          // When step 4 reaches half upward scrolling behind the title (step4Center <= titleBottom),
          // title scrolls upward naturally
          if (step4Center < titleBottom) {
            const upwardOffset = titleBottom - step4Center;
            titleRef.current.style.transform = `translate3d(0, -${upwardOffset}px, 0)`;
          } else {
            titleRef.current.style.transform = "translate3d(0, 0px, 0)";
          }
        }

        itemRefs.current.forEach((item, idx) => {
          if (!item) return;
          const rect = item.getBoundingClientRect();
          const itemCenter = rect.top + rect.height / 2;

          // For the final step (Step 4), it stays fully visible as it scrolls upward with the title
          if (idx === steps.length - 1) {
            if (rect.top > windowHeight * 0.88) {
              const entryFade = Math.max(0.2, (windowHeight - rect.top) / (windowHeight * 0.12));
              item.style.opacity = Math.min(1, entryFade).toFixed(3);
            } else {
              item.style.opacity = "1";
            }
            item.style.pointerEvents = "auto";
          } else {
            // Steps 1, 2, 3:
            // While itemCenter >= titleBottom, full opacity (1)
            if (itemCenter >= titleBottom) {
              if (rect.top > windowHeight * 0.88) {
                const entryFade = Math.max(0.2, (windowHeight - rect.top) / (windowHeight * 0.12));
                item.style.opacity = Math.min(1, entryFade).toFixed(3);
              } else {
                item.style.opacity = "1";
              }
              item.style.pointerEvents = "auto";
            } else {
              // Half of the step div has scrolled past the title -> smoothly fade out from 1 down to 0
              const remainingHalfHeight = Math.max(rect.height * 0.5, 80);
              const distancePastMidpoint = titleBottom - itemCenter;
              const progressToExit = Math.min(1, distancePastMidpoint / remainingHalfHeight);
              const fadeOpacity = Math.max(0, 1 - progressToExit);

              item.style.opacity = fadeOpacity.toFixed(3);
              item.style.pointerEvents = fadeOpacity > 0.1 ? "auto" : "none";
            }
          }
        });
      } else {
        // Desktop standard behavior
        if (titleRef.current) {
          titleRef.current.style.transform = "";
        }

        const viewportCenter = windowHeight / 2;
        const maxDistance = windowHeight / 2;

        itemRefs.current.forEach((item, idx) => {
          if (!item) return;
          const rect = item.getBoundingClientRect();
          const itemCenter = rect.top + rect.height / 2;
          const distanceFromCenter = Math.abs(viewportCenter - itemCenter);

          if (idx === closestIdx) {
            item.style.opacity = "1";
          } else {
            let opacity = 1 - (distanceFromCenter / maxDistance);
            opacity = Math.max(0.2, Math.min(0.4, opacity));
            item.style.opacity = opacity.toString();
          }
          item.style.pointerEvents = "auto";
        });
      }

      setActiveIdx((prev) => (prev === closestIdx ? prev : closestIdx));
    };

    const onScrollOrResize = () => {
      if (!ticking) {
        ticking = true;
        rafId = window.requestAnimationFrame(updateOpacity);
      }
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    
    updateOpacity();
    const initTimer = setTimeout(updateOpacity, 50);

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      clearTimeout(initTimer);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  interface StepItem {
    number: string;
    title: string;
    description: string;
    image: string;
    isComingSoon?: boolean;
    objectPosition?: string;
  }

  const steps: StepItem[] = [
    {
      number: "01",
      title: "Research & Analysis",
      description: "Understand your goals, audience, and requirements to define project direction and create a strong foundation.",
      image: "/DemoPic/R&A.png"
    },
    {
      number: "02",
      title: "Development & Design",
      description: "Craft visually engaging, brand-aligned interfaces and transform approved designs into intuitive, responsive, high-performance digital products.",
      image: "/DemoPic/D&I.png"
    },
    {
      number: "03",
      title: "Execution & Deliver",
      description: "Engineer and deploy intelligent digital products by integrating modern technologies, AI capabilities, and scalable solutions into real-world applications.",
      image: "/DemoPic/E&D.png"
    },
    {
      number: "04",
      title: "Evaluation & Testing",
      description: "Test, optimize, and launch digital products to ensure seamless performance, reliability, and a polished user experience across all platforms.",
      image: "/DemoPic/E&T.png"
    }
  ];

  const softwareLogos: { name: string; render: () => React.ReactNode }[] = [
    // Row 1: Design, Creative & Web Platforms
    {
      name: "Figma",
      render: () => (
        <div className="inline-flex items-center gap-2">
          <svg viewBox="0 0 38 57" className="h-6 w-auto shrink-0" aria-hidden="true">
            <path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
            <path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
            <path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
            <path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
            <path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
          </svg>
          <span className="font-sans font-semibold text-[15px] tracking-tight text-zinc-900">
            Figma
          </span>
        </div>
      ),
    },
    {
      name: "Adobe Illustrator",
      render: () => (
        <svg viewBox="0 0 240 234" className="h-8 w-auto" aria-label="Adobe Illustrator">
          <rect width="240" height="234" rx="42.5" fill="#330000" />
          <path
            fill="#FF9A00"
            d="M116 144.4H78.8l-7.6 23.5c-.2.9-1 1.5-1.9 1.4H50.5c-1.1 0-1.4-.6-1.1-1.8l32.2-92.7c.3-1 .6-2.1 1-3.3.4-2.1.6-4.3.6-6.5-.1-.5.3-1 .8-1.1h25.5c.8 0 1.2.3 1.3.8l36.5 103c.3 1.1 0 1.6-1 1.6h-20.9c-.7.1-1.4-.4-1.6-1.1L116 144.4zm-31.4-20.3h25.4c-.6-2.1-1.4-4.6-2.3-7.2-.9-2.7-1.8-5.6-2.7-8.6-1-3.1-1.9-6.1-2.9-9.2-1-3.1-1.9-6-2.7-8.9-.8-2.8-1.5-5.4-2.2-7.8h-.2c-.9 4.3-2 8.6-3.4 12.9-1.5 4.8-3 9.8-4.6 14.8-1.4 5.1-2.9 9.8-4.4 14zm85.4-41c-3.3.1-6.5-1.2-8.9-3.5-2.3-2.5-3.5-5.8-3.4-9.2-.1-3.4 1.2-6.6 3.6-8.9 2.4-2.3 5.6-3.5 8.9-3.5 3.9 0 6.9 1.2 9.1 3.5 2.2 2.4 3.4 5.6 3.3 8.9.1 3.4-1.1 6.7-3.5 9.2-2.3 2.4-5.7 3.6-9.1 3.5zm-11.2 84.9V91c0-1 .4-1.4 1.3-1.4h19.8c.9 0 1.3.5 1.3 1.4v77c0 1.1-.4 1.6-1.3 1.6h-19.6c-1 0-1.5-.6-1.5-1.6z"
          />
        </svg>
      ),
    },
    {
      name: "Adobe Photoshop",
      render: () => (
        <svg viewBox="0 0 240 234" className="h-8 w-auto" aria-label="Adobe Photoshop">
          <rect width="240" height="234" rx="42.5" fill="#001E36" />
          <path
            fill="#31A8FF"
            d="M54 164.1V62.3c0-.7.3-1.1 1-1.1 1.7 0 3.3 0 5.6-.1 2.4-.1 4.9-.1 7.6-.2 2.7-.1 5.6-.1 8.7-.2 3.1-.1 6.1-.1 9.1-.1 8.2 0 15 .9 20.6 3.1 5 1.7 9.6 4.5 13.4 8.2 3.2 3.2 5.7 7.1 7.3 11.4 1.5 4.2 2.3 8.5 2.3 13 0 8.6-2 15.7-6 21.3-4 5.6-9.6 9.8-16.1 12.2-6.8 2.5-14.3 3.4-22.5 3.4-2.4 0-4 0-5-.1-1-.1-2.4-.1-4.3-.1v32.1c.1.7-.4 1.3-1.1 1.4H55.2c-.8 0-1.2-.4-1.2-1.3zm21.8-84.7v33.6c1.4.1 2.7.2 3.9.2h5.3c3.9 0 7.8-.6 11.5-1.8 3.2-.9 6-2.8 8.2-5.3 2.1-2.5 3.1-5.9 3.1-10.3.1-3.1-.7-6.2-2.3-8.9-1.7-2.6-4.1-4.6-7-5.7-3.7-1.5-7.7-2.1-11.8-2-2.6 0-4.9 0-6.8.1-2-.1-3.4 0-4.1.1zm116.2 30.2c-3-.6-6.2-2.7-9.6-3.4-3.7-.8-7.4-1.3-11.2-1.3-2-.1-4.1.2-6 .7-1.3.3-2.4 1-3.1 2-.5.8-.8 1.8-.8 2.7s.4 1.8 1 2.6c.9 1.1 2.1 2 3.4 2.7 2.3 1.2 4.7 2.3 7.1 3.3 5.4 1.8 10.6 4.3 15.4 7.3 3.3 2.1 6 4.9 7.9 8.3 1.6 3.2 2.4 6.7 2.3 10.3.1 4.7-1.3 9.4-3.9 13.3-2.8 4-6.7 7.1-11.2 8.9-4.9 2.1-10.9 3.2-18.1 3.2-4.6 0-9.1-.4-13.6-1.3-3.5-.6-7-1.7-10.2-3.2-.7-.4-1.2-1.1-1.1-1.9v-17.4c0-.3.1-.7.4-.9.3-.2.6-.1.9.1 3.9 2.3 8 3.9 12.4 4.9 3.8 1 7.8 1.5 11.8 1.5 3.8 0 6.5-.5 8.3-1.4 1.6-.7 2.7-2.4 2.7-4.2 0-1.4-.8-2.7-2.4-4-1.6-1.3-4.9-2.8-9.8-4.7-5.1-1.8-9.8-4.2-14.2-7.2-3.1-2.2-5.7-5.1-7.6-8.5-1.6-3.2-2.4-6.7-2.3-10.2 0-4.3 1.2-8.4 3.4-12.1 2.5-4 6.2-7.2 10.5-9.2 4.7-2.4 10.6-3.5 17.7-3.5 4.1 0 8.3.3 12.4.9 3 .4 5.9 1.2 8.6 2.3.4.1.8.5 1 .9.1.4.2.8.2 1.2v16.3c0 .4-.2.8-.5 1-.4.1-.9.1-1.5-.2z"
          />
        </svg>
      ),
    },
    {
      name: "Adobe Firefly",
      render: () => (
        <img
          src="/logos/Adobe Firefly.png"
          alt="Adobe Firefly"
          className="h-8 w-auto object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Elementor",
      render: () => (
        <div className="inline-flex items-center gap-1.5">
          <svg viewBox="0 0 24 24" className="h-6 w-auto shrink-0" aria-hidden="true">
            <circle cx="12" cy="12" r="12" fill="#92003B" />
            <rect x="6.5" y="6.5" width="2.4" height="11" fill="#FFFFFF" />
            <rect x="11" y="6.5" width="6.5" height="2.4" fill="#FFFFFF" />
            <rect x="11" y="10.8" width="6.5" height="2.4" fill="#FFFFFF" />
            <rect x="11" y="15.1" width="6.5" height="2.4" fill="#FFFFFF" />
          </svg>
          <span className="font-sans font-semibold text-[15px] tracking-tight text-[#92003B]">
            elementor
          </span>
        </div>
      ),
    },
    {
      name: "Framer",
      render: () => (
        <div className="inline-flex items-center gap-1.5">
          <svg viewBox="0 0 24 24" className="h-5 w-auto shrink-0" fill="#0055FF" aria-hidden="true">
            <path d="M4 2h16v6.67h-8L4 2zm0 6.67h8l8 6.66H4V8.67zm0 6.66h8V22l-8-6.67z" />
          </svg>
          <span className="font-sans font-bold text-[15px] tracking-tight text-zinc-900">
            Framer
          </span>
        </div>
      ),
    },
    {
      name: "SiteGiant",
      render: () => (
        <img
          src="/logos/sitegiant_ori.png"
          alt="SiteGiant"
          className="h-8 w-auto max-w-[116px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Wix",
      render: () => (
        <svg viewBox="0 0 92 36" className="h-6 w-auto" fill="#000000" aria-label="Wix">
          <path d="M4 5h7.2l6.3 18.8L23.5 5h6.6l6 18.8L42.4 5h7.1L39.6 31h-6.8l-6-18-6 18H14L4 5zm49.5 0h7v26h-7V5zm10.2 0h8l5.8 8.7L83.3 5h8l-9.7 13L92 31h-8l-6.5-9.1L71 31h-8l10.2-13L63.7 5z" />
        </svg>
      ),
    },
    // Row 2: AI, Code & Deployment
    {
      name: "Google Gemini",
      render: () => (
        <div className="inline-flex items-center gap-1.5">
          <img
            src="/logos/Google Gemini Icon.png"
            alt=""
            className="h-6 w-auto object-contain pointer-events-none"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <span className="font-sans font-medium text-[15px] tracking-tight text-zinc-900">
            Gemini
          </span>
        </div>
      ),
    },
    {
      name: "OpenAI",
      render: () => (
        <span className="font-sans font-bold text-[17px] tracking-tight text-black leading-none">
          OpenAI
        </span>
      ),
    },
    {
      name: "Claude",
      render: () => (
        <div className="inline-flex items-center gap-1.5">
          <svg viewBox="0 0 24 24" className="h-5 w-auto shrink-0" fill="#D97757" aria-hidden="true">
            <path d="M12 1.5l1.6 6.3 4.8-4.4-2.2 6.1 6.3-.8-5.3 3.7 5.3 3.7-6.3-.8 2.2 6.1-4.8-4.4L12 22.5l-1.6-6.3-4.8 4.4 2.2-6.1-6.3.8 5.3-3.7-5.3-3.7 6.3.8-2.2-6.1 4.8 4.4L12 1.5z" />
          </svg>
          <span className="font-serif font-semibold text-[16px] tracking-tight text-zinc-900 leading-none">
            Claude
          </span>
        </div>
      ),
    },
    {
      name: "Perplexity AI",
      render: () => (
        <img
          src="/logos/perplexity_AI.png"
          alt="Perplexity AI"
          className="h-[22px] w-auto max-w-[116px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Google AI Studio",
      render: () => (
        <img
          src="/logos/Google_AI_Studio.png"
          alt="Google AI Studio"
          className="h-[18px] w-auto max-w-[128px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Google Flow",
      render: () => (
        <img
          src="/logos/GoogleFlow.png"
          alt="Google Flow"
          className="h-[22px] w-auto max-w-[116px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "GitHub",
      render: () => (
        <img
          src="/logos/GitHub Logo - Colored.png"
          alt="GitHub"
          className="h-6 w-auto max-w-[108px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Vercel",
      render: () => (
        <img
          src="/logos/Vercel Logo - Light.png"
          alt="Vercel"
          className="h-[19px] w-auto max-w-[104px] object-contain brightness-0 pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
  ];

  return (
    <section id="creative-approach" className="w-full bg-white relative z-40 pt-16 sm:pt-24 md:pt-[42vh] pb-16">
      <div className="w-full px-6 sm:px-12 lg:px-16">
        
        {/* Mobile Sticky Header pinned at top for the entire section */}
        <div 
          ref={titleRef}
          className="sticky top-0 z-30 block md:hidden bg-white pt-5 pb-3.5 -mx-6 px-6"
        >
          <h2
            ref={mobileHeadingRef}
            className="font-sans font-bold text-[40px] sm:text-5xl tracking-tighter text-[#2563EB] uppercase leading-[42px] select-none text-center"
          >
            <WordsStagger
              trigger={isMobileTitleInView}
              delay={0.05}
              stagger={0.08}
              className="text-[#2563EB] [&>span:last-child]:mr-0"
            >
              WORKFLOW
            </WordsStagger>{" "}
            <WordsStagger
              trigger={isMobileTitleInView}
              delay={0.2}
              stagger={0.08}
              className="text-[#2563EB] [&>span:last-child]:mr-0"
            >
              STEPS
            </WordsStagger>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 lg:gap-16 pt-2 sm:pt-6 md:pt-12">
          
          {/* Desktop Left Column: Sticky Title & Image */}
          <div className="hidden md:block md:col-span-5 relative h-full pb-0">
            <div className="sticky top-[50vh] -translate-y-1/2 flex flex-col items-start text-left z-10 space-y-8 lg:space-y-12">
              <h2
                ref={desktopHeadingRef}
                className="font-sans font-bold text-[50px] lg:text-[70px] tracking-tighter text-[#2563EB] uppercase leading-[0.9] md:leading-[70px] select-none text-left"
              >
                <WordsStagger
                  trigger={isDesktopTitleInView}
                  delay={0.05}
                  stagger={0.08}
                  className="text-[#2563EB] [&>span:last-child]:mr-0"
                >
                  WORKFLOW
                </WordsStagger>
                <br />
                <WordsStagger
                  trigger={isDesktopTitleInView}
                  delay={0.2}
                  stagger={0.08}
                  className="text-[#2563EB] [&>span:last-child]:mr-0"
                >
                  STEPS
                </WordsStagger>
              </h2>

              {/* Dynamic Image Card (Desktop Only) */}
              <div className="relative w-full max-w-[400px] aspect-square rounded-2xl overflow-hidden bg-white shadow-none border-0 outline-none ring-0">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={activeIdx}
                    initial={{ opacity: 0, y: "100%" }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: "-100%" }}
                    transition={{ duration: 0.65, ease: [0.25, 1, 0.5, 1] }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <img
                      src={steps[activeIdx].image}
                      alt={steps[activeIdx].title}
                      className={`w-full h-full object-cover object-[35%_center] border-0 outline-none transition-all duration-700 ${
                        steps[activeIdx].isComingSoon 
                          ? "blur-[6px] brightness-75 scale-105" 
                          : ""
                      }`}
                      style={{
                        objectPosition: steps[activeIdx].objectPosition || "35% center"
                      }}
                      loading="eager"
                    />
                    {steps[activeIdx].isComingSoon && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 bg-black/25">
                        <span className="font-sans text-base sm:text-lg font-semibold tracking-wider text-white drop-shadow-lg select-none text-center px-4">
                          Coming Soon...
                        </span>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right Column: Scroll Text Fade Items */}
          <div className="md:col-span-7 md:pl-12 lg:pl-20 xl:pl-24">
            <div className="flex flex-col items-center md:items-start gap-[90px] sm:gap-[130px] md:gap-[200px] pt-12 md:pt-[30vh] pb-20 md:pb-[50vh]">
              {steps.map((step, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <div 
                    key={idx}
                    ref={(el) => { itemRefs.current[idx] = el; }}
                    className="w-full flex flex-row items-start text-left gap-5 sm:gap-8 lg:gap-10 transition-opacity duration-300 ease-out will-change-opacity"
                    style={{ opacity: idx === 0 ? 1 : 0.4 }}
                  >
                    {/* Number in Modern Blue */}
                    <div className="text-[#2563EB] font-sans font-bold text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.15] shrink-0 mt-0 pt-0">
                      {step.number}
                    </div>

                    <div className="flex flex-col space-y-3 sm:space-y-4 max-w-xl w-full">
                      {/* Step Title */}
                      <h3 className="font-sans font-bold text-xl sm:text-3xl lg:text-[2.5rem] text-zinc-900 leading-[1.15] mt-0 pt-0">
                        {step.title}
                      </h3>

                      {/* Step Description */}
                      <p className="text-zinc-500 text-sm sm:text-base lg:text-lg leading-snug font-sans">
                        {step.description}
                      </p>

                      {/* Mobile Only: Inline Image directly underneath description synchronized with active scroll */}
                      <div className="block md:hidden w-full pt-3">
                        <div 
                          className={`relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-none border-0 outline-none ring-0 transition-all duration-500 ease-out ${
                            isActive 
                              ? "opacity-100 translate-y-0 scale-100" 
                              : "opacity-0 -translate-y-2 scale-[0.96] pointer-events-none"
                          }`}
                        >
                          <img
                            src={step.image}
                            alt={step.title}
                            className={`w-full h-full object-cover object-[35%_center] border-0 outline-none transition-all duration-700 ${
                              step.isComingSoon 
                                ? "blur-[6px] brightness-75 scale-105" 
                                : ""
                            }`}
                            style={{
                              objectPosition: step.objectPosition || "35% center"
                            }}
                            loading="lazy"
                          />
                          {step.isComingSoon && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 bg-black/25">
                              <span className="font-sans text-sm sm:text-base font-semibold tracking-wider text-white drop-shadow-lg select-none text-center px-2">
                                Coming Soon...
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {/* 8 x 2 Original Software Logo Strip */}
      <div className="w-full bg-white mt-8 md:mt-0">
        <div className="w-full px-6 sm:px-12 lg:px-16 py-10 sm:py-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-x-6 sm:gap-x-8 gap-y-8 sm:gap-y-10 items-center justify-items-center">
            {softwareLogos.map((logo) => (
              <div
                key={logo.name}
                title={logo.name}
                className="w-full h-10 sm:h-11 flex items-center justify-center transition-transform duration-300 ease-out hover:scale-105 select-none"
              >
                {logo.render()}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
