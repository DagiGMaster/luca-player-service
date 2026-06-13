import express from "express";
import playersRouter from "./routes/players";

const app = express();
app.use(express.json());

app.get("/health", (_, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/players", playersRouter);

app.use((_, res) => {
  res.status(404).json({ message: "Not found" });
});

export default app;
