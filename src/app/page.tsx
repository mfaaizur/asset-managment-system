"use client";
import Image from "next/image";
import { useClientTheme } from "@/components/layout/useClientTheme";

import tdsLogo from "@/images/tds-logo.png";

export default function HomePage() {
  const { theme } = useClientTheme();
  const isDarkMode = theme === "dark";

  return (
    <div
      className={`p-8 rounded-lg relative ${
        isDarkMode ? "bg-gray-800" : "bg-primary-100"
      }`}
    >
      <div className="flex justify-between items-center mb-8">
        <Image src={tdsLogo} alt="TDS Logo" height={40} />
      </div>

      <h1
        className={`text-4xl font-extrabold tracking-tight leading-tight ${
          isDarkMode ? "text-white" : "text-gray-800"
        }`}
      >
        IT Asset Management
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div
          className={`p-6 rounded-lg ${
            isDarkMode ? "bg-gray-700" : "bg-white"
          } shadow-lg`}
        >
          <h3
            className={`text-xl font-bold ${
              isDarkMode ? "text-white" : "text-gray-800"
            }`}
          >
            Hardware Assets
          </h3>
          <p
            className={`mt-2 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
          >
            Track computers, servers, and networking equipment
          </p>
        </div>
        <div
          className={`p-6 rounded-lg ${
            isDarkMode ? "bg-gray-700" : "bg-white"
          } shadow-lg`}
        >
          <h3
            className={`text-xl font-bold ${
              isDarkMode ? "text-white" : "text-gray-800"
            }`}
          >
            Software Licenses
          </h3>
          <p
            className={`mt-2 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
          >
            Manage software subscriptions and licenses
          </p>
        </div>
        <div
          className={`p-6 rounded-lg ${
            isDarkMode ? "bg-gray-700" : "bg-white"
          } shadow-lg`}
        >
          <h3
            className={`text-xl font-bold ${
              isDarkMode ? "text-white" : "text-gray-800"
            }`}
          >
            Maintenance
          </h3>
          <p
            className={`mt-2 ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
          >
            Schedule and track asset maintenance
          </p>
        </div>
      </div>

      <footer className="mt-8 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div
            className={`text-sm ${
              isDarkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            &copy; {new Date().getFullYear()} TDS. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
