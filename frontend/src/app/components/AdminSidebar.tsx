"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FaChartBar, FaBox, FaTags, FaBars, FaTimes } from "react-icons/fa";
import axios from "axios";

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const AdminSidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSectionChange,
}) => {
  const router = useRouter();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleLogout = async () => {
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      await axios.post(`${API_URL}/api/logout`, {}, { withCredentials: true });
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const sections = [
    { name: "Analytics", icon: <FaChartBar /> },
    { name: "Products", icon: <FaTags /> },
    { name: "Orders", icon: <FaBox /> },
  ];

  const handleSectionClick = (name: string) => {
    onSectionChange(name);
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="fixed top-3 left-3 z-50 p-2 rounded-md bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 md:hidden shadow-md hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
        aria-label="Toggle sidebar"
      >
        {isMobileOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Overlay for mobile */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed md:relative z-40 h-screen p-2 bg-gray-200 dark:bg-gray-900 text-gray-800 dark:text-gray-200 flex flex-col justify-between transition-all duration-300 ease-in-out w-56 lg:w-52 ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}>
        <h1 className="text-lg font-semibold text-center py-4 border-b border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100">
          Admin Panel
        </h1>

        <ul className="mt-4 space-y-1 flex-grow">
          {sections.map((section) => (
            <li
              key={section.name}
              className={`flex items-center px-4 py-2.5 cursor-pointer transition-colors duration-200 
                ${activeSection === section.name
                  ? "bg-gray-400 dark:bg-gray-600 text-black dark:text-white rounded-lg"
                  : "hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg"
                }`}
              onClick={() => handleSectionClick(section.name)}
            >
              <span className="text-lg mr-3">{section.icon}</span>
              {section.name}
            </li>
          ))}
        </ul>

        <div className="border-t border-gray-300 dark:border-gray-700">
          <button
            className="w-full rounded-lg text-left px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 flex items-center justify-center transition-colors"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </>
  );
};

export default AdminSidebar;