// Quinto 5
const { response } = require('express');
const bcrypt = require('bcryptjs');

const Usuario = require('../modules/usuario');


// ================= GET USUARIOS =================
const usuariosGet = async(req, res = response) => {

    const body = req.query;
    const { q, nombre, page = 1, limit } = req.query;

    const usuarios = await Usuario.find();

    res.json({
        usuarios
    });
}


// ================= GET PROMEDIO =================
const PromGet = async (req, res = response) => {

    const body = req.query;
    const { q, nombre, page = 1, limit } = req.query;

    const usuarios = await Usuario.find();

    usuarios.forEach(numero => console.log(numero));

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

    const body = req.body;
    let msg = '';

    const usuario = new Usuario(body);

    const {
        codigocliente,
        nombre,
        apellido,
        direccion,
        codigo,
        ciudad,
        provincia,
        telefono,
        email,
        password
    } = req.body;

    try {

    
        const salt = bcrypt.genSaltSync();
        usuario.password = bcrypt.hashSync(password, salt);

        await usuario.save();

        msg = 'Usuario creado correctamente';

    } catch (error) {

        console.error(error);

        if (error.name === 'ValidationError') {
            msg = Object.values(error.errors).map(val => val.message);
        } else {
            msg = 'Error del servidor';
        }
    }

    console.log(msg);

    res.json({
        msg: msg
    });
}


// ================= ACTUALIZAR USUARIO =================
const usuariosPut = async(req, res = response) => {

    const body = req.query;
    console.log(body);

    const {
        codigocliente,
        nombre,
        apellido,
        direccion,
        codigo,
        ciudad,
        provincia,
        telefono,
        email
    } = req.body;

    const { id } = req.params;

    try {
        const usuario = await Usuario.findByIdAndUpdate(id, req.body, { new: true });

        res.json({
            msg: 'Usuario Modificado',
            usuario
        });

    } catch (error) {
        res.status(500).json({
            msg: 'Error al actualizar',
            error
        });
    }
}


// ================= ELIMINAR USUARIO =================
const usuariosDelete = async (req, res = response) => {
    // 1. Extraemos el ID de la URL
    const { id } = req.params; 

    console.log('Intentando eliminar el código:', id);

    try {
        // 2. Buscamos por el campo codigocliente
        const usuario = await Usuario.findOneAndDelete({ codigocliente: id });

        // 3. Si no existe, avisamos
        if (!usuario) {
            return res.status(404).json({
                msg: `No se encontró usuario con el código ${id}`
            });
        }

        // 4. Si todo sale bien
        res.json({
            msg: 'Usuario Eliminado',
            usuario
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            msg: 'Error al eliminar',
            error: error.message // Esto nos dirá qué falló exactamente
        });
    }
}

// Exportaciones
module.exports = {
    usuariosGet,
    usuariosPost,
    usuariosPut,
    usuariosDelete,
    PromGet
}