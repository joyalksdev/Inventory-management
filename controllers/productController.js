const fs = require('fs')

// Fetch and return all products from products.json
exports.getProducts = (req, res) => {
    

  fs.readFile("products.json", "utf-8", (err, data) => {
    if (err) {
      return res.send("Error reading file");
    } else {
        // Convert file data to JSON and send as response
      res.json(JSON.parse(data))
    }
  })

}


// Add a new product received from request body into products.json
exports.addProduct = (req,res) =>{
    const newProduct = req.body

     fs.readFile("products.json", "utf-8", (err, fileData) => {
    if (err) {
      return res.send("Error reading file");
    } else {
      // Convert file data to array
      const products = JSON.parse(fileData)
      // Add new product to array
      products.push(newProduct)
      
      // Save updated product list back to file
      fs.writeFile("products.json", JSON.stringify(products, null, 2),
    (err)=>{
        if(err){
            return res.send("Error writing file")
        }
        res.send("Product added")
    })
    }
  })}


  // Delete a product using product ID from request params
  exports.deleteProduct = (req,res) =>{

    const productId = Number(req.params.id)

    fs.readFile("products.json","utf-8", (err, fileData)=>{
        if(err){
            return res.send("Error reading file")
        }
        const products = JSON.parse(fileData)
         // Remove product whose ID matches
        const updateProducts = products.filter(
            product => product.productId !== productId
        )
         // Save updated list after deletion
        fs.writeFile("products.json", JSON.stringify(updateProducts, null, 2),
        (err)=>{
            if(err){
                return res.send("Error writing file")
            }

            res.send("Product deleted")
        }
    )
    })


  }
  // Update product description using product ID
  exports.updateProduct = (req,res) => {

      const productId = Number(req.params.id)
      const newDescription = req.body.description
    
      fs.readFile("products.json", "utf-8", (err,fileData)=>{
        if(err){
            return res.send("Error reading file")
        }
        const products = JSON.parse(fileData)

        // Find product that needs to be updated
        const product = products.find(p => p.productId === productId)

        if(!product){
            return res.send("Product not found")
        }

        // Update description
        product.description = newDescription

        // Save updated product list back to file
        fs.writeFile(
            "products.json",
            JSON.stringify(products, null, 2),
            (err)=>{

                if(err){
                    return res.send("Error writing file")
                }

                res.send("Product updated successfully")
            }
        )

    })
  }
