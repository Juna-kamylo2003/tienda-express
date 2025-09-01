import { DataTypes } from "sequelize";
import { sequelize } from "../db.js";

export const Producto = sequelize.define("Producto", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nombre: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  precio: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  stock: {  
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: "productos", // nombre exacto de la tabla
  timestamps: false       // desactivar createdAt / updatedAt
});
