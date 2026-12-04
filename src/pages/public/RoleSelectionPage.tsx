import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Ship, ArrowRight, ArrowLeft, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '../../assets/BrandLogo';
import { DemoBanner } from '../../components/DemoBanner';

export const RoleSelectionPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-deep-ocean-navy text-industrial-white flex flex-col maritime-grid-pattern">
      {/* Top Bar */}
      <header className="border-b border-dark-outline-variant bg-deep-ocean-navy/90 px-6 h-20 flex items-center justify-between">
        <Link to="/" className="focus:outline-none">
          <BrandLogo />
        </Link>
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-label-lg text-slate-grey hover:text-turquoise-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/login"
            className="px-4 py-2 rounded border border-dark-outline-variant text-label-lg text-industrial-white hover:border-turquoise-accent hover:text-turquoise-accent transition-colors"
          >
            Log In Mockup
          </Link>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-12 sm:py-16 flex flex-col justify-center gap-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-ocean-teal/50 bg-dark-surface-container-low font-label text-label-sm uppercase text-turquoise-accent">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Role-Based Workspace Selection</span>
          </span>
          <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-industrial-white">
            Choose Your BondorFlow Workspace
          </h1>
          <p className="text-body-lg text-slate-grey">
            Explore either stakeholder demonstration portal directly—no account or credentials
            required.
          </p>
        </div>

        <DemoBanner
          variant="dark"
          message="Preliminary Hackathon Prototype: Selecting a role launches a static demonstration workspace populated with illustrative mock data."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Terminal Operator Card */}
          <div className="rounded-lg border border-dark-outline-variant bg-dark-surface-container-low p-8 flex flex-col justify-between gap-6 hover:border-turquoise-accent transition-colors">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-md border border-ocean-teal/60 bg-maritime-blue flex items-center justify-center text-turquoise-accent">
                <Building2 className="w-7 h-7" />
              </div>
              <div>
                <span className="font-label text-label-sm uppercase text-turquoise-accent">
                  Port &amp; Jetty Side
                </span>
                <h2 className="font-headline text-headline-md text-industrial-white mt-1">
                  Terminal Operator
                </h2>
              </div>
              <p className="text-body-md text-slate-grey">
                Manage terminals, berths, schedules and operational performance.
              </p>
              <ul className="space-y-2 text-body-sm text-slate-grey pt-2 border-t border-dark-outline-variant">
                <li>• Configure terminal berths &amp; review booking requests</li>
                <li>• Monitor digital vessel queue &amp; intelligent Gantt schedules</li>
                <li>• Explore 2D Virtual Terminal Simulator &amp; Waiting-Cost Ledger</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/terminal"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-turquoise-accent text-deep-ocean-navy font-label text-label-lg hover:bg-industrial-white transition-colors"
              >
                <span>Enter Terminal Portal</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/login?role=terminal"
                className="inline-flex items-center justify-center px-4 py-3 rounded border border-dark-outline-variant text-industrial-white font-label text-label-lg hover:border-turquoise-accent transition-colors"
              >
                Login UI
              </Link>
            </div>
          </div>

          {/* Vessel Operator Card */}
          <div className="rounded-lg border border-dark-outline-variant bg-dark-surface-container-low p-8 flex flex-col justify-between gap-6 hover:border-turquoise-accent transition-colors">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-md border border-ocean-teal/60 bg-maritime-blue flex items-center justify-center text-turquoise-accent">
                <Ship className="w-7 h-7" />
              </div>
              <div>
                <span className="font-label text-label-sm uppercase text-turquoise-accent">
                  Shipping &amp; Fleet Side
                </span>
                <h2 className="font-headline text-headline-md text-industrial-white mt-1">
                  Vessel Operator
                </h2>
              </div>
              <p className="text-body-md text-slate-grey">
                Register vessels, request unloading appointments and monitor waiting times.
              </p>
              <ul className="space-y-2 text-body-sm text-slate-grey pt-2 border-t border-dark-outline-variant">
                <li>• Register vessels &amp; cargo manifests (UI mockup)</li>
                <li>• Browse terminals &amp; request AI-assisted unloading slots</li>
                <li>• Track appointment status &amp; waiting-time timelines</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/vessel"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-turquoise-accent text-deep-ocean-navy font-label text-label-lg hover:bg-industrial-white transition-colors"
              >
                <span>Enter Vessel Portal</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/login?role=vessel"
                className="inline-flex items-center justify-center px-4 py-3 rounded border border-dark-outline-variant text-industrial-white font-label text-label-lg hover:border-turquoise-accent transition-colors"
              >
                Login UI
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
