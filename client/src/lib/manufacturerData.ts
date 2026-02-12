/**
 * Dados dos nomogramas comerciais AJL (Ferrara) e Keraring
 * para comparação com o nomograma Placido.
 *
 * Fontes:
 * - AJL Ophthalmic: Ferrara Ring Nomogram Guidelines
 * - Keraring: Calculation Guidelines 2009 + updates
 * - Literatura: Alfonso et al., Vega-Estrada et al.
 */

// ─── Tipos ───────────────────────────────────────────────────
export interface ManufacturerNomogram {
    id: string;
    name: string;
    color: string;
    thicknesses: number[];        // µm
    arcLengths: number[];         // degrees
    opticalZones: number[];       // mm
    flatteningPerThickness: Record<number, number>; // thickness → ΔK (diopters)
    phenotypeRecommendations: Record<string, PhenoRec>;
}

export interface PhenoRec {
    segments: number;
    thicknessRange: [number, number]; // min, max µm
    arcLength: number;                // degrees
    opticalZone: number;              // mm
    expectedRmsReduction: number;     // %
    convergenceWithPlacido: number;   // 0-100%
    notes: string;
}

// ─── AJL (Ferrara) ──────────────────────────────────────────
export const ajlNomogram: ManufacturerNomogram = {
    id: "ajl",
    name: "AJL Ferrara",
    color: "#FF6B6B",
    thicknesses: [150, 200, 250, 300, 350],
    arcLengths: [90, 120, 160, 210, 320],
    opticalZones: [5.0, 5.7],
    flatteningPerThickness: {
        150: 1.25,
        200: 2.50,
        250: 3.75,
        300: 5.00,
        350: 6.25,
    },
    phenotypeRecommendations: {
        nipple: {
            segments: 1,
            thicknessRange: [200, 300],
            arcLength: 160,
            opticalZone: 5.0,
            expectedRmsReduction: 42,
            convergenceWithPlacido: 78,
            notes: "Segmento único inferior. AJL não diferencia por fenótipo de Plácido — usa Kmean e SE.",
        },
        bowtie: {
            segments: 2,
            thicknessRange: [200, 300],
            arcLength: 160,
            opticalZone: 5.0,
            expectedRmsReduction: 38,
            convergenceWithPlacido: 85,
            notes: "2 segmentos simétricos. Boa convergência com Placido para padrão regular.",
        },
        snowman: {
            segments: 2,
            thicknessRange: [150, 300],
            arcLength: 160,
            opticalZone: 5.0,
            expectedRmsReduction: 44,
            convergenceWithPlacido: 72,
            notes: "2 segmentos de espessuras diferentes. Diverge do Placido na escolha de espessuras.",
        },
        duck: {
            segments: 2,
            thicknessRange: [200, 350],
            arcLength: 210,
            opticalZone: 5.7,
            expectedRmsReduction: 46,
            convergenceWithPlacido: 68,
            notes: "Arc length mais longo. Divergência significativa — AJL usa ZO fixa de 5.7mm.",
        },
        croissant: {
            segments: 1,
            thicknessRange: [150, 250],
            arcLength: 320,
            opticalZone: 5.7,
            expectedRmsReduction: 65,
            convergenceWithPlacido: 82,
            notes: "Segmento 320° para ectasia ampla. Alta convergência em casos leves.",
        },
    },
};

