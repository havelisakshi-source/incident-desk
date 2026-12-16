import mongoose from "mongoose";
import Incident from "../models/Incident.js";

const EDITABLE = ["title", "service", "description", "severity", "status"];

const pickFields = (body = {}) =>
  Object.fromEntries(
    EDITABLE.filter((key) => body[key] !== undefined).map((key) => [key, body[key]])
  );

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const notFound = (res) => res.status(404).json({ message: "Incident not found" });

export async function getIncidents(req, res) {
  const { status, severity, search } = req.query;
  const filter = {};

  if (status) filter.status = String(status);
  if (severity) filter.severity = String(severity);
  if (search) {
    const regex = new RegExp(escapeRegex(String(search)), "i");
    filter.$or = [{ title: regex }, { service: regex }];
  }

  const incidents = await Incident.find(filter).sort({ createdAt: -1 });
  res.json(incidents);
}

export async function getStats(req, res) {
  const groups = await Incident.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 } } },
  ]);
  const stats = { Open: 0, Investigating: 0, Resolved: 0 };
  groups.forEach(({ _id, count }) => (stats[_id] = count));
  res.json(stats);
}

export async function createIncident(req, res) {
  const incident = await Incident.create(pickFields(req.body));
  res.status(201).json(incident);
}

export async function updateIncident(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

  const incident = await Incident.findByIdAndUpdate(
    req.params.id,
    pickFields(req.body),
    { returnDocument: "after", runValidators: true }
  );
  if (!incident) return notFound(res);
  res.json(incident);
}

export async function deleteIncident(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);

  const incident = await Incident.findByIdAndDelete(req.params.id);
  if (!incident) return notFound(res);
  res.status(204).end();
}