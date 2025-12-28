import React from "react";
import { useLocation } from "react-router-dom";

const ReceiptPage = () => {
  const { state } = useLocation();

  if (!state) return <p>No receipt data found.</p>;

  const { customerName, cashier, paymentMethod, products, purchaseDate, dueDate, address, receiptNo } = state;

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
      {/* Address & Header */}
      <h2 className="text-center font-bold text-xl mb-2">{address}</h2>
      <h3 className="text-center text-lg mb-6">Official Receipt</h3>

      <div className="mb-4">
        <p><strong>Receipt No:</strong> {receiptNo}</p>
        <p><strong>Customer:</strong> {customerName}</p>
        <p><strong>Cashier:</strong> {cashier}</p>
        <p><strong>Payment Method:</strong> {paymentMethod}</p>
        <p><strong>Purchase Date:</strong> {purchaseDate}</p>
        <p><strong>Due Date:</strong> {dueDate}</p>
      </div>

      {/* Table */}
      <table className="w-full border-collapse border mb-6">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Product</th>
            <th className="border p-2">Quantity</th>
            <th className="border p-2">Price</th>
            <th className="border p-2">Total</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p, i) => (
            <tr key={i}>
              <td className="border p-2">{p.name}</td>
              <td className="border p-2">{p.quantity}</td>
              <td className="border p-2">₱{p.price.toFixed(2)}</td>
              <td className="border p-2">₱{(p.quantity * p.price).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Print Button */}
      <div className="flex justify-center">
        <button
          onClick={() => window.print()}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Print Receipt
        </button>
      </div>
    </div>
  );
};

export default ReceiptPage;
