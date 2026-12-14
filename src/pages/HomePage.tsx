import React, { useState, useEffect } from "react";
import { ParallaxCardWrapper } from "../components/ui/parallax-card-wrapper";
import { motion, AnimatePresence, LayoutGroup, useScroll, useTransform, useSpring } from "motion/react";
import { 
  ArrowRight, 
  ArrowUpRight,
  ExternalLink, 
  Layers, 
  Monitor, 
  Cpu, 
  Grid, 
  X, 
  Clock, 
  Mail, 
  Smartphone, 
  Globe, 
  Box,
  Laptop,
  CheckCircle,
  Heart,
  Sun,
  Moon,
  Figma,
  PenTool,
  Image,
  LayoutGrid,
  ShoppingBag,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Linkedin,
  Facebook,
  Twitter,
  Send
} from "lucide-react";
import { PORTFOLIO_PROJECTS, SOFTWARES_LIST, AI_TOOLS_LIST, CAPABILITIES_DATA } from "../data.ts";
import { Project, ProjectCategory, CapabilityDetail } from "../types";
import AboutMe30Sec from "../components/AboutMe30Sec";
import WorkInNumbers from "../components/WorkInNumbers";
import { TextAnimate } from "../components/TextAnimate";
import { WordsStagger } from "@/registry/spell-ui/words-stagger";
import CareerTimeline from "../components/CareerTimeline";
import ContactForm from "../components/ContactForm";
import StripeMeshGradient from "../components/StripeMeshGradient";
import { FloatingMenu } from "../components/FloatingMenu";
import ServiceCardSlider from "../components/ServiceCardSlider";
import { useNavigate, useLocation, useNavigationType } from "react-router-dom";
import { HoverImageList } from "@/components/unlumen-ui/hover-image-list";
import { LatestPortfolio } from "@/components/unlumen-ui/latest-portfolio";
import { CreativeApproach } from "../components/CreativeApproach";
import ServicesSection from "../components/unlumen-ui/ServicesSection";
import TypewriterSection from "../components/TypewriterSection";
import { IdeasInActionHeader } from "../components/IdeasInActionHeader";
import TechBanner from "../components/TechBanner";
import { useReveal } from "../context/RevealContext";
import { useLenis } from "lenis/react";

interface HomePageProps {
  isLoading: boolean;
  setIsLoading: (val: boolean) => void;
}

const headerItemReveal = {
  hidden: {
    opacity: 0,
    y: 16,
    filter: "blur(6px)",
  },
  visible: (customDelay: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: customDelay <= 0.05 ? 0.35 : 0.8,
      delay: customDelay,
      ease: [0.215, 0.61, 0.355, 1],
    },
  }),
};

