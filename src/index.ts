import "dotenv/config";
import express from "express";
import cors from "cors";
// import helmet from "helmet";
import morgan from "morgan";
import { heartbeatRouter } from "./routes/heartbeat";

const app = express();

// CORS: whitelist frontends
// const allowedOrigins = (process.env.CORS_ORIGINS || "")
//   .split(",")
//   .map((s) => s.trim())
//   .filter(Boolean);

// app.use(
//   cors({
//     origin: allowedOrigins.length ? allowedOrigins : true,
//     credentials: true,
//   })
// );

app.use(cors()); // allow all origins for now
// app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

// Versioned API
app.use("/v1/heartbeat", heartbeatRouter);

app.use(
  (
    err: any,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    console.error(err);
    res
      .status(err.status || 500)
      .json({ error: err.message || "Internal Server Error" });
  }
);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Central API listening on port ${port}`);
});
