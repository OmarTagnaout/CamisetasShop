// Solo deja pasar si el administrador ha iniciado sesión
    function auth(req, res, next) {
        if (req.session.logged) {
        return next();
        }
        res.redirect('/login');
    }
    
    module.exports = auth;