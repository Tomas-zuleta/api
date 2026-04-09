//tercero 3
// Importa mongoose, que es la librería para trabajar con MongoDB
const mongoose = require('mongoose');

// Función asíncrona para conectar a la base de datos
const dbConnection = async () => {
    try {

        // Intenta conectarse a MongoDB usando la URL guardada en .env
        // MONGODB_CNN debe contener algo como:
        // mongodb+srv://usuario:password@cluster.mongodb.net/db
        await mongoose.connect(process.env.MONGODB_CNN);

        // Si la conexión es exitosa, muestra este mensaje
        console.log('Datos en linea');

    } catch (error) {

        // Si ocurre un error, lo muestra en consola
        console.log(error);

        // Lanza un nuevo error para detener la aplicación
        throw new Error('Error al conectarse a la base de datos');
    }
}

// Exporta la función para usarla en otros archivos (como server.js)
module.exports = {
    dbConnection
}