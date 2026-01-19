import axios from "axios";

export const initialState = {
  name: "",
  price: "",
  image: ""
};

export async function addProduct(newProduct, products, setProducts, setNewProduct) {
  if (!newProduct.pname || !newProduct.price || !newProduct.image) {
    return { text: "Please fill in all fields before saving.", type: "error" };
  }

  const newItem = { ...newProduct, id: Date.now() };

  // Update UI immediately (optimistic update)
  setProducts([...products, newItem]);

  try {
    const res = await axios.post(import.meta.env.VITE_SERVER_URL + "/api/product/addProducts", newProduct);

    // Reset input fields
    setNewProduct({ pname: "", price: "", image: "" });

    return { text: "✅ Product added successfully!", type: "success", data: res.data };
  } catch (err) {
    return { text: "❌ Failed to add product.", type: "error", error: err };
  }
}
