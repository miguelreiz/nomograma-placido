---
description: How to run the development server for the Nomograma Placido app
---
// turbo-all

1. Install dependencies (if not already done):
```
pnpm install
```

2. Start the development server:
```
pnpm run dev
```

3. Open the browser at `http://localhost:3000`

4. If port 3000 is busy, Vite will auto-pick the next available port. Check the terminal output for the actual URL.

## Available Scripts
- `pnpm run dev` — Start Vite dev server with HMR
- `pnpm run build` — Build for production (client + server)
- `pnpm run preview` — Preview the production build
- `pnpm run check` — Run TypeScript type checking
- `pnpm run format` — Format code with Prettier

## Tech Stack
- React 19 + TypeScript
- Vite 7 + TailwindCSS 4
- Radix UI + Framer Motion
- wouter (routing)
- Recharts (charts)
