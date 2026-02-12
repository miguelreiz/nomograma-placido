import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
    BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
    AreaChart, Area, ResponsiveContainer, ReferenceLine,
} from "recharts";
import {
    flatteningComparisonData, rmsComparisonData, convergenceAnalysis,
    specComparison, ajlNomogram, keraringNomogram, placidoNomogram,
} from "../lib/manufacturerData";
import {
    generateStressData, generateDisplacementData,
    cornealMaterials, keratoconusMaterials, icrsProperties,
    femSummaries,
} from "../lib/femData";

// ─── Constants ────────────────────────────────────────────────
const PHENOTYPES = [
    { id: "nipple", name: "Mamilo", emoji: "🎯" },
    { id: "bowtie", name: "Gravata", emoji: "🎀" },
    { id: "snowman", name: "Boneco", emoji: "⛄" },
    { id: "duck", name: "Pato", emoji: "🦆" },
    { id: "croissant", name: "Croissant", emoji: "🥐" },
];

const SECTION_VARIANTS = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

// ─── Custom Tooltip ──────────────────────────────────────────
function CustomTooltip({ active, payload, label }: any) {
    if (!active || !payload?.length) return null;
    return (
        <div className="glass-panel px-4 py-3 rounded-lg border border-white/10 text-sm">
            <p className="font-semibold text-white mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <p key={i} style={{ color: p.color }} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full inline-block" style={{ background: p.color }} />
                    {p.name}: <span className="font-mono font-bold">{p.value}</span>
                </p>
            ))}
        </div>
    );
}

// ─── Section Wrapper ─────────────────────────────────────────
function Section({ title, subtitle, icon, children, index }: {
    title: string; subtitle: string; icon: string; children: React.ReactNode; index: number;
}) {
    return (
        <motion.section
            variants={SECTION_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mb-16"
        >
            <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">{icon}</span>
                <div>
                    <span className="text-xs font-mono text-purple-400 tracking-widest uppercase">Seção {index}</span>
                    <h2 className="text-2xl font-bold text-white">{title}</h2>
                </div>
            </div>
            <p className="text-gray-400 mb-6 max-w-3xl">{subtitle}</p>
            {children}
        </motion.section>
    );
}

// ─── Verdict Badge ───────────────────────────────────────────
function VerdictBadge({ verdict }: { verdict: string }) {
    const colors: Record<string, string> = {
        forte: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
        moderada: "bg-amber-500/20 text-amber-400 border-amber-500/30",
        fraca: "bg-red-500/20 text-red-400 border-red-500/30",
    };
    return (
        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${colors[verdict] || colors.moderada}`}>
            {verdict.charAt(0).toUpperCase() + verdict.slice(1)}
        </span>
    );
}

// ─── Stability Badge ─────────────────────────────────────────
function StabilityBadge({ stability }: { stability: string }) {
    const colors: Record<string, string> = {
        excelente: "bg-emerald-500/20 text-emerald-400",
        boa: "bg-cyan-500/20 text-cyan-400",
        moderada: "bg-amber-500/20 text-amber-400",
        limitada: "bg-red-500/20 text-red-400",
    };
    return (
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${colors[stability] || colors.moderada}`}>
            {stability.toUpperCase()}
        </span>
    );
}

