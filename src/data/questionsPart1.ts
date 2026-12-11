import { QuizQuestion } from '../types';

export const QUESTIONS_PART_1: QuizQuestion[] = [
  // =========================================================================
  // TOPIC 1: Earth's Interior & Atmosphere (8 questions)
  // =========================================================================
  {
    id: 'interior-1',
    topicId: 'interior',
    numberInTopic: 1,
    prompt: 'Which of these is liquid?',
    options: [
      { key: 'a', text: 'The mantle' },
      { key: 'b', text: 'The asthenosphere' },
      { key: 'c', text: 'The inner core' },
      { key: 'd', text: 'The outer core' },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'The outer core (extending from roughly 2,900 km to 5,150 km depth) is composed of molten iron–nickel alloy. At these depths, temperatures exceed the melting point of iron at the prevailing pressure, and convective flow in this liquid metal generates Earth’s geomagnetic field via the geodynamo.',
    distractorNote:
      'The mantle and asthenosphere are overwhelmingly solid silicate rock (the asthenosphere is mechanically weak and ductile, with at most a tiny fraction of partial melt). The inner core is solid iron–nickel because extreme pressure (~330–360 GPa) raises its melting point above the actual temperature.',
    keyTerms: ['Outer core', 'Geodynamo', 'Asthenosphere', 'Melting point vs pressure'],
  },
  {
    id: 'interior-2',
    topicId: 'interior',
    numberInTopic: 2,
    prompt: 'Which of these is richest in silica?',
    options: [
      { key: 'a', text: 'The continental crust' },
      { key: 'b', text: 'The oceanic crust' },
      { key: 'c', text: 'The mantle' },
      { key: 'd', text: 'The outer core' },
    ],
    answerMode: 'single',
    correctAnswers: ['a'],
    explanation:
      'Continental crust has an average intermediate-to-felsic (granitic/andesitic) composition containing roughly 60–65% SiO₂ by weight, enriched in quartz and alkali/plagioclase feldspars through repeated cycles of partial melting and fractional crystallisation.',
    distractorNote:
      'Oceanic crust is mafic (basalt and gabbro, ~50% SiO₂). The mantle is ultramafic (peridotite, ~45% SiO₂). The outer core is metallic iron–nickel alloy with negligible silica.',
    keyTerms: ['Silica (SiO₂)', 'Felsic composition', 'Mafic vs ultramafic'],
  },
  {
    id: 'interior-3',
    topicId: 'interior',
    numberInTopic: 3,
    prompt: 'Which of these is the least dense?',
    options: [
      { key: 'a', text: 'The continental crust' },
      { key: 'b', text: 'The oceanic crust' },
      { key: 'c', text: 'The mantle' },
      { key: 'd', text: 'The outer core' },
    ],
    answerMode: 'single',
    correctAnswers: ['a'],
    explanation:
      'Continental crust has the lowest average density at approximately 2.7 g/cm³ because it is rich in lower-density aluminosilicate minerals such as quartz and feldspar, and relatively poor in heavy iron and magnesium.',
    distractorNote:
      'Density increases systematically with depth: oceanic crust averages ~2.9–3.0 g/cm³ (richer in Fe–Mg silicates), the mantle ranges from ~3.3 g/cm³ at the top to ~5.5 g/cm³ at its base, and the metallic outer core is ~10–12 g/cm³.',
    keyTerms: ['Crustal density', 'Planetary differentiation', 'Buoyancy'],
  },
  {
    id: 'interior-4',
    topicId: 'interior',
    numberInTopic: 4,
    prompt: 'What is the main role of convection in the mantle?',
    options: [
      { key: 'a', text: 'It generates heat' },
      { key: 'b', text: 'It drives the internal rotation of the core' },
      { key: 'c', text: 'It transports heat outwards' },
      { key: 'd', text: 'It carries silica to the crust' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Solid-state mantle convection is the primary mechanism by which Earth loses its internal heat (both primordial heat and radiogenic heat). Hotter, slightly less dense mantle rock rises slowly over millions of years, cools near the surface, and sinks back down, transferring thermal energy outwards far more efficiently than conduction alone.',
    distractorNote:
      'Convection transfers existing heat rather than generating new heat (radiogenic decay generates heat). It does not drive core rotation, and silica enrichment of the crust occurs via partial melting rather than bulk convective transport.',
    keyTerms: ['Solid-state convection', 'Heat transfer', 'Geothermal gradient'],
  },
  {
    id: 'interior-5',
    topicId: 'interior',
    numberInTopic: 5,
    prompt: 'What was the main reason why oxygen appeared in the initially oxygen-free atmosphere of the Earth?',
    options: [
      { key: 'a', text: 'Sunlight' },
      { key: 'b', text: 'Microbial activity' },
      { key: 'c', text: 'Volcanic eruptions' },
      { key: 'd', text: 'Temperature decrease' },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Free molecular oxygen (O₂) was produced by early photosynthetic microbes—especially cyanobacteria (which built stromatolites)—converting CO₂ and H₂O into organic matter and releasing O₂ as a waste product. Once oceanic iron and other reduced sinks were oxidised, O₂ accumulated in the atmosphere during the Great Oxidation Event (~2.4 Ga).',
    distractorNote:
      'UV photolysis from sunlight splits only tiny amounts of water vapour, and volcanic gases are reducing/oxygen-poor (mostly H₂O, CO₂, SO₂, H₂S). Cooling alone cannot create free O₂.',
    keyTerms: ['Cyanobacteria', 'Photosynthesis', 'Great Oxidation Event'],
  },
  {
    id: 'interior-6',
    topicId: 'interior',
    numberInTopic: 6,
    prompt: 'Which layer of the Earth does not allow S-waves to propagate through it?',
    options: [
      { key: 'a', text: 'The crust' },
      { key: 'b', text: 'The mantle' },
      { key: 'c', text: 'The outer core' },
      { key: 'd', text: 'The inner core' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'S-waves (secondary/shear waves) vibrate perpendicular to their direction of travel and require shear rigidity (modulus μ > 0) to propagate. Because fluids have zero shear strength, S-waves cannot travel through the liquid outer core, creating the S-wave shadow zone at angular distances greater than ~103° from an earthquake epicentre.',
    distractorNote:
      'The crust, mantle, and inner core are all solid and therefore transmit shear waves (P-waves entering the solid inner core can even convert partially back to S-waves).',
    keyTerms: ['S-waves', 'Shear modulus', 'S-wave shadow zone', 'Gutenberg discontinuity'],
  },
  {
    id: 'interior-7',
    topicId: 'interior',
    numberInTopic: 7,
    prompt: 'Which of these produces most radiogenic heat in the Earth today?',
    options: [
      { key: 'a', text: '⁴⁰K' },
      { key: 'b', text: '²³²Th' },
      { key: 'c', text: '²³⁵U' },
      { key: 'd', text: '²³⁸U' },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'In this textbook’s radiogenic heat budget, Uranium-238 (²³⁸U, half-life ~4.47 Ga) is the single largest contributor to Earth’s present-day radiogenic heat, closely rivalled by Thorium-232 (²³²Th, half-life ~14.0 Ga; modern geochemical estimates put ²³⁸U and ²³²Th nearly neck-and-neck at ~40% each).',
    distractorNote:
      'Potassium-40 (⁴⁰K, half-life ~1.25 Ga) and Uranium-235 (²³⁵U, half-life ~0.70 Ga) have much shorter half-lives: they produced huge amounts of heat in the Hadean and Archean, but have decayed to a much smaller share of Earth’s heat budget today.',
    keyTerms: ['Radiogenic heat', 'Half-life', '²³⁸U', '²³²Th', '⁴⁰K'],
  },
  {
    id: 'interior-8',
    topicId: 'interior',
    numberInTopic: 8,
    prompt: 'What is isostasy?',
    options: [
      { key: 'a', text: 'Different numbers of neutrons in nuclei of the same element' },
      { key: 'b', text: 'A way of looking at relative buoyancy' },
      { key: 'c', text: 'The way that the core generates the Earth’s magnetic field' },
      { key: 'd', text: 'The way that planets grew from the solar nebula' },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Isostasy describes the state of gravitational equilibrium (relative buoyancy) between Earth’s lithosphere and the denser, ductile asthenosphere beneath it. Like icebergs floating in water, thicker or less dense crust (such as mountain belts) floats higher and extends deeper as a crustal root; when ice sheets melt or mountains erode, the crust rebounds (isostatic adjustment).',
    distractorNote:
      'Different neutron counts define isotopes (a), core field generation is the geodynamo (c), and planet growth from the solar nebula is planetary accretion (d).',
    keyTerms: ['Isostasy', 'Isostatic rebound', 'Crustal root', 'Archimedes’ principle'],
  },

  // =========================================================================
  // TOPIC 2: Earthquakes & Seismic Hazards (4 questions)
  // =========================================================================
  {
    id: 'earthquakes-1',
    topicId: 'earthquakes',
    numberInTopic: 1,
    prompt: 'Which of these is correct?',
    options: [
      {
        key: 'a',
        text: 'The Richter scale and the Modified Mercalli scale are different ways of measuring the same thing.',
      },
      {
        key: 'b',
        text: 'The Richter scale measures the intensity of shaking caused by an earthquake.',
      },
      {
        key: 'c',
        text: 'The Modified Mercalli scale and the European Macroseismic scale are approximately equivalent.',
      },
      {
        key: 'd',
        text: 'The Modified Mercalli scale measures the strength of seismic waves at an earthquake’s focus.',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Both the Modified Mercalli Intensity (MMI) scale and the European Macroseismic Scale (EMS-98) are 12-point (I–XII) qualitative scales that measure seismic intensity—the observed shaking effects and structural damage at specific locations—and are broadly equivalent.',
    distractorNote:
      'The Richter (local magnitude) and Moment Magnitude scales measure earthquake magnitude (energy/amplitude at source, a single value per quake), whereas Mercalli measures local intensity, which varies with distance from the epicentre, local geology, and building quality.',
    keyTerms: ['Magnitude vs intensity', 'Modified Mercalli scale', 'European Macroseismic Scale (EMS)'],
  },
  {
    id: 'earthquakes-2',
    topicId: 'earthquakes',
    numberInTopic: 2,
    prompt: 'Which term is used to describe the process by which faults move intermittently?',
    options: [
      { key: 'a', text: 'Start–stop' },
      { key: 'b', text: 'Slip-slop' },
      { key: 'c', text: 'Stick-slip' },
      { key: 'd', text: 'Creep-crack' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Stick-slip behaviour occurs when friction locks two rock masses along a fault plane while tectonic stress builds up elastically (elastic rebound theory). Once shear stress exceeds static friction, the fault ruptures suddenly ("slip"), releasing stored elastic strain energy as seismic waves before locking again ("stick").',
    distractorNote:
      'Some fault segments move continuously without major earthquakes via aseismic creep, whereas "start–stop", "slip-slop", and "creep-crack" are not standard geological terms.',
    keyTerms: ['Stick-slip behaviour', 'Elastic rebound theory', 'Static friction', 'Aseismic creep'],
  },
  {
    id: 'earthquakes-3',
    topicId: 'earthquakes',
    numberInTopic: 3,
    prompt: 'If you are indoors and feel a powerful earthquake, what should you do immediately?',
    options: [
      { key: 'a', text: 'Shelter below a table.' },
      { key: 'b', text: 'Run upstairs to fill the bath with water.' },
      { key: 'c', text: 'Hurry outside.' },
      { key: 'd', text: 'Check online to see if it is real.' },
    ],
    answerMode: 'single',
    correctAnswers: ['a'],
    explanation:
      'The internationally recommended immediate response indoors is "Drop, Cover, and Hold On"—sheltering beneath a sturdy table or desk to protect your head and torso from falling plaster, light fittings, glass, and furniture.',
    distractorNote:
      'Running outside during shaking is one of the leading causes of injury because building facades, chimneys, and glass frequently collapse onto pavements around exits. Moving upstairs or delaying to check a device wastes critical seconds.',
    keyTerms: ['Drop, Cover, and Hold On', 'Seismic hazard mitigation', 'Non-structural hazards'],
  },
  {
    id: 'earthquakes-4',
    topicId: 'earthquakes',
    numberInTopic: 4,
    prompt: 'Which of these is incorrect?',
    options: [
      {
        key: 'a',
        text: 'When a tsunami arrives at a coastline, it can do so either crest-first or trough-first.',
      },
      { key: 'b', text: 'A tsunami can travel thousands of km across an ocean.' },
      { key: 'c', text: 'Deep foundations make a building more resilient to an earthquake.' },
      {
        key: 'd',
        text: 'In an earthquake, tall buildings tend to sway faster than low-rise buildings.',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'Statement (d) is incorrect: tall buildings have a much longer natural period of oscillation (lower resonant frequency), so they sway more slowly than stiff, low-rise buildings. If seismic waves match a building’s natural frequency, resonance amplifies shaking dramatically—which is why soft sediments (which amplify long-period waves) can selectively damage tall buildings.',
    distractorNote:
      'Tsunamis really can arrive trough-first (causing dramatic sea drawback) or crest-first depending on seafloor uplift/subsidence geometry, can cross entire ocean basins (e.g. 1960 Chile, 2004 Indian Ocean), and deep foundations anchored to bedrock improve seismic resilience.',
    keyTerms: ['Natural period', 'Resonance', 'Tsunami drawback', 'Aseismic design'],
  },

  // =========================================================================
  // TOPIC 3: Plate Tectonics (6 questions)
  // =========================================================================
  {
    id: 'tectonics-1',
    topicId: 'tectonics',
    numberInTopic: 1,
    prompt: 'Which is the Earth’s largest tectonic plate?',
    options: [
      { key: 'a', text: 'Antarctic Plate' },
      { key: 'b', text: 'Eurasian Plate' },
      { key: 'c', text: 'North American Plate' },
      { key: 'd', text: 'Pacific Plate' },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'The Pacific Plate is Earth’s largest tectonic plate at roughly 103 million km². Unlike the other major plates, it consists almost entirely of oceanic lithosphere and is rimmed by extensive subduction zones and transform faults (the "Ring of Fire").',
    distractorNote:
      'The North American (~76M km²), Eurasian (~68M km²), and Antarctic (~61M km²) plates are all major plates, but each is substantially smaller than the Pacific Plate.',
    keyTerms: ['Pacific Plate', 'Oceanic lithosphere', 'Ring of Fire'],
  },
  {
    id: 'tectonics-2',
    topicId: 'tectonics',
    numberInTopic: 2,
    prompt: 'Why is it not generally possible for continental crust to be subducted?',
    options: [
      { key: 'a', text: 'Because it is too young' },
      { key: 'b', text: 'Because it is too buoyant' },
      { key: 'c', text: 'Because it is too rugged' },
      {
        key: 'd',
        text: 'Because plate motion never takes continental crust to a subduction zone',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Continental crust is thick (30–70 km) and relatively low in density (~2.7 g/cm³) compared with the underlying lithospheric mantle (~3.3 g/cm³). This positive buoyancy prevents it from sinking deep into the asthenosphere; when two continents meet at a destructive margin, subduction stalls and continental collision (orogeny, e.g. the Himalayas) ensues.',
    distractorNote:
      'Continental crust is actually much older (up to ~4 Ga) than oceanic crust (<200 Ma), and plate motions regularly carry continents into subduction zones (e.g. India colliding with Eurasia).',
    keyTerms: ['Buoyancy', 'Subduction', 'Continental collision', 'Orogeny'],
  },
  {
    id: 'tectonics-3',
    topicId: 'tectonics',
    numberInTopic: 3,
    prompt: 'Which statement about plate tectonics is incorrect?',
    options: [
      {
        key: 'a',
        text: 'It can occur on the Earth because the top part of the asthenosphere is so weak',
      },
      {
        key: 'b',
        text: 'Plate tectonics is the means by which continents plough through the mantle',
      },
      { key: 'c', text: 'It is largely independent of deep mantle convection' },
      {
        key: 'd',
        text: 'Where plates are drawn apart in the ocean, there is usually a ridge',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Statement (b) is incorrect—it reflects Alfred Wegener’s discredited early idea of "continental drift" where continents ploughed through oceanic crust/mantle. In modern plate tectonics, continents are embedded passively inside rigid lithospheric plates that move as coherent units over the mechanically weak asthenosphere.',
    distractorNote:
      'A weak upper asthenosphere (low-velocity zone) decouples the lithosphere so plates can slide; plate motions are driven primarily by lithospheric buoyancy forces (slab pull/ridge push) rather than simple deep-mantle drag; divergent ocean boundaries form mid-ocean ridges.',
    keyTerms: ['Lithosphere vs asthenosphere', 'Wegener’s hypothesis', 'Mid-ocean ridge'],
  },
  {
    id: 'tectonics-4',
    topicId: 'tectonics',
    numberInTopic: 4,
    prompt: 'How fast is the Pacific Plate moving relative to the African Plate?',
    options: [
      { key: 'a', text: 'It is moving east at about 10 cm per year' },
      { key: 'b', text: 'It is moving northwest at about 10 cm per year' },
      { key: 'c', text: 'It is moving south at about 5 cm per year' },
      { key: 'd', text: 'It is moving north at about 3 cm per year' },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Relative to the nearly stationary African Plate (and the Hawaiian hotspot reference frame), the Pacific Plate moves northwest at roughly 7–10 cm/year—among the fastest plate velocities on Earth—driven by strong slab pull along its western and northwestern subduction trenches (e.g. Mariana, Japan, Kuril).',
    distractorNote:
      'The northwestward motion is directly recorded by the NW-trending Hawaiian–Emperor seamount chain, where islands grow progressively older to the northwest away from the active Hawaii hotspot.',
    keyTerms: ['Plate velocity', 'Hotspot track', 'Slab pull', 'Hawaiian–Emperor chain'],
  },
  {
    id: 'tectonics-5',
    topicId: 'tectonics',
    numberInTopic: 5,
    prompt: 'Which of these is most likely to be the main driving mechanism for plate tectonics?',
    options: [
      { key: 'a', text: 'Convection currents in the sub-lithospheric mantle' },
      {
        key: 'b',
        text: 'Pushing apart by injection of magma at constructive plate boundaries',
      },
      { key: 'c', text: 'Dragging apart of plates because of subduction' },
      { key: 'd', text: 'Magnetic pull caused by the outer core' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Geophysical force-balance models show that slab pull—the gravitational sinking of cold, dense oceanic lithosphere at subduction zones pulling the trailing plate behind it—is the dominant driving force of plate motion, aided secondarily by ridge push (gravitational sliding off elevated mid-ocean ridges).',
    distractorNote:
      'Basal drag from mantle convection currents (a) is now recognised as much weaker (and can even resist plate motion), magma injection at ridges (b) fills space passively created by tension rather than wedging plates apart, and geomagnetic forces (d) are far too weak to move plates.',
    keyTerms: ['Slab pull', 'Ridge push', 'Negative buoyancy', 'Force balance'],
  },
  {
    id: 'tectonics-6',
    topicId: 'tectonics',
    numberInTopic: 6,
    prompt: 'How deep can the inclined pattern of foci defining a subduction zone be traced?',
    options: [
      { key: 'a', text: 'About 70 km' },
      { key: 'b', text: 'About 250 km' },
      { key: 'c', text: 'About 700 km' },
      { key: 'd', text: 'About 1000 km' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'The inclined zone of earthquake foci within a descending oceanic slab—the Wadati–Benioff zone—extends down to roughly 660–700 km depth. Deep-focus earthquakes (300–700 km) are linked to rapid mineral phase transitions (e.g. olivine to spinel/ringwoodite) inside the cold slab; below ~670–700 km, higher temperatures and the transition to the lower mantle suppress brittle/transformational faulting.',
    distractorNote:
      '70 km is the boundary between shallow and intermediate-focus earthquakes, while 250 km falls within intermediate-focus events. No tectonic earthquakes have been recorded near 1,000 km.',
    keyTerms: ['Wadati–Benioff zone', 'Deep-focus earthquakes', '660 km discontinuity', 'Phase transitions'],
  },

  // =========================================================================
  // TOPIC 4: Volcanoes & Magmatism (7 questions)
  // =========================================================================
  {
    id: 'volcanoes-1',
    topicId: 'volcanoes',
    numberInTopic: 1,
    prompt: 'Which magma composition tends to produce the steepest volcanoes?',
    options: [
      { key: 'a', text: 'Basaltic' },
      { key: 'b', text: 'Intermediate (andesitic)' },
      { key: 'c', text: 'Felsic' },
      { key: 'd', text: 'Acidic' },
    ],
    answerMode: 'either',
    correctAnswers: ['c', 'd'],
    explanation:
      'Both "felsic" (feldspar + silica) and "acidic" are synonymous terms for high-silica magma (>63% SiO₂, e.g. rhyolitic/dacitic). Extensive polymerisation of SiO₄⁴⁻ tetrahedra makes felsic/acidic magma extremely viscous, so lava cannot flow far and piles up around the vent to form very steep lava domes and steep-sided composite cones. (Both C and D are accepted here!)',
    distractorNote:
      'Basaltic (mafic, ~50% SiO₂) magma has low viscosity and flows long distances to build broad, gently sloping shield volcanoes (<10°). Andesitic (intermediate) magma forms moderately steep stratovolcanoes, less viscous than felsic lava domes.',
    keyTerms: ['Felsic / Acidic magma', 'Silica polymerisation', 'Viscosity', 'Lava dome'],
  },
  {
    id: 'volcanoes-2',
    topicId: 'volcanoes',
    numberInTopic: 2,
    prompt: 'Which of these is not a gas typically erupted at volcanoes?',
    options: [
      { key: 'a', text: 'Carbon dioxide' },
      { key: 'b', text: 'Oxygen' },
      { key: 'c', text: 'Sulfur dioxide' },
      { key: 'd', text: 'Water vapour' },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Free molecular oxygen (O₂) is not emitted in significant quantities by volcanoes because magmas form under relatively reducing conditions where oxygen is already tightly bonded into silicate minerals and oxides (H₂O, CO₂, SO₂).',
    distractorNote:
      'Volcanic gas plumes are dominated by water vapour (H₂O, typically 60–90%), followed by carbon dioxide (CO₂) and sulfur dioxide (SO₂), alongside smaller amounts of H₂S, HCl, and HF.',
    keyTerms: ['Volcanic volatiles', 'Outgassing', 'Reducing conditions'],
  },
  {
    id: 'volcanoes-3',
    topicId: 'volcanoes',
    numberInTopic: 3,
    prompt: 'Which statement about magma is incorrect?',
    options: [
      {
        key: 'a',
        text: 'Partial melting yields a magma that is richer in silica than the starting material',
      },
      {
        key: 'b',
        text: 'Partial melting to produce magma can be triggered by the addition of water to a volume of rock',
      },
      {
        key: 'c',
        text: 'Partial melting to produce magma can be triggered by increasing the pressure on a volume of rock',
      },
      { key: 'd', text: 'Magma is usually less dense than solid rock' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Statement (c) is incorrect: increasing pressure raises the solidus (melting temperature) of dry silicate rock, making melting harder rather than easier. Instead, decompression (reducing pressure as hot mantle rises at mid-ocean ridges or hotspots) triggers decompression melting.',
    distractorNote:
      'Partial melting preferentially melts lower-temperature, silica-rich minerals first (a); adding volatiles like H₂O breaks Si–O bonds and lowers the solidus—flux melting at subduction zones (b); and liquid magma expands, making it less dense and buoyant relative to surrounding solid rock (d).',
    keyTerms: ['Decompression melting', 'Flux melting', 'Solidus', 'Partial melting'],
  },
  {
    id: 'volcanoes-4',
    topicId: 'volcanoes',
    numberInTopic: 4,
    prompt: 'Which types of plate boundary are typically associated with volcanoes?',
    options: [
      { key: 'a', text: 'Constructive only' },
      { key: 'b', text: 'Destructive only' },
      { key: 'c', text: 'Constructive and destructive' },
      { key: 'd', text: 'Conservative, constructive and destructive' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Volcanism is characteristic of both constructive (divergent) plate boundaries—where decompression melting of upwelling asthenosphere produces basaltic magma at mid-ocean ridges and continental rifts—and destructive (convergent) subduction boundaries, where flux melting of the mantle wedge generates volcanic arcs.',
    distractorNote:
      'Conservative (transform) margins involve horizontal strike-slip shearing (e.g. the San Andreas Fault) without significant mantle upwelling or slab dehydration, so they are typically non-volcanic.',
    keyTerms: ['Constructive margin', 'Destructive margin', 'Conservative margin', 'Volcanic arc'],
  },
  {
    id: 'volcanoes-5',
    topicId: 'volcanoes',
    numberInTopic: 5,
    prompt: 'Which of these is incorrect?',
    options: [
      {
        key: 'a',
        text: 'Hawaii’s volcanoes are associated with a constructive plate boundary',
      },
      {
        key: 'b',
        text: 'Iceland’s volcanoes are associated with a constructive plate boundary and a hot spot',
      },
      {
        key: 'c',
        text: 'Indonesia’s volcanoes are associated with a destructive plate boundary',
      },
      {
        key: 'd',
        text: 'Japan’s volcanoes are associated with a destructive plate boundary',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['a'],
    explanation:
      'Statement (a) is incorrect: Hawaii sits in the middle of the Pacific Plate, thousands of kilometres from any plate boundary. Its shield volcanoes (such as Mauna Loa and Kīlauea) are intraplate volcanoes fed by a deep-seated mantle plume (hot spot).',
    distractorNote:
      'Iceland uniquely straddles both the Mid-Atlantic Ridge (constructive margin) and a mantle plume (b). Both Indonesia (Sunda Arc) and Japan are classic island-arc systems above active oceanic subduction zones (c, d).',
    keyTerms: ['Intraplate volcanism', 'Mantle plume', 'Hot spot', 'Island arc'],
  },
  {
    id: 'volcanoes-6',
    topicId: 'volcanoes',
    numberInTopic: 6,
    prompt: 'What do granitic calderas tend to erupt?',
    options: [
      { key: 'a', text: 'Ignimbrite' },
      { key: 'b', text: 'Lahars' },
      { key: 'c', text: 'Pahoehoe' },
      { key: 'd', text: 'Pillow lavas' },
    ],
    answerMode: 'single',
    correctAnswers: ['a'],
    explanation:
      'Granitic (rhyolitic/felsic) calderas form during cataclysmic, gas-rich explosive eruptions that collapse the magma chamber roof and send vast pyroclastic density currents across the landscape. The resulting welded or unwelded ash-and-pumice flow deposits are called ignimbrites (e.g. Yellowstone, Taupō).',
    distractorNote:
      'Pahoehoe (ropy subaerial lava) and pillow lavas (submarine) are erupted from fluid basaltic magmas. Lahars are volcanic mudflows formed when tephra mixes with water/snowmelt, rather than a primary magma eruption product.',
    keyTerms: ['Ignimbrite', 'Caldera collapse', 'Pyroclastic density current', 'Rhyolitic magma'],
  },
  {
    id: 'volcanoes-7',
    topicId: 'volcanoes',
    numberInTopic: 7,
    prompt: 'What is a mantle wedge?',
    options: [
      {
        key: 'a',
        text: 'A place where one tectonic plate is forcing its way between two others',
      },
      {
        key: 'b',
        text: 'A wedge-shaped zone of mantle between the top of the subducting plate and the base of the overriding plate',
      },
      { key: 'c', text: 'A kind of shield volcano' },
      { key: 'd', text: 'A tool used by a geologist to collect a sample' },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'At a subduction zone, the triangular/wedge-shaped volume of asthenospheric mantle trapped above the descending oceanic slab and below the overriding lithosphere is the mantle wedge. Water expelled by metamorphic dehydration of the subducting slab rises into this hot mantle wedge, lowering its solidus and triggering flux melting that feeds arc volcanoes.',
    distractorNote:
      'The mantle wedge is a key structural region of destructive margins—not a plate collision between three plates, a volcano type, or field equipment.',
    keyTerms: ['Mantle wedge', 'Slab dehydration', 'Flux melting', 'Subduction zone'],
  },

  // =========================================================================
  // TOPIC 5: Igneous Rocks & Intrusions (5 questions)
  // =========================================================================
  {
    id: 'igneous-1',
    topicId: 'igneous',
    numberInTopic: 1,
    prompt: 'Which of these terms denotes an intrusion of igneous rock along a narrow near-vertical fissure?',
    options: [
      { key: 'a', text: 'Dyke (or dike)' },
      { key: 'b', text: 'Gryke (or grike)' },
      { key: 'c', text: 'Pluton' },
      { key: 'd', text: 'Sill' },
    ],
    answerMode: 'single',
    correctAnswers: ['a'],
    explanation:
      'A dyke (US: dike) is a discordant, sheet-like minor igneous intrusion that cuts across existing bedding or foliation—typically near-vertically—by injecting magma into tensile fractures.',
    distractorNote:
      'A sill (d) is a concordant sheet intrusion injected parallel to bedding (often near-horizontal). A pluton (c) is a large, deep-seated irregular intrusive body. A gryke (b) is a solution-widened fissure in a limestone pavement, not an igneous feature.',
    keyTerms: ['Dyke', 'Discordant vs concordant', 'Sill', 'Pluton'],
  },
  {
    id: 'igneous-2',
    topicId: 'igneous',
    numberInTopic: 2,
    prompt: 'Which of these statements is correct?',
    options: [
      {
        key: 'a',
        text: 'An igneous rock containing about 50 per cent silica contains a lot of quartz',
      },
      {
        key: 'b',
        text: 'If an igneous rock is low in silica, it probably contains a lot of magnesium',
      },
      {
        key: 'c',
        text: 'All silicate minerals contain silicon, oxygen and metals only',
      },
      {
        key: 'd',
        text: 'Olivine is composed either of magnesium bonded with silica or iron bonded with silica',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Low-silica igneous rocks (mafic and ultramafic, <52% SiO₂) are rich in ferromagnesian minerals such as olivine and pyroxene, giving them high magnesium (MgO) and iron (FeO) contents.',
    distractorNote:
      'A rock with ~50% SiO₂ is basalt/gabbro, where all silica is tied up in feldspars and pyroxenes, leaving virtually zero free quartz (a). Hydrous silicates like micas and amphiboles also contain OH⁻ groups (c). Olivine is a solid-solution series (Mg,Fe)₂SiO₄ containing a mix of Mg and Fe, rarely pure end-members (d).',
    keyTerms: ['Mafic / Ultramafic', 'Ferromagnesian minerals', 'Solid solution', 'Free quartz'],
  },
  {
    id: 'igneous-3',
    topicId: 'igneous',
    numberInTopic: 3,
    prompt: 'Which of these is a correct example of ‘fractional crystallization’?',
    options: [
      {
        key: 'a',
        text: 'A lava flow consisting of small crystals encased in volcanic glass',
      },
      { key: 'b', text: 'The metal/silicon ratio in a silicate rock' },
      { key: 'c', text: 'The Fe/Mg ratio in an olivine crystal' },
      {
        key: 'd',
        text: 'Separation of magma from the first crystals to grow, so that the rock that forms from the separated magma is richer in silica',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'During fractional crystallisation (Bowen’s Reaction Series), early-forming high-temperature crystals such as olivine and Ca-plagioclase are silica-poor and dense, so they settle out or adhere to chamber walls. Removing them leaves the remaining residual melt progressively enriched in SiO₂, Na, K, and volatiles.',
    distractorNote:
      'Small crystals in volcanic glass describe a vitrophyric/glassy texture from rapid quenching (a), while (b) and (c) are compositional ratios rather than magmatic differentiation processes.',
    keyTerms: ['Fractional crystallisation', 'Bowen’s Reaction Series', 'Crystal settling', 'Magmatic differentiation'],
  },
  {
    id: 'igneous-4',
    topicId: 'igneous',
    numberInTopic: 4,
    prompt: 'Which of these is not true of granite?',
    options: [
      { key: 'a', text: 'It is less dense than most other rock types in the crust' },
      { key: 'b', text: 'It has similar grain size to gabbro' },
      {
        key: 'c',
        text: 'It is often intruded into the lower oceanic crust at constructive plate boundaries',
      },
      { key: 'd', text: 'It can make space for itself by stoping' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Statement (c) is untrue: the lower oceanic crust formed at constructive margins (mid-ocean ridges) is composed of coarse-grained mafic gabbro (crystallised from basaltic magma), not felsic granite. Granite plutons are characteristic of continental crust, especially above subduction zones and in collisional orogens.',
    distractorNote:
      'Granite is low-density (~2.65–2.7 g/cm³) (a), is coarse-grained (>2–5 mm) like gabbro because both cool slowly at depth (b), and ascends in part by stoping—wedging off blocks of country rock that sink into the magma (d).',
    keyTerms: ['Granite vs gabbro', 'Stoping', 'Plutonic grain size', 'Ophiolite sequence'],
  },
  {
    id: 'igneous-5',
    topicId: 'igneous',
    numberInTopic: 5,
    prompt: 'Which of these is correct?',
    options: [
      { key: 'a', text: 'A pluton is bigger than a batholith' },
      {
        key: 'b',
        text: 'In an igneous rock, a phenocryst is larger than the crystals that surround it',
      },
      { key: 'c', text: 'A sill is steeper than a dyke' },
      { key: 'd', text: 'Granite magmas are less viscous than basaltic magmas' },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'In a porphyritic igneous texture, phenocrysts are conspicuously large, early-formed crystals (grown during slow cooling at depth) surrounded by a finer-grained groundmass (which cooled more rapidly after ascent or eruption).',
    distractorNote:
      'A batholith (>100 km² outcrop area) is a huge composite body made of multiple coalesced plutons, so batholiths are larger than individual plutons (a). Dykes are typically steep/vertical while sills are concordant/horizontal (c). Silica-rich granitic magmas are orders of magnitude MORE viscous than basaltic magmas (d).',
    keyTerms: ['Phenocryst', 'Porphyritic texture', 'Two-stage cooling', 'Batholith'],
  },

  // =========================================================================
  // TOPIC 6: Metamorphism & Facies (6 questions)
  // =========================================================================
  {
    id: 'metamorphic-1',
    topicId: 'metamorphic',
    numberInTopic: 1,
    prompt: 'What is a paired metamorphic belt?',
    options: [
      { key: 'a', text: 'A zone of andalusite next to a zone of sillimanite' },
      { key: 'b', text: 'A belt of blueschist next to a belt of greenschist' },
      {
        key: 'c',
        text: 'A belt of high-pressure, low-temperature metamorphic rocks next to a belt of low-pressure, high-temperature metamorphic rocks',
      },
      { key: 'd', text: 'Any two metamorphic facies occurring next to each other' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'A paired metamorphic belt (first recognised in Japan by Miyashiro) forms parallel to a subduction zone: the cold descending slab produces a high-pressure, low-temperature (HP–LT, blueschist/eclogite) belt on the trench side, paired directly alongside a low-pressure, high-temperature (LP–HT) belt beneath the magmatic volcanic arc.',
    distractorNote:
      'Paired metamorphic belts specifically reflect the contrasting geothermal gradients across a destructive plate margin—not merely adjacent index-mineral zones or any two neighbouring facies.',
    keyTerms: ['Paired metamorphic belt', 'Geothermal gradient', 'HP–LT vs LP–HT', 'Subduction zone'],
  },
  {
    id: 'metamorphic-2',
    topicId: 'metamorphic',
    numberInTopic: 2,
    prompt: 'What is a polymorph?',
    options: [
      { key: 'a', text: 'A crystal that can grow in a variety of shapes' },
      {
        key: 'b',
        text: 'A mineral with the same chemical formula as another but a different internal crystal structure',
      },
      {
        key: 'c',
        text: 'A metamorphic mineral that can grow in more than one metamorphic facies',
      },
      {
        key: 'd',
        text: 'A rock that has slatey cleavages in many different orientations',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'Polymorphs share an identical chemical composition but crystallise with different atomic arrangements stable under different pressure–temperature conditions. Classic A-level examples are the aluminosilicates Al₂SiO₅ (andalusite, kyanite, and sillimanite), carbon (graphite and diamond), and CaCO₃ (calcite and aragonite).',
    distractorNote:
      'Crystal shape variation is crystal habit (a). Because each Al₂SiO₅ polymorph has a distinct P–T stability field, identifying which polymorph grew in a pelite acts as a powerful geothermobarometer.',
    keyTerms: ['Polymorph', 'Al₂SiO₅ (Andalusite, Kyanite, Sillimanite)', 'P–T stability field'],
  },
  {
    id: 'metamorphic-3',
    topicId: 'metamorphic',
    numberInTopic: 3,
    prompt: 'Which of these is not correctly described as cleavage?',
    options: [
      { key: 'a', text: 'The way two crystals stick together in a rock sample' },
      { key: 'b', text: 'A flat plane of weakness in a slate' },
      { key: 'c', text: 'A wrinkled foliation surface in a phyllite' },
      { key: 'd', text: 'A flat plane of weakness within a crystal' },
    ],
    answerMode: 'single',
    correctAnswers: ['a'],
    explanation:
      'Statement (a) does not describe cleavage—the interlocking or cementing of adjacent crystals is rock fabric/cohesion, not cleavage. In geology, "cleavage" refers either to planar splitting surfaces in deformed fine-grained metamorphic rocks (rock cleavage) or to planes of weaker atomic bonding inside a single mineral crystal (mineral cleavage).',
    distractorNote:
      'Slaty cleavage (b), crenulation cleavage in a phyllite (c), and mineral cleavage such as mica’s basal cleavage or calcite’s rhombohedral cleavage (d) are all genuine types of geological cleavage.',
    keyTerms: ['Slaty cleavage', 'Crenulation cleavage', 'Mineral cleavage', 'Foliation'],
  },
  {
    id: 'metamorphic-4',
    topicId: 'metamorphic',
    numberInTopic: 4,
    prompt: 'Which of these metamorphic facies can represent simultaneous high pressure and high temperature?',
    options: [
      { key: 'a', text: 'Blueschist' },
      { key: 'b', text: 'Greenschist' },
      { key: 'c', text: 'Eclogite' },
      { key: 'd', text: 'Hornfels' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'The eclogite facies represents ultra-high to high pressure (>1.2 GPa, corresponding to depths >40 km) combined with moderate-to-high temperatures (~500–900 °C). Basaltic rock metamorphosed to eclogite transforms into dense red garnet and green omphacite pyroxene.',
    distractorNote:
      'Blueschist (a) is high pressure, LOW temperature; greenschist (b) is low-to-medium pressure and low-to-moderate temperature; hornfels (d) is contact metamorphism at very LOW pressure and high temperature.',
    keyTerms: ['Eclogite facies', 'Metamorphic facies', 'P–T diagram', 'Garnet + omphacite'],
  },
  {
    id: 'metamorphic-5',
    topicId: 'metamorphic',
    numberInTopic: 5,
    prompt: 'Which of these metamorphic facies can represent simultaneous low pressure and low temperature?',
    options: [
      { key: 'a', text: 'Amphibolite' },
      { key: 'b', text: 'Granulite' },
      { key: 'c', text: 'Hornfels' },
      { key: 'd', text: 'Zeolite' },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'The zeolite facies marks the very lowest grade of metamorphism (~150–300 °C and low pressure, transitional from deep sedimentary diagenesis), characterised by hydrous aluminosilicate zeolite minerals growing in deeply buried sediments or volcanic rocks.',
    distractorNote:
      'Hornfels (c) is low pressure but HIGH temperature (contact aureoles around intrusions). Amphibolite (a) is medium–high grade, and granulite (b) is the highest-temperature regional metamorphic facies.',
    keyTerms: ['Zeolite facies', 'Low-grade metamorphism', 'Diagenesis transition'],
  },
  {
    id: 'metamorphic-6',
    topicId: 'metamorphic',
    numberInTopic: 6,
    prompt: 'Which of these is a low-grade regionally metamorphosed rock type?',
    options: [
      { key: 'a', text: 'Hornfels' },
      { key: 'b', text: 'Granulite' },
      { key: 'c', text: 'Migmatite' },
      { key: 'd', text: 'Slate' },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'Slate is the classic low-grade product of regional metamorphism of mudrock/shale (~200–300 °C under directed tectonic stress). Tiny platy clay minerals recrystallise into aligned chlorite and muscovite perpendicular to maximum compressive stress, producing strong slaty cleavage.',
    distractorNote:
      'Hornfels (a) is a non-foliated contact metamorphic rock. Granulite (b) is high-grade regional, and migmatite (c) forms at the highest metamorphic grades where partial melting begins (anatexis).',
    keyTerms: ['Regional metamorphism', 'Slate', 'Pelitic sequence (Slate → Phyllite → Schist → Gneiss)'],
  },

  // =========================================================================
  // TOPIC 7: Weathering, Erosion & Transport (5 questions)
  // =========================================================================
  {
    id: 'weathering-1',
    topicId: 'weathering',
    numberInTopic: 1,
    prompt: 'What does ‘hydrolysis’ mean?',
    options: [
      { key: 'a', text: 'Rainfall' },
      { key: 'b', text: 'Breaking apart by water' },
      { key: 'c', text: 'Transport by liquid water' },
      { key: 'd', text: 'Transport by liquid water or ice' },
    ],
    answerMode: 'single',
    correctAnswers: ['b'],
    explanation:
      'From the Greek hydro (water) + lysis (loosening/splitting), hydrolysis is a key chemical weathering process in which H⁺ and OH⁻ ions from slightly acidic water react with and break down silicate crystal lattices—for example converting orthoclase feldspar into kaolinite clay, dissolved potassium ions, and dissolved silica.',
    distractorNote:
      'Hydrolysis is chemical weathering (in-situ breakdown), NOT erosion or sediment transport (c, d) and not precipitation (a).',
    keyTerms: ['Hydrolysis', 'Chemical weathering', 'Feldspar → Kaolinite'],
  },
  {
    id: 'weathering-2',
    topicId: 'weathering',
    numberInTopic: 2,
    prompt: 'What tends to happen to a quartz grain during transport by a river?',
    options: [
      { key: 'a', text: 'It dissolves' },
      { key: 'b', text: 'It breaks down to clay particles' },
      { key: 'c', text: 'It shatters along cleavage planes' },
      { key: 'd', text: 'Its corners become worn away' },
    ],
    answerMode: 'single',
    correctAnswers: ['d'],
    explanation:
      'Quartz (SiO₂) is mechanically very hard (Mohs 7), has no cleavage planes, and is chemically resistant at surface temperatures. Consequently, during river transport it survives well while grain-to-grain collisions (attrition/abrasion) gradually round off its sharp corners and edges, increasing textural maturity.',
    distractorNote:
      'Quartz is virtually insoluble in river water (a), does not hydrolyse into clay like feldspar does (b), and exhibits conchoidal fracture rather than cleavage planes (c).',
    keyTerms: ['Attrition', 'Textural maturity', 'Rounding', 'Quartz durability'],
  },
  {
    id: 'weathering-3',
    topicId: 'weathering',
    numberInTopic: 3,
    prompt: 'A grain of sediment that is ‘saltating’ is…?',
    options: [
      { key: 'a', text: 'Being transported in the suspension-load' },
      { key: 'b', text: 'Being rolled along the bed of a flow' },
      { key: 'c', text: 'Being bounced along by a flow' },
      { key: 'd', text: 'Becoming coated in salt' },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Saltation (from Latin saltare, "to leap") is a mode of bedload transport—typical of sand-sized grains in rivers and wind—where particles are lifted briefly off the bed by fluid lift/turbulence, follow a ballistic arc, and bounce back onto the bed, often dislodging other grains on impact.',
    distractorNote:
      'Fine silt and clay travel in suspension (a), heavier pebbles and cobbles roll or slide along the bed by traction (b), and saltation has nothing to do with table salt/halite (d).',
    keyTerms: ['Saltation', 'Bedload', 'Traction', 'Suspension load'],
  },
  {
    id: 'weathering-4',
    topicId: 'weathering',
    numberInTopic: 4,
    prompt:
      'Which of these is an incorrect description of a typical valley that was carved by a river compared to one that was carved by a glacier?',
    options: [
      { key: 'a', text: 'Straighter' },
      { key: 'b', text: 'More V-shaped in cross-section' },
      { key: 'c', text: 'Fewer lakes' },
      { key: 'd', text: 'Lacks ‘hanging valleys’ to the sides' },
    ],
    answerMode: 'single',
    correctAnswers: ['a'],
    explanation:
      'Statement (a) is incorrect: river valleys tend to wind around resistant rock outcrops (forming interlocking spurs), making them MORE sinuous—not straighter—than glacial troughs. Heavy valley glaciers truncate interlocking spurs as they bulldoze down-valley, carving notably straighter, U-shaped troughs.',
    distractorNote:
      'River valleys are indeed typically V-shaped (b), have fewer over-deepened rock-basin ribbon lakes than glaciated valleys (c), and tributary streams grade down to the main river level rather than being left stranded as hanging valleys (d).',
    keyTerms: ['Interlocking spurs', 'Truncated spurs', 'U-shaped glacial trough', 'Hanging valley'],
  },
  {
    id: 'weathering-5',
    topicId: 'weathering',
    numberInTopic: 5,
    prompt: 'Which of these statements is incorrect?',
    options: [
      { key: 'a', text: 'Marine erosion on a coastline is strongest where waves are breaking' },
      {
        key: 'b',
        text: 'The drainage pattern developed over homogeneous bedrock tends to be dendritic',
      },
      {
        key: 'c',
        text: 'A lump of rock transported inside a glacier will soon be ground down to powder',
      },
      {
        key: 'd',
        text: 'Dissolved silica is an end-product of hydrolysis of feldspar',
      },
    ],
    answerMode: 'single',
    correctAnswers: ['c'],
    explanation:
      'Statement (c) is incorrect: rock fragments carried WITHIN (englacial) or ON TOP OF (supraglacial) a glacier are suspended in ice and experience very little contact with bedrock, so they remain large and angular! Only rocks dragged along the very BASE of the glacier (subglacial traction) get abraded, striated, and ground into rock flour.',
    distractorNote:
      'Breaking waves exert maximum hydraulic action and abrasion (a); uniform bedrock with no structural bias produces tree-like dendritic drainage (b); and feldspar hydrolysis releases clay minerals, cations, and dissolved silicic acid (SiO₂ in solution) (d).',
    keyTerms: ['Englacial vs subglacial transport', 'Angular glacial till', 'Dendritic drainage', 'Hydrolysis'],
  },
];
