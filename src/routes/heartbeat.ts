import { Router } from "express";

export const heartbeatRouter = Router();

heartbeatRouter.get("/", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});
