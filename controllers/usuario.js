const {response} = require('express');

const bcrypt = require('bcryptjs');

const Usuario = require('../modules/usuario');

const usuariosGet = async(req, res = response) => {
    const body = req.query;

    const {q, nombre, page= 1, limit} = req.query;

    const usuarios = await Usuario.find();

    res.json({
        usuarios
    });
}

const PromGet = async (req, res = response) => {
    const body = req.query;

    const {q, nombre, page= 1, limit} = req.query;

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

const usuariosPost = async(req, res = response) => {
    const body = req.body;

    let msg = '';

    const usuario = new Usuario(body);

    const {nombreestudiante, apellidoestudiante, programa, semestre, direccionestudiante, telefonoestudiante} = req.body;

    try {
        await usuario.save();
        msg = 'Usuario creado correctamente';
    } catch (error) {
        console.error(error);

        if (error) {
            if (error.name === 'ValidationError') {
                console.error(Object.values(error.errors).map(val => val.message));
                msg = Object.values(error.errors).map(val => val.message);
            }
        }
    }

    console.log(msg);

    res.json({
        msg: msg
    });
}

const usuariosPut = async(req, res = response) => {
    const body = req.query;

    console.log(body);

    const {nombreestudiante, apellidoestudiante, programa, semestre, direccionestudiante, telefonoestudiante} = req.body;

    const usuario = await Usuario.findByIdAndUpdate(id, req.body, { new: true });

    res.json({
        msg: 'Usuario Modificado',

        usuario
    });
}

const usuariosDelete = async (req, res = response) => {
    const body = req.query;

    console.log(body);

    const {nombreestudiante, apellidoestudiante, programa, semestre, direccionestudiante, telefonoestudiante} = req.query;
    
    const usuario = await Usuario.findByIdAndUpdate(id, req.body, { new: true });

    res.json({
        msg: 'Usuario Eliminado',
        usuario
    });
}

module.exports = {
    usuariosGet,
    usuariosPost,
    usuariosPut,
    usuariosDelete,
    PromGet
}