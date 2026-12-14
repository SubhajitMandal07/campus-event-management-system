import { Link } from "react-router-dom";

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

export default function EventCard({ event }) {
  return (
    <article className="card flex flex-col p-5">
      <span className={`mb-3 w-fit rounded-full px-2.5 py-0.5 text-xs font-medium ${categoryStyle[event.category] || "bg-slate-100"}`}>
        {event.category}
      </span>
      <h3 className="text-lg font-bold leading-snug">{event.title}</h3>
      <p className="mt-2 text-sm text-slate-600">{fmtDate(event.date)}, {event.time}</p>
      <p className="text-sm text-slate-600">{event.venue}</p>
      <Link to={`/events/${event.id}`} className="btn-ghost mt-4">View details</Link>
    </article>
  );
}
