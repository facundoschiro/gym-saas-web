"use client";

import { useState, useEffect, FormEvent } from "react";
import { Sparkles, Loader2, AlertCircle } from "lucide-react";

interface Exercise {
  id: string | number;
  name: string;
  category: string;
}

interface RoutineItem {
  exercise_id: string | number;
  day_of_week: number;
  sets: number;
  reps: string;
  rest_time_seconds: number;
  target_weight: number;
  rir?: number;
}

const DAYS_OF_WEEK: Record<number, string> = {
  1: "Lunes",
  2: "Martes",
  3: "Miércoles",
  4: "Jueves",
  5: "Viernes",
  6: "Sábado",
  7: "Domingo",
};

export default function RoutinesPage() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");
  const [routine, setRoutine] = useState<RoutineItem[]>([]);

  // Save Feature state
  const [routineTitle, setRoutineTitle] = useState("");
  const [routineNotes, setRoutineNotes] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [isSaveError, setIsSaveError] = useState(false);

  useEffect(() => {
    let active = true;

    const fetchExercises = async () => {
      try {
        const token = localStorage.getItem("gym_token");
        const res = await fetch("http://localhost:8080/api/v1/exercises", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        if (!res.ok) throw new Error("Error fetching exercises");
        const data = await res.json();
        
        if (active) {
          // [Vercel Practice]: Safe initial functional state update
          setExercises(() => data || []);
        }
      } catch (err: any) {
        console.error("Failed to load exercises for routine mapping", err);
      }
    };
    fetchExercises();

    return () => {
      active = false;
    };
  }, []);

  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setError("");
    setSaveMessage(""); // Reset explicit feedback
    setRoutine(() => []); // [Vercel Practice]: functional setState for resetting

    try {
      const token = localStorage.getItem("gym_token");
      const res = await fetch("http://localhost:8080/api/v1/ai/generate-routine", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ prompt })
      });

      if (!res.ok) {
        throw new Error("El motor IA no pudo generar la rutina en este momento.");
      }

      const rawData = await res.json();
      
      // [Vercel Practice]: Guarantee arrays with functional state wrapper
      setRoutine(() => Array.isArray(rawData) ? rawData : []);
    } catch (err: any) {
      setError(err.message || "Error desconocido.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveRoutine = async (e: FormEvent) => {
    e.preventDefault();
    if (!routineTitle.trim()) {
      setIsSaveError(true);
      setSaveMessage("Por favor, ingresa un nombre para la rutina.");
      return;
    }

    setIsSaving(true);
    setSaveMessage("");

    try {
      const token = localStorage.getItem("gym_token");
      const res = await fetch("http://localhost:8080/api/v1/routines", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          title: routineTitle,
          notes: routineNotes,
          routine_exercises: routine
        })
      });

      if (!res.ok) {
        if (res.status === 409) {
          let errorMsg = "La rutina ya existe o presenta un conflicto de unicidad.";
          try {
            const errData = await res.json();
            if (errData.error || errData.message) errorMsg = errData.error || errData.message;
          } catch (_) { }
          throw new Error(errorMsg);
        }
        throw new Error("Error al guardar la rutina en la base de datos.");
      }

      setIsSaveError(false);
      setSaveMessage("¡Plan de entrenamiento guardado exitosamente!");
      setRoutine(() => []); // [Vercel Practice] Clear preview
      setRoutineTitle("");
      setRoutineNotes("");
    } catch (err: any) {
      setIsSaveError(true);
      setSaveMessage(err.message || "Error de red o servidor desconocido.");
    } finally {
      setIsSaving(false);
    }
  };

  const getExerciseName = (id: string | number) => {
    const ex = exercises.find(e => String(e.id) === String(id));
    return ex ? ex.name : "Desconocido / Personalizado";
  };

  const getExerciseCategory = (id: string | number) => {
    const ex = exercises.find(e => String(e.id) === String(id));
    return ex ? ex.category : "N/A";
  };

  // Group routines by day_of_week
  const groupedRoutine = routine.reduce((acc, item) => {
    const day = item.day_of_week;
    if (!acc[day]) acc[day] = [];
    acc[day].push(item);
    return acc;
  }, {} as Record<number, RoutineItem[]>);

  const sortedDays = Object.keys(groupedRoutine).map(Number).sort((a, b) => a - b);

  return (
    <div className="p-8 md:p-12 lg:p-16 relative w-full h-full">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tighter flex items-center gap-4">
          Rutinas <span className="text-emerald-600 dark:text-emerald-400">AI</span>
          <Sparkles className="h-10 w-10 text-emerald-600 dark:text-emerald-400" />
        </h1>
        <p className="text-zinc-500 mt-3 text-sm font-semibold uppercase tracking-[0.2em]">Generación Inteligente</p>
      </div>

      <div className="flex flex-col xl:flex-row gap-8 items-start">
        {/* Generator Section */}
        <div className="w-full xl:w-1/3 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 shadow-sm dark:shadow-2xl relative overflow-hidden group shrink-0">
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none text-emerald-600 dark:text-emerald-400 transform translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-10 transition-all duration-500">
             <Sparkles className="w-48 h-48" />
          </div>
          
          <div className="relative z-10">
            <h2 className="text-xl font-extrabold text-zinc-900 dark:text-white tracking-tight mb-2">Asistente Virtual</h2>
            <p className="text-xs text-zinc-500 font-medium uppercase tracking-widest mb-8">Describe tu objetivo de entrenamiento</p>

            <form onSubmit={handleGenerate} className="space-y-6">
              <div className="space-y-2">
                <textarea
                  required
                  rows={5}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full px-4 py-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:focus:ring-emerald-400 focus:border-emerald-500 dark:focus:border-emerald-400 transition-all font-medium resize-none text-sm"
                  placeholder="Ej. Armame una rutina de hipertrofia de 3 días enfocada en tren superior y core..."
                  disabled={isGenerating}
                />
              </div>

              {/* [Vercel Practice]: ternary rendering */}
              {error ? (
                <div className="p-4 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 flex gap-3 text-red-600 dark:text-red-400 items-start">
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                  <p className="text-sm font-semibold">{error}</p>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={isGenerating || !prompt.trim()}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400 px-6 py-4 rounded-xl font-bold transition-all duration-300 shadow-sm dark:shadow-[0_0_15px_rgba(16,185,129,0.1)] hover:shadow-emerald-500/20 dark:hover:shadow-[0_0_25px_rgba(16,185,129,0.3)] flex items-center justify-center gap-3 uppercase tracking-widest text-xs disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analizando Perfil...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    Generar Rutina
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Preview Section */}
        <div className="w-full xl:w-2/3">
          {routine.length === 0 ? (
             <div className="h-[400px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl border-dashed flex items-center justify-center">
                <div className="text-center">
                  <Sparkles className="h-12 w-12 text-zinc-300 dark:text-zinc-800 mx-auto mb-4" />
                  <p className="text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-widest text-sm">Esperando Parámetros</p>
                </div>
             </div>
          ) : (
             <div className="space-y-6 animate-fade-in relative z-10">
                <h3 className="text-2xl font-extrabold text-zinc-900 dark:text-white tracking-tight mb-6">Plan de Entrenamiento Generado</h3>
                {sortedDays.map(day => (
                  <div key={day} className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm dark:shadow-lg">
                    <div className="bg-zinc-50 dark:bg-zinc-900/40 px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
                      <h4 className="text-sm font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-[0.2em] flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        Día {day} • {DAYS_OF_WEEK[day] || "Día Custom"}
                      </h4>
                    </div>
                    <div className="divide-y divide-zinc-100 dark:divide-zinc-800/50">
                      {groupedRoutine[day].map((item, idx) => (
                        <div key={idx} className="p-6 hover:bg-zinc-50 dark:hover:bg-zinc-900/30 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
                           <div>
                             <h5 className="font-extrabold text-zinc-900 dark:text-zinc-100 text-lg">{getExerciseName(item.exercise_id)}</h5>
                             <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mt-1 block">
                               Categoría: {getExerciseCategory(item.exercise_id)}
                             </span>
                           </div>
                           <div className="flex flex-wrap gap-2 text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                             <div className="bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 rounded-md border border-zinc-200 dark:border-zinc-700 flex items-center gap-1.5">
                               <span className="text-zinc-900 dark:text-zinc-200">{item.sets}</span> Series
                             </div>
                             <div className="bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 rounded-md border border-zinc-200 dark:border-zinc-700 flex items-center gap-1.5">
                               <span className="text-zinc-900 dark:text-zinc-200">{item.reps}</span> Reps
                             </div>
                             <div className="bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 rounded-md border border-zinc-200 dark:border-zinc-700 flex items-center gap-1.5">
                               <span className="text-zinc-900 dark:text-zinc-200">{item.rest_time_seconds}s</span> Descanso
                             </div>
                             {item.rir !== undefined && item.rir !== null ? (
                               <div className="bg-emerald-50 dark:bg-emerald-400/10 text-emerald-700 dark:text-emerald-400 px-3 py-1.5 rounded-md border border-emerald-200 dark:border-emerald-400/20 shadow-sm flex items-center gap-1.5">
                                 RIR: <span className="text-emerald-900 dark:text-emerald-300">{item.rir}</span>
                               </div>
                             ) : null}
                             {item.target_weight > 0 ? (
                               <div className="bg-emerald-50 dark:bg-emerald-400/10 text-emerald-700 dark:text-emerald-400 px-3 py-1.5 rounded-md border border-emerald-200 dark:border-emerald-400/20 shadow-sm flex items-center gap-1.5">
                                 Objetivo: <span className="text-emerald-900 dark:text-emerald-300">{item.target_weight}kg</span>
                               </div>
                             ) : null}
                           </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Save Panel */}
                <div className="mt-12 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 shadow-sm">
                  <h4 className="text-xl font-extrabold text-zinc-900 dark:text-white tracking-tight mb-2">Guardar Plan de Entrenamiento</h4>
                  <p className="text-sm font-semibold text-zinc-500 uppercase tracking-widest mb-6">Almacena esta rutina en tu base de datos</p>

                  <form onSubmit={handleSaveRoutine} className="space-y-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <input
                        type="text"
                        required
                        value={routineTitle}
                        onChange={(e) => setRoutineTitle(e.target.value)}
                        placeholder="Ej. Hipertrofia Tren Superior..."
                        disabled={isSaving}
                        className="flex-1 px-4 py-3 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-medium text-sm"
                      />
                      <button
                        type="submit"
                        disabled={isSaving || !routineTitle.trim()}
                        className="shrink-0 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-900 px-6 py-3 rounded-xl font-bold transition-all duration-200 shadow-sm flex items-center justify-center gap-2 uppercase tracking-widest text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSaving ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Guardando...
                          </>
                        ) : (
                          "Guardar en Base de Datos"
                        )}
                      </button>
                    </div>
                    <textarea
                      value={routineNotes}
                      onChange={(e) => setRoutineNotes(e.target.value)}
                      placeholder="Notas adicionales o indicaciones..."
                      disabled={isSaving}
                      rows={3}
                      className="w-full px-4 py-3 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all font-medium text-sm resize-none"
                    ></textarea>
                  </form>

                  {/* [Vercel Practice] rendering-conditional-render (ternary) */}
                  {/* [Error Handling Patterns] clean fallback / explicit error JSON injection */}
                  {saveMessage ? (
                    <div className={`mt-4 p-4 rounded-xl border flex items-center gap-3 ${isSaveError ? 'bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400' : 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400'}`}>
                      {isSaveError ? <AlertCircle className="w-5 h-5 shrink-0" /> : <Sparkles className="w-5 h-5 shrink-0" />}
                      <p className="text-sm font-semibold">{saveMessage}</p>
                    </div>
                  ) : null}
                </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}
