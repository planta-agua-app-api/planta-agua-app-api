const pool = require('../database/connection'); // Importa la conexión a la DB

// 1. OBTENER TODAS las plantas (READ)
const obtenerPlantas = async (req, res) => {
    try {
        const response = await pool.query('SELECT * FROM plantas_agua ORDER BY id ASC');
        res.status(200).json(response.rows);
    } catch (error) {
        console.error("Error al obtener plantas:", error.message);
        res.status(500).json({ message: 'Error interno del servidor al obtener plantas.' });
    }
};

// 2. CREAR una nueva planta (CREATE)
const crearPlanta = async (req, res) => {
    const { nombre, ubicacion, capacidad } = req.body;
    try {
        const response = await pool.query(
            'INSERT INTO plantas_agua (nombre, ubicacion, capacidad_m3_dia) VALUES ($1, $2, $3) RETURNING *',
            [nombre, ubicacion, capacidad]
        );
        res.status(201).json({
            message: 'Planta creada exitosamente',
            planta: response.rows[0]
        });
    } catch (error) {
        console.error("Error al crear planta:", error.message);
        res.status(500).json({ message: 'Error interno del servidor al crear planta.' });
    }
};

// 3. ACTUALIZAR una planta (UPDATE)
const actualizarPlanta = async (req, res) => {
    const id = parseInt(req.params.id);
    const { nombre, ubicacion, capacidad } = req.body;
    try {
        const response = await pool.query(
            'UPDATE plantas_agua SET nombre = $1, ubicacion = $2, capacidad_m3_dia = $3 WHERE id = $4 RETURNING *',
            [nombre, ubicacion, capacidad, id]
        );
        if (response.rowCount === 0) {
             return res.status(404).json({ message: 'Planta no encontrada.' });
        }
        res.status(200).json({
            message: `Planta ${id} actualizada exitosamente`,
            planta: response.rows[0]
        });
    } catch (error) {
        console.error("Error al actualizar planta:", error.message);
        res.status(500).json({ message: 'Error interno del servidor al actualizar planta.' });
    }
};

// 4. ELIMINAR una planta (DELETE)
const eliminarPlanta = async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        const response = await pool.query('DELETE FROM plantas_agua WHERE id = $1', [id]);
         if (response.rowCount === 0) {
             return res.status(404).json({ message: 'Planta no encontrada.' });
        }
        res.status(200).json({ message: `Planta ${id} eliminada exitosamente` });
    } catch (error) {
        console.error("Error al eliminar planta:", error.message);
        res.status(500).json({ message: 'Error interno del servidor al eliminar planta.' });
    }
};

module.exports = {
    obtenerPlantas,
    crearPlanta,
    actualizarPlanta,
    eliminarPlanta
};
