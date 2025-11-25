import express from "express";

import {
    criarFicha,
    listarFicha,
    atualizarFicha,
    deletarFicha
} from "../controllers/fichaController.js";

import {verificarToken} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", verificarToken, criarFicha);
router.get("/", verificarToken, listarFicha);
router.put("/:id", verificarToken, atualizarFicha);
router.delete("/:id", verificarToken, deletarFicha);

export default router;


