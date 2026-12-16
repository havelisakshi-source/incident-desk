export default function Stats({ stats }) {
  return (
    <div className="stats">
      {Object.entries(stats).map(([status, count]) => (
        <div key={status} className="card stat">
          <strong>{count}</strong>
          <span>{status}</span>
        </div>
      ))}
    </div>
  );
}
