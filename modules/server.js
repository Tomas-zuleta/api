// Segundo 2
// Importa Express, que es el framework para crear el servidor
const express = require('express');

// Importa la función para conectar a la base de datos
const { dbConnection } = require('../database/config');

// Importa CORS para permitir peticiones desde otros dominios (frontend)
const cors = require('cors');

// Importa body-parser para poder leer datos en formato JSON del body
const bodyParser = require('body-parser');

// Se define la clase Server que encapsula toda la configuración del backend
class Server {

    constructor(){
        // Inicializa la aplicación de Express
        this.app = express();

        // Obtiene el puerto desde variables de entorno (.env)
        this.port = process.env.PORT;

        // Define la ruta base para usuarios
        this.usuariosPath = '/api/usuarios';

        // Define la ruta base para autenticación
        this.authPath = '/api/auth';

        // Llama a los middlewares
        this.middlewares();

        // Configura las rutas
        this.routes();

        // Conecta a la base de datos
        this.connectDb();
    }

    // Método que inicia el servidor
    listen(){
        this.app.listen(this.port, () => {
            console.log(`Escuchando por el puerto ${this.port}`);
        });
    }

    // Configuración de middlewares
    middlewares(){
        // Permite solicitudes desde otros dominios (importante para frontend)
        this.app.use(cors());

        // Permite recibir datos en formato JSON
        this.app.use(bodyParser.json());

        // Sirve archivos estáticos desde la carpeta "public"
        // Ejemplo: HTML, CSS, JS del frontend
        this.app.use(express.static(__dirname + '/public'));
    }

    // Configuración de rutas
    routes(){
        // Todas las rutas que empiecen con /api/usuarios
        // serán manejadas por el archivo routes/usuarios.js
        this.app.use(this.usuariosPath, require('../routes/usuarios'));

        // Todas las rutas que empiecen con /api/auth
        // serán manejadas por el archivo routes/auth.js
        this.app.use(this.authPath, require('../routes/auth'));
    }

    // Conexión a la base de datos
    async connectDb(){
        await dbConnection();
    }
}

// Exporta la clase Server para poder usarla en index.js
module.exports = Server;