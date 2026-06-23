import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import LogoIcon from '../components/LogoIcon';

const heroBrands = [
  {
    label: 'Repos',
    style: {
      fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.02em',
      fontSize: '15px',
    },
  },
  {
    label: 'Commits',
    style: {
      fontFamily: 'Arial, sans-serif',
      fontWeight: 900,
      letterSpacing: '0.08em',
      fontSize: '13px',
      textTransform: 'uppercase' as const,
    },
  },
  {
    label: 'Pull Requests',
    style: {
      fontFamily: 'Trebuchet MS, sans-serif',
      fontWeight: 600,
      letterSpacing: '0.01em',
      fontSize: '15px',
      fontStyle: 'italic' as const,
    },
  },
  {
    label: 'Issues',
    style: {
      fontFamily: 'Courier New, monospace',
      fontWeight: 700,
      letterSpacing: '0.12em',
      fontSize: '13px',
      textTransform: 'uppercase' as const,
    },
  },
  {
    label: 'Stars',
    style: {
      fontFamily: 'Palatino, Book Antiqua, serif',
      fontWeight: 400,
      letterSpacing: '-0.01em',
      fontSize: '16px',
    },
  },
  {
    label: 'Actions',
    style: {
      fontFamily: 'Impact, Arial Narrow, sans-serif',
      fontWeight: 400,
      letterSpacing: '0.04em',
      fontSize: '14px',
    },
  },
  {
    label: 'Insights',
    style: {
      fontFamily: 'Verdana, sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.03em',
      fontSize: '13px',
    },
  },
];

