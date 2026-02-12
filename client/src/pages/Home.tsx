/**
 * Design: "Instrumentação Cirúrgica Digital"
 * Home page com hero banner, PlacidoRings animados, overview dos fenótipos,
 * seção de Geometria de Jarade, e CTA para o nomograma interativo.
 */
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Eye, Target, Crosshair, Activity, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import PlacidoRings from "@/components/PlacidoRings";
import { phenotypes, HERO_IMAGE } from "@/lib/phenotypeData";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6 },
  }),
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-16">
        {/* Grid background */}
        <div className="absolute inset-0 grid-bg opacity-40" />

        {/* Hero image */}
        <div className="absolute inset-0 flex items-center justify-center opacity-25">
          <img
            src={HERO_IMAGE}
            alt="Anéis de Placido"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
        </div>

        <div className="container relative z-10">
          <div className="flex items-center gap-12 lg:gap-20">
            <div className="max-w-3xl flex-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium tracking-wide mb-6"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                <Activity className="w-3.5 h-3.5" />
                SISTEMA DE APOIO À DECISÃO CIRÚRGICA
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Nomograma Visual{" "}
                <span className="text-primary">de Placido</span>
                <br />
                <span className="text-2xl sm:text-3xl lg:text-4xl font-medium text-muted-foreground">
                  para Anéis Intracorneais
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-lg text-muted-foreground max-w-2xl mb-8 leading-relaxed"
              >
                Identifique o fenótipo de ceratocone através dos padrões de distorção
                dos anéis de Placido e receba recomendações personalizadas de segmentos
                de anel intracorneal (ICRS) baseadas em evidência científica.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <Link href="/nomograma">
                  <Button size="lg" className="gap-2 text-base font-semibold px-8">
                    <Crosshair className="w-5 h-5" />
                    Iniciar Nomograma
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/fenotipos">
                  <Button size="lg" variant="outline" className="gap-2 text-base bg-transparent border-border hover:bg-accent">
                    <BookOpen className="w-5 h-5" />
                    Ver Fenótipos
                  </Button>
                </Link>
              </motion.div>
            </div>

            {/* Animated Placido Rings */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, delay: 0.4 }}
              className="hidden lg:block shrink-0"
            >
              <PlacidoRings size={320} rings={10} animated />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            <motion.h2
              variants={fadeUp}
              custom={0}
              className="text-3xl font-bold tracking-tight mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Como Funciona
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={1}
              className="text-muted-foreground max-w-2xl mx-auto"
            >
              O nomograma guia o cirurgião através de um fluxo de decisão baseado
              na análise visual dos anéis de Placido refletidos na córnea.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: Eye,
                title: "1. Observar",
                desc: "Analise o padrão de distorção dos anéis de Placido refletidos na córnea do paciente.",
                color: "text-primary",
              },
              {
                icon: Target,
                title: "2. Classificar",
                desc: "Identifique o fenótipo (Snowman, Duck, Nipple, Bow-tie ou Croissant) baseado na forma dos anéis.",
                color: "text-emerald",
              },
              {
                icon: Crosshair,
                title: "3. Indicar",
                desc: "Receba a recomendação de ICRS: número de segmentos, espessura, arco e posicionamento.",
                color: "text-amber-alert",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                custom={i}
                className="glass-panel rounded-xl p-8 hover:border-primary/30 transition-colors group"
              >
                <div className="w-12 h-12 rounded-lg bg-card border border-border flex items-center justify-center mb-5 group-hover:glow-cyan transition-shadow">
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <h3
                  className="text-xl font-semibold mb-3"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Jarade Geometry Section */}
      <section className="py-24 relative border-t border-border/50">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <motion.h2
                  variants={fadeUp}
                  custom={0}
                  className="text-3xl font-bold tracking-tight mb-4"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Geometria do Túnel
                </motion.h2>
                <motion.p
                  variants={fadeUp}
                  custom={0}
                  className="text-xs text-primary font-medium tracking-wider uppercase mb-6"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  MODELO DE JARADE
                </motion.p>
                <motion.div variants={fadeUp} custom={1} className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    A córnea com ceratocone forma um <strong className="text-foreground">cone oblíquo</strong>.
                    Quando o laser cria o túnel circular, a secção transversal resulta em uma{" "}
                    <strong className="text-foreground">elipse</strong>, não um círculo perfeito.
                  </p>
                  <p>
                    O anel intracorneal rígido exerce uma força centrífuga (<strong className="text-foreground">Hoop Stress</strong>)
                    que tende a regularizar a elipse em um círculo, aplanando o cone.
                  </p>
                  <p>
                    Onde os anéis de Placido estão mais <strong className="text-foreground">apertados</strong> (ovais),
                    a espessura do anel deve ser maior para forçar a regularização.
                  </p>
                </motion.div>
              </div>

              {/* Visual comparison: Ellipse vs Circle */}
              <motion.div variants={fadeUp} custom={2} className="flex items-center justify-center gap-8">
                <div className="text-center">
                  <div className="glass-panel rounded-xl p-6 mb-3">
                    <svg width="160" height="160" viewBox="0 0 160 160">
                      <defs>
                        <linearGradient id="ellipse-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FFB020" />
                          <stop offset="100%" stopColor="#F97316" />
                        </linearGradient>
                      </defs>
                      {/* Elliptical rings (ceratocone) */}
                      {[1, 2, 3, 4, 5].map((i) => (
                        <ellipse
                          key={i}
                          cx="80"
                          cy="80"
                          rx={15 + i * 12}
                          ry={10 + i * 8}
                          fill="none"
                          stroke="url(#ellipse-grad)"
                          strokeWidth="1.5"
                          opacity={0.3 + i * 0.12}
                          transform="rotate(-15, 80, 80)"
                        />
                      ))}
                      <circle cx="80" cy="80" r="3" fill="#FFB020" />
                    </svg>
                  </div>
                  <p className="text-sm font-semibold text-amber-400" style={{ fontFamily: "var(--font-mono)" }}>
                    Ceratocone
                  </p>
                  <p className="text-xs text-muted-foreground">Túnel elíptico</p>
                </div>

                <div className="text-muted-foreground">
                  <ArrowRight className="w-8 h-8" />
                </div>

                <div className="text-center">
                  <div className="glass-panel rounded-xl p-6 mb-3">
                    <svg width="160" height="160" viewBox="0 0 160 160">
                      <defs>
                        <linearGradient id="circle-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#00B4D8" />
                          <stop offset="100%" stopColor="#00D68F" />
                        </linearGradient>
                      </defs>
                      {/* Circular rings (regularized) */}
                      {[1, 2, 3, 4, 5].map((i) => (
                        <circle
                          key={i}
                          cx="80"
                          cy="80"
                          r={12 + i * 11}
                          fill="none"
                          stroke="url(#circle-grad)"
                          strokeWidth="1.5"
                          opacity={0.3 + i * 0.12}
                        />
                      ))}
                      <circle cx="80" cy="80" r="3" fill="#00B4D8" />
                    </svg>
                  </div>
                  <p className="text-sm font-semibold text-primary" style={{ fontFamily: "var(--font-mono)" }}>
                    Pós-ICRS
                  </p>
                  <p className="text-xs text-muted-foreground">Túnel regularizado</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Phenotypes Overview */}
      <section className="py-24 relative border-t border-border/50">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="mb-16"
          >
            <motion.h2
              variants={fadeUp}
              custom={0}
              className="text-3xl font-bold tracking-tight mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Fenótipos de Ceratocone
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={1}
              className="text-muted-foreground max-w-2xl"
            >
              Classificação baseada na morfologia da ectasia observada nos discos de Placido,
              segundo Alfonso/Fernandez-Vega.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {phenotypes.map((p, i) => (
              <motion.div
                key={p.id}
                variants={fadeUp}
                custom={i}
              >
                <Link href="/fenotipos">
                  <div className="glass-panel rounded-xl overflow-hidden group hover:border-primary/30 transition-all duration-300">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={p.imageUrl}
                        alt={`Fenótipo ${p.name}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                      <div
                        className="absolute top-3 right-3 px-2.5 py-1 rounded-md text-xs font-semibold border"
                        style={{
                          color: p.color,
                          borderColor: `${p.color}40`,
                          backgroundColor: `${p.color}15`,
                          fontFamily: "var(--font-mono)",
                        }}
                      >
                        {p.nameEn}
                      </div>
                    </div>
                    <div className="p-5">
                      <h3
                        className="text-lg font-semibold mb-2 flex items-center gap-2"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        <span style={{ color: p.color }}>{p.emoji}</span>
                        {p.name}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {p.placidoPattern}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span
                          className="px-2 py-0.5 rounded border border-border bg-muted/50"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          {p.segments}
                        </span>
                        <span
                          className="px-2 py-0.5 rounded border border-border bg-muted/50"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          {p.asymmetry}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative border-t border-border/50">
        <div className="container">
          <div className="glass-panel rounded-2xl p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-20" />
            <div className="relative z-10">
              <h2
                className="text-3xl font-bold mb-4"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Pronto para usar o Nomograma?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                Inicie o fluxo de decisão interativo para identificar o fenótipo
                e receber a recomendação de ICRS personalizada.
              </p>
              <Link href="/nomograma">
                <Button size="lg" className="gap-2 text-base font-semibold px-8">
                  <Crosshair className="w-5 h-5" />
                  Iniciar Nomograma
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/50">
        <div className="container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>
              Nomograma Visual de Placido — Ferramenta educativa de apoio à decisão cirúrgica.
            </p>
            <p style={{ fontFamily: "var(--font-mono)" }}>
              Este sistema não substitui o julgamento clínico do cirurgião.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
