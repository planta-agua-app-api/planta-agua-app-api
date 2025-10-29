// 1. Cargamos las variables de entorno del archivo .env
require('dotenv').config();

// 2. Importamos el cliente de PostgreSQL
const { Pool } = require('pg');

// 3. Configuramos la conexión usando las variables del .env
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// 4. Exportamos la conexión para que otros archivos la usen
module.exports = pool;