export default function HomePage({ isLoading, setIsLoading }: HomePageProps) {
  const navigate = useNavigate();
  const { hash } = useLocation();
  const navType = useNavigationType();
  const lenis = useLenis();
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("ALL");
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isAtTop, setIsAtTop] = useState(true);
  const [isAtBottom, setIsAtBottom] = useState(false);
  const [isMobileScreen, setIsMobileScreen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth < 768;
    }
    return false;
  });
  const [isXlScreen, setIsXlScreen] = useState(false);
  const [showSideMenu, setShowSideMenu] = useState(false);
  const [hasCompletedInitialHeaderReveal, setHasCompletedInitialHeaderReveal] = useState(false);

  // Track completion of the first initial load animation so scroll-up navigation transitions remain fast
  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => {
        setHasCompletedInitialHeaderReveal(true);
      }, 2400);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  useEffect(() => {
    const handleFirstScroll = () => {
      if (window.scrollY > 40) {
        setHasCompletedInitialHeaderReveal(true);
      }
    };
    window.addEventListener("scroll", handleFirstScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleFirstScroll);
  }, []);

  const heroRef = React.useRef<HTMLDivElement>(null);

  // Track scroll progress of the hero section for premium parallax effects
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothHeroProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    mass: 0.15,
    restDelta: 0.0005,
  });

  const heroScale = useTransform(smoothHeroProgress, [0, 1], [1, 0.94]);
  const heroOpacity = useTransform(smoothHeroProgress, [0, 1], [1, 0.25]);
  const heroY = useTransform(smoothHeroProgress, [0, 1], ["0%", "-4%"]);
  const heroBgY = useTransform(smoothHeroProgress, [0, 1], ["0%", "15%"]);

  const galleryRef = React.useRef<HTMLDivElement>(null);
  
  // Track scroll progress of the entire unified gallery wrapper (including sticky typewriter + portal)
  const { scrollYProgress: galleryScrollY } = useScroll({
    target: galleryRef,
    offset: ["start start", "end end"],
  });

  const galleryBgDesktop = useTransform(galleryScrollY, [0.65, 0.80], ["#2563EB", "#ffffff"]);
  const galleryBgMobile = useTransform(galleryScrollY, [0.10, 0.24], ["#2563EB", "#ffffff"]);
  const galleryBg = isMobile ? galleryBgMobile : galleryBgDesktop;

  useEffect(() => {
    const checkWidth = () => {
      setIsMobileScreen(window.innerWidth < 640);
      setIsMobile(window.innerWidth < 768);
      setIsXlScreen(window.innerWidth >= 1280);
    };
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  const mountedWithLoading = React.useRef(isLoading);
  const instantJumpLockRef = React.useRef(false);
  const instantJumpTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  // Synchronously position scroll before paint when restoring saved scroll or arriving via instant hash target
  React.useLayoutEffect(() => {
    const savedPos = sessionStorage.getItem("home_scroll_position");
    const targetHash = window.location.hash;
    if (targetHash && !mountedWithLoading.current) {
      const rawId = targetHash.replace("#", "");
      const instantMobileTargets = [
        "services-section",
        "integration-section",
        "capabilities-section",
        "about-section",
        "career-section",
      ];
      if (window.innerWidth >= 768 || instantMobileTargets.includes(rawId)) {
        const el = document.getElementById(rawId);
        if (el) {
          const targetY = el.getBoundingClientRect().top + window.scrollY;
          const htmlEl = document.documentElement;
          const prevBehavior = htmlEl.style.scrollBehavior;
          htmlEl.style.scrollBehavior = "auto";
          window.scrollTo({ top: targetY, left: 0, behavior: "instant" as ScrollBehavior });
          htmlEl.scrollTop = targetY;
          document.body.scrollTop = targetY;
          htmlEl.style.scrollBehavior = prevBehavior;
        }
      }
    } else if (!targetHash && savedPos) {
      const targetY = parseInt(savedPos, 10);
      if (!isNaN(targetY) && targetY > 0) {
        window.scrollTo({ top: targetY, behavior: "instant" });
        document.documentElement.scrollTop = targetY;
        document.body.scrollTop = targetY;
      }
    }
  }, []);

  // Continuously track scroll position in sessionStorage so back navigation always restores perfectly
  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout;
    const trackScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        if (window.scrollY > 20) {
          sessionStorage.setItem("home_scroll_position", window.scrollY.toString());
        }
      }, 50); // Small debounce
    };
    
    window.addEventListener("scroll", trackScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", trackScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  // Scroll to hash if present on client-side navigation, otherwise start at the top or restore saved position
  useEffect(() => {
    if (!isLoading) {
      const savedScrollPosition = sessionStorage.getItem("home_scroll_position");
      const targetHash = window.location.hash;
      const isInitialAppLoad = mountedWithLoading.current;

      let userInteracted = false;
      const timers: ReturnType<typeof setTimeout>[] = [];

      const cancelStabilization = () => {
        userInteracted = true;
        timers.forEach((id) => clearTimeout(id));
        timers.length = 0;
      };

      window.addEventListener("wheel", cancelStabilization, { passive: true, once: true });
      window.addEventListener("touchstart", cancelStabilization, { passive: true, once: true });
      window.addEventListener("pointerdown", cancelStabilization, { passive: true, once: true });
      window.addEventListener("keydown", cancelStabilization, { passive: true, once: true });

      const cleanup = () => {
        window.removeEventListener("wheel", cancelStabilization);
        window.removeEventListener("touchstart", cancelStabilization);
        window.removeEventListener("pointerdown", cancelStabilization);
        window.removeEventListener("keydown", cancelStabilization);
        timers.forEach((id) => clearTimeout(id));
      };

      if (targetHash && !isInitialAppLoad) {
        // Client-side navigation with a hash
        const rawId = targetHash.replace("#", "");
        const isMobileViewport = window.innerWidth < 768;
        const instantMobileTargets = [
          "services-section",
          "integration-section",
          "capabilities-section",
          "about-section",
          "career-section",
        ];
        const isInstantMobileTarget = isMobileViewport && instantMobileTargets.includes(rawId);

        const scrollToHash = (isSmoothAttempt: boolean = false) => {
          if (userInteracted) return;
          const el = document.getElementById(rawId);
          if (el) {
            const targetY = el.getBoundingClientRect().top + window.scrollY;
            if (isMobileViewport && isSmoothAttempt) {
              if (lenis) {
                lenis.resize();
                lenis.scrollTo(targetY, {
                  duration: 1.1,
                  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                });
              } else {
                window.scrollTo({ top: targetY, behavior: "smooth" });
              }
            } else {
              instantJumpLockRef.current = true;
              const htmlEl = document.documentElement;
              const prevBehavior = htmlEl.style.scrollBehavior;
              htmlEl.style.scrollBehavior = "auto";
              window.scrollTo({ top: targetY, left: 0, behavior: "instant" as ScrollBehavior });
              htmlEl.scrollTop = targetY;
              document.body.scrollTop = targetY;
              htmlEl.style.scrollBehavior = prevBehavior;
              if (lenis) {
                lenis.resize();
                lenis.scrollTo(targetY, { immediate: true });
              }
            }
            setActiveSection(rawId);
            setIsHeaderScrolled(targetY > 80);
            setHeaderVisible(true);
            setIsScrollingUp(true);
          }
        };

        if (isMobileViewport && !isInstantMobileTarget) {
          window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
          timers.push(setTimeout(() => scrollToHash(true), 60));
        } else {
          scrollToHash(false);
          [32, 100].forEach((delay) => timers.push(setTimeout(() => scrollToHash(false), delay)));
          timers.push(
            setTimeout(() => {
              instantJumpLockRef.current = false;
            }, 180)
          );
        }
        return () => {
          instantJumpLockRef.current = false;
          cleanup();
        };
      } else if (savedScrollPosition) {
        // If we have a saved scroll position (back navigation or reload), restore it cleanly without hijacking scroll
        const targetY = parseInt(savedScrollPosition, 10);
        if (!isNaN(targetY) && targetY > 0) {
          const restoreScroll = () => {
            if (userInteracted) return;
            window.scrollTo({ top: targetY, behavior: "instant" as ScrollBehavior });
            document.documentElement.scrollTop = targetY;
            document.body.scrollTop = targetY;
            if (lenis) {
              lenis.resize();
              lenis.scrollTo(targetY, { immediate: true });
            }
            setIsHeaderScrolled(targetY > 80);
          };

          restoreScroll();
          [32, 100].forEach((delay) => timers.push(setTimeout(restoreScroll, delay)));
          return cleanup;
        }
      } else {
        // If no saved position -> start cleanly at top
        if (isInitialAppLoad && targetHash) {
          window.history.replaceState(null, "", window.location.pathname);
        }

        const forceScrollToTop = () => {
          if (userInteracted) return;
          sessionStorage.removeItem("capabilities_expanded_index");
          window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
          if (lenis) {
            lenis.resize();
            lenis.scrollTo(0, { immediate: true });
          }
          setActiveSection("hero-section");
          setIsHeaderScrolled(false);
          setHeaderVisible(true);
        };

        forceScrollToTop();
        [32, 90].forEach((delay) => timers.push(setTimeout(forceScrollToTop, delay)));
        return cleanup;
      }

      return cleanup;
    }
  }, [isLoading, lenis]);

  // Reset active slide states
  useEffect(() => {
    setActiveSlideIndex(0);
    setIsAtTop(true);
    setIsAtBottom(false);
  }, []);

  const [localTime, setLocalTime] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Theme is strictly light mode (removing darkmode version option)
  const theme = "light";

  // Keep HTML root node synchronized with light theme configuration
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.add("light");
    root.classList.remove("dark");
  }, []);

  // Update clock in real-time matching home city
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kuala_Lumpur",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      const formatter = new Intl.DateTimeFormat([], options);
      setLocalTime(formatter.format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Scroll spy detection for headers and active navigation underlines
  const [headerVisible, setHeaderVisible] = useState(true);
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);
  const [isScrollingUp, setIsScrollingUp] = useState(true);
  const [activeSection, setActiveSection] = useState("hero-section");
  const [capabilitiesExpandedIndex, setCapabilitiesExpandedIndex] = useState<number | null>(() => {
    const saved = sessionStorage.getItem("capabilities_expanded_index");
    return saved !== null ? parseInt(saved, 10) : null;
  });
  const isSoftwareSection = activeSection === "integration-section";
  const isProjectsSection = activeSection === "capabilities-section" || activeSection === "projects-outer-section" || activeSection === "hover-list-section";
  const isServicesSection = activeSection === "services-section" || activeSection === "work-in-numbers";

  // Sections that have a dark or saturated blue background (where navigation should use white text)
  const isDarkBackgroundSection = 
    activeSection === "hero-section" ||
    activeSection === "integration-section" ||
    activeSection === "projects-outer-section" ||
    (isMobile && activeSection === "gallery-section") ||
    activeSection === "contact-section";

  // Sections that have a clean white background (where navigation MUST use bold black text during scroll)
  const isLightBackgroundSection = 
    activeSection === "services-section" ||
    activeSection === "work-in-numbers" ||
    (!isMobile && activeSection === "gallery-section") ||
    activeSection === "capabilities-section" ||
    activeSection === "hover-list-section" ||
    activeSection === "creative-approach" ||
    activeSection === "about-section" ||
    activeSection === "career-section";

  const isWhiteTextSection = (isDarkBackgroundSection && !isLightBackgroundSection) || 
    ((activeSection === "capabilities-section" || activeSection === "hover-list-section") && capabilitiesExpandedIndex !== null && !isScrollingUp);
  const { triggerReveal, triggerFullLoading } = useReveal();

  const handleBrandHomeClick = (e: React.MouseEvent<HTMLElement>) => {
    if (e && e.preventDefault) e.preventDefault();
    triggerFullLoading(() => {
      if (lenis) {
        lenis.stop();
      }
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      if (lenis) {
        lenis.start();
        lenis.scrollTo(0, { immediate: true });
      }
      setActiveSection("hero-section");
      setIsHeaderScrolled(false);
      setHeaderVisible(true);
      window.history.replaceState(null, "", "/");
    });
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLElement>,
    targetId: string,
    isFromMenuBar: boolean = false,
    instantJump: boolean = false
  ) => {
    if (e && e.preventDefault) e.preventDefault();
    
    const rawId = targetId.replace('#', '');
    const isHero = rawId === "hero-section" || rawId === "hero";

    // If already at hero section, do nothing
    if (isHero && window.scrollY < 80) {
      return;
    }

    const menuTargets = [
      "services-section",
      "services",
      "integration-section",
      "integration",
      "software",
      "capabilities-section",
      "capabilities",
      "projects",
      "project",
      "about-section",
      "about",
      "career-section",
      "career",
      "contact-section",
      "contact",
    ];

    const isMenuBarTarget = menuTargets.includes(rawId);
    const isDesktopOrTablet = typeof window !== "undefined" && window.innerWidth >= 768;
    const shouldShowLoadingScreen = !instantJump && isDesktopOrTablet && isFromMenuBar && isMenuBarTarget;

    const performInstantJumpToSection = () => {
      const targetEl = document.getElementById(rawId);
      if (!targetEl && !isHero) return;
      const targetY = (targetEl && !isHero) ? targetEl.getBoundingClientRect().top + window.scrollY : 0;

      if (lenis) {
        lenis.stop();
      }
      const htmlEl = document.documentElement;
      const prevBehavior = htmlEl.style.scrollBehavior;
      htmlEl.style.scrollBehavior = "auto";
      window.scrollTo({ top: targetY, left: 0, behavior: "instant" as ScrollBehavior });
      htmlEl.scrollTop = targetY;
      document.body.scrollTop = targetY;
      htmlEl.style.scrollBehavior = prevBehavior;
      if (lenis) {
        lenis.start();
        lenis.resize();
        lenis.scrollTo(targetY, { immediate: true });
      }

      setHeaderVisible(true);
      setIsHeaderScrolled(targetY > 80);
      setIsScrollingUp(true);
      setActiveSection(isHero ? "hero-section" : rawId);
    };

    const navigateToSection = (useInstantPositioning: boolean) => {
      const el = document.getElementById(rawId);
      if (el || isHero) {
        const targetY = (el && !isHero) ? el.getBoundingClientRect().top + window.scrollY : 0;

        setHeaderVisible(true);
        setIsHeaderScrolled(targetY > 80);
        setIsScrollingUp(true);
        setActiveSection(isHero ? "hero-section" : rawId);

        if (useInstantPositioning) {
          instantJumpLockRef.current = true;
          if (instantJumpTimeoutRef.current) {
            clearTimeout(instantJumpTimeoutRef.current);
          }
          performInstantJumpToSection();
          window.requestAnimationFrame(() => {
            performInstantJumpToSection();
          });
          instantJumpTimeoutRef.current = setTimeout(() => {
            instantJumpLockRef.current = false;
            instantJumpTimeoutRef.current = null;
          }, 180);
        } else {
          // Non-instant click: smooth scroll without loading screen
          if (lenis) {
            lenis.resize();
            lenis.scrollTo(targetY, {
              duration: 1.15,
              easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            });
          } else {
            window.scrollTo({ top: targetY, behavior: "smooth" });
          }
        }

        window.history.replaceState(null, "", window.location.pathname);
      }
    };

    if (shouldShowLoadingScreen) {
      // Return to display loading screen of Zulhilmi Nasir on desktop and tab devices
      triggerReveal(() => {
        navigateToSection(true);
      });
    } else if (instantJump) {
      // Auto-direct immediately to landing position with zero scrolling animation
      navigateToSection(true);
    } else {
      // Mobile device or non-menu bar click: direct smooth scroll without loading screen
      navigateToSection(false);
    }
  };

  const mobileMenuPanelRef = React.useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!(isMobile && isMobileMenuOpen)) {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      if (!isLoading) {
        lenis?.start();
      }
      return;
    }

    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const rafId = requestAnimationFrame(() => {
      mobileMenuPanelRef.current?.focus({ preventScroll: true });
    });

    const handleTouchMove = (e: TouchEvent) => {
      const panel = mobileMenuPanelRef.current;
      if (!panel || !panel.contains(e.target as Node)) {
        if (e.cancelable) e.preventDefault();
        return;
      }

      if (panel.scrollHeight <= panel.clientHeight) {
        if (e.cancelable) e.preventDefault();
      }
    };

    const handleWheel = (e: WheelEvent) => {
      const panel = mobileMenuPanelRef.current;
      if (!panel || !panel.contains(e.target as Node)) {
        if (e.cancelable) e.preventDefault();
        return;
      }

      if (panel.scrollHeight <= panel.clientHeight) {
        if (e.cancelable) e.preventDefault();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const scrollKeys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "];
      if (!scrollKeys.includes(e.key)) return;
      const panel = mobileMenuPanelRef.current;
      if (!panel || !panel.contains(e.target as Node)) {
        e.preventDefault();
      }
    };

    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown, { passive: false });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      if (!isLoading) {
        lenis?.start();
      }
    };
  }, [isMobile, isMobileMenuOpen, isLoading, lenis]);

  const handleMobileMenuNavClick = (
    e: React.MouseEvent<HTMLElement>,
    targetId: string,
    instantJump: boolean = false
  ) => {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    lenis?.start();
    setIsMobileMenuOpen(false);
    handleNavClick(e, targetId, false, instantJump);
  };

  const handleContactPageClick = (e: React.MouseEvent<HTMLElement>) => {
    if (e && e.preventDefault) e.preventDefault();
    if (isMobileMenuOpen) {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      lenis?.start();
      setIsMobileMenuOpen(false);
    }
    if (window.scrollY > 20) {
      sessionStorage.setItem("home_scroll_position", window.scrollY.toString());
    }
    triggerReveal(() => {
      navigate("/contact");
    });
  };

  useEffect(() => {
    const sectionIds = [
      "services-section",
      "work-in-numbers",
      "integration-section",
      "projects-outer-section",
      "capabilities-section",
      "hover-list-section",
      "gallery-section",
      "creative-approach",
      "about-section",
      "career-section",
      "contact-section",
    ];

    let prevY = window.scrollY;
    let ticking = false;
    let rafId = 0;

    const evaluateScroll = () => {
      ticking = false;
      const currentY = window.scrollY;

      // Toggle side action rail and scrolled capsule state thresholds without redundant re-renders
      const nextShowSideMenu = currentY > 550;
      setShowSideMenu((prev) => (prev === nextShowSideMenu ? prev : nextShowSideMenu));

      if (instantJumpLockRef.current) {
        setHeaderVisible((prev) => (prev ? prev : true));
        setIsScrollingUp((prev) => (prev ? prev : true));
        const nextScrolled = currentY >= 80;
        setIsHeaderScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
        prevY = currentY;
      } else {
        const delta = currentY - prevY;

        if (currentY < 80) {
          // At the very top, always show header and button
          setHeaderVisible((prev) => (prev ? prev : true));
          setIsScrollingUp((prev) => (prev ? prev : true));
          setIsHeaderScrolled((prev) => (prev ? false : prev));
          prevY = currentY;
        } else {
          setIsHeaderScrolled((prev) => (prev ? prev : true));
          if (delta > 2) {
            // Scrolling down - hide header and button
            setHeaderVisible((prev) => (prev ? false : prev));
            setIsScrollingUp((prev) => (prev ? false : prev));
            prevY = currentY;
          } else if (delta < -2) {
            // Scrolling up - show header and button
            setHeaderVisible((prev) => (prev ? prev : true));
            setIsScrollingUp((prev) => (prev ? prev : true));
            prevY = currentY;
          }
        }
      }

      // Track active section on scroll for desktop menu highlights
      const servicesEl = document.getElementById("services-section");
      const servicesTop = servicesEl
        ? servicesEl.getBoundingClientRect().top + currentY
        : window.innerHeight;
      let currentSection = "hero-section";
      const scrollPosition = currentY + 140; // Offset for header height

      if (scrollPosition >= servicesTop) {
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el) {
            const rect = el.getBoundingClientRect();
            const top = rect.top + currentY;
            const bottom = top + el.offsetHeight;
            if (scrollPosition >= top && scrollPosition < bottom) {
              currentSection = id;
              break;
            }
          }
        }
      }
      setActiveSection((prev) => (prev === currentSection ? prev : currentSection));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        rafId = window.requestAnimationFrame(evaluateScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    evaluateScroll(); // Initial check
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const filteredProjects = activeFilter === "ALL"
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(p => p.category === activeFilter);

  const getSoftwareIcon = (name: string) => {
    switch (name) {
      case "Figma":
        return <Figma className="h-4 w-4" />;
      case "Adobe Illustrator":
        return <PenTool className="h-4 w-4" />;
      case "Adobe Photoshop":
        return <Image className="h-4 w-4" />;
      case "WordPress Elementor":
        return <LayoutGrid className="h-4 w-4" />;
      case "SiteGiant & Wix":
        return <ShoppingBag className="h-4 w-4" />;
      default:
        return <Box className="h-4 w-4" />;
    }
  };

  return (
    <>
      <div className={`${theme} min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-zinc-700 selection:text-white transition-colors duration-300 relative`}>
      
      {/* Global Navigation Header with dynamic scroll-up layout */}
      <div className={`relative ${isMobile && isMobileMenuOpen ? "z-[120]" : "z-[100]"}`}>
        <AnimatePresence>
          {(headerVisible || (isMobile && isMobileMenuOpen)) && (
            <motion.header 
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={`fixed top-0 left-0 right-0 transition-[background-color,border-color,box-shadow] duration-300 ${
                isMobile 
                  ? (isMobileMenuOpen 
                      ? "z-[120] !bg-transparent !border-transparent border-b-0 inset-0 h-[100vh] supports-[height:100dvh]:h-[100dvh] flex flex-col overflow-hidden shadow-none" 
                      : "z-[100] bg-white border-b border-zinc-200/80 h-14 shadow-sm")
                  : "z-[100] bg-transparent border-b-0 pt-4 md:pt-2.5 lg:pt-4"
              }`}
            >
              <div className="w-full px-6 sm:px-12 lg:px-16 h-14 md:h-12 lg:h-14 shrink-0 bg-white md:bg-transparent flex items-center justify-between">
                
                {/* 
                  DESKTOP & TABLET VIEW:
                  If we are NOT scrolled, we render the 3-column layout.
                  If we ARE scrolled, we center a single beautiful consolidated floating capsule menu!
                */}
                {!isMobile ? (
                  <LayoutGroup id="header-desktop-group">
                    {!isHeaderScrolled ? (
                      // 1. ORIGINAL TOP OF PAGE STATE (3 separate elements, transparent header)
                      <>
                        {/* Brand Mark */}
                        <div className="flex items-center">
                          <motion.button
                            layoutId="header-brand-link"
                            transition={{ type: "spring", stiffness: 320, damping: 30 }}
                            onClick={handleBrandHomeClick}
                            className="font-display font-semibold text-xs md:text-sm lg:text-base tracking-tight flex items-center gap-1.5 transition-colors duration-300 text-white cursor-pointer hover:opacity-85 bg-transparent border-none p-0 outline-none"
                          >
                            <motion.span 
                              custom={!hasCompletedInitialHeaderReveal ? 1.20 : 0}
                              variants={headerItemReveal}
                              initial="hidden"
                              animate={!isLoading ? "visible" : "hidden"}
                              className="hidden lg:inline-block"
                            >
                              Zulhilmi Nasir
                            </motion.span>
                            <motion.span 
                              custom={!hasCompletedInitialHeaderReveal ? 1.20 : 0}
                              variants={headerItemReveal}
                              initial="hidden"
                              animate={!isLoading ? "visible" : "hidden"}
                              className="inline-block lg:hidden"
                            >
                              Zulhilmi
                            </motion.span>
                          </motion.button>
                        </div>

                        {/* Desktop Nav - Beautiful Floating Capsule */}
                        <motion.nav 
                          layoutId="header-nav-capsule"
                          transition={{ type: "spring", stiffness: 380, damping: 35 }}
                          className="flex items-center bg-transparent border border-transparent rounded-full py-1.5 px-3 md:py-1.5 md:px-2 lg:py-2 lg:px-4 space-x-1.5 md:space-x-1.5 lg:space-x-2.5 font-normal tracking-normal font-sans text-white transition-all duration-300 shadow-none"
                        >
                          <a href="#services-section" onClick={(e) => handleNavClick(e, '#services-section', true)} className={`nav-menu-btn ${isServicesSection ? "active" : ""}`}>
                            <motion.span 
                              custom={!hasCompletedInitialHeaderReveal ? 1.28 : 0}
                              variants={headerItemReveal}
                              initial="hidden"
                              animate={!isLoading ? "visible" : "hidden"}
                              className="inline-block text-[15px] font-medium"
                            >
                              Services
                            </motion.span>
                          </a>
                          <a href="#integration-section" onClick={(e) => handleNavClick(e, '#integration-section', true)} className={`nav-menu-btn ${activeSection === "integration-section" ? "active" : ""}`}>
                            <motion.span 
                              custom={!hasCompletedInitialHeaderReveal ? 1.36 : 0}
                              variants={headerItemReveal}
                              initial="hidden"
                              animate={!isLoading ? "visible" : "hidden"}
                              className="hidden lg:inline-block text-[15px] font-medium"
                            >
                              Software & AI Solution
                            </motion.span>
                            <motion.span 
                              custom={!hasCompletedInitialHeaderReveal ? 1.36 : 0}
                              variants={headerItemReveal}
                              initial="hidden"
                              animate={!isLoading ? "visible" : "hidden"}
                              className="inline-block lg:hidden text-[15px] font-medium"
                            >
                              Software
                            </motion.span>
                          </a>
                          <a href="#capabilities-section" onClick={(e) => handleNavClick(e, '#capabilities-section', true)} className={`nav-menu-btn ${isProjectsSection ? "active" : ""}`}>
                            <motion.span 
                              custom={!hasCompletedInitialHeaderReveal ? 1.44 : 0}
                              variants={headerItemReveal}
                              initial="hidden"
                              animate={!isLoading ? "visible" : "hidden"}
                              className="inline-block text-[15px] font-medium"
                            >
                              Projects
                            </motion.span>
                          </a>
                          <a href="#about-section" onClick={(e) => handleNavClick(e, '#about-section', true)} className={`nav-menu-btn ${activeSection === "about-section" ? "active" : ""}`}>
                            <motion.span 
                              custom={!hasCompletedInitialHeaderReveal ? 1.52 : 0}
                              variants={headerItemReveal}
                              initial="hidden"
                              animate={!isLoading ? "visible" : "hidden"}
                              className="inline-block text-[15px] font-medium"
                            >
                              About
                            </motion.span>
                          </a>
                          <a href="#career-section" onClick={(e) => handleNavClick(e, '#career-section', true)} className={`nav-menu-btn ${activeSection === "career-section" ? "active" : ""}`}>
                            <motion.span 
                              custom={!hasCompletedInitialHeaderReveal ? 1.60 : 0}
                              variants={headerItemReveal}
                              initial="hidden"
                              animate={!isLoading ? "visible" : "hidden"}
                              className="inline-block text-[15px] font-medium"
                            >
                              Career
                            </motion.span>
                          </a>
                        </motion.nav>

                        {/* Connect Button */}
                        <div className="flex items-center">
                          <motion.a
                            layoutId="header-contact-btn"
                            transition={{ type: "spring", stiffness: 380, damping: 35 }}
                            custom={!hasCompletedInitialHeaderReveal ? 1.68 : 0}
                            variants={headerItemReveal}
                            initial="hidden"
                            animate={!isLoading ? "visible" : "hidden"}
                            href="/contact"
                            onClick={handleContactPageClick}
                            className="group get-in-touch-btn-hero md:!py-1.5 md:!px-3.5 lg:!py-1.5 lg:!px-4 cursor-pointer"
                          >
                            {/* Shimmer Effect Wrapper */}
                            <div className="absolute inset-0 pointer-events-none transition-opacity duration-500 group-hover:opacity-0 rounded-[25px] overflow-hidden">
                              {/* Ambient internal cyan glow */}
                              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.18)_0%,transparent_70%)] animate-[glow-pulse_3s_ease-in-out_infinite]" />
                              
                              {/* Scanning grid sweep light */}
                              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent -skew-x-12 animate-[grid-sweep_4s_ease-in-out_infinite]" />
                            </div>
                            <span className="relative z-10 inline-block text-[15px] font-medium">
                              Let's Connect
                            </span>
                          </motion.a>
                        </div>
                      </>
                    ) : (
                      // 2. SCROLLED STATE (Single beautifully consolidated floating capsule in the middle)
                      <div className="flex items-center justify-center w-full">
                        <motion.div 
                          layoutId="header-nav-capsule"
                          transition={{ type: "spring", stiffness: 380, damping: 35 }}
                          className={`flex items-center rounded-full py-1.5 pl-6 pr-2 md:py-1 md:pl-4 md:pr-1 lg:py-2 lg:pl-7 lg:pr-2.5 font-sans transition-all duration-300 backdrop-blur-2xl ${
                            isWhiteTextSection 
                              ? "bg-white/10 border border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.15)]" 
                              : "bg-white/85 border border-zinc-200/90 shadow-[0_8px_32px_0_rgba(0,0,0,0.08)]"
                          }`}
                        >
                          {/* ZN Button / Logo inside capsule */}
                          <motion.button
                            layoutId="header-brand-link"
                            transition={{ type: "spring", stiffness: 380, damping: 35 }}
                            onClick={handleBrandHomeClick}
                            className={`font-display font-semibold text-base tracking-tight transition-all mr-10 md:mr-5 lg:mr-10 flex items-center h-6 cursor-pointer bg-transparent border-none p-0 outline-none ${
                              isWhiteTextSection 
                                ? "text-white hover:text-cyan-300" 
                                : "text-zinc-950 hover:text-[#2563EB]"
                            }`}
                          >
                            ZN
                          </motion.button>

                          {/* Navigation Links inside capsule */}
                          <nav className="flex items-center space-x-2.5 md:space-x-1.5 lg:space-x-2.5 text-[15px] md:text-[13px] lg:text-[15px] font-medium tracking-normal">
                            <a 
                              href="#services-section" 
                              onClick={(e) => handleNavClick(e, '#services-section', true)} 
                              className={`nav-menu-btn ${isServicesSection ? "active" : ""} ${isWhiteTextSection && !isServicesSection ? "nav-btn-white" : "nav-btn-black"}`}
                            >
                              <span>Services</span>
                            </a>
                            <a 
                              href="#integration-section" 
                              onClick={(e) => handleNavClick(e, '#integration-section', true)} 
                              className={`nav-menu-btn ${isSoftwareSection ? "active" : ""} ${isWhiteTextSection && !isSoftwareSection ? "nav-btn-white" : "nav-btn-black"}`}
                            >
                              <span className="hidden lg:inline">Software & AI Solution</span>
                              <span className="inline lg:hidden">Software</span>
                            </a>
                            <a 
                              href="#capabilities-section" 
                              onClick={(e) => handleNavClick(e, '#capabilities-section', true)} 
                              className={`nav-menu-btn ${isProjectsSection ? "active" : ""} ${isWhiteTextSection && !isProjectsSection ? "nav-btn-white" : "nav-btn-black"}`}
                            >
                              <span>Projects</span>
                            </a>
                            <a 
                              href="#about-section" 
                              onClick={(e) => handleNavClick(e, '#about-section', true)} 
                              className={`nav-menu-btn ${activeSection === "about-section" ? "active" : ""} ${isWhiteTextSection && activeSection !== "about-section" ? "nav-btn-white" : "nav-btn-black"}`}
                            >
                              <span>About</span>
                            </a>
                            <a 
                              href="#career-section" 
                              onClick={(e) => handleNavClick(e, '#career-section', true)} 
                              className={`nav-menu-btn ${activeSection === "career-section" ? "active" : ""} ${isWhiteTextSection && activeSection !== "career-section" ? "nav-btn-white" : "nav-btn-black"}`}
                            >
                              <span>Career</span>
                            </a>
                          </nav>

                          {/* Get In Touch Button inside capsule */}
                          <motion.a
                            layoutId="header-contact-btn"
                            transition={{ type: "spring", stiffness: 380, damping: 35 }}
                            href="/contact"
                            onClick={handleContactPageClick}
                            className={`ml-6 md:ml-3 lg:ml-6 ${isWhiteTextSection ? "get-in-touch-btn-dark" : "get-in-touch-btn"} whitespace-nowrap md:!py-1.5 md:!px-3.5 lg:!py-1.5 lg:!px-4 cursor-pointer`}
                          >
                            <span className="text-[15px]">Let's Connect</span>
                          </motion.a>
                        </motion.div>
                      </div>
                    )}
                  </LayoutGroup>
                ) : (
                  // 3. MOBILE VIEW: Standard simple 2-column sticky menu with brand on left and hamburger on right
                  <>
                    <div className="flex items-center">
                      <motion.button
                        custom={!hasCompletedInitialHeaderReveal ? 1.20 : 0}
                        variants={headerItemReveal}
                        initial="hidden"
                        animate={!isLoading ? "visible" : "hidden"}
                        onClick={(e) => {
                          if (isMobileMenuOpen) {
                            document.documentElement.style.overflow = "";
                            document.body.style.overflow = "";
                            lenis?.start();
                            setIsMobileMenuOpen(false);
                          }
                          handleBrandHomeClick(e);
                        }}
                        className="font-display font-semibold text-base tracking-tight text-[#2563EB] transition-colors cursor-pointer hover:opacity-85 bg-transparent border-none p-0 outline-none"
                      >
                        Zulhilmi Nasir
                      </motion.button>
                    </div>

                    <motion.div 
                      custom={!hasCompletedInitialHeaderReveal ? 1.30 : 0}
                      variants={headerItemReveal}
                      initial="hidden"
                      animate={!isLoading ? "visible" : "hidden"}
                      className="flex items-center space-x-2"
                    >
                      <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="p-1 px-2 -mr-3 translate-x-1 pl-2 text-[#2563EB] hover:text-[#3B82F6] active:text-[#3B82F6] transition-colors cursor-pointer"
                        aria-label="Toggle navigation menu"
                      >
                        {isMobileMenuOpen ? (
                          <X className="h-5 w-5" />
                        ) : (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 28 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-5 w-7"
                            aria-hidden="true"
                          >
                            <line x1="2" y1="5" x2="26" y2="5" />
                            <line x1="14" y1="10" x2="26" y2="10" />
                            <line x1="2" y1="15" x2="26" y2="15" />
                          </svg>
                        )}
                      </button>
                    </motion.div>
                  </>
                )}
              </div>

              {/* Mobile menu panel */}
              <AnimatePresence>
                {isMobile && isMobileMenuOpen && (
                  <motion.div
                    ref={mobileMenuPanelRef}
                    tabIndex={-1}
                    data-lenis-prevent
                    data-lenis-prevent-wheel
                    data-lenis-prevent-touch
                    initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
                    animate={{
                      opacity: 1,
                      clipPath: "inset(0% 0% 0% 0%)",
                      transitionEnd: { clipPath: "none" },
                    }}
                    exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="md:hidden m-0 mt-0 border-b-0 bg-[#2563EB] backdrop-blur-xs px-6 pt-5 pb-[max(3rem,calc(env(safe-area-inset-bottom)+1.5rem))] flex-1 min-h-0 h-[calc(100vh-3.5rem)] supports-[height:100dvh]:h-[calc(100dvh-3.5rem)] w-full flex flex-col font-sans font-semibold uppercase text-white overflow-y-auto overscroll-y-contain touch-pan-y [-webkit-overflow-scrolling:touch] pointer-events-auto outline-none"
                  >
                    <a
                      href="#services-section"
                      onClick={(e) => handleMobileMenuNavClick(e, "#services-section", true)}
                      className="shrink-0 flex items-center justify-end text-right py-3 !text-white hover:opacity-80 active:opacity-75 transition-opacity text-[clamp(2rem,8.8vw,2.65rem)] font-semibold leading-[1.08] tracking-[-0.02em]"
                    >
                      Services
                    </a>
                    <a
                      href="#integration-section"
                      onClick={(e) => handleMobileMenuNavClick(e, "#integration-section", true)}
                      className="shrink-0 flex items-center justify-end text-right py-3 !text-white hover:opacity-80 active:opacity-75 transition-opacity text-[clamp(2rem,8.8vw,2.65rem)] font-semibold leading-[1.08] tracking-[-0.02em]"
                    >
                      Software & AI Solutions
                    </a>
                    <a
                      href="#capabilities-section"
                      onClick={(e) => handleMobileMenuNavClick(e, "#capabilities-section", true)}
                      className="shrink-0 flex items-center justify-end text-right py-3 !text-white hover:opacity-80 active:opacity-75 transition-opacity text-[clamp(2rem,8.8vw,2.65rem)] font-semibold leading-[1.08] tracking-[-0.02em]"
                    >
                      Projects
                    </a>
                    <a
                      href="#about-section"
                      onClick={(e) => handleMobileMenuNavClick(e, "#about-section", true)}
                      className="shrink-0 flex items-center justify-end text-right py-3 !text-white hover:opacity-80 active:opacity-75 transition-opacity text-[clamp(2rem,8.8vw,2.65rem)] font-semibold leading-[1.08] tracking-[-0.02em]"
                    >
                      About
                    </a>
                    <a
                      href="#career-section"
                      onClick={(e) => handleMobileMenuNavClick(e, "#career-section", true)}
                      className="shrink-0 flex items-center justify-end text-right py-3 mb-7 !text-white hover:opacity-80 active:opacity-75 transition-opacity text-[clamp(2rem,8.8vw,2.65rem)] font-semibold leading-[1.08] tracking-[-0.02em]"
                    >
                      Career
                    </a>

                    <div className="mt-auto shrink-0 w-full border-t border-white/50 pt-7 flex flex-col items-end text-right">
                      <a
                        href="/contact"
                        onClick={handleContactPageClick}
                        className="ml-auto inline-flex items-center justify-end gap-2.5 group active:scale-[0.98] transition-transform"
                      >
                        <ArrowUpRight
                          className="w-7 h-7 sm:w-8 sm:h-8 !text-white stroke-[2.25] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                        <span className="inline-flex items-center justify-center whitespace-nowrap bg-white !text-[#2563EB] font-semibold uppercase text-[clamp(1rem,4.8vw,1.35rem)] leading-none tracking-[-0.02em] px-5 py-3 rounded-full shadow-md group-hover:bg-white/95 transition-colors">
                          LET&apos;S CONNECT
                        </span>
                      </a>

                      {/* Email address in larger font (above social media menu text) */}
                      <a
                        href="mailto:zulhilminasir999@gmail.com"
                        className="mt-7 inline-block !text-white hover:opacity-85 active:opacity-75 transition-opacity normal-case font-semibold text-[clamp(1.125rem,5.2vw,1.4rem)] leading-snug tracking-tight text-right"
                      >
                        zulhilminasir999@gmail.com
                      </a>

                      {/* Social media links stacked vertically in small font with original brand icons on left */}
                      <div className="mt-5 flex flex-col items-end gap-2.5 text-right">
                        <a
                          href="https://linkedin.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-end gap-2 !text-white/95 hover:!text-white active:!text-white/75 transition-colors text-xs font-medium tracking-wider normal-case py-0.5"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="w-3.5 h-3.5 shrink-0"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.817 17.507h-2.346v-3.676c0-.876-.018-2.004-1.222-2.004-1.223 0-1.41.954-1.41 1.94v3.74h-2.345V9.949h2.253v1.03h.03c.315-.594 1.08-1.221 2.224-1.221 2.377 0 2.816 1.564 2.816 3.6v4.149zM7.844 8.914a1.362 1.362 0 1 1 0-2.724 1.362 1.362 0 0 1 0 2.724zm1.177 8.593H6.668V9.949h2.353v7.558z"
                            />
                          </svg>
                          <span className="normal-case">LinkedIn</span>
                        </a>
                        <a
                          href="https://facebook.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-end gap-2 !text-white/95 hover:!text-white active:!text-white/75 transition-colors text-xs font-medium tracking-wider normal-case py-0.5"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="w-3.5 h-3.5 shrink-0"
                            aria-hidden="true"
                          >
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                          </svg>
                          <span className="normal-case">Facebook</span>
                        </a>
                        <a
                          href="https://x.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-end gap-2 !text-white/95 hover:!text-white active:!text-white/75 transition-colors text-xs font-medium tracking-wider normal-case py-0.5"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="w-3.5 h-3.5 shrink-0"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm3.589 6.36h1.913l-4.181 4.778L18.24 17.64h-3.851l-3.016-3.944L7.921 17.64H6.006l4.472-5.112L5.76 6.36h3.949l2.726 3.605L15.589 6.36zm-.672 10.135h1.06L9.133 7.445H7.995l6.922 9.05z"
                            />
                          </svg>
                          <span className="normal-case">The X</span>
                        </a>
                        <a
                          href="https://t.me/zulhilminasir9"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-end gap-2 !text-white/95 hover:!text-white active:!text-white/75 transition-colors text-xs font-medium tracking-wider normal-case py-0.5"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="w-3.5 h-3.5 shrink-0"
                            aria-hidden="true"
                          >
                            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                          </svg>
                          <span className="normal-case">Telegram</span>
                        </a>
                      </div>

                      {/* White divider line (similar to above line) and View My CV button */}
                      <div className="w-full border-t border-white/50 pt-7 mt-7 flex flex-col items-end text-right">
                        <a
                          href="/assets/aistudio/Zulhilmi_Nasir_My_Resume_UIUX_Web_Developer_df74f7a2.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => {
                            document.documentElement.style.overflow = "";
                            document.body.style.overflow = "";
                            lenis?.start();
                            setIsMobileMenuOpen(false);
                          }}
                          className="ml-auto inline-flex items-center justify-end gap-2.5 group active:scale-[0.98] transition-transform"
                        >
                          <ArrowUpRight
                            className="w-7 h-7 sm:w-8 sm:h-8 !text-white stroke-[2.25] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                          <span className="inline-flex items-center justify-center gap-2 whitespace-nowrap bg-white !text-[#2563EB] font-semibold uppercase text-[clamp(1rem,4.8vw,1.35rem)] leading-none tracking-[-0.02em] px-5 py-3 rounded-full shadow-md group-hover:bg-white/95 transition-colors">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              className="w-4 h-4 shrink-0"
                              aria-hidden="true"
                            >
                              <path d="M14.25 2.25V6a2.25 2.25 0 0 0 2.25 2.25h3.75l-6-6Z" />
                              <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M6 2.25A2.25 2.25 0 0 0 3.75 4.5v15A2.25 2.25 0 0 0 6 21.75h12a2.25 2.25 0 0 0 2.25-2.25V9.75H16.5a3.75 3.75 0 0 1-3.75-3.75V2.25H6Zm1.5 6a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5h-3Zm0 4a.75.75 0 0 0 0 1.5h9a.75.75 0 0 0 0-1.5h-9Zm0 3.75a.75.75 0 0 0 0 1.5h9a.75.75 0 0 0 0-1.5h-9Z"
                              />
                            </svg>
                            <span>View My CV</span>
                          </span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.header>
          )}
        </AnimatePresence>
      </div>

      {/* Wrapper container for Hero and About section to enable seamless overlapping image without horizontal scrollbars */}
      <div className="relative overflow-x-clip w-full">
        {/* Stripe-inspired Hero with glowing mesh canvas backgrounds */}
        <motion.section 
          ref={heroRef}
          id="hero-section" 
          className="sticky top-0 z-10 pt-0 sm:pt-24 pb-8 sm:pb-12 h-screen min-h-[580px] sm:min-h-[600px] lg:min-h-[720px] flex flex-col justify-between overflow-hidden bg-[#2563EB] sm:bg-transparent"
        >
          {/* Subtle photographic film grain texture overlay across entire mobile hero background & gradient */}
          <div 
            className="block sm:hidden absolute inset-0 pointer-events-none z-[5] opacity-35 mix-blend-overlay"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='heroNoiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23heroNoiseFilter)'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'repeat',
            }}
          />
          <div 
            className="block sm:hidden absolute inset-0 pointer-events-none z-[6] opacity-25 mix-blend-soft-light"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='heroNoiseFilterSoft'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23heroNoiseFilterSoft)'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'repeat',
            }}
          />

          {/* Mobile: Landscape Image matching pre-footer size with multi-stop smooth modern blue gradient */}
          <div className="absolute top-0 left-0 right-0 h-[450px] overflow-hidden block sm:hidden pointer-events-none z-0">
            <img 
              src="/hero-bg.jpg" 
              alt="Hero Background" 
              className="w-full h-full object-cover select-none pointer-events-none" 
              style={{ 
                objectPosition: "center 20%",
                maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 40%, rgba(0,0,0,0.95) 55%, rgba(0,0,0,0.7) 65%, rgba(0,0,0,0.3) 78%, rgba(0,0,0,0.05) 90%, rgba(0,0,0,0) 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 40%, rgba(0,0,0,0.95) 55%, rgba(0,0,0,0.7) 65%, rgba(0,0,0,0.3) 78%, rgba(0,0,0,0.05) 90%, rgba(0,0,0,0) 100%)',
              }} 
              referrerPolicy="no-referrer"
            />
            
            <div 
              className="absolute inset-0 pointer-events-none z-[8]" 
              style={{
                background: 'linear-gradient(to right, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 50%)',
                maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 80%)',
                WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 80%)',
              }}
            />

            {/* Smooth multi-stop modern blue gradient overlay blending seamlessly into the bottom blue section */}
            <div 
              className="absolute inset-0 pointer-events-none z-10" 
              style={{
                background: 'linear-gradient(to bottom, rgba(37, 99, 235, 0) 0%, rgba(37, 99, 235, 0) 30%, rgba(37, 99, 235, 0.05) 45%, rgba(37, 99, 235, 0.18) 58%, rgba(37, 99, 235, 0.45) 70%, rgba(37, 99, 235, 0.78) 82%, rgba(37, 99, 235, 0.94) 92%, #2563EB 98%, #2563EB 100%)'
              }}
            />
          </div>

          {/* Left Vertical Indicator for Mobile */}
          <div className="absolute left-4 sm:left-6 top-[200px] -translate-y-1/2 flex flex-col items-start gap-4 pointer-events-none select-none z-30 block sm:hidden">
            <span className="font-sans font-semibold text-xs tracking-wide text-white/50">2K26</span>
            <div className="w-[1px] h-12 bg-white/20 ml-[2px]" />
            <span 
              className="font-mono text-[10px] uppercase tracking-widest text-white/50 select-none ml-[2px]"
              style={{ writingMode: "vertical-lr" }}
            >
              ./ portfolio
            </span>
          </div>

          {/* Desktop: Background Image */}
          <motion.div 
            style={{ y: heroBgY }}
            className="hidden sm:block absolute inset-0 z-0 overflow-hidden"
          >
            <img 
              src="/hero-bg1.jpg" 
              alt="Hero Background" 
              className="w-full h-full object-cover select-none pointer-events-none hero-bg-responsive" 
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Vertical Left Ticker/Indicator matching the mockup exactly */}
          <div className="hidden sm:flex absolute left-6 sm:left-12 lg:left-16 top-[35%] md:top-[50%] -translate-y-1/2 flex-col items-start gap-4 pointer-events-none select-none z-20">
            <span className="font-sans font-semibold text-xs tracking-wide text-white/50">2K26</span>
            <div className="w-[1px] h-12 md:h-16 bg-white/20 ml-[2px]" />
            <span 
              className="font-mono text-[10px] uppercase tracking-widest text-white/50 select-none ml-[2px]"
              style={{ writingMode: "vertical-lr" }}
            >
              ./ portfolio
            </span>
          </div>

          <motion.div 
            style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
            className="w-full px-6 sm:px-12 lg:px-16 relative z-10 flex flex-col justify-end pt-2 pb-8 sm:py-6 md:py-10 mt-auto"
          >
            {/* Bottom Row: Crafting Digital Design heading aligned side-by-side with ServiceCardSlider */}
            <div className="flex flex-col items-center sm:items-start lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 lg:gap-8 w-full mt-auto pt-0 sm:pt-6 md:pt-0 pointer-events-auto -translate-y-11 sm:-translate-y-4 md:-translate-y-5 lg:-translate-y-6">
              <div className="p-0 m-0 text-center sm:text-left max-w-2xl lg:max-w-3xl xl:max-w-4xl w-full">
                <div className="space-y-4 -translate-y-6 sm:translate-y-6 md:translate-y-8 lg:translate-y-10 flex flex-col items-center sm:items-start w-full">
                  <h2 className="font-sans font-medium sm:font-semibold text-[19px] sm:text-2xl md:text-[32px] lg:text-[38px] xl:text-[44px] tracking-tight !text-white leading-[1.25] sm:leading-[1.2] text-center sm:text-left">
                    {/* Mobile: 3 Lines with Satoshi font and Semi-Bold */}
                    <div 
                      className="block sm:hidden flex flex-col items-center justify-center space-y-1 font-semibold font-satoshi origin-center my-0.5 -translate-y-3 text-[23px]"
                      style={{ fontSize: "23px", fontFamily: "'Satoshi', system-ui, sans-serif", fontWeight: 600, transform: "translateY(-12px)", transformOrigin: "center" }}
                    >
                      <span className="block whitespace-nowrap overflow-visible text-center leading-[1.25] font-semibold">
                        <WordsStagger trigger={!isLoading} delay={0.2} className="!text-white flex-nowrap whitespace-nowrap justify-center leading-[1.25] font-semibold">
                          Agent Experience(AX)
                        </WordsStagger>
                      </span>
                      <span className="block whitespace-nowrap overflow-visible text-center leading-[1.25] font-semibold">
                        <WordsStagger trigger={!isLoading} delay={0.32} className="!text-white flex-nowrap whitespace-nowrap justify-center leading-[1.25] font-semibold">
                          Developer for Humans,
                        </WordsStagger>
                      </span>
                      <span className="block whitespace-nowrap overflow-visible text-center leading-[1.25] font-semibold">
                        <WordsStagger trigger={!isLoading} delay={0.44} className="!text-white flex-nowrap whitespace-nowrap justify-center leading-[1.25] font-semibold">
                          AI Agents & Intelligent Systems
                        </WordsStagger>
                      </span>
                    </div>

                    {/* Desktop: 2 Lines with Satoshi font and Semi-Bold */}
                    <div className="hidden sm:block font-satoshi font-semibold" style={{ fontFamily: "'Satoshi', system-ui, sans-serif", fontWeight: 600 }}>
                      <span className="block whitespace-nowrap overflow-visible">
                        <WordsStagger trigger={!isLoading} delay={0.3} className="!text-white flex-nowrap whitespace-nowrap font-semibold">
                          Agent Experience(AX) Developer for
                        </WordsStagger>
                      </span>
                      <span className="block whitespace-nowrap overflow-visible mt-1 sm:mt-1.5 md:mt-2">
                        <WordsStagger trigger={!isLoading} delay={0.45} className="!text-white flex-nowrap whitespace-nowrap font-semibold">
                          Humans, AI Agents & Intelligent Systems
                        </WordsStagger>
                      </span>
                    </div>
                  </h2>
                </div>
              </div>

              {/* Interactive 3D Stacked Service Deck Slider Container */}
              <div className="self-center sm:self-start lg:self-end shrink-0 -translate-y-8 sm:translate-y-6 md:translate-y-8 lg:translate-y-10 pb-1">
                <ServiceCardSlider trigger={!isLoading} delay={0.5} />
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* Beautiful Overlapping Slider-up Container stacking over the Sticky Hero */}
        <div className="relative z-20 bg-white">
          {/* Services Section - Beautiful Stripe-style expanding carousel */}
          <ServicesSection isDark={false} />

          {/* Work In Numbers Section */}
          <WorkInNumbers theme={theme} />

          {/* Cinematic Futuristic Technology Banner - Edge-to-edge, no padding */}
          <TechBanner />
        </div>
      </div>

      {/* Featured Projects Section */}
      <section 
        id="projects-outer-section" 
        className="relative w-full pt-0 pb-0 bg-[#2563EB] z-20 -mt-1"
      >
        {/* Latest Portfolio Segment */}
        <LatestPortfolio />
      </section>

      {/* Typewriter & Portal Reveal Section */}
      {isMobile ? (
        <div 
          id="gallery-section" 
          ref={galleryRef} 
          className="relative w-full bg-[#2563EB] z-30 pt-0 pb-12 overflow-hidden -mt-1"
        >
          <TypewriterSection scrollYProgress={galleryScrollY} />
        </div>
      ) : (
        <motion.div 
          id="gallery-section" 
          ref={galleryRef} 
          style={{ backgroundColor: galleryBg }} 
          className="relative w-full sm:h-[220vh] z-30 -mt-1"
        >
          <motion.div 
            style={{ backgroundColor: galleryBg }} 
            className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center"
          >
            <TypewriterSection scrollYProgress={galleryScrollY} />
          </motion.div>
        </motion.div>
      )}

      {/* 4. Capability Cards Section on white background */}
      <div id="hover-list-section" className="w-full bg-white relative z-50 pt-16 sm:pt-4 pb-0 mt-0 sm:-mt-[25vh] lg:-mt-[30vh]">
        <div id="capabilities-section" className="absolute -top-20" />
        {/* Mobile only: Ideas in Action and subtitle belong to Hover Image List section with white background */}
        <div className="block sm:hidden w-full px-6 mb-10">
          <IdeasInActionHeader isMobile={true} />
        </div>

        <HoverImageList 
          items={CAPABILITIES_DATA.map(cap => ({
            id: cap.id,
            label: cap.label,
            image: cap.image,
            category: cap.categoryLabel,
            showcases: cap.showcases
          }))} 
          onExpandedChange={(idx) => setCapabilitiesExpandedIndex(idx)}
          onItemClick={(item, idx, showcase) => {
            sessionStorage.setItem("home_scroll_position", window.scrollY.toString());
            triggerReveal(() => {
              if (showcase) {
                if (showcase.url) {
                  navigate(showcase.url);
                  return;
                }
                if (showcase.projectId) {
                  navigate(`/case-study-project/${showcase.projectId}`);
                  return;
                }
                const lowerTitle = showcase.title.toLowerCase();
                if (lowerTitle.includes("buff box") || lowerTitle.includes("buff packaging")) {
                  navigate(`/case-study-project/BuffBox`);
                  return;
                }
                if (lowerTitle.includes("pre-school fee management") || lowerTitle.includes("official duty")) {
                  navigate(`/case-study-project/Pre-school-Fee-Management`);
                  return;
                }
                if (lowerTitle.includes("interpack")) {
                  navigate(`/case-study-project/interpack`);
                  return;
                }
                const matchedProject = PORTFOLIO_PROJECTS.find(p => p.title.toLowerCase() === lowerTitle);
                if (matchedProject) {
                  navigate(`/case-study-project/${matchedProject.id}`);
                  return;
                }
              }
              const detail = CAPABILITIES_DATA[idx];
              if (detail) {
                navigate(`/case-study/${detail.id}`);
              }
            });
          }}
        />

        {/* Embedded AboutMe30Sec Section */}
        <section 
          id="about-section" 
          className={`relative w-full pt-20 sm:pt-28 pb-16 transition-all duration-300 ${
            theme === "light"
              ? "bg-white"
              : "bg-zinc-950"
          }`}
        >
          <div className="relative z-10 w-full px-6 sm:px-12 lg:px-16">
            {/* Mount AboutMe30Sec with dynamic theme prop */}
            <AboutMe30Sec theme={theme} />
          </div>
        </section>

        {/* Career Timeline Section */}
        <section id="career-section" className={`relative w-full py-16 sm:py-20 transition-colors duration-300 ${
          theme === "light"
            ? "bg-white"
            : "bg-zinc-950/40"
        }`}>
          <div className="relative z-10 w-full px-6 sm:px-12 lg:px-16">
            {/* Render CareerTimeline */}
            <CareerTimeline theme={theme} />
          </div>
        </section>
      </div>

      {/* Creative Approach Section matching attached image */}
      <CreativeApproach />

      {/* Pre-Footer Image Section */}
      <section className="w-full relative overflow-hidden bg-[#2563EB] -mb-1">
        <div className="w-full h-[350px] sm:h-[500px] md:h-[650px] lg:h-[800px] relative">
          <img 
            src="/hero-bg.jpg" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {/* Left-aligned Display Statement and Get in Touch CTA (stacked below on both mobile and desktop) */}
          <div className="absolute inset-0 z-20 flex flex-col items-start justify-center gap-5 sm:gap-6 md:gap-7 lg:gap-8 px-6 sm:px-12 lg:px-16 pointer-events-none select-none">
            <h2 
              className="font-satoshi font-sans font-medium text-[32px] sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.08] !text-white !text-[#ffffff] text-left"
              style={{ fontFamily: "'Satoshi', var(--font-sans), system-ui, sans-serif", fontWeight: 500 }}
            >
              <span className="block !text-white font-medium">Turn Ideas</span>
              <span className="block !text-white font-medium">Into AI Solution</span>
            </h2>

            <a
              href="/contact"
              onClick={handleContactPageClick}
              className="group pointer-events-auto inline-flex items-center gap-1.5 sm:gap-2.5 font-satoshi font-sans font-medium text-base sm:text-xl md:text-2xl lg:text-3xl tracking-tight !text-white whitespace-nowrap shrink-0 cursor-pointer transition-opacity duration-300 hover:opacity-90"
            >
              <span className="!text-white">Get in Touch</span>
              <ArrowUpRight
                className="w-[18px] h-[18px] sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 !text-white stroke-[2] shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1"
                aria-hidden="true"
              />
            </a>
          </div>
          {/* Smooth multi-stop bottom color blend into footer background */}
          <div 
            className="absolute inset-x-0 bottom-0 h-3/4 pointer-events-none z-10" 
            style={{
              background: 'linear-gradient(to bottom, rgba(37, 99, 235, 0) 0%, rgba(37, 99, 235, 0.1) 20%, rgba(37, 99, 235, 0.35) 40%, rgba(37, 99, 235, 0.7) 65%, rgba(37, 99, 235, 0.95) 82%, rgba(37, 99, 235, 1) 90%, rgba(37, 99, 235, 1) 100%)'
            }}
          />
        </div>
      </section>

      {/* Footer Section */}
      <footer id="contact-section" className="relative overflow-hidden bg-[#2563EB] text-white pt-24 pb-0">
        <div className="relative z-10 w-full mx-auto select-none">
          {/* Top content wrapper with margins */}
          <div className="px-6 sm:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start mb-24">
            
            {/* Left part: Time, Title and pill button */}
            <div className="lg:col-span-8 flex flex-col items-start">
              {/* Dynamic local time */}
              <div className="text-xs text-white flex items-center gap-2 mb-8 tracking-wider uppercase font-sans">
                {localTime && parseInt(localTime.split(":")[0], 10) >= 6 && parseInt(localTime.split(":")[0], 10) < 18 ? (
                  <Sun className="h-4 w-4 text-white" />
                ) : (
                  <Moon className="h-4 w-4 text-white" />
                )}
                <span>
                  {localTime ? `${localTime} Kuala Lumpur, MY` : "05:03 PM Kuala Lumpur, MY"}
                </span>
              </div>

              {/* Contact email */}
              <h2 className="text-2xl sm:text-4xl md:text-5xl font-sans font-medium tracking-tight text-white !text-[#ffffff] leading-[1.15] max-w-full mb-10">
                zulhilminasir999@gmail.com
              </h2>

              {/* Download Resume button */}
              <a
                href="/assets/aistudio/Zulhilmi_Nasir_My_Resume_UIUX_Web_Developer_df74f7a2.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-[#2563EB] hover:bg-white/90 active:scale-95 transition-all px-7 py-3.5 rounded-full font-sans font-semibold tracking-wide text-sm shadow-xl group cursor-pointer"
              >
                <span className="inline-flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M14.25 2.25V6a2.25 2.25 0 0 0 2.25 2.25h3.75l-6-6Z" />
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M6 2.25A2.25 2.25 0 0 0 3.75 4.5v15A2.25 2.25 0 0 0 6 21.75h12a2.25 2.25 0 0 0 2.25-2.25V9.75H16.5a3.75 3.75 0 0 1-3.75-3.75V2.25H6Zm1.5 6a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5h-3Zm0 4a.75.75 0 0 0 0 1.5h9a.75.75 0 0 0 0-1.5h-9Zm0 3.75a.75.75 0 0 0 0 1.5h9a.75.75 0 0 0 0-1.5h-9Z"
                    />
                  </svg>
                </span>
                <span>View My CV</span>
              </a>
            </div>

            {/* Right part: Explore & Socials columns */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-8 lg:justify-items-end w-full">
              {/* Explore Column */}
              <div className="flex flex-col gap-3 text-sm lg:min-w-[120px]">
                <span className="text-white font-sans text-xs uppercase tracking-widest mb-2 font-bold">Explore</span>
                <a 
                  href="#hero-section" 
                  onClick={(e) => handleNavClick(e, '#hero-section')} 
                  className="text-white hover:text-white/80 transition-colors text-[15px]"
                >
                  Home
                </a>
                <a 
                  href="#services-section" 
                  onClick={(e) => handleNavClick(e, '#services-section')} 
                  className="text-white hover:text-white/80 transition-colors text-[15px]"
                >
                  Services
                </a>
                <a 
                  href="#integration-section" 
                  onClick={(e) => handleNavClick(e, '#integration-section')} 
                  className="text-white hover:text-white/80 transition-colors text-[15px]"
                >
                  Software &amp; AI Solution
                </a>
                <a 
                  href="#capabilities-section" 
                  onClick={(e) => handleNavClick(e, '#capabilities-section')} 
                  className="text-white hover:text-white/80 transition-colors text-[15px]"
                >
                  Projects
                </a>
                <a 
                  href="#about-section" 
                  onClick={(e) => handleNavClick(e, '#about-section')} 
                  className="text-white hover:text-white/80 transition-colors text-[15px]"
                >
                  About
                </a>
                <a 
                  href="#career-section" 
                  onClick={(e) => handleNavClick(e, '#career-section')} 
                  className="text-white hover:text-white/80 transition-colors text-[15px]"
                >
                  Career
                </a>
              </div>

              {/* Socials Column */}
              <div className="flex flex-col gap-3 text-sm lg:min-w-[120px]">
                <span className="text-white font-sans text-xs uppercase tracking-widest mb-2 font-bold">Socials</span>
                <a 
                  href="https://www.linkedin.com/in/zulhilminasir1999" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-white hover:text-white/80 transition-colors text-[15px]"
                >
                  LinkedIn
                </a>
                <a 
                  href="https://github.com/zulhilminasir999-stack" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-white hover:text-white/80 transition-colors text-[15px]"
                >
                  GitHub
                </a>
                <a 
                  href="https://www.instagram.com/zulhilminasir_/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-white hover:text-white/80 transition-colors text-[15px]"
                >
                  Instagram
                </a>
                <a 
                  href="https://www.facebook.com/zulhilmi.nasir.1/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-white hover:text-white/80 transition-colors text-[15px]"
                >
                  Facebook
                </a>
                <a 
                  href="https://x.com/syemzi" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-white hover:text-white/80 transition-colors text-[15px]"
                >
                  The X
                </a>
                <a 
                  href="https://t.me/zulhilminasir9" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-white hover:text-white/80 transition-colors text-[15px]"
                >
                  Telegram
                </a>
              </div>
            </div>

          </div>

          {/* Metadata Row */}
          <div className="flex justify-between items-end px-6 sm:px-12 lg:px-16 text-[10px] text-white uppercase tracking-widest font-sans mb-2">
            <div>
              <div>2026 ZULHILMI,</div>
              <div>ALL RIGHTS RESERVED</div>
            </div>
            <div className="text-right">
              <a href="#contact-section" onClick={(e) => e.preventDefault()} className="hover:text-white/80 transition-colors block">TERMS</a>
              <a href="#contact-section" onClick={(e) => e.preventDefault()} className="hover:text-white/80 transition-colors block mt-1">PRIVACY POLICY</a>
            </div>
          </div>

          {/* Bottom Giant Typographic Name "ZULHILMI" with perfect edge-to-edge SVG */}
          <div className="w-full overflow-hidden m-0 p-0 block leading-none">
            <svg viewBox="0 0 620 111" className="w-full h-auto m-0 p-0 block select-none translate-y-[2px]" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="zulhilmi-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#ffffff" />
                </linearGradient>
              </defs>
              <text 
                x="-6" 
                y="111" 
                textLength="632"
                lengthAdjust="spacingAndGlyphs"
                fontFamily="Inter, system-ui, -apple-system, sans-serif" 
                fontWeight="900" 
                fontSize="144" 
                fill="url(#zulhilmi-gradient)"
                style={{ letterSpacing: "-0.05em" }}
              >
                ZULHILMI
              </text>
            </svg>
          </div>

        </div>
      </footer>

    </div>
      <FloatingMenu visible={isMobile && showSideMenu && !isMobileMenuOpen} onNavClick={(targetId) => handleNavClick({ preventDefault: () => {} } as any, targetId)} />
    </>
  );
}
