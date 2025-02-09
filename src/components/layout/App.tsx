'use client'
import React from "react";
import { useAuth } from "@/hooks/useAuth";
import { usePathname } from "next/navigation";
import AppSidebar from "./sidebar";
import AppBreadcrumb from "./breadcrumb";
import LoginPage from "./login";
import { Loader2 } from "lucide-react";

export default function App({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const pathname = usePathname();
  const isLoginPage = pathname === '/login';

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-primary/20 via-blue-100 to-indigo-50 dark:bg-gradient-to-br dark:from-gray-900 dark:via-gray-800 dark:to-gray-700">
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm p-8 rounded-xl shadow-lg border border-gray-100 dark:border-gray-800">
          <Loader2 className="h-12 w-12 animate-spin text-primary dark:text-primary" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  if (isLoginPage) {
    return null;
  }

  return (
    <div className="bg-gradient-to-br from-primary/20 via-blue-100 to-indigo-50 dark:bg-gradient-to-br dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 min-h-screen">
      <AppSidebar />
      <div className="p-4 sm:ml-64">
        <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-xl shadow-lg border border-gray-100 dark:border-gray-800">
          <div className="p-4 sm:p-6">
            <AppBreadcrumb />
            <div className="pt-4">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}