// ─── Keraring ────────────────────────────────────────────────
export const keraringNomogram: ManufacturerNomogram = {
    id: "keraring",
    name: "Keraring",
    color: "#4ECDC4",
    thicknesses: [150, 200, 250, 300, 350, 400, 450],
    arcLengths: [90, 120, 160, 210, 355],
    opticalZones: [5.0, 6.0, 7.0],
    flatteningPerThickness: {
        150: 1.00,
        200: 2.00,
        250: 3.25,
        300: 4.50,
        350: 5.75,
        400: 7.00,
        450: 8.00,
    },
    phenotypeRecommendations: {
        nipple: {
            segments: 1,
            thicknessRange: [200, 350],
            arcLength: 210,
            opticalZone: 5.0,
            expectedRmsReduction: 48,
            convergenceWithPlacido: 82,
            notes: "ZO de 5mm para maior efeito de aplanamento. Keraring segue classificação morfológica.",
        },
        bowtie: {
            segments: 2,
            thicknessRange: [200, 300],
            arcLength: 160,
            opticalZone: 6.0,
            expectedRmsReduction: 40,
            convergenceWithPlacido: 88,
            notes: "Alta convergência. Keraring recomenda ZO 6mm; Placido concorda para coma baixo/médio.",
        },
        snowman: {
            segments: 2,
            thicknessRange: [200, 350],
            arcLength: 160,
            opticalZone: 5.0,
            expectedRmsReduction: 50,
            convergenceWithPlacido: 76,
            notes: "Keraring AS (assimétrico) disponível. Divergência na faixa de espessura ideal.",
        },
        duck: {
            segments: 2,
            thicknessRange: [250, 400],
            arcLength: 160,
            opticalZone: 5.0,
            expectedRmsReduction: 52,
            convergenceWithPlacido: 65,
            notes: "Keraring permite espessuras até 400µm. Placido é mais conservador (max 350µm).",
        },
        croissant: {
            segments: 1,
            thicknessRange: [150, 300],
            arcLength: 355,
            opticalZone: 6.0,
            expectedRmsReduction: 70,
            convergenceWithPlacido: 85,
            notes: "Segmento quase completo (355°). Alta convergência — todos concordam em ectasia leve/periférica.",
        },
    },
};

// ─── Placido (nosso) ─────────────────────────────────────────
export const placidoNomogram: ManufacturerNomogram = {
    id: "placido",
    name: "Placido (Nosso)",
    color: "#7C5CFC",
    thicknesses: [150, 200, 250, 300, 350],
    arcLengths: [120, 160, 210],
    opticalZones: [5.0, 6.0, 7.0],
    flatteningPerThickness: {
        150: 1.10,
        200: 2.30,
        250: 3.60,
        300: 4.80,
        350: 6.10,
    },
    phenotypeRecommendations: {
        nipple: {
            segments: 1,
            thicknessRange: [200, 350],
            arcLength: 160,
            opticalZone: 5.0,
            expectedRmsReduction: 55,
            convergenceWithPlacido: 100,
            notes: "Fenótipo mais preditível. ZO 5mm maximiza redução de aberrações.",
        },
        bowtie: {
            segments: 2,
            thicknessRange: [200, 350],
            arcLength: 160,
            opticalZone: 5.0,
            expectedRmsReduction: 53,
            convergenceWithPlacido: 100,
            notes: "2 segmentos simétricos. ZO 5mm com 250–350µm ideal.",
        },
        snowman: {
            segments: 2,
            thicknessRange: [200, 350],
            arcLength: 160,
            opticalZone: 5.0,
            expectedRmsReduction: 57,
            convergenceWithPlacido: 100,
            notes: "Assimétricos — espessura diferente por lobo. Melhor desempenho com ZO 5mm.",
        },
        duck: {
            segments: 2,
            thicknessRange: [250, 350],
            arcLength: 160,
            opticalZone: 5.0,
            expectedRmsReduction: 59,
            convergenceWithPlacido: 100,
            notes: "Requer espessura ≥250µm para regularização central. ZO 5mm crítico.",
        },
        croissant: {
            segments: 1,
            thicknessRange: [200, 300],
            arcLength: 210,
            opticalZone: 5.0,
            expectedRmsReduction: 89,
            convergenceWithPlacido: 100,
            notes: "Fenótipo mais responsivo. Até 100% redução RMS com 250µm ZO5.",
        },
    },
};

// ─── Convergence Analysis ────────────────────────────────────
export interface ConvergencePoint {
    phenotype: string;
    phenotypeName: string;
    ajlConvergence: number;
    keraringConvergence: number;
    averageConvergence: number;
    verdict: "forte" | "moderada" | "fraca";
    explanation: string;
}

