import { describe, it, before, beforeEach, after } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import app from "../src/app.js";
import Incident from "../src/models/Incident.js";

let server, base;

const send = (method, path = "", body) =>
  fetch(base + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });

const create = async () =>
  (await send("POST", "", { title: "API is slow", service: "payments" })).json();

describe("Incident API", () => {
  before(async () => {
    await mongoose.connect(process.env.MONGO_URI, { dbName: "incidentdesk_test" });
    server = app.listen(0);
    base = `http://localhost:${server.address().port}/api/incidents`;
  });

  beforeEach(() => Incident.deleteMany({}));

  after(async () => {
    server?.close();
    await mongoose.disconnect();
  });

  it("creates an incident with default values", async () => {
    const res = await send("POST", "", { title: "DB down", service: "auth" });
    assert.equal(res.status, 201);
    const data = await res.json();
    assert.equal(data.status, "Open");
    assert.equal(data.severity, "Medium");
  });

  it("rejects missing fields", async () => {
    assert.equal((await send("POST", "", {})).status, 400);
  });

  it("filters by search text", async () => {
    await create();
    assert.equal((await (await send("GET", "?search=pay")).json()).length, 1);
    assert.equal((await (await send("GET", "?search=zzz")).json()).length, 0);
  });

  it("updates the status and the stats", async () => {
    const { _id } = await create();
    const res = await send("PATCH", `/${_id}`, { status: "Resolved" });
    assert.equal(res.status, 200);
    const stats = await (await send("GET", "/stats")).json();
    assert.deepEqual(stats, { Open: 0, Investigating: 0, Resolved: 1 });
  });

  it("rejects an invalid status", async () => {
    const { _id } = await create();
    assert.equal((await send("PATCH", `/${_id}`, { status: "Banana" })).status, 400);
  });

  it("rejects title with only spaces", async () => {
    const { _id } = await create();
    assert.equal((await send("PATCH", `/${_id}`, { title: "   " })).status, 400);
    const incident = await Incident.findById(_id);
    assert.equal(incident.title, "API is slow");
  });

  it("deletes an incident", async () => {
    const { _id } = await create();
    assert.equal((await send("DELETE", `/${_id}`)).status, 204);
    assert.equal(await Incident.countDocuments(), 0);
  });

  it("returns 404 for an invalid id", async () => {
    assert.equal((await send("DELETE", "/not-an-id")).status, 404);
  });
});
