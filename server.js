const express = require('express')
const cors = require('cors')
// Importing product routes from routes folder
const productRoutes = require('./routes/productRoutes')

const app = express()

// Enabling CORS to allow frontend
app.use(cors())

// Middleware to parse incoming JSON request bodies
app.use(express.json())

// Using product routes for all endpoints  
// Eg: /getProducts, /addProduct, /deleteProduct, /updateProduct
app.use('/', productRoutes)


const PORT = 3000

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})
