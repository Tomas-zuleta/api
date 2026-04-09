// Quinto 5
// Importa response para tipar la respuesta de Express
const { response } = require('express');

// Importa bcrypt (aunque en este archivo no se está usando realmente)
const bcrypt = require('bcryptjs');

// Importa el modelo Usuario (estructura de la base de datos)
const Usuario = require('../modules/usuario');


// ================= GET USUARIOS =================
const usuariosGet = async(req, res = response) => {

    // Obtiene los parámetros enviados por query (?page=1 etc.)
    const body = req.query;

    // Desestructura algunos valores del query
    const { q, nombre, page = 1, limit } = req.query;

    // Busca todos los usuarios en la base de datos
    const usuarios = await Usuario.find();

    // Responde con los usuarios encontrados
    res.json({
        usuarios
    });
}


// ================= GET PROMEDIO =================
const PromGet = async (req, res = response) => {

    // Parámetros por query
    const body = req.query;

    const { q, nombre, page = 1, limit } = req.query;

    // Obtiene todos los usuarios
    const usuarios = await Usuario.find();

    // Recorre cada usuario y lo imprime en consola
    usuarios.forEach(numero => console.log(numero));

    // Respuesta con datos adicionales
    res.json({
        msg: 'Prom API controlador',
        q,
        nombre,
        page,
        limit,
        usuarios
    })
}


// ================= CREAR USUARIO =================
const usuariosPost = async(req, res = response) => {

    // Obtiene los datos enviados desde el frontend
    const body = req.body;

    // Variable para mensaje de respuesta
    let msg = '';

    // Crea una nueva instancia del modelo Usuario con los datos recibidos
    const usuario = new Usuario(body);

    // Extrae los campos (aunque aquí no se usan directamente)
    const {
        nombreestudiante,
        apellidoestudiante,
        programa,
        semestre,
        direccionestudiante,
        telefonoestudiante
    } = req.body;

    try {
        // Guarda el usuario en la base de datos
        await usuario.save();

        // Mensaje de éxito
        msg = 'Usuario creado correctamente';

    } catch (error) {

        console.error(error);

        // Manejo de errores de validación de mongoose
        if (error) {
            if (error.name === 'ValidationError') {

                // Extrae los mensajes de error de cada campo
                console.error(Object.values(error.errors).map(val => val.message));

                msg = Object.values(error.errors).map(val => val.message);
            }
        }
    }

    console.log(msg);

    // Respuesta final
    res.json({
        msg: msg
    });
}


// ================= ACTUALIZAR USUARIO =================
const usuariosPut = async(req, res = response) => {

    // Obtiene query params (aunque no se usan correctamente aquí)
    const body = req.query;

    console.log(body);

    // Extrae datos del body
    const {
        nombreestudiante,
        apellidoestudiante,
        programa,
        semestre,
        direccionestudiante,
        telefonoestudiante
    } = req.body;

    // ❌ ERROR: falta obtener el id desde req.params
    // debería ser: const { id } = req.params;

    const usuario = await Usuario.findByIdAndUpdate(id, req.body, { new: true });

    res.json({
        msg: 'Usuario Modificado',
        usuario
    });
}


// ================= ELIMINAR USUARIO =================
const usuariosDelete = async (req, res = response) => {

    const body = req.query;

    console.log(body);

    // ❌ Esto está mal, debería venir de req.params
    const {
        nombreestudiante,
        apellidoestudiante,
        programa,
        semestre,
        direccionestudiante,
        telefonoestudiante
    } = req.query;
    
    // ❌ ERROR: aquí también falta el id
    // además estás usando findByIdAndUpdate en vez de eliminar

    const usuario = await Usuario.findByIdAndUpdate(id, req.body, { new: true });

    res.json({
        msg: 'Usuario Eliminado',
        usuario
    });
}


// Exporta todas las funciones para usarlas en las rutas
module.exports = {
    usuariosGet,
    usuariosPost,
    usuariosPut,
    usuariosDelete,
    PromGet
}