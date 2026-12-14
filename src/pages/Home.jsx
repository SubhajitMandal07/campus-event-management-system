import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import EventCard from "../components/EventCard";

const today = () => new Date().toISOString().slice(0, 10);

export default function Home() {
  const { events, registrations } = useApp();
  const upcoming = events.filter((e) => e.date >= today()).sort((a, b) => a.date.localeCompare(b.date));

  return (
    <>
      <section className="rounded-2xl bg-teal-800 px-6 py-14 text-white sm:px-12">
        <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">Find what's happening on campus, and save your seat.</h1>
        <p className="mt-4 max-w-xl text-teal-100">Browse hackathons, workshops, fests and matches. Register in under a minute and keep track of everything you've signed up for.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/events" className="rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-teal-900 hover:bg-teal-50">Browse events</Link>
          <Link to="/my-registrations" className="rounded-lg border border-teal-300 px-5 py-2.5 text-sm font-medium hover:bg-teal-700">My registrations</Link>
        </div>
        <p className="mt-8 text-sm text-teal-200">{upcoming.length} upcoming events · {registrations.length} registrations so far</p>
      </section>

      <h2 className="mb-4 mt-12 text-2xl font-bold">Coming up next</h2>
      {upcoming.length === 0 ? (
        <p className="text-slate-600">No upcoming events yet. Check back soon.</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {upcoming.slice(0, 3).map((e) => <EventCard key={e.id} event={e} />)}
        </div>
      )}
    </>
  );
}
