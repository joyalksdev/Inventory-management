const viewBtn = document.getElementById("viewBtn");
const addBtn = document.getElementById("addBtn");
const deleteBtn = document.getElementById("deleteBtn");
const updateBtn = document.getElementById("updateBtn");
const contentBox = document.getElementById("contentBox");

// Fetch and display all products
viewBtn.addEventListener("click", async ()=>{
    const response = await fetch("http://localhost:3000/getProducts")
    const products = await response.json()

    contentBox.innerHTML = "";
    contentBox.classList.add('grid-cols-2')


    products.forEach(product => {
    
        const card = document.createElement("div")
    
        card.className = "bg-slate-800 p-3 rounded-lg"
    
        card.innerHTML = `
        <h3 class="text-lg font-semibold">${product.productName}</h3>
        <p class="text-sm text-gray-300">${product.description}</p>
        <p class="text-xs mt-1">ID: ${product.productId}</p>
        <p class="text-xs ${product.stock ? "text-green-400" : "text-red-400"}">
            ${product.stock ? "In Stock" : "Out of Stock"}
        </p>`;
    
        contentBox.appendChild(card)

    
        
    });
   
})

// Render add product form dynamically
addBtn.addEventListener("click", () => {

    contentBox.classList.remove('grid-cols-2')
    contentBox.innerHTML = `
        <div class="bg-slate-800 p-5 rounded-lg flex flex-col gap-3">

            <input id="pid" placeholder="Product ID" class="p-2 bg-slate-900 rounded"/>
            <input id="pname" placeholder="Product Name" class="p-2 bg-slate-900 rounded"/>
            <input id="pdesc" placeholder="Description" class="p-2 bg-slate-900 rounded"/>

            <select id="pstock" class="p-2 bg-slate-900 rounded">
                <option value="true">In Stock</option>
                <option value="false">Out Of Stock</option>
            </select>

            <button id="submitAdd" class="bg-sky-600 p-2 rounded mt-2">
                Add Product
            </button>

        </div>
    `;

    const submitBtn = document.getElementById("submitAdd");

    submitBtn.addEventListener("click", async () => {

        const newProduct = {
            productId: Number(document.getElementById("pid").value),
            productName: document.getElementById("pname").value,
            description: document.getElementById("pdesc").value,
            stock: document.getElementById("pstock").value === "true"
        };

        await fetch("http://localhost:3000/addProduct", {
            method: "POST",
            headers: { "Content-Type": "application/json" }, 
            body: JSON.stringify(newProduct)
        });

        alert("Product Added Successfully");
        

        viewBtn.click();
    });

});

// Send delete request to backend
deleteBtn.addEventListener("click", () => {
    contentBox.classList.remove('grid-cols-2')
    contentBox.innerHTML = `
        <div class="bg-slate-800 p-6 rounded-xl shadow-lg w-full max-w-xl">

            <h3 class="text-xl font-bold mb-4 text-red-400">Delete Product</h3>
            <div class="flex flex-col gap-3">

                <label class="text-sm text-gray-400">Enter Product ID</label>

                <input id="deleteId" type="number"
                    class="p-2 bg-slate-900 rounded border border-slate-700 focus:outline-none focus:border-red-500"/>

                <button id="submitDelete"
                    class="bg-red-600 hover:bg-red-700 transition p-2 rounded-lg font-semibold mt-3">
                    Delete Product
                </button>

            </div>

        </div>
    `;
    const submitDelete = document.getElementById("submitDelete");

    submitDelete.addEventListener("click", async () =>{
        const id = document.getElementById('deleteId').value

        try {
        await fetch(`http://localhost:3000/deleteProduct/${id}`, {
            method: "DELETE"
        });

        alert("Product Deleted Successfully");
        viewBtn.click();

    } catch (error) {
        alert("Something went wrong");
    }})
})



// Update product description using PUT request
  updateBtn.addEventListener("click", () => {

    contentBox.classList.remove('grid-cols-2')

    contentBox.innerHTML = `
        <div class="bg-slate-800 p-6 rounded-xl shadow-lg w-full max-w-xl">

            <h3 class="text-xl font-bold mb-4 text-amber-400">Update Product</h3>

            <div class="flex flex-col gap-3">

                <label class="text-sm text-gray-400">Enter Product ID</label>
                <input id="updateId" type="number"
                    class="p-2 bg-slate-900 rounded border border-slate-700"/>

                <label class="text-sm text-gray-400">New Description</label>
                <input id="updateDesc"
                    class="p-2 bg-slate-900 rounded border border-slate-700"/>

                <button id="submitUpdate"
                    class="bg-amber-600 hover:bg-amber-700 transition p-2 rounded-lg font-semibold mt-3">
                    Update Product
                </button>

            </div>

        </div>
    `;

    const submitUpdate = document.getElementById("submitUpdate");

    submitUpdate.addEventListener("click", async () => {

        const id = document.getElementById("updateId").value;
        const desc = document.getElementById("updateDesc").value;

        try {

            await fetch(`http://localhost:3000/updateProduct/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ description: desc })
            });

            alert("Product Updated Successfully");
            viewBtn.click();

        } catch (error) {
            alert("Something went wrong");
        }

    });

});
