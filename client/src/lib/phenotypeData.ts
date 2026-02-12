/**
 * Dados centralizados dos fenótipos de ceratocone e nomograma de ICRS.
 * Baseado na classificação de Alfonso/Fernandez-Vega e literatura científica.
 */

export interface Phenotype {
  id: string;
  name: string;
  nameEn: string;
  emoji: string;
  description: string;
  placidoPattern: string;
  ringRecommendation: string;
  segments: string;
  thickness: string;
  arcLength: string;
  opticalZone: string;
  positioning: string;
  mechanism: string;
  severity: "leve" | "moderado" | "avancado";
  asymmetry: "simétrico" | "assimétrico" | "altamente assimétrico";
  imageUrl: string;
  color: string;
  colorClass: string;
  kMeanRange: string;
  axisAlignment: string;
}

export const HERO_IMAGE = "/images/hero-placido.svg";

// Original Manus CDN URL (archived): https://private-us-east-1.manuscdn.com/sessionFile/nCfLuaEikbMYqCRpP5WWk4/sandbox/gerbq7KCA65YhXDCCtj4go-img-1_1770906338000_na1fn_aGVyby1wbGFjaWRvLXJpbmdz.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbkNmTHVhRWlrYk1ZcUNScFA1V1drNC9zYW5kYm94L2dlcmJxN0tDQTY1WWhYRENDdGo0Z28taW1nLTFfMTc3MDkwNjMzODAwMF9uYTFmbl9hR1Z5Ynkxd2JHRmphV1J2TFhKcGJtZHoucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=AZmcomayopX2rmjOYSnxM0-Az3vArxPeeE5dBceyOLT9LH6IdYpZxA-OONa-wu3FFVs7uDknnhWAZZqUTXVPmwSwAyEi7~JHRCTYTjpBu531rHNryeHjqGccrlK6rCAoDp-UYrykpIG9fKJhXJZTFUr2iSx-nlfnsEseyYnE8HmDvRZBW2i996t6K7SdgtYZDU213HLoIsO~mhT5kW8vcKsMJQCZkCiEbRGNMwS76MnXG6nIqTi5VuzHnpPPKDM1hveXFxf0vt5yQRNo6GwebB9NAEExEslLoXX7Rb-cxaUQIHYwe8sXwsd3UU0JRPCCfVv6zzpgJ3nDl18kBx7RWw__";