// ═════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═════════════════════════════════════════════════════════════
export default function Comparacao() {
    const [selectedPhenotype, setSelectedPhenotype] = useState("nipple");
    const [icrsThickness, setIcrsThickness] = useState(250);
    const [showAjl, setShowAjl] = useState(true);
    const [showKeraring, setShowKeraring] = useState(true);
    const [showPlacido, setShowPlacido] = useState(true);

    const stressData = useMemo(
        () => generateStressData(selectedPhenotype, icrsThickness),
        [selectedPhenotype, icrsThickness]
    );
    const displacementData = useMemo(
        () => generateDisplacementData(selectedPhenotype, icrsThickness),
        [selectedPhenotype, icrsThickness]
    );
    const currentFemSummary = useMemo(
        () => femSummaries.find((f) => f.phenotype === selectedPhenotype),
        [selectedPhenotype]
    );

    const radarData = useMemo(() => convergenceAnalysis.map((c) => ({
        phenotype: c.phenotypeName,
        ajl: c.ajlConvergence,
        keraring: c.keraringConvergence,
        media: c.averageConvergence,
    })), []);

    const handlePhenotypeChange = useCallback((id: string) => {
        setSelectedPhenotype(id);
    }, []);

    return (
        <div className="min-h-screen pt-20 pb-16 px-4 md:px-8 max-w-7xl mx-auto">
            {/* ─── Hero Header ──────────────────────────────── */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-12"
            >
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent mb-4">
                    Comparação de Nomogramas
                </h1>
                <p className="text-gray-400 text-lg max-w-3xl mx-auto">
                    Análise comparativa entre o nomograma Placido e os nomogramas comerciais
                    AJL Ferrara e Keraring, com simulação biomecânica FEM da córnea.
                </p>

                {/* Phenotype Selector */}
                <div className="flex flex-wrap justify-center gap-2 mt-8">
                    {PHENOTYPES.map((p) => (
                        <button
                            key={p.id}
                            onClick={() => handlePhenotypeChange(p.id)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${selectedPhenotype === p.id
                                ? "bg-purple-600/40 border-purple-500/50 text-white shadow-lg shadow-purple-500/20"
                                : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-white"
                                } border`}
                        >
                            {p.emoji} {p.name}
                        </button>
                    ))}
                </div>
            </motion.div>

            {/* ═════════════════════════════════════════════════ */}
            {/* SECTION 1 — Thickness vs Flattening */}
            {/* ═════════════════════════════════════════════════ */}
            <Section
                index={1}
                title="Espessura vs. Aplanamento (ΔK)"
                subtitle="Comparação do efeito de aplanamento (dioptrias) previsto por cada nomograma em função da espessura do ICRS."
                icon="📊"
            >
                {/* Toggle buttons */}
                <div className="flex gap-3 mb-4">
                    <button
                        onClick={() => setShowAjl(!showAjl)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${showAjl ? "bg-[#FF6B6B]/20 text-[#FF6B6B] border-[#FF6B6B]/30" : "bg-white/5 text-gray-500"} border border-white/10`}
                    >
                        ● AJL Ferrara
                    </button>
                    <button
                        onClick={() => setShowKeraring(!showKeraring)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${showKeraring ? "bg-[#4ECDC4]/20 text-[#4ECDC4] border-[#4ECDC4]/30" : "bg-white/5 text-gray-500"} border border-white/10`}
                    >
                        ● Keraring
                    </button>
                    <button
                        onClick={() => setShowPlacido(!showPlacido)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${showPlacido ? "bg-[#7C5CFC]/20 text-[#7C5CFC] border-[#7C5CFC]/30" : "bg-white/5 text-gray-500"} border border-white/10`}
                    >
                        ● Placido (Nosso)
                    </button>
                </div>

                <div className="glass-panel rounded-2xl p-6 border border-white/10">
                    <ResponsiveContainer width="100%" height={380}>
                        <LineChart data={flatteningComparisonData} margin={{ top: 10, right: 30, left: 10, bottom: 10 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                            <XAxis
                                dataKey="thickness"
                                stroke="#6b7280"
                                tick={{ fill: "#9ca3af", fontSize: 12 }}
                                label={{ value: "Espessura ICRS (µm)", position: "bottom", offset: -5, fill: "#6b7280", fontSize: 12 }}
                            />
                            <YAxis
                                stroke="#6b7280"
                                tick={{ fill: "#9ca3af", fontSize: 12 }}
                                label={{ value: "ΔK (D)", angle: -90, position: "insideLeft", fill: "#6b7280", fontSize: 12 }}
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend verticalAlign="top" height={36} />
                            {showAjl && (
                                <Line type="monotone" dataKey="ajl" name="AJL Ferrara" stroke="#FF6B6B"
                                    strokeWidth={3} dot={{ r: 5, fill: "#FF6B6B" }} activeDot={{ r: 7 }} />
                            )}
                            {showKeraring && (
                                <Line type="monotone" dataKey="keraring" name="Keraring" stroke="#4ECDC4"
                                    strokeWidth={3} dot={{ r: 5, fill: "#4ECDC4" }} activeDot={{ r: 7 }} />
                            )}
                            {showPlacido && (
                                <Line type="monotone" dataKey="placido" name="Placido" stroke="#7C5CFC"
                                    strokeWidth={3} dot={{ r: 5, fill: "#7C5CFC" }} activeDot={{ r: 7 }}
                                    strokeDasharray="8 4" />
                            )}
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </Section>

            {/* ═════════════════════════════════════════════════ */}
            {/* SECTION 2 — Convergence Radar */}
            {/* ═════════════════════════════════════════════════ */}
            <Section
                index={2}
                title="Convergência por Fenótipo"
                subtitle="Grau de concordância (%) entre o nomograma Placido e os fabricantes para cada fenótipo de ceratocone."
                icon="🎯"
            >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="glass-panel rounded-2xl p-6 border border-white/10">
                        <ResponsiveContainer width="100%" height={380}>
                            <RadarChart data={radarData} cx="50%" cy="50%">
                                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                <PolarAngleAxis dataKey="phenotype" tick={{ fill: "#9ca3af", fontSize: 11 }} />
                                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: "#6b7280", fontSize: 10 }} />
                                <Radar name="AJL Ferrara" dataKey="ajl" stroke="#FF6B6B" fill="#FF6B6B" fillOpacity={0.15} strokeWidth={2} />
                                <Radar name="Keraring" dataKey="keraring" stroke="#4ECDC4" fill="#4ECDC4" fillOpacity={0.15} strokeWidth={2} />
                                <Radar name="Média" dataKey="media" stroke="#7C5CFC" fill="#7C5CFC" fillOpacity={0.1} strokeWidth={2} strokeDasharray="5 5" />
                                <Legend />
                                <Tooltip content={<CustomTooltip />} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="space-y-3">
                        {convergenceAnalysis.map((c) => (
                            <motion.div
                                key={c.phenotype}
                                className={`glass-panel rounded-xl p-4 border transition-all duration-300 cursor-pointer ${selectedPhenotype === c.phenotype
                                    ? "border-purple-500/40 bg-purple-500/5"
                                    : "border-white/5 hover:border-white/15"
                                    }`}
                                onClick={() => handlePhenotypeChange(c.phenotype)}
                                whileHover={{ scale: 1.01 }}
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-semibold text-white">{c.phenotypeName}</span>
                                    <VerdictBadge verdict={c.verdict} />
                                </div>
                                <div className="flex gap-4 mb-2">
                                    <div className="text-center">
                                        <div className="text-lg font-bold text-[#FF6B6B]">{c.ajlConvergence}%</div>
                                        <div className="text-[10px] text-gray-500">AJL</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-lg font-bold text-[#4ECDC4]">{c.keraringConvergence}%</div>
                                        <div className="text-[10px] text-gray-500">Keraring</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-lg font-bold text-[#7C5CFC]">{c.averageConvergence}%</div>
                                        <div className="text-[10px] text-gray-500">Média</div>
                                    </div>
                                </div>
                                <p className="text-xs text-gray-400 leading-relaxed">{c.explanation}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </Section>

            {/* ═════════════════════════════════════════════════ */}
            {/* SECTION 3 — RMS Reduction Comparison */}
            {/* ═════════════════════════════════════════════════ */}
            <Section
                index={3}
                title="Redução RMS por Fenótipo"
                subtitle="Comparação da redução esperada de aberrações (RMS total %) entre nomogramas, usando parâmetros ótimos para cada fenótipo."
                icon="📉"
            >
                <div className="glass-panel rounded-2xl p-6 border border-white/10">
                    <ResponsiveContainer width="100%" height={400}>
                        <BarChart data={rmsComparisonData} margin={{ top: 10, right: 30, left: 10, bottom: 30 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                            <XAxis
                                dataKey="phenotypeName"
                                stroke="#6b7280"
                                tick={{ fill: "#9ca3af", fontSize: 12 }}
                            />
                            <YAxis
                                stroke="#6b7280"
                                tick={{ fill: "#9ca3af", fontSize: 12 }}
                                label={{ value: "Redução RMS (%)", angle: -90, position: "insideLeft", fill: "#6b7280", fontSize: 12 }}
                                domain={[0, 100]}
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend verticalAlign="top" height={36} />
                            <Bar dataKey="ajl" name="AJL Ferrara" fill="#FF6B6B" radius={[4, 4, 0, 0]} maxBarSize={40} />
                            <Bar dataKey="keraring" name="Keraring" fill="#4ECDC4" radius={[4, 4, 0, 0]} maxBarSize={40} />
                            <Bar dataKey="placido" name="Placido" fill="#7C5CFC" radius={[4, 4, 0, 0]} maxBarSize={40} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Highlight cards for selected */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedPhenotype}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6"
                    >
                        {[
                            { name: "AJL Ferrara", color: "#FF6B6B", data: ajlNomogram.phenotypeRecommendations[selectedPhenotype] },
                            { name: "Keraring", color: "#4ECDC4", data: keraringNomogram.phenotypeRecommendations[selectedPhenotype] },
                            { name: "Placido", color: "#7C5CFC", data: placidoNomogram.phenotypeRecommendations[selectedPhenotype] },
                        ].map((mfr) => (
                            <div key={mfr.name} className="glass-panel rounded-xl p-4 border border-white/5">
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="w-3 h-3 rounded-full" style={{ background: mfr.color }} />
                                    <span className="font-semibold text-white text-sm">{mfr.name}</span>
                                </div>
                                <div className="space-y-1.5 text-xs text-gray-400">
                                    <p><span className="text-gray-500">Segmentos:</span> <span className="text-white">{mfr.data?.segments}</span></p>
                                    <p><span className="text-gray-500">Espessura:</span> <span className="text-white">{mfr.data?.thicknessRange.join("–")} µm</span></p>
                                    <p><span className="text-gray-500">Arco:</span> <span className="text-white">{mfr.data?.arcLength}°</span></p>
                                    <p><span className="text-gray-500">ZO:</span> <span className="text-white">{mfr.data?.opticalZone} mm</span></p>
                                </div>
                                <p className="text-[11px] text-gray-500 mt-2 leading-relaxed border-t border-white/5 pt-2">
                                    {mfr.data?.notes}
                                </p>
                            </div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </Section>

            {/* ═════════════════════════════════════════════════ */}
            {/* SECTION 4 — FEM Biomechanical Simulation */}
            {/* ═════════════════════════════════════════════════ */}
            <Section
                index={4}
                title="Simulação FEM — Biomecânica da Córnea"
                subtitle="Análise por elementos finitos do stress de Von Mises e deslocamento corneano antes e após implante ICRS."
                icon="🔬"
            >
                {/* Thickness slider */}
                <div className="glass-panel rounded-xl p-4 border border-white/10 mb-6">
                    <div className="flex items-center gap-4">
                        <label className="text-sm text-gray-400 whitespace-nowrap">Espessura ICRS:</label>
                        <input
                            type="range"
                            min={150}
                            max={350}
                            step={50}
                            value={icrsThickness}
                            onChange={(e) => setIcrsThickness(Number(e.target.value))}
                            className="flex-1 h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
                        />
                        <span className="text-white font-mono font-bold text-lg min-w-[60px] text-right">{icrsThickness}µm</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Stress Chart */}
                    <div className="glass-panel rounded-2xl p-6 border border-white/10">
                        <h3 className="text-sm font-semibold text-white mb-1">Stress de Von Mises</h3>
                        <p className="text-[11px] text-gray-500 mb-4">Distribuição de stress (kPa) ao longo do meridiano corneano</p>
                        <ResponsiveContainer width="100%" height={320}>
                            <AreaChart data={stressData} margin={{ top: 5, right: 15, left: 5, bottom: 5 }}>
                                <defs>
                                    <linearGradient id="gradNormal" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="gradKC" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#ef4444" stopOpacity={0.3} />
                                        <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="gradPost" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#7C5CFC" stopOpacity={0.3} />
                                        <stop offset="100%" stopColor="#7C5CFC" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                                <XAxis dataKey="x" stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 10 }}
                                    label={{ value: "Posição (mm)", position: "bottom", offset: -5, fill: "#6b7280", fontSize: 10 }} />
                                <YAxis stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 10 }}
                                    label={{ value: "Stress (kPa)", angle: -90, position: "insideLeft", fill: "#6b7280", fontSize: 10 }} />
                                <Tooltip content={<CustomTooltip />} />
                                <Legend verticalAlign="top" height={36} iconSize={10} wrapperStyle={{ fontSize: 11 }} />
                                <Area type="monotone" dataKey="normalStress" name="Normal" stroke="#10b981"
                                    fill="url(#gradNormal)" strokeWidth={2} />
                                <Area type="monotone" dataKey="keratoconusStress" name="Ceratocone" stroke="#ef4444"
                                    fill="url(#gradKC)" strokeWidth={2} />
                                <Area type="monotone" dataKey="postIcrsStress" name="Pós-ICRS" stroke="#7C5CFC"
                                    fill="url(#gradPost)" strokeWidth={2} strokeDasharray="6 3" />
                                <ReferenceLine y={2.0} stroke="#10b981" strokeDasharray="3 3" opacity={0.4} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Displacement Chart */}
                    <div className="glass-panel rounded-2xl p-6 border border-white/10">
                        <h3 className="text-sm font-semibold text-white mb-1">Deslocamento Corneano</h3>
                        <p className="text-[11px] text-gray-500 mb-4">Deslocamento anterior (µm) antes e após ICRS</p>
                        <ResponsiveContainer width="100%" height={320}>
                            <AreaChart data={displacementData} margin={{ top: 5, right: 15, left: 5, bottom: 5 }}>
                                <defs>
                                    <linearGradient id="gradPre" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.3} />
                                        <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="gradPostD" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.3} />
                                        <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                                <XAxis dataKey="x" stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 10 }}
                                    label={{ value: "Posição (mm)", position: "bottom", offset: -5, fill: "#6b7280", fontSize: 10 }} />
                                <YAxis stroke="#6b7280" tick={{ fill: "#9ca3af", fontSize: 10 }}
                                    label={{ value: "Deslocamento (µm)", angle: -90, position: "insideLeft", fill: "#6b7280", fontSize: 10 }} />
                                <Tooltip content={<CustomTooltip />} />
                                <Legend verticalAlign="top" height={36} iconSize={10} wrapperStyle={{ fontSize: 11 }} />
                                <Area type="monotone" dataKey="preDisplacement" name="Pré-ICRS" stroke="#f59e0b"
                                    fill="url(#gradPre)" strokeWidth={2} />
                                <Area type="monotone" dataKey="postDisplacement" name="Pós-ICRS" stroke="#06b6d4"
                                    fill="url(#gradPostD)" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* FEM Summary Card */}
                <AnimatePresence mode="wait">
                    {currentFemSummary && (
                        <motion.div
                            key={currentFemSummary.phenotype}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            className="glass-panel rounded-2xl p-6 border border-white/10 mt-6"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-bold text-white">
                                    Resumo FEM — {currentFemSummary.phenotypeName}
                                </h3>
                                <StabilityBadge stability={currentFemSummary.biomechanicalStability} />
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                <div className="text-center p-3 rounded-xl bg-white/5">
                                    <div className="text-2xl font-bold text-emerald-400">{currentFemSummary.peakStressReduction}%</div>
                                    <div className="text-[11px] text-gray-500">Redução Stress Pico</div>
                                </div>
                                <div className="text-center p-3 rounded-xl bg-white/5">
                                    <div className="text-2xl font-bold text-cyan-400">{currentFemSummary.avgDisplacementReduction}%</div>
                                    <div className="text-[11px] text-gray-500">Red. Deslocamento</div>
                                </div>
                                <div className="text-center p-3 rounded-xl bg-white/5">
                                    <div className="text-2xl font-bold text-amber-400">{currentFemSummary.icrsStressConcentration}</div>
                                    <div className="text-[11px] text-gray-500">Stress ICRS (kPa)</div>
                                </div>
                                <div className="text-center p-3 rounded-xl bg-white/5">
                                    <div className="text-2xl font-bold text-purple-400">{icrsThickness}µm</div>
                                    <div className="text-[11px] text-gray-500">Espessura ICRS</div>
                                </div>
                            </div>
                            <p className="text-sm text-gray-400">{currentFemSummary.notes}</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Material properties table */}
                <div className="glass-panel rounded-2xl p-6 border border-white/10 mt-6">
                    <h3 className="text-sm font-semibold text-white mb-4">Propriedades do Material — Modelo FEM</h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                            <h4 className="text-xs font-mono text-emerald-400 mb-2 tracking-widest">CÓRNEA NORMAL</h4>
                            <div className="overflow-x-auto">
                                <table className="w-full text-xs">
                                    <thead>
                                        <tr className="border-b border-white/10">
                                            <th className="py-2 text-left text-gray-500">Camada</th>
                                            <th className="py-2 text-right text-gray-500">E (MPa)</th>
                                            <th className="py-2 text-right text-gray-500">ν</th>
                                            <th className="py-2 text-right text-gray-500">Esp. (µm)</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {cornealMaterials.map((m) => (
                                            <tr key={m.region} className="border-b border-white/5">
                                                <td className="py-1.5 text-white">{m.region}</td>
                                                <td className="py-1.5 text-right font-mono text-emerald-400">{m.youngModulus}</td>
                                                <td className="py-1.5 text-right font-mono text-gray-400">{m.poissonRatio}</td>
                                                <td className="py-1.5 text-right font-mono text-gray-400">{m.thickness}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-xs font-mono text-red-400 mb-2 tracking-widest">CERATOCONE</h4>
                            <div className="overflow-x-auto">
                                <table className="w-full text-xs">
                                    <thead>
                                        <tr className="border-b border-white/10">
                                            <th className="py-2 text-left text-gray-500">Camada</th>
                                            <th className="py-2 text-right text-gray-500">E (MPa)</th>
                                            <th className="py-2 text-right text-gray-500">ν</th>
                                            <th className="py-2 text-right text-gray-500">Esp. (µm)</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {keratoconusMaterials.map((m) => (
                                            <tr key={m.region} className="border-b border-white/5">
                                                <td className="py-1.5 text-white">{m.region}</td>
                                                <td className="py-1.5 text-right font-mono text-red-400">{m.youngModulus}</td>
                                                <td className="py-1.5 text-right font-mono text-gray-400">{m.poissonRatio}</td>
                                                <td className="py-1.5 text-right font-mono text-gray-400">{m.thickness}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    <div className="mt-4 p-3 rounded-xl bg-purple-500/5 border border-purple-500/10">
                        <p className="text-xs text-purple-300">
                            <span className="font-bold">ICRS ({icrsProperties.material}):</span>{" "}
                            E = {icrsProperties.youngModulus} MPa · ν = {icrsProperties.poissonRatio} ·
                            ρ = {icrsProperties.density} g/cm³ — {icrsProperties.description}
                        </p>
                    </div>
                </div>
            </Section>

            {/* ═════════════════════════════════════════════════ */}
            {/* SECTION 5 — Scientific Analysis Dashboard */}
            {/* ═════════════════════════════════════════════════ */}
            <Section
                index={5}
                title="Análise Científica"
                subtitle="Avaliação da validade e posicionamento do nomograma Placido em relação à literatura e fabricantes."
                icon="🧬"
            >
                {/* Comparison Table */}
                <div className="glass-panel rounded-2xl p-6 border border-white/10 mb-6 overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-white/10">
                                <th className="py-3 text-left text-gray-400 font-medium">Característica</th>
                                <th className="py-3 text-center font-medium" style={{ color: "#FF6B6B" }}>AJL Ferrara</th>
                                <th className="py-3 text-center font-medium" style={{ color: "#4ECDC4" }}>Keraring</th>
                                <th className="py-3 text-center font-medium" style={{ color: "#7C5CFC" }}>Placido</th>
                            </tr>
                        </thead>
                        <tbody>
                            {specComparison.map((s, i) => (
                                <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                    <td className="py-2.5 text-white font-medium">{s.feature}</td>
                                    <td className="py-2.5 text-center text-gray-300 font-mono text-xs">{s.ajl}</td>
                                    <td className="py-2.5 text-center text-gray-300 font-mono text-xs">{s.keraring}</td>
                                    <td className="py-2.5 text-center text-purple-300 font-mono text-xs font-bold">{s.placido}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="glass-panel rounded-2xl p-6 border border-emerald-500/20"
                    >
                        <div className="text-3xl mb-3">✅</div>
                        <h3 className="text-lg font-bold text-emerald-400 mb-2">Convergências</h3>
                        <ul className="text-sm text-gray-400 space-y-1.5">
                            <li>• Bowtie e Croissant: alta concordância (85%+)</li>
                            <li>• ZO 5mm: consenso para ceratocone avançado</li>
                            <li>• 200–300µm: faixa ótima unânime</li>
                            <li>• Segmentos assimétricos para padrões irregulares</li>
                        </ul>
                    </motion.div>

                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="glass-panel rounded-2xl p-6 border border-amber-500/20"
                    >
                        <div className="text-3xl mb-3">⚠️</div>
                        <h3 className="text-lg font-bold text-amber-400 mb-2">Divergências</h3>
                        <ul className="text-sm text-gray-400 space-y-1.5">
                            <li>• Duck: maior divergência (66.5% convergência)</li>
                            <li>• AJL usa ZO fixa 5.7mm; Placido varia</li>
                            <li>• Keraring permite até 450µm; Placido max 350µm</li>
                            <li>• Base de seleção: empírico vs. Zernike</li>
                        </ul>
                    </motion.div>

                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="glass-panel rounded-2xl p-6 border border-purple-500/20"
                    >
                        <div className="text-3xl mb-3">🔬</div>
                        <h3 className="text-lg font-bold text-purple-400 mb-2">Inovação Placido</h3>
                        <ul className="text-sm text-gray-400 space-y-1.5">
                            <li>• Único baseado em análise de Zernike</li>
                            <li>• Classificação por fenótipo de Plácido</li>
                            <li>• 225 cenários simulados matematicamente</li>
                            <li>• Validação biomecânica por FEM</li>
                        </ul>
                    </motion.div>
                </div>

                {/* Final verdict */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="glass-panel rounded-2xl p-8 border border-purple-500/20 mt-8 text-center"
                >
                    <div className="text-4xl mb-4">🏆</div>
                    <h3 className="text-xl font-bold text-white mb-3">Veredicto Científico</h3>
                    <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
                        O nomograma Placido demonstra <span className="text-emerald-400 font-semibold">convergência média de 78%</span> com
                        os fabricantes estabelecidos, com superioridade na abordagem baseada em fenótipo e simulação de
                        Zernike. A análise FEM confirma a viabilidade biomecânica das recomendações. As divergências
                        identificadas apontam oportunidades para <span className="text-purple-400 font-semibold">estudos clínicos prospectivos</span>.
                    </p>
                    <div className="flex justify-center gap-8 mt-6">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-emerald-400">78%</div>
                            <div className="text-xs text-gray-500">Convergência Média</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-cyan-400">225</div>
                            <div className="text-xs text-gray-500">Cenários Simulados</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-purple-400">5</div>
                            <div className="text-xs text-gray-500">Fenótipos Validados</div>
                        </div>
                    </div>
                </motion.div>
            </Section>
        </div>
    );
}
