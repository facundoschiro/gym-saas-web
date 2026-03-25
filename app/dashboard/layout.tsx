"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("gym_token");
    if (!token) {
      router.push("/login");
    } else {
      setIsLoading(false);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("gym_token");
    router.push("/login");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-gray-500 font-medium">Cargando panel de control...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white shadow-md flex md:flex-col shrink-0 flex-row overflow-x-auto border-b md:border-b-0 md:border-r border-gray-200">
        <div className="p-6 border-r md:border-r-0 md:border-b border-gray-100 hidden md:block">
          <Link href="/dashboard" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 block">
            Gym SaaS
          </Link>
        </div>
        
        <nav className="flex-1 p-2 md:p-4 flex md:flex-col space-x-2 md:space-x-0 md:space-y-2 text-gray-600">
          <Link href="/dashboard" className="px-4 py-2 hover:bg-gray-50 rounded-md font-medium text-sm md:text-base transition-colors whitespace-nowrap">
            Home
          </Link>
          <Link href="/dashboard/users" className="px-4 py-2 hover:bg-gray-50 rounded-md font-medium text-sm md:text-base transition-colors whitespace-nowrap">
            Usuarios
          </Link>
          <Link href="/dashboard/memberships" className="px-4 py-2 hover:bg-gray-50 rounded-md font-medium text-sm md:text-base transition-colors whitespace-nowrap">
            Membresías
          </Link>
          <Link href="/dashboard/exercises" className="px-4 py-2 hover:bg-gray-50 rounded-md font-medium text-sm md:text-base transition-colors whitespace-nowrap">
            Ejercicios
          </Link>
        </nav>

        <div className="p-2 md:p-4 border-l md:border-l-0 md:border-t border-gray-100 flex items-center">
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 font-medium rounded-md transition-colors whitespace-nowrap flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
            </svg>
            <span className="hidden md:inline">Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
