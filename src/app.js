// Carga las variables de entorno desde .env
require('dotenv').config();

const express = require('express');
const pool = require('./database/connection'); // Importa la conexión a PostgreSQL

const app = express(); // <--- Inicialización de 'app'
const PORT = process.env.PORT || 3000;

// Middleware (para que Express pueda leer JSON en las peticiones)
app.use(express.json());

// --- Importar y usar rutas de la API ---
// Estas líneas deben ir DESPUÉS de const app = express();
const plantasRoutes = require('./routes/plantas.routes');
app.use('/api/plantas', plantasRoutes); 

const clientesRoutes = require('./routes/clientes.routes'); 
app.use('/api/clientes', clientesRoutes); 
// -------------------------------------

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor de Planta-Agua App corriendo en http://localhost:${PORT}`);
    console.log('Presiona CTRL + C para detener el servidor.');
});
