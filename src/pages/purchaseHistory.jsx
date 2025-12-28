import React, { useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import Navbar from "../component/Navbar";

const PurchaseHistory = () => {
  const { state } = useLocation();
  const { accNo, name, purchases, photo } = state;
  const navigate = useNavigate();

  // Add one month to purchase date (due date)
  const addOneMonth = (dateStr) => {
    const d = new Date(dateStr);
    d.setMonth(d.getMonth() + 1);
    return d.toISOString().split("T")[0];
  };

  // Local state to track if a receipt is created
  const [receipts, setReceipts] = useState({});

  // Handle Pay -> navigate to receipt creation
  const handlePay = (purchaseId, purchase) => {
    navigate("/createReceipt", {
      state: { purchase, onReceiptCreated: () => markAsPaid(purchaseId) },
    });
  };

  // Mark as paid (changes button and updates status)
  const markAsPaid = (purchaseId) => {
    setReceipts((prev) => ({ ...prev, [purchaseId]: true }));
  };

  // Determine status based on due date + receipt state
  const getStatus = (dueDate, purchaseId) => {
    const today = new Date();
    const due = new Date(dueDate);

    if (receipts[purchaseId]) {
      return { label: "Paid", color: "bg-blue-100 text-blue-700" };
    } else if (due < today) {
      return { label: "Overdue", color: "bg-red-100 text-red-700" };
    } else if (due.toDateString() === today.toDateString()) {
      return { label: "Pending", color: "bg-gray-200 text-gray-700" };
    } else {
      return { label: "Pending", color: "bg-gray-200 text-gray-700" };
    }
  };

  // Sort purchases descending by due date
  const sortedPurchases =
    purchases && purchases.length > 0
      ? [...purchases].sort(
          (a, b) => new Date(addOneMonth(b.date)) - new Date(addOneMonth(a.date))
        )
      : [];

  return (
    <>
      <Navbar
        pageName="Customer List"
        description="Manage and view registered customers"
        isVisible={true}
      />
      <div className="min-h-screen p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header with customer image and details */}
          <div className="flex items-center bg-white shadow rounded-lg p-6 mb-6">
            <img
              src={photo}
              alt={name}
              className="w-24 h-24 rounded-lg object-cover mr-6 border border-gray-200"
            />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{name}</h1>
              <p className="text-gray-600">Account No: {accNo}</p>
            </div>
          </div>

          {/* Purchase History Section */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Purchase History
            </h2>
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-gray-300 text-gray-800">
                    <th className="p-3 text-left text-sm font-semibold">
                      Purchase Date
                    </th>
                    <th className="p-3 text-left text-sm font-semibold">
                      Due Date
                    </th>
                    <th className="p-3 text-left text-sm font-semibold">
                      Total Amount
                    </th>
                    <th className="p-3 text-left text-sm font-semibold">
                      Status
                    </th>
                    <th className="p-3 text-left text-sm font-semibold">
                      Order Receipt
                    </th>
                    <th className="p-3 text-left text-sm font-semibold">
                      Payment Receipt
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sortedPurchases.length > 0 ? (
                    sortedPurchases.map((p, idx) => {
                      const dueDate = addOneMonth(p.date);
                      const status = getStatus(dueDate, p.id || idx);
                      const isPaid = receipts[p.id || idx];

                      return (
                        <tr
                          key={idx}
                          className={`${
                            idx % 2 === 0 ? "bg-gray-50" : "bg-white"
                          } hover:bg-gray-100 transition`}
                        >
                          <td className="p-3 border-b border-gray-300 text-gray-700">
                            {p.date}
                          </td>
                          <td className="p-3 border-b border-gray-300 text-gray-700">
                            {dueDate}
                          </td>
                          <td className="p-3 border-b border-gray-300 font-medium text-green-600">
                            ${p.total}
                          </td>
                          <td className="p-3 border-b border-gray-300">
                            <span
                              className={`px-3 py-1 text-sm font-medium rounded-full ${status.color}`}
                            >
                              {status.label}
                            </span>
                          </td>
                          <td className="p-3 border-b border-gray-300">
                            <button
                              onClick={() =>
                                navigate("/orders/viewOrders", {
                                  state: { purchase: p },
                                })
                              }
                              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                            >
                              Details
                            </button>
                          </td>
                          <td className="p-3 border-b border-gray-300">
                            {!isPaid ? (
                              <button
                                onClick={() => handlePay(p.id || idx, p)}
                                className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition"
                              >
                                Pay
                              </button>
                            ) : (
                              <button
                                onClick={() =>
                                  navigate("/products/addProducts", { state: { purchase: p } })
                                }
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                              >
                                View
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td
                        colSpan="6"
                        className="p-4 text-center text-gray-500 italic"
                      >
                        No purchase history available.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Back Button */}
            <div className="mt-6">
              <Link
                to="/customers/viewCustomers"
                className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
              >
                ← Back to Customers
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PurchaseHistory;