export const phenotypes: Phenotype[] = [
  {
    id: "snowman",
    name: "Boneco de Neve",
    nameEn: "Snowman",
    emoji: "⛄",
    description: "Padrão de astigmatismo assimétrico com dois lobos de tamanhos diferentes (inferior maior que superior), mas com eixos perpendiculares coincidentes. Os anéis de Placido formam um \"8\" ou dois círculos sobrepostos.",
    placidoPattern: "Anéis formam um \"8\" ou dois círculos sobrepostos, com o superior menor que o inferior. Lobos assimétricos com eixos coincidentes.",
    ringRecommendation: "2 segmentos assimétricos (Keraring AS) ou 2 segmentos simétricos de espessuras diferentes",
    segments: "2 segmentos",
    thickness: "150/250 µm ou 200/300 µm (assimétricos)",
    arcLength: "160° cada segmento",
    opticalZone: "5.0 mm ou 6.0 mm",
    positioning: "Segmentos posicionados simetricamente em relação ao eixo mais curvo, com o lado mais espesso voltado para o lobo inferior (mais ectático).",
    mechanism: "Os dois segmentos aplanam ambos os lobos do astigmatismo. A espessura progressiva permite maior correção no lobo inferior sem sobre-corrigir o superior.",
    severity: "moderado",
    asymmetry: "assimétrico",
    imageUrl: "/images/phenotype-snowman.svg",
    // Original Manus CDN URL (archived): https://private-us-east-1.manuscdn.com/sessionFile/nCfLuaEikbMYqCRpP5WWk4/sandbox/gerbq7KCA65YhXDCCtj4go-img-2_1770906330000_na1fn_cGhlbm90eXBlLXNub3dtYW4.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbkNmTHVhRWlrYk1ZcUNScFA1V1drNC9zYW5kYm94L2dlcmJxN0tDQTY1WWhYRENDdGo0Z28taW1nLTJfMTc3MDkwNjMzMDAwMF9uYTFmbl9jR2hsYm05MGVYQmxMWE51YjNkdFlXNC5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=AAYwCUPH5UW~ZaBKUJt1g7aC8YNDQmXeE08IMrzOO-1hSeOboN~xaiZvnOrqwIMUYErfGn8C765xjSfsiA-u1OKdAwsMBGwXMp4FIxUZXgpr6rieIUSdVpDcbC3MntrOcToa6-vEKJYrIb7Gb6Kv-Shgf8HpOGRnfBdmLr0dOaxM8xZFBHZZZYDbl1ae7T3FQh0MJLx9R2vT9FSw-hiaBoIQ2H8tz99YC0HNaYRfEckLV6eWzLQiSPKFs9AmrPlMIdzBsgiF8w37TEhV-Dfc02quo8C~EnIFC3YUtHHzFPV0FxL4Tuqn~jlZqavx5CsrSlyfIZt-DmSNEx0dG5H4dg__",
    color: "#00B4D8",
    colorClass: "text-cyan",
    kMeanRange: "< 52 D (geralmente)",
    axisAlignment: "Eixos perpendiculares coincidentes (< 30° de diferença)",
  },
  {
    id: "duck",
    name: "Pato",
    nameEn: "Duck",
    emoji: "🦆",
    description: "Padrão oval assimétrico onde os anéis parecem \"escorrer\" para um lado, como o bico de um pato. O eixo do astigmatismo e o eixo do coma não estão alinhados (diferença > 30°).",
    placidoPattern: "Anéis deslocados inferiormente e lateralmente, formando um padrão oval irregular. Aparência de \"bico de pato\" com desalinhamento entre eixos.",
    ringRecommendation: "1 segmento de espessura progressiva (PT-ICRS) posicionado na metade inferior ectática",
    segments: "1 segmento",
    thickness: "150/250 µm ou 200/300 µm (progressivo)",
    arcLength: "160° (arco longo)",
    opticalZone: "5.0 mm",
    positioning: "Segmento único implantado ao longo da metade inferior ectática da córnea. A extremidade mais espessa é posicionada na área de maior curvatura (ponta do cone).",
    mechanism: "O segmento progressivo aplana a zona mais curva (bico do pato) com maior intensidade, enquanto a extremidade fina corrige suavemente a periferia. Empurra o bico de volta ao centro.",
    severity: "moderado",
    asymmetry: "altamente assimétrico",
    imageUrl: "/images/phenotype-duck.svg",
    // Original Manus CDN URL (archived): https://private-us-east-1.manuscdn.com/sessionFile/nCfLuaEikbMYqCRpP5WWk4/sandbox/gerbq7KCA65YhXDCCtj4go-img-3_1770906345000_na1fn_cGhlbm90eXBlLWR1Y2s.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbkNmTHVhRWlrYk1ZcUNScFA1V1drNC9zYW5kYm94L2dlcmJxN0tDQTY1WWhYRENDdGo0Z28taW1nLTNfMTc3MDkwNjM0NTAwMF9uYTFmbl9jR2hsYm05MGVYQmxMV1IxWTJzLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=fKkIpPc6o~Rk3Kw8EOg-VTSmZ4qdc3y0d~RZyj3sksMgKWLqAEgpiQKmMNFoKR-6JUPdoSAsNxS~bF9LgjIcXEkjwcs5dXIsKtWFkb7QicUplDDKnUDfEf3RrcJZtkaSc6fJBeYXy3SB1sWy4uqK34xAzEoQrqIZ2TTs7dTevBVg8W-RWZDZJ7Wzzs49rHeUl30xYGbKeYK6TDrLFJFY4Y9yZcVYJwUZaOt2L~GCNbDHprSJTzdIKRVqFcx0Xdg2YbvQ0-IM8DOPFq5Xki1SpoHmrNiqaKOxtb0a9hJJKG76zs1wOnC1nb5UCTG3PYbt8SQ8GRR9ktoyKa0k7ukBYw__",
    color: "#FFB020",
    colorClass: "text-amber-alert",
    kMeanRange: "< 55 D",
    axisAlignment: "Eixos desalinhados (> 30° de diferença entre astigmatismo e coma)",
  },
  {
    id: "nipple",
    name: "Mamilo",
    nameEn: "Nipple",
    emoji: "🎯",
    description: "Ectasia central pequena e redonda. Os anéis de Placido mostram um apertamento central intenso com anéis muito próximos no centro, enquanto os anéis periféricos permanecem relativamente regulares.",
    placidoPattern: "Anéis muito próximos no centro (cone apertado e redondo), com periferia relativamente regular. Padrão de \"alvo\" central.",
    ringRecommendation: "2 segmentos simétricos para aplanamento central uniforme",
    segments: "2 segmentos simétricos",
    thickness: "150 µm a 300 µm (uniforme em cada segmento)",
    arcLength: "120° a 160° cada",
    opticalZone: "5.0 mm",
    positioning: "Segmentos posicionados simetricamente ao redor do cone central, centrados no eixo mais curvo.",
    mechanism: "Os dois segmentos simétricos exercem força centrífuga uniforme ao redor do cone central, aplanando-o de forma homogênea. O efeito de hoop stress redistribui a curvatura.",
    severity: "leve",
    asymmetry: "simétrico",
    imageUrl: "/images/phenotype-nipple.svg",
    // Original Manus CDN URL (archived): https://private-us-east-1.manuscdn.com/sessionFile/nCfLuaEikbMYqCRpP5WWk4/sandbox/gerbq7KCA65YhXDCCtj4go-img-4_1770906326000_na1fn_cGhlbm90eXBlLW5pcHBsZQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbkNmTHVhRWlrYk1ZcUNScFA1V1drNC9zYW5kYm94L2dlcmJxN0tDQTY1WWhYRENDdGo0Z28taW1nLTRfMTc3MDkwNjMyNjAwMF9uYTFmbl9jR2hsYm05MGVYQmxMVzVwY0hCc1pRLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=ek40K~AQ-R0F1WAMdIg5krdGUn3J5YP4O-a1BdLtRuquUb1RUjpxJB5gdBB3myTy9dFu-sfOnMf9v4ZIUqOBA9tCY1GZpFMnbscBVe~mt6Ff0FNNr~wFCoromYG~tIsgQTNmbrpUEGTcfAkVY5QaYYNqKs~mTLEpeOnRZs6cp2b4Wuw7lKTMNe2mZxv35YE22uAMg07VJfL5M7xU~XTaEzj5n1ivtmCiO0zfwnxUHWInu24DT6FqpM5RXy4LtL0eEnuO4KWIO~zN0mF--Cny6nj-DcWNjyJZn~YB9h1BdHv7mBpuC77eAlhqmdy35F4u2oo7r7FoiEyhw9~6Aahfhw__",
    color: "#00D68F",
    colorClass: "text-emerald",
    kMeanRange: "< 48 D",
    axisAlignment: "Cone central, sem eixo predominante de astigmatismo",
  },
  {
    id: "bowtie",
    name: "Gravata Borboleta",
    nameEn: "Bow-tie",
    emoji: "🎀",
    description: "Padrão de astigmatismo regular ou levemente assimétrico. Os anéis de Placido mostram elongação simétrica ao longo de um eixo, formando dois lobos semelhantes como uma gravata borboleta.",
    placidoPattern: "Anéis elongados simetricamente ao longo de um eixo, formando dois lobos semelhantes. Padrão de gravata borboleta regular.",
    ringRecommendation: "2 segmentos simétricos de mesma espessura",
    segments: "2 segmentos simétricos",
    thickness: "150 µm a 250 µm (uniforme)",
    arcLength: "120° a 160° cada",
    opticalZone: "5.0 mm ou 6.0 mm",
    positioning: "Segmentos posicionados simetricamente no eixo mais curvo, um em cada hemisfério.",
    mechanism: "Os segmentos simétricos corrigem o astigmatismo regular de forma equilibrada, aplanando ambos os lobos uniformemente.",
    severity: "leve",
    asymmetry: "simétrico",
    imageUrl: "/images/phenotype-bowtie.svg",
    // Original Manus CDN URL (archived): https://private-us-east-1.manuscdn.com/sessionFile/nCfLuaEikbMYqCRpP5WWk4/sandbox/gerbq7KCA65YhXDCCtj4go-img-5_1770906339000_na1fn_cGhlbm90eXBlLWJvd3RpZQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvbkNmTHVhRWlrYk1ZcUNScFA1V1drNC9zYW5kYm94L2dlcmJxN0tDQTY1WWhYRENDdGo0Z28taW1nLTVfMTc3MDkwNjMzOTAwMF9uYTFmbl9jR2hsYm05MGVYQmxMV0p2ZDNScFpRLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=edJyRTREF0aItk5Rd~ZOUK4ZolJaHPwLrhSDSOA7ZqctGDdc0tuXrHsqgQnu32sdXjXv1fXvCVOGCgFJ-CelN1DyzBOvmt~mn2FyaianKWAL6qHi7MMVB4Y4ueRn9h4uucmQ9wMSgS6FtrW8zY-y9oxcc9J~jkaW6TjpbQblXUJcJm187D4PAP~0Qrx1MbKD-OnQqA168pbhO-1xQgYtieScjhw7IFwFhkgmuYPI~6aV-voxP5gUo~3ltE7L0PSOB6F~fucsQe0QY2DnW7PECpb-1NR7JEn8xAfhPTRUBNDBkcjwBOJXOWb7m5~-lwKtBIq9rzwDN63x7zmXzsIEcA__",
    color: "#A78BFA",
    colorClass: "text-violet-400",
    kMeanRange: "< 50 D",
    axisAlignment: "Eixos regulares e simétricos",
  },
  {
    id: "croissant",
    name: "Croissant",
    nameEn: "Croissant",
    emoji: "🥐",
    description: "Ectasia periférica em formato de crescente. Os anéis de Placido mostram distorção periférica assimétrica, com uma zona de aplanamento em arco.",
    placidoPattern: "Anéis distorcidos perifericamente em formato de crescente ou meia-lua. Ectasia periférica com zona central relativamente preservada.",
    ringRecommendation: "1 ou 2 segmentos assimétricos de arco longo, posicionados na zona periférica ectática",
    segments: "1-2 segmentos",
    thickness: "200/300 µm (progressivo) ou 200-250 µm (uniforme)",
    arcLength: "160° a 210°",
    opticalZone: "5.0 mm ou 6.0 mm",
    positioning: "Segmento(s) posicionado(s) na zona periférica de maior ectasia, seguindo o arco do crescente.",
    mechanism: "O segmento de arco longo redistribui a curvatura periférica, aplanando a zona ectática em crescente e regularizando a superfície corneana.",
    severity: "moderado",
    asymmetry: "assimétrico",
    imageUrl: "/images/phenotype-croissant.svg",
    color: "#F97316",
    colorClass: "text-orange-400",
    kMeanRange: "< 52 D",
    axisAlignment: "Ectasia periférica, eixo variável",
  },
];

