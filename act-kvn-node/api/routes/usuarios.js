const express = require('express');
const router = express.Router();
const { 
    obtenerUsuarios, 
    crearUsuario, 
    actualizarUsuario, 
    eliminarUsuario 
} = require('../controllers/usuariosController');

// GET /api/usuarios - Obtener todos los usuarios
router.get('/', obtenerUsuarios);

// POST /api/usuarios - Crear un nuevo usuario
router.post('/', crearUsuario);

// PUT /api/usuarios/:id - Actualizar un usuario
router.put('/:id', actualizarUsuario);

// DELETE /api/usuarios/:id - Eliminar un usuario
router.delete('/:id', eliminarUsuario);

module.exports = router;
