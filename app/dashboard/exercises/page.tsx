"use client";

import { useEffect, useState, FormEvent } from "react";

interface Exercise {
  id: number;
  name: string;
  category: string;
  description: string;
  video_url: string;
}

export default function ExercisesPage() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Modal State for Create/Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  // Form State
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [videoUrl, setVideoUrl] = useState("");

  // Modal State for Delete
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setName("");
    setCategory("");
    setDescription("");
    setVideoUrl("");
    setSubmitError("");
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeletingId(null);
  };

  const fetchExercises = async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem("gym_token");
      const res = await fetch("http://localhost:8080/api/v1/exercises", {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (!res.ok) {
        throw new Error("Error al obtener los ejercicios. Revisa tu conexión o token.");
      }

      const data = await res.json();
      setExercises(data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchExercises();
  }, []);

  const openEditModal = (exercise: Exercise) => {
    setEditingId(exercise.id);
    setName(exercise.name);
    setCategory(exercise.category);
    setDescription(exercise.description);
    setVideoUrl(exercise.video_url || "");
    setIsModalOpen(true);
  };

  const openDeleteModal = (id: number) => {
    setDeletingId(id);
    setIsDeleteModalOpen(true);
  };

  const handleSubmitExercise = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    setIsSubmitting(true);

    try {
      const token = localStorage.getItem("gym_token");
      const payload = {
        name,
        category,
        description,
        video_url: videoUrl
      };

      const isEditing = editingId !== null;
      const url = isEditing
        ? `http://localhost:8080/api/v1/exercises/${editingId}`
        : "http://localhost:8080/api/v1/exercises";

      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        if (res.status === 409) {
          let errorMsg = "Restricción de unicidad: El ejercicio ya existe.";
          try {
            const errorData = await res.json();
            if (errorData.error || errorData.message) {
              errorMsg = errorData.error || errorData.message;
            }
          } catch (_) {
            // Fallback generic message if JSON parsing fails
          }
          throw new Error(errorMsg);
        }
        throw new Error(`Error al ${isEditing ? 'actualizar' : 'crear'} el ejercicio.`);
      }

      const savedExercise = await res.json();

      if (isEditing) {
        // [Vercel Best Practice]: rerender-functional-setstate
        setExercises(prev => prev.map(ex => ex.id === editingId ? savedExercise : ex));
      } else {
        setExercises(prev => [...prev, savedExercise]);
      }

      closeModal();
    } catch (err: any) {
      setSubmitError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingId) return;

    try {
      const token = localStorage.getItem("gym_token");
      const res = await fetch(`http://localhost:8080/api/v1/exercises/${deletingId}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (!res.ok) {
        throw new Error("Error al eliminar el ejercicio.");
      }

      // [Vercel Best Practice]: rerender-functional-setstate
      setExercises(prev => prev.filter(ex => ex.id !== deletingId));
      closeDeleteModal();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="p-8 md:p-12 lg:p-16 relative">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tighter">Ejercicios</h1>
          <p className="text-zinc-500 mt-3 text-sm font-semibold uppercase tracking-[0.2em]">Catálogo Oficial</p>
        </div>
        <button
          onClick={() => {
            closeModal();
            setIsModalOpen(true);
          }}
          className="bg-emerald-600 hover:bg-emerald-700 text-white dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400 px-6 py-3 rounded-lg font-bold transition-all duration-200 shadow-sm dark:shadow-[0_0_15px_rgba(16,185,129,0.1)] dark:hover:shadow-[0_0_20px_rgba(16,185,129,0.2)] flex items-center gap-3 uppercase tracking-widest text-xs"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Nuevo Ejercicio
        </button>
      </div>

      {/* [Vercel Best Practice]: rendering-conditional-render (ternary instead of logical AND) */}
      {isLoading && exercises.length === 0 ? (
        <div className="text-center p-16 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm">
          <p className="text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-widest text-sm animate-pulse">Sincronizando Base de Datos...</p>
        </div>
      ) : error ? (
        <div className="bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 p-6 rounded-2xl flex items-center gap-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="font-medium text-sm">{error}</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm dark:shadow-2xl relative">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50 dark:bg-zinc-900/50 border-b border-zinc-200 dark:border-zinc-800">
                  <th className="px-8 py-5 font-bold text-zinc-500 text-xs uppercase tracking-[0.2em]">Nombre</th>
                  <th className="px-8 py-5 font-bold text-zinc-500 text-xs uppercase tracking-[0.2em]">Categoría</th>
                  <th className="px-8 py-5 font-bold text-zinc-500 text-xs uppercase tracking-[0.2em]">Descripción</th>
                  <th className="px-8 py-5 font-bold text-zinc-500 text-xs uppercase tracking-[0.2em]">Media</th>
                  <th className="px-8 py-5 font-bold text-zinc-500 text-xs uppercase tracking-[0.2em] text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800/50">
                {exercises.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-8 py-20 text-center text-zinc-500">
                      <p className="text-lg font-semibold text-zinc-400">Banco de datos vacío.</p>
                      <p className="text-xs mt-2 uppercase tracking-widest text-zinc-500">Inicia registrando el primer movimiento funcional.</p>
                    </td>
                  </tr>
                ) : (
                  exercises.map((exercise) => (
                    <tr key={exercise.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors duration-200 group">
                      <td className="px-8 py-5 font-bold text-zinc-900 dark:text-zinc-100">{exercise.name}</td>
                      <td className="px-8 py-5">
                        <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-400/10 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider rounded-md border border-emerald-200 dark:border-emerald-400/20">
                          {exercise.category}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-zinc-600 dark:text-zinc-400 text-sm max-w-xs truncate font-medium" title={exercise.description}>
                        {exercise.description}
                      </td>
                      <td className="px-8 py-5 whitespace-nowrap">
                        {exercise.video_url ? (
                          <a href={exercise.video_url} target="_blank" rel="noreferrer" className="text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Ver Video
                          </a>
                        ) : (
                          <span className="text-zinc-400 dark:text-zinc-600 text-xs font-bold uppercase tracking-widest">---</span>
                        )}
                      </td>
                      <td className="px-8 py-5 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <button
                            onClick={() => openEditModal(exercise)}
                            className="text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors p-2 hover:bg-emerald-50 dark:hover:bg-emerald-400/10 rounded-lg"
                            title="Editar"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => openDeleteModal(exercise.id)}
                            className="text-zinc-400 hover:text-red-600 dark:hover:text-red-400 transition-colors p-2 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg"
                            title="Eliminar"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Form Modal */}
      {/* [Vercel Best Practice]: rendering-conditional-render */}
      {isModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/40 dark:bg-zinc-950/80 backdrop-blur-sm transition-all duration-300">
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 w-full max-w-lg rounded-2xl shadow-xl overflow-hidden transform transition-all">
            <div className="p-8 border-b border-zinc-100 dark:border-zinc-800/50 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
                  {editingId ? "Editar Ejercicio" : "Nuevo Ejercicio"}
                </h2>
                <p className="text-xs text-zinc-500 mt-2 uppercase tracking-widest font-semibold">Parámetros Técnicos</p>
              </div>
              <button
                onClick={closeModal}
                className="text-zinc-400 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-white transition-colors p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900"
                title="Cerrar"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmitExercise} className="p-8">
              <div className="space-y-6">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-1">Nombre *</label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:focus:ring-emerald-400 focus:border-emerald-500 dark:focus:border-emerald-400 transition-all font-medium"
                    placeholder="Ej. Press Militar"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="category" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-1">Categoría *</label>
                  <input
                    id="category"
                    type="text"
                    required
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:focus:ring-emerald-400 focus:border-emerald-500 dark:focus:border-emerald-400 transition-all font-medium"
                    placeholder="Sector muscular"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="description" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-1">Descripción Técnica *</label>
                  <textarea
                    id="description"
                    required
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-4 py-3 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:focus:ring-emerald-400 focus:border-emerald-500 dark:focus:border-emerald-400 transition-all font-medium resize-none"
                    placeholder="Protocolo de ejecución..."
                  ></textarea>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="videoUrl" className="block text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-1">URL Media (Opcional)</label>
                  <input
                    id="videoUrl"
                    type="url"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    className="w-full px-4 py-3 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:focus:ring-emerald-400 focus:border-emerald-500 dark:focus:border-emerald-400 transition-all font-medium"
                    placeholder="https://..."
                  />
                </div>

                {/* [Vercel Best Practice]: rendering-conditional-render */}
                {submitError ? (
                  <p className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 p-3 rounded-lg font-medium">{submitError}</p>
                ) : null}
              </div>

              <div className="mt-10 flex gap-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="w-full px-5 py-3.5 text-xs uppercase tracking-widest font-bold text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-white transition-all duration-200"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-5 py-3.5 text-xs uppercase tracking-widest font-bold text-white dark:text-zinc-950 bg-emerald-600 dark:bg-emerald-500 border border-transparent rounded-lg hover:bg-emerald-700 dark:hover:bg-emerald-400 disabled:opacity-50 transition-all duration-200 shadow-sm dark:shadow-[0_0_15px_rgba(16,185,129,0.1)]"
                >
                  {isSubmitting ? "Sincronizando..." : (editingId ? "Actualizar" : "Registrar")}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {/* Delete Confirmation Modal */}
      {/* [Vercel Best Practice]: rendering-conditional-render */}
      {isDeleteModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/40 dark:bg-zinc-950/80 backdrop-blur-sm transition-all duration-300">
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 w-full max-w-sm rounded-2xl shadow-xl overflow-hidden transform transition-all p-8">
            <div className="w-16 h-16 rounded-full bg-red-50 dark:bg-red-500/10 flex items-center justify-center mb-6 mx-auto">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-600 dark:text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-xl font-extrabold text-zinc-900 dark:text-white text-center mb-2">¿Eliminar Ejercicio?</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center mb-8 font-medium">Esta acción erradicará el registro de la base de datos permanentemente.</p>

            <div className="flex gap-4">
              <button
                onClick={closeDeleteModal}
                className="flex-1 px-4 py-3 text-xs uppercase tracking-widest font-bold text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-white transition-all duration-200"
              >
                Cancelar
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="flex-1 px-4 py-3 text-xs uppercase tracking-widest font-bold text-white bg-red-600 dark:bg-red-500/80 border border-transparent rounded-lg hover:bg-red-700 dark:hover:bg-red-500 transition-all duration-200"
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