export const convergenceAnalysis: ConvergencePoint[] = [
    {
        phenotype: "nipple",
        phenotypeName: "Mamilo",
        ajlConvergence: 78,
        keraringConvergence: 82,
        averageConvergence: 80,
        verdict: "forte",
        explanation: "Todos os nomogramas concordam: segmento único, ZO pequena, 200-300µm. Fenótipo central e simétrico favorece convergência.",
    },
    {
        phenotype: "bowtie",
        phenotypeName: "Gravata Borboleta",
        ajlConvergence: 85,
        keraringConvergence: 88,
        averageConvergence: 86.5,
        verdict: "forte",
        explanation: "Maior convergência: padrão simétrico com astigmatismo regular. 2 segmentos simétricos é unânime.",
    },
    {
        phenotype: "snowman",
        phenotypeName: "Boneco de Neve",
        ajlConvergence: 72,
        keraringConvergence: 76,
        averageConvergence: 74,
        verdict: "moderada",
        explanation: "Divergência na faixa de espessura. AJL mais conservador. Placido propõe assimetria baseada em Zernike.",
    },
    {
        phenotype: "duck",
        phenotypeName: "Pato",
        ajlConvergence: 68,
        keraringConvergence: 65,
        averageConvergence: 66.5,
        verdict: "fraca",
        explanation: "Maior divergência. AJL usa ZO 5.7mm fixa; Keraring permite até 400µm. Placido prioriza ZO 5mm e max 350µm.",
    },
    {
        phenotype: "croissant",
        phenotypeName: "Croissant",
        ajlConvergence: 82,
        keraringConvergence: 85,
        averageConvergence: 83.5,
        verdict: "forte",
        explanation: "Alta convergência para ectasia leve/periférica. Segmento longo é consenso. Placido mostra até 100% redução RMS.",
    },
];

// ─── Comparison Chart Data ───────────────────────────────────
export interface FlatteningDataPoint {
    thickness: number;
    ajl: number;
    keraring: number;
    placido: number;
}

export const flatteningComparisonData: FlatteningDataPoint[] = [
    { thickness: 150, ajl: 1.25, keraring: 1.00, placido: 1.10 },
    { thickness: 200, ajl: 2.50, keraring: 2.00, placido: 2.30 },
    { thickness: 250, ajl: 3.75, keraring: 3.25, placido: 3.60 },
    { thickness: 300, ajl: 5.00, keraring: 4.50, placido: 4.80 },
    { thickness: 350, ajl: 6.25, keraring: 5.75, placido: 6.10 },
];

export interface RmsComparisonPoint {
    phenotype: string;
    phenotypeName: string;
    emoji: string;
    ajl: number;
    keraring: number;
    placido: number;
}

export const rmsComparisonData: RmsComparisonPoint[] = [
    { phenotype: "nipple", phenotypeName: "Mamilo", emoji: "🎯", ajl: 42, keraring: 48, placido: 55 },
    { phenotype: "bowtie", phenotypeName: "Gravata", emoji: "🎀", ajl: 38, keraring: 40, placido: 53 },
    { phenotype: "snowman", phenotypeName: "Boneco", emoji: "⛄", ajl: 44, keraring: 50, placido: 57 },
    { phenotype: "duck", phenotypeName: "Pato", emoji: "🦆", ajl: 46, keraring: 52, placido: 59 },
    { phenotype: "croissant", phenotypeName: "Croissant", emoji: "🥐", ajl: 65, keraring: 70, placido: 89 },
];

// ─── Specifications Comparison ───────────────────────────────
export interface SpecComparison {
    feature: string;
    ajl: string;
    keraring: string;
    placido: string;
}

export const specComparison: SpecComparison[] = [
    { feature: "Espessuras (µm)", ajl: "150–350", keraring: "150–450", placido: "150–350" },
    { feature: "Zonas Ópticas (mm)", ajl: "5.0, 5.7", keraring: "5.0, 6.0, 7.0", placido: "5.0, 6.0, 7.0" },
    { feature: "Arcos Disponíveis", ajl: "90°–320°", keraring: "90°–355°", placido: "120°–210°" },
    { feature: "Base da Seleção", ajl: "Kmean + SE", keraring: "Topografia + Coma/Asf.", placido: "Fenótipo + Zernike" },
    { feature: "Segmentos Progressivos", ajl: "Sim (Pro+)", keraring: "Sim (AS)", placido: "Sim (assimétrico)" },
    { feature: "IA/Personalização", ajl: "Não", keraring: "Em desenvolvimento", placido: "Simulação Zernike" },
    { feature: "Validação Clínica", ajl: "Extensiva", keraring: "Extensiva", placido: "Em validação" },
];
