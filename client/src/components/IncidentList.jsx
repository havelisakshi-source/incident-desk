export default function IncidentList({ incidents, onEdit, onDelete, onStatus }) {
  if (incidents.length === 0) return <p>No incidents found.</p>;

  return incidents.map((i) => (
    <div key={i._id} className="card">
      <div className="row between">
        <strong>{i.title}</strong>
        <span className={`badge ${i.severity}`}>{i.severity}</span>
      </div>
      <small>{i.service} · {new Date(i.createdAt).toLocaleString()}</small>
      {i.description && <p>{i.description}</p>}
      <div className="row">
        <select value={i.status} onChange={(e) => onStatus(i._id, e.target.value)}>
          {["Open", "Investigating", "Resolved"].map((s) => <option key={s}>{s}</option>)}
        </select>
        <button onClick={() => onEdit(i)}>Edit</button>
        <button onClick={() => onDelete(i._id)}>Delete</button>
      </div>
    </div>
  ));
}
