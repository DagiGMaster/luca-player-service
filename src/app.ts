import express from "express";
import swaggerUi from "swagger-ui-express";
import playersRouter from "./routes/players";
import { openApiSpec } from "./openapi";

const app = express();
app.use(express.json());

app.get("/api/players/health", (_req, res) => {
  res.json({
    service: "player-service",
    status: "ok",
  });
});

if ((process.env.ENVIRONMENT ?? "").toLowerCase() === "dev") {
  app.use("/api/players/docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));
  console.log("Swagger UI enabled at /api/players/docs");
}

app.use("/api/players", playersRouter);

app.use((_, res) => {
  res.status(404).json({ message: "Not found" });
});

export default app;
