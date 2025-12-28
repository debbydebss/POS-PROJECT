import React from "react";
import { useLocation, Link } from "react-router-dom";

const CustomerDetails = () => {
  const { state } = useLocation();

  // ✅ Handle missing state gracefully
  if (!state) {
    return (
      <div className="p-6">
        <div className="bg-red-100 text-red-600 p-4 rounded-md shadow">
          ❌ No customer data found.
        </div>
        <Link
          to="/customers/viewCustomers"
          className="text-blue-600 hover:text-blue-800 underline mt-4 inline-block"
        >
          ⬅ Back to Customers
        </Link>
      </div>
    );
  }

  // ✅ Destructure all fields from state
  const {
    accNo,
    name,
    address,
    phone,
    age,
    dob,
    recruiter,
    ocn,
    status,
    dateJoined,
  } = state;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">
        Customer Details
      </h1>

      {/* ✅ Customer Info */}
      <div className="bg-white border border-gray-200 p-6 rounded-lg shadow-md space-y-2">
        <p>
          <strong className="text-gray-700">Account No:</strong> {accNo}
        </p>
        <p>
          <strong className="text-gray-700">Name:</strong> {name}
        </p>
        <p>
          <strong className="text-gray-700">Address:</strong> {address}
        </p>
        <p>
          <strong className="text-gray-700">Phone No:</strong> {phone}
        </p>
        <p>
          <strong className="text-gray-700">Other Contact No:</strong> {ocn}
        </p>
        <p>
          <strong className="text-gray-700">Age:</strong> {age}
        </p>
        <p>
          <strong className="text-gray-700">Date of Birth:</strong> {dob}
        </p>
        <p>
          <strong className="text-gray-700">Recruiter:</strong> {recruiter}
        </p>
        <p>
          <strong className="text-gray-700">Account Status:</strong>{" "}
          <span
            className={`font-semibold ${
              status === "Active" ? "text-green-600" : "text-red-600"
            }`}
          >
            {status}
          </span>
        </p>
        <p>
          <strong className="text-gray-700">Date Joined:</strong> {dateJoined}
        </p>
      </div>



      {/* ✅ Back Button */}
      <Link
        to="/customers/viewCustomers"
        className="text-blue-600 hover:text-blue-800 underline mt-6 inline-block"
      >
        ⬅ Back to Customers
      </Link>
    </div>
  );
};

export default CustomerDetails;
