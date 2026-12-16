import { useState } from "react";

const empty = { title: "", service: "", description: "", severity: "Medium" };

export default function IncidentForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    initial
      ? { title: initial.title, service: initial.service, description: initial.description, severity: initial.severity }
      : empty
  );
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    const ok = await onSubmit(form);
    setSaving(false);
    if (ok && !initial) setForm(empty);
  }

  return (
    <form className="card form" onSubmit={submit}>
      <h2>{initial ? "Edit incident" : "New incident"}</h2>
      <input name="title" placeholder="Title" value={form.title} onChange={change} maxLength={120} required />
      <input name="service" placeholder="Service (e.g. payments)" value={form.service} onChange={change} required />
      <textarea name="description" placeholder="Description (optional)" value={form.description} onChange={change} />
      <select name="severity" value={form.severity} onChange={change}>
        {["Low", "Medium", "High", "Critical"].map((s) => <option key={s}>{s}</option>)}
      </select>
      <div className="row">
        <button disabled={saving}>{saving ? "Saving..." : "Save"}</button>
        {initial && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
