import { QuizQuestion, WeekTopic, SimulationProps } from "../types";
import { SYLLABUS } from "../constants";

// Static lesson and quiz generator — no external API or keys required.
// Generates simple, educational HTML content and 5 MCQs per week from syllabus data.

const LESSON_DETAILS: Record<
  number,
  {
    definition: string;
    coreIdeas: string[];
    formulas: { formula: string; note?: string }[];
  }
> = {
  1: {
    definition:
      'Linear momentum is the product of an object\'s mass and its velocity. It is a vector quantity that describes how difficult it is to stop a moving object.',
    coreIdeas: [
      'Momentum (p) = mass × velocity; it depends on both mass and speed.',
      'Impulse equals the change in momentum and describes how forces acting over time change motion.',
      'Newton\'s Second Law links force and momentum: force is the rate of change of momentum.'
    ],
    formulas: [
      { formula: 'p = m v', note: 'Linear momentum p, mass m, velocity v' },
      { formula: 'J = Δp = F Δt', note: 'Impulse J produced by force F over time Δt' },
      { formula: 'F = dp/dt', note: 'Force equals time rate of change of momentum' }
    ]
  },
  2: {
    definition:
      'Conservation of linear momentum states that in an isolated system (no external net force), the total momentum remains constant. Collisions exchange momentum between bodies.',
    coreIdeas: [
      'Total momentum before an interaction equals total momentum after if no external forces act.',
      'Elastic collisions conserve both momentum and kinetic energy; inelastic collisions conserve momentum but not kinetic energy.',
      'Use conservation laws to solve collision problems in one or two dimensions.'
    ],
    formulas: [
      { formula: 'm_1 v_{1i} + m_2 v_{2i} = m_1 v_{1f} + m_2 v_{2f}', note: 'Momentum conservation in isolated two-body system' },
      { formula: 'K_{i} = K_{f} (elastic)', note: 'Kinetic energy conserved in elastic collisions; not conserved in inelastic collisions' }
    ]
  },
  3: {
    definition:
      'Mechanical energy covers work, kinetic energy (energy of motion) and potential energy (stored energy due to position). Work transfers energy to or from a system.',
    coreIdeas: [
      'Work is done when a force causes displacement in the direction of the force.',
      'Kinetic energy depends on mass and speed; potential energy often depends on position in a field (e.g., gravity).',
      'Power measures how fast work is done or energy is transferred.'
    ],
    formulas: [
      { formula: 'W = F · s (or ∫ F·dx)', note: 'Work W from force F over displacement s' },
      { formula: 'K = 1/2 m v^2', note: 'Kinetic energy' },
      { formula: 'U = m g h', note: 'Gravitational potential energy near Earth\'s surface' },
      { formula: 'P = dW/dt = F · v', note: 'Power; rate of doing work' }
    ]
  },
  4: {
    definition:
      'Conservation of mechanical energy states that in the absence of non-conservative forces (like friction), the sum of kinetic and potential energy remains constant. Machines trade force and distance to do work more conveniently.',
    coreIdeas: [
      'Energy can transform between kinetic and potential forms; total mechanical energy stays constant if no energy lost to heat.',
      'Machines (levers, pulleys) provide mechanical advantage but do not create energy.',
      'Efficiency compares useful output energy (or work) to input energy.'
    ],
    formulas: [
      { formula: 'K_i + U_i = K_f + U_f (if conservative)', note: 'Energy conservation' },
      { formula: 'Mechanical advantage (MA) = load / effort', note: 'How much a machine multiplies force' },
      { formula: 'Efficiency = (useful work out / work in) × 100%', note: 'Expressed as a percentage' }
    ]
  },
  5: {
    definition:
      'Temperature is a measure of the average kinetic energy of particles in a substance; heat is energy transferred between bodies because of temperature difference.',
    coreIdeas: [
      'Temperature scales (Celsius, Kelvin) measure thermal state; Kelvin is absolute temperature for scientific formulas.',
      'Heat flows from hot to cold until thermal equilibrium is reached.',
      'Thermometers provide practical ways to measure temperature by exploiting material property changes.'
    ],
    formulas: [
      { formula: '\\bar{E}_{kinetic} ∝ k_B T', note: 'Mean kinetic energy of molecules proportional to absolute temperature (qualitative for SSS2)' }
    ]
  },
  6: {
    definition:
      'Thermal expansion describes how materials change size with temperature; solids, liquids and gases expand differently. Linear, area and volume expansivity quantify these changes.',
    coreIdeas: [
      'Most materials expand on heating and contract on cooling.',
      'Linear expansion relates change in length to initial length and temperature change; area and volume expansions follow similarly.',
      'Expansion must be accounted for in structures and measuring instruments.'
    ],
    formulas: [
      { formula: 'ΔL = α L_0 ΔT', note: 'Linear expansion; α is linear expansivity' },
      { formula: 'ΔA ≈ 2α A_0 ΔT', note: 'Area expansion (approximate for small ΔT)' },
      { formula: 'ΔV ≈ 3α V_0 ΔT', note: 'Volume expansion (approximate for small ΔT)' }
    ]
  },
  7: {
    definition:
      'Heat transfer explains how thermal energy moves between bodies: conduction (through materials), convection (by fluid motion) and radiation (electromagnetic waves).',
    coreIdeas: [
      'Conduction occurs in solids where particles transfer energy through collisions and interactions.',
      'Convection involves bulk movement of fluids carrying heat with them.',
      'Radiation transfers energy by electromagnetic waves and does not require a medium.'
    ],
    formulas: [
      { formula: 'Q̇ = -k A (ΔT / L)', note: 'Fourier\'s law for steady conduction (heat per unit time)' },
      { formula: 'P/A = σ T^4', note: 'Stefan–Boltzmann law for thermal radiation from a surface (qualitative awareness)' }
    ]
  },
  8: {
    definition:
      'Heat measurement topics cover specific heat capacity, which links temperature change to heat added, and latent heat, which is energy absorbed or released during phase changes without temperature change.',
    coreIdeas: [
      'Specific heat depends on material and tells how much heat raises unit mass by one degree.',
      'Latent heat is required to change phase (e.g., melting, vaporisation) at constant temperature.',
      'Calorimetry methods measure heat using temperature changes and known masses.'
    ],
    formulas: [
      { formula: 'Q = m c ΔT', note: 'Heat to change temperature; c is specific heat capacity' },
      { formula: 'Q = m L', note: 'Latent heat for phase change; L is latent heat per unit mass' }
    ]
  },
  9: {
    definition:
      'Gas laws describe relationships between pressure, volume and temperature of gases; pressure is force per unit area due to particle collisions with container walls.',
    coreIdeas: [
      'Pressure arises from molecular impacts; measured in pascals (Pa) or atmospheres (atm).',
      'Simple gas laws (Boyle, Charles) apply under conditions of ideal behaviour.',
      'Barometers measure atmospheric pressure using a column of liquid.'
    ],
    formulas: [
      { formula: 'P = F / A', note: 'Pressure definition' },
      { formula: 'P V = constant (Boyle\'s Law, T constant)', note: 'Inverse relation of P and V at fixed temperature' }
    ]
  },
  10: {
    definition:
      'Further gas laws relate pressure, volume and temperature: Charles\'s law (V ∝ T at constant P), Gay-Lussac\'s/Pressure law (P ∝ T at constant V), and the ideal gas law combines them.',
    coreIdeas: [
      'State variables of a gas are interdependent; changing one affects others unless constrained.',
      'Use simple proportionalities to solve problems at constant one variable (P or V).',
      'The ideal gas law is a useful model: PV = nRT.'
    ],
    formulas: [
      { formula: 'V / T = constant (Charles\'s Law)', note: 'Volume proportional to absolute temperature at constant pressure' },
      { formula: 'P V = n R T', note: 'Ideal gas law (n = moles, R = gas constant)' }
    ]
  },
  11: {
    definition:
      'Revision summarises key concepts and formulae across topics to prepare students for assessments and deeper problem solving.',
    coreIdeas: [
      'Identify which conservation laws or formulas apply to a problem (energy, momentum, gas laws).',
      'Practice problem setup: choose system, draw diagrams, list knowns/unknowns, pick relevant equations.',
      'Know units and be careful with vectors vs scalars.'
    ],
    formulas: [
      { formula: 'p = m v; K = 1/2 m v^2; Q = m c ΔT', note: 'Common formulas across terms — keep a formula sheet' }
    ]
  },
  12: {
    definition:
      'Examinations week focuses on applying knowledge under timed conditions, using a clear formula sheet and exam strategies.',
    coreIdeas: [
      'Read questions carefully, show working, and label answers with units.',
      'Manage time: attempt high-value questions first and allocate time to check answers.',
      'Use approximations and significant figures appropriately.'
    ],
    formulas: [
      { formula: 'Keep key relations handy (p = m v, K = 1/2 m v^2, Q = m c ΔT, PV = nRT)', note: 'Essential formula reminders' }
    ]
  }
};

