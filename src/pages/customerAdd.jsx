import { useState } from "react";
import Navbar from "../component/Navbar";

const AddCustomers = () => {
  const [photo, setPhoto] = useState(null);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhoto(URL.createObjectURL(file)); // preview image
    }
  };


  return (
    <> 
    <Navbar pageName="Customer List" 
    description="Manage and view registered customers" 
    isVisible={true} 
    />
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold mb-6">Add Customer</h2>

      {/* Profile Photo Upload */}
      <div className="flex flex-col items-center mb-6">
        <div className="relative">
          {/* Circle preview */}
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-300 shadow-md">
            {photo ? (
              <img
                src={photo}
                alt="Customer"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex items-center justify-center w-full h-full text-gray-400">
                No Photo
              </div>
            )}
          </div>

          {/* File Input (hidden) */}
          <input
            type="file"
            id="photo-upload"
            accept="image/*"
            onChange={handlePhotoChange}
            className="hidden"
          />

          {/* Upload Button with hover background that stays */}
          <label
            htmlFor="photo-upload"
            className="mt-3 block cursor-pointer px-4 py-2 rounded-lg text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition"
          >
            Choose File
          </label>
        </div>
      </div>

      {/* Example form fields */}
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Name"
          className="w-full border p-2 rounded-lg"
        />
        <input
          type="text"
          placeholder="Address"
          className="w-full border p-2 rounded-lg"
        />
        <input
          type="text"
          placeholder="Phone No."
          className="w-full border p-2 rounded-lg"
        />
        <input
          type="number"
          placeholder="Age"
          className="w-full border p-2 rounded-lg"
        />
        <input
          type="date"
          placeholder="Date of Birth"
          className="w-full border p-2 rounded-lg"
        />
        <input
          type="text"
          placeholder="Recruiter"
          className="w-full border p-2 rounded-lg"
        />
        <input
          type="text"
          placeholder="Other Contact No. (Family Member)"
          className="w-full border p-2 rounded-lg"
        />
        <select className="w-full border p-2 rounded-lg">
          <option>Account Status</option>
          <option>Active</option>
          <option>Closed</option>
        </select>

        <button
          type="submit"
          className="w-full bg-green-500 hover:bg-green-600 active:bg-green-700 text-white p-2 rounded-lg transition"
        >
          Save Customer
        </button>
      </form>
    </div>
    </>
  );
};

export default AddCustomers;
