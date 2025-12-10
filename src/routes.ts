// src/routes.ts
import { Router, Request, Response } from "express";
import { InternalOrder } from "./types";

const router = Router();

// healthcheck
router.get("/health", (req: Request, res: Response) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// endpoint unificado pra criar pedido
router.post("/orders", (req: Request, res: Response) => {
  const order = req.body as InternalOrder;

  console.log("Recebi pedido interno:", JSON.stringify(order, null, 2));

  // aqui no futuro:
  // 1. descobrir conector pelo clientId
  // 2. chamar API externa
  // 3. normalizar resposta

  res.status(201).json({
    success: true,
    message: "Pedido recebido pelo hub (ainda sem integrar com cliente)",
  });
});

export default router;
