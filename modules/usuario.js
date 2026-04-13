
const { Schema, model } = require('mongoose');

const UsuarioSchema = Schema({

    codigocliente: {
        type: String,
        required: [true, 'El codigo es obligatorio']
    },

    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio']
    },

    apellido: {
        type: String,
    },

    direccion: {
        type: String,

    },

    codigo: {
        type: String,
        required: [true, 'El codigo es obligatorio']
    },

    ciudad: {
        type: String,
        required: [true, 'La ciudad es obligatoria']
    },

    provincia: {
        type: String,

    },

    telefono: {
        type: String,
        required: [true, 'El telefono es obligatorio']
    },

    email: {
        type: String,
        required: [true, 'El email es obligatorio']
    },

    password: {
        type: String,
        required: [true, 'La contraseña es obligatoria']
    }

});

module.exports = model('Usuario', UsuarioSchema);