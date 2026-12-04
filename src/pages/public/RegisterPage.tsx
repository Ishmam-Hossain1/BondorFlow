import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Building2, Ship, ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { BrandLogo } from '../../assets/BrandLogo';
import { DemoBanner } from '../../components/DemoBanner';

export const RegisterPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'vessel' ? 'vessel' : 'terminal';
  const [role, setRole] = useState<'terminal' | 'vessel'>(initialRole);
  const [orgName, setOrgName] = useState(
    initialRole === 'terminal' ? 'Chattogram Riverine Jetty A' : 'Delta Maritime Lines'
  );
  const [contactName, setContactName] = useState('Demo Operator');
  const [submittedMock, setSubmittedMock] = useState(false);
  const navigate = useNavigate();

  const handleRoleSwitch = (nextRole: 'terminal' | 'vessel') => {
    setRole(nextRole);
    setSubmittedMock(false);
    setOrgName(
      nextRole === 'terminal' ? 'Chattogram Riverine Jetty A' : 'Delta Maritime Lines'
    );
  };

  return (
    <div className="min-h-screen bg-deep-ocean-navy text-industrial-white flex flex-col maritime-grid-pattern">
      <header className="border-b border-dark-outline-variant bg-deep-ocean-navy/90 px-6 h-20 flex items-center justify-between">
        <Link to="/" className="focus:outline-none">
          <BrandLogo />
        </Link>
        <Link
          to="/roles"
          className="inline-flex items-center gap-2 text-label-lg text-slate-grey hover:text-turquoise-accent transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Role Selection</span>
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-lg rounded-lg border border-dark-outline-variant bg-dark-surface-container-low p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="space-y-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-sm bg-maritime-blue text-turquoise-accent font-label text-label-sm">
              REGISTRATION UI MOCKUP · STATIC DEMO
            </span>
            <h1 className="font-headline text-headline-md text-industrial-white">
              Create Operator Account
            </h1>
            <p className="text-body-sm text-slate-grey">
              Preview stakeholder onboarding for Bangladesh terminals or shipping operators.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 p-1 rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant">
            <button
              type="button"
              onClick={() => handleRoleSwitch('terminal')}
              className={`py-2 px-3 rounded font-label text-label-sm flex items-center justify-center gap-2 transition-colors ${
                role === 'terminal'
                  ? 'bg-maritime-blue text-turquoise-accent border border-ocean-teal/60'
                  : 'text-slate-grey hover:text-industrial-white'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Terminal Operator</span>
            </button>
            <button
              type="button"
              onClick={() => handleRoleSwitch('vessel')}
              className={`py-2 px-3 rounded font-label text-label-sm flex items-center justify-center gap-2 transition-colors ${
                role === 'vessel'
                  ? 'bg-maritime-blue text-turquoise-accent border border-ocean-teal/60'
                  : 'text-slate-grey hover:text-industrial-white'
              }`}
            >
              <Ship className="w-4 h-4" />
              <span>Vessel Operator</span>
            </button>
          </div>

          {submittedMock ? (
            <div className="rounded-md border border-turquoise-accent/60 bg-dark-surface-container-lowest p-5 space-y-4">
              <div className="flex items-center gap-2 text-turquoise-accent font-headline text-title-md">
                <CheckCircle2 className="w-5 h-5" />
                <span>Demo Onboarding Preview Ready</span>
              </div>
              <p className="text-body-sm text-slate-grey">
                In this preliminary prototype, no account data is saved. Proceed directly into the{' '}
                <strong className="text-industrial-white">
                  {role === 'terminal' ? 'Terminal Operator' : 'Vessel Operator'}
                </strong>{' '}
                demonstration dashboard below.
              </p>
              <button
                type="button"
                onClick={() => navigate(role === 'terminal' ? '/terminal' : '/vessel')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-turquoise-accent text-deep-ocean-navy font-label text-label-lg hover:bg-industrial-white transition-colors"
              >
                <span>Open Demo Workspace</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmittedMock(true);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-label text-label-sm text-slate-grey mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full rounded border border-dark-outline-variant bg-dark-surface-container-lowest px-3.5 py-2 text-body-md text-industrial-white focus:border-turquoise-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-label text-label-sm text-slate-grey mb-1.5">
                    {role === 'terminal' ? 'Terminal / Jetty Name' : 'Shipping Company Name'}
                  </label>
                  <input
                    type="text"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    className="w-full rounded border border-dark-outline-variant bg-dark-surface-container-lowest px-3.5 py-2 text-body-md text-industrial-white focus:border-turquoise-accent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-label text-label-sm text-slate-grey mb-1.5">
                  Corporate Email (Mock Field)
                </label>
                <input
                  type="email"
                  defaultValue="operator@maritime-demo.bd"
                  className="w-full rounded border border-dark-outline-variant bg-dark-surface-container-lowest px-3.5 py-2 text-body-md text-industrial-white focus:border-turquoise-accent focus:outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded border border-dark-outline-variant bg-maritime-blue text-industrial-white font-label text-label-lg hover:border-turquoise-accent transition-colors"
                >
                  <span>Preview Registration</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate(role === 'terminal' ? '/terminal' : '/vessel')}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-turquoise-accent text-deep-ocean-navy font-label text-label-lg hover:bg-industrial-white transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Demo Access</span>
                </button>
              </div>
            </form>
          )}

          <DemoBanner
            variant="dark"
            message="Static UI mockup only — form inputs do not persist to a database or create real accounts."
          />

          <p className="text-center text-body-sm text-slate-grey">
            Already viewing the login flow?{' '}
            <Link to={`/login?role=${role}`} className="text-turquoise-accent hover:underline">
              Go to Login Mockup
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};
