/**
 * Design: "Instrumentação Cirúrgica Digital"
 * Página de Simulação Matemática — Anel 300° com variação de espessura E zona óptica
 * 225 cenários: 5 fenótipos × 3 coma × 5 espessuras × 3 zonas ópticas
 */
import Header from "@/components/Header";
import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import {
  FlaskConical,
  Target,
  TrendingDown,
  CheckCircle2,
  XCircle,
  Info,
  ArrowRight,
  Ruler,
  Circle,
} from "lucide-react";
import {
  simData,
  type PhenoKey,
  type ComaLevel,
  type OZ,
  type Thickness,
  type SimResult,
} from "@/lib/simData225";

// ============================================================
// CONSTANTS
// ============================================================

const allPhenos: PhenoKey[] = ["nipple", "bowtie", "snowman", "duck", "croissant"];
const allComa: ComaLevel[] = ["low", "medium", "high"];
const thicknesses: Thickness[] = ["150", "200", "250", "300", "350"];
const opticalZones: OZ[] = ["5", "6", "7"];

const comaLabels: Record<ComaLevel, string> = { low: "Baixo (~0.5µm)", medium: "Médio (~1.5µm)", high: "Alto (~3.0µm)" };
const comaShort: Record<ComaLevel, string> = { low: "Baixo", medium: "Médio", high: "Alto" };

const phenoInfo: Record<PhenoKey, { label: string; emoji: string; color: string }> = {
  nipple: { label: "Nipple (Mamilo)", emoji: "🎯", color: "#FF6B6B" },
  bowtie: { label: "Bow-tie (Gravata)", emoji: "🎀", color: "#A78BFA" },
  snowman: { label: "Snowman (Boneco)", emoji: "⛄", color: "#60A5FA" },
  duck: { label: "Duck (Pato)", emoji: "🦆", color: "#FFB020" },
  croissant: { label: "Croissant", emoji: "🥐", color: "#F472B6" },
};

// ============================================================
// ZERNIKE HELPERS (for Canvas rendering)
// ============================================================

type ZC = Record<string, number>;

function zernikePoly(n: number, m: number, rho: number, theta: number): number {
  const mAbs = Math.abs(m);
  let R = 0;
  for (let s = 0; s <= (n - mAbs) / 2; s++) {
    const num = (s % 2 === 0 ? 1 : -1) * factorial(n - s);
    const den = factorial(s) * factorial((n + mAbs) / 2 - s) * factorial((n - mAbs) / 2 - s);
    R += (num / den) * Math.pow(rho, n - 2 * s);
  }
  return m > 0 ? R * Math.cos(m * theta) : m < 0 ? R * Math.sin(-m * theta) : R;
}

const _fc: Record<number, number> = { 0: 1, 1: 1 };
function factorial(n: number): number {
  if (n <= 1) return 1;
  if (_fc[n]) return _fc[n];
  _fc[n] = n * factorial(n - 1);
  return _fc[n];
}

function getPhenoZernike(p: PhenoKey, coma: ComaLevel): ZC {
  const cs = coma === "low" ? 0.33 : coma === "medium" ? 1.0 : 2.0;
  const ph: Record<PhenoKey, ZC> = {
    nipple: { "2,0": -4.0, "2,2": 0.3, "2,-2": 0.1, "3,-1": -1.5*cs, "3,1": 0.2*cs, "4,0": -1.2, "3,-3": 0.1, "3,3": 0.1 },
    bowtie: { "2,0": -2.5, "2,2": 3.0, "2,-2": 0.5, "3,-1": -0.8*cs, "3,1": 0.3*cs, "4,0": -0.6, "3,-3": 0.2, "3,3": 0.2 },
    snowman: { "2,0": -3.5, "2,2": 2.0, "2,-2": 0.3, "3,-1": -1.8*cs, "3,1": 0.4*cs, "4,0": -0.9, "3,-3": 0.3, "3,3": 0.15 },
    duck: { "2,0": -3.5, "2,2": 1.5, "2,-2": 1.8, "3,-1": -1.5*cs, "3,1": 1.2*cs, "4,0": -1.0, "3,-3": 0.5, "3,3": 0.4 },
    croissant: { "2,0": -2.0, "2,2": 1.0, "2,-2": 1.2, "3,-1": -1.2*cs, "3,1": 0.8*cs, "4,0": -0.5, "3,-3": 0.8, "3,3": 0.6 },
  };
  return ph[p];
}

