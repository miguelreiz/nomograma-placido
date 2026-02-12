---
description: How to add a new keratoconus phenotype to the Nomograma Placido system
---

## Steps to add a new phenotype

### 1. Create the SVG image
Create an SVG file in `client/public/images/phenotype-{id}.svg` showing the Placido ring pattern for the new phenotype. Follow the existing SVGs for style consistency (dark background #0D1117, colored rings with glow filter).

### 2. Add phenotype data
Edit `client/src/lib/phenotypeData.ts`:

Add a new entry to the `phenotypes` array with all required fields:
```typescript
{
  id: "your-id",            // lowercase, unique
  name: "Nome PT-BR",       // Portuguese name
  nameEn: "English Name",   // English name
  emoji: "🔷",              // Representative emoji
  description: "...",        // Clinical description
  placidoPattern: "...",     // Placido ring pattern description
  ringRecommendation: "...",// ICRS recommendation
  segments: "...",          // Number of segments
  thickness: "...",         // Segment thickness in µm
  arcLength: "...",         // Arc length in degrees
  opticalZone: "...",       // Optical zone in mm
  positioning: "...",       // Positioning instructions
  mechanism: "...",         // Mechanism of action
  severity: "leve" | "moderado" | "avancado",
  asymmetry: "simétrico" | "assimétrico" | "altamente assimétrico",
  imageUrl: "/images/phenotype-{id}.svg",
  color: "#HEX",           // Phenotype accent color
  colorClass: "text-xxx",  // TailwindCSS color class
  kMeanRange: "< XX D",    // K-mean range
  axisAlignment: "...",    // Axis alignment description
}
```

### 3. Update the nomogram decision tree
In the same file, update the `nomogramSteps` array to include the new phenotype as a possible outcome in the decision wizard.

### 4. Update the Simulação page (if applicable)
Edit `client/src/pages/Simulacao.tsx` to add the new phenotype's Zernike coefficients in the `getPhenoZernike()` function and `phenoInfo` mapping.

Also update `client/src/lib/simData225.ts` to include simulation data for the new phenotype.

### 5. Update the PlacidoRings component (optional)
If the phenotype has a distinctive ring distortion pattern, add a new case to the `distortion` switch in `client/src/components/PlacidoRings.tsx`.

### 6. Verify
- Run `pnpm run check` to verify TypeScript
- Run `pnpm run dev` and check all pages render correctly
- Verify the new phenotype appears in the Fenótipos page, Nomograma wizard, and Home page overview