const makeLessonHtml = (topic: WeekTopic) => {
  const details = LESSON_DETAILS[topic.week];
  if (!details) {
    return `<h3>Introduction</h3><p><strong>${topic.title}</strong>: ${topic.description}</p><p>Details coming soon.</p>`;
  }

  const defHtml = `<h3>Definition</h3><p>${details.definition}</p>`;
  const coreHtml = `<h4>Core ideas</h4><ul>${details.coreIdeas.map((i) => `<li>${i}</li>`).join('')}</ul>`;
  const formulaHtml = `<h4>Representative formula(s)</h4><ul>${details.formulas
    .map((f) => `<li><code>${f.formula}</code>${f.note ? ' — ' + f.note : ''}</li>`)
    .join('')}</ul>`;

  const example = `<h4>Real-world Example</h4><p>One or two sentences applying the ideas of ${topic.title} to everyday or laboratory situations.</p>`;
  const summary = `<h4>Summary</h4><p>Recap: remember the definition, main ideas, and the representative formulas listed above.</p>`;

  return `${defHtml}\n${coreHtml}\n${formulaHtml}\n${example}\n${summary}`;
};

const makeQuizForTopic = (topic: WeekTopic): QuizQuestion[] => {
  const details = LESSON_DETAILS[topic.week];
  const formulaPool = [
    'p = m v',
    'K = 1/2 m v^2',
    'Q = m c ΔT',
    'P V = n R T',
    'F = m a',
    'U = m g h',
    'ΔL = α L_0 ΔT'
  ];

  const categoryUnitMap: Record<string, string> = {
    Momentum: 'kg m/s',
    Energy: 'Joule (J)',
    Heat: 'Celsius (°C)',
    Gas: 'Pascal (Pa)',
    Revision: 'Depends on question'
  };

  // Q1: Definition
  const q1Options = [
    details.definition,
    `An unrelated biological definition: cells and organisms.`,
    `A historical description rather than a physical law.`,
    `A technology/process description not related to physics.`
  ];

  // Q2: Core idea (pick first core idea as correct)
  const correctCore = details.coreIdeas[0];
  const q2Options = [
    correctCore,
    details.coreIdeas[1] || 'Another core idea',
    'An incorrect statement about electricity.',
    'A wrong assertion about chemical reactions.'
  ];

  // Q3: Formula identification — pick first formula from details as correct
  const correctFormula = details.formulas[0]?.formula || formulaPool[0];
  const formulaDistractors = formulaPool.filter((f) => f !== correctFormula).slice(0, 3);
  const q3Options = [correctFormula, ...formulaDistractors];

  // Q4: Application — craft options based on category
  const appByCategory: Record<string, string[]> = {
    Momentum: [
      'A collision between two billiard balls',
      'Measuring room temperature with a thermometer',
      'Charging a phone battery',
      'Drawing a circuit diagram'
    ],
    Energy: [
      'A falling object gaining speed and converting potential to kinetic energy',
      'Measuring pressure with a barometer',
      'Using an ammeter to measure current',
      'Growing plants in sunlight (biology)'
    ],
    Heat: [
      'Heating water on a stove (temperature rises)',
      'A perfectly elastic collision',
      'Measuring resistance in a wire',
      'Charging a capacitor'
    ],
    Gas: [
      'Compressing air in a syringe and observing pressure change',
      'Melting ice at 0°C',
      'Using a lever to lift a load',
      'Measuring electric potential'
    ],
    Revision: [
      'Solving a mixed problem using conservation laws',
      'Observing chemical reactions',
      'Growing plants',
      'Drawing historical timelines'
    ]
  };

  const appOptions = appByCategory[topic.category] || appByCategory.Revision;

  // Q5: Units/formula application
  const correctUnit = categoryUnitMap[topic.category] || 'Unit not specific';
  const unitOptions = [
    correctUnit,
    'Coulomb (C)',
    'Meter per second squared (m/s^2)',
    'Mole (mol)'
  ];

  // Build QuizQuestion objects ensuring 4 options and correctAnswer index
  const q1: QuizQuestion = {
    question: `Which statement best matches the definition of ${topic.title}?`,
    options: q1Options,
    correctAnswer: 0,
    explanation: 'The first option matches the lesson definition.'
  };

  const q2: QuizQuestion = {
    question: `Which of the following is a core idea for ${topic.title}?`,
    options: q2Options,
    correctAnswer: 0,
    explanation: 'The first option is taken from the listed core ideas.'
  };

  const q3: QuizQuestion = {
    question: `Which formula is most representative for ${topic.title}?`,
    options: q3Options,
    correctAnswer: 0,
    explanation: 'The first option is the representative formula listed in the lesson.'
  };

  const q4: QuizQuestion = {
    question: `Which example best illustrates an application of ${topic.title}?`,
    options: appOptions,
    correctAnswer: 0,
    explanation: 'The first option is a typical real-world application tied to the category.'
  };

  const q5: QuizQuestion = {
    question: `Which unit is most relevant when studying ${topic.title}?`,
    options: unitOptions,
    correctAnswer: 0,
    explanation: `The correct unit for the category ${topic.category} is shown in the first option.`
  };

  return [q1, q2, q3, q4, q5];
};

export const generateLesson = async (topic: WeekTopic): Promise<string> => {
  // If a specific week has richer prewritten content in the future, swap here.
  return makeLessonHtml(topic);
};

export const generateQuiz = async (topic: WeekTopic): Promise<QuizQuestion[]> => {
  return makeQuizForTopic(topic);
};

export const createChatSession = (topic: WeekTopic) => {
  // Lightweight mock chat for offline/local use.
  return {
    async sendMessage({ message }: { message: string }) {
      // Provide a short, helpful canned reply referencing the topic.
      const reply = `(local) I'm a study helper for ${topic.title}. You asked: "${message}" — try asking for a definition, an example, or a formula.`;
      return { text: reply };
    }
  } as any;
};

// Optional helper: export all prebuilt lessons/quizzes for convenience
export const getAllLessons = async () => {
  return Promise.all(SYLLABUS.map((t) => generateLesson(t)));
};

export const getAllQuizzes = async () => {
  return Promise.all(SYLLABUS.map((t) => generateQuiz(t)));
};
