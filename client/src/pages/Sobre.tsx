/**
 * Design: "Instrumentação Cirúrgica Digital"
 * Página Sobre com informações do projeto, base científica e referências.
 */
import { motion } from "framer-motion";
import { Info, BookOpen, Beaker, AlertTriangle, ExternalLink } from "lucide-react";
import Header from "@/components/Header";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const references = [
  {
    id: 1,
    authors: "Alfonso JF, Lisa C, Fernández-Vega Cueto L, et al.",
    title: "Classification of keratoconus for intracorneal ring segment implantation.",
    journal: "Int J Keratoconus Ectatic Corneal Dis. 2016;5(3):109-114.",
  },
  {
    id: 2,
    authors: "Coskunseven E, Kayhan B.",
    title: "Clinical, tomographic, and topometric outcomes of progressive thickness intracorneal ring segment implantations in duck-type keratoconus.",
    journal: "Indian J Ophthalmol. 2022;70(8):2939-2945.",
  },
  {
    id: 3,
    authors: "Coskunseven E, Kayhan B.",
    title: "Asymmetric intracorneal ring segments in the treatment of snowman phenotype keratoconus.",
    journal: "J Cataract Refract Surg. 2023;49(6):633-639.",
  },
  {
    id: 4,
    authors: "Jarade EF, Abi Nader FC, Tabbara KF.",
    title: "Intracorneal ring segments: mathematical model and nomogram.",
    journal: "J Cataract Refract Surg. 2003;29(8):1560-1565.",
  },
  {
    id: 5,
    authors: "Morales P, et al.",
    title: "Advances in Intracorneal Ring Segment (ICRS) Implantation for Keratoconus.",
    journal: "J Clin Med. 2025;14(13):4454.",
  },
  {
    id: 6,
    authors: "Ferrara P, Ferrara G.",
    title: "Nomogram for intrastromal corneal ring segments.",
    journal: "Int J Keratoconus Ectatic Corneal Dis. 2017.",
  },
];

