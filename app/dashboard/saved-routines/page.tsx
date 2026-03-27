"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface RoutineExercise {
  id: string;
}

interface Routine {
  id: string;
  title: string;
  notes: string;
  created_at: string;
  routine_exercises?: RoutineExercise[];
}

export default function SavedRoutinesPage() {
  const router = useRouter();
  const [routines, setRoutines] = useState<Routine[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRoutines = async () => {
      try {
        const token = localStorage.getItem("gym_token");
        if (!token) {
          router.push("/login");
          return;
        }

        const res = await fetch("http://localhost:8080/api/v1/routines", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error("Error al cargar las rutinas.");
        }

        const data = await res.json();
        setRoutines(data);
      } catch (err: any) {
        setError(err.message || "Ocurrió un error inesperado.");
      }
    };

    fetchRoutines();
  }, [router]);

  return (
    <div className="p-6 md:p-10 w-full animate-in fade-in duration-700 space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl md:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
          Mis Rutinas
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-lg md:text-xl font-medium max-w-2xl">
          Visualiza y gestiona todos tus programas de entrenamiento en un solo lugar.
        </p>
      </header>

      {error !== null ? (
        <div className="p-6 rounded-2xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 animate-in slide-in-from-bottom-4 duration-500">
          <p className="font-semibold text-sm tracking-widest uppercase mb-1">Error</p>
          <p className="font-medium">{error}</p>
        </div>
      ) : routines === null ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div 
              key={i} 
              className="h-48 rounded-3xl bg-zinc-200/50 dark:bg-zinc-800/50 animate-pulse border border-zinc-200 dark:border-zinc-800"
            />
          ))}
        </div>
      ) : routines.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-16 text-center rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900/50">
          <div className="w-16 h-16 mb-4 rounded-full bg-emerald-100 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">No se encontraron rutinas</h3>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-sm">
            Empieza creando tu primera rutina de entrenamiento para que aparezca aquí.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {routines.map((routine) => (
            <Link 
              href={`/dashboard/saved-routines/${routine.id}`}
              key={routine.id}
              className="group flex flex-col justify-between bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 transition-all duration-300 hover:border-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/10 dark:hover:shadow-emerald-900/20 hover:-translate-y-1 overflow-hidden relative cursor-pointer"
            >
              <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-2 group-hover:translate-x-0">
                <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
              
              <div className="mb-6 relative z-10">
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3 pr-8 truncate">
                  {routine.title}
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 line-clamp-3 min-h-[3.75rem]">
                  {routine.notes || "No hay notas adicionales para esta rutina."}
                </p>
              </div>

              <div className="mt-auto pt-5 border-t border-zinc-100 dark:border-zinc-800/50 flex items-center justify-between relative z-10">
                <div className="flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
                  <span className="text-xs font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-300">
                    {routine.routine_exercises?.length || 0}
                    {(routine.routine_exercises?.length === 1) ? " ejercicio" : " ejercicios"}
                  </span>
                </div>
                
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 bg-zinc-50 dark:bg-zinc-800/50 px-3 py-1.5 rounded-lg">
                  {new Date(routine.created_at).toLocaleDateString("es-ES", {
                    day: "numeric",
                    month: "short",
                    year: "numeric"
                  })}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
