import React, { useState, useRef } from "react";
import Navbar from "../component/Navbar";
import { useNavigate } from "react-router-dom";

const SalesTransaction = () => {
  const navigate = useNavigate();
  const [customer, setCustomer] = useState("");
  const [cashier, setCashier] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [products, setProducts] = useState([]);
  const [purchaseDate, setPurchaseDate] = useState(null);
  const [dueDate, setDueDate] = useState(null);
  const [receiptNo, setReceiptNo] = useState("");

  const [newProduct, setNewProduct] = useState({
    name: "",
    quantity: "",
    price: "",
    discount: "20",
  });

  const printRef = useRef();

  // Helper: calculate due date
  const calculateDueDate = (date) => {
    const d = new Date(date);
    d.setMonth(d.getMonth() + 1);
    d.setDate(d.getDate() + 6);
    return d;
  };

  // Generate unique receipt number
  const generateReceiptNo = () => {
    const today = new Date();
    const dateStr = today.toISOString().slice(0, 10).replace(/-/g, ""); // YYYYMMDD
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `RCPT-${dateStr}-${rand}`;
  };

  // Add Product to Table
  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.quantity || !newProduct.price) {
      alert("Please fill all product fields!");
      return;
    }

    if (!purchaseDate) {
      const now = new Date();
      setPurchaseDate(now);
      setDueDate(calculateDueDate(now));
      setReceiptNo(generateReceiptNo()); // generate receipt only once
    }

    const totalAmount = newProduct.quantity * newProduct.price;
    const discountRate = parseFloat(newProduct.discount) / 100;
    const discountValue = totalAmount * discountRate;
    const discountedTotal = totalAmount - discountValue;

    const productWithCalc = {
      ...newProduct,
      totalAmount,
      discountValue,
      discountedTotal,
    };

    setProducts([...products, productWithCalc]);
    setNewProduct({ name: "", quantity: "", price: "", discount: "20" });
  };

  // Save Transaction
  const handleSave = () => {
    if (!customer || !cashier || products.length === 0) {
      alert("Please complete all fields before saving!");
      return;
    }

    const totalPayment = products.reduce((sum, p) => sum + p.discountedTotal, 0);

    // Build order object
    const newOrder = {
      accNo: Math.floor(100000 + Math.random() * 900000), // dummy accNo
      receiptNo,
      purchaseDate: purchaseDate.toLocaleDateString(),
      dueDate: dueDate.toLocaleDateString(),
      totalPayment,
      status: "Pending",
      customerName: customer,
      cashier,
      paymentMethod,
      address: "Poblacion, Aurora, Zamboanga del Sur", // dummy address
      products,
    };

    alert("Transaction saved successfully!");
    
    // Navigate to ViewOrders and pass order
    navigate("/orders", { state: { newOrder } });
  };

  // Print Receipt Only
  const handlePrint = () => {
    const printContents = printRef.current.innerHTML;
    const originalContents = document.body.innerHTML;

    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    
  };

  return (
    <>
      <Navbar
        pageName="Add Orders"
        description="Manage Orders"
        isVisible={true}
      />

      <div className="max-w-5xl mx-auto p-6 bg-white shadow-lg rounded-2xl">
        <h1 className="text-3xl font-bold mb-6 text-center text-indigo-600">
          Sales Transaction
        </h1>

        {/* Dates + Receipt No (on form side) */}
        {purchaseDate && (
          <div className="flex justify-between mb-4 text-gray-700 font-medium">
            <p>
              Receipt No:{" "}
              <span className="font-semibold text-indigo-600">{receiptNo}</span>
            </p>
            <p>
              Purchase Date:{" "}
              <span className="font-semibold text-black">
                {purchaseDate.toLocaleDateString()}
              </span>
            </p>
            <p>
              Due Date:{" "}
              <span className="font-semibold text-red-600">
                {dueDate.toLocaleDateString()}
              </span>
            </p>
          </div>
        )}

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div>
            <label className="block font-semibold mb-2">Customer</label>
            <select
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              className="w-full border rounded-lg p-2"
            >
              <option value="">Select Customer</option>
              <option value="John Doe">John Doe</option>
              <option value="Jane Smith">Jane Smith</option>
              <option value="Michael Johnson">Michael Johnson</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2">Cashier</label>
            <input
              type="text"
              placeholder="Enter cashier name"
              value={cashier}
              onChange={(e) => setCashier(e.target.value)}
              className="w-full border rounded-lg p-2"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2">Payment Method</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full border rounded-lg p-2"
            >
              <option value="Cash">Cash</option>
              <option value="Borrowed">Borrowed</option>
            </select>
          </div>
        </div>

        {/* Add Product Section */}
        <div className="bg-gray-100 p-4 rounded-xl mb-6">
          <h2 className="text-lg font-semibold mb-4">Add Product</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <input
              type="text"
              placeholder="Product Name"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
              className="border p-2 rounded-lg"
            />
            <input
              type="number"
              placeholder="Quantity"
              value={newProduct.quantity}
              onChange={(e) =>
                setNewProduct({ ...newProduct, quantity: e.target.value })
              }
              className="border p-2 rounded-lg"
            />
            <input
              type="number"
              placeholder="Price"
              value={newProduct.price}
              onChange={(e) =>
                setNewProduct({ ...newProduct, price: e.target.value })
              }
              className="border p-2 rounded-lg"
            />
            <select
              value={newProduct.discount}
              onChange={(e) =>
                setNewProduct({ ...newProduct, discount: e.target.value })
              }
              className="border p-2 rounded-lg"
            >
              <option value="20">20% Off</option>
              <option value="25">25% Off</option>
            </select>
            <button
              onClick={handleAddProduct}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Add
            </button>
          </div>
        </div>

        {/* Receipt Section (for printing) */}
        <div ref={printRef}>
          {products.length > 0 && (
            <div className="overflow-x-auto mb-6">
              <h2 className="text-xl font-bold text-center">Personal Collection Direct Selling Inc.</h2>
              <h3 className="text-sm text-center">Poblacion, Aurora, Zamboanga del Sur</h3>
              <h3 className="text-sm text-center">Purok Imelda, Waling-Waling St.</h3>
              <h3 className="text-sm text-center">GLE Romelyn R. Oliveros</h3>
              <p className="text-gray-600 mb-1">
                Receipt No:{" "}
                <span className="font-semibold text-indigo-600">
                  {receiptNo}
                </span>
              </p>
              <p className="text-gray-600 mb-1">
                Purchase Date:{" "}
                <span className="font-semibold">
                  {purchaseDate?.toLocaleDateString()}
                </span>
              </p>
              <p className="text-gray-600 mb-1">
                Due Date:{" "}
                <span className="font-semibold text-red-600">
                  {dueDate?.toLocaleDateString()}
                </span>
              </p>
              <p className="text-gray-600 mb-2">
                Customer: <span className="font-semibold">{customer}</span>
              </p>
              <p className="text-gray-600 mb-4">
                Cashier: <span className="font-semibold">{cashier}</span> |{" "}
                Payment:{" "}
                <span className="font-semibold">{paymentMethod}</span>
              </p>

              <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
                <thead className="bg-indigo-600 text-white">
                  <tr>
                    <th className="p-3 text-left">Product</th>
                    <th className="p-3 text-left">Quantity</th>
                    <th className="p-3 text-left">Reg. Price</th>
                    <th className="p-3 text-left">Total Amount</th>
                    <th className="p-3 text-left">Discount</th>
                    <th className="p-3 text-left">Disc. Value</th>
                    <th className="p-3 text-left">Total Disc. Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p, i) => (
                    <tr key={i} className="border-b">
                      <td className="p-3">{p.name}</td>
                      <td className="p-3">{p.quantity}</td>
                      <td className="p-3">₱{p.price}</td>
                      <td className="p-3">₱{p.totalAmount}</td>
                      <td className="p-3">{p.discount}%</td>
                      <td className="p-3">₱{p.discountValue.toFixed(2)}</td>
                      <td className="p-3 font-semibold text-green-600">
                        ₱{p.discountedTotal.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-4">
          <button
            onClick={handleSave}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
          >
            Save
          </button>
          <button
            onClick={handlePrint}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Print
          </button>
        </div>
      </div>
    </>
  );
};

export default SalesTransaction;
