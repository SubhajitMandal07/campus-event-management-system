import { CATEGORIES } from "../data/seed";

export default function EventFilters({ filters, setFilters }) {
  const set = (key) => (e) => setFilters((f) => ({ ...f, [key]: e.target.value }));
  return (
    <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <input className="input lg:col-span-2" type="search" placeholder="Search by title, venue or keyword" value={filters.q} onChange={set("q")} aria-label="Search events" />
      <select className="input" value={filters.category} onChange={set("category")} aria-label="Filter by category">
        <option value="">All categories</option>
        {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
      </select>
      <select className="input" value={filters.when} onChange={set("when")} aria-label="Filter by date">
        <option value="upcoming">Upcoming</option>
        <option value="past">Past</option>
        <option value="all">All dates</option>
      </select>
    </div>
  );
}
