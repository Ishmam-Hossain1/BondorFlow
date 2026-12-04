import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Menu,
  X,
  ArrowRight,
  Anchor,
  ChevronDown,
  CalendarClock,
  Cpu,
  Layers,
  Wallet,
  Hourglass,
  SlidersHorizontal,
  TrendingUp,
  Timer,
  CalendarCheck,
  Clock4,
  Ship,
  Navigation,
  RefreshCw,
  Receipt,
  ListOrdered,
  BarChart3,
  Info,
  LayoutDashboard,
  CalendarRange,
  Building2,
  CalendarPlus,
  Sparkles,
  CheckCircle2,
  LineChart,
  FlaskConical,
  Landmark,
  Recycle,
} from 'lucide-react';
import { BrandLogo } from '../../assets/BrandLogo';

export const LandingPage: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y < 900) {
        setParallaxY(y * 0.12);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal-on-scroll');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      revealEls.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-turquoise-accent selection:text-deep-ocean-navy">
      {/* NAVIGATION BAR */}
      <header
        id="main-navbar"
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-state-change border-b border-dark-outline-variant/60 ${
          scrolled ? 'bg-deep-ocean-navy' : 'bg-deep-ocean-navy/85 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-gutter-lg h-20 flex items-center justify-between gap-gutter-md">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise-accent rounded"
          >
            <BrandLogo />
          </a>

          {/* Centre Desktop Nav */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-xl">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="text-label-lg text-industrial-white hover:text-turquoise-accent transition-colors duration-state-change"
            >
              Home
            </a>
            <a
              href="#solutions"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('solutions');
              }}
              className="text-label-lg text-slate-grey hover:text-turquoise-accent transition-colors duration-state-change"
            >
              Solutions
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('how-it-works');
              }}
              className="text-label-lg text-slate-grey hover:text-turquoise-accent transition-colors duration-state-change"
            >
              How It Works
            </a>
            <a
              href="#dashboard"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('dashboard');
              }}
              className="text-label-lg text-slate-grey hover:text-turquoise-accent transition-colors duration-state-change"
            >
              Features
            </a>
            <a
              href="#impact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('impact');
              }}
              className="text-label-lg text-slate-grey hover:text-turquoise-accent transition-colors duration-state-change"
            >
              Impact
            </a>
            <a
              href="#ecosystem"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('ecosystem');
              }}
              className="text-label-lg text-slate-grey hover:text-turquoise-accent transition-colors duration-state-change"
            >
              About
            </a>
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-gutter-md">
            <Link
              to="/login"
              className="px-gutter-md py-2 text-label-lg text-industrial-white hover:text-turquoise-accent transition-colors duration-state-change"
            >
              Log In
            </Link>
            <Link
              to="/roles"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-turquoise-accent text-deep-ocean-navy font-label hover:bg-ocean-teal hover:text-industrial-white transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise-accent"
            >
              <span className="text-label-lg">Get Started</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-dark-outline-variant bg-dark-surface-container-low text-industrial-white hover:border-turquoise-accent transition-colors duration-state-change"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-deep-ocean-navy border-b border-dark-outline-variant px-gutter-lg py-gutter-lg">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-md">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('home');
                }}
                className="text-label-lg text-industrial-white py-1"
              >
                Home
              </a>
              <a
                href="#solutions"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('solutions');
                }}
                className="text-label-lg text-slate-grey py-1"
              >
                Solutions
              </a>
              <a
                href="#how-it-works"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('how-it-works');
                }}
                className="text-label-lg text-slate-grey py-1"
              >
                How It Works
              </a>
              <a
                href="#dashboard"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('dashboard');
                }}
                className="text-label-lg text-slate-grey py-1"
              >
                Features
              </a>
              <a
                href="#impact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('impact');
                }}
                className="text-label-lg text-slate-grey py-1"
              >
                Impact
              </a>
              <a
                href="#ecosystem"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('ecosystem');
                }}
                className="text-label-lg text-slate-grey py-1"
              >
                About
              </a>
              <div className="pt-gutter-md border-t border-dark-outline-variant flex items-center gap-gutter-md">
                <Link
                  to="/login"
                  className="px-gutter-md py-2 text-label-lg text-industrial-white border border-dark-outline-variant rounded"
                >
                  Log In
                </Link>
                <Link
                  to="/roles"
                  className="flex-1 text-center px-gutter-lg py-2.5 rounded bg-turquoise-accent text-deep-ocean-navy text-label-lg font-label"
                >
                  Get Started
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* 5. HERO SECTION */}
        <section
          id="home"
          className="relative min-h-[1024px] bg-deep-ocean-navy text-industrial-white overflow-hidden flex items-center pt-24 pb-16"
        >
          <div className="absolute inset-0 z-0 overflow-hidden bg-gradient-to-br from-deep-ocean-navy via-maritime-blue to-deep-ocean-navy">
            <img
              src="/images/hero-seaport.webp"
              alt="AI-generated aerial view of commercial seaport with cargo vessels, container cranes, and deep ocean water"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              style={{ transform: `scale(1.05) translateY(${parallaxY}px)` }}
              className="w-full h-full object-cover object-right transition-transform duration-150 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-deep-ocean-navy via-deep-ocean-navy/85 to-deep-ocean-navy/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-ocean-navy via-transparent to-deep-ocean-navy/60" />
            <span className="hidden sm:inline-block absolute bottom-4 right-4 z-10 px-2 py-0.5 rounded-sm bg-deep-ocean-navy/80 border border-dark-outline-variant/70 font-label text-[11px] text-slate-grey">
              AI-Generated Visual
            </span>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg w-full grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-sm border border-ocean-teal/50 bg-dark-surface-container-low/80">
                <span className="w-1.5 h-1.5 rounded-full bg-turquoise-accent" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase text-turquoise-accent">
                  MARITIME INTELLIGENCE. SMARTER OPERATIONS.
                </span>
              </div>

              <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-industrial-white text-balance">
                Smarter Ports. <span className="text-turquoise-accent">Shorter Waits.</span> Seamless
                Operations.
              </h1>

              <p className="text-body-lg text-slate-grey max-w-prose text-pretty">
                BondorFlow brings intelligent scheduling, predictive analytics and operational
                optimization to cargo terminals. Reduce unnecessary waiting, coordinate vessel
                arrivals and make better use of existing maritime infrastructure through AI-powered
                decision support.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <Link
                  to="/roles"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-turquoise-accent text-deep-ocean-navy font-label hover:bg-industrial-white transition-colors duration-state-change"
                >
                  <span className="text-label-lg">Get Started</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href="#dashboard"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('dashboard');
                  }}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded border border-dark-outline-variant bg-dark-surface-container-low/80 text-industrial-white font-label hover:border-turquoise-accent hover:text-turquoise-accent transition-colors duration-state-change"
                >
                  <span className="text-label-lg">Explore Platform</span>
                </a>
              </div>
            </div>

            {/* Right Understated Maritime Operations Telemetry Overlays */}
            <div className="lg:col-span-5 relative flex flex-col gap-gutter-lg lg:items-end">
              {/* Telemetry Card 1 */}
              <div className="w-full max-w-xs rounded-md border border-dark-outline-variant bg-deep-ocean-navy/90 p-gutter-md">
                <div className="flex items-center justify-between border-b border-dark-outline-variant pb-2 mb-3">
                  <span className="font-label text-label-sm uppercase text-slate-grey">
                    EST. WAITING TIME
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-label-sm text-turquoise-accent">
                    <span className="w-1.5 h-1.5 rounded-full bg-turquoise-accent" aria-hidden="true" />
                    <span>Illustrative</span>
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-gutter-md">
                  <span className="font-headline text-headline-lg-mobile text-industrial-white tabular-nums">
                    1.4 hrs
                  </span>
                  <span className="font-label text-label-sm text-turquoise-accent tabular-nums">
                    Queue: 03 Vessels
                  </span>
                </div>
                <p className="text-body-sm text-slate-grey mt-1">
                  Modeled anchorage wait before Jetty B-02 berth slot
                </p>
              </div>

              {/* Telemetry Card 2 */}
              <div className="w-full max-w-xs rounded-md border border-ocean-teal/60 bg-deep-ocean-navy/90 p-gutter-md lg:mr-8">
                <div className="flex items-center justify-between border-b border-dark-outline-variant pb-2 mb-3">
                  <span className="font-label text-label-sm uppercase text-slate-grey">
                    BERTH AVAILABILITY
                  </span>
                  <Anchor className="w-4 h-4 text-turquoise-accent" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-body-sm">
                    <span className="text-industrial-white text-body-sm">Jetty B-01 (Bulk)</span>
                    <span className="font-label text-label-sm text-slate-grey tabular-nums">
                      Occupied · 14:20
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-body-sm">
                    <span className="text-industrial-white text-body-sm">Jetty B-02 (Container)</span>
                    <span className="font-label text-label-sm text-turquoise-accent tabular-nums">
                      Open · 08:30 BST
                    </span>
                  </div>
                  <div className="pt-2 border-t border-dark-outline-variant flex items-center justify-between">
                    <span className="text-body-sm text-slate-grey">Next Vessel: MV Padma Express</span>
                    <span className="font-label text-label-sm text-turquoise-accent">AI Slot</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <a
            href="#overview-strip"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('overview-strip');
            }}
            aria-label="Scroll to platform overview"
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-slate-grey hover:text-turquoise-accent transition-colors duration-state-change"
          >
            <span className="font-label text-label-sm uppercase tracking-widest">Scroll</span>
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          </a>
        </section>

        {/* 6. PLATFORM OVERVIEW STRIP */}
        <section
          id="overview-strip"
          className="bg-maritime-blue border-y border-dark-outline-variant text-industrial-white"
        >
          <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            <div className="flex items-center gap-gutter-sm">
              <div className="w-10 h-10 rounded border border-ocean-teal/50 bg-deep-ocean-navy flex items-center justify-center text-turquoise-accent shrink-0">
                <CalendarClock className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="font-headline text-label-lg text-industrial-white">
                Intelligent Vessel Scheduling
              </span>
            </div>

            <div className="flex items-center gap-gutter-sm">
              <div className="w-10 h-10 rounded border border-ocean-teal/50 bg-deep-ocean-navy flex items-center justify-center text-turquoise-accent shrink-0">
                <Cpu className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="font-headline text-label-lg text-industrial-white">
                AI-Powered Duration Estimation
              </span>
            </div>

            <div className="flex items-center gap-gutter-sm">
              <div className="w-10 h-10 rounded border border-ocean-teal/50 bg-deep-ocean-navy flex items-center justify-center text-turquoise-accent shrink-0">
                <Layers className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="font-headline text-label-lg text-industrial-white">
                Terminal Resource Optimization
              </span>
            </div>

            <div className="flex items-center gap-gutter-sm">
              <div className="w-10 h-10 rounded border border-ocean-teal/50 bg-deep-ocean-navy flex items-center justify-center text-turquoise-accent shrink-0">
                <Wallet className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="font-headline text-label-lg text-industrial-white">
                Operational Cost Intelligence
              </span>
            </div>
          </div>
        </section>

        {/* 7. PROBLEM STATEMENT SECTION */}
        <section className="bg-light-surface text-light-on-surface py-section-md lg:py-section-lg">
          <div className="max-w-7xl mx-auto px-gutter-lg">
            <div className="max-w-3xl mb-section-sm reveal-on-scroll">
              <span className="font-label text-label-sm uppercase text-light-primary block mb-gutter-sm">
                Operational Bottlenecks
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance mb-gutter-md">
                Every Hour at Anchor Comes at a Cost.
              </h2>
              <p className="text-body-lg text-light-on-surface-variant text-pretty">
                Limited terminal capacity, uncertain unloading durations and inefficient vessel
                coordination can lead to unnecessary waiting, higher operational expenses and
                disrupted cargo movement.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              <article className="reveal-on-scroll rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col h-full hover:border-ocean-teal transition-colors duration-state-change">
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-deep-ocean-navy via-maritime-blue to-deep-ocean-navy">
                  <img
                    src="/images/waiting-vessels.webp"
                    alt="AI-generated illustration of cargo vessels waiting at anchor offshore"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-sm bg-deep-ocean-navy/80 font-label text-[10px] text-slate-grey">
                    AI-Generated
                  </span>
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                  <div className="w-10 h-10 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary">
                    <Hourglass className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    Unpredictable Waiting Times
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant">
                    Vessel operators lack reliable estimates of when unloading operations can begin.
                  </p>
                </div>
              </article>

              <article className="reveal-on-scroll rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col h-full hover:border-ocean-teal transition-colors duration-state-change">
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-deep-ocean-navy via-maritime-blue to-deep-ocean-navy">
                  <img
                    src="/images/gantry-cranes.webp"
                    alt="AI-generated illustration of industrial gantry cranes along a seaport berth"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-sm bg-deep-ocean-navy/80 font-label text-[10px] text-slate-grey">
                    AI-Generated
                  </span>
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                  <div className="w-10 h-10 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary">
                    <SlidersHorizontal className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    Inefficient Resource Utilization
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant">
                    Limited terminal resources require better coordination and scheduling.
                  </p>
                </div>
              </article>

              <article className="reveal-on-scroll rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col h-full hover:border-ocean-teal transition-colors duration-state-change">
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-deep-ocean-navy via-maritime-blue to-deep-ocean-navy">
                  <img
                    src="/images/container-terminal.webp"
                    alt="AI-generated illustration of stacked shipping containers and logistics trucks in terminal yard"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-sm bg-deep-ocean-navy/80 font-label text-[10px] text-slate-grey">
                    AI-Generated
                  </span>
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                  <div className="w-10 h-10 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary">
                    <TrendingUp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    Rising Operational Costs
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant">
                    Extended waiting periods can increase transportation expenses and disrupt supply
                    chains.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 8. CORE SOLUTION SECTION (BENTO GRID) */}
        <section
          id="solutions"
          className="bg-light-surface-container-low text-light-on-surface py-section-md lg:py-section-lg border-t border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-gutter-lg">
            <div className="max-w-3xl mb-section-sm reveal-on-scroll">
              <span className="font-label text-label-sm uppercase text-light-primary block mb-gutter-sm">
                Core Platform Capabilities
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                Intelligence Across Every Stage of Terminal Operations.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-md items-stretch">
              {/* 1 */}
              <article className="lg:col-span-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-ocean-teal transition-colors duration-state-change">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="w-9 h-9 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary">
                    <Timer className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    AI Unloading-Duration Estimation
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant">
                    Estimate cargo unloading durations using operational inputs and, where
                    available, historical records.
                  </p>
                </div>
                <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between font-label text-label-sm text-light-outline">
                  <span>CARGO &amp; CRANE INPUTS</span>
                  <span className="text-light-primary tabular-nums">~6.5 hrs est.</span>
                </div>
              </article>

              {/* 2 */}
              <article className="lg:col-span-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-ocean-teal transition-colors duration-state-change">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="w-9 h-9 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary">
                    <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    Intelligent Vessel Scheduling
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant">
                    Recommend efficient unloading schedules based on registered terminal capacity and
                    operator-defined constraints.
                  </p>
                </div>
                <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between font-label text-label-sm text-light-outline">
                  <span>CONFLICT-FREE SLOTS</span>
                  <span className="text-light-primary">Constraint-Aware</span>
                </div>
              </article>

              {/* 3 */}
              <article className="lg:col-span-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-ocean-teal transition-colors duration-state-change">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="w-9 h-9 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary">
                    <Clock4 className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    Waiting-Time Estimation
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant">
                    Calculate expected waiting times using current queues and estimated service
                    durations.
                  </p>
                </div>
                <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between font-label text-label-sm text-light-outline">
                  <span>QUEUE PROJECTION</span>
                  <span className="text-light-primary tabular-nums">±15 min window</span>
                </div>
              </article>

              {/* 6. Featured Card: Virtual Terminal Simulator */}
              <article className="md:col-span-2 lg:col-span-8 lg:row-span-2 rounded-md border border-dark-outline-variant bg-deep-ocean-navy text-industrial-white p-gutter-lg flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-wrap items-start justify-between gap-gutter-md">
                  <div className="max-w-lg">
                    <span className="font-label text-label-sm uppercase text-turquoise-accent block mb-1">
                      Featured Capability · 2D Environment
                    </span>
                    <h3 className="font-headline text-headline-md text-industrial-white mb-2">
                      Virtual Terminal Simulator
                    </h3>
                    <p className="text-body-md text-slate-grey">
                      Compare conventional and optimized scheduling scenarios through interactive
                      simulation.
                    </p>
                  </div>
                  <Link
                    to="/terminal/simulator"
                    className="px-2.5 py-1 rounded-sm border border-dark-outline-variant bg-dark-surface-container text-label-sm text-turquoise-accent hover:border-turquoise-accent transition-colors"
                  >
                    Open 2D Simulator →
                  </Link>
                </div>

                <div className="rounded border border-dark-outline-variant bg-dark-surface-container-lowest p-gutter-md maritime-grid-pattern">
                  <div className="flex items-center justify-between text-label-sm text-slate-grey mb-3">
                    <span>TERMINAL QUAY · SECTOR A (4 BERTHS)</span>
                    <span className="text-turquoise-accent tabular-nums">ACTIVE QUEUE: 03</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-sm border border-ocean-teal/60 bg-dark-surface-container-low p-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-8 rounded-sm bg-turquoise-accent" />
                        <div>
                          <div className="font-label text-label-sm text-industrial-white">
                            BERTH B-01 · MV MEGHNA
                          </div>
                          <div className="text-body-sm text-slate-grey tabular-nums">
                            Unloading · 68% Complete
                          </div>
                        </div>
                      </div>
                      <Ship className="w-4 h-4 text-turquoise-accent" aria-hidden="true" />
                    </div>
                    <div className="rounded-sm border border-dark-outline-variant bg-dark-surface-container-low p-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-8 rounded-sm bg-ocean-teal" />
                        <div>
                          <div className="font-label text-label-sm text-industrial-white">
                            BERTH B-02 · AVAILABLE
                          </div>
                          <div className="text-body-sm text-turquoise-accent tabular-nums">
                            Next Slot: 08:30 BST
                          </div>
                        </div>
                      </div>
                      <Anchor className="w-4 h-4 text-slate-grey" aria-hidden="true" />
                    </div>
                    <div className="rounded-sm border border-ocean-teal/60 bg-dark-surface-container-low p-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-8 rounded-sm bg-turquoise-accent" />
                        <div>
                          <div className="font-label text-label-sm text-industrial-white">
                            BERTH B-03 · MV KARNAFULI
                          </div>
                          <div className="text-body-sm text-slate-grey tabular-nums">
                            Crane 02 Active · 2.1h left
                          </div>
                        </div>
                      </div>
                      <Ship className="w-4 h-4 text-turquoise-accent" aria-hidden="true" />
                    </div>
                    <div className="rounded-sm border border-dark-outline-variant bg-dark-surface-container-low p-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-8 rounded-sm bg-warning" />
                        <div>
                          <div className="font-label text-label-sm text-industrial-white">
                            ANCHORAGE · MV SURMA
                          </div>
                          <div className="text-body-sm text-slate-grey tabular-nums">
                            Assigned to B-02 · Wait 1.4h
                          </div>
                        </div>
                      </div>
                      <Navigation className="w-4 h-4 text-warning" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </article>

              {/* 4 */}
              <article className="lg:col-span-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-ocean-teal transition-colors duration-state-change">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="w-9 h-9 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary">
                    <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    Adaptive Rescheduling
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant">
                    Suggest revised schedules when arrivals or unloading operations are delayed.
                  </p>
                </div>
              </article>

              {/* 5 */}
              <article className="lg:col-span-4 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-ocean-teal transition-colors duration-state-change">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="w-9 h-9 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary">
                    <Receipt className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    Waiting-Cost Ledger
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant">
                    Make the estimated financial impact of vessel waiting visible.
                  </p>
                </div>
              </article>

              {/* 7 */}
              <article className="lg:col-span-6 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-sm hover:border-ocean-teal transition-colors duration-state-change">
                <div className="flex items-center gap-gutter-md">
                  <div className="w-9 h-9 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary shrink-0">
                    <ListOrdered className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    Digital Queue Management
                  </h3>
                </div>
                <p className="text-body-md text-light-on-surface-variant">
                  Monitor vessel requests, bookings and operational statuses.
                </p>
              </article>

              {/* 8 */}
              <article className="lg:col-span-6 rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-sm hover:border-ocean-teal transition-colors duration-state-change">
                <div className="flex items-center gap-gutter-md">
                  <div className="w-9 h-9 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center text-light-primary shrink-0">
                    <BarChart3 className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    Operational Analytics
                  </h3>
                </div>
                <p className="text-body-md text-light-on-surface-variant">
                  Visualize waiting times, terminal utilization and operational performance.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 9. PLATFORM DASHBOARD SHOWCASE */}
        <section id="dashboard" className="bg-deep-ocean-navy text-industrial-white py-section-md lg:py-section-lg">
          <div className="max-w-7xl mx-auto px-gutter-lg">
            <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-section-sm reveal-on-scroll">
              <div>
                <span className="font-label text-label-sm uppercase text-turquoise-accent block mb-gutter-sm">
                  Enterprise Control Workspace
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-industrial-white text-balance">
                  Your Terminal. One Intelligent Workspace.
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border border-ocean-teal/60 bg-dark-surface-container-low font-label text-label-sm text-turquoise-accent">
                  <Info className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>ALL METRICS SHOWN ARE ILLUSTRATIVE DEMO DATA</span>
                </span>
                <Link
                  to="/terminal"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-turquoise-accent text-deep-ocean-navy font-label text-label-sm hover:bg-industrial-white transition-colors"
                >
                  <span>Launch Terminal Portal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="rounded-lg border border-dark-outline-variant bg-dark-surface-container-lowest overflow-hidden shadow-2xl">
              {/* Browser Chrome */}
              <div className="px-gutter-md py-3 bg-dark-surface-container-low border-b border-dark-outline-variant flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-dark-outline" />
                  <span className="w-2.5 h-2.5 rounded-full bg-dark-outline" />
                  <span className="w-2.5 h-2.5 rounded-full bg-dark-outline" />
                </div>
                <div className="px-gutter-lg py-1 rounded-sm bg-dark-surface-container-lowest border border-dark-outline-variant font-label text-label-sm text-slate-grey">
                  app.bondorflow.com/terminal/chattogram-sector-a
                </div>
                <span className="font-label text-label-sm text-turquoise-accent hidden sm:inline">
                  DEMO MODE
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                <aside className="lg:col-span-2 bg-dark-surface-container-low border-b lg:border-b-0 lg:border-r border-dark-outline-variant p-gutter-md flex lg:flex-col gap-2 overflow-x-auto">
                  <Link
                    to="/terminal"
                    className="px-3 py-2 rounded-sm bg-maritime-blue text-turquoise-accent font-label text-label-sm flex items-center gap-2 shrink-0"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Overview</span>
                  </Link>
                  <Link
                    to="/terminal/berths"
                    className="px-3 py-2 rounded-sm text-slate-grey hover:text-industrial-white font-label text-label-sm flex items-center gap-2 shrink-0"
                  >
                    <Anchor className="w-4 h-4" />
                    <span>Berths (06)</span>
                  </Link>
                  <Link
                    to="/terminal/queue"
                    className="px-3 py-2 rounded-sm text-slate-grey hover:text-industrial-white font-label text-label-sm flex items-center gap-2 shrink-0"
                  >
                    <Ship className="w-4 h-4" />
                    <span>Vessels (14)</span>
                  </Link>
                  <Link
                    to="/terminal/scheduling"
                    className="px-3 py-2 rounded-sm text-slate-grey hover:text-industrial-white font-label text-label-sm flex items-center gap-2 shrink-0"
                  >
                    <CalendarRange className="w-4 h-4" />
                    <span>Timeline</span>
                  </Link>
                  <Link
                    to="/terminal/cost-ledger"
                    className="px-3 py-2 rounded-sm text-slate-grey hover:text-industrial-white font-label text-label-sm flex items-center gap-2 shrink-0"
                  >
                    <Receipt className="w-4 h-4" />
                    <span>Cost Ledger</span>
                  </Link>
                </aside>

                <div className="lg:col-span-10 p-gutter-lg flex flex-col gap-gutter-lg">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
                    <div className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-md">
                      <span className="font-label text-label-sm text-slate-grey block">
                        REGISTERED VESSELS
                      </span>
                      <span className="font-headline text-headline-md text-industrial-white tabular-nums mt-1 block">
                        14 Active
                      </span>
                    </div>
                    <div className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-md">
                      <span className="font-label text-label-sm text-slate-grey block">
                        BERTH STATUS
                      </span>
                      <span className="font-headline text-headline-md text-turquoise-accent tabular-nums mt-1 block">
                        2 Open / 4 Busy
                      </span>
                    </div>
                    <div className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-md">
                      <span className="font-label text-label-sm text-slate-grey block">
                        EST. AVG WAIT
                      </span>
                      <span className="font-headline text-headline-md text-industrial-white tabular-nums mt-1 block">
                        2.1 hrs
                      </span>
                    </div>
                    <div className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-md">
                      <span className="font-label text-label-sm text-slate-grey block">
                        EST. WAITING COST
                      </span>
                      <span className="font-headline text-headline-md text-warning tabular-nums mt-1 block">
                        BDT 4.8L
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
                    <div className="lg:col-span-8 rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-md">
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-headline text-title-md text-industrial-white">
                          Berth Scheduling Timeline (Illustrative)
                        </span>
                        <span className="font-label text-label-sm text-slate-grey tabular-nums">
                          06:00 — 22:00 BST
                        </span>
                      </div>
                      <div className="flex flex-col gap-3">
                        <div className="grid grid-cols-12 items-center gap-2">
                          <span className="col-span-3 font-label text-label-sm text-slate-grey">
                            Berth B-01
                          </span>
                          <div className="col-span-9 h-7 rounded-sm bg-dark-surface-container-lowest border border-dark-outline-variant relative overflow-hidden">
                            <div className="timeline-bar absolute left-[5%] top-1 bottom-1 w-[65%] rounded-sm bg-light-primary px-2 flex items-center text-label-sm text-industrial-white truncate">
                              MV Meghna Star
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-12 items-center gap-2">
                          <span className="col-span-3 font-label text-label-sm text-slate-grey">
                            Berth B-02
                          </span>
                          <div className="col-span-9 h-7 rounded-sm bg-dark-surface-container-lowest border border-dark-outline-variant relative overflow-hidden">
                            <div className="timeline-bar absolute left-[18%] top-1 bottom-1 w-[72%] rounded-sm bg-turquoise-accent px-2 flex items-center text-label-sm text-deep-ocean-navy font-semibold truncate">
                              MV Padma Express
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-12 items-center gap-2">
                          <span className="col-span-3 font-label text-label-sm text-slate-grey">
                            Berth B-03
                          </span>
                          <div className="col-span-9 h-7 rounded-sm bg-dark-surface-container-lowest border border-dark-outline-variant relative overflow-hidden">
                            <div className="timeline-bar absolute left-[6%] top-1 bottom-1 w-[42%] rounded-sm bg-maritime-blue border border-ocean-teal px-2 flex items-center text-label-sm text-industrial-white truncate">
                              MV Karnafuli
                            </div>
                            <div className="timeline-bar absolute left-[52%] top-1 bottom-1 w-[42%] rounded-sm bg-light-primary px-2 flex items-center text-label-sm text-industrial-white truncate">
                              MV Jamuna
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-4 rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-md flex flex-col justify-between">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-headline text-title-md text-industrial-white">
                          Utilization (Demo)
                        </span>
                        <span className="font-label text-label-sm text-turquoise-accent tabular-nums">
                          78%
                        </span>
                      </div>
                      <div className="flex items-end justify-between gap-2 h-28 pt-2 border-b border-dark-outline-variant">
                        <div className="flex-1 flex flex-col items-center gap-1">
                          <div className="w-full bg-maritime-blue rounded-t-sm h-14" />
                        </div>
                        <div className="flex-1 flex flex-col items-center gap-1">
                          <div className="w-full bg-ocean-teal rounded-t-sm h-20" />
                        </div>
                        <div className="flex-1 flex flex-col items-center gap-1">
                          <div className="w-full bg-turquoise-accent rounded-t-sm h-24" />
                        </div>
                        <div className="flex-1 flex flex-col items-center gap-1">
                          <div className="w-full bg-ocean-teal rounded-t-sm h-16" />
                        </div>
                        <div className="flex-1 flex flex-col items-center gap-1">
                          <div className="w-full bg-turquoise-accent rounded-t-sm h-20" />
                        </div>
                      </div>
                      <div className="flex justify-between font-label text-label-sm text-slate-grey pt-2">
                        <span>B-01</span>
                        <span>B-02</span>
                        <span>B-03</span>
                        <span>B-04</span>
                        <span>B-05</span>
                      </div>
                    </div>
                  </div>

                  <div className="w-full overflow-x-auto rounded-md border border-dark-outline-variant bg-dark-surface-container-low">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-dark-outline-variant bg-dark-surface-container-lowest">
                          <th scope="col" className="px-gutter-md py-3 text-label-sm uppercase text-dark-on-surface-variant">
                            Vessel
                          </th>
                          <th scope="col" className="px-gutter-md py-3 text-label-sm uppercase text-dark-on-surface-variant">
                            Berth
                          </th>
                          <th scope="col" className="px-gutter-md py-3 text-label-sm uppercase text-dark-on-surface-variant">
                            Slot
                          </th>
                          <th scope="col" className="px-gutter-md py-3 text-label-sm uppercase text-dark-on-surface-variant">
                            Wait
                          </th>
                          <th scope="col" className="px-gutter-md py-3 text-label-sm uppercase text-dark-on-surface-variant">
                            Cost
                          </th>
                          <th scope="col" className="px-gutter-md py-3 text-label-sm uppercase text-dark-on-surface-variant">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-dark-outline-variant">
                        <tr>
                          <td className="px-gutter-md py-3 text-body-sm text-industrial-white">
                            MV Padma Express
                          </td>
                          <td className="px-gutter-md py-3 text-body-sm text-slate-grey tabular-nums">
                            Jetty B-02
                          </td>
                          <td className="px-gutter-md py-3 text-body-sm text-slate-grey tabular-nums">
                            08:30 BST
                          </td>
                          <td className="px-gutter-md py-3 text-body-sm text-turquoise-accent tabular-nums">
                            1.4 hrs
                          </td>
                          <td className="px-gutter-md py-3 text-body-sm text-slate-grey tabular-nums">
                            BDT 1.1L
                          </td>
                          <td className="px-gutter-md py-3">
                            <span className="px-2 py-0.5 rounded-sm bg-dark-secondary-container text-turquoise-accent text-label-sm">
                              Scheduled
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="px-gutter-md py-3 text-body-sm text-industrial-white">
                            MV Meghna Star
                          </td>
                          <td className="px-gutter-md py-3 text-body-sm text-slate-grey tabular-nums">
                            Jetty B-01
                          </td>
                          <td className="px-gutter-md py-3 text-body-sm text-slate-grey tabular-nums">
                            06:15 BST
                          </td>
                          <td className="px-gutter-md py-3 text-body-sm text-slate-grey tabular-nums">
                            0.0 hrs
                          </td>
                          <td className="px-gutter-md py-3 text-body-sm text-slate-grey tabular-nums">
                            BDT 0.0L
                          </td>
                          <td className="px-gutter-md py-3">
                            <span className="px-2 py-0.5 rounded-sm bg-maritime-blue text-industrial-white text-label-sm">
                              Unloading
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="px-gutter-md py-3 text-body-sm text-industrial-white">
                            MV Surma Carrier
                          </td>
                          <td className="px-gutter-md py-3 text-body-sm text-slate-grey tabular-nums">
                            Jetty B-04
                          </td>
                          <td className="px-gutter-md py-3 text-body-sm text-slate-grey tabular-nums">
                            11:45 BST
                          </td>
                          <td className="px-gutter-md py-3 text-body-sm text-warning tabular-nums">
                            3.2 hrs
                          </td>
                          <td className="px-gutter-md py-3 text-body-sm text-slate-grey tabular-nums">
                            BDT 2.4L
                          </td>
                          <td className="px-gutter-md py-3">
                            <span className="px-2 py-0.5 rounded-sm bg-dark-surface-container text-warning text-label-sm">
                              At Anchor
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. HOW IT WORKS SECTION */}
        <section id="how-it-works" className="bg-light-surface text-light-on-surface py-section-md lg:py-section-lg">
          <div className="max-w-7xl mx-auto px-gutter-lg">
            <div className="max-w-3xl mb-section-sm reveal-on-scroll">
              <span className="font-label text-label-sm uppercase text-light-primary block mb-gutter-sm">
                Operational Workflow
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                From Arrival to Completion, Intelligently Coordinated.
              </h2>
            </div>

            <div className="relative">
              <div
                className="hidden lg:block absolute top-6 left-6 right-6 h-px bg-light-outline-variant border-t border-dashed border-ocean-teal/60"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-gutter-lg relative z-10">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="w-12 h-12 rounded-md border border-ocean-teal bg-light-surface-container-lowest flex items-center justify-center text-light-primary">
                    <Building2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-label text-label-sm text-light-primary">Step 01</span>
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    Register Terminal
                  </h3>
                  <p className="text-body-sm text-light-on-surface-variant">
                    Terminal operators configure their berths, capacity and operating hours.
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  <div className="w-12 h-12 rounded-md border border-ocean-teal bg-light-surface-container-lowest flex items-center justify-center text-light-primary">
                    <Ship className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-label text-label-sm text-light-primary">Step 02</span>
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    Register Vessel
                  </h3>
                  <p className="text-body-sm text-light-on-surface-variant">
                    Vessel operators provide cargo details and expected arrival information.
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  <div className="w-12 h-12 rounded-md border border-ocean-teal bg-light-surface-container-lowest flex items-center justify-center text-light-primary">
                    <CalendarPlus className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-label text-label-sm text-light-primary">Step 03</span>
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    Request Unloading Slot
                  </h3>
                  <p className="text-body-sm text-light-on-surface-variant">
                    Vessel operators submit appointment requests.
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  <div className="w-12 h-12 rounded-md border border-ocean-teal bg-light-surface-container-lowest flex items-center justify-center text-light-primary">
                    <Sparkles className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-label text-label-sm text-light-primary">Step 04</span>
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    Predict and Optimize
                  </h3>
                  <p className="text-body-sm text-light-on-surface-variant">
                    BondorFlow estimates operational durations and recommends suitable schedules.
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  <div className="w-12 h-12 rounded-md border border-ocean-teal bg-light-surface-container-lowest flex items-center justify-center text-light-primary">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-label text-label-sm text-light-primary">Step 05</span>
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    Coordinate Operations
                  </h3>
                  <p className="text-body-sm text-light-on-surface-variant">
                    Terminal operators approve schedules, monitor queues and review suggested
                    adjustments.
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  <div className="w-12 h-12 rounded-md border border-ocean-teal bg-light-surface-container-lowest flex items-center justify-center text-light-primary">
                    <LineChart className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-label text-label-sm text-light-primary">Step 06</span>
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    Measure Performance
                  </h3>
                  <p className="text-body-sm text-light-on-surface-variant">
                    Review completed operations, waiting costs and resource utilization.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11. VIRTUAL TERMINAL SIMULATION SHOWCASE */}
        <section
          id="simulation"
          className="bg-deep-ocean-navy text-industrial-white py-section-md lg:py-section-lg border-y border-dark-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-gutter-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start mb-section-sm">
              <div className="lg:col-span-7 reveal-on-scroll">
                <span className="font-label text-label-sm uppercase text-turquoise-accent block mb-gutter-sm">
                  Scenario Modeling
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-industrial-white text-balance mb-gutter-md">
                  See the Impact Before Making the Change.
                </h2>
                <p className="text-body-lg text-slate-grey text-pretty">
                  Explore alternative terminal scheduling scenarios in a virtual environment.
                  Compare modeled waiting times, operational costs and resource utilization before
                  applying changes.
                </p>
              </div>
              <div className="lg:col-span-5 lg:text-right flex flex-col lg:items-end gap-3">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border border-warning/50 bg-dark-surface-container-low font-label text-label-sm text-warning">
                  <FlaskConical className="w-4 h-4" aria-hidden="true" />
                  <span>SIMULATED SCENARIO RESULTS (NON-EMPIRICAL)</span>
                </span>
                <Link
                  to="/terminal/simulator"
                  className="inline-flex items-center gap-2 text-label-lg text-turquoise-accent hover:underline"
                >
                  <span>Explore Interactive 2D Terminal Simulator</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
              <div className="rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-gutter-lg flex flex-col gap-gutter-lg">
                <div className="flex items-center justify-between border-b border-dark-outline-variant pb-gutter-md">
                  <div>
                    <span className="font-label text-label-sm text-slate-grey uppercase">
                      Baseline Model
                    </span>
                    <h3 className="font-headline text-headline-md text-industrial-white mt-0.5">
                      Conventional Scheduling
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-sm bg-dark-surface-container text-label-sm text-slate-grey">
                    First-Come Queue
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-gutter-md">
                  <div className="p-gutter-md rounded border border-dark-outline-variant bg-dark-surface-container-lowest">
                    <span className="font-label text-label-sm text-slate-grey block">
                      AVERAGE WAITING TIME
                    </span>
                    <span className="font-headline text-headline-md text-industrial-white tabular-nums mt-1 block">
                      6.8 hrs
                    </span>
                  </div>
                  <div className="p-gutter-md rounded border border-dark-outline-variant bg-dark-surface-container-lowest">
                    <span className="font-label text-label-sm text-slate-grey block">
                      TOTAL WAITING HOURS
                    </span>
                    <span className="font-headline text-headline-md text-industrial-white tabular-nums mt-1 block">
                      81.6 hrs
                    </span>
                  </div>
                  <div className="p-gutter-md rounded border border-dark-outline-variant bg-dark-surface-container-lowest">
                    <span className="font-label text-label-sm text-slate-grey block">
                      TERMINAL UTILIZATION
                    </span>
                    <span className="font-headline text-headline-md text-industrial-white tabular-nums mt-1 block">
                      58%
                    </span>
                  </div>
                  <div className="p-gutter-md rounded border border-dark-outline-variant bg-dark-surface-container-lowest">
                    <span className="font-label text-label-sm text-slate-grey block">
                      EST. WAITING COSTS
                    </span>
                    <span className="font-headline text-headline-md text-warning tabular-nums mt-1 block">
                      BDT 14.2L
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-md border border-turquoise-accent/70 bg-dark-surface-container-low p-gutter-lg flex flex-col gap-gutter-lg">
                <div className="flex items-center justify-between border-b border-dark-outline-variant pb-gutter-md">
                  <div>
                    <span className="font-label text-label-sm text-turquoise-accent uppercase">
                      Simulated Optimization
                    </span>
                    <h3 className="font-headline text-headline-md text-industrial-white mt-0.5">
                      Intelligent Scheduling
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-sm bg-turquoise-accent text-deep-ocean-navy font-semibold text-label-sm">
                    BondorFlow Modeled
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-gutter-md">
                  <div className="p-gutter-md rounded border border-ocean-teal/50 bg-dark-surface-container-lowest">
                    <span className="font-label text-label-sm text-slate-grey block">
                      AVERAGE WAITING TIME
                    </span>
                    <span className="font-headline text-headline-md text-turquoise-accent tabular-nums mt-1 block">
                      2.4 hrs
                    </span>
                  </div>
                  <div className="p-gutter-md rounded border border-ocean-teal/50 bg-dark-surface-container-lowest">
                    <span className="font-label text-label-sm text-slate-grey block">
                      TOTAL WAITING HOURS
                    </span>
                    <span className="font-headline text-headline-md text-turquoise-accent tabular-nums mt-1 block">
                      28.8 hrs
                    </span>
                  </div>
                  <div className="p-gutter-md rounded border border-ocean-teal/50 bg-dark-surface-container-lowest">
                    <span className="font-label text-label-sm text-slate-grey block">
                      TERMINAL UTILIZATION
                    </span>
                    <span className="font-headline text-headline-md text-turquoise-accent tabular-nums mt-1 block">
                      82%
                    </span>
                  </div>
                  <div className="p-gutter-md rounded border border-ocean-teal/50 bg-dark-surface-container-lowest">
                    <span className="font-label text-label-sm text-slate-grey block">
                      EST. WAITING COSTS
                    </span>
                    <span className="font-headline text-headline-md text-turquoise-accent tabular-nums mt-1 block">
                      BDT 5.1L
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 12. TARGET AUDIENCE SECTION */}
        <section id="ecosystem" className="bg-light-surface text-light-on-surface py-section-md lg:py-section-lg">
          <div className="max-w-7xl mx-auto px-gutter-lg">
            <div className="max-w-3xl mb-section-sm reveal-on-scroll">
              <span className="font-label text-label-sm uppercase text-light-primary block mb-gutter-sm">
                Ecosystem Alignment
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                Built for Bangladesh&apos;s Maritime and Industrial Ecosystem.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col h-full">
                <div className="relative h-44 overflow-hidden bg-gradient-to-br from-deep-ocean-navy via-maritime-blue to-deep-ocean-navy">
                  <img
                    src="/images/private-jetty.webp"
                    alt="AI-generated illustration of a private industrial river jetty in Bangladesh"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-sm bg-deep-ocean-navy/80 font-label text-[10px] text-slate-grey">
                    AI-Generated
                  </span>
                </div>
                <div className="p-gutter-md flex-1 flex flex-col justify-between gap-2">
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    Private Jetty Operators
                  </h3>
                  <p className="text-body-sm text-light-on-surface-variant">
                    Coordinate riverfront berths and bulk unloading cranes with predictable
                    turnaround schedules.
                  </p>
                </div>
              </article>

              <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col h-full">
                <div className="relative h-44 overflow-hidden bg-gradient-to-br from-deep-ocean-navy via-maritime-blue to-deep-ocean-navy">
                  <img
                    src="/images/inland-terminal.webp"
                    alt="AI-generated illustration of an inland cargo terminal and container depot"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-sm bg-deep-ocean-navy/80 font-label text-[10px] text-slate-grey">
                    AI-Generated
                  </span>
                </div>
                <div className="p-gutter-md flex-1 flex flex-col justify-between gap-2">
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    Inland Cargo Terminals
                  </h3>
                  <p className="text-body-sm text-light-on-surface-variant">
                    Balance barge arrivals, yard handling equipment, and customs clearance windows.
                  </p>
                </div>
              </article>

              <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col h-full">
                <div className="relative h-44 overflow-hidden bg-gradient-to-br from-deep-ocean-navy via-maritime-blue to-deep-ocean-navy">
                  <img
                    src="/images/coastal-vessel.webp"
                    alt="Coastal general cargo vessel navigating river waters (CC BY-SA 4.0, Alexxx1979)"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-gutter-md flex-1 flex flex-col justify-between gap-2">
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    Shipping and Vessel Operators
                  </h3>
                  <p className="text-body-sm text-light-on-surface-variant">
                    Gain transparent slot confirmations and reduce idle anchorage fuel burn and
                    demurrage exposure.
                  </p>
                </div>
              </article>

              <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col h-full">
                <div className="relative h-44 overflow-hidden bg-gradient-to-br from-deep-ocean-navy via-maritime-blue to-deep-ocean-navy">
                  <img
                    src="/images/bulk-cargo-terminal.webp"
                    alt="Industrial bulk cargo unloader cranes at terminal quay (CC BY-SA 4.0, AgainErick)"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-gutter-md flex-1 flex flex-col justify-between gap-2">
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    Industrial Cargo-Handling Businesses
                  </h3>
                  <p className="text-body-sm text-light-on-surface-variant">
                    Align raw material deliveries directly with factory hopper and warehouse
                    capacity.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 13. SUSTAINABILITY AND IMPACT SECTION */}
        <section
          id="impact"
          className="bg-light-surface-container-low text-light-on-surface py-section-md lg:py-section-lg border-t border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-gutter-lg">
            <div className="max-w-3xl mb-section-sm reveal-on-scroll">
              <span className="font-label text-label-sm uppercase text-light-primary block mb-gutter-sm">
                Sustainable Development Alignment
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance mb-gutter-md">
                More Efficient Terminals. More Sustainable Trade.
              </h2>
              <p className="text-body-lg text-light-on-surface-variant text-pretty">
                BondorFlow aims to improve economic productivity and terminal infrastructure
                utilization through software coordination—without requiring additional physical berth
                construction. The platform tracks measurable operational indicators including vessel
                waiting time, operational cost estimates, scheduling conflicts, and terminal
                utilization.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-sm bg-sdg-8 text-industrial-white font-label text-label-sm font-bold">
                    SDG 8.2
                  </span>
                  <TrendingUp className="w-5 h-5 text-sdg-8" aria-hidden="true" />
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  Economic Productivity and Innovation
                </h3>
                <p className="text-body-md text-light-on-surface-variant">
                  Supports higher cargo-handling productivity through data-driven scheduling and
                  reduced idle berth intervals.
                </p>
              </article>

              <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-sm bg-sdg-9 text-deep-ocean-navy font-label text-label-sm font-bold">
                    SDG 9.1
                  </span>
                  <Landmark className="w-5 h-5 text-sdg-9" aria-hidden="true" />
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  Reliable and Sustainable Infrastructure
                </h3>
                <p className="text-body-md text-light-on-surface-variant">
                  Strengthens existing port and inland waterway terminal reliability through
                  transparent queue coordination.
                </p>
              </article>

              <article className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-sm bg-sdg-9 text-deep-ocean-navy font-label text-label-sm font-bold">
                    SDG 9.4
                  </span>
                  <Recycle className="w-5 h-5 text-sdg-9" aria-hidden="true" />
                </div>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  Industrial Resource Efficiency
                </h3>
                <p className="text-body-md text-light-on-surface-variant">
                  Maximizes utilization of cranes, berths, and labor shifts while surfacing
                  estimated waiting-cost indicators.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 14. FINAL CALL-TO-ACTION SECTION */}
        <section className="relative bg-deep-ocean-navy text-industrial-white py-section-lg overflow-hidden">
          <div className="absolute inset-0 z-0 bg-gradient-to-br from-deep-ocean-navy via-maritime-blue to-deep-ocean-navy">
            <img
              src="/images/cta-seaport.webp"
              alt="Commercial container vessel approaching a seaport terminal at dusk (CC BY-SA 2.0, Eric Kilby)"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-deep-ocean-navy/80" />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-lg">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-industrial-white text-balance">
              The Future of Terminal Operations Starts Here.
            </h2>
            <p className="text-body-lg text-slate-grey max-w-2xl text-pretty">
              Transform the way vessels, terminals and cargo operations are coordinated with
              intelligent scheduling and data-driven decision support.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
              <Link
                to="/roles"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-turquoise-accent text-deep-ocean-navy font-label hover:bg-industrial-white transition-colors duration-state-change"
              >
                <span className="text-label-lg">Get Started with BondorFlow</span>
              </Link>
              <Link
                to="/terminal"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded border border-dark-outline-variant bg-dark-surface-container-low/80 text-industrial-white font-label hover:border-turquoise-accent hover:text-turquoise-accent transition-colors duration-state-change"
              >
                <span className="text-label-lg">Explore Platform</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* 15. FOOTER */}
      <footer className="bg-dark-surface-container-lowest text-industrial-white border-t border-dark-outline-variant maritime-grid-pattern">
        <div className="max-w-7xl mx-auto px-gutter-lg py-section-md">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-section-sm border-b border-dark-outline-variant">
            <div className="md:col-span-5 flex flex-col gap-gutter-md">
              <BrandLogo size="sm" />
              <p className="font-headline text-title-md text-turquoise-accent">
                Intelligent Scheduling. Efficient Terminals.
              </p>
              <p className="text-body-sm text-slate-grey max-w-sm">
                AI-powered vessel scheduling and terminal optimization platform designed for
                Bangladesh&apos;s maritime and inland cargo infrastructure.
              </p>
            </div>

            <div className="md:col-span-2 flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-industrial-white">
                Platform
              </span>
              <a
                href="#solutions"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('solutions');
                }}
                className="text-body-sm text-slate-grey hover:text-turquoise-accent transition-colors"
              >
                Features
              </a>
              <a
                href="#solutions"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('solutions');
                }}
                className="text-body-sm text-slate-grey hover:text-turquoise-accent transition-colors"
              >
                Solutions
              </a>
              <a
                href="#how-it-works"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('how-it-works');
                }}
                className="text-body-sm text-slate-grey hover:text-turquoise-accent transition-colors"
              >
                How It Works
              </a>
              <Link
                to="/roles"
                className="text-body-sm text-slate-grey hover:text-turquoise-accent transition-colors"
              >
                Demo Workspaces
              </Link>
            </div>

            <div className="md:col-span-2 flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-industrial-white">
                Portals
              </span>
              <Link
                to="/terminal"
                className="text-body-sm text-slate-grey hover:text-turquoise-accent transition-colors"
              >
                Terminal Operator
              </Link>
              <Link
                to="/vessel"
                className="text-body-sm text-slate-grey hover:text-turquoise-accent transition-colors"
              >
                Vessel Operator
              </Link>
              <Link
                to="/login"
                className="text-body-sm text-slate-grey hover:text-turquoise-accent transition-colors"
              >
                Login Mockup
              </Link>
              <Link
                to="/register"
                className="text-body-sm text-slate-grey hover:text-turquoise-accent transition-colors"
              >
                Register Mockup
              </Link>
            </div>

            <div className="md:col-span-3 flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase text-industrial-white">
                Prototype Disclosure
              </span>
              <p className="text-body-sm text-slate-grey">
                Aethermind 2026 National Innovation Challenge preliminary-round static UI prototype.
                Visuals labelled &ldquo;AI-Generated&rdquo; are synthetic placeholders; remaining
                terminal photos are CC BY-SA licensed via Wikimedia Commons (see README).
              </p>
            </div>
          </div>

          <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-body-sm text-slate-grey">
            <span>© 2026 BondorFlow Maritime Technologies. Preliminary Hackathon Prototype.</span>
            <span className="font-label text-label-sm text-slate-grey">
              Frontend-Only Illustrative Mockup
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
