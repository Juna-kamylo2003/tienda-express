import { Producto } from "../models/Producto.js";

export const productALL =async (req,res)=>{
    try {
        await Producto.findAll();
        res.json(productALL);
    } catch (err) {
        console.error(err);
        res.status(500).json({error: "Error al obtener los productos"});
        
    }
};

export const crearProducto = async (req, res) => {
    try {
        const datos = req.body;
        const nuevoProducto = await Producto.create(datos);
        res.status(201).json(nuevoProducto);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Error al crear el producto" });
    }
};
export const buscarProducto = async (req, res) => {
    try {
        const id = req.params.id;
        const productoBuscado = await Producto.findByPk(id);
        if (!productoBuscado) return res.status(404).json({ error: "Producto no encontrado" });
        res.json(productoBuscado);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Error al buscar el producto" });
    }
};
export const updateProducto = async (req, res) => {
    try {
        const id = req.params.id;
        const datos = req.body;
        const productoActualizar = await Producto.findByPk(id);
        if (!productoActualizar) return res.status(404).json({ error: "Producto no encontrado" });
        productoActualizar.nombre = datos.nombre;
        productoActualizar.precio = datos.precio;
        await productoActualizar.save();
        res.json(productoActualizar);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Error al actualizar el producto" });
    }
};
export const deleteProducto = async (req, res) => {
    try {
        const id = req.params.id;
        const productoEliminar = await Producto.findByPk(id);
        if (!productoEliminar) return res.status(404).json({ error: "Producto no encontrado" });
        await productoEliminar.destroy();
        res.status(204).send();
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Error al eliminar el producto" });
    }
};
    