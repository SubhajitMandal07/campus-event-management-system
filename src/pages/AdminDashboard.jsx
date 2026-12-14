import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

const fmtDate = (d) =>
  new Date(d + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function AdminDashboard() {
  const { events, registrations, deleteEvent } = useApp();

  const onDelete = (e) => {
    if (window.confirm(`Delete "${e.title}" and its registrations?`)) deleteEvent(e.id);
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Admin dashboard</h1>
        <Link to="/admin/events/new" className="btn">Add event</Link>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="card p-5"><p className="text-3xl font-bold text-teal-800">{events.length}</p><p className="text-sm text-slate-600">Events</p></div>
        <div className="card p-5"><p className="text-3xl font-bold text-teal-800">{registrations.length}</p><p className="text-sm text-slate-600">Total registrations</p></div>
      </div>

      <div className="card mt-8 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
            <tr><th className="p-3">Event</th><th className="p-3">Date</th><th className="p-3">Registered</th><th className="p-3 text-right">Actions</th></tr>
          </thead>
          <tbody>
            {events.map((e) => (
              <tr key={e.id} className="border-b border-slate-100 last:border-0">
                <td className="p-3 font-medium">{e.title}</td>
                <td className="p-3">{fmtDate(e.date)}</td>
                <td className="p-3">{registrations.filter((r) => r.eventId === e.id).length}</td>
                <td className="flex justify-end gap-2 p-3">
                  <Link to={`/admin/events/${e.id}/edit`} className="btn-ghost !px-3 !py-1.5">Edit</Link>
                  <button className="btn-danger" onClick={() => onDelete(e)}>Delete</button>
                </td>
              </tr>
            ))}
            {events.length === 0 && <tr><td colSpan="4" className="p-6 text-center text-slate-600">No events yet. Add the first one.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
