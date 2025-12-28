import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "../component/Navbar";

const ViewOrders = () => {
  const location = useLocation();

  // Dummy existing orders
  const initialOrders = [
    {
      accNo: 123456,
      receiptNo: "RCPT-20250905-1234",
      purchaseDate: "2025-09-01",
      dueDate: "2025-10-07",
      totalPayment: 2000,
      status: "Pending",
      customerName: "John Doe",
      cashier: "Jane Smith",
      paymentMethod: "Cash",
      address: "123 Sample Street",
      products: [
        { name: "Shampoo", quantity: 2, price: 300 },
        { name: "Soap", quantity: 5, price: 50 },
      ],
    },
  ];

  const [orders, setOrders] = useState(initialOrders);

  // If new order is passed from AddOrders
  useEffect(() => {
    if (location.state?.newOrder) {
      setOrders((prev) => [...prev, location.state.newOrder]);
    }
  }, [location.state]);

  // Status logic
  const getStatus = (order) => {
    const today = new Date();
    const due = new Date(order.dueDate);

    if (order.status === "Paid") return "Paid";
    if (due < today) return "Overdue";
    return "Pending";
  };

  return (
    <>
      <Navbar
        pageName="Orders"
        description="View all orders"
        isVisible={true}
      />

      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">Orders List</h1>

        <div className="overflow-x-auto bg-white shadow-md rounded-lg">
          <table className="min-w-full border border-gray-200 rounded-lg">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left font-semibold text-gray-700">Accnt No</th>
                <th className="p-3 text-left font-semibold text-gray-700">Customer</th>
                <th className="p-3 text-left font-semibold text-gray-700">Receipt No</th>
                <th className="p-3 text-left font-semibold text-gray-700">Date Purchased</th>
                <th className="p-3 text-left font-semibold text-gray-700">Due Date</th>
                <th className="p-3 text-left font-semibold text-gray-700">Total Payment</th>
                <th className="p-3 text-center font-semibold text-gray-700">Receipt Detail</th>
                <th className="p-3 text-center font-semibold text-gray-700">Status</th>
                {/* New Pay column */}
                <th className="p-3 text-center font-semibold text-gray-700">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {orders.map((o, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-blue-50 transition-colors duration-150"
                >
                  <td className="p-3 text-gray-700">{o.accNo}</td>
                  <td className="p-3 text-gray-700">{o.customerName}</td>
                  <td className="p-3 text-gray-700">{o.receiptNo}</td>
                  <td className="p-3 text-gray-700">{o.purchaseDate}</td>
                  <td className="p-3 text-gray-700">{o.dueDate}</td>
                  <td className="p-3 font-medium text-gray-900">₱{o.totalPayment.toFixed(2)}</td>

                  {/* Receipt Detail button */}
                  <td className="p-3 text-center">
                    <Link
                      to={`/orders/receipt/${o.receiptNo}`}
                      state={o}
                      className="bg-blue-500 text-white px-4 py-1 rounded-full hover:bg-blue-600 transition"
                    >
                      View
                    </Link>
                  </td>

                  {/* Status */}
                  <td
                    className={`p-3 text-center font-semibold ${
                      getStatus(o) === "Paid"
                        ? "text-green-600"
                        : getStatus(o) === "Overdue"
                        ? "text-red-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {getStatus(o)}
                  </td>

                  {/* Pay button */}
                  <td className="p-3 text-center">
                    <Link
                      to={`/orders/pay/${o.receiptNo}`}
                      state={o}
                      className="bg-green-500 text-white px-4 py-1 rounded-full hover:bg-green-600 transition"
                    >
                      Pay
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default ViewOrders;
