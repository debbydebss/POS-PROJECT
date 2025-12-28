import React, { useState } from "react"; 
// Used to navigate between pages without reloading the browser.
import { Link } from "react-router-dom";  
import Navbar from "../component/Navbar";

// Gives each customer a unique ID to track them. Without this, data could clash.
const generateAccNo = () => {
  // Math.random() generates decimal between 0 and 1
  return Math.floor(100000 + Math.random() * 900000); // ensures the number is always 6 digits.
}; 

// ViewCustomers - react functional component
const ViewCustomers = () => {
  const [search, setSearch] = useState("");

  // useState - stores customer data in memory
  // customers - the variable that holds the list of all customers
  const [customers] = useState([
    {
      accNo: generateAccNo(),
      name: "John Doe",
      address: "123 Sample Street",
      phone: "09123456789",
      age: 22,
      dob: "2003-01-01",
      recruiter: "Jane Smith",
      ocn: "092092939",
      status: "Active",
      dateJoined: "2025-01-01",
      photo: "https://randomuser.me/api/portraits/men/1.jpg", // ✅ Added photo
      purchases: [
        { date: "2025-09-01", receipt: "R001", amount: 1000 },
        { date: "2025-09-05", receipt: "R002", amount: 1500 },
      ],
    },
    {
      accNo: generateAccNo(),
      name: "Alice Brown",
      address: "456 Example Ave",
      phone: "09987654321",
      age: 25,
      dob: "2000-05-12",
      recruiter: "Mark Lee",
      ocn: "0911222333",
      status: "Closed",
      dateJoined: "2025-02-01",
      photo: "https://randomuser.me/api/portraits/women/2.jpg", // ✅ Added photo
      purchases: [{ date: "2025-03-01", receipt: "R003", amount: 2000 }],
    },
    {
      accNo: generateAccNo(),
      name: "Shikamaru Hokage",
      address: "789 Ninja Street",
      phone: "0988776655",
      age: 27,
      dob: "1998-09-22",
      recruiter: "Naruto Uzumaki",
      ocn: "0977445566",
      status: "Active",
      dateJoined: "2025-03-05",
      photo: "https://cdn.suwalls.com/wallpapers/anime/shikamaru-nara-naruto-34622-1920x1200.jpg", // ✅ Added photo
      purchases: [{ date: "2025-08-20", receipt: "R004", amount: 3000 }],
    },
  ]);

  const filteredCustomers = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar
        pageName="Customer List"
        description="Manage and view registered customers"
        isVisible={true}
      />

      {/* Header with title + search bar */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Customer List</h2>

        {/* Search Bar */}
        <div className="relative w-64">
          {/* Search Icon */}
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"
              />
            </svg>
          </span>

          {/* Input */}
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-8 py-2 border rounded-full shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
          />

          {/* Clear Button */}
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 transition"
            >
              ✖
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto bg-white shadow-md rounded-lg">
        <table className="min-w-full border border-gray-200 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left font-semibold text-gray-700">Photo</th>
              <th className="p-3 text-left font-semibold text-gray-700">Account No</th>
              <th className="p-3 text-left font-semibold text-gray-700">Customer Name</th>
              <th className="p-3 text-center font-semibold text-gray-700">Status</th>
              <th className="p-3 text-center font-semibold text-gray-700">Date Joined</th>
              <th className="p-3 text-center font-semibold text-gray-700">Customer Info</th>
              <th className="p-3 text-center font-semibold text-gray-700">Purchase History</th>
              <th className="p-3 text-center font-semibold text-gray-700">Total Purchases</th>
            </tr>
          </thead>
          
          <tbody className="divide-y divide-gray-100"> 
            {/* 
              - divide-y divide-gray-100: Adds a subtle horizontal line between rows.
              - loops through all customers using .map() 
              - key={idx}: Helps React track elements for efficient re-rendering.
            */}
            {filteredCustomers.map((c, idx) => (
              <tr
                key={idx}
                className="hover:bg-blue-50 transition-colors duration-150"
              >
                {/* ✅ Customer Photo */}
                <td className="p-3">
                  <img
                    src={c.photo}
                    alt={c.name}
                    className="w-12 h-12 rounded-full object-cover border"
                  />
                </td>

                <td className="p-3 text-gray-700">{c.accNo}</td>
                <td className="p-3 font-medium text-gray-900">{c.name}</td>
                <td
                  className={`p-3 text-center font-semibold ${
                    c.status === "Active" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {c.status}
                </td>
                <td className="p-3 text-center text-gray-700">{c.dateJoined}</td>

                {/* Details Button */}
                <td className="p-3 text-center">
                  <Link
                    to={`/customers/customerDetails/${c.accNo}`}
                    state={c}
                    className="bg-blue-500 text-white px-4 py-1 rounded-full hover:bg-blue-600 transition"
                  >
                    View
                  </Link>
                </td>

                {/* History Button */}
                <td className="p-3 text-center">
                  <Link
                    to={`/customers/purchaseHistory/${c.accNo}`}
                    state={c}
                    className="bg-green-500 text-white px-4 py-1 rounded-full hover:bg-green-600 transition"
                  >
                    View
                  </Link>
                </td>

                {/* Total Purchases */}
                <td className="p-3 text-center text-gray-700">
                  {c.purchases.length}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default ViewCustomers;
