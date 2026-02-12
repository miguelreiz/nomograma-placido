/**
 * Design: "Instrumentação Cirúrgica Digital"
 * Página de referência com detalhes de cada fenótipo de ceratocone.
 * Layout de cards expandíveis com informações clínicas completas.
 */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, ChevronDown, Crosshair, Eye, Ruler, Target } from "lucide-react";
import Header from "@/components/Header";
import { phenotypes } from "@/lib/phenotypeData";
import type { Phenotype } from "@/lib/phenotypeData";

export default function Fenotipos() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-16">
        <div className="container max-w-5xl">
          {/* Title */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1
                  className="text-2xl font-bold tracking-tight"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Fenótipos de Ceratocone
                </h1>
                <p className="text-sm text-muted-foreground">
                  Classificação morfológica baseada nos padrões de Placido (Alfonso/Fernandez-Vega)
                </p>
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="glass-panel rounded-xl overflow-hidden mb-12">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 font-semibold text-muted-foreground" style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.05em" }}>
                      FENÓTIPO
                    </th>
                    <th className="text-left p-4 font-semibold text-muted-foreground" style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.05em" }}>
                      SEGMENTOS
                    </th>
                    <th className="text-left p-4 font-semibold text-muted-foreground" style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.05em" }}>
                      ESPESSURA
                    </th>
                    <th className="text-left p-4 font-semibold text-muted-foreground" style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.05em" }}>
                      ASSIMETRIA
                    </th>
                    <th className="text-left p-4 font-semibold text-muted-foreground" style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.05em" }}>
                      ARCO
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {phenotypes.map((p) => (
                    <tr key={p.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: p.color }}
                          />
                          <span className="font-medium">{p.name}</span>
                          <span className="text-xs text-muted-foreground" style={{ fontFamily: "var(--font-mono)" }}>
                            ({p.nameEn})
                          </span>
                        </div>
                      </td>
                      <td className="p-4" style={{ fontFamily: "var(--font-mono)" }}>{p.segments}</td>
                      <td className="p-4 text-xs" style={{ fontFamily: "var(--font-mono)" }}>{p.thickness}</td>
                      <td className="p-4">
                        <span
                          className="px-2 py-0.5 rounded text-xs border"
                          style={{
                            color: p.asymmetry === "simétrico" ? "#00D68F" : p.asymmetry === "assimétrico" ? "#FFB020" : "#F97316",
                            borderColor: p.asymmetry === "simétrico" ? "#00D68F40" : p.asymmetry === "assimétrico" ? "#FFB02040" : "#F9731640",
                            backgroundColor: p.asymmetry === "simétrico" ? "#00D68F15" : p.asymmetry === "assimétrico" ? "#FFB02015" : "#F9731615",
                            fontFamily: "var(--font-mono)",
                          }}
                        >
                          {p.asymmetry}
                        </span>
                      </td>
                      <td className="p-4" style={{ fontFamily: "var(--font-mono)" }}>{p.arcLength}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Phenotype Cards */}
          <div className="space-y-4">
            {phenotypes.map((p) => (
              <PhenotypeCard
                key={p.id}
                phenotype={p}
                isExpanded={expanded === p.id}
                onToggle={() => setExpanded(expanded === p.id ? null : p.id)}
              />
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-border/50">
        <div className="container">
          <p className="text-xs text-muted-foreground text-center">
            Referências: Alfonso JF, et al. Classification of keratoconus. Coskunseven E, et al. PT-ICRS in duck-type keratoconus (Indian J Ophthalmol 2022). Keraring AS nomogram (Mediphacos).
          </p>
        </div>
      </footer>
    </div>
  );
}

function PhenotypeCard({
  phenotype: p,
  isExpanded,
  onToggle,
}: {
  phenotype: Phenotype;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className="glass-panel rounded-xl overflow-hidden transition-colors"
      style={{ borderColor: isExpanded ? `${p.color}40` : undefined }}
    >
      {/* Header */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-4 p-6 text-left hover:bg-muted/20 transition-colors"
      >
        <div className="w-16 h-16 rounded-lg overflow-hidden border border-border shrink-0">
          <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3
              className="text-lg font-semibold"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {p.emoji} {p.name}
            </h3>
            <span
              className="text-xs px-2 py-0.5 rounded border"
              style={{
                color: p.color,
                borderColor: `${p.color}40`,
                backgroundColor: `${p.color}15`,
                fontFamily: "var(--font-mono)",
              }}
            >
              {p.nameEn}
            </span>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-1">{p.placidoPattern}</p>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-muted-foreground transition-transform shrink-0 ${
            isExpanded ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Expanded Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-border/50 pt-6">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Image */}
                <div className="lg:col-span-1">
                  <div className="rounded-xl overflow-hidden border border-border">
                    <img
                      src={p.imageUrl}
                      alt={`Padrão de Placido - ${p.name}`}
                      className="w-full aspect-square object-cover"
                    />
                  </div>
                </div>

                {/* Details */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Description */}
                  <div>
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2" style={{ fontFamily: "var(--font-mono)" }}>
                      <Eye className="w-4 h-4 text-primary" />
                      DESCRIÇÃO
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
                  </div>

                  {/* Placido Pattern */}
                  <div>
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2" style={{ fontFamily: "var(--font-mono)" }}>
                      <Target className="w-4 h-4 text-primary" />
                      PADRÃO DE PLACIDO
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{p.placidoPattern}</p>
                  </div>

                  {/* ICRS Recommendation */}
                  <div>
                    <h4 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ fontFamily: "var(--font-mono)" }}>
                      <Crosshair className="w-4 h-4 text-primary" />
                      RECOMENDAÇÃO DE ICRS
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {[
                        { label: "Segmentos", value: p.segments, icon: "◎" },
                        { label: "Espessura", value: p.thickness, icon: "▮" },
                        { label: "Arco", value: p.arcLength, icon: "◠" },
                        { label: "Zona Óptica", value: p.opticalZone, icon: "⊙" },
                      ].map((item) => (
                        <div key={item.label} className="p-3 rounded-lg bg-muted/30 border border-border">
                          <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1" style={{ fontFamily: "var(--font-mono)" }}>
                            {item.icon} {item.label}
                          </p>
                          <p className="text-sm font-medium">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Positioning & Mechanism */}
                  <div>
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2" style={{ fontFamily: "var(--font-mono)" }}>
                      <Ruler className="w-4 h-4 text-primary" />
                      POSICIONAMENTO
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.positioning}</p>

                    <h4 className="text-sm font-semibold mb-2" style={{ fontFamily: "var(--font-mono)" }}>
                      MECANISMO DE AÇÃO
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{p.mechanism}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
