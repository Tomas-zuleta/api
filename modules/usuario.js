const {Schema, model} = require('mongoose');

const UsuarioSchema = Schema({
    nombreestudiante: {
        type: String,
        required: [true, 'El nombre es obligatorio']
    },

    apellidoestudiante: {
        type: String,
        required: [true, 'El apellido es obligatorio'],
    },

    programa: {
        type: String,
        required: true,
        enum: ['programacion', 'educacionfisica']
    },

    semestre: {
        type: Number,
        required: true,
        enum: [1, 2]
    },

    direccionestudiante: {
        type: String,
        default: true,
        required: [true, 'la direccion es obligatoria']
    },

    telefonoestudiante: {
        type: String,
        required: [true, 'el telefono es obligatorio']
    },
});

module.exports = model('Usuario', UsuarioSchema);