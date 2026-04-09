const Usuario = require('../modules/usuario');

const login = async (req, res) => {
    const { telefonoestudiante } = req.body;

    try {
        const usuario = await Usuario.findOne({ telefonoestudiante });

        if (!usuario) {
            return res.status(400).json({
                msg: 'Usuario no encontrado'
            });
        }

        if (!usuario.estado) {
            return res.status(400).json({
                msg: 'Usuario inactivo'
            });
        }

        return res.status(200).json({
            msg: 'Acceso correcto',
            usuario
        });

    } catch (error) {
        return res.status(500).json({
            msg: 'Error del servidor'
        });
    }
};

module.exports = {
    login
};