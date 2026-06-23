import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import LogoIcon from '../components/LogoIcon';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Login failed');
        setLoading(false);
        return;
      }

      localStorage.setItem('gitinsights_token', data.token);
      navigate(`/dashboard/${data.user.username}`);
    } catch (err) {
      setError('Unable to connect to the server');
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] px-6 py-12 text-black">
      <div className="mx-auto max-w-[88rem]">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <LogoIcon className="h-7 w-7" />
            <span className="text-2xl font-medium tracking-tight">GitInsights</span>
          </div>
          <Link to="/register" className="text-base font-medium text-gray-700 hover:text-black">
            Create account
          </Link>
        </header>

        <main className="mx-auto mt-16 max-w-2xl rounded-[2rem] bg-white p-10 shadow-[0_30px_120px_rgba(15,23,42,0.08)]">
          <p className="text-sm uppercase tracking-[0.32em] text-black/50">Member access</p>
          <h1 className="mt-4 text-5xl font-medium leading-tight" style={{ letterSpacing: '-0.04em' }}>
            Sign in to GitInsights
          </h1>
          <p className="mt-4 max-w-xl text-base text-black/70">
            Access your GitHub intelligence workspace, view profile analytics, and keep your insights in one premium place.
          </p>

          <form onSubmit={handleSubmit} className="mt-10 space-y-6">
            <label className="block">
              <span className="text-sm font-medium">Email</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 w-full rounded-3xl border border-gray-200 bg-[#F9FAFB] px-4 py-3 outline-none focus:border-black"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium">Password</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-2 w-full rounded-3xl border border-gray-200 bg-[#F9FAFB] px-4 py-3 outline-none focus:border-black"
                required
              />
            </label>

            {error && <p className="text-sm text-red-500">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-black px-8 py-3 text-base font-medium text-white transition-colors duration-200 hover:bg-gray-800 disabled:opacity-50"
            >
              {loading ? 'Signing in…' : 'Sign in'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}
