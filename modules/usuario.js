// Sexto 6
// Importa Schema y model desde mongoose
// Schema define la estructura de los datos
// model crea el modelo que se usará para interactuar con la base de datos
const { Schema, model } = require('mongoose');

// Define la estructura del documento Usuario
const UsuarioSchema = Schema({

    // Campo: nombre del estudiante
    nombreestudiante: {
        type: String, // Tipo de dato: texto
        required: [true, 'El nombre es obligatorio'] // Campo obligatorio con mensaje personalizado
    },

    // Campo: apellido del estudiante
    apellidoestudiante: {
        type: String,
        required: [true, 'El apellido es obligatorio'],
    },

    // Campo: programa académico
    programa: {
        type: String,
        required: true, // Obligatorio
        enum: ['programacion', 'educacionfisica'] // Solo permite estos valores
    },

    // Campo: semestre
    semestre: {
        type: Number,
        required: true,
        enum: [1, 2] // Solo permite estos números
    },

    // Campo: dirección
    direccionestudiante: {
        type: String,
        default: true, // Valor por defecto (esto está mal, debería ser un string)
        required: [true, 'la direccion es obligatoria']
    },

    // Campo: teléfono
    telefonoestudiante: {
        type: String,
        required: [true, 'el telefono es obligatorio']
    },
});

// Exporta el modelo "Usuario"
// MongoDB creará automáticamente la colección "usuarios"
module.exports = model('Usuario', UsuarioSchema);