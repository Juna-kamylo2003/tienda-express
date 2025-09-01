import { Router } from "express";
import { getAllClientes,buscarCliente,delieteCliente,crearCliente,updateCliente } from "../controllers/Cliente.controller.js";

const router= Router();

router.get("/", getAllClientes);
router.get("/:id", buscarCliente);
router.post("/", crearCliente);
router.put("/:id", updateCliente);
router.delete("/:id", delieteCliente);

export default router;
