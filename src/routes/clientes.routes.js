const { Router } = require('express');
const router = Router();
const { 
    obtenerClientes, 
    crearCliente, 
    actualizarCliente, 
    eliminarCliente 
} = require('../controllers/clientes.controller');

// Definición de las rutas CRUD para la colección /api/clientes:
// GET /api/clientes -> Obtiene todos los clientes
router.get('/', obtenerClientes);

// POST /api/clientes -> Crea un nuevo cliente
router.post('/', crearCliente);

// PUT /api/clientes/:id -> Actualiza un cliente por ID
router.put('/:id', actualizarCliente);

// DELETE /api/clientes/:id -> Elimina un cliente por ID
router.delete('/:id', eliminarCliente);

module.exports = router;
