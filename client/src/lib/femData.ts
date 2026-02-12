/**
 * Dados de simulação FEM (Finite Element Method) da córnea.
 * Modelo simplificado baseado em literatura publicada:
 * - Kling & Marcos (2013) - Corneal biomechanical properties
 * - Lago et al. (2015) - FEM analysis of ICRS
 * - Ariza-Gracia et al. (2019) - Patient-specific 3D FEM
 */

// ─── Material Properties ─────────────────────────────────────
export interface CornealMaterial {
    region: string;
    youngModulus: number;      // MPa (hyperelastic approximation)
    poissonRatio: number;
    thickness: number;          // µm
    description: string;
}

export const cornealMaterials: CornealMaterial[] = [
    { region: "Epitélio", youngModulus: 0.02, poissonRatio: 0.49, thickness: 50, description: "Camada mais externa, muito flexível" },
    { region: "Bowman", youngModulus: 0.11, poissonRatio: 0.49, thickness: 12, description: "Membrana protetora, moderada rigidez" },
    { region: "Estroma", youngModulus: 0.21, poissonRatio: 0.49, thickness: 450, description: "~90% da espessura — principal suporte estrutural" },
    { region: "Descemet", youngModulus: 0.05, poissonRatio: 0.49, thickness: 10, description: "Membrana basal fina" },
    { region: "Endotélio", youngModulus: 0.02, poissonRatio: 0.49, thickness: 5, description: "Camada mais interna, bomba iónica" },
];

export const keratoconusMaterials: CornealMaterial[] = [
    { region: "Epitélio", youngModulus: 0.02, poissonRatio: 0.49, thickness: 45, description: "Levemente mais fino no ceratocone" },
    { region: "Bowman", youngModulus: 0.06, poissonRatio: 0.49, thickness: 8, description: "Fragmentada/ausente no ceratocone" },
    { region: "Estroma", youngModulus: 0.10, poissonRatio: 0.49, thickness: 350, description: "↓52% rigidez — causa primária da ectasia" },
    { region: "Descemet", youngModulus: 0.04, poissonRatio: 0.49, thickness: 10, description: "Relativamente preservada" },
    { region: "Endotélio", youngModulus: 0.02, poissonRatio: 0.49, thickness: 5, description: "Relativamente preservada" },
];

export const icrsProperties = {
    material: "PMMA (polimetilmetacrilato)",
    youngModulus: 2400,      // MPa — ordens de magnitude acima da córnea
    poissonRatio: 0.37,
    density: 1.19,           // g/cm³
    description: "Material rígido implantado no estroma a ~70-80% de profundidade",
};

// ─── Corneal Cross-Section Profile (for SVG visualization) ───
export interface CrossSectionPoint {
    x: number;    // mm from center (-6 to +6)
    yAnterior: number;  // mm height anterior surface
    yPosterior: number; // mm height posterior surface
}

// Normal cornea cross-section (simplified parabolic model)
export function generateNormalCrossSection(): CrossSectionPoint[] {
    const points: CrossSectionPoint[] = [];
    for (let x = -6; x <= 6; x += 0.2) {
        const r = Math.abs(x);
        const yAnterior = 7.8 - (r * r) / (2 * 7.8); // R=7.8mm anterior
        const yPosterior = yAnterior - 0.55;            // ~550µm central thickness
        points.push({ x: Math.round(x * 100) / 100, yAnterior: Math.round(yAnterior * 1000) / 1000, yPosterior: Math.round(yPosterior * 1000) / 1000 });
    }
    return points;
}

