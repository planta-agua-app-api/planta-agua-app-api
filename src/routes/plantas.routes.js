const { Router } = require('express');
const router = Router();
const { 
    obtenerPlantas, 
    crearPlanta, 
    actualizarPlanta, 
    eliminarPlanta 
} = require('../controllers/plantas.controller');

// Definición de las rutas CRUD para la colección /api/plantas:
// GET /api/plantas -> Obtiene todas las plantas
router.get('/', obtenerPlantas);

// POST /api/plantas -> Crea una nueva planta
router.post('/', crearPlanta);

// PUT /api/plantas/:id -> Actualiza una planta por ID
router.put('/:id', actualizarPlanta);

// DELETE /api/plantas/:id -> Elimina una planta por ID
router.delete('/:id', eliminarPlanta);

module.exports = router;
