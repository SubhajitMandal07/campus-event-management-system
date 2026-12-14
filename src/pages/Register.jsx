import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext";

const fmtDate = (d) =>
  new Date(d + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function Register() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events, profile, register } = useApp();
  const event = events.find((e) => e.id === id);
  const [form, setForm] = useState({ name: profile.name, studentId: "", email: profile.email, department: "", phone: "" });
  const [error, setError] = useState("");

  if (!event) return <p className="py-20 text-center">Event not found.</p>;

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError("Enter a valid email address.");
    if (!/^\d{10}$/.test(form.phone)) return setError("Phone number must be 10 digits.");
    const err = register(id, form);
    if (err) return setError(err);
    navigate("/my-registrations");
  };

  return (
    <div className="mx-auto max-w-lg">
      <Link to={`/events/${id}`} className="text-sm text-teal-700 hover:underline">Back to event</Link>
      <h1 className="mt-4 text-3xl font-bold">Register</h1>
      <p className="mt-1 text-slate-600">{event.title} · {fmtDate(event.date)}</p>
      <form onSubmit={submit} className="card mt-6 space-y-4 p-6">
        <div><label className="label" htmlFor="name">Full name</label><input id="name" className="input" required value={form.name} onChange={set("name")} /></div>
        <div><label className="label" htmlFor="sid">Student ID</label><input id="sid" className="input" required value={form.studentId} onChange={set("studentId")} /></div>
        <div><label className="label" htmlFor="email">College email</label><input id="email" type="email" className="input" required value={form.email} onChange={set("email")} /></div>
        <div><label className="label" htmlFor="dept">Department</label><input id="dept" className="input" required value={form.department} onChange={set("department")} /></div>
        <div><label className="label" htmlFor="phone">Phone (10 digits)</label><input id="phone" inputMode="numeric" className="input" required value={form.phone} onChange={set("phone")} /></div>
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button className="btn w-full">Confirm registration</button>
      </form>
    </div>
  );
}