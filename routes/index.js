var express = require('express');
var router = express.Router();
var createError = require('http-errors');
var productos = require('../data/jsonStoreSyncCamisetas');

var auth = require('../middleware/auth');

// Página de inicio: mostramos solo las 4 primeras camisetas que están en oferta
router.get('/', function(req, res) {
  const camisetas = productos.getAll().filter(function(camiseta) {
    return camiseta.oferta === true;
  }).slice(0, 4);

  res.render('index', { camisetas });
});

// Camisetas de un estilo, con filtro opcional por color (?color=negro)
router.get('/estilo/:estilo', function(req, res, next) {
  const estilo = req.params.estilo;
  const color = req.query.color;

  // Si el estilo no existe, respondemos con un 404
  if (!productos.getDistinct('estilo').has(estilo)) {
    return next(createError(404, 'Ese estilo de camiseta no existe'));
  }

  // Todos los colores, para pintar la lista del filtro
  const colores = productos.getColores();
  let camisetas = productos.getByEstilo(estilo);

  // Si han elegido un color, nos quedamos solo con las de ese color
  if (color) {
    camisetas = camisetas.filter(function(camiseta) {
      return camiseta.color === color;
    });
  }

  res.render('estilo', { estilo, color, colores, camisetas });
});



// Detalle de una camiseta: si no existe, respondemos con un 404
router.get('/camiseta/:id', function(req, res, next) {
  const camiseta = productos.getById(Number(req.params.id));

  if (!camiseta) {
    return next(createError(404, 'Esa camiseta no existe'));
  }

  res.render('detalle', { camiseta });
});



// Página Sobre nosotros
router.get('/sobre-nosotros', function(req, res) {
  res.render('nosotros');
});



// Formulario de login
router.get('/login', function(req, res) {
  res.render('login');
});

// Comprobamos el usuario y la contraseña
router.post('/login', function(req, res) {
  const usuario = req.body.usuario;
  const password = req.body.password;

  // Si no coinciden, volvemos a mostrar el formulario con el error
  if (usuario !== 'admin' || password !== '1234') {
    return res.status(401).render('login', { error: 'Credenciales incorrectas' });
  }

  // Si coinciden, lo guardamos en la sesión
  req.session.user = usuario;
  req.session.logged = true;
  res.redirect('/');
});


// Cerrar sesión: borramos la sesión y volvemos a inicio
router.post('/logout', function(req, res) {
  req.session.destroy(function() {
    res.redirect('/');
  });
});



// Eliminar una camiseta: solo el administrador
router.post('/camiseta/eliminar', auth, function(req, res, next) {
  const eliminada = productos.remove(Number(req.body.id));

  // Si no existía, respondemos con un 404
  if (!eliminada) {
    return next(createError(404, 'Esa camiseta no existe'));
  }

  res.redirect('/');
});

module.exports = router;