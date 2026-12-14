import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import EventCard from "../components/EventCard";

const fmtDate = (d) =>
  new Date(d + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
const today = () => new Date().toISOString().slice(0, 10);

export default function StudentDashboard() {
  const { events, registrations, profile } = useApp();
  const mine = registrations.filter((r) => profile.email && r.email === profile.email);
  const myIds = new Set(mine.map((r) => r.eventId));
  const upcoming = events.filter((e) => e.date >= today()).sort((a, b) => a.date.localeCompare(b.date));
  const myUpcoming = upcoming.filter((e) => myIds.has(e.id));
  const suggestions = upcoming.filter((e) => !myIds.has(e.id)).slice(0, 3);

  const stats = [
    ["Registered", mine.length],
    ["Your upcoming", myUpcoming.length],
    ["Open events", upcoming.length],
  ];

  return (
    <>
      <h1 className="text-3xl font-bold">{profile.name ? `Hi, ${profile.name.split(" ")[0]}` : "Student dashboard"}</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {stats.map(([label, n]) => (
          <div key={label} className="card p-5"><p className="text-3xl font-bold text-teal-800">{n}</p><p className="text-sm text-slate-600">{label}</p></div>
        ))}
      </div>

      <h2 className="mb-3 mt-10 text-xl font-bold">Your next events</h2>
      {myUpcoming.length === 0 ? (
        <p className="text-slate-600">You haven't registered for anything yet. <Link to="/events" className="text-teal-700 underline">Find an event</Link></p>
      ) : (
        <ul className="space-y-2">
          {myUpcoming.map((e) => (
            <li key={e.id} className="card flex justify-between p-4 text-sm"><Link to={`/events/${e.id}`} className="font-medium hover:underline">{e.title}</Link><span className="text-slate-600">{fmtDate(e.date)}</span></li>
          ))}
        </ul>
      )}

      {suggestions.length > 0 && (
        <>
          <h2 className="mb-3 mt-10 text-xl font-bold">You might like</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{suggestions.map((e) => <EventCard key={e.id} event={e} />)}</div>
        </>
      )}
    </>
  );
}