function getRingFx(thick: number, ozMm: number): ZC {
  const t = thick / 1000;
  const ozFactor = (5 / ozMm) ** 2;
  const e = t * ozFactor * 22.35;
  const cv = 300 / 360;
  const ga = 1 - cv;
  const uniformityBonus = (ozMm / 6) * 0.1;
  return {
    "2,0": e * cv * 0.45,
    "2,2": e * cv * 0.35,
    "2,-2": e * cv * 0.30,
    "3,-1": e * (cv - ga * 0.5) * (0.40 + uniformityBonus),
    "3,1": e * cv * (0.45 + uniformityBonus),
    "4,0": e * cv * 0.50,
    "3,-3": e * cv * 0.25,
    "3,3": e * cv * 0.25,
  };
}

function applyRing(pre: ZC, ring: ZC): ZC {
  const post: ZC = { ...pre };
  for (const k of Object.keys(ring)) {
    if (k in post) {
      const o = post[k];
      post[k] = o > 0 ? Math.max(0, o - ring[k]) : Math.min(0, o + ring[k]);
    }
  }
  return post;
}

function computeSurf(coeffs: ZC, sz: number): Float64Array {
  const s = new Float64Array(sz * sz);
  for (let iy = 0; iy < sz; iy++) for (let ix = 0; ix < sz; ix++) {
    const x = (ix / (sz - 1)) * 2 - 1, y = (iy / (sz - 1)) * 2 - 1, rho = Math.sqrt(x * x + y * y);
    if (rho > 1) { s[iy * sz + ix] = NaN; continue; }
    const theta = Math.atan2(y, x); let v = 0;
    for (const [k, c] of Object.entries(coeffs)) { if (c === 0) continue; const [ns, ms] = k.split(","); v += c * zernikePoly(parseInt(ns), parseInt(ms), rho, theta); }
    s[iy * sz + ix] = v;
  }
  return s;
}

// ============================================================
// PLACIDO CANVAS
// ============================================================

