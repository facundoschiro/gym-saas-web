"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:8080/api/v1/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        throw new Error("Credenciales inválidas o error en el servidor");
      }

      const data = await res.json();

      // Guardamos el token en el navegador
      localStorage.setItem("gym_token", data.token);

      // Redirigimos al panel de control
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-zinc-100 selection:bg-lime-400 selection:text-black">
      <div className="w-full max-w-sm p-8 bg-zinc-900/50 backdrop-blur-xl border border-zinc-800/50 rounded-2xl shadow-2xl relative overflow-hidden group">
        
        {/* Decorative Background Glow */}
        <div className="absolute -top-20 -right-20 w-52 h-52 bg-lime-400/10 blur-[80px] rounded-full pointer-events-none group-hover:bg-lime-400/20 transition-colors duration-700"></div>

        <div className="relative z-10">
          <h1 className="text-4xl font-extrabold text-white tracking-tight mb-2">
            Gym SaaS <span className="text-lime-400">.</span>
          </h1>
          <p className="text-sm text-zinc-500 mb-10 font-medium uppercase tracking-widest">System Access</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full bg-zinc-950/50 border border-zinc-800 rounded-lg p-3.5 text-white placeholder-zinc-700 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-all duration-300"
                placeholder="admin@example.com"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-widest">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full bg-zinc-950/50 border border-zinc-800 rounded-lg p-3.5 text-white placeholder-zinc-700 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-all duration-300"
                placeholder="••••••••"
                required
              />
            </div>

            {error ? (
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 animate-fade-in">
                <p className="text-red-400 text-sm text-center font-medium">{error}</p>
              </div>
            ) : null}

            <button
              type="submit"
              className="w-full bg-lime-400 text-zinc-950 font-bold py-3.5 mt-2 rounded-lg hover:bg-lime-300 active:scale-[0.98] transition-all duration-200 shadow-[0_0_20px_rgba(207,255,4,0.15)] hover:shadow-[0_0_25px_rgba(207,255,4,0.3)] uppercase tracking-widest text-sm"
            >
              Ingresar al Panel
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}