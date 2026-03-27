"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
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
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950">
        <div className="text-emerald-600 dark:text-emerald-400 font-medium tracking-widest uppercase text-sm animate-pulse">Iniciando Sistema...</div>
      </div>
    );
  }

  const navItems = [
    { name: "Resumen", path: "/dashboard" },
    { name: "Usuarios", path: "/dashboard/users" },
    { name: "Membresías", path: "/dashboard/memberships" },
    { name: "Administrar Ejercicios", path: "/dashboard/exercises" },
    { name: "Rutinas IA", path: "/dashboard/routines" },
    { name: "Mis Rutinas", path: "/dashboard/saved-routines" }
  ];

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 flex flex-col md:flex-row selection:bg-emerald-500/30 selection:text-emerald-900 dark:selection:bg-emerald-400/30 dark:selection:text-emerald-100 font-sans transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-white dark:bg-zinc-950 flex md:flex-col shrink-0 flex-row overflow-x-auto border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 shadow-sm z-20 relative transition-colors duration-300">
        <div className="p-8 hidden md:block border-b border-zinc-100 dark:border-zinc-800/50">
          <Link href="/dashboard" className="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight block group">
            GYM<span className="text-emerald-600 dark:text-emerald-400 transition-colors duration-300">.</span>SAAS
          </Link>
          <p className="text-xs text-zinc-500 font-bold mt-2 uppercase tracking-[0.2em]">Control Center</p>
        </div>
        
        <nav className="flex-1 p-4 md:px-6 md:py-8 flex md:flex-col space-x-2 md:space-x-0 md:space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link 
                key={item.path}
                href={item.path} 
                className={`group flex items-center px-5 py-3.5 rounded-xl font-medium text-sm transition-all duration-300 ${
                  isActive 
                    ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 shadow-[inset_2px_0_0_0_#059669] dark:shadow-[inset_2px_0_0_0_#34d399] translate-x-1" 
                    : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 hover:text-zinc-900 dark:hover:text-white hover:translate-x-1"
                }`}
              >
                <span className="uppercase tracking-widest text-xs font-semibold">{item.name}</span>
              </Link>
            )
          })}
        </nav>

        <div className="p-4 md:p-6 border-l md:border-l-0 md:border-t border-zinc-100 dark:border-zinc-800/50 flex flex-col gap-2">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Theme</span>
            <ThemeToggle />
          </div>
          <button
            onClick={handleLogout}
            className="w-full group flex items-center justify-center md:justify-start gap-3 px-5 py-3.5 text-zinc-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all duration-300 text-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:-translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
            </svg>
            <span className="hidden md:inline uppercase tracking-widest text-xs font-bold">Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-zinc-50 dark:bg-zinc-950 relative transition-colors duration-300">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white dark:from-zinc-900/30 via-zinc-50 dark:via-zinc-950 to-zinc-50 dark:to-zinc-950 pointer-events-none transition-colors duration-300"></div>
        <div className="relative z-10 w-full max-w-7xl mx-auto min-h-[calc(100vh-4rem)]">
          {children}
        </div>
      </main>
    </div>
  );
}
