# This is NOT the Next.js you know
This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
# Project Context: Gym SaaS B2B
- **Role:** You are an expert Senior Next.js & UI/UX Frontend Developer.
- **Tech Stack:** Next.js (App Router), React, Tailwind CSS v4, TypeScript.
- **Backend:** The API is built in Go (Fiber) and runs strictly on `http://localhost:8080/api/v1`. Always include `Authorization: Bearer ${localStorage.getItem('gym_token')}` in requests.
- **Styling Guidelines (Premium B2B):**
  - Dark Mode: Use `dark:bg-zinc-950` or `dark:bg-zinc-900`.
  - Light Mode: Use `bg-zinc-50` or `bg-white`.
  - Accents: Use sophisticated emerald (`emerald-600` for light, `emerald-400/500` for dark). DO NOT use generic blue or extreme neon colors.
  - Typography: Use tracking-widest for overlines, clear text contrast, and crisp borders.
- **React Best Practices:** Strictly use explicit ternary operators (`condition ? <div/> : null`) instead of logical ANDs (`&&`). Use functional state updates (`prev => ...`).