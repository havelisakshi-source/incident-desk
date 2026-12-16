const BASE = "/api/incidents";

async function request(path = "", options = {}) {
  const res = await fetch(BASE + path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok || data === null) {
    throw new Error(data?.message || "Could not reach the server");
  }
  return data;
}

export const api = {
  list: (filters) => request("?" + new URLSearchParams(filters)),
  stats: () => request("/stats"),
  create: (body) => request("", { method: "POST", body: JSON.stringify(body) }),
  update: (id, body) => request(`/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
  remove: (id) => request(`/${id}`, { method: "DELETE" }),
};
