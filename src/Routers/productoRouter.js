import { Router } from "express";
import { productALL,buscarProducto,crearProducto,deleteProducto,updateProducto } from "../controllers/Producto.controller.js";

const router = Router();

router.get("/", productALL);
router.get("/:id", buscarProducto);
router.post("/", crearProducto);
router.put("/:id", updateProducto);
router.delete("/:id", deleteProducto);

export default router;
