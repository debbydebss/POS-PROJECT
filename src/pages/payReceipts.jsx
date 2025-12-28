import { useState, useRef } from "react"; // ✅ add useRef
import Navbar from "../component/Navbar";

const Payreceipts = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    amountWords: "",
    totalAmount: "",
    paymentStatus: "",
  });

  // ✅ create ref
  const printRef = useRef();

  const generateReceiptNo = () => {
    const today = new Date();
    const dateStr = today.toISOString().slice(0, 10).replace(/-/g, ""); // YYYYMMDD
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `RCPT-${dateStr}-${rand}`;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Print Receipt Only
  const handlePrint = (e) => {
    e.preventDefault(); // ✅ prevent form submit reload
    const printContents = printRef.current.innerHTML;
    const originalContents = document.body.innerHTML;

    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
  };

  return (
    <>
      <Navbar
        pageName="Customer List"
        description="Manage Payment Receipts"
        isVisible={true}
      />

      {/* ✅ attach ref here */}
      <div
        ref={printRef}
        className="max-w-lg mx-auto mt-6 p-6 border rounded-lg shadow bg-white text-black print:border-0 print:shadow-none"
      >
        {/* Receipt Header */}
        <div className="mb-4 text-center">
          <h2 className="text-xl font-bold">
            Personal Collection Direct Selling Inc.
          </h2>
          <h3 className="text-sm">Poblacion, Aurora, Zamboanga del Sur</h3>
          <h3 className="text-sm">Purok Imelda, Waling-Waling St.</h3>
          <h3 className="text-sm font-medium">GLE Romelyn R. Oliveros</h3>
        </div>

        {/* Receipt Number + Date */}
        <div className="flex justify-between mb-4">
          <p><strong>Receipt No:</strong> {generateReceiptNo()}</p>
          <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
        </div>

        {/* Receipt Form */}
        <form onSubmit={handlePrint} className="space-y-3">
          <div>
            <label className="block font-medium">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter full name"
              className="w-full border p-2 rounded-lg"
            />
          </div>

          <div>
            <label className="block font-medium">Amount in Words</label>
            <input
              type="text"
              name="amountWords"
              value={formData.amountWords}
              onChange={handleChange}
              placeholder="e.g. One Thousand Pesos Only"
              className="w-full border p-2 rounded-lg"
            />
          </div>

          <div>
            <label className="block font-medium">Total Amount</label>
            <input
              type="text"
              name="totalAmount"
              value={formData.totalAmount}
              onChange={handleChange}
              placeholder="₱ 0.00"
              className="w-full border p-2 rounded-lg"
            />
          </div>

          <div>
            <label className="block font-medium">Payment Status</label>
            <select
              name="paymentStatus"
              value={formData.paymentStatus}
              onChange={handleChange}
              className="w-full border p-2 rounded-lg"
            >
              <option value="">Select Payment Status</option>
              <option value="Partial Payment">Partial Payment</option>
              <option value="Full Payment">Full Payment</option>
            </select>
          </div>

          {/* Signature */}
          <div className="flex justify-between mt-8">
            <div className="text-center">
              <p className="border-t w-40 mx-auto">Authorized Signature</p>
            </div>
            <div className="text-center">
              <p className="border-t w-40 mx-auto">Customer Signature</p>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 active:bg-green-700 text-white p-2 rounded-lg transition mt-4 print:hidden"
          >
            Print
          </button>
        </form>
      </div>
    </>
  );
};

export default Payreceipts;
