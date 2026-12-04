import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Building2, Ship, ArrowLeft, Lock, ArrowRight, Sparkles } from 'lucide-react';
import { BrandLogo } from '../../assets/BrandLogo';
import { DemoBanner } from '../../components/DemoBanner';

export const LoginPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'vessel' ? 'vessel' : 'terminal';
  const [role, setRole] = useState<'terminal' | 'vessel'>(initialRole);
  const [email, setEmail] = useState(
    initialRole === 'terminal' ? 'ops@chattogram-jetty-demo.bd' : 'dispatch@delta-maritime-demo.bd'
  );
  const [password, setPassword] = useState('••••••••••••');
  const navigate = useNavigate();

  const handleRoleSwitch = (nextRole: 'terminal' | 'vessel') => {
    setRole(nextRole);
    setEmail(
      nextRole === 'terminal' ? 'ops@chattogram-jetty-demo.bd' : 'dispatch@delta-maritime-demo.bd'
    );
  };

  const handleDemoAccess = () => {
    navigate(role === 'terminal' ? '/terminal' : '/vessel');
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
        <div className="w-full max-w-md rounded-lg border border-dark-outline-variant bg-dark-surface-container-low p-6 sm:p-8 space-y-6 shadow-2xl">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-maritime-blue text-turquoise-accent font-label text-label-sm">
              <Lock className="w-3.5 h-3.5" />
              <span>UI MOCKUP · NO REAL AUTHENTICATION</span>
            </div>
            <h1 className="font-headline text-headline-md text-industrial-white">
              Sign In to BondorFlow
            </h1>
            <p className="text-body-sm text-slate-grey">
              Select a role below and use Demo Access to explore the prototype workspace.
            </p>
          </div>

          {/* Role Toggle */}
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
              <span>Terminal Op</span>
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
              <span>Vessel Op</span>
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleDemoAccess();
            }}
            className="space-y-4"
          >
            <div>
              <label className="block font-label text-label-sm text-slate-grey mb-1.5">
                Work Email (Mock Field)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded border border-dark-outline-variant bg-dark-surface-container-lowest px-3.5 py-2.5 text-body-md text-industrial-white focus:border-turquoise-accent focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-label text-label-sm text-slate-grey mb-1.5">
                Password (Mock Field — Not Validated)
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded border border-dark-outline-variant bg-dark-surface-container-lowest px-3.5 py-2.5 text-body-md text-industrial-white focus:border-turquoise-accent focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-turquoise-accent text-deep-ocean-navy font-label text-label-lg hover:bg-industrial-white transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>
                Demo Access ({role === 'terminal' ? 'Terminal Operator' : 'Vessel Operator'})
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <DemoBanner
            variant="dark"
            message="No credentials are verified or stored. Clicking Demo Access opens the selected static workspace."
          />

          <p className="text-center text-body-sm text-slate-grey">
            Need to preview account onboarding?{' '}
            <Link to={`/register?role=${role}`} className="text-turquoise-accent hover:underline">
              Open Registration Mockup
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};
