import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";

const Navbar = ({ pageName, description, isVisible }) => {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(null);

  const menuItems = [
    { name: "Dashboard", path: "/" },
    {
      name: "Products",
      subLinks: [
        { name: "Add Product", path: "/addProducts" },
        { name: "View Products", path: "/viewProducts" },
      ],
    },
    {
      name: "Customers",
      subLinks: [
        { name: "Add Customer", path: "/addCustomers" },
        { name: "View Customers", path: "/viewCustomers" },
      ],
    },
    {
      name: "Orders",
      subLinks: [
        { name: "Add Order", path: "/addOrders" },
        { name: "View Orders", path: "/viewOrders" },
      ],
    },
    {
      name: "Payment Receipts",
      subLinks: [
        { name: "Add Payment Receipt", path: "/PayReceipts" },
        { name: "View Payment Receipts", path: "/pages/view" },
      ],
    },
  ];

  // ✅ useEffect ensures the correct parent stays open when navigating
  useEffect(() => {
    // Find which parent has the current path in its subLinks
    const activeParent = menuItems.find((item) =>
      item.subLinks?.some((sub) => location.pathname.startsWith(sub.path))
    );

    if (activeParent) {
      setOpenMenu(activeParent.name);
    }
  }, [location.pathname]); // ✅ runs every time URL changes

  const handleMenuClick = (menuName) => {
    setOpenMenu(openMenu === menuName ? null : menuName);
  };

  return (
    <>
      {isVisible && (
        <nav className="fixed top-0 left-0 h-screen w-64 bg-gray-800 text-white shadow-lg flex flex-col">
          {/* Logo / Title */}
          <div className="p-4 border-b border-gray-700">
            <h1 className="text-lg font-bold">My App</h1>
          </div>

          {/* Navigation Links */}
          <ul className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => {
              const isParentActive = item.subLinks?.some(
                (sub) => location.pathname === sub.path
              );

              const isOpen = openMenu === item.name;

              return (
                <li key={item.name}>
                  {item.subLinks ? (
                    <>
                      {/* Parent Button */}
                      <button
                        onClick={() => handleMenuClick(item.name)}
                        className={`w-full text-left block px-4 py-2 rounded font-semibold ${
                          isOpen || isParentActive
                            ? "bg-yellow-400 text-black"
                            : "hover:bg-gray-700"
                        }`}
                      >
                        {item.name}
                      </button>

                      {/* Show Submenu only if this menu is open */}
                      {isOpen && (
                        <ul className="ml-4 mt-1 space-y-1">
                          {item.subLinks.map((sub) => (
                            <li key={sub.name}>
                              <NavLink
                                to={sub.path}
                                className={({ isActive }) =>
                                  `block px-4 py-2 rounded text-sm ${
                                    isActive
                                      ? "bg-yellow-400 text-black font-semibold"
                                      : "hover:bg-gray-700"
                                  }`
                                }
                              >
                                {sub.name}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <NavLink
                      to={item.path}
                      end
                      className={({ isActive }) =>
                        `block px-4 py-2 rounded ${
                          isActive
                            ? "bg-yellow-400 text-black font-semibold"
                            : "hover:bg-gray-700"
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Bottom Info */}
          <div className="p-4 border-t border-gray-700 text-sm">
            <p>
              Page: <span className="text-yellow-400">{pageName}</span>
            </p>
            <p className="text-xs text-gray-400">{description}</p>
          </div>
        </nav>
      )}
    </>
  );
};

export default Navbar;
