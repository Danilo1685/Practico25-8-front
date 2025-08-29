const express = require('express')
const router = express.Router()
const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} = require('../controllers/products.controller')
const verifyToken = require('../middlewares/verifyToken')
const isAdmin = require('../middlewares/isAdmin')

// Todos los usuarios logueados pueden ver productos
router.get('/', verifyToken, getProducts)
router.get('/:id', verifyToken, getProductById) // proteger también el get individual

// Solo admins pueden crear, actualizar y eliminar productos
router.post('/', verifyToken, isAdmin, createProduct)
router.put('/:id', verifyToken, isAdmin, updateProduct)
router.delete('/:id', verifyToken, isAdmin, deleteProduct)

module.exports = router
