import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./component/Navbar";
import ViewCustomers from "./pages/customersView";
import AddCustomers from "./pages/customerAdd";
import Dashboard from "./pages/Dashboard";
import CustomerDetails from "./pages/customerDetails";
import PurchaseHistory from "./pages/purchaseHistory";
import ProductList from "./pages/productsView.jsx";
import AddProducts from "./pages/productsAdd";
import SalesTransaction from "./pages/ordersAdd";
import ViewOrders from "./pages/ordersView";
import Signup from "./pages/Signup";
import Payreceipts from "./pages/payReceipts";

function AppLayout() {
  const location = useLocation();

  // ❌ No Navbar on signup page
  const hideNavbar = location.pathname === "/Signup";

  return (
    <div className="flex">
      {/* Render Navbar only if not signup */}
      {!hideNavbar && <Navbar />}

      {/* Main content */}
      <main className={`flex-1 ${!hideNavbar ? "ml-64 p-6" : ""}`}>
        <Routes>
          {/* Redirect anything unknown to Dashboard */}
          <Route path="*" element={<Navigate to="/Dashboard" replace />} />

          {/* Dashboard */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/Dashboard" element={<Dashboard />} />

          {/* Customers */}
          <Route path="/viewCustomers" element={<ViewCustomers />} />
          <Route path="/addCustomers" element={<AddCustomers />} />
          <Route path="/customerDetails/:accNo" element={<CustomerDetails />} />
          <Route path="/purchaseHistory/:accNo" element={<PurchaseHistory />} />

          {/* Products */}
          <Route path="/viewProducts" element={<ProductList />} />
          <Route path="/addProducts" element={<AddProducts />} />

          {/* Orders */}
          <Route path="/addOrders" element={<SalesTransaction />} />
          <Route path="/viewOrders" element={<ViewOrders />} />

          {/* Payment Receipts */}
          <Route path="/PayReceipts" element={<Payreceipts />} />

          {/* Signup (full page, no navbar) */}
          <Route path="/Signup" element={<Signup />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
