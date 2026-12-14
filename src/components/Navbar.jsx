import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const { role, setRole } = useApp();
  const [open, setOpen] = useState(false);

  const links =
    role === "admin"
      ? [["/", "Home"], ["/events", "All events"], ["/admin", "Admin dashboard"]]
      : [["/", "Home"], ["/dashboard", "Dashboard"], ["/events", "All events"], ["/my-registrations", "My registrations"]];

  const linkClass = ({ isActive }) =>
    `rounded-md px-3 py-2 text-sm font-medium ${isActive ? "bg-teal-50 text-teal-800" : "text-slate-600 hover:bg-slate-100"}`;

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="font-display text-xl font-bold text-teal-800">Campus Events</Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} className={linkClass}>{label}</NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div role="group" aria-label="Switch role" className="flex overflow-hidden rounded-lg border border-slate-300">
            {["student", "admin"].map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={role === r}
                onClick={() => setRole(r)}
                className={`px-3 py-1.5 text-sm font-medium capitalize ${role === r ? "bg-teal-700 text-white" : "bg-white text-slate-600 hover:bg-slate-100"}`}
              >
                {r}
              </button>
            ))}
          </div>
          <button
            className="rounded-md p-2 text-slate-600 hover:bg-slate-100 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-slate-200 px-4 py-2 md:hidden">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} className={linkClass} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