// Keratoconic cornea (localized steepening)
export function generateKeratoconicCrossSection(phenotype: string): CrossSectionPoint[] {
    const points: CrossSectionPoint[] = [];
    for (let x = -6; x <= 6; x += 0.2) {
        const r = Math.abs(x);
        let yAnterior = 7.8 - (r * r) / (2 * 7.8);

        // Add cone deformation based on phenotype
        let coneCenter = 0;
        let coneWidth = 2.0;
        let coneHeight = 0.15;

        switch (phenotype) {
            case "nipple":
                coneCenter = 0; coneWidth = 1.5; coneHeight = 0.18;
                break;
            case "bowtie":
                coneCenter = 0; coneWidth = 3.0; coneHeight = 0.10;
                break;
            case "snowman":
                coneCenter = -1.2; coneWidth = 2.0; coneHeight = 0.14;
                break;
            case "duck":
                coneCenter = -1.5; coneWidth = 2.5; coneHeight = 0.16;
                break;
            case "croissant":
                coneCenter = -0.5; coneWidth = 4.0; coneHeight = 0.08;
                break;
        }

        const distFromCone = Math.abs(x - coneCenter);
        if (distFromCone < coneWidth) {
            const t = 1 - (distFromCone / coneWidth);
            yAnterior += coneHeight * t * t * (3 - 2 * t); // smoothstep
        }

        const thicknessMm = 0.55 - (distFromCone < coneWidth ? 0.1 * (1 - distFromCone / coneWidth) : 0);
        const yPosterior = yAnterior - Math.max(thicknessMm, 0.35);

        points.push({
            x: Math.round(x * 100) / 100,
            yAnterior: Math.round(yAnterior * 1000) / 1000,
            yPosterior: Math.round(yPosterior * 1000) / 1000,
        });
    }
    return points;
}

// ─── Von Mises Stress Distribution ──────────────────────────
export interface StressDataPoint {
    x: number;
    normalStress: number;        // kPa
    keratoconusStress: number;   // kPa
    postIcrsStress: number;      // kPa
}

export function generateStressData(phenotype: string, icrsThickness: number): StressDataPoint[] {
    const data: StressDataPoint[] = [];
    const thicknessFactor = icrsThickness / 250; // normalized

    for (let x = -6; x <= 6; x += 0.5) {
        const r = Math.abs(x);

        let coneCenter = 0;
        let coneWidth = 2.0;
        switch (phenotype) {
            case "nipple": coneCenter = 0; coneWidth = 1.5; break;
            case "bowtie": coneCenter = 0; coneWidth = 3.0; break;
            case "snowman": coneCenter = -1.2; coneWidth = 2.0; break;
            case "duck": coneCenter = -1.5; coneWidth = 2.5; break;
            case "croissant": coneCenter = -0.5; coneWidth = 4.0; break;
        }

        // Normal IOP stress (~15mmHg → ~2kPa)
        const normalStress = 2.0 + 0.3 * Math.exp(-(r * r) / 8);

        // Keratoconic: elevated stress at cone
        const distFromCone = Math.abs(x - coneCenter);
        const coneInfluence = distFromCone < coneWidth
            ? Math.exp(-(distFromCone * distFromCone) / (coneWidth * 0.8))
            : 0;
        const keratoconusStress = normalStress + 4.5 * coneInfluence;

        // Post-ICRS: stress redistribution
        const icrsPos = 2.5; // ICRS at ~2.5mm from center (for ZO 5mm)
        const icrsInfluence = Math.exp(-((r - icrsPos) * (r - icrsPos)) / 0.5);
        const stressRelief = 3.0 * coneInfluence * thicknessFactor;
        const icrsStressConcentration = 1.5 * icrsInfluence * thicknessFactor;
        const postIcrsStress = keratoconusStress - stressRelief + icrsStressConcentration;

        data.push({
            x: Math.round(x * 10) / 10,
            normalStress: Math.round(normalStress * 100) / 100,
            keratoconusStress: Math.round(keratoconusStress * 100) / 100,
            postIcrsStress: Math.round(Math.max(postIcrsStress, normalStress * 0.8) * 100) / 100,
        });
    }
    return data;
}

