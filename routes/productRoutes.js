const express = require('express')
const router = express.Router()
const productController = require('../controllers/productController')

// Getting all products from products.json
router.get('/getProducts', productController.getProducts)

// Adds a new product using request body
router.post('/addProduct', productController.addProduct)

// Updates product description using product ID
router.put('/updateProduct/:id', productController.updateProduct)

// Deletes a product using product ID
router.delete('/deleteProduct/:id', productController.deleteProduct)

module.exports = router