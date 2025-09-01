import { Cliente } from "../models/Cliente.js";

export const getAllClientes= async (req, res) =>{
    try{
        const clientes= await Cliente.findAll();
        res.json(clientes)

    } catch(err){
        console.error(err);
        res.status(500).json({error: "Error al obtener los clientes"});
    }
};

export const crearCliente= async (req,res)=>{7
    try {
        
        const datos=req.body;
        const nuevoclien= await Cliente.create(datos);
        res.status(201).json(nuevoclien);
    } catch (err) {
        console.error(err);
        res.status(500).json({error: "Error al crear el cliente"});
        
    }
};

export const buscarCliente= async (req,res)=>{
    try {
         const id= req.params;
         const clienteBuscado= await Cliente.findByPk(id);
        if(!clienteBuscado) return res.status(404).json({error: "Cliente no encontrado"});
        res.json(clienteBuscado);
    } catch (err) {
        console.error(err);
        res.status(500).json({error: "Error al buscar el cliente"});
    }
   
};

export const  updateCliente = async(req,res)=> {
   try {
     const id=req.params;
    datos=req.body;
    const cliente_Actualizar= await Cliente.findByPk(id);
    if(!cliente_Actualizar) return res.status(404).json({error: "Cliente no melo no lo incontre viejo"});
    Cliente.nombre=datos.nombre;
    Cliente.email=datos.email;
    await cliente_Actualizar.save();
   } catch (err) {
    console.error(err);
    res.status(500).json({error: "Error al actualizar el cliente"})
   }
};
export const delieteCliente= async (req,res)=>{
    try {
        const id=req.params;
        const eliminar= await findByPk(id);
        if(!eliminar) return res.status(404).json({error: "Cliente no encontrado"});
        await eliminar.destroy();
    } catch (err) {
        console.error(err);
        res.status(500).json({error: "Error al eliminar el cliente"});
    }
}; 
