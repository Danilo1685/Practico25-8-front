const express = require('express');
const router = express.Router();
const { 
    getUsuarios,
    getUsuarioById,
    createUsuario,
    updateUsuario,
    deleteUsuario,
    changesRoluser  // <-- importamos la función para cambiar rol
} = require('../controllers/users.controller');

const verifyToken = require('../middlewares/verifyToken');
const isAdmin = require('../middlewares/isAdmin');

router.get('/', verifyToken, getUsuarios);
router.get('/:id', verifyToken, getUsuarioById);
router.post('/', verifyToken, isAdmin, createUsuario);
router.put('/:id', verifyToken, isAdmin, updateUsuario);
router.delete('/:id', verifyToken, isAdmin, deleteUsuario);

// ✅ Ruta para cambiar rol de usuario (solo admin)
router.put('/:id/rol', verifyToken, isAdmin, changesRoluser);

module.exports = router;
