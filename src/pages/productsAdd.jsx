import React, { useState } from "react";
import Navbar from "../component/Navbar";
import axios from "axios";
import { initialState } from "../utils/products";


const AddProducts = () => {
  const [newProduct, setNewProduct] = useState(initialState);
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState({ text: "", type: "" }); // ✅ success/error message

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.image) {
      
    }

    const newItem = { ...newProduct, id: Date.now() };
    setProducts([...products, newItem]);
    setNewProduct({ name: "", price: "", image: "" });

    
  };

  return (
    <>
      <Navbar 
        pageName="Add Product" 
        description="Manage Products" 
        isVisible={true} 
      />

      <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-gray-700">Add Product</h2>

        {/* ✅ Alert Messages */}
        {message.text && (
          <div
            className={`mb-4 p-3 rounded-lg text-sm font-medium ${
              message.type === "error"
                ? "bg-red-100 text-red-700 border border-red-300"
                : "bg-green-100 text-green-700 border border-green-300"
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="p-6 bg-gray-50 rounded-xl">
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              placeholder="Product Name"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />

            <input
              type="text"
              placeholder="Price"
              value={newProduct.price}
              onChange={(e) =>
                setNewProduct({ ...newProduct, price: e.target.value })
              }
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />

            <input
              type="text"
              placeholder="Image URL"
              value={newProduct.image}
              onChange={(e) =>
                setNewProduct({ ...newProduct, image: e.target.value })
              }
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />

            <div className="flex items-center w-full max-w-sm">
              <label
                htmlFor="fileUpload"
                className="bg-gray-600 text-white px-4 py-2 rounded-l cursor-pointer hover:bg-gray-700 transition"
              >
                Upload File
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
                className="w-32 h-32 object-cover rounded mt-2 border"
              />
            )}

            <div className="flex gap-2 mt-4">
              <button
                type="button"
                onClick={handleAddProduct}
                className="w-full bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 active:bg-green-700 transition"
              >
                Save Product
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddProducts;