const backerBrands = [
  {
    label: 'GitHub',
    style: {
      fontFamily: 'Times New Roman, serif',
      fontWeight: 400,
      letterSpacing: '0.02em',
      fontSize: '14px',
    },
  },
  {
    label: 'VS Code',
    style: {
      fontFamily: 'Arial Black, sans-serif',
      fontWeight: 900,
      letterSpacing: '0.08em',
      fontSize: '16px',
    },
  },
  {
    label: 'npm',
    style: {
      fontFamily: 'Impact, sans-serif',
      fontWeight: 700,
      letterSpacing: '0.05em',
      fontSize: '18px',
    },
  },
  {
    label: 'GitHub Actions',
    style: {
      fontFamily: 'Georgia, serif',
      fontWeight: 600,
      letterSpacing: '-0.02em',
      fontSize: '17px',
    },
  },
  {
    label: 'GitHub Copilot',
    style: {
      fontFamily: 'Helvetica, Arial, sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.01em',
      fontSize: '15px',
    },
  },
  {
    label: 'GitHub CLI',
    style: {
      fontFamily: 'Verdana, sans-serif',
      fontWeight: 700,
      letterSpacing: '0.06em',
      fontSize: '14px',
      textTransform: 'uppercase' as const,
    },
  },
  {
    label: 'GitHub Sponsors',
    style: {
      fontFamily: 'Courier New, monospace',
      fontWeight: 700,
      letterSpacing: '0.18em',
      fontSize: '14px',
    },
  },
  {
    label: 'GitHub Packages',
    style: {
      fontFamily: 'Palatino, serif',
      fontWeight: 500,
      letterSpacing: '0.03em',
      fontSize: '15px',
    },
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5F5F5]">
      <div className="h-screen flex flex-col overflow-hidden">
        <nav className="absolute top-0 left-0 right-0 z-20 px-6 py-5">
          <div className="mx-auto flex max-w-[88rem] items-center justify-between">
            <div className="flex items-center gap-3 text-black">
              <LogoIcon className="h-7 w-7" />
              <span className="text-2xl font-medium tracking-tight">GitInsights</span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-base text-gray-700 font-medium transition-colors duration-200">
              {['Overview', 'Repositories', 'Pull Requests', 'Insights', 'Activity'].map((item) => (
                <a key={item} href="#" className="hover:text-black">
                  {item}
                </a>
              ))}
            </div>
            <Link
              to="/login"
              className="inline-flex items-center justify-center rounded-full bg-black px-7 py-2.5 text-base font-medium text-white transition-colors duration-200 hover:bg-gray-800"
            >
              Connect GitHub
            </Link>
          </div>
        </nav>

        <section className="flex-1 px-6 pt-20 pb-6 flex items-end">
          <div className="relative w-full rounded-2xl overflow-hidden" style={{ height: 'calc(100vh - 96px)' }}>
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_161253_c72b1869-400f-45ed-ac0c-52f68c2ed5bd.mp4"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#F5F5F5]/95 via-[#F5F5F5]/20 to-transparent" />
            <div className="relative z-10 flex flex-col items-start justify-start h-full p-12 pt-36 text-black">
              <h1 className="text-5xl md:text-6xl font-medium leading-tight max-w-xl mb-4" style={{ letterSpacing: '-0.04em' }}>
                Your GitHub
                <br />
                Profile Works
              </h1>
              <p
                className="text-black/70 text-base md:text-lg max-w-md mb-8 leading-relaxed"
                style={{ fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif" }}
              >
                A premium GitHub analytics platform that turns contributions into signal, revealing growth, health, and activity across every profile.
              </p>
              <Link
                to="/register"
                className="inline-flex items-center gap-3 bg-black text-white text-base md:text-lg font-medium pl-8 pr-2 py-2 rounded-full hover:bg-gray-800 transition-colors duration-200"
              >
                Get started
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white p-2 text-black transition-colors duration-200 hover:bg-gray-100">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Link>

              <div className="mt-24 w-full max-w-md overflow-hidden">
                <style>{
                  `.marquee-track { display: flex; width: max-content; animation: marquee 22s linear infinite; }
                   @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }`
                }</style>
                <div className="marquee-track">
                  {[...heroBrands, ...heroBrands].map((item, index) => (
                    <span
                      key={`${item.label}-${index}`}
                      className="mx-7 shrink-0 text-black/60 whitespace-nowrap"
                      style={item.style}
                    >
                      {item.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="bg-[#F5F5F5] px-6 py-24">
        <div className="mx-auto max-w-[88rem] grid gap-12 md:grid-cols-2 mb-16 items-start">
          <div>
            <h2 className="text-black text-4xl md:text-5xl font-medium leading-tight mb-8" style={{ letterSpacing: '-0.03em' }}>
              Your GitHub command center.
            </h2>
            <Link
              to="/register"
              className="inline-flex items-center gap-3 rounded-full bg-black px-6 py-3 text-base font-medium text-white hover:bg-gray-800 transition-colors duration-200"
            >
              Discover it
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
          <p className="text-black/70 text-2xl md:text-3xl leading-relaxed">
            GitInsights is the premium GitHub analytics experience that turns your profile into curated insights, helping teams spot momentum, collaboration, and code quality faster.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            className="rounded-2xl overflow-hidden min-h-[20rem]"
            style={{
              backgroundImage:
                'url(https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260423_164207_f243351d-ed59-48ec-83a0-a5e996bdbe3c.png&w=1280&q=85)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="p-7 flex h-full flex-col justify-between">
              <h3 className="text-black text-2xl font-medium leading-snug" style={{ letterSpacing: '-0.02em' }}>
                Insights that bloom
              </h3>
              <p className="text-black/70 text-base max-w-xs">
                Gain clear visibility into trending repos, activity spikes, and developer confidence across every contribution.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#2B2644] p-7 min-h-[20rem] text-white flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-medium leading-snug" style={{ letterSpacing: '-0.02em' }}>
                Always fluid,
                <br />
                always connected.
              </h3>
            </div>
            <p className="text-white/60 text-base">
              Keep analytics ready with live GitHub signal, no waiting for reports or manual refreshes.
            </p>
          </div>

          <div className="rounded-2xl bg-[#2B2644] p-7 min-h-[20rem] text-white flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-medium leading-snug" style={{ letterSpacing: '-0.02em' }}>
                Fully
                <br />
                automated.
              </h3>
            </div>
            <p className="text-white/60 text-base">
              Skip the setup noise. GitInsights continuously translates contributions into insights for teams and builders.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F5F5] px-6">
        <div className="mx-auto max-w-[88rem] grid grid-cols-1 md:grid-cols-4 gap-8 items-center py-12">
          <div className="text-black/70 text-base leading-relaxed">
            Built with the GitHub ecosystem
            <br />
            and developer-first tools.
          </div>
          <div className="overflow-hidden">
            <style>{
              `.backers-track { display: flex; width: max-content; animation: backers-marquee 30s linear infinite; }
               @keyframes backers-marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }`
            }</style>
            <div className="backers-track">
              {[...backerBrands, ...backerBrands].map((item, index) => (
                <span
                  key={`${item.label}-${index}`}
                  className="mx-10 shrink-0 text-black/50 whitespace-nowrap"
                  style={item.style}
                >
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F5F5] px-6 py-24">
        <div className="mx-auto max-w-[88rem] grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="md:pr-12 md:pt-2">
            <p className="text-black/60 text-sm mb-2">GitHub in Practice</p>
            <h2 className="text-5xl md:text-6xl font-medium leading-none mb-6" style={{ letterSpacing: '-0.04em' }}>
              Use modes
            </h2>
            <p className="text-black/60 text-base leading-relaxed max-w-sm">
              GitInsights powers a wide range of modes for builders, teams, and modern dev organizations wanting sharp GitHub insights and smarter collaboration.
            </p>
          </div>
          <div className="relative rounded-[2rem] overflow-hidden min-h-[720px]">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260423_183428_ab5e672a-f608-4dcb-b319-f3e040f02e2d.mp4"
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10 p-10 md:p-12 text-black">
              <h3 className="text-4xl md:text-5xl font-medium leading-tight mb-5" style={{ letterSpacing: '-0.03em' }}>
                Collaboration
              </h3>
              <p className="text-black/70 text-base max-w-md mb-8">
                Share GitHub-powered analytics that help teams stay aligned, ship faster, and surface the most meaningful code activity.
              </p>
              <Link
                to="/dashboard/guest"
                className="inline-flex items-center gap-4 text-black"
              >
                <span className="inline-flex h-9 w-9 rounded-full bg-white/80 backdrop-blur flex items-center justify-center transition-colors duration-200 group-hover:bg-white">
                  <ArrowRight className="h-4 w-4" />
                </span>
                Know more
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
