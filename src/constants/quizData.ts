import { QuizQuestion } from '../types/physics';

export const TRC_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: 'cours',
    question: 'Quelle est la relation fondamentale établie en classe de Tronc Commun entre la force de gravitation universelle F et le poids P d’un corps à l’altitude h ?',
    context: 'En négligeant l’effet de rotation de la Terre sur elle-même (référentiel géocentrique galiléen).',
    formula: 'F_{T/S} = G \\cdot \\frac{M_T \\cdot m}{(R_T + h)^2} \\quad \\text{et} \\quad P = m \\cdot g_h',
    options: [
      {
        id: 'A',
        text: 'F_{T/S} = P_h, ce qui implique que g_h = G · M_T / (R_T + h)²',
        isCorrect: true,
        explanation: 'Exact ! Le poids s’identifie à la force gravitationnelle exercée par la Terre sur l’objet : m · g_h = G · (M_T · m) / (R_T + h)². En simplifiant par la masse m, on déduit g_h.',
      },
      {
        id: 'B',
        text: 'F_{T/S} = P_h / 2, car la Terre n’absorbe que la moitié de l’attraction',
        isCorrect: false,
        explanation: 'Faux. Le poids d’un corps résulte intégralement de l’attraction gravitationnelle exercée par la Terre.',
      },
      {
        id: 'C',
        text: 'F_{T/S} et P sont deux forces opposées qui s’annulent constamment',
        isCorrect: false,
        explanation: 'Faux. Le poids EST la manifestation locale de la force gravitationnelle attractive dirigée vers le centre de la Terre.',
      },
      {
        id: 'D',
        text: 'P_h = G · M_T · m · (R_T + h)²',
        isCorrect: false,
        explanation: 'Faux. La force de Newton est inversement proportionnelle au carré de la distance, donc divisée par (R_T + h)²',
      },
    ],
    detailedSolution: 'Démonstration TRC :\n1. On exprime la force gravitationnelle : F = G · (M_T · m) / (R_T + h)²\n2. Par définition du poids : P = m · g_h\n3. L’identification F = P donne : m · g_h = G · (M_T · m) / (R_T + h)²\n4. En divisant les deux membres par m ≠ 0, on obtient : g_h = G · M_T / (R_T + h)²',
  },
  {
    id: 2,
    category: 'cours',
    question: 'Comment s’écrit l’intensité de la pesanteur g_h à l’altitude h en fonction de sa valeur à la surface g_0 ?',
    formula: 'g_0 = \\frac{G \\cdot M_T}{R_T^2} \\approx 9,81 \\text{ N/kg}',
    options: [
      {
        id: 'A',
        text: 'g_h = g_0 · [ R_T / (R_T + h) ]²',
        isCorrect: true,
        explanation: 'Parfait ! En faisant le rapport g_h / g_0 = [ R_T / (R_T + h) ]², on déduit directement cette relation fondamentale du cours.',
      },
      {
        id: 'B',
        text: 'g_h = g_0 · [ (R_T + h) / R_T ]²',
        isCorrect: false,
        explanation: 'Faux ! Cette formule ferait augmenter la pesanteur avec l’altitude, alors qu’elle diminue quand on s’éloigne.',
      },
      {
        id: 'C',
        text: 'g_h = g_0 - h · G',
        isCorrect: false,
        explanation: 'Faux ! La décroissance n’est pas linéaire en h, mais en 1/(R_T+h)²',
      },
      {
        id: 'D',
        text: 'g_h = g_0 / (1 + h)',
        isCorrect: false,
        explanation: 'Faux ! Les unités ne sont même pas homogènes (h est une distance, pas un nombre sans dimension).',
      },
    ],
    detailedSolution: 'À la surface (h = 0) : g_0 = G·M_T / R_T²\nÀ l’altitude h : g_h = G·M_T / (R_T + h)²\nEn divisant g_h par g_0 :\ng_h / g_0 = [ G·M_T / (R_T + h)² ] / [ G·M_T / R_T² ] = R_T² / (R_T + h)² = [ R_T / (R_T + h) ]²\nD’où : g_h = g_0 · [ R_T / (R_T + h) ]²',
  },
  {
    id: 3,
    category: 'analyse',
    question: 'Considérons deux satellites : S1 en orbite basse (ISS à h = 400 km) et S2 en orbite géostationnaire (h = 36 000 km). Lequel possède la plus grande vitesse orbitale ?',
    context: 'Formule de la vitesse orbitale circulaire : v = √(G · M_T / (R_T + h))',
    options: [
      {
        id: 'A',
        text: 'Le satellite S1 (ISS) : v₁ ≈ 7,7 km/s > v₂ ≈ 3,1 km/s',
        isCorrect: true,
        explanation: 'Excellent ! Plus le satellite est proche de la Terre (r plus petit), plus la force d’attraction est intense, et plus sa vitesse orbitale doit être grande pour se maintenir sur son orbite.',
      },
      {
        id: 'B',
        text: 'Le satellite S2 (Géostationnaire) car il a un parcours plus grand à faire',
        isCorrect: false,
        explanation: 'Non ! Bien que sa trajectoire soit plus longue, sa vitesse est plus faible (3,07 km/s contre 7,67 km/s pour l’ISS). Sa période est en revanche beaucoup plus longue (24h contre 92 min).',
      },
      {
        id: 'C',
        text: 'Ils ont exactement la même vitesse car la masse de la Terre est constante',
        isCorrect: false,
        explanation: 'Faux, la vitesse dépend directement du rayon de l’orbite r = R_T + h.',
      },
      {
        id: 'D',
        text: 'Cela dépend uniquement de la masse des satellites',
        isCorrect: false,
        explanation: 'Faux ! La vitesse orbitale circulaire est indépendante de la masse du satellite m.',
      },
    ],
    detailedSolution: 'La vitesse orbitale est v = √(G·M_T / r) avec r = R_T + h.\nComme r₁ = 6371 + 400 = 6771 km et r₂ = 6371 + 36000 = 42371 km :\nr₁ < r₂ ⇒ 1/r₁ > 1/r₂ ⇒ v₁ > v₂.\nPour S1 (ISS) : v ≈ 7670 m/s (27 600 km/h).\nPour S2 (GEO) : v ≈ 3070 m/s (11 000 km/h).',
  },
  {
    id: 4,
    category: 'calcul',
    question: 'Calcul d’ordre de grandeur : Quelle est la valeur de l’intensité de pesanteur g_h à l’altitude de l’ISS (h = 400 km, avec R_T = 6400 km et g_0 = 9,8 N/kg) ?',
    options: [
      {
        id: 'A',
        text: 'g_h ≈ 8,7 N/kg (soit environ 89% de g_0)',
        isCorrect: true,
        explanation: 'Très bien ! g_h = 9,8 · [ 6400 / (6400 + 400) ]² = 9,8 · (6400/6800)² = 9,8 · (0,941)² ≈ 8,69 N/kg.',
      },
      {
        id: 'B',
        text: 'g_h = 0 N/kg (il n’y a plus de pesanteur dans l’espace)',
        isCorrect: false,
        explanation: 'Idée fausse très répandue ! À 400 km d’altitude, la gravité terrestre est encore présente à près de 90 % !',
      },
      {
        id: 'C',
        text: 'g_h ≈ 4,9 N/kg (la moitié de la pesanteur)',
        isCorrect: false,
        explanation: 'Faux, 400 km ne représente qu’une petite fraction du rayon de la Terre (6400 km).',
      },
      {
        id: 'D',
        text: 'g_h ≈ 9,8 N/kg (aucun changement)',
        isCorrect: false,
        explanation: 'Faux, g diminue avec l’altitude.',
      },
    ],
    detailedSolution: 'Application de la formule du cours TRC :\ng_h = g_0 · [ R_T / (R_T + h) ]²\ng_h = 9,8 · [ 6400 / 6800 ]² = 9,8 · (16/17)² = 9,8 · (0,9412)² ≈ 8,68 N/kg.\nConclusion : À l’altitude de la station spatiale, la Terre attire toujours très fortement les objets !',
  },
  {
    id: 5,
    category: 'cours',
    question: 'Si la gravité est de ~8,7 N/kg à 400 km d’altitude, pourquoi les spationautes et les objets flottent-ils à l’intérieur de l’ISS ?',
    options: [
      {
        id: 'A',
        text: 'L’ISS et les spationautes sont en état de chute libre permanente vers la Terre avec la même accélération',
        isCorrect: true,
        explanation: 'Exactement ! C’est l’état d’impesanteur (ou microgravité orbitale). La station et ses occupants "tombent" ensemble vers la Terre tout en avançant si vite horizontalement qu’ils contournent la courbure terrestre !',
      },
      {
        id: 'B',
        text: 'La carlingue en titane de l’ISS bloque l’attraction terrestre',
        isCorrect: false,
        explanation: 'Faux. Aucun matériau ne peut faire écran au champ gravitationnel !',
      },
      {
        id: 'C',
        text: 'Parce que l’atmosphère s’arrête et qu’il n’y a plus d’air',
        isCorrect: false,
        explanation: 'Faux. L’absence d’air n’annule pas la gravitation.',
      },
      {
        id: 'D',
        text: 'La force centrifuge détruit magiquement la masse des objets',
        isCorrect: false,
        explanation: 'Faux. La masse est invariable (m reste constante partout dans l’Univers).',
      },
    ],
    detailedSolution: 'Explication physique : En orbite circulaire, la force de gravitation F_g = P fournit exactement l’accélération centripète nécessaire pour courber la trajectoire : a = v² / r = g_h.\nComme la station et tous les objets à l’intérieur subissent la même accélération g_h, ils ont une accélération relative nulle entre eux. C’est la définition de la chute libre sans support : l’impesanteur !',
  },
  {
    id: 6,
    category: 'calcul',
    question: 'Soit deux satellites de 1 000 kg distants de 100 km l’un de l’autre dans l’espace. Quelle est l’intensité de la force d’attraction mutuelle F_{S1/S2} ?',
    context: 'G = 6,67 · 10⁻¹¹ N·m²·kg⁻² ; d = 100 km = 10⁵ m',
    formula: 'F = G \\cdot \\frac{m_1 \\cdot m_2}{d^2}',
    options: [
      {
        id: 'A',
        text: 'F ≈ 6,67 · 10⁻¹⁵ N (infiniment négligeable devant l’attraction de la Terre ~8 000 N)',
        isCorrect: true,
        explanation: 'Bravo ! F = 6,67·10⁻¹¹ · (10³ · 10³) / (10⁵)² = 6,67·10⁻¹¹ · 10⁶ / 10¹⁰ = 6,67 · 10⁻¹⁵ N. C’est pourquoi on néglige toujours l’interaction entre satellites !',
      },
      {
        id: 'B',
        text: 'F ≈ 6,67 N',
        isCorrect: false,
        explanation: 'Attention aux unités ! Il faut convertir 100 km en mètres : d = 100 000 m = 10⁵ m, donc d² = 10¹⁰ m².',
      },
      {
        id: 'C',
        text: 'F = 0 N car ils sont dans le vide',
        isCorrect: false,
        explanation: 'Faux. La gravitation universelle s’exerce à travers le vide spatial.',
      },
      {
        id: 'D',
        text: 'F ≈ 1 000 N',
        isCorrect: false,
        explanation: 'Faux, la constante G est extrêmement petite (10⁻¹¹), il faut des masses planétaires pour avoir des forces considérables.',
      },
    ],
    detailedSolution: 'Calcul méthodique TRC :\n1. Conversion des grandeurs en unités SI :\n   m₁ = 10³ kg, m₂ = 10³ kg\n   d = 100 km = 100 000 m = 10⁵ m\n2. Application de la loi de Newton :\n   F = G · (m₁ · m₂) / d²\n   F = 6,67·10⁻¹¹ · (10³ · 10³) / (10⁵)²\n   F = 6,67·10⁻¹¹ · 10⁶ / 10¹⁰ = 6,67 · 10⁻¹⁵ N.\nComparaison : La Terre exerce sur chaque satellite F_T ≈ 8 000 N. Le rapport F_T / F_{mutuelle} dépasse 10¹⁸ !',
  },
];
