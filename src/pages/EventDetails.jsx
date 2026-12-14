import { Link, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext";

const fmtDate = (d) =>
  new Date(d + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
const categoryStyle = {
  Technical: "bg-sky-100 text-sky-800",
  Cultural: "bg-fuchsia-100 text-fuchsia-800",
  Sports: "bg-orange-100 text-orange-800",
  Workshop: "bg-violet-100 text-violet-800",
  Career: "bg-emerald-100 text-emerald-800",
  Social: "bg-amber-100 text-amber-800",
};

export default function EventDetails() {
  const { id } = useParams();
  const { events, registrations, profile } = useApp();
  const event = events.find((e) => e.id === id);

  if (!event) return <p className="py-20 text-center">Event not found. <Link className="text-teal-700 underline" to="/events">Back to events</Link></p>;

  const already = profile.email && registrations.some((r) => r.eventId === id && r.email === profile.email);

  return (
    <div className="mx-auto max-w-3xl">
      <Link to="/events" className="text-sm text-teal-700 hover:underline">Back to all events</Link>
      <div className="card mt-4 p-6 sm:p-8">
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${categoryStyle[event.category] || "bg-slate-100"}`}>{event.category}</span>
        <h1 className="mt-3 text-3xl font-bold">{event.title}</h1>
        <dl className="mt-5 grid gap-4 sm:grid-cols-2">
          <div><dt className="text-sm text-slate-500">Date</dt><dd className="font-medium">{fmtDate(event.date)}, {event.time}</dd></div>
          <div><dt className="text-sm text-slate-500">Venue</dt><dd className="font-medium">{event.venue}</dd></div>
        </dl>
        <p className="mt-6 leading-relaxed text-slate-700">{event.description}</p>
        <div className="mt-8">
          {already ? (
            <p className="font-medium text-teal-700">You're registered for this event.</p>
          ) : (
            <Link to={`/events/${id}/register`} className="btn">Register for this event</Link>
          )}
        </div>
      </div>
    </div>
  );
}
