import { Hono } from "hono";
import { cors } from "hono/cors";
import { apiRouter } from "./routes/index.js";

interface Bindings {
  WEB_ORIGIN?: string;
}

const app = new Hono<{ Bindings: Bindings }>();

app.use(
  "/api/*",
  cors({
    origin: (origin, context) => {
      if (!origin) return "*";

      const configuredOrigins = (context.env?.WEB_ORIGIN ?? "")
        .split(",")
        .map((value: string) => value.trim())
        .filter(Boolean);
      const allowedOrigins = new Set([
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        ...configuredOrigins,
      ]);

      return allowedOrigins.has(origin) ? origin : "";
    },
    allowMethods: ["GET", "POST", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type"],
  })
);

app.get("/health", (c) => {
  return c.json({
    status: "ok",
    service: "branchy-api",
    timestamp: new Date().toISOString(),
  });
});

// Mount modular API router under /api
app.route("/api", apiRouter);

export default app;
