// cuarto 4
// Importa Router desde Express
// Router permite crear rutas separadas del archivo principal
const { Router } = require('express');

// Crea una instancia del router
const router = Router();

// Importa las funciones del controlador de usuarios
// Estas funciones contienen la lógica de cada endpoint
const { 
    usuariosGet,     // Obtener usuarios
    usuariosPost,    // Crear usuario
    usuariosPut,     // Actualizar usuario
    usuariosDelete,  // Eliminar usuario
    PromGet          // Obtener promedio (función personalizada)
} = require('../controllers/usuario');


// ================= RUTAS =================

// GET /api/usuarios/
// Obtiene todos los usuarios
router.get('/', usuariosGet);


// GET /api/usuarios/promedio
// Obtiene algún cálculo de promedio (según tu lógica en el controlador)
router.get('/promedio', PromGet);


// POST /api/usuarios/
// Crea un nuevo usuario
router.post('/', usuariosPost);


// PUT /api/usuarios/:id
// Actualiza un usuario por su ID
// :id es un parámetro dinámico
router.put('/:id', usuariosPut);


// DELETE /api/usuarios/:id
// Elimina un usuario por su ID
router.delete('/:id', usuariosDelete);


// Exporta el router para usarlo en server.js
module.exports = router;