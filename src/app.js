import { sequelize, testConnection } from "./db.js";
import express from "express"
import clienteRouter from "./Routers/clienteRouter.js";
import productoRouter from "./Routers/productoRouter.js";





const app= express();
app.use(express.json());

await testConnection();
app.use("/api/clientes",clienteRouter);
app.use("/api/productos",productoRouter);

app.get("/",(req,res)=>{
    res.send("Bienvenido a la API de la tienda");
});
app.listen(process.env.APP_PORT || 3000,()=>{
    console.log(`servidor corriendo en http://localhost:${process.env.APP_PORT}`)
})