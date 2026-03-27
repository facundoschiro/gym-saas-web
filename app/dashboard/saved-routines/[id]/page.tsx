"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Target, Repeat, Dumbbell } from "lucide-react";

interface Exercise {
  id: string;
  name: string;
  description: string;
  category: string;
  equipment_needed: string;
}

interface RoutineExercise {
  id: string;
  routine_id: string;
  exercise_id: string;
  day_of_week: number;
  sets: number;
  reps: number;
  rest_time_seconds: number;
  target_weight: number;
  rir: number;
  notes: string;
  order_index: number;
  exercise: Exercise;
}

interface Routine {
  id: string;
  title: string;
  notes: string;
  created_at: string;
  routine_exercises?: RoutineExercise[];
}

export default function RoutineDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  
  const [routine, setRoutine] = useState<Routine | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRoutine = async () => {
      try {
        const token = localStorage.getItem("gym_token");
        if (!token) {
          router.push("/login");
          return;
        }

        const res = await fetch(`http://localhost:8080/api/v1/routines/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          throw new Error("No se pudo cargar la información de la rutina.");
        }

        const data = await res.json();
        setRoutine(data);
      } catch (err: any) {
        setError(err.message || "Ocurrió un error inesperado.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchRoutine();
  }, [id, router]);

  // Group exercises by day
  const groupedExercises: Record<number, RoutineExercise[]> = {};
  if (routine?.routine_exercises) {
    routine.routine_exercises.forEach((re) => {
      const day = re.day_of_week;
      if (!groupedExercises[day]) {
        groupedExercises[day] = [];
      }
      groupedExercises[day].push(re);
    });
    
    // Sort each day by order_index
    Object.keys(groupedExercises).forEach(day => {
      groupedExercises[Number(day)].sort((a, b) => a.order_index - b.order_index);
    });
  }

  const days = Object.keys(groupedExercises).map(Number).sort((a, b) => a - b);

  return (
    <div className="p-6 md:p-10 w-full animate-in fade-in duration-700 min-h-[calc(100vh-4rem)]">
      {/* Header section */}
      <div className="max-w-7xl mx-auto space-y-6 mb-12">
        <Link 
          href="/dashboard/saved-routines" 
          className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest uppercase text-zinc-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors group"
        >
          <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800/50 flex items-center justify-center group-hover:bg-emerald-50 dark:group-hover:bg-emerald-500/10 transition-colors">
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          </div>
          Volver
        </Link>

        {isLoading ? (
          <div className="space-y-4 animate-pulse">
            <div className="h-10 w-2/3 md:w-1/3 bg-zinc-200 dark:bg-zinc-800 rounded-xl"></div>
            <div className="h-20 w-full bg-zinc-100 dark:bg-zinc-800/50 rounded-2xl"></div>
          </div>
        ) : error !== null ? (
          <div className="p-6 rounded-2xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400">
            <p className="font-semibold text-sm tracking-widest uppercase mb-1">Error de carga</p>
            <p className="font-medium">{error}</p>
          </div>
        ) : routine === null ? (
          <div className="p-8 text-center text-zinc-500 font-medium">No se encontró la rutina solicitada.</div>
        ) : (
          <div className="animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
                  {routine.title}
                </h1>
                {routine.notes ? (
                  <p className="text-lg text-zinc-600 dark:text-zinc-300 max-w-3xl leading-relaxed border-l-4 border-emerald-500 pl-4 py-1">
                    {routine.notes}
                  </p>
                ) : null}
              </div>
              <div className="px-5 py-3 bg-emerald-50 dark:bg-emerald-500/10 rounded-2xl border border-emerald-100 dark:border-emerald-500/20 shrink-0 self-start md:self-auto">
                <div className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-1">Ejercicios Totales</div>
                <div className="text-3xl font-black text-zinc-900 dark:text-white">{routine.routine_exercises?.length || 0}</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto">
        {isLoading ? (
          <div className="space-y-8 mt-12">
            {[1, 2].map((i) => (
              <div key={i} className="h-64 w-full bg-zinc-100 dark:bg-zinc-800/30 rounded-3xl animate-pulse border border-zinc-200 dark:border-zinc-800"></div>
            ))}
          </div>
        ) : error !== null || routine === null ? null : days.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-16 text-center rounded-3xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50/50 dark:bg-zinc-900/30">
            <Dumbbell className="w-16 h-16 text-emerald-600/50 dark:text-emerald-400/50 mb-4" />
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Rutina Vacía</h3>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-sm">
              Esta rutina aún no tiene ejercicios asignados por día.
            </p>
          </div>
        ) : (
          <div className="space-y-16">
            {days.map((day) => (
              <section key={day} className="relative">
                <div className="sticky top-0 z-10 bg-zinc-50/90 dark:bg-zinc-950/90 backdrop-blur-md py-4 mb-6 border-b border-zinc-200 dark:border-zinc-800 flex items-baseline gap-4">
                  <h2 className="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
                    Día {day}
                  </h2>
                  <span className="text-sm font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                    {groupedExercises[day].length} {groupedExercises[day].length === 1 ? 'ejercicio' : 'ejercicios'}
                  </span>
                </div>

                <div className="grid gap-4">
                  {groupedExercises[day].map((re) => (
                    <div 
                      key={re.id}
                      className="group bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/5 dark:hover:shadow-emerald-900/20 transition-all duration-300 relative overflow-hidden flex flex-col xl:flex-row xl:items-center gap-6"
                    >
                      {/* Left: Indicator */}
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-zinc-200 dark:bg-zinc-800 group-hover:bg-emerald-500 transition-colors"></div>
                      
                      {/* Exercise Name & Info */}
                      <div className="flex-1 pl-4 xl:max-w-md">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                            {re.exercise?.name || "Ejercicio Personalizado"}
                          </h3>
                        </div>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                          {re.exercise?.category || "Libre"}
                        </span>
                      </div>

                      {/* Performance Metrics Row */}
                      <div className="flex flex-wrap xl:flex-nowrap items-stretch xl:items-center gap-3 pl-4 xl:pl-0 xl:justify-end flex-auto">
                        {/* Sets x Reps */}
                        <div className="flex items-center gap-3 bg-zinc-50 dark:bg-zinc-950 px-5 py-3 rounded-xl border border-zinc-100 dark:border-zinc-800 grow xl:grow-0 shrink-0">
                          <div className="w-8 h-8 rounded-full bg-zinc-200/50 dark:bg-zinc-800 flex items-center justify-center">
                            <Repeat className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Series x Reps</span>
                            <span className="text-base font-black text-zinc-900 dark:text-white">{re.sets} × {re.reps}</span>
                          </div>
                        </div>

                        {/* Rest Time */}
                        <div className="flex items-center gap-3 bg-zinc-50 dark:bg-zinc-950 px-5 py-3 rounded-xl border border-zinc-100 dark:border-zinc-800 shrink-0">
                          <div className="w-8 h-8 rounded-full bg-zinc-200/50 dark:bg-zinc-800 flex items-center justify-center">
                            <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Descanso</span>
                            <span className="text-base font-black text-zinc-900 dark:text-white">{re.rest_time_seconds}s</span>
                          </div>
                        </div>
                        
                        {/* Target Weight */}
                        {re.target_weight > 0 ? (
                          <div className="flex items-center gap-3 bg-emerald-50 dark:bg-emerald-500/10 px-5 py-3 rounded-xl border border-emerald-100 dark:border-emerald-500/20 shrink-0">
                            <div className="w-8 h-8 rounded-full bg-emerald-200/50 dark:bg-emerald-900/50 flex items-center justify-center">
                              <Target className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Meta Obj.</span>
                              <span className="text-base font-black text-emerald-700 dark:text-emerald-300">{re.target_weight} kg</span>
                            </div>
                          </div>
                        ) : null}

                        {/* RIR */}
                        {re.rir !== undefined && re.rir !== null ? (
                          <div className="flex items-center gap-3 bg-emerald-50 dark:bg-emerald-500/10 px-5 py-3 rounded-xl border border-emerald-100 dark:border-emerald-500/20 shrink-0">
                            <div className="flex flex-col">
                              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">RIR</span>
                              <span className="text-base font-black text-emerald-700 dark:text-emerald-300">{re.rir}</span>
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
