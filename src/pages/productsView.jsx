import React, { useEffect, useState } from "react";
import Navbar from "../component/Navbar";
import { MoreVertical, Edit, Trash2, Plus } from "lucide-react"; // three dots, pencil icon, trash icon, plus icon.
// lucide - an icon library which is a collection of small images.
import axios from "axios";
import { initialState } from "../utils/products";

const ProductList = () => {
  const [products, setProducts] = useState([])
  /* 
  products - the current value stored in memory / like a box that holds the current list of products.
  setProducts - the function to call to change the value / key to ope the box and change its contents.
  useState([...]) - initialized products with the starting value (array of products).
                  - the tool that React gives to create the box.
                  - a special container where we can store some data that can change later on.

   */

  useEffect(() => {
    //immediately invoked function ()() first bracket is for function definition and another () bracket is for immediately calling it
    (async () => {
      const res = await axios.get("http://localhost:3000/api/product/getProducts")
      setProducts(res.data)
    })()
  }, [])

  const [showActions, setShowActions] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [newProduct, setNewProduct] = useState(initialState);
  const [isAdding, setIsAdding] = useState(false);

  /*
  showActions - keeps track of which product’s action menu (three dots) is open.
              - which item in the basket has its options menu open (like “Edit” or “Delete”).
  editingId - keeps track of which product is currently being edited.
            - which item is currently editing.
  newProduct -  stores the data for a new product which is about to be add.
             - the new item you are filling out on a form before putting it in the basket.
  isAdding - tells whether the "Add Product" form is visible or hidden.
           - whether the Add Item form is open or closed.
  */

  // Add product

  // Delete product
  const handleDelete = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  // Edit product
  const handleEditChange = (id, field, value) => {
    /*
        id - unique id of the product to edit.
        field - which property of the product you want to change ("name", "price", or "image").
        value - the new value you want to set for that property.
    */
    setProducts(
      products.map((p) => // .map() to go through all products
        p.id === id ? { ...p, [field]: value } : p
        // if the product id is === to the id of a product then do the first condition (true)
      )
    );
  };

  return (
    <>
      <Navbar
        pageName="Product List"
        description="Manage and view available products"
        isVisible={true}
      />

      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Products</h1>
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
          >
            <Plus size={18} /> Add Product
          </button>
        </div>

        {/* Add Product Form */}
        {isAdding && (
          <div className="bg-white p-4 rounded-lg shadow mb-6">
            <h2 className="text-lg font-semibold mb-4">Add New Product</h2>
            <div className="flex flex-col gap-2">
              <input
                type="text"
                placeholder="Product Name"
                value={newProduct.pname}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, pname: e.target.value })
                }
                className="border p-2 rounded"
              />
              <input
                type="text"
                placeholder="Price"
                value={newProduct.price}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, price: e.target.value })
                }
                className="border p-2 rounded"
              />
              {/* Image URL Input */}
              <input
                type="text"
                placeholder="Image URL"
                value={newProduct.image}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, image: e.target.value })
                }
                className="border p-2 rounded"
              />

              {/* File Upload Input */}
              <div className="flex items-center w-full max-w-sm">
                <label
                  htmlFor="fileUpload"
                  className="bg-gray-600 text-white px-4 py-2 rounded-l cursor-pointer hover:bg-gray-700 transition"
                >
                  Upload file
                </label>
                <div className="flex-1 bg-gray-100 px-4 py-2 rounded-r text-gray-500 text-sm">
                  {newProduct.image ? "File selected ✅" : "No file selected"}
                </div>
                <input
                  id="fileUpload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file) {
                      const imageUrl = URL.createObjectURL(file);
                      setNewProduct({ ...newProduct, image: imageUrl });
                    }
                  }}
                />
              </div>

              {/* Image Preview */}
              {newProduct.image && (
                <img
                  src={newProduct.image}
                  alt="Preview"
                  className="w-32 h-32 object-cover rounded mt-2"
                />
              )}

              <div className="flex gap-2 mt-2">
                <button
                  onClick={()=>{
                    const result = handleAddProduct(newProduct);
                    
                  }}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Save
                </button>
                <button
                  onClick={() => setIsAdding(false)}
                  className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col items-center relative"
            >
              <img
                src={product.image}
                alt={product.pname}
                className="w-32 h-32 object-cover rounded-md mb-4"
              />

              {editingId === product.id ? (
                <>
                  <input
                    type="text"
                    value={product.pname}
                    onChange={(e) =>
                      handleEditChange(product.id, "name", e.target.value)
                    }
                    className="border p-1 rounded mb-2 w-full"
                  />
                  <input
                    type="text"
                    value={product.price}
                    onChange={(e) =>
                      handleEditChange(product.id, "price", e.target.value)
                    }
                    className="border p-1 rounded mb-2 w-full"
                  />
                  <input
                    type="text"
                    value={product.image}
                    onChange={(e) =>
                      handleEditChange(product.id, "image", e.target.value)
                    }
                    className="border p-1 rounded mb-2 w-full"
                  />
                  {/* File Upload for Editing */}
                  <div className="flex items-center w-full max-w-sm mb-2">
                    <label
                      htmlFor={`fileEdit-${product.id}`}
                      className="bg-gray-600 text-white px-3 py-1 rounded-l cursor-pointer hover:bg-gray-700 transition text-sm"
                    >
                      Upload file
                    </label>
                    <div className="flex-1 bg-gray-100 px-3 py-1 rounded-r text-gray-500 text-xs">
                      {product.image ? "File selected ✅" : "No file selected"}
                    </div>
                    <input
                      id={`fileEdit-${product.id}`}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          const imageUrl = URL.createObjectURL(file);
                          handleEditChange(product.id, "image", imageUrl);
                        }
                      }}
                    />
                  </div>


                  <button
                    onClick={() => setEditingId(null)}
                    className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                  >
                    Done
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-lg font-semibold">{product.pname}</h2>
                  <p className="text-gray-600">{product.price}</p>
                </>
              )}

              {/* Three Dots */}
              <div className="absolute top-2 right-2">
                <button
                  onClick={() =>
                    setShowActions(showActions === product.id ? null : product.id)
                  }
                  className="p-2 hover:bg-gray-200 rounded-full"
                >
                  <MoreVertical size={20} />
                </button>
                {showActions === product.id && (
                  <div className="absolute right-0 mt-2 bg-white border rounded shadow p-2 flex flex-col gap-2">
                    <button
                      onClick={() => setEditingId(product.id)}
                      className="flex items-center gap-2 hover:bg-gray-100 px-2 py-1 rounded"
                    >
                      <Edit size={16} /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="flex items-center gap-2 hover:bg-gray-100 px-2 py-1 rounded text-red-600"
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </>
  );
};

export default ProductList;
