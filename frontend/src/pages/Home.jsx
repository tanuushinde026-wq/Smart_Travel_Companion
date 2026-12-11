import { useAuth } from "../context/AuthContext";

const CITIES = [
  { name: "Mumbai", line: "The city that never sleeps", bg: "from-ocean to-sky-400" },
  { name: "Pune", line: "Hills, forts and good chai", bg: "from-palm to-emerald-300" },
  { name: "Goa", line: "Sun, sand and good vibes", bg: "from-sunset to-amber-300" },
];

export default function Home() {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between bg-white px-6 py-3 shadow-sm">
        <p className="font-script text-3xl font-bold text-ocean">Smart Travel Companion</p>
        <div className="flex items-center gap-3">
          <span className="hidden text-sm font-semibold sm:block">{user.name}</span>
          <button onClick={logout} className="rounded-xl border border-ocean px-4 py-2 text-sm font-bold text-ocean hover:bg-ocean-light">Log out</button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8">
        <section className="rounded-xl2 bg-gradient-to-r from-ocean to-sky-400 p-8 text-white shadow-card">
          <h1 className="text-3xl font-extrabold">Hello, {user.name.split(" ")[0]}! ☀️</h1>
          <p className="mt-1 text-white/90">Ready for your next adventure? Let's plan something amazing together.</p>
          <p className="mt-6 font-script text-3xl">Mumbai's rush, Pune's hills, Goa's tides.</p>
        </section>

        <h2 className="mb-3 mt-8 text-xl font-extrabold">Popular destinations</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {CITIES.map((c) => (
            <div key={c.name} className="card overflow-hidden">
              <div className={`h-28 bg-gradient-to-br ${c.bg}`} />
              <div className="p-4"><p className="font-extrabold">{c.name}</p><p className="text-sm text-slate-600">{c.line}</p></div>
            </div>
          ))}
        </div>

        <div className="card mt-8 p-6 text-center">
          <p className="font-script text-3xl text-ocean">Your next story starts with a ticket. Where to?</p>
          <p className="mt-1 text-sm text-slate-600">No trips yet. Trip planning arrives in the next phase.</p>
        </div>
      </main>
    </div>
  );
}
