# CamisetasShop

Tienda web de camisetas hecha con Express y EJS. El catálogo se lee de un archivo JSON, sin base de datos.

**Autor:** Omar Tagnaout Serrano · 2º · Desarrollo de Aplicaciones Web · 2026

## Instalación

Hace falta tener Node.js instalado.

```bash
git clone https://github.com/OmarTagnaout/CamisetasShop.git
cd CamisetasShop
npm install
npm start
```

La web se abre en http://localhost:3000. Las fotos se cargan de picsum.photos, así que hace falta conexión a internet.

Enlace desplegado en Render: https://camisetasshop-cqjv.onrender.com

## Acceso de administrador

| Usuario | Contraseña |
|---|---|
| `admin` | `1234` |

## Funcionalidades

**Visitante**

- Ver 4 camisetas en oferta en la página de inicio.
- Ver las camisetas de cada estilo y filtrarlas por color.
- Ver la ficha de una camiseta, con su descripción y una galería de fotos.
- Ir desde la ficha al listado de su estilo.
- Consultar la página Sobre nosotros.
- Ver una página de error, con un enlace a inicio, si algo no existe.

**Administrador**

- Iniciar y cerrar sesión, con un aviso si los datos no son correctos.
- Eliminar una camiseta desde su ficha.

## Rutas

| Método | Ruta | Qué hace |
|---|---|---|
| GET | `/` | Camisetas en oferta |
| GET | `/estilo/:estilo` | Camisetas de un estilo. Filtro opcional: `?color=negro` |
| GET | `/camiseta/:id` | Ficha de una camiseta |
| GET | `/sobre-nosotros` | Información de la tienda |
| GET | `/login` | Formulario de acceso |
| POST | `/login` | Comprueba los datos e inicia la sesión |
| POST | `/logout` | Cierra la sesión |
| POST | `/camiseta/eliminar` | Elimina una camiseta (solo administrador) |

La ruta de eliminar está protegida en el servidor con `middleware/auth.js`: sin sesión de administrador, redirige a `/login`.

Al eliminar una camiseta se borra de `data/productos.json`. Para recuperar el catálogo original:

```bash
git checkout -- data/productos.json
```

## Estructura

```
app.js          Configuración de Express, sesión y errores
routes/         Rutas de la aplicación
middleware/     auth.js, que protege las rutas privadas
views/          Plantillas EJS
  partials/     header, footer y card
public/
  stylesheets/  CSS, un archivo por componente
  javascripts/  JavaScript del navegador
data/           Catálogo en JSON y módulo de datos
```

## Tecnologías

- Node.js, Express y express-session
- EJS con partials
- HTML5 y CSS3 propio (Grid, variables y anidado), con diseño mobile first
- JavaScript sin librerías