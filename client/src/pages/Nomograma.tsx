/**
 * Design: "Instrumentação Cirúrgica Digital"
 * Nomograma interativo com wizard de decisão step-by-step.
 * Fluxo: Identificar Fenótipo → Resultado com recomendação de ICRS.
 */
import { useState, useCallback } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Crosshair, RotateCcw, ChevronRight, ArrowLeft, CheckCircle2, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import { nomogramSteps, phenotypes } from "@/lib/phenotypeData";
import type { Phenotype } from "@/lib/phenotypeData";

export default function Nomograma() {
  const [currentStepId, setCurrentStepId] = useState(1);
  const [history, setHistory] = useState<number[]>([]);
  const [result, setResult] = useState<Phenotype | null>(null);
  const [showNormal, setShowNormal] = useState(false);

  const currentStep = nomogramSteps.find((s) => s.id === currentStepId);

  const handleOption = useCallback(
    (nextStep?: number, resultId?: string, phenotypeId?: string) => {
      if (resultId === "normal") {
        setShowNormal(true);
        return;
      }
      if (phenotypeId) {
        const found = phenotypes.find((p) => p.id === phenotypeId);
        if (found) {
          setResult(found);
          return;
        }
      }
      if (nextStep) {
        setHistory((prev) => [...prev, currentStepId]);
        setCurrentStepId(nextStep);
      }
    },
    [currentStepId]
  );

  const handleBack = useCallback(() => {
    if (result) {
      setResult(null);
      return;
    }
    if (showNormal) {
      setShowNormal(false);
      return;
    }
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory((h) => h.slice(0, -1));
      setCurrentStepId(prev);
    }
  }, [result, showNormal, history]);

  const handleReset = useCallback(() => {
    setCurrentStepId(1);
    setHistory([]);
    setResult(null);
    setShowNormal(false);
  }, []);

  const canGoBack = history.length > 0 || result !== null || showNormal;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-16">
        <div className="container max-w-4xl">
          {/* Title */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center">
                <Crosshair className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1
                  className="text-2xl font-bold tracking-tight"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Nomograma Interativo
                </h1>
                <p className="text-sm text-muted-foreground">
                  Siga o fluxo de decisão para identificar o fenótipo e a recomendação de ICRS
                </p>
              </div>
            </div>

            {/* Progress */}
            <div className="flex items-center gap-2 text-xs text-muted-foreground" style={{ fontFamily: "var(--font-mono)" }}>
              <span className="text-primary">
                {result ? "RESULTADO" : showNormal ? "RESULTADO" : `PASSO ${history.length + 1}`}
              </span>
              <span>·</span>
              <span>{result ? "Recomendação de ICRS" : showNormal ? "Córnea possivelmente normal" : currentStep?.question}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-3 mb-6">
            <Button
              variant="outline"
              size="sm"
              onClick={handleBack}
              disabled={!canGoBack}
              className="gap-1.5 bg-transparent"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleReset}
              className="gap-1.5 bg-transparent"
            >
              <RotateCcw className="w-4 h-4" />
              Reiniciar
            </Button>
          </div>

          {/* Content */}
          <AnimatePresence mode="wait">
            {result ? (
              <ResultPanel key="result" phenotype={result} onReset={handleReset} />
            ) : showNormal ? (
              <NormalPanel key="normal" onReset={handleReset} />
            ) : currentStep ? (
              <StepPanel
                key={currentStep.id}
                step={currentStep}
                onOption={handleOption}
              />
            ) : null}
          </AnimatePresence>

          {/* Disclaimer */}
          <div className="mt-12 glass-panel rounded-lg p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              Este nomograma é uma ferramenta educativa de apoio à decisão e não substitui
              o julgamento clínico do cirurgião. As recomendações são baseadas em literatura
              científica e devem ser validadas com dados tomográficos completos do paciente.
              Sempre considere K médio, paquimetria mínima, classificação de Amsler-Krumeich
              e demais parâmetros clínicos antes da decisão cirúrgica.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

