const pool = require('../database/connection');

// 1. OBTENER TODOS los clientes (READ)
const obtenerClientes = async (req, res) => {
    try {
        const response = await pool.query('SELECT * FROM clientes ORDER BY id ASC');
        res.status(200).json(response.rows);
    } catch (error) {
        console.error("Error al obtener clientes:", error.message);
        res.status(500).json({ message: 'Error interno del servidor al obtener clientes.' });
    }
};

// 2. CREAR un nuevo cliente (CREATE)
const crearCliente = async (req, res) => {
    const { nombre, apellido, direccion, telefono } = req.body;
    try {
        const response = await pool.query(
            'INSERT INTO clientes (nombre, apellido, direccion, telefono) VALUES ($1, $2, $3, $4) RETURNING *',
            [nombre, apellido, direccion, telefono]
        );
        res.status(201).json({
            message: 'Cliente creado exitosamente',
            cliente: response.rows[0]
        });
    } catch (error) {
        console.error("Error al crear cliente:", error.message);
        res.status(500).json({ message: 'Error interno del servidor al crear cliente.' });
    }
};

// 3. ACTUALIZAR un cliente (UPDATE)
const actualizarCliente = async (req, res) => {
    const id = parseInt(req.params.id);
    const { nombre, apellido, direccion, telefono } = req.body;
    try {
        const response = await pool.query(
            'UPDATE clientes SET nombre = $1, apellido = $2, direccion = $3, telefono = $4 WHERE id = $5 RETURNING *',
            [nombre, apellido, direccion, telefono, id]
        );
        if (response.rowCount === 0) {
             return res.status(404).json({ message: 'Cliente no encontrado.' });
        }
        res.status(200).json({
            message: `Cliente ${id} actualizado exitosamente`,
            cliente: response.rows[0]
        });
    } catch (error) {
        console.error("Error al actualizar cliente:", error.message);
        res.status(500).json({ message: 'Error interno del servidor al actualizar cliente.' });
    }
};

// 4. ELIMINAR un cliente (DELETE)
const eliminarCliente = async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        const response = await pool.query('DELETE FROM clientes WHERE id = $1', [id]);
         if (response.rowCount === 0) {
             return res.status(404).json({ message: 'Cliente no encontrado.' });
        }
        res.status(200).json({ message: `Cliente ${id} eliminado exitosamente` });
    } catch (error) {
        console.error("Error al eliminar cliente:", error.message);
        res.status(500).json({ message: 'Error interno del servidor al eliminar cliente.' });
    }
};

module.exports = {
    obtenerClientes,
    crearCliente,
    actualizarCliente,
    eliminarCliente
};
