import express from "express";
import cors from "cors";
import incidentRoutes from "./routes/incidentRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/incidents", incidentRoutes);
app.use(errorHandler);

export default app;
