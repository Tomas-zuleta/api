//primero 1
// Importa y configura dotenv
// Esto permite usar variables de entorno desde el archivo .env (como PORT, DB_URI, etc.)
require('dotenv').config();

// Importa la clase Server desde el archivo modules/server.js
// Esa clase contiene toda la configuración del servidor (Express, rutas, middlewares, etc.)
const Server = require('./modules/server');

// Crea una instancia (objeto) del servidor
// Aquí se ejecuta el constructor de la clase Server
const server = new Server();

// Inicia el servidor
// Llama al método listen() que normalmente contiene app.listen(PORT)
server.listen();