function PlacidoCanvas({ coeffs, color, showRing, label, ringThick, ozMm, size = 220 }: { coeffs: ZC; color: string; showRing: boolean; label: string; ringThick?: number; ozMm?: number; size?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const gs = 101;
  const draw = useCallback(() => {
    const c = ref.current; if (!c) return; const ctx = c.getContext("2d"); if (!ctx) return;
    const dpr = window.devicePixelRatio || 1; c.width = size * dpr; c.height = size * dpr; ctx.scale(dpr, dpr);
    ctx.fillStyle = "#0A1628"; ctx.fillRect(0, 0, size, size);
    const surf = computeSurf(coeffs, gs), cx = size / 2, cy = size / 2, rad = size * 0.42;
    ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();
    for (let i = 1; i <= 12; i++) {
      const tR = i / 13; ctx.strokeStyle = color; ctx.lineWidth = 1.1; ctx.globalAlpha = 0.85; ctx.beginPath();
      for (let a = 0; a < 360; a++) {
        const ang = (a / 360) * Math.PI * 2; let px = tR * Math.cos(ang), py = tR * Math.sin(ang);
        const ix = Math.round(((px + 1) / 2) * (gs - 1)), iy = Math.round(((py + 1) / 2) * (gs - 1));
        const ixC = Math.max(1, Math.min(gs - 2, ix)), iyC = Math.max(1, Math.min(gs - 2, iy));
        const v = surf[iyC * gs + ixC];
        if (!isNaN(v)) { const dx = (surf[iyC * gs + Math.min(ixC + 1, gs - 1)] - surf[iyC * gs + Math.max(ixC - 1, 0)]) / 2; const dy = (surf[Math.min(iyC + 1, gs - 1) * gs + ixC] - surf[Math.max(iyC - 1, 0) * gs + ixC]) / 2; px += (isNaN(dx) ? 0 : dx) * 0.03; py += (isNaN(dy) ? 0 : dy) * 0.03; }
        const sx = cx + px * rad, sy = cy + py * rad; a === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
      }
      ctx.closePath(); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    if (showRing) {
      const ringRadius = rad * ((ozMm || 6) / 12);
      ctx.strokeStyle = "#FFB020"; ctx.lineWidth = 2 + (ringThick || 200) / 200; ctx.setLineDash([6, 4]); ctx.globalAlpha = 0.7;
      ctx.beginPath(); ctx.arc(cx, cy, ringRadius, (30 * Math.PI) / 180, (330 * Math.PI) / 180); ctx.stroke();
      ctx.setLineDash([]); ctx.globalAlpha = 1;
    }
    ctx.fillStyle = "#94A3B8"; ctx.font = "10px 'JetBrains Mono', monospace"; ctx.textAlign = "center"; ctx.fillText(label, cx, size - 6);
  }, [coeffs, color, showRing, label, size, ringThick, ozMm]);
  useEffect(() => { draw(); }, [draw]);
  return <canvas ref={ref} style={{ width: size, height: size }} className="rounded-lg border border-border/30" />;
}

// ============================================================
// METRIC BAR
// ============================================================

function MetricBar({ label, preValue, postValue, unit, reductionPct, maxValue, color }: { label: string; preValue: number; postValue: number; unit: string; reductionPct: number; maxValue: number; color: string }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs"><span className="text-muted-foreground font-mono">{label}</span><span className="font-mono" style={{ color }}>-{reductionPct.toFixed(1)}%</span></div>
      <div className="space-y-1">
        <div className="flex items-center gap-2"><span className="text-[10px] text-muted-foreground w-8">PRÉ</span><div className="flex-1 h-3 bg-muted/30 rounded-sm overflow-hidden"><div className="h-full rounded-sm transition-all duration-500" style={{ width: `${Math.min((preValue / maxValue) * 100, 100)}%`, backgroundColor: "#FF6B6B" }} /></div><span className="text-[10px] font-mono text-muted-foreground w-16 text-right">{preValue.toFixed(3)} {unit}</span></div>
        <div className="flex items-center gap-2"><span className="text-[10px] text-muted-foreground w-8">PÓS</span><div className="flex-1 h-3 bg-muted/30 rounded-sm overflow-hidden"><div className="h-full rounded-sm transition-all duration-500" style={{ width: `${Math.min((postValue / maxValue) * 100, 100)}%`, backgroundColor: color }} /></div><span className="text-[10px] font-mono text-muted-foreground w-16 text-right">{postValue.toFixed(3)} {unit}</span></div>
      </div>
    </div>
  );
}

// ============================================================
// MAIN PAGE
// ============================================================

export default function Simulacao() {
  const [pheno, setPheno] = useState<PhenoKey>("duck");
  const [comaSlider, setComaSlider] = useState([0]);
  const [thickSlider, setThickSlider] = useState([1]);
  const [oz, setOz] = useState<OZ>("6");

  const coma: ComaLevel = comaSlider[0] <= 33 ? "low" : comaSlider[0] <= 66 ? "medium" : "high";
  const thickIdx = Math.min(Math.max(Math.round(thickSlider[0] / 25), 0), 4);
  const thick = thicknesses[thickIdx];
  const thickNum = parseInt(thick);
  const ozNum = parseInt(oz);

  const data: SimResult = simData[pheno][coma][oz][thick];
  const info = phenoInfo[pheno];

  const preCoeffs = useMemo(() => getPhenoZernike(pheno, coma), [pheno, coma]);
  const ringFx = useMemo(() => getRingFx(thickNum, ozNum), [thickNum, ozNum]);
  const postCoeffs = useMemo(() => applyRing(preCoeffs, ringFx), [preCoeffs, ringFx]);

  // Espessura mínima para regularização nesta ZO
  const minThick = useMemo(() => {
    for (const t of thicknesses) {
      if (simData[pheno][coma][oz][t].central_regularization) return t;
    }
    return null;
  }, [pheno, coma, oz]);

  // Count regularized per OZ
  const ozStats = useMemo(() => {
    const stats: Record<OZ, { total: number; regularized: number }> = { "5": { total: 0, regularized: 0 }, "6": { total: 0, regularized: 0 }, "7": { total: 0, regularized: 0 } };
    for (const z of opticalZones) {
      for (const p of allPhenos) for (const c of allComa) for (const t of thicknesses) {
        stats[z].total++;
        if (simData[p][c][z][t].central_regularization) stats[z].regularized++;
      }
    }
    return stats;
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 pb-16">
        {/* Hero */}
        <section className="container py-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="flex items-center gap-3 mb-2">
              <FlaskConical className="w-6 h-6 text-primary" />
              <Badge variant="outline" className="text-xs font-mono border-primary/40 text-primary">225 CENÁRIOS</Badge>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2" style={{ fontFamily: "var(--font-heading)" }}>
              Simulação: Anel 300°
            </h1>
            <p className="text-muted-foreground max-w-3xl text-sm leading-relaxed">
              Teste o efeito de <strong className="text-foreground">espessura</strong> (150–350µm) e <strong className="text-foreground">zona óptica</strong> (5mm, 6mm, 7mm) do anel Cornealring 300° sobre cada fenótipo de ceratocone.
              Modelo Zernike — geometria pura, sem biomecânica.
            </p>
          </motion.div>
        </section>

        {/* Controls + Visualization */}
        <section className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left panel */}
            <div className="lg:col-span-4 space-y-4">
              {/* Phenotype */}
              <Card className="glass-panel border-border/50">
                <CardHeader className="pb-2"><CardTitle className="text-sm font-mono flex items-center gap-2"><Target className="w-4 h-4 text-primary" />FENÓTIPO</CardTitle></CardHeader>
                <CardContent className="space-y-1.5">
                  {allPhenos.map((k) => (
                    <button key={k} onClick={() => setPheno(k)} className={`w-full text-left px-3 py-2 rounded-lg border transition-all text-sm ${pheno === k ? "border-primary/60 bg-primary/10" : "border-border/30 hover:border-border/60 hover:bg-accent/30"}`}>
                      <span className="flex items-center gap-2"><span>{phenoInfo[k].emoji}</span><span className={pheno === k ? "text-foreground font-medium" : "text-muted-foreground"}>{phenoInfo[k].label}</span></span>
                    </button>
                  ))}
                </CardContent>
              </Card>

              {/* Coma */}
              <Card className="glass-panel border-border/50">
                <CardHeader className="pb-2"><CardTitle className="text-sm font-mono flex items-center gap-2"><TrendingDown className="w-4 h-4 text-primary" />NÍVEL DE COMA</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  <Slider value={comaSlider} onValueChange={setComaSlider} max={100} step={1} />
                  <div className="flex justify-between text-[10px] font-mono text-muted-foreground"><span>Baixo</span><span>Médio</span><span>Alto</span></div>
                  <div className="text-center"><Badge variant="outline" className="font-mono text-xs" style={{ borderColor: info.color, color: info.color }}>{comaLabels[coma]}</Badge></div>
                </CardContent>
              </Card>

              {/* Thickness */}
              <Card className="glass-panel border-border/50 border-amber-500/30">
                <CardHeader className="pb-2"><CardTitle className="text-sm font-mono flex items-center gap-2"><Ruler className="w-4 h-4 text-amber-400" />ESPESSURA DO ANEL</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  <Slider value={thickSlider} onValueChange={setThickSlider} max={100} step={1} />
                  <div className="flex justify-between text-[10px] font-mono text-muted-foreground"><span>150µm</span><span>200</span><span>250</span><span>300</span><span>350µm</span></div>
                  <div className="text-center"><Badge className="font-mono text-sm bg-amber-500/20 text-amber-400 border-amber-500/40">{thick}µm</Badge></div>
                </CardContent>
              </Card>

              {/* Optical Zone */}
              <Card className="glass-panel border-border/50 border-sky-500/30">
                <CardHeader className="pb-2"><CardTitle className="text-sm font-mono flex items-center gap-2"><Circle className="w-4 h-4 text-sky-400" />ZONA ÓPTICA</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-3 gap-2">
                    {opticalZones.map((z) => (
                      <button
                        key={z}
                        onClick={() => setOz(z)}
                        className={`py-3 px-2 rounded-lg border text-center transition-all ${oz === z ? "border-sky-500/60 bg-sky-500/10" : "border-border/30 hover:border-border/60 hover:bg-accent/30"}`}
                      >
                        <p className={`text-lg font-bold font-mono ${oz === z ? "text-sky-400" : "text-muted-foreground"}`}>{z}mm</p>
                        <p className="text-[9px] text-muted-foreground mt-0.5">{ozStats[z].regularized}/{ozStats[z].total} reg.</p>
                      </button>
                    ))}
                  </div>
                  <div className="text-[10px] text-muted-foreground text-center">
                    ZO menor → mais potente · ZO maior → mais uniforme
                  </div>
                </CardContent>
              </Card>

              {/* Verdict */}
              <Card className={`border ${data.central_regularization ? "border-emerald-500/40 bg-emerald-500/5" : "border-red-500/40 bg-red-500/5"}`}>
                <CardContent className="pt-4 pb-4">
                  <div className="flex items-center gap-3">
                    {data.central_regularization ? <CheckCircle2 className="w-7 h-7 text-emerald-400 shrink-0" /> : <XCircle className="w-7 h-7 text-red-400 shrink-0" />}
                    <div>
                      <p className="text-sm font-semibold">{data.central_regularization ? "REGULARIZADO" : "NÃO REGULARIZADO"}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">Reg: {data.post_regularity.toFixed(4)} (limiar: 0.85) · +{data.regularity_improvement_pct.toFixed(1)}%</p>
                      <p className="text-[10px] text-sky-400 mt-0.5">ZO: {oz}mm · Espessura: {thick}µm</p>
                      {minThick && <p className="text-[10px] text-primary mt-1">Espessura mínima (ZO {oz}mm): {minThick}µm</p>}
                      {!minThick && <p className="text-[10px] text-red-400 mt-1">Nenhuma espessura testada regulariza nesta ZO</p>}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right panel */}
            <div className="lg:col-span-8 space-y-4">
              {/* Placido rings */}
              <Card className="glass-panel border-border/50">
                <CardHeader className="pb-2"><CardTitle className="text-sm font-mono">ANÉIS DE PLACIDO — {info.label.toUpperCase()} · ZO {oz}mm · {thick}µm</CardTitle></CardHeader>
                <CardContent>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <div className="text-center"><p className="text-xs font-mono text-muted-foreground mb-2">PRÉ-OPERATÓRIO</p><PlacidoCanvas coeffs={preCoeffs} color={info.color} showRing={false} label={`Reg: ${data.pre_regularity.toFixed(4)}`} ozMm={ozNum} size={220} /></div>
                    <ArrowRight className="w-5 h-5 text-primary shrink-0 hidden sm:block" />
                    <div className="text-center"><p className="text-xs font-mono text-emerald-400 mb-2">PÓS (ZO {oz}mm · {thick}µm)</p><PlacidoCanvas coeffs={postCoeffs} color="#00D68F" showRing={true} ringThick={thickNum} ozMm={ozNum} label={`Reg: ${data.post_regularity.toFixed(4)}`} size={220} /></div>
                  </div>
                </CardContent>
              </Card>

              {/* Tabs */}
              <Tabs defaultValue="aberrations">
                <TabsList className="w-full grid grid-cols-4">
                  <TabsTrigger value="aberrations" className="text-xs font-mono">ABERRAÇÕES</TabsTrigger>
                  <TabsTrigger value="thickness" className="text-xs font-mono">ESPESSURA</TabsTrigger>
                  <TabsTrigger value="oz_compare" className="text-xs font-mono">ZO COMPARADA</TabsTrigger>
                  <TabsTrigger value="heatmap" className="text-xs font-mono">MAPA GLOBAL</TabsTrigger>
                </TabsList>

                <TabsContent value="aberrations">
                  <Card className="glass-panel border-border/50">
                    <CardContent className="pt-4 space-y-4">
                      <MetricBar label="RMS Total" preValue={data.pre_rms_total} postValue={data.post_rms_total} unit="µm" reductionPct={data.rms_reduction_pct} maxValue={6} color={info.color} />
                      <MetricBar label="Coma (Z3,±1)" preValue={data.pre_rms_coma} postValue={data.post_rms_coma} unit="µm" reductionPct={data.coma_reduction_pct} maxValue={4} color="#00D68F" />
                      <MetricBar label="Astigmatismo (Z2,±2)" preValue={data.pre_astigmatism} postValue={data.post_astigmatism} unit="µm" reductionPct={data.astig_reduction_pct} maxValue={4} color="#A78BFA" />
                      <MetricBar label="HOA (3ª+ ordem)" preValue={data.pre_rms_hoa} postValue={data.post_rms_hoa} unit="µm" reductionPct={data.hoa_reduction_pct} maxValue={5} color="#FFB020" />
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="thickness">
                  <Card className="glass-panel border-border/50">
                    <CardHeader className="pb-2"><CardTitle className="text-xs font-mono">REGULARIDADE POR ESPESSURA — {info.label.toUpperCase()} · ZO {oz}mm</CardTitle></CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs font-mono">
                          <thead><tr className="border-b border-border/30"><th className="text-left py-2 text-muted-foreground">Espessura</th>{allComa.map(c => <th key={c} className="text-center py-2 text-muted-foreground">{comaShort[c]}</th>)}</tr></thead>
                          <tbody>
                            {thicknesses.map(t => (
                              <tr key={t} className={`border-b border-border/20 ${t === thick ? "bg-amber-500/5" : ""}`}>
                                <td className="py-2 text-amber-400">{t}µm</td>
                                {allComa.map(c => { const d = simData[pheno][c][oz][t]; return (
                                  <td key={c} className="text-center py-2">{d.central_regularization ? <span className="inline-flex items-center gap-1 text-emerald-400"><CheckCircle2 className="w-3 h-3" />{d.post_regularity.toFixed(3)}</span> : <span className="inline-flex items-center gap-1 text-red-400"><XCircle className="w-3 h-3" />{d.post_regularity.toFixed(3)}</span>}</td>
                                ); })}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="mt-3 text-[10px] text-muted-foreground">
                        Redução de coma: {thicknesses.map(t => `${t}µm → ${simData[pheno][coma][oz][t].coma_reduction_pct.toFixed(0)}%`).join(" · ")}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="oz_compare">
                  <Card className="glass-panel border-border/50">
                    <CardHeader className="pb-2"><CardTitle className="text-xs font-mono">COMPARAÇÃO ENTRE ZONAS ÓPTICAS — {info.label.toUpperCase()} · {thick}µm</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                      {/* OZ comparison table */}
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs font-mono">
                          <thead>
                            <tr className="border-b border-border/30">
                              <th className="text-left py-2 text-muted-foreground">Métrica</th>
                              {opticalZones.map(z => <th key={z} className={`text-center py-2 ${z === oz ? "text-sky-400" : "text-muted-foreground"}`}>ZO {z}mm</th>)}
                            </tr>
                          </thead>
                          <tbody>
                            {[
                              { label: "Regularidade", key: "post_regularity" as const, fmt: (v: number) => v.toFixed(4) },
                              { label: "Melhoria Reg.", key: "regularity_improvement_pct" as const, fmt: (v: number) => `+${v.toFixed(1)}%` },
                              { label: "Red. RMS Total", key: "rms_reduction_pct" as const, fmt: (v: number) => `${v.toFixed(1)}%` },
                              { label: "Red. Coma", key: "coma_reduction_pct" as const, fmt: (v: number) => `${v.toFixed(1)}%` },
                              { label: "Red. HOA", key: "hoa_reduction_pct" as const, fmt: (v: number) => `${v.toFixed(1)}%` },
                              { label: "Red. Astig.", key: "astig_reduction_pct" as const, fmt: (v: number) => `${v.toFixed(1)}%` },
                            ].map(({ label, key, fmt }) => (
                              <tr key={key} className="border-b border-border/20">
                                <td className="py-2 text-muted-foreground">{label}</td>
                                {opticalZones.map(z => {
                                  const d = simData[pheno][coma][z][thick];
                                  const val = d[key];
                                  const isReg = key === "post_regularity" && d.central_regularization;
                                  return (
                                    <td key={z} className={`text-center py-2 ${z === oz ? "font-bold" : ""} ${isReg ? "text-emerald-400" : key === "post_regularity" && !d.central_regularization ? "text-red-400" : ""}`}>
                                      {fmt(val)}
                                    </td>
                                  );
                                })}
                              </tr>
                            ))}
                            <tr className="border-b border-border/20">
                              <td className="py-2 text-muted-foreground">Regularizado?</td>
                              {opticalZones.map(z => {
                                const d = simData[pheno][coma][z][thick];
                                return (
                                  <td key={z} className="text-center py-2">
                                    {d.central_regularization
                                      ? <span className="inline-flex items-center gap-1 text-emerald-400"><CheckCircle2 className="w-3 h-3" />SIM</span>
                                      : <span className="inline-flex items-center gap-1 text-red-400"><XCircle className="w-3 h-3" />NÃO</span>}
                                  </td>
                                );
                              })}
                            </tr>
                          </tbody>
                        </table>
                      </div>

                      {/* Min thickness per OZ */}
                      <div className="pt-3 border-t border-border/30">
                        <p className="text-xs font-mono text-muted-foreground mb-2">ESPESSURA MÍNIMA POR ZONA ÓPTICA — {info.label.toUpperCase()}</p>
                        <div className="grid grid-cols-3 gap-3">
                          {opticalZones.map(z => {
                            const mins = allComa.map(c => { for (const t of thicknesses) { if (simData[pheno][c][z][t].central_regularization) return t; } return null; });
                            return (
                              <div key={z} className={`p-3 rounded-lg border text-center ${z === oz ? "border-sky-500/40 bg-sky-500/5" : "border-border/20 bg-muted/5"}`}>
                                <p className={`text-lg font-bold font-mono ${z === oz ? "text-sky-400" : "text-muted-foreground"}`}>ZO {z}mm</p>
                                {allComa.map((c, i) => (
                                  <p key={c} className={`text-[11px] font-mono mt-1 ${mins[i] ? "text-emerald-400" : "text-red-400"}`}>
                                    {comaShort[c]}: {mins[i] ? `${mins[i]}µm` : "N/A"}
                                  </p>
                                ))}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Visual comparison of Placido rings across OZ */}
                      <div className="pt-3 border-t border-border/30">
                        <p className="text-xs font-mono text-muted-foreground mb-3">ANÉIS DE PLACIDO PÓS — {info.label.toUpperCase()} · {thick}µm</p>
                        <div className="flex flex-wrap justify-center gap-3">
                          {opticalZones.map(z => {
                            const rFx = getRingFx(thickNum, parseInt(z));
                            const pCoeffs = applyRing(preCoeffs, rFx);
                            const d = simData[pheno][coma][z][thick];
                            return (
                              <div key={z} className="text-center">
                                <p className={`text-xs font-mono mb-1 ${z === oz ? "text-sky-400" : "text-muted-foreground"}`}>ZO {z}mm</p>
                                <PlacidoCanvas
                                  coeffs={pCoeffs}
                                  color={d.central_regularization ? "#00D68F" : "#FF6B6B"}
                                  showRing={true}
                                  ringThick={thickNum}
                                  ozMm={parseInt(z)}
                                  label={`Reg: ${d.post_regularity.toFixed(4)}`}
                                  size={160}
                                />
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="heatmap">
                  <Card className="glass-panel border-border/50">
                    <CardHeader className="pb-2"><CardTitle className="text-xs font-mono">MAPA GLOBAL — ZO {oz}mm · {thick}µm</CardTitle></CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs font-mono">
                          <thead><tr className="border-b border-border/30"><th className="text-left py-2 text-muted-foreground">Fenótipo</th>{allComa.map(c => <th key={c} className="text-center py-2 text-muted-foreground">{comaShort[c]}</th>)}</tr></thead>
                          <tbody>
                            {allPhenos.map(p => (
                              <tr key={p} className={`border-b border-border/20 ${p === pheno ? "bg-primary/5" : ""}`}>
                                <td className="py-2.5"><span className="flex items-center gap-1.5"><span>{phenoInfo[p].emoji}</span><span style={{ color: phenoInfo[p].color }}>{phenoInfo[p].label.split(" ")[0]}</span></span></td>
                                {allComa.map(c => { const d = simData[p][c][oz][thick]; return (
                                  <td key={c} className="text-center py-2.5">{d.central_regularization ? <span className="text-emerald-400">{d.post_regularity.toFixed(3)} ✓</span> : <span className="text-red-400">{d.post_regularity.toFixed(3)} ✗</span>}</td>
                                ); })}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      {/* Min thickness table per OZ */}
                      <div className="mt-4 pt-3 border-t border-border/30">
                        <p className="text-xs font-mono text-muted-foreground mb-2">ESPESSURA MÍNIMA — ZO {oz}mm:</p>
                        <div className="grid grid-cols-5 gap-2">
                          {allPhenos.map(p => {
                            const mins = allComa.map(c => { for (const t of thicknesses) { if (simData[p][c][oz][t].central_regularization) return t; } return null; });
                            return (
                              <div key={p} className="text-center p-2 rounded bg-muted/10 border border-border/20">
                                <p className="text-base mb-1">{phenoInfo[p].emoji}</p>
                                <p className="text-[10px] font-mono" style={{ color: phenoInfo[p].color }}>{phenoInfo[p].label.split(" ")[0]}</p>
                                {mins.map((m, i) => <p key={i} className={`text-[10px] font-mono ${m ? "text-emerald-400" : "text-red-400"}`}>{["B", "M", "A"][i]}: {m ? `${m}µm` : "N/A"}</p>)}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>

        {/* Analysis */}
        <section className="container py-10">
          <Card className="glass-panel border-primary/30">
            <CardHeader><CardTitle className="text-lg flex items-center gap-2" style={{ fontFamily: "var(--font-heading)" }}><Info className="w-5 h-5 text-primary" />Análise: Zona Óptica × Espessura × Coma</CardTitle></CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-sky-500/5 border border-sky-500/20">
                  <p className="font-semibold text-sky-400 mb-2">ZO 5mm — Mais Potente</p>
                  <p>Regulariza <strong className="text-foreground">{ozStats["5"].regularized} de {ozStats["5"].total} cenários</strong> ({(ozStats["5"].regularized / ozStats["5"].total * 100).toFixed(0)}%). Efeito mais concentrado centralmente. Melhor para coma alto — é a única ZO que regulariza Nipple e Duck com coma alto (300µm). Porém, pode sobre-corrigir em cenários de coma baixo.</p>
                </div>
                <div className="p-4 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
                  <p className="font-semibold text-emerald-400 mb-2">ZO 6mm — Equilíbrio</p>
                  <p>Regulariza <strong className="text-foreground">{ozStats["6"].regularized} de {ozStats["6"].total} cenários</strong> ({(ozStats["6"].regularized / ozStats["6"].total * 100).toFixed(0)}%). Bom equilíbrio entre potência e uniformidade. Referência clínica padrão. Eficaz para coma baixo e médio, mas insuficiente para coma alto na maioria dos fenótipos.</p>
                </div>
                <div className="p-4 rounded-lg bg-violet-500/5 border border-violet-500/20">
                  <p className="font-semibold text-violet-400 mb-2">ZO 7mm — Mais Uniforme</p>
                  <p>Regulariza <strong className="text-foreground">{ozStats["7"].regularized} de {ozStats["7"].total} cenários</strong> ({(ozStats["7"].regularized / ozStats["7"].total * 100).toFixed(0)}%). Distribuição mais homogênea, menor risco de sobre-correção. Ideal para coma baixo. Requer espessuras maiores para compensar a menor potência em coma médio/alto.</p>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                <p className="font-semibold text-primary mb-2">Conclusão</p>
                <p>A zona óptica é um <strong className="text-emerald-400">fator determinante</strong> na eficácia do anel 300°. Com coma baixo, todas as ZO funcionam. Com coma médio, ZO 5mm precisa de menos espessura que ZO 7mm para regularizar. Com coma alto, apenas ZO 5mm consegue regularizar alguns fenótipos. A relação é inversamente proporcional ao quadrado da ZO: <strong className="text-sky-400">ZO 5mm tem ~1.44× mais potência que ZO 6mm e ~2.04× mais que ZO 7mm</strong>. A escolha ideal depende do trade-off entre potência (ZO menor) e uniformidade/conforto (ZO maior).</p>
              </div>
              <p className="text-xs text-muted-foreground/70 italic">Modelo matemático puro (Zernike). Fatores biomecânicos podem alterar os limiares in vivo.</p>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
