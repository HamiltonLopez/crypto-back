import { Router } from "express";
import { getCryptoData, getCryptoHistory } from "../controllers/crypto_controller.js";

const router = Router();

router.get("/cryptos", getCryptoData);
router.get("/cryptos/history/:symbol", getCryptoHistory);

export default router;