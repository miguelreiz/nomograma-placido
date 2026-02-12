---
description: How to add a new page/route to the Nomograma Placido app
---

## Steps to add a new page

### 1. Create the page component
Create a new file at `client/src/pages/YourPage.tsx`:

```tsx
/**
 * Design: "Instrumentação Cirúrgica Digital"
 * [Description of the page]
 */
import { motion } from "framer-motion";
import Header from "@/components/Header";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

export default function YourPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container pt-24 pb-16">
        <motion.h1
          className="text-3xl font-bold mb-8"
          style={{ fontFamily: "var(--font-heading)" }}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0}
        >
          Page Title
        </motion.h1>
        {/* Your content here */}
      </main>
    </div>
  );
}
```

### 2. Add the route
Edit `client/src/App.tsx` and:
1. Import the new page component
2. Add a `<Route>` inside the `<Switch>` block (before the NotFound catch-all)

```tsx
import YourPage from "./pages/YourPage";

// Inside Router():
<Route path={"/your-path"} component={YourPage} />
```

### 3. Add navigation link
Edit `client/src/components/Header.tsx` and add to the `navItems` array:

```tsx
{ href: "/your-path", label: "Your Label" },
```

### 4. Design guidelines
Follow the "Instrumentação Cirúrgica Digital" design:
- **Background**: Dark theme (`bg-background` = #0D1117)
- **Glass panels**: Use `glass-panel` class for floating panels
- **Glow effects**: Use `glow-cyan`, `glow-emerald`, or `glow-amber` classes
- **Animations**: Use Framer Motion with `fadeUp` variant pattern
- **Typography**: `var(--font-heading)` for titles, `var(--font-mono)` for data
- **Colors**: Primary cyan (#00B4D8), emerald (#00D68F), amber (#FFB020)

### 5. Verify
Run `pnpm run check` and `pnpm run dev` to test the new page.
