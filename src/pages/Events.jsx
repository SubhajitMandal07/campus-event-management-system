import { useMemo, useState } from "react";
import { useApp } from "../context/AppContext";
import EventCard from "../components/EventCard";
import EventFilters from "../components/EventFilters";

const today = () => new Date().toISOString().slice(0, 10);

export default function Events() {
  const { events } = useApp();
  const [filters, setFilters] = useState({ q: "", category: "", when: "upcoming" });

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return events
      .filter((e) => !q || [e.title, e.venue, e.description].some((t) => t.toLowerCase().includes(q)))
      .filter((e) => !filters.category || e.category === filters.category)
      .filter((e) => filters.when === "all" || (filters.when === "upcoming" ? e.date >= today() : e.date < today()))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [events, filters]);

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">All events</h1>
      <EventFilters filters={filters} setFilters={setFilters} />
      {filtered.length === 0 ? (
        <p className="py-12 text-center text-slate-600">No events match your search. Try clearing a filter.</p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((e) => <EventCard key={e.id} event={e} />)}
        </div>
      )}
    </>
  );
}
