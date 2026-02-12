# Brainstorm de Design — Nomograma Visual de Placido

## Contexto
Aplicação médica/educativa para classificação de ceratocone por fenótipos visuais baseados em discos de Placido, com nomograma de indicação de anéis intracorneais (ICRS). O público-alvo são oftalmologistas, fellows e residentes.

---

<response>
<text>

## Ideia 1: "Instrumentação Cirúrgica Digital"

**Design Movement:** Swiss Design / Dieter Rams Industrial — inspirado na precisão de instrumentos médicos de alta tecnologia, como microscópios cirúrgicos e equipamentos de topografia corneana.

**Core Principles:**
1. Precisão tipográfica absoluta — cada dado tem seu lugar exato
2. Hierarquia funcional — a informação mais crítica é sempre a mais visível
3. Confiança clínica — a interface transmite segurança e competência profissional
4. Economia visual — nada supérfluo, cada pixel serve a um propósito

**Color Philosophy:** Paleta escura (dark mode) inspirada em telas de equipamentos oftalmológicos. Fundo grafite profundo (#0D1117) com acentos em verde-esmeralda (#00D68F) para dados positivos e âmbar (#FFB020) para alertas. O verde remete às miras de queratoscópios e o âmbar à cautela clínica. Anéis de Placido em tons de ciano (#00B4D8) sobre fundo escuro, como nos equipamentos reais.

**Layout Paradigm:** Dashboard assimétrico com painel lateral fixo de navegação à esquerda (estreito, com ícones) e área principal dividida em grid modular. O nomograma ocupa o centro como um "instrumento principal", com painéis auxiliares que se expandem sob demanda.

**Signature Elements:**
1. Anéis concêntricos animados como motivo visual recorrente (eco dos discos de Placido)
2. Indicadores luminosos tipo LED que mudam de cor conforme a classificação
3. Linhas de grade finas e pontilhadas que remetem a escalas de medição

**Interaction Philosophy:** Interações precisas e responsivas — cliques revelam informação progressivamente (disclosure progressivo). Transições rápidas e mecânicas, como o ajuste de foco de um microscópio.

**Animation:** Transições de 200ms com easing cubic-bezier(0.4, 0, 0.2, 1). Anéis de Placido pulsam suavemente ao carregar. Dados numéricos fazem "count-up" ao aparecer. Painéis deslizam com spring physics sutil.

**Typography System:** Fonte monospace para dados numéricos (JetBrains Mono), fonte sans-serif geométrica para títulos (Space Grotesk), e fonte humanista para texto corrido (Source Sans 3). Pesos: 700 para títulos, 500 para labels, 400 para corpo.

</text>
<probability>0.08</probability>
</response>

---

<response>
<text>

## Ideia 2: "Atlas Anatômico Contemporâneo"

**Design Movement:** Editorial Design / Scientific Illustration — inspirado em atlas de anatomia modernos (como Netter digital) e publicações científicas de alto impacto visual.

**Core Principles:**
1. Narrativa visual — cada fenótipo conta uma história através de ilustrações
2. Camadas de profundidade — informação organizada em níveis de detalhe
3. Elegância acadêmica — sofisticação sem frivolidade
4. Didatismo intuitivo — o leigo entende, o especialista se aprofunda

**Color Philosophy:** Fundo off-white quente (#F8F6F1) com tipografia em sépia escuro (#2C2418). Ilustrações dos fenótipos em aquarela digital com tons de azul-cerúleo (#4A90D9), coral (#E8735A) e verde-salvia (#7BA68C). As cores remetem a atlas anatômicos clássicos mas com sensibilidade contemporânea. Destaques em dourado antigo (#C4A35A) para elementos de navegação.

**Layout Paradigm:** Layout editorial com scroll vertical longo e seções de largura variável. Imagens grandes ocupam 60-70% da largura, com texto em colunas estreitas ao lado. O nomograma é apresentado como uma "prancha anatômica" central com anotações laterais.

**Signature Elements:**
1. Ilustrações estilizadas dos fenótipos (Snowman, Duck, etc.) com linhas de anotação
2. Bordas ornamentais sutis inspiradas em gravuras médicas históricas
3. Números de prancha/figura como em atlas científicos ("Prancha III — Fenótipo Duck")

**Interaction Philosophy:** Exploração contemplativa — o usuário navega como quem folheia um atlas. Hover revela anotações adicionais. Zoom semântico permite ir do panorama geral ao detalhe microscópico.

**Animation:** Parallax sutil no scroll. Ilustrações se "desenham" ao entrar na viewport (stroke animation). Transições de página com fade suave de 400ms. Elementos de anotação aparecem com delay sequencial.

**Typography System:** Serif elegante para títulos (Playfair Display), sans-serif limpa para corpo (Lato), e monospace para dados clínicos (IBM Plex Mono). Hierarquia: display 48px, H1 36px, H2 28px, body 16px, caption 13px.

</text>
<probability>0.06</probability>
</response>

---

<response>
<text>

## Ideia 3: "Interface de Diagnóstico por Imagem"

**Design Movement:** Neomorphism Funcional / Medical HUD — inspirado em interfaces de diagnóstico por imagem (OCT, topografia Pentacam) com elementos de heads-up display.

**Core Principles:**
1. Foco na imagem — a imagem de Placido é sempre o protagonista
2. Sobreposição inteligente — dados aparecem sobre a imagem sem obstruí-la
3. Fluxo de trabalho clínico — a interface segue o raciocínio diagnóstico do cirurgião
4. Feedback imediato — cada entrada do usuário gera resposta visual instantânea

**Color Philosophy:** Fundo azul-marinho profundo (#0A1628) com gradientes sutis para profundidade. Elementos de interface em vidro fosco (glassmorphism) com blur de 20px. Dados em branco puro (#FFFFFF) e verde-neon (#39FF14) para highlights. Os anéis de Placido são renderizados em gradiente quente (amarelo→vermelho→azul) simulando mapas de curvatura reais.

**Layout Paradigm:** Tela cheia com a imagem/simulação de Placido ocupando o centro. Painéis de controle flutuantes nas bordas (como HUD de cockpit). O nomograma é um wizard de 3 passos que flutua sobre a visualização principal: Identificar Fenótipo → Avaliar Parâmetros → Recomendar Anel.

**Signature Elements:**
1. Simulação interativa de anéis de Placido com distorções animadas por fenótipo
2. Crosshair/retícula central que se adapta ao padrão identificado
3. Painéis de vidro fosco com bordas luminosas que indicam estado ativo

**Interaction Philosophy:** Workflow guiado — o sistema conduz o usuário passo a passo. Drag para rotacionar a visualização. Click para selecionar fenótipo. Sliders para ajustar parâmetros. O resultado aparece como overlay sobre a imagem.

**Animation:** Anéis de Placido animados continuamente com ondulação sutil. Transições entre steps com morphing suave. Painéis aparecem com scale + fade (300ms). Partículas luminosas sutis no fundo para profundidade.

**Typography System:** Sans-serif técnica para tudo (DM Sans para títulos, Inter para corpo), monospace para dados (Fira Code). Pesos contrastantes: 800 para títulos de seção, 400 para corpo, 300 para labels secundários. Tamanhos: títulos 32px, subtítulos 20px, corpo 15px, dados 14px.

</text>
<probability>0.07</probability>
</response>

---

## Decisão

**Escolha: Ideia 1 — "Instrumentação Cirúrgica Digital"**

Esta abordagem é a mais adequada porque:
- O público-alvo (oftalmologistas) já está familiarizado com interfaces escuras de equipamentos de topografia
- A precisão e economia visual transmitem confiança clínica
- Os anéis concêntricos como motivo visual reforçam diretamente o tema dos discos de Placido
- O layout de dashboard permite acesso rápido a todas as informações necessárias para decisão cirúrgica
- O dark mode reduz fadiga visual em ambiente clínico
