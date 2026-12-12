// Expert Q&A articles. Each one becomes a static, crawlable page at
// /insights/<slug>/ during `npm run build` (see scripts/build-insights.mjs).
//
// To add an article: copy one object below, change the text, and add its
// URL to public/sitemap.xml and public/llms.txt.
//
// Body format: an array of blocks. { h2 }, { p }, { ul: [...] }.
// Text may contain simple inline HTML such as <strong> and <a>.

export const insights = [
  {
    slug: 'structural-adhesives-ev-battery-packs',
    question: 'How do you choose a structural adhesive for an EV battery pack?',
    title: 'How to Choose a Structural Adhesive for EV Battery Packs',
    description:
      'A practical guide to selecting structural adhesives for EV battery packs: chemistries, load cases, process fit, safety and the questions to ask suppliers.',
    published: '2026-12-12',
    shortAnswer:
      'Start from the joint, not the chemistry. Define what the bond must carry (crash, vibration, thermal cycling), what it bonds (aluminium, coated steel, plastics, cell cans), how it will be applied and cured on your line, and whether the pack must be repairable. Then compare polyurethane, epoxy, MMA (methacrylate) and silicone options against those requirements, and validate on real substrates with your own process before you commit.',
    body: [
      { h2: 'Where structural adhesives are used in a battery pack' },
      {
        ul: [
          '<strong>Cell-to-module and cell-to-pack bonding:</strong> fixing prismatic, pouch or cylindrical cells to each other, to cooling plates or directly to the pack structure.',
          '<strong>Module and pack structure:</strong> bonding frames, cross-members and housing parts, often combined with rivets or screws.',
          '<strong>Cooling plate attachment:</strong> joining cooling plates to the tray or modules, sometimes combined with a thermal interface material.',
          '<strong>Lid and housing sealing:</strong> where a structural or semi-structural adhesive also acts as the seal against water and dust.',
        ],
      },
      { h2: 'The main adhesive families and where they fit' },
      {
        ul: [
          '<strong>Two-component polyurethane (PU):</strong> tough and somewhat flexible, good for joining dissimilar materials with different thermal expansion. Widely used for cell and module bonding. Sensitive to moisture during processing.',
          '<strong>Epoxy:</strong> very high strength and stiffness, good temperature and chemical resistance. Often needs heat to cure fully and can be brittle unless toughened. Common where the bond carries high structural loads.',
          '<strong>MMA / methacrylate:</strong> fast room-temperature cure, bonds many metals and plastics with little surface preparation, high toughness. Consider odour, flammability of the uncured material and gap limits in the process review.',
          '<strong>Silicone:</strong> very flexible, wide temperature range, good for sealing and for bonds that see large movement. Lower strength than the others, so usually not the choice for primary structural loads.',
        ],
      },
      { h2: 'Requirements to define before talking to suppliers' },
      {
        ul: [
          '<strong>Mechanical loads:</strong> shear and peel strength needed, crash and abuse cases, vibration profile, and how much the joint may creep over the vehicle life.',
          '<strong>Substrates and surfaces:</strong> exact alloys, coatings (e-coat, powder coat, anodising), plastics and any films or wraps on the cells. Surface condition on the real line matters more than datasheet substrates.',
          '<strong>Environment:</strong> operating temperature range, thermal cycling, humidity, salt spray and exposure to coolant.',
          '<strong>Electrical and thermal role:</strong> does the adhesive need to insulate (dielectric strength) or conduct heat, or should it do neither?',
          '<strong>Fire behaviour:</strong> flammability rating and the contribution of the adhesive to thermal propagation tests.',
          '<strong>Process:</strong> mix ratio, viscosity and sag resistance, open time, handling strength time, cure method (room temperature, heat, induction), dispensing equipment and takt time.',
          '<strong>Repair, recycling and end of life:</strong> must cells or modules be removable? This can change the whole bonding concept.',
        ],
      },
      { h2: 'Common mistakes' },
      {
        ul: [
          'Selecting on peak lap shear strength alone. Toughness, elongation and ageing behaviour often decide real-world performance.',
          'Testing on clean lab coupons instead of production substrates with production contamination.',
          'Ignoring the dispensing and curing process until late. Many issues come from open time, mixing or bead geometry, not chemistry.',
          'Bringing purchasing and the dispensing equipment supplier in too late.',
        ],
      },
    ],
    faq: [
      {
        q: 'Which adhesive is best for EV battery cell bonding?',
        a: 'There is no single best adhesive. Two-component polyurethanes are widely used because they combine good strength with flexibility, but epoxies, MMAs and silicones are all used depending on load, substrate, process and repair requirements.',
      },
      {
        q: 'Do structural adhesives replace welding and rivets in battery packs?',
        a: 'Sometimes, but often they are combined. Adhesives spread load, seal and join dissimilar materials, while mechanical fasteners give immediate strength and a defined failure mode. Many packs use both.',
      },
      {
        q: 'How long does it take to qualify a new adhesive for an EV battery?',
        a: 'For a new vehicle program it commonly takes from several months to well over a year, because material tests, process trials, ageing tests and pack-level validation all have to pass before production approval.',
      },
    ],
  },

  {
    slug: 'thermal-gap-fillers-vs-thermal-adhesives-ev-batteries',
    question: 'Should you use a thermal gap filler or a thermally conductive adhesive in an EV battery?',
    title: 'Thermal Gap Fillers vs Thermally Conductive Adhesives in EV Batteries',
    description:
      'When to use a thermal gap filler and when to use a thermally conductive adhesive in an EV battery pack, and how to compare them beyond W/m·K.',
    published: '2026-12-12',
    shortAnswer:
      'Use a gap filler when you mainly need to move heat across an uneven gap and want the cells or modules to stay removable. Use a thermally conductive adhesive when the same layer must also hold parts together structurally. Compare them on real thermal resistance at your bond-line thickness, density (weight), dispensing speed, electrical insulation and serviceability, not on thermal conductivity alone.',
    body: [
      { h2: 'What each material does' },
      {
        p: '<strong>Thermal gap fillers</strong> are dispensable pastes, usually silicone or polyurethane based and heavily filled with ceramic particles. They fill the uneven gap between cells or modules and a cooling plate and conduct heat, but they are not designed to carry structural load. Many cure to a soft solid; some stay paste-like.',
      },
      {
        p: '<strong>Thermally conductive adhesives</strong> are also filled with conductive particles but are built to bond. They transfer heat and fix the cells or modules in place, which can remove brackets or other fixings. In cell-to-pack designs they are often part of the structural concept.',
      },
      { h2: 'How to compare them' },
      {
        ul: [
          '<strong>Thermal resistance in the real joint:</strong> thermal conductivity (W/m·K) is only one input. Bond-line thickness and contact resistance at the interfaces matter just as much. Ask for data at your thickness, or test it.',
          '<strong>Density:</strong> highly filled materials are heavy. Several kilograms per pack is common, so a lower-density material can be a real weight and cost saving.',
          '<strong>Dispensing:</strong> high filler loads make materials abrasive and viscous. Check dispensing rate, pump wear, mixing and how the material flows when parts are pressed together.',
          '<strong>Compression force:</strong> the force needed to squeeze the material to the target gap can stress cells and fixtures.',
          '<strong>Electrical insulation:</strong> most are dielectric, but confirm dielectric strength and volume resistivity for your voltage level.',
          '<strong>Long-term behaviour:</strong> pump-out, cracking, drying or loss of contact after thermal cycling and vibration.',
          '<strong>Serviceability and recycling:</strong> gap fillers usually allow modules to be removed; structural thermal adhesives usually do not, unless a debond concept is designed in.',
        ],
      },
      { h2: 'Typical selection logic' },
      {
        ul: [
          'Module-based pack, serviceability required: gap filler between modules and cooling plate.',
          'Cell-to-pack design, pack structure relies on the bond: thermally conductive structural adhesive.',
          'Mixed designs: structural adhesive in load paths, gap filler where heat transfer is the only job.',
        ],
      },
    ],
    faq: [
      {
        q: 'What thermal conductivity do EV battery gap fillers have?',
        a: 'Commercial battery gap fillers are commonly offered from roughly 1.5 to about 4 W/m·K, with higher grades available. Higher is not automatically better, because density, viscosity and cost usually rise with it.',
      },
      {
        q: 'Silicone or polyurethane gap filler?',
        a: 'Silicone offers a wide temperature range and stable long-term behaviour but can raise concerns about silicone contamination in some plants. Polyurethane avoids silicone and can be lower cost, but its temperature range and ageing need to be checked for the application.',
      },
      {
        q: 'Can a thermally conductive adhesive be removed for repair?',
        a: 'Usually not easily. Some suppliers offer debond-on-demand or lower-strength grades to support repair and recycling, but this has to be designed in from the start.',
      },
    ],
  },

  {
    slug: 'adhesive-bonding-vs-mechanical-fastening-battery-packs',
    question: 'Is adhesive bonding or mechanical fastening better for EV battery packs?',
    title: 'Adhesive Bonding vs Mechanical Fastening in EV Battery Packs',
    description:
      'Pros and cons of adhesive bonding versus screws, rivets and welding in EV battery packs, including weight, sealing, crash, process and serviceability.',
    published: '2026-12-12',
    shortAnswer:
      'Neither is better in every case. Adhesive bonding spreads loads, seals, saves weight and joins dissimilar materials. Mechanical fastening gives immediate strength, easy inspection and easy disassembly. Most modern packs combine both: adhesives for area joints, sealing and thermal paths, fasteners where parts must be serviceable or need a defined, inspectable joint.',
    body: [
      { h2: 'Where adhesive bonding wins' },
      {
        ul: [
          '<strong>Load distribution:</strong> load is spread over the whole bond area instead of concentrated at points, which helps thin-walled aluminium and composite structures.',
          '<strong>Sealing in the same step:</strong> a bond line can also keep water and dust out.',
          '<strong>Dissimilar materials:</strong> aluminium to steel, metal to composite or plastic, with less galvanic corrosion risk because the adhesive separates the materials.',
          '<strong>Weight and part count:</strong> fewer brackets, screws and flanges.',
          '<strong>Stiffness and NVH:</strong> continuous joints increase stiffness and can damp vibration.',
        ],
      },
      { h2: 'Where mechanical fastening wins' },
      {
        ul: [
          '<strong>Immediate strength:</strong> no waiting for cure, so no fixtures or curing ovens in the line.',
          '<strong>Inspection:</strong> a screw torque or rivet head is easy to check; bond quality is harder to inspect non-destructively.',
          '<strong>Serviceability:</strong> modules and covers can be removed for repair, second life or recycling.',
          '<strong>Known behaviour:</strong> long design experience, predictable failure modes and simpler simulation.',
        ],
      },
      { h2: 'Questions that usually decide the concept' },
      {
        ul: [
          'Must cells or modules be replaceable during the vehicle life?',
          'What do the recycling and end-of-life plans need? Regulations such as the EU Battery Regulation are increasing focus on removability and recycling.',
          'Can the production line accept cure time, dispensing equipment and process monitoring?',
          'How will joint quality be checked in production?',
          'Where is the pack structurally loaded in a crash, and which joints carry that load?',
        ],
      },
    ],
    faq: [
      {
        q: 'Do bonded battery packs make repair impossible?',
        a: 'Not necessarily. Bonding concepts can be designed for repair, for example by bonding at module level instead of cell level, using lower-strength or debondable adhesives, or combining adhesives with removable fasteners.',
      },
      {
        q: 'What is hybrid joining?',
        a: 'Hybrid joining combines an adhesive with a mechanical joint, for example adhesive plus self-piercing rivets or flow-drill screws. The fastener gives handling strength and a defined joint; the adhesive adds stiffness, sealing and fatigue resistance.',
      },
    ],
  },

  {
    slug: 'adhesive-qualification-automotive-oem-tier-1',
    question: 'How does adhesive qualification with automotive OEMs and Tier-1s work?',
    title: 'How Adhesive Qualification with Automotive OEMs and Tier-1s Works',
    description:
      'The typical steps to get an adhesive, sealant or thermal material approved by an automotive OEM or Tier-1, from first sample to PPAP and series production.',
    published: '2026-12-12',
    shortAnswer:
      'A new adhesive usually goes through screening on coupons, material qualification against the OEM or Tier-1 specification, process trials on the real dispensing line, component and system validation (ageing, vibration, crash or abuse tests), and finally production part approval (often PPAP under IATF 16949). The material must also be listed in the customer\'s material systems such as IMDS. Expect months to more than a year, and plan the supply chain and technical support from the start.',
    body: [
      { h2: 'Typical stages' },
      {
        ul: [
          '<strong>1. Requirement and specification:</strong> the OEM or Tier-1 defines the material specification (mechanical, thermal, electrical, fire, ageing) and the process boundary conditions.',
          '<strong>2. Screening:</strong> a short list of candidate materials is tested on standard coupons, for example lap shear (ISO 4587) and peel tests, thermal conductivity and dielectric tests.',
          '<strong>3. Material qualification:</strong> full test programme against the specification, including ageing in heat, humidity, cycling and media such as coolant.',
          '<strong>4. Process trials:</strong> dispensing, mixing, open time, cure and handling on the customer\'s equipment and substrates.',
          '<strong>5. Component and system validation:</strong> parts or full packs go through vibration, thermal shock, abuse and, for batteries, safety tests such as thermal propagation.',
          '<strong>6. Production approval:</strong> PPAP or equivalent documentation, control plans, IMDS entry and agreed incoming inspection.',
          '<strong>7. Series supply:</strong> change control, batch traceability and local technical support.',
        ],
      },
      { h2: 'What suppliers often underestimate' },
      {
        ul: [
          '<strong>Timing:</strong> the material has to be in the right program at the right time. Late entry usually means waiting for the next platform.',
          '<strong>Who decides:</strong> engineering, validation, purchasing, quality and production all influence the decision. Winning only one of them is rarely enough.',
          '<strong>Local support:</strong> application engineering on site during trials and ramp-up is often decisive.',
          '<strong>Supply security:</strong> regional production, second sourcing and stable raw materials are part of the evaluation.',
          '<strong>Change control:</strong> once approved, even small formulation or plant changes can need re-approval.',
        ],
      },
      { h2: 'How to shorten the path' },
      {
        ul: [
          'Map the customer\'s current and upcoming platforms and who owns the specification.',
          'Bring complete data packages aligned to the customer\'s test methods, not only a generic datasheet.',
          'Involve the dispensing equipment supplier early.',
          'Agree clear test plans and decision gates with the customer before sampling.',
        ],
      },
    ],
    faq: [
      {
        q: 'What is PPAP for adhesives?',
        a: 'PPAP (Production Part Approval Process) is the AIAG framework, used under IATF 16949, to show that a supplier\'s production process consistently delivers material meeting the customer\'s requirements. For adhesives it typically includes material certificates, test results, process flow, control plan and a PPAP submission warrant.',
      },
      {
        q: 'Do material suppliers need IATF 16949 certification?',
        a: 'Many OEMs and Tier-1s expect it or a roadmap towards it for direct automotive supply, though requirements differ by customer and by whether the material goes into a safety-relevant application.',
      },
      {
        q: 'What is IMDS?',
        a: 'IMDS (International Material Data System) is the automotive industry\'s database for reporting the substances in materials and parts. Suppliers usually need to submit their material data before approval.',
      },
    ],
  },
]
