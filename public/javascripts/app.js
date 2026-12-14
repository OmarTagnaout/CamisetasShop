// Galería de la ficha: al pulsar una miniatura, cambiamos la foto principal
const fotoPrincipal = document.querySelector('.detalle__principal');
const miniaturas = document.querySelectorAll('.miniatura');

miniaturas.forEach((miniatura) => {
  miniatura.addEventListener('click', () => {
    // Ponemos en la foto principal la imagen de la miniatura pulsada
    fotoPrincipal.src = miniatura.querySelector('img').src;

    // Quitamos la marca a todas y se la ponemos solo a la pulsada
    miniaturas.forEach((otra) => otra.classList.remove('miniatura--activa'));
    miniatura.classList.add('miniatura--activa');
  });



  // Pedimos confirmación antes de eliminar la camiseta
const formEliminar = document.querySelector('.eliminar');

// Usamos ?. porque el formulario solo existe si es administrador
formEliminar?.addEventListener('submit', (evento) => {
  if (!confirm('¿Seguro que quieres eliminar esta camiseta?')) {
    evento.preventDefault();
  }
});
});