export interface NomogramStep {
  id: number;
  question: string;
  description: string;
  options: NomogramOption[];
}

export interface NomogramOption {
  label: string;
  description: string;
  nextStep?: number;
  result?: string;
  phenotypeId?: string;
}

export const nomogramSteps: NomogramStep[] = [
  {
    id: 1,
    question: "Qual é o padrão dos anéis de Placido?",
    description: "Observe a forma geral dos anéis refletidos na córnea do paciente.",
    options: [
      {
        label: "Anéis regulares e concêntricos",
        description: "Anéis uniformemente espaçados, sem distorção significativa",
        nextStep: 2,
      },
      {
        label: "Anéis com distorção central",
        description: "Apertamento central com periferia relativamente normal",
        nextStep: 3,
      },
      {
        label: "Anéis com distorção assimétrica",
        description: "Anéis deslocados ou distorcidos para um lado",
        nextStep: 4,
      },
      {
        label: "Anéis com dois lobos visíveis",
        description: "Padrão de \"8\" ou gravata borboleta",
        nextStep: 5,
      },
    ],
  },
  {
    id: 2,
    question: "Os anéis mostram elongação ao longo de um eixo?",
    description: "Verifique se há astigmatismo regular visível nos anéis.",
    options: [
      {
        label: "Sim, elongação simétrica",
        description: "Dois lobos semelhantes ao longo de um eixo",
        result: "bowtie",
        phenotypeId: "bowtie",
      },
      {
        label: "Não, anéis circulares",
        description: "Córnea possivelmente normal ou ceratocone muito inicial",
        result: "normal",
      },
    ],
  },
  {
    id: 3,
    question: "Qual é a extensão do apertamento central?",
    description: "Avalie o tamanho e a intensidade do cone central.",
    options: [
      {
        label: "Cone pequeno e redondo (< 3mm)",
        description: "Apertamento central intenso e localizado",
        result: "nipple",
        phenotypeId: "nipple",
      },
      {
        label: "Cone mais amplo com distorção periférica",
        description: "Ectasia se estende para a periferia em arco",
        result: "croissant",
        phenotypeId: "croissant",
      },
    ],
  },
  {
    id: 4,
    question: "Os eixos do astigmatismo e do coma estão alinhados?",
    description: "Compare a direção do astigmatismo com a localização do ápice do cone.",
    options: [
      {
        label: "Desalinhados (> 30° de diferença)",
        description: "O bico do pato aponta para uma direção diferente do eixo do astigmatismo",
        result: "duck",
        phenotypeId: "duck",
      },
      {
        label: "Alinhados (< 30° de diferença)",
        description: "Os eixos coincidem, mas os lobos têm tamanhos diferentes",
        result: "snowman",
        phenotypeId: "snowman",
      },
      {
        label: "Ectasia periférica em crescente",
        description: "Distorção em formato de meia-lua na periferia",
        result: "croissant",
        phenotypeId: "croissant",
      },
    ],
  },
  {
    id: 5,
    question: "Os dois lobos são simétricos?",
    description: "Compare o tamanho e a intensidade dos dois lobos do padrão.",
    options: [
      {
        label: "Sim, lobos semelhantes",
        description: "Gravata borboleta regular e simétrica",
        result: "bowtie",
        phenotypeId: "bowtie",
      },
      {
        label: "Não, um lobo é maior que o outro",
        description: "Padrão de boneco de neve com lobos assimétricos",
        result: "snowman",
        phenotypeId: "snowman",
      },
    ],
  },
];
