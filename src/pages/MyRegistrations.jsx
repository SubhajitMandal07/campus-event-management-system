import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

const fmtDate = (d) =>
  new Date(d + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function MyRegistrations() {
  const { events, registrations, profile, setProfile, cancelRegistration } = useApp();
  const [email, setEmail] = useState(profile.email);

  const mine = registrations
    .filter((r) => profile.email && r.email === profile.email)
    .map((r) => ({ ...r, event: events.find((e) => e.id === r.eventId) }))
    .filter((r) => r.event);

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">My registrations</h1>
      <form
        className="mb-8 flex max-w-lg gap-2"
        onSubmit={(e) => { e.preventDefault(); setProfile((p) => ({ ...p, email: email.trim().toLowerCase() })); }}
      >
        <input className="input" type="email" placeholder="Your college email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Your email" />
        <button className="btn">Show</button>
      </form>

      {mine.length === 0 ? (
        <p className="text-slate-600">
          {profile.email ? "No registrations for this email yet. " : "Enter your email to see your registrations. "}
          <Link to="/events" className="text-teal-700 underline">Browse events</Link>
        </p>
      ) : (
        <ul className="space-y-3">
          {mine.map((r) => (
            <li key={r.id} className="card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <Link to={`/events/${r.event.id}`} className="font-display text-lg font-bold hover:underline">{r.event.title}</Link>
                <p className="text-sm text-slate-600">{fmtDate(r.event.date)}, {r.event.time} · {r.event.venue}</p>
                <p className="text-sm text-slate-600">Student ID: {r.studentId}</p>
                <p className="text-xs text-slate-500">Registered on {new Date(r.registeredAt).toLocaleDateString("en-IN")}</p>
              </div>
              <button className="btn-danger" onClick={() => window.confirm("Cancel this registration?") && cancelRegistration(r.id)}>Cancel</button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}