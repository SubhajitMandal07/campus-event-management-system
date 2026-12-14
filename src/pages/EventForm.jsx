import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { CATEGORIES } from "../data/seed";

const blank = { title: "", category: CATEGORIES[0], date: "", time: "", venue: "", description: "" };

export default function EventForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, addEvent, updateEvent } = useApp();
  const editing = events.find((e) => e.id === id);
  const [form, setForm] = useState(editing || blank);
  const [error, setError] = useState("");

  if (id && !editing) return <p className="py-20 text-center">Event not found.</p>;

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const data = { ...form };
    editing ? updateEvent(id, data) : addEvent(data);
    navigate("/admin");
  };

  return (
    <div className="mx-auto max-w-2xl">
      <Link to="/admin" className="text-sm text-teal-700 hover:underline">Back to dashboard</Link>
      <h1 className="mb-6 mt-4 text-3xl font-bold">{editing ? "Edit event" : "Add event"}</h1>
      <form onSubmit={submit} className="card grid gap-4 p-6 sm:grid-cols-2">
        <div className="sm:col-span-2"><label className="label" htmlFor="t">Title</label><input id="t" className="input" required value={form.title} onChange={set("title")} /></div>
        <div className="sm:col-span-2"><label className="label" htmlFor="c">Category</label><select id="c" className="input" value={form.category} onChange={set("category")}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
        <div><label className="label" htmlFor="d">Date</label><input id="d" type="date" className="input" required value={form.date} onChange={set("date")} /></div>
        <div><label className="label" htmlFor="tm">Time</label><input id="tm" type="time" className="input" required value={form.time} onChange={set("time")} /></div>
        <div className="sm:col-span-2"><label className="label" htmlFor="v">Venue</label><input id="v" className="input" required value={form.venue} onChange={set("venue")} /></div>
        <div className="sm:col-span-2"><label className="label" htmlFor="ds">Description</label><textarea id="ds" rows="4" className="input" required value={form.description} onChange={set("description")} /></div>
        {error && <p role="alert" className="text-sm text-red-600 sm:col-span-2">{error}</p>}
        <div className="flex gap-3 sm:col-span-2"><button className="btn">{editing ? "Save changes" : "Create event"}</button><Link to="/admin" className="btn-ghost">Cancel</Link></div>
      </form>
    </div>
  );
}
