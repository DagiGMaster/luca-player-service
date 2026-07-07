import express from "express";
import playersRouter from "./routes/players";

const app = express();
app.use(express.json());

app.get("/api/players/health", (_req, res) => {
  res.json({
    service: "player-service",
    status: "ok",
  });
});

app.use("/api/players", playersRouter);

app.use((_, res) => {
  res.status(404).json({ message: "Not found" });
});

export default app;
