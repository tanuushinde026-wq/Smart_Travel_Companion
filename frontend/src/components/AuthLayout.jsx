// Shared two-panel layout: travel hero on the left, form on the right
export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-gradient-to-b from-sky-300 via-sunset-light to-ocean lg:block">
        <svg viewBox="0 0 600 800" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <circle cx="430" cy="360" r="70" fill="#F97316" opacity=".9" />
          <path d="M0 520 L120 400 L210 480 L330 350 L470 500 L600 420 V800 H0Z" fill="#0B5C73" opacity=".55" />
          <path d="M0 600 Q150 560 300 600 T600 600 V800 H0Z" fill="#0E7490" />
          <path d="M0 680 Q150 640 300 680 T600 680 V800 H0Z" fill="#0B5C73" />
        </svg>
        <div className="relative p-12">
          <p className="font-script text-4xl font-bold text-ocean-dark">Smart Travel Companion</p>
          <h1 className="mt-24 font-script text-6xl font-bold leading-tight text-white drop-shadow">Pack light.<br />Plan smart.<br />Wander far.</h1>
          <p className="mt-6 max-w-sm text-lg font-semibold text-white/90">Mumbai's rush, Pune's hills, Goa's tides.</p>
        </div>
        <span className="float-plane absolute right-16 top-24 text-5xl" aria-hidden="true">✈️</span>
      </section>

      <main className="flex flex-col justify-center px-6 py-10 sm:px-16">
        <div className="mx-auto w-full max-w-md">
          <p className="mb-6 font-script text-3xl font-bold text-ocean lg:hidden">Smart Travel Companion</p>
          <h2 className="text-3xl font-extrabold">{title}</h2>
          <p className="mb-6 mt-1 text-slate-600">{subtitle}</p>
          {children}
          <p className="mt-6 text-center text-sm">{footer}</p>
        </div>
        <p className="mt-12 text-center text-xs text-slate-500">
          Every road has a story. Go find yours.<br />
          Smart Travel Companion, by (your name), (your college)
        </p>
      </main>
    </div>
  );
}