function StepPanel({
  step,
  onOption,
}: {
  step: (typeof nomogramSteps)[0];
  onOption: (nextStep?: number, result?: string, phenotypeId?: string) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.3 }}
    >
      <div className="glass-panel rounded-xl p-8 mb-6">
        <h2
          className="text-xl font-semibold mb-2"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {step.question}
        </h2>
        <p className="text-sm text-muted-foreground mb-8">{step.description}</p>

        <div className="grid gap-3">
          {step.options.map((opt, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => onOption(opt.nextStep, opt.result, opt.phenotypeId)}
              className="w-full text-left p-5 rounded-lg border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                    {opt.label}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">{opt.description}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0 ml-4" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ResultPanel({
  phenotype,
  onReset,
}: {
  phenotype: Phenotype;
  onReset: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4 }}
    >
      {/* Result Header */}
      <div
        className="glass-panel rounded-xl p-8 mb-6 border-l-4"
        style={{ borderLeftColor: phenotype.color }}
      >
        <div className="flex items-center gap-3 mb-4">
          <CheckCircle2 className="w-6 h-6" style={{ color: phenotype.color }} />
          <span
            className="text-sm font-semibold tracking-wider uppercase"
            style={{ color: phenotype.color, fontFamily: "var(--font-mono)" }}
          >
            Fenótipo Identificado
          </span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <h2
              className="text-3xl font-bold mb-1"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {phenotype.emoji} {phenotype.name}
            </h2>
            <p
              className="text-lg text-muted-foreground mb-4"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {phenotype.nameEn}
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {phenotype.description}
            </p>
          </div>
          <div className="lg:w-64 shrink-0">
            <div className="rounded-xl overflow-hidden border border-border">
              <img
                src={phenotype.imageUrl}
                alt={`Padrão de Placido - ${phenotype.name}`}
                className="w-full h-48 lg:h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ICRS Recommendation */}
      <div className="glass-panel rounded-xl p-8 mb-6">
        <h3
          className="text-xl font-semibold mb-6 flex items-center gap-2"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          <Crosshair className="w-5 h-5 text-primary" />
          Recomendação de ICRS
        </h3>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {[
            { label: "Segmentos", value: phenotype.segments },
            { label: "Espessura", value: phenotype.thickness },
            { label: "Arco", value: phenotype.arcLength },
            { label: "Zona Óptica", value: phenotype.opticalZone },
            { label: "Assimetria", value: phenotype.asymmetry },
            { label: "K Médio", value: phenotype.kMeanRange },
          ].map((item) => (
            <div
              key={item.label}
              className="p-4 rounded-lg bg-muted/30 border border-border"
            >
              <p
                className="text-xs text-muted-foreground mb-1 uppercase tracking-wider"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {item.label}
              </p>
              <p className="font-semibold text-foreground">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <div>
            <h4
              className="text-sm font-semibold text-primary mb-2 uppercase tracking-wider"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Posicionamento
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {phenotype.positioning}
            </p>
          </div>
          <div>
            <h4
              className="text-sm font-semibold text-primary mb-2 uppercase tracking-wider"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Mecanismo de Ação
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {phenotype.mechanism}
            </p>
          </div>
          <div>
            <h4
              className="text-sm font-semibold text-primary mb-2 uppercase tracking-wider"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Padrão de Placido
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {phenotype.placidoPattern}
            </p>
          </div>
          <div>
            <h4
              className="text-sm font-semibold text-primary mb-2 uppercase tracking-wider"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Alinhamento dos Eixos
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {phenotype.axisAlignment}
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <Button onClick={onReset} className="gap-2">
          <RotateCcw className="w-4 h-4" />
          Novo Caso
        </Button>
        <Link href="/fenotipos">
          <Button variant="outline" className="gap-2 bg-transparent">
            Ver Todos os Fenótipos
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}

function NormalPanel({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4 }}
    >
      <div className="glass-panel rounded-xl p-8 mb-6 border-l-4 border-l-emerald-500">
        <div className="flex items-center gap-3 mb-4">
          <CheckCircle2 className="w-6 h-6 text-emerald-500" />
          <span
            className="text-sm font-semibold tracking-wider uppercase text-emerald-500"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Resultado
          </span>
        </div>
        <h2
          className="text-2xl font-bold mb-4"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Córnea Possivelmente Normal
        </h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Os anéis de Placido não apresentam distorção significativa compatível com
          ceratocone. No entanto, recomenda-se confirmação com topografia computadorizada
          e avaliação tomográfica completa para descartar ceratocone subclínico ou
          ectasia inicial.
        </p>
        <p className="text-sm text-muted-foreground">
          Caso haja suspeita clínica, considere repetir o exame e avaliar índices
          tomográficos como BAD-D, paquimetria e elevação posterior.
        </p>
      </div>
      <Button onClick={onReset} className="gap-2">
        <RotateCcw className="w-4 h-4" />
        Novo Caso
      </Button>
    </motion.div>
  );
}