export default function Sobre() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-16">
        <div className="container max-w-3xl">
          {/* Title */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center">
                <Info className="w-5 h-5 text-primary" />
              </div>
              <h1
                className="text-2xl font-bold tracking-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Sobre o Projeto
              </h1>
            </div>
          </div>

          <motion.div
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* About */}
            <motion.section variants={fadeUp} custom={0} className="glass-panel rounded-xl p-8">
              <h2
                className="text-xl font-semibold mb-4 flex items-center gap-2"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <Beaker className="w-5 h-5 text-primary" />
                O que é este Nomograma?
              </h2>
              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                <p>
                  O <strong className="text-foreground">Nomograma Visual de Placido</strong> é uma ferramenta educativa
                  e de apoio à decisão cirúrgica que utiliza o reconhecimento de padrões visuais dos
                  discos de Placido para guiar a indicação de segmentos de anel intracorneal (ICRS)
                  em pacientes com ceratocone.
                </p>
                <p>
                  A ferramenta é baseada na classificação morfológica de Alfonso/Fernandez-Vega,
                  que identifica cinco fenótipos principais de ceratocone a partir da topografia
                  corneana: <strong className="text-foreground">Snowman</strong> (Boneco de Neve),{" "}
                  <strong className="text-foreground">Duck</strong> (Pato),{" "}
                  <strong className="text-foreground">Nipple</strong> (Mamilo),{" "}
                  <strong className="text-foreground">Bow-tie</strong> (Gravata Borboleta) e{" "}
                  <strong className="text-foreground">Croissant</strong>.
                </p>
                <p>
                  Cada fenótipo possui características visuais distintas nos anéis de Placido
                  e requer uma abordagem cirúrgica específica em termos de número de segmentos,
                  espessura, comprimento de arco e posicionamento do ICRS.
                </p>
              </div>
            </motion.section>

            {/* Concepts */}
            <motion.section variants={fadeUp} custom={1} className="glass-panel rounded-xl p-8">
              <h2
                className="text-xl font-semibold mb-4 flex items-center gap-2"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <BookOpen className="w-5 h-5 text-primary" />
                Conceitos Fundamentais
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-primary mb-2" style={{ fontFamily: "var(--font-mono)" }}>
                    DISCO DE PLACIDO
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    O disco de Placido é um instrumento que projeta anéis concêntricos luminosos
                    sobre a superfície corneana. A análise do reflexo desses anéis permite avaliar
                    a regularidade e curvatura da córnea. Em córneas normais, os reflexos são
                    círculos concêntricos regulares e equidistantes. No ceratocone, os anéis
                    apresentam distorções características que permitem a classificação do fenótipo.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-primary mb-2" style={{ fontFamily: "var(--font-mono)" }}>
                    MODELO DE JARADE
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    O modelo matemático de Jarade explica a mecânica dos ICRS. Quando um túnel
                    circular é criado em uma córnea cônica (ceratocone), a secção transversal
                    resulta em uma elipse, não um círculo. O anel rígido inserido neste túnel
                    elíptico exerce uma força centrífuga (hoop stress) que tende a regularizar
                    a elipse em um círculo, aplanando o cone.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-primary mb-2" style={{ fontFamily: "var(--font-mono)" }}>
                    ANÉIS ASSIMÉTRICOS (KERARING AS)
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Os modelos Keraring AS (Mediphacos) possuem espessura progressiva ao longo
                    do segmento. A extremidade mais fina fica próxima à incisão e a mais espessa
                    é posicionada na zona de maior curvatura. Disponíveis em espessuras de
                    150/250 µm e 200/300 µm, com arcos de 160° e zonas ópticas de 5.0 e 6.0 mm.
                    São ideais para fenótipos assimétricos como Snowman e Duck.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Disclaimer */}
            <motion.section variants={fadeUp} custom={2} className="glass-panel rounded-xl p-8 border-l-4 border-l-amber-400">
              <h2
                className="text-xl font-semibold mb-4 flex items-center gap-2"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                Aviso Importante
              </h2>
              <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>
                  Este nomograma é uma <strong className="text-foreground">ferramenta educativa</strong> e de apoio
                  à decisão. Ele <strong className="text-foreground">não substitui</strong> o julgamento clínico
                  do cirurgião oftalmologista.
                </p>
                <p>
                  A decisão cirúrgica final deve sempre considerar a avaliação clínica completa
                  do paciente, incluindo: topografia e tomografia corneana (Pentacam, Galilei),
                  paquimetria mínima, classificação de Amsler-Krumeich, aberrometria, refração
                  manifesta e expectativas do paciente.
                </p>
                <p>
                  As recomendações apresentadas são baseadas em literatura científica publicada
                  e podem não se aplicar a todos os casos clínicos. Sempre valide as
                  recomendações com sua própria experiência e os dados individuais do paciente.
                </p>
              </div>
            </motion.section>

            {/* References */}
            <motion.section variants={fadeUp} custom={3} className="glass-panel rounded-xl p-8">
              <h2
                className="text-xl font-semibold mb-6 flex items-center gap-2"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <ExternalLink className="w-5 h-5 text-primary" />
                Referências Científicas
              </h2>
              <ol className="space-y-4">
                {references.map((ref) => (
                  <li key={ref.id} className="flex gap-3 text-sm">
                    <span
                      className="text-primary font-semibold shrink-0"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      [{ref.id}]
                    </span>
                    <div className="text-muted-foreground">
                      <span>{ref.authors} </span>
                      <span className="text-foreground">{ref.title} </span>
                      <span className="italic">{ref.journal}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </motion.section>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-border/50">
        <div className="container">
          <p className="text-xs text-muted-foreground text-center" style={{ fontFamily: "var(--font-mono)" }}>
            Nomograma Visual de Placido · Ferramenta educativa de apoio à decisão cirúrgica
          </p>
        </div>
      </footer>
    </div>
  );
}
