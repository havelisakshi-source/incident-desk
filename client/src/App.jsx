import { useCallback, useEffect, useState } from "react";
import { api } from "./api";
import Stats from "./components/Stats";
import IncidentForm from "./components/IncidentForm";
import IncidentList from "./components/IncidentList";

export default function App() {
  const [incidents, setIncidents] = useState([]);
  const [stats, setStats] = useState({ Open: 0, Investigating: 0, Resolved: 0 });
  const [filters, setFilters] = useState({ search: "", status: "", severity: "" });
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const [list, counts] = await Promise.all([api.list(filters), api.stats()]);
      setIncidents(list);
      setStats(counts);
      setError("");
    } catch (e) {
      setError(e.message);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(load, 300);
    return () => clearTimeout(timer);
  }, [load]);

  async function run(action) {
    setError("");
    try {
      await action();
      await load();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  }

  async function save(form) {
    const ok = await run(() => (editing ? api.update(editing._id, form) : api.create(form)));
    if (ok) setEditing(null);
    return ok;
  }

  function remove(id) {
    if (window.confirm("Delete this incident?")) run(() => api.remove(id));
  }

  const filterBy = (key) => (e) => setFilters({ ...filters, [key]: e.target.value });

  return (
    <main>
      <h1>IncidentDesk</h1>
      {error && <p className="error">{error}</p>}
      <Stats stats={stats} />
      <IncidentForm key={editing?._id ?? "new"} initial={editing} onSubmit={save} onCancel={() => setEditing(null)} />
      <div className="row filters">
        <input placeholder="Search title or service" value={filters.search} onChange={filterBy("search")} />
        <select value={filters.status} onChange={filterBy("status")}>
          <option value="">All statuses</option>
          {["Open", "Investigating", "Resolved"].map((s) => <option key={s}>{s}</option>)}
        </select>
        <select value={filters.severity} onChange={filterBy("severity")}>
          <option value="">All severities</option>
          {["Low", "Medium", "High", "Critical"].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <IncidentList incidents={incidents} onEdit={setEditing} onDelete={remove} onStatus={(id, status) => run(() => api.update(id, { status }))} />
    </main>
  );
}