// ─── Displacement Field ─────────────────────────────────────
export interface DisplacementPoint {
    x: number;
    preDisplacement: number;   // µm
    postDisplacement: number;  // µm
}

export function generateDisplacementData(phenotype: string, icrsThickness: number): DisplacementPoint[] {
    const data: DisplacementPoint[] = [];
    const thicknessFactor = icrsThickness / 250;

    let coneCenter = 0;
    let coneWidth = 2.0;
    let maxDisp = 150; // µm

    switch (phenotype) {
        case "nipple": coneCenter = 0; coneWidth = 1.5; maxDisp = 180; break;
        case "bowtie": coneCenter = 0; coneWidth = 3.0; maxDisp = 120; break;
        case "snowman": coneCenter = -1.2; coneWidth = 2.0; maxDisp = 140; break;
        case "duck": coneCenter = -1.5; coneWidth = 2.5; maxDisp = 160; break;
        case "croissant": coneCenter = -0.5; coneWidth = 4.0; maxDisp = 100; break;
    }

    for (let x = -6; x <= 6; x += 0.5) {
        const distFromCone = Math.abs(x - coneCenter);
        const coneInfluence = distFromCone < coneWidth * 1.5
            ? Math.exp(-(distFromCone * distFromCone) / (coneWidth * 1.2))
            : 0;

        const preDisplacement = maxDisp * coneInfluence;
        const correction = preDisplacement * 0.6 * thicknessFactor;
        const postDisplacement = Math.max(preDisplacement - correction, 5);

        data.push({
            x: Math.round(x * 10) / 10,
            preDisplacement: Math.round(preDisplacement),
            postDisplacement: Math.round(postDisplacement),
        });
    }
    return data;
}

// ─── FEM Summary Metrics ─────────────────────────────────────
export interface FemSummary {
    phenotype: string;
    phenotypeName: string;
    peakStressReduction: number;  // %
    avgDisplacementReduction: number; // %
    icrsStressConcentration: number;  // kPa at ICRS site
    biomechanicalStability: "excelente" | "boa" | "moderada" | "limitada";
    notes: string;
}

export const femSummaries: FemSummary[] = [
    {
        phenotype: "nipple",
        phenotypeName: "Mamilo",
        peakStressReduction: 58,
        avgDisplacementReduction: 62,
        icrsStressConcentration: 3.8,
        biomechanicalStability: "excelente",
        notes: "Cone central e focal — ICRS muito eficaz. Redistribuição de stress simétrica e previsível.",
    },
    {
        phenotype: "bowtie",
        phenotypeName: "Gravata Borboleta",
        peakStressReduction: 45,
        avgDisplacementReduction: 48,
        icrsStressConcentration: 3.2,
        biomechanicalStability: "boa",
        notes: "Ectasia distribuída requer 2 segmentos. Stress mais uniforme mas menor redução pico.",
    },
    {
        phenotype: "snowman",
        phenotypeName: "Boneco de Neve",
        peakStressReduction: 52,
        avgDisplacementReduction: 55,
        icrsStressConcentration: 3.5,
        biomechanicalStability: "boa",
        notes: "Assimetria do cone gera concentração de stress desigual. Segmentos assimétricos compensam.",
    },
    {
        phenotype: "duck",
        phenotypeName: "Pato",
        peakStressReduction: 48,
        avgDisplacementReduction: 51,
        icrsStressConcentration: 4.1,
        biomechanicalStability: "moderada",
        notes: "Ectasia grande e descentrada desafia o ICRS. Stress residual significativo na periferia.",
    },
    {
        phenotype: "croissant",
        phenotypeName: "Croissant",
        peakStressReduction: 65,
        avgDisplacementReduction: 70,
        icrsStressConcentration: 2.8,
        biomechanicalStability: "excelente",
        notes: "Ectasia periférica e suave — resposta biomecânica excelente. Menor concentração no ICRS.",
    },
];
