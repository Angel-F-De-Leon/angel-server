// Importamos express
const express = require('express');
const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
const peliculasRouter = require('./src/api/peliculas.routes.js');
app.use('/', peliculasRouter);

const usuariosRouter = require('./src/api/usuario.routes');
app.use('/', usuariosRouter);

const carritoRouter = require('./src/api/carrito.routes');
app.use('/', carritoRouter);


// Exportamos la app    
module.exports = app;