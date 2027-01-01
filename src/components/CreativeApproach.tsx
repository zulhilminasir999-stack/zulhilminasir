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
  const [logoCycleStep, setLogoCycleStep] = useState(0);

  useEffect(() => {
    const preloadUrls = [
      "/Logo2/Wordpress Elementor.png",
      "/Logo2/Wix.png",
      "/Logo2/Sitegiant.png",
      "/Logo2/Illustrator.png",
      "/Logo2/Photoshop.png",
      "/Logo2/Figma.png",
      "/Logo2/firefly.ai.png",
      "/Logo2/Claude.png",
      "/Logo2/Google Antigravity.png",
      "/Logo2/Perplexity_AI.png",
      "/Logo2/Google Gemini.png",
      "/Logo2/Google_AI_Studio.png",
      "/Logo2/Google Flow.png",
      "/Logo2/Stitch.png",
      "/Logo2/Sleek Design.png",
      "/Logo2/Vercel.png",
      "/Logo2/Firebase.png",
      "/Logo2/Framer.png",
      "/Logo2/CapCut.png",
      "/Logo2/Filmora.png",
      "/Logo2/Codex.png",
      "/Logo2/Kilo Code.png",
      "/Logo2/Node.js.png",
      "/Logo2/TypeScript.png",
      "/Logo2/Cloudflare.png",
      "/Logo2/GitHub.png",
    ];
    preloadUrls.forEach((url) => {
      const img = new Image();
      img.src = url;
    });

    const interval = window.setInterval(() => {
      setLogoCycleStep((prev) => prev + 1);
    }, 3400);
    return () => window.clearInterval(interval);
  }, []);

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
    // Group 1: Visual Code Studio, Wordpress Elementor, Framer, Wix, Sitegiant
    {
      name: "Visual Studio Code",
      render: () => (
        <div className="inline-flex items-center gap-2 whitespace-nowrap">
          <svg viewBox="0 0 100 100" className="h-6 w-auto shrink-0" aria-hidden="true">
            <path fill="#0065A9" d="M96.1 10.6L76.3 1.1c-2.3-1.1-5-.6-6.8 1.2L2.1 63.7c-2 1.8-2 5 0 6.8l5.5 5c1.6 1.5 4.1 1.6 5.9.3L93 15.6c2.6-2 6.4-.1 6.4 3.2v-.2c0-3.4-1.3-6.5-3.3-8z" />
            <path fill="#007ACC" d="M96.1 89.4l-19.8 9.5c-2.3 1.1-5 .6-6.8-1.2L2.1 36.3c-2-1.8-2-5 0-6.8l5.5-5c1.6-1.5 4.1-1.6 5.9-.3L93 84.4c2.6 2 6.4.1 6.4-3.2v.2c0 3.4-1.3 6.5-3.3 8z" />
            <path fill="#1F9CF0" d="M76.3 98.9c-2.3 1.1-5 .6-6.8-1.2 2.3 2.3 6.2.7 6.2-2.6V4.9c0-3.3-3.9-4.9-6.2-2.6 1.8-1.8 4.5-2.3 6.8-1.2l19.8 9.5c2 1 3.3 3 3.3 5.2v68.4c0 2.2-1.3 4.2-3.3 5.2l-19.8 9.5z" />
          </svg>
          <span className="font-sans font-semibold text-[15px] tracking-tight text-zinc-900">
            VS Code
          </span>
        </div>
      ),
    },
    {
      name: "WordPress Elementor",
      render: () => (
        <img
          src="/Logo2/Wordpress Elementor.png"
          alt="WordPress Elementor"
          className="h-[19px] sm:h-[21px] w-auto max-w-[136px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Framer",
      render: () => (
        <img
          src="/Logo2/Framer.png"
          alt="Framer"
          className="h-[25px] sm:h-[27px] w-auto max-w-[122px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Wix",
      render: () => (
        <img
          src="/Logo2/Wix.png"
          alt="Wix"
          className="h-9 w-auto max-w-[92px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "SiteGiant",
      render: () => (
        <img
          src="/Logo2/Sitegiant.png"
          alt="SiteGiant"
          className="h-9 w-auto max-w-[116px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },

    // Group 2: Adobe Illustrator, Adobe Photoshop, Adobe Premiere Pro, Capcut, Filmora
    {
      name: "Adobe Illustrator",
      render: () => (
        <img
          src="/Logo2/Illustrator.png"
          alt="Adobe Illustrator"
          className="h-9 w-auto object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Adobe Photoshop",
      render: () => (
        <img
          src="/Logo2/Photoshop.png"
          alt="Adobe Photoshop"
          className="h-9 w-auto object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Adobe Premiere Pro",
      render: () => (
        <svg viewBox="0 0 240 234" className="h-9 w-auto" aria-label="Adobe Premiere Pro">
          <rect width="240" height="234" rx="42.5" fill="#00005B" />
          <path
            fill="#9999FF"
            d="M57 164.1V61.2c0-.7.3-1.1 1-1.1 1.7 0 3.3 0 5.6-.1 2.4-.1 4.9-.1 7.6-.2 2.7-.1 5.6-.1 8.7-.2 3.1-.1 6.1-.1 9.1-.1 8.2 0 15 .9 20.6 3.1 5 1.7 9.6 4.5 13.4 8.2 3.2 3.2 5.7 7.1 7.3 11.4 1.5 4.2 2.3 8.5 2.3 13 0 8.6-2 15.7-6 21.3-4 5.6-9.6 9.8-16.1 12.2-6.8 2.5-14.3 3.4-22.5 3.4-2.4 0-4 0-5-.1-1-.1-2.4-.1-4.3-.1v32.1c.1.7-.4 1.3-1.1 1.4H58.2c-.8 0-1.2-.4-1.2-1.3zm21.8-84.7v33.6c1.4.1 2.7.2 3.9.2h5.3c3.9 0 7.8-.6 11.5-1.8 3.2-.9 6-2.8 8.2-5.3 2.1-2.5 3.1-5.9 3.1-10.3.1-3.1-.7-6.2-2.3-8.9-1.7-2.6-4.1-4.6-7-5.7-3.7-1.5-7.7-2.1-11.8-2-2.6 0-4.9 0-6.8.1-2-.1-3.4 0-4.1.1zm69.1 5.6h19.1c1 0 1.7.6 1.9 1.6l1.3 11.5h.4c2.4-4.2 5.5-7.7 9.3-10.3 3.8-2.6 8.3-3.9 13.4-3.9 1.2 0 2.3.1 3.2.2v19.8c-.9-.2-2.2-.3-3.8-.3-4.6 0-8.6 1-12 3-3.4 2-6 4.9-7.8 8.7V164c0 1-.5 1.5-1.5 1.5h-19.2c-1 0-1.5-.5-1.5-1.5V108c0-6.8-.2-14.2-.6-22.2-.1-.5.2-.8.8-.8z"
          />
        </svg>
      ),
    },
    {
      name: "CapCut",
      render: () => (
        <img
          src="/Logo2/CapCut.png"
          alt="CapCut"
          className="h-[23px] sm:h-[25px] w-auto max-w-[136px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Filmora",
      render: () => (
        <img
          src="/Logo2/Filmora.png"
          alt="Filmora"
          className="h-[28px] sm:h-[30px] w-auto max-w-[126px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },

    // Group 3: Figma, Adobe Firefly AI, Claude, Google Antigravity, Codex
    {
      name: "Figma",
      render: () => (
        <img
          src="/Logo2/Figma.png"
          alt="Figma"
          className="h-11 w-auto max-w-[118px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Adobe Firefly AI",
      render: () => (
        <img
          src="/Logo2/firefly.ai.png"
          alt="Adobe Firefly AI"
          className="h-[23px] w-auto max-w-[132px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Claude",
      render: () => (
        <img
          src="/Logo2/Claude.png"
          alt="Claude"
          className="h-[24px] w-auto max-w-[120px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Google Antigravity",
      render: () => (
        <img
          src="/Logo2/Google Antigravity.png"
          alt="Google Antigravity"
          className="h-[19px] sm:h-[21px] w-auto max-w-[162px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Codex",
      render: () => (
        <div className="inline-flex items-center gap-2 whitespace-nowrap">
          <img
            src="/Logo2/Codex.png"
            alt=""
            className="h-7 w-7 object-contain shrink-0 pointer-events-none"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <span className="font-sans font-bold text-[15px] tracking-tight text-zinc-900">
            Codex
          </span>
        </div>
      ),
    },

    // Group 4: Perplexity AI, Gemini, Google AI Studio, Google Flow, Stitch
    {
      name: "Perplexity AI",
      render: () => (
        <img
          src="/Logo2/Perplexity_AI.png"
          alt="Perplexity AI"
          className="h-[24px] w-auto max-w-[126px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Gemini",
      render: () => (
        <img
          src="/Logo2/Google Gemini.png"
          alt="Gemini"
          className="h-[24px] w-auto max-w-[122px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Google AI Studio",
      render: () => (
        <img
          src="/Logo2/Google_AI_Studio.png"
          alt="Google AI Studio"
          className="h-[17px] sm:h-[19px] w-auto max-w-[146px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Google Flow",
      render: () => (
        <img
          src="/Logo2/Google Flow.png"
          alt="Google Flow"
          className="h-[24px] w-auto max-w-[126px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Stitch",
      render: () => (
        <img
          src="/Logo2/Stitch.png"
          alt="Stitch"
          className="h-[24px] w-auto max-w-[116px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },

    // Group 5: Sleek Design, Vercel, Firebase, Cloudflare, Kilo Code
    {
      name: "Sleek Design",
      render: () => (
        <img
          src="/Logo2/Sleek Design.png"
          alt="Sleek Design"
          className="h-[34px] sm:h-[40px] w-auto max-w-full sm:max-w-[164px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Vercel",
      render: () => (
        <img
          src="/Logo2/Vercel.png"
          alt="Vercel"
          className="h-[19px] w-auto max-w-[106px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Firebase",
      render: () => (
        <img
          src="/Logo2/Firebase.png"
          alt="Firebase"
          className="h-[26px] sm:h-[28px] w-auto max-w-[126px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Cloudflare",
      render: () => (
        <img
          src="/Logo2/Cloudflare.png"
          alt="Cloudflare"
          className="h-[30px] sm:h-[32px] w-auto max-w-[116px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "Kilo Code",
      render: () => (
        <div className="inline-flex items-center gap-2 whitespace-nowrap">
          <img
            src="/Logo2/Kilo Code.png"
            alt=""
            className="h-7 w-7 rounded-[4px] object-contain shrink-0 pointer-events-none"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <span className="font-sans font-bold text-[15px] tracking-tight text-zinc-900">
            Kilo Code
          </span>
        </div>
      ),
    },

    // Group 6: HTML, Tailwind CSS, Laravel, Python, Node.js
    {
      name: "HTML",
      render: () => (
        <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <svg viewBox="0 0 128 128" className="h-7 w-auto shrink-0" aria-hidden="true">
            <path fill="#E44D26" d="M19.037 113.876L9.032 1.661h109.936l-10.016 112.198-45.019 12.48z" />
            <path fill="#F16529" d="M64 116.8l36.378-10.086 8.559-95.878H64z" />
            <path fill="#EBEBEB" d="M64 52.455H45.788L44.53 38.361H64V24.599H29.489l.33 3.692 3.382 37.927H64zm0 35.743l-.061.017-15.327-4.14-.979-10.975H33.816l1.928 21.609 28.193 7.826.063-.017z" />
            <path fill="#FFFFFF" d="M63.952 52.455v13.763h16.947l-1.597 17.849-15.35 4.143v14.319l28.215-7.82.207-2.325 3.234-36.233.335-3.696h-3.708zm0-27.856v13.762h33.244l.276-3.092.628-6.978.329-3.692z" />
          </svg>
          <span className="font-sans font-bold text-[15px] tracking-tight text-zinc-900">
            HTML
          </span>
        </div>
      ),
    },
    {
      name: "Tailwind CSS",
      render: () => (
        <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <svg viewBox="0 0 54 33" className="h-[19px] w-auto shrink-0" aria-hidden="true">
            <path
              fill="#06B6D4"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z"
            />
          </svg>
          <span className="font-sans font-bold text-[14px] tracking-tight text-zinc-900">
            Tailwind CSS
          </span>
        </div>
      ),
    },
    {
      name: "Laravel",
      render: () => (
        <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <svg viewBox="0 0 24 24" className="h-6 w-auto shrink-0" fill="#FF2D20" aria-hidden="true">
            <path d="M23.642 5.43a.364.364 0 01.014.1v5.149c0 .135-.073.26-.189.326l-4.323 2.49v4.934a.378.378 0 01-.188.326L9.93 23.949a.316.316 0 01-.066.027c-.008.002-.016.008-.024.01a.348.348 0 01-.192 0c-.011-.002-.02-.008-.03-.012-.02-.008-.042-.014-.062-.025L.533 18.755a.376.376 0 01-.189-.326V2.974c0-.033.005-.066.014-.098.003-.012.01-.02.014-.032a.369.369 0 01.023-.058c.004-.013.015-.022.023-.033l.033-.045c.012-.01.025-.018.037-.027.014-.012.027-.024.041-.034L5.042.05a.375.375 0 01.375 0L9.93 2.647c.016.01.03.021.043.033l.035.028c.013.014.022.03.033.045.008.011.02.021.025.033a.36.36 0 01.022.057c.005.012.011.021.014.033.009.032.014.065.014.098v9.652l3.76-2.164V5.527c0-.033.004-.066.013-.098.003-.01.01-.02.013-.032a.487.487 0 01.024-.059c.007-.012.018-.02.025-.033.012-.015.021-.03.033-.043.012-.012.025-.02.037-.028.014-.01.026-.023.041-.032l4.513-2.598a.375.375 0 01.375 0l4.513 2.598c.016.01.027.021.042.031.012.01.025.018.036.028.013.014.022.03.034.044.008.012.019.021.024.033a.365.365 0 01.022.059c.006.01.012.021.015.033zm-.736 5.032V6.179l-1.578.908-2.182 1.256v4.283l3.76-2.164zm-4.513 7.75v-4.287l-2.147 1.225-6.126 3.498v4.325l8.273-4.761zM1.094 3.625v14.587l8.273 4.761v-4.325l-4.322-2.445-.002-.003-.004-.002c-.014-.01-.025-.021-.04-.031-.011-.01-.024-.018-.035-.027l-.001-.002c-.013-.012-.021-.025-.031-.04-.01-.011-.021-.022-.028-.036h-.002c-.008-.014-.013-.031-.02-.047-.006-.016-.014-.027-.018-.043a.49.49 0 01-.008-.057c-.002-.014-.006-.027-.006-.041V5.789L2.671 4.533 1.094 3.625zm4.136-2.81L1.471 2.974l3.759 2.163 3.759-2.164L5.23.815zm.376 14.371l3.76-2.164V3.625l-1.578.908-2.182 1.256v9.397zM18.755 3.37l-3.759 2.163 3.759 2.163 3.759-2.163-3.759-2.163zm-.376 4.974l-2.182-1.256-1.578-.908v4.283l2.182 1.256 1.578.908V8.344zm-8.649 9.654l5.514-3.149 2.756-1.575-3.757-2.163-4.324 2.49-3.94 2.268 3.751 2.129z" />
          </svg>
          <span className="font-sans font-bold text-[15px] tracking-tight text-zinc-900">
            Laravel
          </span>
        </div>
      ),
    },
    {
      name: "Python",
      render: () => (
        <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <svg viewBox="0 0 128 128" className="h-7 w-auto shrink-0" aria-hidden="true">
            <path fill="#3776AB" d="M63.4 4.1c-29.8 0-27.9 12.9-27.9 12.9l.03 13.4h28.4v4H24.3S5.2 32.3 5.2 62.3s16.6 29 16.6 29h9.9V77.4s-.5-16.6 16.3-16.6h28.1s15.8.3 15.8-15.3V19.6S94.4 4.1 63.4 4.1zM47.8 13a5.1 5.1 0 1 1 0 10.2 5.1 5.1 0 0 1 0-10.2z" />
            <path fill="#FFD43B" d="M64.6 123.9c29.8 0 27.9-12.9 27.9-12.9l-.03-13.4h-28.4v-4h39.6s19.1 2.1 19.1-27.9-16.6-29-16.6-29h-9.9v13.9s.5 16.6-16.3 16.6H51.9s-15.8-.3-15.8 15.3v25.9s-2.5 15.5 28.5 15.5zm15.6-8.9a5.1 5.1 0 1 1 0-10.2 5.1 5.1 0 0 1 0 10.2z" />
          </svg>
          <span className="font-sans font-semibold text-[15px] tracking-tight text-zinc-900">
            Python
          </span>
        </div>
      ),
    },
    {
      name: "Node.js",
      render: () => (
        <img
          src="/Logo2/Node.js.png"
          alt="Node.js"
          className="h-[28px] sm:h-[30px] w-auto max-w-[124px] object-contain pointer-events-none"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ),
    },
    {
      name: "TypeScript",
      render: () => (
        <div className="inline-flex items-center gap-2 whitespace-nowrap">
          <img
            src="/Logo2/TypeScript.png"
            alt=""
            className="h-7 w-7 rounded-[4px] object-contain shrink-0 pointer-events-none"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <span className="font-sans font-bold text-[15px] tracking-tight text-zinc-900">
            TypeScript
          </span>
        </div>
      ),
    },
    {
      name: "GitHub",
      render: () => (
        <img
          src="/Logo2/GitHub.png"
          alt="GitHub"
          className="h-[26px] sm:h-[29px] w-auto max-w-full sm:max-w-[126px] object-contain pointer-events-none"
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
            <div className="flex flex-col items-center md:items-start gap-[90px] sm:gap-[130px] md:gap-[200px] pt-12 md:pt-[30vh] pb-6 md:pb-[16vh]">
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

      {/* 5-in-1-line Rotating Original Software Logo Strip */}
      <div className="w-full bg-white mt-8 md:mt-0">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-24 py-14 sm:py-20">
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-x-6 sm:gap-x-8 lg:gap-x-12 items-center justify-items-center">
            {[0, 1, 2, 3, 4].map((slotIdx) => {
              const logoIdx = (logoCycleStep * 5 + slotIdx) % softwareLogos.length;
              const logo = softwareLogos[logoIdx];
              return (
                <div
                  key={slotIdx}
                  className={`relative w-full h-12 sm:h-14 flex items-center justify-center ${
                    slotIdx >= 3 ? "hidden sm:flex" : "flex"
                  }`}
                >
                  <AnimatePresence initial={false} mode="sync">
                    <motion.div
                      key={`${logoCycleStep}-${logo.name}`}
                      title={logo.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{
                        duration: 0.55,
                        delay: slotIdx * 0.13,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute inset-0 flex items-center justify-center select-none will-change-transform"
                    >
                      <div className="flex items-center justify-center scale-95 sm:scale-100 lg:scale-[1.08]">
                        {logo.render()}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
