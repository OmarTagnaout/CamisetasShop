var express = require('express');
var router = express.Router();

var productos = require('../data/jsonStoreSyncCamisetas');



// Página de inicio: mostramos solo las 4 primeras camisetas que están en oferta
router.get('/', function(req, res) {
  const camisetas = productos.getAll().filter(function(camiseta) {
    return camiseta.oferta === true;
  }).slice(0, 4);

  res.render('index', { camisetas });
});

module.exports = router;