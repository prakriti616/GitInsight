import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import LogoIcon from '../components/LogoIcon';

type HealthStatus = {
  status?: string;
  service?: string;
};

export default function DashboardPage() {
  const { username } = useParams();
  const [health, setHealth] = useState<HealthStatus>({ status: 'loading' });
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchHealth() {
      try {
        const response = await fetch('/api/health');
        if (!response.ok) {
          throw new Error('Health check failed');
        }
        const data = await response.json();
        setHealth(data);
      } catch (err) {
        setError('Unable to reach the API.');
      }
    }
    fetchHealth();
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F5F5] text-black">
      <div className="mx-auto max-w-[88rem] px-6 py-8">
        <nav className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] bg-white/90 px-5 py-4 shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur">
          <div className="flex items-center gap-3">
            <LogoIcon className="h-7 w-7" />
            <span className="text-2xl font-medium tracking-tight">GitInsights</span>
          </div>
          <div className="flex items-center gap-4 text-base text-gray-600">
            <Link to="/" className="hover:text-black">
              Home
            </Link>
            <Link to="/login" className="hover:text-black">
              Sign in
            </Link>
          </div>
        </nav>

        <main className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-[2rem] bg-white p-10 shadow-[0_30px_120px_rgba(15,23,42,0.06)]">
            <p className="text-sm uppercase tracking-[0.32em] text-black/50">Dashboard</p>
            <h1 className="mt-4 text-5xl font-medium leading-tight" style={{ letterSpacing: '-0.04em' }}>
              Welcome back{username ? `, ${username}` : ''}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-black/70">
              Your GitHub intelligence workspace is ready. Explore live insights, team signals, and profile momentum in a premium analytics experience.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-gray-200 bg-[#F8FAFC] p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-black/50">Project status</p>
                <p className="mt-3 text-3xl font-medium text-black">{health.status === 'ok' ? 'Connected' : error ? 'Offline' : 'Checking...'}</p>
              </div>
              <div className="rounded-3xl border border-gray-200 bg-[#F8FAFC] p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-black/50">Service</p>
                <p className="mt-3 text-3xl font-medium text-black">{health.service || 'GitInsights API'}</p>
              </div>
            </div>
          </section>

          <section className="rounded-[2rem] bg-black text-white p-10 shadow-[0_30px_120px_rgba(15,23,42,0.2)]">
            <p className="text-sm uppercase tracking-[0.32em] text-white/60">Experience</p>
            <h2 className="mt-4 text-4xl font-medium leading-tight" style={{ letterSpacing: '-0.04em' }}>
              GitHub insights with premium clarity
            </h2>
            <p className="mt-4 text-base text-white/70">
              Access repository trends, contributor health, and team readiness all in one modern dashboard built around the power of GitHub.
            </p>

            <div className="mt-10 space-y-4">
              <div className="rounded-3xl bg-white/10 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-white/60">Highlights</p>
                <p className="mt-3 text-lg">Live code activity, pull request cadence, and innovation signals.</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-white/60">Access</p>
                <p className="mt-3 text-lg">Connect with your GitHub account and unlock advanced profile analytics.</p>
              </div>
            </div>

            <Link
              to="/"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-colors duration-200 hover:bg-gray-100"
            >
              Return to landing
              <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        </main>
      </div>
    </div>
  );
}
