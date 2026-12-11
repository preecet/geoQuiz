import { QuizQuestion } from '../types';

export const QUESTIONS_PART_2: QuizQuestion[] = [
  // =========================================================================
  // TOPIC 8: Sedimentary Environments & Rocks (8 questions)
  // =========================================================================
  {
    id: 'sedimentary-1',
    topicId: 'sedimentary',
    numberInTopic: 1,
    prompt: 'Which of these is correct?',
    options: [
      { key: 'a', text: 'All sedimentary rocks are clastic' },
      { key: 'b', text: 'All sedimentary rocks are siliciclastic' },
      { key: 'c', text: 'Mud formed of clay is siliciclastic' },
      { key: 'd', text: 'All clasts are produced by erosion' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Clay minerals are hydrous aluminosilicates, so mud and mudrocks composed of detrital clay and silt grains are classified as fine-grained siliciclastic (silicate-fragment) sedimentary rocks.',
    distractorNote:
      'Many sedimentary rocks are chemical (e.g. evaporites like halite/gypsum) or biogenic (e.g. reef limestone, coal, chert) rather than clastic or siliciclastic (a, b). Clasts can also be produced by volcanic explosions (pyroclasts) or biological shell fragmentation (bioclasts) rather than solely by erosion (d).',
    keyTerms: ['Siliciclastic', 'Clastic vs chemical/biogenic', 'Aluminosilicate clays'],
  },
  {
    id: 'sedimentary-2',
    topicId: 'sedimentary',
    numberInTopic: 2,
    prompt: 'Which of these is least likely to contain cross-bedding?',
    options: [
      { key: 'a', text: 'Sand formed into ripples by wave action' },
      { key: 'b', text: 'Sand deposited by the wind' },
      { key: 'c', text: 'A mudflow' },
      { key: 'd', text: 'A pyroclastic flow' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Cross-bedding forms by the migration of ripples or dunes under traction in fluid flows (water, wind, or dilute turbulent pyroclastic surges). A mudflow (debris flow) is a dense, viscous, matrix-supported mass flow that freezes en masse without sorting grains into migrating bedforms, producing chaotic, poorly sorted, structureless deposits.',
    distractorNote:
      'Wave ripples (a), aeolian desert dunes (b), and turbulent pyroclastic density currents/surges (d) all commonly preserve cross-lamination or cross-bedding.',
    keyTerms: ['Cross-bedding', 'Debris flow / Mudflow', 'Matrix-supported', 'Bedform migration'],
  },
  {
    id: 'sedimentary-3',
    topicId: 'sedimentary',
    numberInTopic: 3,
    prompt: 'Which of these bedforms is usually symmetric in cross-section?',
    options: [
      { key: 'a', text: 'Wave-formed ripples' },
      { key: 'b', text: 'Ripples made by a tidal current' },
      { key: 'c', text: 'Ripples on the bed of a river' },
      { key: 'd', text: 'Desert sand dunes' },
    ],
    answerMode: 'single',
    correctAnswers: ['a'],
    explanation:
      'Wave-formed (oscillation) ripples are produced by the back-and-forth orbital motion of water near the seabed beneath passing waves. Because the oscillatory flow pushes sand equally in both directions, the resulting ripples have symmetric crests and troughs.',
    distractorNote:
      'Unidirectional flows—rivers (c), prevailing winds forming desert dunes (d), and individual flood/ebb tidal currents (b)—produce asymmetric bedforms with a gentle upstream (stoss) slope and a steeper downstream (lee) avalanche face.',
    keyTerms: ['Symmetrical wave ripples', 'Asymmetrical current ripples', 'Stoss vs lee side', 'Palaeocurrents'],
  },
  {
    id: 'sedimentary-4',
    topicId: 'sedimentary',
    numberInTopic: 4,
    prompt: 'Which of these is a valid expression of Walther’s Law?',
    options: [
      { key: 'a', text: 'The present is the key to the past' },
      {
        key: 'b',
        text: 'In a sedimentary succession, grain-size tends to become finer as you go upwards',
      },
      { key: 'c', text: 'A thirsty sedimentologist always heads for the delta bar' },
      {
        key: 'd',
        text: 'The lateral juxtaposition of sedimentary environments at an instant in time is reflected by environmental changes seen in a vertical succession, which represent the same location over a period of time.',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'Walther’s Law of Facies states that in a conformable vertical succession (with no major erosional breaks/unconformities), the sequence of sedimentary facies stacked vertically reflects environments that originally existed laterally adjacent to one another as shorelines transgressed or regressed.',
    distractorNote:
      '"The present is the key to the past" (a) is Hutton/Lyell’s Principle of Uniformitarianism. Upward fining (b) occurs in specific settings (e.g. meandering river point bars or turbidites), whereas deltas coarsen upwards.',
    keyTerms: ["Walther's Law", 'Facies', 'Transgression & regression', 'Conformable succession'],
  },
  {
    id: 'sedimentary-5',
    topicId: 'sedimentary',
    numberInTopic: 5,
    prompt: 'Which of these minerals would you not expect to find in an evaporite deposit?',
    options: [
      { key: 'a', text: 'Calcite' },
      { key: 'b', text: 'Chlorite' },
      { key: 'c', text: 'Gypsum' },
      { key: 'd', text: 'Halite' },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Chlorite is a green, hydrous Fe–Mg aluminosilicate sheet mineral typical of low-grade regional metamorphism (greenschist facies) and hydrothermal alteration—it does not precipitate directly from evaporating seawater.',
    distractorNote:
      'When seawater evaporates in restricted arid basins, minerals precipitate in order of increasing solubility: first carbonates such as calcite (CaCO₃), then sulfates such as gypsum/anhydrite (CaSO₄·2H₂O / CaSO₄), then chlorides such as halite (NaCl) and bitter potassium/magnesium salts.',
    keyTerms: ['Evaporite sequence', 'Chlorite', 'Precipitation order', 'Sabkha / playa'],
  },
  {
    id: 'sedimentary-6',
    topicId: 'sedimentary',
    numberInTopic: 6,
    prompt: 'Which of these minerals have identical chemical compositions?',
    options: [
      { key: 'a', text: 'Anhydrite and gypsum' },
      { key: 'b', text: 'Aragonite and calcite' },
      { key: 'c', text: 'Dolomite and calcite' },
      { key: 'd', text: 'Gypsum and halite' },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Aragonite and calcite are polymorphs of calcium carbonate—both have the exact chemical formula CaCO₃, differing only in their crystal lattice (orthorhombic aragonite vs trigonal calcite). Many marine organisms secrete aragonite shells that later recrystallise into more stable calcite during diagenesis.',
    distractorNote:
      'Anhydrite (CaSO₄) lacks water whereas gypsum (CaSO₄·2H₂O) is hydrated (a); dolomite (CaMg(CO₃)₂) contains magnesium unlike calcite (c); halite is NaCl (d).',
    keyTerms: ['Polymorphs', 'Aragonite vs calcite (CaCO₃)', 'Diagenetic recrystallisation'],
  },
  {
    id: 'sedimentary-7',
    topicId: 'sedimentary',
    numberInTopic: 7,
    prompt: 'Which of these is not a characteristic attribute of a braided river?',
    options: [
      { key: 'a', text: 'High sediment load and seasonally varying flow' },
      { key: 'b', text: 'Deposition mostly of sand and gravel' },
      { key: 'c', text: 'Several interconnecting channels' },
      { key: 'd', text: 'Migrating meanders' },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'Migrating meanders (curved single channels with point bars, oxbow lakes, and muddy floodplains) are characteristic of lower-gradient meandering rivers, not braided rivers.',
    distractorNote:
      'Braided rivers occur on steeper gradients with highly variable discharge (e.g. glacial outwash plains or semi-arid mountain fronts) and abundant coarse bedload (sand and gravel), causing the flow to split into multiple shifting, interconnecting channels separated by mid-channel braid bars (a, b, c).',
    keyTerms: ['Braided vs meandering rivers', 'Braid bars', 'Point bar', 'Fluvial facies'],
  },
  {
    id: 'sedimentary-8',
    topicId: 'sedimentary',
    numberInTopic: 8,
    prompt: 'Which of these can happen during diagenesis?',
    options: [
      { key: 'a', text: 'Cementation' },
      { key: 'b', text: 'Compaction' },
      { key: 'c', text: 'Mineralogic changes' },
      { key: 'd', text: 'All three' },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'Diagenesis encompasses all physical, chemical, and biological changes that turn loose sediment into solid sedimentary rock (lithification) at low temperatures (<~150–200 °C) and shallow burial depths. This includes mechanical compaction (expelling pore water), cementation (precipitating calcite, silica, or iron oxide in pores), and mineralogic changes (such as aragonite → calcite or dolomitisation).',
    distractorNote:
      'Only when temperatures and pressures exceed ~150–200 °C does diagenesis grade into low-grade metamorphism (zeolite facies).',
    keyTerms: ['Diagenesis', 'Lithification', 'Compaction & cementation', 'Recrystallisation'],
  },

  // =========================================================================
  // TOPIC 9: Structural Geology & Deformation (5 questions)
  // =========================================================================
  {
    id: 'structural-1',
    topicId: 'structural',
    numberInTopic: 1,
    prompt: 'Which of these is not an example of ductile deformation?',
    options: [
      { key: 'a', text: 'A fold' },
      { key: 'b', text: 'Mylonite' },
      { key: 'c', text: 'Cleavage in a mudrock' },
      { key: 'd', text: 'A fault' },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'A fault is a fracture across which rock blocks have slipped discretely—the classic product of BRITTLE deformation in the cooler, shallower upper crust where stress exceeds rock fracture strength.',
    distractorNote:
      'Folds (a), mylonites (fine-grained, intensely sheared ductile fault-zone rocks formed at depth, b), and slaty cleavage formed by pressure solution and mineral rotation/recrystallisation in mudrocks (c) are all forms of continuous, ductile deformation.',
    keyTerms: ['Brittle vs ductile deformation', 'Fault', 'Mylonite', 'Brittle–ductile transition'],
  },
  {
    id: 'structural-2',
    topicId: 'structural',
    numberInTopic: 2,
    prompt: 'What is a recumbent fold?',
    options: [
      { key: 'a', text: 'One in which the hinge line is bent' },
      { key: 'b', text: 'One in which the hinge line dips at less than 10 degrees' },
      { key: 'c', text: 'One in which the axial plane dips at less than 10 degrees' },
      { key: 'd', text: 'One in which the limbs are almost parallel' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'A recumbent fold is a fold that has been overturned so completely that it lies essentially on its side, with its axial plane (axial surface) nearly horizontal—formally dipping at less than 10° from the horizontal. They are common in intense collisional mountain belts such as the Alps.',
    distractorNote:
      'A fold with nearly parallel limbs is an isoclinal fold (d); a fold with a horizontal hinge line is simply a non-plunging fold (b).',
    keyTerms: ['Recumbent fold', 'Axial plane dip', 'Isoclinal fold', 'Overturned limb'],
  },
  {
    id: 'structural-3',
    topicId: 'structural',
    numberInTopic: 3,
    prompt: 'What is deep time?',
    options: [
      { key: 'a', text: 'The age of the stratum in the lowest part of a mine' },
      {
        key: 'b',
        text: 'The necessarily very long timescale represented by the sequential deposition of rock, followed by its burial, deformation, erosion and then the deposition of a new succession of rock above the unconformity',
      },
      {
        key: 'c',
        text: 'The depth below the ground surface to a buried unconformity',
      },
      { key: 'd', text: 'The average rate at which a fault moves' },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'The concept of "deep time"—pioneered by James Hutton in 1788 at Siccar Point, Scotland—recognises the immense geological timescales required for sediments to be deposited, buried, lithified, tilted/folded, uplifted, eroded to a planar surface, and buried beneath younger horizontal strata across an angular unconformity ("no vestige of a beginning, no prospect of an end").',
    distractorNote:
      'Deep time refers to the vastness of geological time (millions to billions of years), not physical depth in a mine or borehole (a, c) or slip velocity (d).',
    keyTerms: ['Deep time', 'James Hutton', 'Siccar Point', 'Angular unconformity'],
  },
  {
    id: 'structural-4',
    topicId: 'structural',
    numberInTopic: 4,
    prompt: 'Which of these is correct?',
    options: [
      {
        key: 'a',
        text: 'Normal faults have footwalls, whereas reverse faults have hanging walls',
      },
      {
        key: 'b',
        text: 'If a fault is curved, this can allow the displacement between adjacent blocks of crust to be rotational',
      },
      {
        key: 'c',
        text: 'A horse is an upthrown block between two normal faults',
      },
      {
        key: 'd',
        text: 'A reverse fault is one whose direction of movement has changed over time',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Listric (concave-upward curved) faults flatten with depth; as the hanging wall slides down a curved fault plane, the block rotates (forming tilted fault blocks and rollover anticlines in extensional basins).',
    distractorNote:
      'EVERY inclined fault has both a hanging wall (above the fault plane) and a footwall (below it) (a). An upthrown block between two normal faults is a HORST—not a "horse" (a horse is a fault-bounded lens in a duplex) (c). A reverse fault is formed by compression where the hanging wall moves UP relative to the footwall (d).',
    keyTerms: ['Listric fault', 'Rotational faulting', 'Hanging wall & footwall', 'Horst vs graben'],
  },
  {
    id: 'structural-5',
    topicId: 'structural',
    numberInTopic: 5,
    prompt: 'Which of these is a left-lateral transcurrent fault?',
    options: [
      { key: 'a', text: 'The Altyn Tagh Fault' },
      { key: 'b', text: 'The Great Glen Fault' },
      { key: 'c', text: 'The Karakoram Fault' },
      { key: 'd', text: 'The San Andreas Fault' },
    ],
    answerMode: 'either',
    correctAnswers: ['a', 'b'],
    explanation:
      'Both the Altyn Tagh Fault (northern Tibet, actively accommodating India–Asia indentation) and Scotland’s Great Glen Fault (major sinistral displacement during the late Caledonian orogeny) are famous left-lateral (sinistral) strike-slip faults—standing on one side, the opposite block moves to your left. (Both A and B are accepted!)',
    distractorNote:
      'The San Andreas Fault in California (d) and the Karakoram Fault in western Tibet (c) are both right-lateral (dextral) strike-slip faults.',
    keyTerms: ['Left-lateral (sinistral) fault', 'Right-lateral (dextral) fault', 'Transcurrent / Strike-slip fault'],
  },

  // =========================================================================
  // TOPIC 10: Earth Resources & Hydrocarbons (10 questions)
  // =========================================================================
  {
    id: 'resources-1',
    topicId: 'resources',
    numberInTopic: 1,
    prompt: 'Which is the correct definition of ‘reserves’ in the context of a country’s natural resources?',
    options: [
      { key: 'a', text: 'Areas where both exploration and extraction are prohibited' },
      { key: 'b', text: 'Areas where extraction but not exploration is prohibited' },
      { key: 'c', text: 'The amount that could be profitably and legally extracted' },
      { key: 'd', text: 'The total amount that could be extracted regardless of price' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'In resource geology, "reserves" are the proven subset of total resources that have been geologically identified and can be extracted both economically (profitably at current market prices and technology) and legally. Reserves therefore fluctuate as commodity prices, extraction technology, and regulations change.',
    distractorNote:
      'The total geological endowment regardless of economics is the "resource" (or resource base), not the reserve (d). Protected wildlife areas are nature reserves, not mineral reserves (a, b).',
    keyTerms: ['Reserves vs resources', 'Economic viability', 'Cut-off grade'],
  },
  {
    id: 'resources-2',
    topicId: 'resources',
    numberInTopic: 2,
    prompt: 'How is porosity defined?',
    options: [
      { key: 'a', text: 'The average size of the pores in a rock' },
      {
        key: 'b',
        text: 'The fraction of a rock’s volume that is occupied by air or other fluids',
      },
      {
        key: 'c',
        text: 'The fraction of pores in a sedimentary rock that have become filled by cement',
      },
      { key: 'd', text: 'The rate at which fluids can seep through a rock' },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Porosity (usually expressed as a percentage or fraction) is the proportion of a rock’s total bulk volume made up of void/pore spaces that can store fluids such as groundwater, oil, or natural gas. Well-sorted, loosely cemented sandstones often have 15–30% porosity.',
    distractorNote:
      'The rate/ease with which fluids flow through interconnected pores is PERMEABILITY (d), not porosity. A rock like clay/shale can have high porosity but very low permeability because its pores are tiny and poorly connected.',
    keyTerms: ['Porosity', 'Permeability', 'Reservoir rock', 'Aquifer'],
  },
  {
    id: 'resources-3',
    topicId: 'resources',
    numberInTopic: 3,
    prompt: 'Which of these are hydrocarbons? (Select all that apply)',
    options: [
      { key: 'a', text: 'Butane' },
      { key: 'b', text: 'Coal' },
      { key: 'c', text: 'Crude oil' },
      { key: 'd', text: 'Methane' },
    ],
    answerMode: 'multi',
    correctAnswers: ['a', 'c', 'd'],
    explanation:
      'Hydrocarbons are organic compounds composed exclusively (or overwhelmingly) of hydrogen and carbon atoms. Methane (CH₄), butane (C₄H₁₀), and crude oil (a complex liquid mixture of alkanes, cycloalkanes, and aromatic hydrocarbons) are all hydrocarbons.',
    distractorNote:
      'Coal (b) is a fossil fuel, but it is NOT a hydrocarbon—it is a solid carbon-rich sedimentary rock formed from terrestrial plant matter containing substantial oxygen, nitrogen, sulfur, and mineral ash alongside carbon and relatively little hydrogen.',
    keyTerms: ['Hydrocarbons', 'Alkanes (CH₄, C₄H₁₀)', 'Crude oil vs coal'],
  },
  {
    id: 'resources-4',
    topicId: 'resources',
    numberInTopic: 4,
    prompt:
      'If a hydrocarbon source rock is buried at a temperature of about 170°C for ten million years, what hydrocarbons would it be likely to contain?',
    options: [
      { key: 'a', text: 'Mostly oil' },
      { key: 'b', text: 'A mixture of oil and gas' },
      { key: 'c', text: 'Gas only' },
      {
        key: 'd',
        text: 'None: all the hydrogen would have been driven off, leaving only graphite behind',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Thermal maturation of kerogen follows distinct temperature windows: the oil window lies at roughly 60–120 °C (up to ~150 °C), above which thermal cracking breaks larger oil molecules into light natural gas (mostly methane). At ~170 °C over 10 Ma, the source rock is firmly in the gas window (~150–220 °C), containing gas only.',
    distractorNote:
      'Graphitisation (driving off all hydrogen to leave pure carbon/graphite, d) requires much higher temperatures (>~220–250 °C, into metamorphic conditions).',
    keyTerms: ['Oil window (60–150 °C)', 'Gas window (150–220 °C)', 'Thermal cracking', 'Kerogen maturation'],
  },
  {
    id: 'resources-5',
    topicId: 'resources',
    numberInTopic: 5,
    prompt: 'What would be a reasonable depth for an oil well?',
    options: [
      { key: 'a', text: '300 m' },
      { key: 'b', text: '3 km' },
      { key: 'c', text: '10 km' },
      { key: 'd', text: '30 km' },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Assuming a typical continental geothermal gradient of ~25–30 °C/km, the oil window (60–120 °C) sits around 2–4 km depth. Consequently, ~3 km is a very typical commercial depth for an oil well tapping a trapped sedimentary reservoir.',
    distractorNote:
      'At 300 m, source rocks are usually too cool/immature unless oil migrated far upwards; at 10 km (~250–300 °C), oil has long been cracked/destroyed; and 30 km is near the base of the continental crust—no drill has ever exceeded ~12.3 km (Kola Superdeep Borehole).',
    keyTerms: ['Geothermal gradient (~25–30 °C/km)', 'Oil window depth', 'Petroleum trap'],
  },
  {
    id: 'resources-6',
    topicId: 'resources',
    numberInTopic: 6,
    prompt: 'What is the origin of most coal?',
    options: [
      {
        key: 'a',
        text: 'Kerogens buried at a sufficiently high temperature for long enough to drive off all the oxygen and hydrogen',
      },
      { key: 'b', text: 'Dead plant material accumulated on a swampy delta top' },
      {
        key: 'c',
        text: 'Thick accumulations of marine plankton that were buried by an advancing delta',
      },
      { key: 'd', text: 'A prairie fire' },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Coal forms from terrestrial woody plant debris accumulating in waterlogged, anoxic swamp and mire environments (such as Carboniferous tropical delta tops). Low oxygen inhibits complete bacterial decay, allowing thick peat to form, which burial compresses and heats through lignite → bituminous coal → anthracite.',
    distractorNote:
      'Marine plankton buried in anoxic muds (c) is the source of OIL and natural gas, not coal. Driving off all O and H (a) produces graphite rather than coal.',
    keyTerms: ['Coalification', 'Peat → Lignite → Bituminous → Anthracite', 'Anoxic swamp', 'Carboniferous'],
  },
  {
    id: 'resources-7',
    topicId: 'resources',
    numberInTopic: 7,
    prompt: 'What is strip mining?',
    options: [
      {
        key: 'a',
        text: 'An underground mining technique to extract a whole seam of coal',
      },
      {
        key: 'b',
        text: 'Removing a shallow seam of coal after stripping away the overburden',
      },
      { key: 'c', text: 'Tunnelling along an ore-bearing vein' },
      { key: 'd', text: 'What miners have to do when it is very hot underground' },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Strip mining (opencast surface mining) is used when a flat-lying mineral or coal seam lies close to the surface. Heavy machinery strips away the overlying soil and waste rock (overburden) in sequential strips to expose and excavate the seam, often backfilling the previous strip afterwards.',
    distractorNote:
      'Extracting a whole seam underground is longwall mining (a), and tunnelling along a steep ore vein is adit/drift/stope underground mining (c).',
    keyTerms: ['Strip / Opencast mining', 'Overburden', 'Stripping ratio'],
  },
  {
    id: 'resources-8',
    topicId: 'resources',
    numberInTopic: 8,
    prompt: 'What is the origin of hydrothermal ore deposits?',
    options: [
      { key: 'a', text: 'Rain falling into a volcanic vent' },
      { key: 'b', text: 'Rain falling on to an active lava flow' },
      { key: 'c', text: 'Groundwater penetrating into a magma-filled chamber' },
      {
        key: 'd',
        text: 'Groundwater circulating in and out of a cooling igneous intrusion',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'Heat from a cooling pluton drives convection cells of hot, mineral-rich aqueous fluids (magmatic water and heated groundwater) through fractures in the intrusion and surrounding country rock. These fluids leach dispersed metals (Cu, Sn, Pb, Zn, Au) and precipitate them as concentrated sulfide/oxide veins as the fluids cool and decompress.',
    distractorNote:
      'Groundwater circulates around and through fractured, solidifying/cooling plutons—not directly into a molten magma chamber (c), nor by rain hitting surface vents or lava flows (a, b).',
    keyTerms: ['Hydrothermal circulation', 'Mineral veins', 'Sulfide ores', 'Porphyry copper'],
  },
  {
    id: 'resources-9',
    topicId: 'resources',
    numberInTopic: 9,
    prompt: 'Why is no iron produced from banded iron formations less than a billion years old?',
    options: [
      { key: 'a', text: 'The maturation time would be insufficient' },
      { key: 'b', text: 'They have not been buried deeply enough' },
      { key: 'c', text: 'They are protected by international treaty' },
      {
        key: 'd',
        text: 'The composition of the atmosphere became unconducive to their formation',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'Banded Iron Formations (BIFs) required anoxic oceans where soluble ferrous iron (Fe²⁺) could accumulate in huge concentrations before reacting with early photosynthetic oxygen to precipitate insoluble ferric iron oxides (Fe³⁺, hematite/magnetite). Once the atmosphere and deep oceans became permanently oxygenated (~1.8 Ga, with a brief Neoproterozoic Snowball Earth revival ~0.7 Ga), Fe²⁺ could no longer stay dissolved in seawater, ending major BIF deposition.',
    distractorNote:
      'BIFs are chemical sedimentary precipitates controlled by ocean–atmosphere redox chemistry—not by thermal maturation time, burial depth, or legal treaties.',
    keyTerms: ['Banded Iron Formations (BIFs)', 'Fe²⁺ vs Fe³⁺', 'Great Oxidation Event', 'Redox conditions'],
  },
  {
    id: 'resources-10',
    topicId: 'resources',
    numberInTopic: 10,
    prompt: 'What is an artesian well?',
    options: [
      { key: 'a', text: 'One designed by a master craftsman' },
      {
        key: 'b',
        text: 'One in which the pressure is sufficient to drive the water to the surface',
      },
      {
        key: 'c',
        text: 'One producing a brine which a potassium salt called artesia is dissolved',
      },
      { key: 'd', text: 'One that is dry for part of the year' },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'In a confined aquifer (e.g. a permeable sandstone sandwiched between impermeable aquicludes in a synclinal basin), hydrostatic pressure builds because the recharge zone sits at higher elevation. When a well punctures the upper confining layer below the piezometric surface, natural hydraulic head forces groundwater upwards—and if the piezometric surface lies above ground level, water flows to the surface without pumping (a flowing artesian well).',
    distractorNote:
      'The name comes from the historic Artois province in northern France where such wells were drilled in the Middle Ages—not from "artisan" (a) or a fictional salt (c).',
    keyTerms: ['Confined aquifer', 'Piezometric surface', 'Hydrostatic head', 'Aquiclude'],
  },

  // =========================================================================
  // TOPIC 11: Fossils & Biostratigraphy (10 questions)
  // =========================================================================
  {
    id: 'fossils-1',
    topicId: 'fossils',
    numberInTopic: 1,
    prompt: 'What is or was a lycopod?',
    options: [
      { key: 'a', text: 'A marine reptile' },
      { key: 'b', text: 'A dinosaur that walked on two legs' },
      { key: 'c', text: 'A kind of millipede that lived more than 200 million years ago' },
      {
        key: 'd',
        text: 'The kind of plants making up the trees from which most of the Carboniferous coal was formed',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'Lycopods (lycophytes) are an ancient group of vascular spore-bearing plants. While modern clubmosses are tiny, giant arborescent lycopods such as Lepidodendron and Sigillaria grew 30–40 m tall in Carboniferous coal swamps and contributed the bulk of the biomass that formed Northern Hemisphere coal seams.',
    distractorNote:
      'Marine reptiles include ichthyosaurs and plesiosaurs (a); bipedal dinosaurs include theropods (b); giant Carboniferous millipedes were Arthropleura (c).',
    keyTerms: ['Lycopods', 'Lepidodendron', 'Carboniferous coal forests', 'Vascular plants'],
  },
  {
    id: 'fossils-2',
    topicId: 'fossils',
    numberInTopic: 2,
    prompt:
      'Based on the example in Figure 12.7 (shown below), if you found fossils of species A and species C preserved in the same bed of rock, what would be the most appropriate estimate of the age of that deposit?',
    options: [
      { key: 'a', text: '459–500 million years' },
      { key: 'b', text: '466–480 million years' },
      { key: 'c', text: '478–480 million years' },
      { key: 'd', text: '466–493 million years' },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'When two fossil species occur together in the same rock bed (a concurrent range / fossil assemblage), the sediment must have been deposited during the time interval when BOTH species were alive simultaneously. Species A existed from 480–459 Ma and Species C from 500–466 Ma; their overlapping concurrent range is 466–480 Ma.',
    distractorNote:
      '459–500 Ma (a) is the full combined span (union) of A and C rather than their overlap. 478–480 Ma (c) is the narrow overlap of Species A and Species B (not C). 466–493 Ma (d) incorrectly uses the start of Species B instead of Species A.',
    keyTerms: ['Biostratigraphy', 'Concurrent range', 'Fossil assemblage', 'Relative dating'],
    diagramType: 'fossil-range-12-7',
  },
  {
    id: 'fossils-3',
    topicId: 'fossils',
    numberInTopic: 3,
    prompt: 'What is a trace fossil?',
    options: [
      {
        key: 'a',
        text: 'One that is so badly preserved that very few signs of it remain in the rock',
      },
      { key: 'b', text: 'One that is too small to see without optical aid' },
      {
        key: 'c',
        text: 'Marks preserved in a sedimentary rock that record the passage of a living organism',
      },
      { key: 'd', text: 'One that is diagnostic of a specific age range' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Trace fossils (ichnofossils) preserve indirect evidence of an organism’s behaviour and activity—such as burrows, footprints/trackways, grazing trails, borings, and coprolites—rather than body parts. Because they are preserved in situ, they are superb indicators of palaeoenvironment (e.g. water depth, oxygen levels, substrate firmness).',
    distractorNote:
      'Microscopic fossils are microfossils (b), and fossils diagnostic of a narrow time range are zone/index fossils (d).',
    keyTerms: ['Trace fossil (ichnofossil)', 'Body fossil vs trace fossil', 'In situ palaeoenvironment'],
  },
  {
    id: 'fossils-4',
    topicId: 'fossils',
    numberInTopic: 4,
    prompt: 'When do the first multicellular animals appear on the fossil record?',
    options: [
      { key: 'a', text: '3.5 billion years ago' },
      { key: 'b', text: '1.2 billion years ago' },
      { key: 'c', text: '0.9 billion years ago' },
      { key: 'd', text: '0.6 billion years ago' },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'The earliest macroscopic multicellular animals (metazoans) appear in the fossil record around 0.6 billion years ago (~600–575 Ma) during the late Neoproterozoic Ediacaran Period (e.g. the soft-bodied Ediacaran biota such as Dickinsonia and Charnia), shortly before the Cambrian Explosion (~541 Ma).',
    distractorNote:
      '3.5 Ga (a) marks the earliest prokaryotic microbial life (stromatolites/microfossils), while ~1.2–1.6 Ga (b) saw early multicellular algae/eukaryotes, not animals.',
    keyTerms: ['Ediacaran biota', 'Metazoans', 'Cambrian Explosion (~541 Ma)'],
  },
  {
    id: 'fossils-5',
    topicId: 'fossils',
    numberInTopic: 5,
    prompt: 'What is a stromatolite?',
    options: [
      {
        key: 'a',
        text: 'A mound of sediment bound by strands of algae, that flourished more than 2 billion years ago',
      },
      {
        key: 'b',
        text: 'A species of marine plankton whose microscopic shells make useful zone fossils',
      },
      { key: 'c', text: 'A trace fossil made by scratch marks from a trilobite’s feet' },
      { key: 'd', text: 'The internal mould of a bivalve mollusc' },
    ],
    answerMode: 'single',
    correctAnswers: ['a'],
    explanation:
      'Stromatolites are layered, dome- or column-shaped organo-sedimentary structures formed as sticky mats of photosynthetic cyanobacteria ("blue-green algae") trap and bind fine carbonate sediment layer by layer. They date back ~3.5 Ga, peaked in the Proterozoic, and still survive today in hypersaline lagoons like Shark Bay, Australia.',
    distractorNote:
      'Trilobite walking/furrowing trace fossils are called Cruziana (c); microscopic planktonic zone fossils include foraminifera and conodonts (b).',
    keyTerms: ['Stromatolite', 'Cyanobacteria', 'Organo-sedimentary mound', 'Precambrian biosphere'],
  },
  {
    id: 'fossils-6',
    topicId: 'fossils',
    numberInTopic: 6,
    prompt: 'Which of these statements is or are correct?',
    options: [
      {
        key: 'a',
        text: 'The K–T mass extinction affected the dinosaurs but not marine fauna, because only creatures on land were badly affected by the asteroid impact.',
      },
      {
        key: 'b',
        text: 'Adaptive radiation is when cosmic rays cause mutations, allowing evolution to accelerate',
      },
      { key: 'c', text: 'Vertebrate teeth are made of calcium carbonate' },
      {
        key: 'd',
        text: 'Trilobites are common Palaeozoic fossils thanks to their calcium carbonate exoskeletons',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'Trilobites reinforced their chitinous dorsal carapaces with low-magnesium calcite (CaCO₃), giving them durable hard parts that fossilised readily in marine sediments throughout the Palaeozoic (Cambrian–Permian).',
    distractorNote:
      'The K–Pg (K–T) extinction (~66 Ma) devastated marine life too—wiping out ammonites, belemnites, mosasaurs, plesiosaurs, and most planktonic foraminifera (a). Adaptive radiation is rapid evolutionary diversification into vacant ecological niches, not cosmic-ray mutation (b). Vertebrate teeth and bones are made of calcium PHOSPHATE (hydroxyapatite), not calcium carbonate (c).',
    keyTerms: ['Trilobites', 'Calcitic exoskeleton', 'K–Pg mass extinction', 'Adaptive radiation', 'Hydroxyapatite'],
  },
  {
    id: 'fossils-7',
    topicId: 'fossils',
    numberInTopic: 7,
    prompt: 'Which of these is not a well-known phylum in the fossil record?',
    options: [
      { key: 'a', text: 'Brachiopods' },
      { key: 'b', text: 'Echinoderms' },
      { key: 'c', text: 'Molluscs' },
      { key: 'd', text: 'Trilobites' },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'Trilobites are NOT a phylum—they are a CLASS (Trilobita) belonging to the phylum Arthropoda (alongside insects, crustaceans, and arachnids).',
    distractorNote:
      'Brachiopoda (a), Echinodermata (crinoids, sea urchins, starfish; b), and Mollusca (bivalves, gastropods, cephalopods; c) are all major animal phyla.',
    keyTerms: ['Taxonomy (Phylum vs Class)', 'Arthropoda', 'Trilobita', 'Brachiopoda / Echinodermata / Mollusca'],
  },
  {
    id: 'fossils-8',
    topicId: 'fossils',
    numberInTopic: 8,
    prompt: 'Which of these phyla was the earliest to appear?',
    options: [
      { key: 'a', text: 'Arthropods' },
      { key: 'b', text: 'Chordates' },
      { key: 'c', text: 'Cnidarians' },
      { key: 'd', text: 'Hemichordates' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Cnidarians (jellyfish, sea anemones, corals—radially symmetrical, diploblastic animals with simple tissue layers) are among the earliest diverging animal phyla, appearing in the late Neoproterozoic Ediacaran Period (~580–560 Ma) before the Cambrian radiation of bilaterians.',
    distractorNote:
      'Arthropods (trilobites, anomalocaridids), hemichordates (graptolites), and chordates (e.g. Pikaia, Haikouichthys) all first appear in the Cambrian Period (~541–500 Ma).',
    keyTerms: ['Cnidaria', 'Ediacaran', 'Cambrian radiation', 'Phylum origins'],
  },
  {
    id: 'fossils-9',
    topicId: 'fossils',
    numberInTopic: 9,
    prompt: 'Which of these is not a characteristic of a species that makes a good zone fossil?',
    options: [
      { key: 'a', text: 'Much slower evolutionary change than other species' },
      { key: 'b', text: 'Easily recognized and distinct features' },
      { key: 'c', text: 'Lived across a wide geographical area' },
      { key: 'd', text: 'Lived in a wide range of environments' },
    ],
    answerMode: 'single',
    correctAnswers: ['a'],
    explanation:
      'A good zone (index) fossil MUST evolve RAPIDLY so that each species has a very short stratigraphic time range, allowing geologists to pin down the age of a rock bed to a narrow biozone (often <1 million years). Slow-evolving "living fossils" span tens of millions of years and give poor time resolution.',
    distractorNote:
      'Ideal zone fossils (e.g. ammonites, graptolites, conodonts) are abundant, easily identified (b), geographically widespread for international correlation (c), and facies-independent—meaning they lived across many marine environments (d), typically as swimming (nektonic) or floating (planktonic) organisms.',
    keyTerms: ['Zone / Index fossil', 'Rapid evolution', 'Facies-independent', 'Biozone correlation'],
  },
  {
    id: 'fossils-10',
    topicId: 'fossils',
    numberInTopic: 10,
    prompt: 'Where did the main fragment of the ‘dinosaur killer’ asteroid strike the Earth at the end of the Cretaceous?',
    options: [
      { key: 'a', text: 'Mexico' },
      { key: 'b', text: 'North Sea' },
      { key: 'c', text: 'Siberia' },
      { key: 'd', text: 'Ukraine' },
    ],
    answerMode: 'single',
    correctAnswers: ['a'],
    explanation:
      'At ~66 Ma (the Cretaceous–Palaeogene / K–Pg boundary), a ~10–15 km diameter asteroid struck the shallow carbonate–evaporite platform of the Yucatán Peninsula in Mexico, excavating the ~180–200 km wide Chicxulub impact crater. Vaporised sulfates and global soot triggered an "impact winter" and global iridium-rich clay layer.',
    distractorNote:
      'Siberia (c) is associated with the Siberian Traps flood basalts driving the end-Permian mass extinction (~252 Ma), not the end-Cretaceous impact. The North Sea (Silverpit) and Ukraine (Boltysh) host smaller craters.',
    keyTerms: ['Chicxulub crater', 'Yucatán Peninsula', 'K–Pg boundary (66 Ma)', 'Iridium anomaly'],
  },

  // =========================================================================
  // TOPIC 12: Earth History & Palaeoclimate (10 questions)
  // =========================================================================
  {
    id: 'history-1',
    topicId: 'history',
    numberInTopic: 1,
    prompt: 'What is/was Rhodinia?',
    options: [
      { key: 'a', text: 'A ‘Snowball Earth’ episode during the Proterozoic' },
      { key: 'b', text: 'A Proterozoic supercontinent' },
      {
        key: 'c',
        text: 'An ocean separating Gondwana from Laurentia during the Paleozoic',
      },
      {
        key: 'd',
        text: 'An ocean forming a vast embayment into eastern Pangea in the Triassic',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Rodinia (sometimes spelled Rhodinia) was a major Neoproterozoic supercontinent that assembled around ~1.1–0.9 Ga (during the Grenville Orogeny) and broke apart around ~750–630 Ma—its rifting at low latitudes may have enhanced silicate weathering and CO₂ drawdown, helping trigger Cryogenian Snowball Earth glaciations.',
    distractorNote:
      'The Palaeozoic ocean separating Gondwana and Laurentia was the Iapetus Ocean (c); the Triassic embayment into eastern Pangaea was the Tethys Ocean (d).',
    keyTerms: ['Rodinia', 'Supercontinent cycle', 'Proterozoic', 'Wilson cycle'],
  },
  {
    id: 'history-2',
    topicId: 'history',
    numberInTopic: 2,
    prompt: 'How is the Earth’s first differentiated planetary crust believed to have formed?',
    options: [
      { key: 'a', text: 'By accretion of meteorites on to the surface of the young Earth' },
      { key: 'b', text: 'By chilling of the molten magma ocean' },
      { key: 'c', text: 'By fractional crystallization of the magma ocean' },
      { key: 'd', text: 'By partial melting of the mantle' },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'After the Hadean magma ocean solidified, Earth’s earliest differentiated crust is believed to have formed by partial melting of the hot upper mantle (producing mafic/ultramafic protocrust, followed by re-melting of hydrated basaltic crust to generate early felsic TTG—tonalite–trondhjemite–granodiorite—continental nuclei).',
    distractorNote:
      'Unlike the Moon (whose anorthositic crust floated out of a magma ocean via fractional crystallisation, c), Earth’s higher gravity and pressure meant plagioclase was not buoyant enough to form a global flotation crust; chilling alone (b) would produce undifferentiated crust.',
    keyTerms: ['Partial melting', 'Hadean–Archean protocrust', 'Crustal differentiation'],
  },
  {
    id: 'history-3',
    topicId: 'history',
    numberInTopic: 3,
    prompt: 'Why was the Archean oceanic crust komatiite rather than basalt in composition?',
    options: [
      {
        key: 'a',
        text: 'Because the Archean mantle was significantly poorer in silica than today’s mantle',
      },
      {
        key: 'b',
        text: 'Because the Archean mantle was significantly richer in silica than today’s mantle',
      },
      {
        key: 'c',
        text: 'Because the Archean mantle was significantly hotter than today’s mantle',
      },
      {
        key: 'd',
        text: 'Because plate movement in the Archean was much faster than today',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'During the Archean (>2.5 Ga), higher concentrations of short-lived radioactive isotopes (⁴⁰K, ²³⁵U) and primordial heat kept the upper mantle 150–300 °C hotter than today. This drove very high degrees of partial melting (30–50%), producing ultra-hot (>1,600 °C), magnesium-rich ultramafic lavas called komatiites.',
    distractorNote:
      'Today’s cooler mantle undergoes lower degrees of partial melting (~10–15%), generating basaltic rather than komatiitic oceanic crust. The bulk silica content of the mantle itself has changed very little (a, b).',
    keyTerms: ['Komatiite', 'Archean mantle temperature', 'Degree of partial melting', 'Spinifex texture'],
  },
  {
    id: 'history-4',
    topicId: 'history',
    numberInTopic: 4,
    prompt: 'What is a craton?',
    options: [
      { key: 'a', text: 'A stable tract of continental crust, surviving from the Archean' },
      { key: 'b', text: 'A supercontinent' },
      { key: 'c', text: 'The scar left by an asteroid collision' },
      { key: 'd', text: 'A region where ‘banded iron formations’ accumulated' },
    ],
    answerMode: 'single',
    correctAnswers: ['a'],
    explanation:
      'A craton is an ancient, tectonically stable core of continental lithosphere (typically Archean or early Proterozoic, e.g. the Canadian Shield, Pilbara, Kaapvaal) that has resisted major deformation for billions of years, underpinned by a thick, cold, buoyant lithospheric mantle keel.',
    distractorNote:
      'Exposed cratonic crystalline basement is called a shield, while craton covered by flat-lying sedimentary strata is a platform. Do not confuse "craton" with impact "crater" (c).',
    keyTerms: ['Craton', 'Shield', 'Archean crust', 'Lithospheric keel'],
  },
  {
    id: 'history-5',
    topicId: 'history',
    numberInTopic: 5,
    prompt:
      'What fraction of the present-day volume of the continental crust already existed at the end of the Proterozoic?',
    options: [
      { key: 'a', text: '50 per cent' },
      { key: 'b', text: '75 per cent' },
      { key: 'c', text: '90 per cent' },
      { key: 'd', text: '98 per cent' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Crustal growth curves indicate that roughly 90% of Earth’s present-day continental crust volume had already been generated and stabilised by the end of the Proterozoic (~541 Ma), with major pulses of net crustal extraction in the late Archean and Proterozoic followed by near steady-state recycling during the Phanerozoic.',
    distractorNote:
      'Although new juvenile crust continues to be added at volcanic arcs, an almost equal amount is recycled into the mantle via sediment subduction and subduction erosion, so net crustal volume has grown only modestly since the end of the Proterozoic.',
    keyTerms: ['Crustal growth curve', 'Proterozoic Eon', 'Crustal recycling'],
  },
  {
    id: 'history-6',
    topicId: 'history',
    numberInTopic: 6,
    prompt: 'What is the Amitsoq gneiss?',
    options: [
      { key: 'a', text: 'A craton' },
      { key: 'b', text: 'An uplifted tract exposing the mantle below Greenland' },
      { key: 'c', text: 'A representative of the first crust to form on the Earth' },
      { key: 'd', text: 'A granite metamorphosed about 3.8 billion years ago' },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'The Amîtsoq (Itsaq) gneiss complex of southwest Greenland consists of tonalitic–granitic rocks metamorphosed to banded gneiss around 3.8 billion years ago (early Archean). They are among the oldest preserved crustal rocks on Earth, though not the very first Hadean crust.',
    distractorNote:
      'Even older rocks exist (such as the ~4.0 Ga Acasta Gneiss in Canada) and detrital zircons from Jack Hills, Australia reach ~4.4 Ga, proving continental crust existed well before 3.8 Ga (so c is incorrect).',
    keyTerms: ['Amîtsoq gneiss', 'Early Archean (3.8 Ga)', 'Orthogneiss', 'Greenland'],
  },
  {
    id: 'history-7',
    topicId: 'history',
    numberInTopic: 7,
    prompt: 'Which of these was not part of Gondwana in the Devonian?',
    options: [
      { key: 'a', text: 'Africa' },
      { key: 'b', text: 'Antarctica' },
      { key: 'c', text: 'Arabia' },
      { key: 'd', text: 'Avalonia' },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'Avalonia (a microcontinent including England, Wales, southern Ireland, and parts of eastern North America) rifted away from northern Gondwana in the early Ordovician and drifted northwards across the closing Iapetus Ocean, colliding with Baltica and Laurentia to form Laurussia (Old Red Sandstone Continent) by the Silurian–Devonian.',
    distractorNote:
      'Africa, Antarctica, Arabia, South America, India, and Australia all remained united within the southern supercontinent Gondwana throughout the Devonian.',
    keyTerms: ['Avalonia', 'Gondwana', 'Iapetus Ocean', 'Caledonian Orogeny'],
  },
  {
    id: 'history-8',
    topicId: 'history',
    numberInTopic: 8,
    prompt: 'The closure of which ocean is associated with the collision of India into Asia to form the Himalayas?',
    options: [
      { key: 'a', text: 'Hercynian' },
      { key: 'b', text: 'Iapetus' },
      { key: 'c', text: 'Indian' },
      { key: 'd', text: 'Tethys' },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'As India broke away from Gondwana and drifted rapidly northwards during the Mesozoic and early Cenozoic, the oceanic lithosphere of the Neo-Tethys Ocean subducted beneath southern Eurasia until Tethys closed completely (~55–50 Ma), triggering continental collision and uplifting the Himalayas and Tibetan Plateau.',
    distractorNote:
      'The Indian Ocean (c) OPENED behind India as it moved north. The Iapetus Ocean (b) closed in the Silurian–Devonian (Caledonian Orogeny), and Hercynian/Variscan (a) was a late Palaeozoic mountain-building event.',
    keyTerms: ['Tethys Ocean', 'Himalayan Orogeny', 'Ophiolite suture zone', 'Continental collision'],
  },
  {
    id: 'history-9',
    topicId: 'history',
    numberInTopic: 9,
    prompt: 'Which two atmospheric gases contribute most to the greenhouse effect?',
    options: [
      { key: 'a', text: 'Carbon dioxide and ammonia' },
      { key: 'b', text: 'Carbon dioxide and methane' },
      { key: 'c', text: 'Methane and water vapour' },
      { key: 'd', text: 'Nitrogen and water vapour' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Water vapour (H₂O) is by far the single largest contributor to Earth’s natural greenhouse effect (~50–70%), and methane (CH₄) is an exceptionally potent infrared-absorbing greenhouse gas (crucial both today and in maintaining warm early-Earth temperatures under the faint young Sun). Among the pairs offered—since CO₂ + H₂O is not listed—methane and water vapour is the correct choice.',
    distractorNote:
      'Nitrogen (N₂, ~78% of air) is a symmetric diatomic molecule that does not absorb thermal infrared radiation and is NOT a greenhouse gas (d). Ammonia (NH₃) is rapidly destroyed by UV light and is negligible (a). While CO₂ is the key long-lived climate driver, without water vapour in pair (b), (c) captures the dominant total greenhouse absorber.',
    keyTerms: ['Greenhouse effect', 'Water vapour feedback', 'Methane (CH₄)', 'Infrared absorption'],
  },
  {
    id: 'history-10',
    topicId: 'history',
    numberInTopic: 10,
    prompt: 'Why is it thought that there were no low-latitude globe-encircling ocean currents in the Triassic?',
    options: [
      { key: 'a', text: 'There was no polar ice-melting to drive ocean currents' },
      {
        key: 'b',
        text: 'The supercontinent Pangea stretched from pole to pole, so there was no available route for such a current',
      },
      { key: 'c', text: 'Sea-floor spreading would have disrupted it' },
      { key: 'd', text: 'The location of the Earth’s poles was different at that time' },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'During the Triassic (~252–201 Ma), virtually all continental landmasses were assembled into the C-shaped supercontinent Pangaea, forming an unbroken north–south land barrier from high northern to high southern latitudes. This physically blocked any equatorial circum-global ocean current from circling the Earth.',
    distractorNote:
      'Surface ocean currents are wind-driven rather than requiring polar ice-melt (a), and sea-floor spreading operates at centimetres per year—orders of magnitude too slow to disrupt ocean circulation (c).',
    keyTerms: ['Pangaea', 'Palaeogeography', 'Ocean circulation', 'Triassic climate'],
  },

  // =========================================================================
  // TOPIC 13: Planetary Geology (12 questions)
  // =========================================================================
  {
    id: 'planetary-1',
    topicId: 'planetary',
    numberInTopic: 1,
    prompt: 'Why are almost all impact craters nearly circular in outline?',
    options: [
      { key: 'a', text: 'Because that is the shape of most impacting bodies' },
      { key: 'b', text: 'Because most impacts occur vertically' },
      {
        key: 'c',
        text: 'They are excavated by shock waves radiating from the point of impact, so the direction of impact doesn’t matter',
      },
      {
        key: 'd',
        text: 'They are blasted out from below by shock waves reflected from the Moho',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Hypervelocity impacts (typically 10–70 km/s) convert kinetic energy instantaneously into an explosive shock wave that expands hemispherically outwards from the point of contact. Because crater excavation is driven by this radial shock wave—like a point explosion—nearly all craters are circular unless the impact angle is extremely oblique (<~10–15° from horizontal).',
    distractorNote:
      'Most impacting asteroids are irregular in shape (a), and geometrically the most probable impact angle is 45°, not vertical (b).',
    keyTerms: ['Hypervelocity impact', 'Shock wave excavation', 'Impact cratering'],
  },
  {
    id: 'planetary-2',
    topicId: 'planetary',
    numberInTopic: 2,
    prompt: 'Why does the Moon show fewer signs of recent geological activity than the Earth?',
    options: [
      {
        key: 'a',
        text: 'It contains less heat-producing radioactive elements per kilogram than the Earth',
      },
      { key: 'b', text: 'It has no atmosphere' },
      {
        key: 'c',
        text: 'Because most have been buried below the lava flows that formed the lunar maria',
      },
      {
        key: 'd',
        text: 'Because its greater surface-to-volume ratio has allowed it to cool down more rapidly',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'Heat is stored throughout a planet’s volume (∝ r³) but radiated away through its surface area (∝ r²), so the surface-area-to-volume ratio scales as 3/r. Being roughly one-quarter of Earth’s diameter, the Moon has ~4× Earth’s surface-to-volume ratio; it lost its internal heat much faster, forming a thick, rigid, stagnant lithosphere early in Solar System history.',
    distractorNote:
      'Lack of atmosphere prevents weathering/erosion (which actually PRESERVES old geology rather than stopping volcanism, b). The lunar maria themselves are ancient flood basalts (~3.9–3.1 Ga), not recent cover (c).',
    keyTerms: ['Surface-area-to-volume ratio', 'Planetary cooling', 'Stagnant lid', 'Lunar maria'],
  },
  {
    id: 'planetary-3',
    topicId: 'planetary',
    numberInTopic: 3,
    prompt: 'What is anorthosite?',
    options: [
      { key: 'a', text: 'A lunar rock-type that lacks the mineral ‘orthosite’.' },
      { key: 'b', text: 'A lunar rock-type representing its flotation crust' },
      {
        key: 'c',
        text: 'A mineral produced by shock-metamorphism when a hypervelocity impact occurs in basalt',
      },
      {
        key: 'd',
        text: 'A mineral produced by shock-metamorphism when a hypervelocity impact occurs in siliciclastic sediments.',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Anorthosite is a coarse-grained, pale intrusive igneous rock made of >90% calcium-rich plagioclase feldspar (anorthite). On the early Moon, less-dense plagioclase crystals floated to the top of the cooling lunar magma ocean while dense olivine and pyroxene sank, forming the bright, ancient lunar highlands flotation crust (~4.4 Ga).',
    distractorNote:
      'Shock-metamorphosed silica polymorphs formed in impacts are coesite and stishovite (not anorthosite, c, d), and "orthosite" is not a real mineral (a).',
    keyTerms: ['Anorthosite', 'Lunar highlands', 'Magma ocean', 'Flotation crust'],
  },
  {
    id: 'planetary-4',
    topicId: 'planetary',
    numberInTopic: 4,
    prompt: 'Which rocky planetary body other than the Earth generates its own magnetic field?',
    options: [
      { key: 'a', text: 'Mars' },
      { key: 'b', text: 'Mercury' },
      { key: 'c', text: 'The Moon' },
      { key: 'd', text: 'Venus' },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Mercury is the only terrestrial planet besides Earth with an active, internally generated dipole magnetic field (discovered by Mariner 10 and mapped by MESSENGER). Despite its small size, Mercury has an unusually huge iron-rich core (~85% of its radius) with a still-molten outer shell capable of sustaining a weak geodynamo (~1% of Earth’s strength).',
    distractorNote:
      'Mars (a) and the Moon (c) have only ancient crustal remnant magnetisation—their core dynamos shut down billions of years ago. Venus (d) lacks an active internal dipole field, likely due to slow rotation and lack of core convection.',
    keyTerms: ['Planetary dynamo', 'Mercury’s iron core', 'Remnant magnetisation'],
  },
  {
    id: 'planetary-5',
    topicId: 'planetary',
    numberInTopic: 5,
    prompt:
      'What is the most likely explanation for the much greater total amount of carbon dioxide in Venus’s atmosphere, compared to the Earth’s?',
    options: [
      {
        key: 'a',
        text: 'The planetary embryos from which Venus formed contained a much greater proportion of carbonaceous material',
      },
      {
        key: 'b',
        text: 'Most of the Earth’s atmospheric carbon dioxide has become locked up in carbonate rocks',
      },
      {
        key: 'c',
        text: 'There has been much more volcanic outgassing of carbon dioxide on Venus than on the Earth',
      },
      {
        key: 'd',
        text: 'Earth’s atmospheric carbon dioxide has been largely stripped away by the solar wind',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Earth and Venus have remarkably similar total budgets of CO₂! However, because Earth retained liquid water oceans, atmospheric CO₂ dissolved into rain and seawater, weathered silicate rocks, and precipitated as vast marine limestone/carbonate sequences (CaCO₃). Without liquid water, Venus could not run the carbonate–silicate weathering cycle, leaving its CO₂ trapped in a ~92-bar runaway greenhouse atmosphere.',
    distractorNote:
      'Earth’s magnetic field actually protects its atmosphere from solar wind stripping (d), and Earth’s carbon inventory locked in crustal limestones matches Venus’s dense CO₂ atmosphere.',
    keyTerms: ['Carbonate–silicate cycle', 'Runaway greenhouse effect', 'Carbon sink (limestone)'],
  },
  {
    id: 'planetary-6',
    topicId: 'planetary',
    numberInTopic: 6,
    prompt: 'Which of these does Mars have (or probably have)?',
    options: [
      { key: 'a', text: 'An iron-rich core' },
      { key: 'b', text: 'A dense atmosphere' },
      { key: 'c', text: 'A magnetic field' },
      { key: 'd', text: 'A thin lithosphere' },
    ],
    answerMode: 'single',
    correctAnswers: ['a'],
    explanation:
      'Like all terrestrial planets, Mars underwent planetary differentiation early in its history, segregating a dense iron–nickel–sulfur core (confirmed seismically by NASA’s InSight lander to have a radius of ~1,650–1,830 km).',
    distractorNote:
      'Mars has a very thin CO₂ atmosphere (~0.6% of Earth’s surface pressure, b), no active global dipole magnetic field (c), and a very THICK, rigid stagnant lithosphere (>100–300 km) because of rapid cooling (d).',
    keyTerms: ['Planetary differentiation', 'Martian core', 'InSight seismology', 'Stagnant-lid lithosphere'],
  },
  {
    id: 'planetary-7',
    topicId: 'planetary',
    numberInTopic: 7,
    prompt: 'Which of these statements is/are correct? (Select all that apply)',
    options: [
      { key: 'a', text: 'Asteroids are the source of all known meteorites' },
      { key: 'b', text: 'Asteroids and comets are responsible for the craters on the Moon' },
      { key: 'c', text: 'The asteroid Eros has no visible impact craters on its surface' },
      { key: 'd', text: 'Some asteroids are internally differentiated' },
    ],
    answerMode: 'multi',
    correctAnswers: ['b', 'd'],
    explanation:
      'Both (b) and (d) are correct: lunar impact craters were excavated by colliding asteroids and comets (especially during the Late Heavy Bombardment), and larger asteroids such as 4 Vesta melted early in Solar System history (heated by ²⁶Al) and differentiated into metallic cores, silicate mantles, and basaltic crusts—producing iron and achondrite meteorites when shattered.',
    distractorNote:
      'Not ALL meteorites come from asteroids—rare lunar meteorites and Martian (SNC) meteorites were blasted off the Moon and Mars by large impacts (a is false). The near-Earth asteroid 433 Eros (visited by NEAR Shoemaker) is heavily covered in impact craters (c is false).',
    keyTerms: ['Differentiated asteroids (4 Vesta)', 'Iron & achondrite meteorites', 'Lunar/Martian meteorites'],
  },
  {
    id: 'planetary-8',
    topicId: 'planetary',
    numberInTopic: 8,
    prompt: 'Which moon has active volcanoes erupting silicates?',
    options: [
      { key: 'a', text: 'Ariel' },
      { key: 'b', text: 'Europa' },
      { key: 'c', text: 'Io' },
      { key: 'd', text: 'Titan' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Io, the innermost Galilean moon of Jupiter, is the most volcanically active body in the Solar System. Intense tidal flexing—caused by its orbital resonance with Europa and Ganymede in Jupiter’s immense gravity field—melts Io’s silicate interior, driving ultramafic/basaltic silicate lava flows and sulfur-rich plumes.',
    distractorNote:
      'Europa (b), Titan (d), and Ariel (a) are icy outer-Solar-System moons where resurfacing involves water-ice tectonics or cryovolcanism rather than high-temperature silicate volcanism.',
    keyTerms: ['Io', 'Tidal heating', 'Laplace orbital resonance', 'Silicate volcanism'],
  },
  {
    id: 'planetary-9',
    topicId: 'planetary',
    numberInTopic: 9,
    prompt: 'Which moon experiences rainfall?',
    options: [
      { key: 'a', text: 'Enceladus' },
      { key: 'b', text: 'Europa' },
      { key: 'c', text: 'Titan' },
      { key: 'd', text: 'Triton' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Saturn’s largest moon, Titan, possesses a dense nitrogen atmosphere (~1.45 bar) at ~94 K (−179 °C)—right near the triple point of methane. Liquid methane and ethane evaporate from polar seas, form clouds, and fall as hydrocarbon rain that carves dendritic river channels into water-ice bedrock (observed by Cassini–Huygens).',
    distractorNote:
      'Enceladus (a), Europa (b), and Triton (d) have negligible/tenuous atmospheres incapable of sustaining cloud condensation and liquid rainfall.',
    keyTerms: ['Titan', 'Methane hydrological cycle', 'Cryogenic fluvial erosion'],
  },
  {
    id: 'planetary-10',
    topicId: 'planetary',
    numberInTopic: 10,
    prompt: 'Where would you find Valles Marineris?',
    options: [
      { key: 'a', text: 'Mars' },
      { key: 'b', text: 'Mercury' },
      { key: 'c', text: 'The Moon' },
      { key: 'd', text: 'Venus' },
    ],
    answerMode: 'single',
    correctAnswers: ['a'],
    explanation:
      'Valles Marineris is a colossal tectonic canyon system along the Martian equator—over 4,000 km long, up to 200 km wide, and up to 7–10 km deep. Unlike the Grand Canyon (carved primarily by a river), Valles Marineris formed mainly by crustal rifting and normal faulting linked to the uplift of the adjacent Tharsis volcanic bulge, later widened by landslides and water outflow.',
    distractorNote:
      'Named after the Mariner 9 spacecraft that discovered it in 1971, Valles Marineris is the largest known canyon system in the Solar System.',
    keyTerms: ['Valles Marineris', 'Mars', 'Tectonic rifting', 'Tharsis bulge'],
  },
  {
    id: 'planetary-11',
    topicId: 'planetary',
    numberInTopic: 11,
    prompt: 'Where is the largest volcano in the Solar System?',
    options: [
      { key: 'a', text: 'Earth' },
      { key: 'b', text: 'Io' },
      { key: 'c', text: 'Mars' },
      { key: 'd', text: 'Venus' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Olympus Mons on Mars is the tallest and largest shield volcano in the Solar System, rising ~21–22 km above the Martian datum (~26 km above surrounding plains) with a base ~600 km across. It grew so immense because Mars lacks plate tectonics—so the crust remained stationary over a long-lived mantle plume—and Mars’s lower gravity (~0.38 g) allows taller edifices to be supported.',
    distractorNote:
      'On Earth, moving tectonic plates carry volcanoes off their hotspots (producing chains like Hawaii rather than a single gigantic edifice).',
    keyTerms: ['Olympus Mons', 'Shield volcano', 'Absence of plate tectonics', 'Lower surface gravity'],
  },
  {
    id: 'planetary-12',
    topicId: 'planetary',
    numberInTopic: 12,
    prompt: 'Which moon is venting plumes of ice crystals to space?',
    options: [
      { key: 'a', text: 'Ariel' },
      { key: 'b', text: 'Enceladus' },
      { key: 'c', text: 'Europa' },
      { key: 'd', text: 'Titan' },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Saturn’s small icy moon Enceladus actively vents dramatic cryovolcanic plumes of water vapour, ice crystals, salts, and simple organic molecules from warm "tiger stripe" fractures near its south pole (discovered by the Cassini spacecraft). These plumes originate from a tidally heated global subsurface liquid water ocean and feed Saturn’s E ring.',
    distractorNote:
      'While Hubble has detected tentative evidence of sporadic water-vapour plumes on Europa, Enceladus is the textbook moon famous for continuous, directly sampled ice-crystal plumes.',
    keyTerms: ['Enceladus', 'Cryovolcanism', 'Subsurface ocean', 'Tiger stripes'],
  },

  // =========================================================================
  // TOPIC 14: Geological Fieldwork & Mapping (5 questions)
  // =========================================================================
  {
    id: 'fieldwork-1',
    topicId: 'fieldwork',
    numberInTopic: 1,
    prompt: 'Strictly speaking, what is an ‘outcrop’ of a geological unit?',
    options: [
      { key: 'a', text: 'Any cliff or knoll more than 5 metres high' },
      { key: 'b', text: 'Any place where it sticks out of the ground' },
      {
        key: 'c',
        text: 'The area where it would be visible if all superficial material, such as soil, were removed',
      },
      { key: 'd', text: 'A mining spoil-heap where samples of it can be found' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'In strict UK geological mapping terminology (e.g. British Geological Survey bedrock maps), an "outcrop" is the entire mapped area where a bedrock unit lies directly beneath the surface—i.e. where it would be visible if superficial deposits (soil, peat, glacial drift) were stripped away. A place where bare bedrock is actually visible at the surface is strictly an "exposure".',
    distractorNote:
      'Field geologists often use "outcrop" loosely to mean an exposure (b), but exam questions love testing the strict distinction between outcrop (mapped bedrock area) and exposure (visible bare rock). Loose spoil-heap rocks (d) are not in situ.',
    keyTerms: ['Outcrop vs exposure', 'Superficial deposits (drift)', 'Solid / Bedrock map', 'In situ'],
  },
  {
    id: 'fieldwork-2',
    topicId: 'fieldwork',
    numberInTopic: 2,
    prompt: 'Which of these is not a usual item of geologist’s field equipment?',
    options: [
      { key: 'a', text: 'A compass clinometer' },
      { key: 'b', text: 'A hand lens' },
      { key: 'c', text: 'A hard hat' },
      { key: 'd', text: 'A spade' },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'Geologists routinely carry a compass-clinometer (for measuring strike, dip, and plunge), a ×10 hand lens/loupe (for examining grain size, sorting, and mineralogy), and a hard hat (for quarry/cliff safety), alongside a notebook, map, and geological hammer. A spade is NOT standard geological fieldwork kit (it belongs more to soil science or archaeology).',
    distractorNote:
      'Remember good fieldwork ethics: hammers should be used sparingly and safely (with goggles), and never on protected SSSIs or rare fossil/mineral exposures.',
    keyTerms: ['Compass-clinometer', '×10 Hand lens', 'Field safety (PPE)'],
  },
  {
    id: 'fieldwork-3',
    topicId: 'fieldwork',
    numberInTopic: 3,
    prompt:
      'Which of these is definitely not the first thing you should do when arriving at a new field locality?',
    options: [
      { key: 'a', text: 'Examine the rock with your hand lens' },
      { key: 'b', text: 'Record the location and date in your notebook' },
      { key: 'c', text: 'Stand back and make a sketch' },
      { key: 'd', text: 'Work out which way you are facing' },
    ],
    answerMode: 'single',
    correctAnswers: ['a'],
    explanation:
      'Good field practice always works from the LARGE scale down to the SMALL scale ("macro to micro"). You should first assess safety, record the date and grid reference/location (b), orient yourself with a compass (d), and stand back to observe and sketch overall structures and contacts (c). Rushing straight in with a hand lens (a) makes you miss the bigger geological context!',
    distractorNote:
      'Once the overall geometry, bedding, and contacts are logged in a labelled field sketch (with scale and compass direction), THEN move in closer for hand-lens mineral and grain descriptions.',
    keyTerms: ['Macro-to-micro observation', 'Field notebook logging', 'Field sketch with scale & orientation'],
  },
  {
    id: 'fieldwork-4',
    topicId: 'fieldwork',
    numberInTopic: 4,
    prompt: 'In which direction does a stratum dip if its strike and dip are 215/30NW?',
    options: [
      { key: 'a', text: '125' },
      { key: 'b', text: '215' },
      { key: 'c', text: '260' },
      { key: 'd', text: '305' },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'True dip direction is ALWAYS perpendicular (90°) to the strike! Here the strike is 215° (SW–NE). Adding or subtracting 90° gives two possible perpendicular bearings: 215° − 90° = 125° (SE) or 215° + 90° = 305° (NW). Since the dip quadrant is specified as NW, the exact dip direction is 305°.',
    distractorNote:
      '125° (a) is the opposite perpendicular direction (SE, 180° away from NW). 215° (b) is the strike direction itself (horizontal line on the bedding plane), not the dip direction.',
    keyTerms: ['Strike and dip', 'Dip direction = Strike ± 90°', 'Compass bearing (000°–360°)'],
  },
  {
    id: 'fieldwork-5',
    topicId: 'fieldwork',
    numberInTopic: 5,
    prompt: 'The orientation of which of these could you not record as strike and dip?',
    options: [
      { key: 'a', text: 'Bedding' },
      {
        key: 'b',
        text: 'The contact between a dyke and the rocks into which it had been intruded',
      },
      { key: 'c', text: 'A metamorphic cleavage' },
      { key: 'd', text: 'Slickensides' },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'Strike and dip describe the 3D orientation of a PLANAR surface. Slickensides (specifically slickenlines—polished scratch striations on a fault plane recording slip direction) are LINEAR features, so their orientation must be recorded as PLUNGE and PLUNGE DIRECTION (or pitch/rake on the fault plane), NOT strike and dip.',
    distractorNote:
      'Bedding planes (a), intrusive dyke contacts (b), and metamorphic cleavage surfaces (c) are all planar geological structures whose orientations are measured using strike and dip.',
    keyTerms: ['Planar vs linear structures', 'Slickensides / Slickenlines', 'Plunge and trend'],
  },
];
