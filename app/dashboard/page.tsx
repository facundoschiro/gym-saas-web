export default function DashboardPage() {
  return (
    <div className="p-8 md:p-12 lg:p-16">
      <header className="mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tighter">Panel de Control</h1>
        <p className="text-zinc-500 mt-3 text-sm font-semibold uppercase tracking-[0.2em]">Resumen de tu centro de entrenamiento</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Card 1 */}
        <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-8 rounded-2xl transition-all duration-500 hover:border-emerald-500/50 hover:shadow-lg dark:hover:bg-zinc-900/50 group relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-10 transition-all duration-500 text-emerald-600 dark:text-emerald-400 pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-28 w-28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div className="relative z-10">
            <h3 className="text-zinc-500 text-xs font-bold uppercase tracking-[0.2em] mb-4">Socios Activos</h3>
            <div className="flex items-baseline gap-2">
              <p className="text-5xl font-black text-zinc-900 dark:text-white tracking-tighter">142</p>
            </div>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-6 font-semibold flex items-center gap-1.5 uppercase tracking-wider">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
              </svg>
              +5% este mes
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-8 rounded-2xl transition-all duration-500 hover:border-emerald-500/50 hover:shadow-lg dark:hover:bg-zinc-900/50 group relative overflow-hidden delay-100">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-10 transition-all duration-500 text-emerald-600 dark:text-emerald-400 pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-28 w-28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="relative z-10">
            <h3 className="text-zinc-500 text-xs font-bold uppercase tracking-[0.2em] mb-4">Ingresos del Mes</h3>
            <div className="flex items-baseline gap-2">
              <p className="text-5xl font-black text-zinc-900 dark:text-white tracking-tighter">$4,250</p>
            </div>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-6 font-semibold flex items-center gap-1.5 uppercase tracking-wider">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
              </svg>
              +12% este mes
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-8 rounded-2xl transition-all duration-500 hover:border-zinc-400/50 hover:shadow-lg dark:hover:border-zinc-600/50 dark:hover:bg-zinc-900/50 group relative overflow-hidden delay-200">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-10 transition-all duration-500 text-zinc-900 dark:text-white pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-28 w-28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          </div>
          <div className="relative z-10">
            <h3 className="text-zinc-500 text-xs font-bold uppercase tracking-[0.2em] mb-4">Rutinas Creadas</h3>
            <div className="flex items-baseline gap-2">
              <p className="text-5xl font-black text-zinc-900 dark:text-white tracking-tighter">89</p>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-6 font-semibold flex items-center gap-1.5 uppercase tracking-wider">
              Últimos 30 días
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
