export type BioInst = { name: string; logo?: string }
export type BioParagraph = (string | BioInst)[]

export const PUBLICATION_SUBTOPICS = [
  { id: 'metal-organic-frameworks', label: 'Metal-Organic Frameworks' },
  { id: 'energy-storage', label: 'Energy Storage' },
  { id: 'electrocatalysis', label: 'Electrocatalysis' },
  { id: 'xray-crystallography', label: 'X-Ray Crystallography' },
  { id: 'review', label: 'Review' },
] as const

export type PublicationSubtopicId = (typeof PUBLICATION_SUBTOPICS)[number]['id']

export type Publication = {
  title: string
  authors: string
  venue: string
  year: number
  summary: string
  tags: string[]
  subtopics: PublicationSubtopicId[]
  links: { label: string; href: string }[]
  image?: string
  imageAlt?: string
  award?: string
}

export type EducationItem = {
  period: string
  school: string
  degree: string
  logo?: string
}

export type InternshipItem = {
  period: string
  org: string
  role: string
  logo?: string
}

export type ProfileLinkVariant = 'scholar' | 'github' | 'cv' | 'email' | 'twitter' | 'linkedin'

export type ProfileLink = {
  label: string
  href: string
  variant: ProfileLinkVariant
}

export const profile = {
  photo: '/profile_photo.jpeg',
  photoAlt: 'Nissar Hussain',
  name: 'Nissar Hussain',
  role: 'PhD Scholar at Indian Institute of Technology Indore',
  location: 'Jammu & Kashmir, India',
  email: 'nissar2945@gmail.com',
  bio: [
    [
      `Hello! I am Nissar Hussain, a PhD Scholar at `,
      { name: 'Indian Institute of Technology Indore', logo: '/logos/iit_indore.png' },
      `, associated with Dr. Shaikh M. Mobin's research group in the Discipline of Chemistry.`,
    ],
    [
      `My research focuses on metal-organic frameworks, X-ray crystallography, electrochemical energy storage, energy storage devices, and electrocatalysis. I am particularly interested in designing functional MOF-based materials for ammonium-ion supercapacitors, flexible electrodes, sustainable catalysis, and next-generation energy technologies.`,
    ],
    [
      `I have qualified GATE 2021 and the Rajiv Gandhi National Fellowship 2022. I previously served as a Junior Research Fellow at IIT Indore and completed my M.Sc. in Chemistry from IIT Indore.`,
    ],
  ] satisfies BioParagraph[],

  contactBlurb: `I am open to academic discussions, research collaborations, and opportunities related to MOFs, crystallography, energy storage, and electrocatalysis.`,
  links: [
    {
      label: 'Google Scholar',
      href: 'https://scholar.google.com/citations?user=yXMeFtYAAAAJ&hl=en',
      variant: 'scholar',
    },
    {
      label: 'CV',
      href: '/nissar_cv.pdf',
      variant: 'cv',
    },
    {
    label: 'Email',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=nissar2945@gmail.com',
    variant: 'email',
  },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nissar-hussain-282abb1a7/', variant: 'linkedin' },
  ] satisfies ProfileLink[],
}

/** Statement: sparse `**idea**` + `[[Paper]]` for abbreviations. */
export const heroFocus = {
  title: 'Current Research statement',
  headline: 'Crystal-Engineered Metal-Organic Frameworks for Sustainable Energy Storage and Electrocatalysis',
  intro: {
    preamble: 'My research revolves around one central question:',
    pipeline: 'How can rationally designed metal-organic frameworks enable faster, more stable, and more sustainable electrochemical energy technologies?',
    afterPipeline: `I approach this through four connected directions — **MOF design**, **structure-property understanding**, **electrochemical energy storage**, and **electrocatalytic conversion** — with emphasis on crystalline materials, interfacial chemistry, and high-performance devices.`,
  },
  paragraphs: [
    `**Metal-Organic Framework Design.** My work explores crystalline and redox-active MOFs as tunable platforms for charge storage and ion transport. [[Redox-Active 2D Layers MOF]] designs two-dimensional MOF layers as ion highways for fast and reversible ammonium-ion supercapacitors. [[Tuning Dimensionality and Linkage]] investigates how dimensionality and linkage engineering in MOFs influence electrochemical energy storage performance.`,
    `**Ammonium-Ion and Flexible Energy Storage.** I develop MOF-based electrode architectures for emerging aqueous and flexible energy-storage devices. [[Tailored Co-MOF/MXene]] integrates oxygen-rich Co-MOFs with MXene nanofibers for high-performance ammonium-ion supercapacitors, while [[Free-standing MOFs on Graphene Nanofibers]] and [[In Situ Growth on Carbon Nanofibers]] focus on free-standing electrode designs for flexible hybrid supercapacitors.`,
    `**Electrocatalysis and MOF-Derived Materials.** MOFs also provide versatile precursors and active platforms for sustainable electrocatalysis. [[Expedited Electrochemical Activation of Cobalt MOFs]] studies undercoordination chemistry for robust bifunctional oxygen evolution, and [[Single-Atom Catalysts from MOFs]] summarizes recent advances in MOF-derived single-atom catalysts for sustainable electrocatalysis.`,
    `**Structure, Interfaces, and Device Performance.** Across these works, I focus on connecting crystal structure, interfacial chemistry, and electrochemical behaviour. This includes MOF-derived phosphide heterostructures, Cu-MOF-based hierarchical electrodes, graphdiyne/MOF heterostructures, and MOF-enhanced triboelectric nanogenerators for sustainable power generation.`,
  ],
}

export const education: EducationItem[] = [
  {
    period: '2022 – Present',
    school: 'Indian Institute of Technology Indore',
    degree: 'PhD Scholar, Chemistry',
    logo: '/logos/iit_indore.png',
  },
  {
    period: '2018 – 2020',
    school: 'Indian Institute of Technology Indore',
    degree: 'M.Sc. Chemistry',
    logo: '/logos/iit_indore.png',
  },
  {
    period: '2018',
    school: 'University of Jammu',
    degree: 'B.Sc.',
    logo: '/logos/university_of_jammu.png',
  },
]

export const internships: InternshipItem[] = [
  {
    period: '2021',
    org: 'Indian Institute of Technology Indore',
    role: 'Junior Research Fellow — Dr. Shaikh M. Mobin Research Group',
    logo: '/logos/iit_indore.png',
  },
  {
    period: '2021',
    org: 'GATE',
    role: 'GATE Qualified',
    logo: '/logos/gate_2021.png',
  },
  {
    period: '2022',
    org: 'Rajiv Gandhi National Fellowship',
    role: 'Fellowship Qualified',
    logo: '/logos/rgu.jpg',
  },
]

export const serviceAndTalk = {
  talks: [
    '2025: Institute Best Research Paper Award 2026.',
    '2024–2026: Research contributions in MOF-based ammonium-ion energy storage, supercapacitors, and electrocatalysis.',
    '2025: Invited talk at IIT Indore.',
  ],
reviewing: [
  'Conference reviewer: International Conference on Advanced Materials and Energy Storage, 2025.',
  'Conference reviewer: Symposium on Metal–Organic Frameworks and Electrocatalysis, 2024.',
  'Journal reviewer: Journal of Materials Chemistry A.',
  'Journal reviewer: ACS Applied Energy Materials.',
  'Journal reviewer: Energy Storage Materials.',
],
}

const scholarLink = 'https://scholar.google.com/citations?user=yXMeFtYAAAAJ&hl=en'
const paperSearch = (title: string) => `https://scholar.google.com/scholar?q=${encodeURIComponent(title)}`

const publicationSourceRaw: Omit<Publication, 'subtopics'>[] = [
  // ── 2026 ──────────────────────────────────────────────────────────────────
  {
    title: 'Redox-Active 2D Layers Metal–Organic Framework as Ion Highways toward Fast and Reversible Ammonium-Ion Supercapacitors',
    authors: 'N Hussain, A Husain, SM Mobin',
    venue: 'ACS Materials Letters 8 (5), 1405–1412',
    year: 2026,
    summary:
      ' Demonstrates redox-active two-dimensional MOF layers as ion-transport highways for fast and reversible ammonium-ion supercapacitor operation.',
    tags: ['2D MOFs', 'Ammonium-Ion Storage', 'Supercapacitors'],
    links: [
      { label: 'Paper', href: 'https://pubs.acs.org/doi/10.1021/acsmaterialslett.6c00048' },
      { label: 'Scholar', href: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=yXMeFtYAAAAJ&sortby=pubdate&citation_for_view=yXMeFtYAAAAJ:Se3iqnhoufwC' },
    ],
    image: '/projects/redox-active-2d-mof-2026.jpeg',
    imageAlt: 'Redox-active 2D MOF for ammonium-ion supercapacitors',
    award: 'Cited by 1',
  },
  {
    title: 'Fundamentals and mechanistic insights for ammonium-ion energy storage: spotlight on metal–organic frameworks',
    authors: 'N Hussain, A Husain, NN Mate, SM Mobin',
    venue: 'Materials Horizons',
    year: 2026,
    summary:
      ' Reviews fundamental mechanisms and materials-level insights for ammonium-ion energy storage with a focused spotlight on MOF-based systems.',
    tags: ['Review', 'Ammonium-Ion Storage', 'MOFs'],
    links: [
      { label: 'Paper', href: 'https://pubs.rsc.org/mh/article/doi/10.1039/d6mh00823b/1228152/Fundamentals-and-mechanistic-insights-for-ammonium' },
      { label: 'Scholar', href: 'https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&q=Fundamentals+and+mechanistic+insights+for+ammonium-ion+energy+storage%3A+spotlight+on+metal%E2%80%93organic+frameworks&btnG=' },
    ],
    image: '/projects/ammonium-ion-review-2026.png',
    imageAlt: 'MOF-based ammonium-ion energy storage review',
  },
  {
    title: 'Tuning dimensionality and linkage in metal–organic frameworks for enhanced electrochemical energy storage',
    authors: 'A Husain*, N Hussain*, SM Mobin',
    venue: 'Journal of Materials Chemistry A',
    year: 2026,
    summary:
      ' Shows how dimensionality and linker-level design choices in MOFs can be tuned to improve electrochemical energy-storage behaviour.',
    tags: ['MOF Design', 'Dimensionality', 'Energy Storage'],
    links: [
      { label: 'Paper', href: 'https://pubs.rsc.org/ta/article/14/14/8351/916365/Tuning-dimensionality-and-linkage-in-metal-organic' },
      { label: 'Scholar', href: 'https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&q=Tuning+dimensionality+and+linkage+in+metal%E2%80%93organic+frameworks+for+enhanced+electrochemical+energy+storage&btnG=' },
    ],
    image: '/projects/mof-dimensionality-2026.png',
    imageAlt: 'Dimensionality and linkage tuning in MOFs',
    award: 'Cited by 2',
  },
  {
    title: 'Crystal-Engineered MOFs and Interfacial Chemistry for Next-Generation Ammonium-Ion Sustainable Energy Storage Devices',
    authors: 'N Hussain, SM Mobin',
    venue: 'Research work / manuscript',
    year: 2026,
    summary:
      ' Investigates crystal-engineered MOFs and interfacial chemistry for next-generation ammonium-ion sustainable energy-storage devices.',
    tags: ['Crystal Engineering', 'Interfacial Chemistry', 'Ammonium-Ion Devices'],
    links: [
      { label: 'Paper', href: 'https://pure-oai.bham.ac.uk/ws/portalfiles/portal/280248667/Abstract_BU_2025.pdf' },
      { label: 'Scholar', href: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=yXMeFtYAAAAJ&sortby=pubdate&citation_for_view=yXMeFtYAAAAJ:_FxGoFyzp5QC' },
    ],
    image: '/projects/crystal-engineered-mofs-2026.png',
    imageAlt: 'Crystal-engineered MOFs for ammonium-ion energy storage',
  },
  // ── 2025 ──────────────────────────────────────────────────────────────────
  {
    title: 'Expedited Electrochemical Activation of Cobalt Metal–Organic Frameworks via Undercoordination Chemistry for Robust Bifunctional Electrocatalytic Oxygen Evolution Reaction and …',
    authors: 'N Hussain, SM Mobin',
    venue: 'Chemistry of Materials 37 (20), 8302–8312',
    year: 2025,
    summary:
      ' Uses undercoordination chemistry to accelerate electrochemical activation of cobalt MOFs for robust bifunctional oxygen evolution electrocatalysis.',
    tags: ['Cobalt MOFs', 'OER', 'Electrocatalysis'],
    links: [
      { label: 'Paper', href: 'https://pubs.acs.org/doi/full/10.1021/acs.chemmater.5c01805' },
      { label: 'Scholar', href: 'https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&q=Expedited+Electrochemical+Activation+of+Cobalt+Metal%E2%80%93Organic+Frameworks+via+Undercoordination+Chemistry+for+Robust+Bifunctional+Electrocatalytic+Oxygen+Evolution+Reaction+and&btnG=' },
    ],
    image: '/projects/cobalt-mof-oer-2025.gif',
    imageAlt: 'Cobalt MOF for electrocatalytic oxygen evolution reaction',
    award: 'Cited by 5',
  },
  {
    title: 'Unraveling the recent advancement of single-atom catalysts derived from metal–organic frameworks for sustainable electrocatalysis',
    authors: 'N Hussain, P Parsai, A Husain, SM Mobin',
    venue: 'ACS Sustainable Chemistry & Engineering 13 (24), 8829–8852',
    year: 2025,
    summary:
      ' Summarizes recent advances in MOF-derived single-atom catalysts and their role in sustainable electrocatalytic conversion.',
    tags: ['Single-Atom Catalysts', 'MOF-Derived Materials', 'Sustainable Electrocatalysis'],
    links: [
      { label: 'Paper', href: 'https://pubs.acs.org/doi/full/10.1021/acssuschemeng.5c01382' },
      { label: 'Scholar', href: 'https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&q=Unraveling+the+recent+advancement+of+single-atom+catalysts+derived+from+metal%E2%80%93organic+frameworks+for+sustainable+electrocatalysis&btnG=' },
    ],
    image: '/projects/single-atom-mof-2025.gif',
    imageAlt: 'MOF-derived single-atom catalysts for electrocatalysis',
    award: 'Cited by 13',
  },
  {
    title: 'Tailored design of an oxygen-rich stable Co-MOF integrated with MXene nanofibers as an advanced heterostructure for high-performance ammonium-ion supercapacitors',
    authors: 'N Hussain, SM Mobin',
    venue: 'Chemical Science 16 (19), 8460–8469',
    year: 2025,
    summary:
      ' Designs an oxygen-rich Co-MOF/MXene nanofiber heterostructure for high-performance ammonium-ion supercapacitors.',
    tags: ['Co-MOF', 'MXene', 'Ammonium-Ion Supercapacitors'],
     links: [
      { label: 'Paper', href: 'https://pubs.rsc.org/sc/article/16/19/8460/909823/Tailored-design-of-an-oxygen-rich-stable-Co-MOF' },
      { label: 'Scholar', href: 'https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&q=Tailored+design+of+an+oxygen-rich+stable+Co-MOF+integrated+with+MXene+nanofibers+as+an+advanced+heterostructure+for+high-performance+ammonium-ion+supercapacitors&btnG=' },
    ],
    image: '/projects/co-mof-mxene-2025.png',
    imageAlt: 'Co-MOF and MXene nanofiber heterostructure',
    award: 'Cited by 19',
  },
  // ── 2024 ──────────────────────────────────────────────────────────────────
  {
    title: 'Development of new amine-functionalized metal-organic framework for enhanced triboelectrification using first-principle theory of nanogenerator',
    authors: 'Z Abbas, APS Prasanna, M Anithkumar, TS Bincy, N Hussain, SJ Kim, ...',
    venue: 'Nano Energy 132, 110344',
    year: 2024,
    summary:
      ' Develops an amine-functionalized MOF and connects first-principles insights with enhanced triboelectrification in nanogenerator systems.',
    tags: ['Amine-Functionalized MOF', 'Triboelectrification', 'Nanogenerator'],
       links: [
      { label: 'Paper', href: 'https://www.sciencedirect.com/science/article/pii/S2211285524010966?__cf_chl_f_tk=f7k2fqunpEB6WGaWioP31y7JjCZNbJz7Z3c3F9cm8cM-1782984236-1.0.1.1-sdtUWPVdahTWmaBH8LBT0Y9UexzcQJpF8ovFA5hpoLU' },
      { label: 'Scholar', href: 'https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&q=Development+of+new+amine-functionalized+metal-organic+framework+for+enhanced+triboelectrification+using+first-principle+theory+of+nanogenerator&btnG=' },
    ],
    image: '/projects/amine-mof-nanogenerator-2024.jpg',
    imageAlt: 'Amine-functionalized MOF for triboelectrification',
    award: 'Cited by 18',
  },
  {
    title: 'Free-standing metal–organic frameworks on electrospun core–shell graphene nanofibers for flexible hybrid supercapacitors',
    authors: 'N Hussain, Z Abbas, K Nabeela, SM Mobin',
    venue: 'Journal of Materials Chemistry A 12 (28), 17642–17650',
    year: 2024,
    summary:
      ' Builds free-standing MOF electrodes on electrospun core-shell graphene nanofibers for flexible hybrid supercapacitor applications.',
    tags: ['Free-Standing Electrode', 'Graphene Nanofibers', 'Flexible Supercapacitors'],
    links: [
      { label: 'Paper', href: 'https://pubs.rsc.org/ta/article/12/28/17642/873598/Free-standing-metal-organic-frameworks-on' },
      { label: 'Scholar', href: 'https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&q=Free-standing+metal%E2%80%93organic+frameworks+on+electrospun+core%E2%80%93shell+graphene+nanofibers+for+flexible+hybrid+supercapacitors&btnG=' },
    ],
    image: '/projects/graphene-nanofiber-mof-2024.png',
    imageAlt: 'Free-standing MOF on graphene nanofibers',
    award: 'Cited by 19',
  },
  {
    title: 'Crumpled fibrous graphdiyne network decorated metal–organic framework: a promising heterostructure for improved energy storage performance',
    authors: 'Z Abbas, N Hussain, SM Mobin',
    venue: 'Journal of Materials Chemistry A 12 (31), 20170–20178',
    year: 2024,
    summary:
      ' Introduces a graphdiyne-network-decorated MOF heterostructure to improve energy-storage performance through interfacial structural design.',
    tags: ['Graphdiyne', 'MOF Heterostructure', 'Energy Storage'],
    links: [
      { label: 'Paper', href: 'https://pubs.rsc.org/ta/article/12/31/20170/873477/Crumpled-fibrous-graphdiyne-network-decorated' },
      { label: 'Scholar', href: 'https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&q=Crumpled+fibrous+graphdiyne+network+decorated+metal%E2%80%93organic+framework%3A+a+promising+heterostructure+for+improved+energy+storage+performance&btnG=' },
    ],
    image: '/projects/graphdiyne-mof-2024.png',
    imageAlt: 'Graphdiyne network decorated MOF heterostructure',
    award: 'Cited by 12',
  },
  {
    title: 'In situ growth of a redox-active metal–organic framework on electrospun carbon nanofibers as a free-standing electrode for flexible energy storage devices',
    authors: 'Z Abbas, N Hussain, S Kumar, SM Mobin',
    venue: 'Nanoscale 16 (2), 868–878',
    year: 2024,
    summary:
      ' Demonstrates in situ growth of a redox-active MOF on electrospun carbon nanofibers to create free-standing flexible energy-storage electrodes.',
    tags: ['Redox-Active MOF', 'Carbon Nanofibers', 'Flexible Devices'],
    links: [
      { label: 'Paper', href: 'https://pubs.rsc.org/nr/article/16/2/868/818547/In-situ-growth-of-a-redox-active-metal-organic' },
      { label: 'Scholar', href: 'https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&q=In+situ+growth+of+a+redox-active+metal%E2%80%93organic+framework+on+electrospun+carbon+nanofibers+as+a+free-standing+electrode+for+flexible+energy+storage+devices&btnG=' },
    ],
    image: '/projects/carbon-nanofiber-mof-2024.png',
    imageAlt: 'Redox-active MOF on carbon nanofibers',
    award: 'Cited by 19',
  },
  // ── 2023 ──────────────────────────────────────────────────────────────────
  {
    title: 'Phosphorization Engineering on a MOF-Derived Metal Phosphide Heterostructure (Cu/Cu3P@NC) as an Electrode for Enhanced Supercapacitor Performance',
    authors: 'N Hussain, Z Abbas, SN Ansari, G Kedarnath, SM Mobin',
    venue: 'Inorganic Chemistry 62 (42), 17083–17092',
    year: 2023,
    summary:
      ' Uses phosphorization engineering to create a MOF-derived Cu/Cu3P@NC heterostructure electrode with enhanced supercapacitor performance.',
    tags: ['MOF-Derived Phosphide', 'Cu/Cu3P@NC', 'Supercapacitors'],
    links: [
      { label: 'Paper', href: 'https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&q=Phosphorization+Engineering+on+a+MOF-Derived+Metal+Phosphide+Heterostructure+%28Cu%2FCu3P%40NC%29+as+an+Electrode+for+Enhanced+Supercapacitor+Performance&btnG=' },
      { label: 'Scholar', href: 'https://pubs.acs.org/doi/full/10.1021/acs.inorgchem.3c01440' },
    ],
    image: '/projects/phosphide-mof-2023.gif',
    imageAlt: 'MOF-derived metal phosphide heterostructure',
    award: 'Cited by 37',
  },
  {
    title: 'Insights on Effect of Different Electrolytes on Electrochemical Performance of CoNi Nanoflower‐Based Supercapacitors',
    authors: 'N Choudhary, N Hussain, SM Mobin',
    venue: 'Energy Technology 11 (10), 2300521',
    year: 2023,
    summary:
      ' Compares electrolyte effects on CoNi nanoflower-based supercapacitors to clarify electrolyte-dependent electrochemical performance.',
    tags: ['CoNi Nanoflowers', 'Electrolytes', 'Supercapacitors'],
    links: [
      { label: 'Paper', href: 'https://onlinelibrary.wiley.com/doi/full/10.1002/ente.202300521' },
      { label: 'Scholar', href: 'https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&q=Insights+on+Effect+of+Different+Electrolytes+on+Electrochemical+Performance+of+CoNi+Nanoflower%E2%80%90Based+Supercapacitors&btnG=' },
    ],
    image: '/projects/coni-nanoflower-2023.png',
    imageAlt: 'CoNi nanoflower-based supercapacitor material',
    award: 'Cited by 6',
  },
  {
    title: 'Cu-Metal Organic Framework Derived Multilevel Hierarchy (Cu/CuxO@NC) as a Bifunctional Electrode for High-Performance Supercapacitors and Oxygen …',
    authors: 'Z Abbas, N Hussain, I Ahmed, SM Mobin',
    venue: 'Inorganic Chemistry 62 (23), 8835–8845',
    year: 2023,
    summary:
      ' Develops a Cu-MOF-derived multilevel hierarchical electrode for high-performance supercapacitors and oxygen electrocatalytic applications.',
    tags: ['Cu-MOF', 'Hierarchical Electrode', 'Bifunctional Electrode'],
    links: [
      { label: 'Paper', href: 'https://pubs.acs.org/doi/full/10.1021/acs.inorgchem.3c00308' },
      { label: 'Scholar', href: 'https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&q=Cu-Metal+Organic+Framework+Derived+Multilevel+Hierarchy+%28Cu%2FCuxO%40NC%29+as+a+Bifunctional+Electrode+for+High-Performance+Supercapacitors+and+Oxygen&btnG=' },
    ],
    image: '/projects/cu-mof-2023.gif',
    imageAlt: 'Cu-MOF-derived bifunctional electrode',
    award: 'Cited by 51',
  },
  {
    title: 'Triboelectric nanogenerators enhanced by a metal–organic framework for sustainable power generation and air mouse technology',
    authors: 'Z Abbas, M Anithkumar, APS Prasanna, N Hussain, SJ Kim, SM Mobin',
    venue: 'Journal of Materials Chemistry A 11 (48), 26531–26542',
    year: 2023,
    summary:
      ' Integrates MOFs into triboelectric nanogenerators for sustainable power generation and air-mouse technology applications.',
    tags: ['Triboelectric Nanogenerator', 'Sustainable Power', 'MOFs'],
    links: [
      { label: 'Paper', href: 'https://pubs.rsc.org/ta/article/11/48/26531/831876/Triboelectric-nanogenerators-enhanced-by-a-metal' },
      { label: 'Scholar', href: 'https://scholar.google.com/scholar?hl=en&as_sdt=0%2C5&q=%27Triboelectric+nanogenerators+enhanced+by+a+metal%E2%80%93organic+framework+for+sustainable+power+gener&btnG=' },
    ],
    image: '/projects/triboelectric-mof-2023.png',
    imageAlt: 'MOF-enhanced triboelectric nanogenerator',
    award: 'Cited by 38',
  },
]

const publicationSubtopicsByTitle: Record<string, PublicationSubtopicId[]> = {
  'Redox-Active 2D Layers Metal–Organic Framework as Ion Highways toward Fast and Reversible Ammonium-Ion Supercapacitors': ['metal-organic-frameworks', 'energy-storage'],
  'Fundamentals and mechanistic insights for ammonium-ion energy storage: spotlight on metal–organic frameworks': ['review', 'energy-storage', 'metal-organic-frameworks'],
  'Tuning dimensionality and linkage in metal–organic frameworks for enhanced electrochemical energy storage': ['metal-organic-frameworks', 'energy-storage'],
  'Crystal-Engineered MOFs and Interfacial Chemistry for Next-Generation Ammonium-Ion Sustainable Energy Storage Devices': ['metal-organic-frameworks', 'energy-storage', 'xray-crystallography'],
  'Expedited Electrochemical Activation of Cobalt Metal–Organic Frameworks via Undercoordination Chemistry for Robust Bifunctional Electrocatalytic Oxygen Evolution Reaction and …': ['metal-organic-frameworks', 'electrocatalysis'],
  'Unraveling the recent advancement of single-atom catalysts derived from metal–organic frameworks for sustainable electrocatalysis': ['review', 'metal-organic-frameworks', 'electrocatalysis'],
  'Tailored design of an oxygen-rich stable Co-MOF integrated with MXene nanofibers as an advanced heterostructure for high-performance ammonium-ion supercapacitors': ['metal-organic-frameworks', 'energy-storage'],
  'Development of new amine-functionalized metal-organic framework for enhanced triboelectrification using first-principle theory of nanogenerator': ['metal-organic-frameworks', 'energy-storage'],
  'Free-standing metal–organic frameworks on electrospun core–shell graphene nanofibers for flexible hybrid supercapacitors': ['metal-organic-frameworks', 'energy-storage'],
  'Crumpled fibrous graphdiyne network decorated metal–organic framework: a promising heterostructure for improved energy storage performance': ['metal-organic-frameworks', 'energy-storage'],
  'In situ growth of a redox-active metal–organic framework on electrospun carbon nanofibers as a free-standing electrode for flexible energy storage devices': ['metal-organic-frameworks', 'energy-storage'],
  'Phosphorization Engineering on a MOF-Derived Metal Phosphide Heterostructure (Cu/Cu3P@NC) as an Electrode for Enhanced Supercapacitor Performance': ['metal-organic-frameworks', 'energy-storage'],
  'Insights on Effect of Different Electrolytes on Electrochemical Performance of CoNi Nanoflower‐Based Supercapacitors': ['energy-storage'],
  'Cu-Metal Organic Framework Derived Multilevel Hierarchy (Cu/CuxO@NC) as a Bifunctional Electrode for High-Performance Supercapacitors and Oxygen …': ['metal-organic-frameworks', 'energy-storage', 'electrocatalysis'],
  'Triboelectric nanogenerators enhanced by a metal–organic framework for sustainable power generation and air mouse technology': ['metal-organic-frameworks', 'energy-storage'],
}

const publicationSource: Publication[] = publicationSourceRaw.map((p) => {
  const subtopics = publicationSubtopicsByTitle[p.title]
  if (!subtopics?.length) throw new Error(`Missing publication subtopics: ${p.title}`)
  return { ...p, subtopics }
})

export const allPublications: Publication[] = [...publicationSource].sort((a, b) => {
  if (b.year !== a.year) return b.year - a.year
  return a.title.localeCompare(b.title)
})

/** Selected Work section — Nissar Hussain's papers */
const SELECTED_WORK_TITLES = [
  'Redox-Active 2D Layers Metal–Organic Framework as Ion Highways toward Fast and Reversible Ammonium-Ion Supercapacitors',
  'Fundamentals and mechanistic insights for ammonium-ion energy storage: spotlight on metal–organic frameworks',
  'Tuning dimensionality and linkage in metal–organic frameworks for enhanced electrochemical energy storage',
  'Expedited Electrochemical Activation of Cobalt Metal–Organic Frameworks via Undercoordination Chemistry for Robust Bifunctional Electrocatalytic Oxygen Evolution Reaction and …',
  'Unraveling the recent advancement of single-atom catalysts derived from metal–organic frameworks for sustainable electrocatalysis',
  'Tailored design of an oxygen-rich stable Co-MOF integrated with MXene nanofibers as an advanced heterostructure for high-performance ammonium-ion supercapacitors',
  'Free-standing metal–organic frameworks on electrospun core–shell graphene nanofibers for flexible hybrid supercapacitors',
  'Phosphorization Engineering on a MOF-Derived Metal Phosphide Heterostructure (Cu/Cu3P@NC) as an Electrode for Enhanced Supercapacitor Performance',
] as const

export const selectedPublications: Publication[] = SELECTED_WORK_TITLES.map((title) => {
  const found = publicationSource.find((p) => p.title === title)
  if (!found) throw new Error(`Missing publication for selected work: ${title}`)
  return found
})

export type NewsItem = {
  date: string
  venue?: string
  text: string
}

export const news: NewsItem[] = [
  { date: '2026.05', venue: 'ACS Materials Letters', text: 'Published work on redox-active 2D layered MOFs for fast and reversible ammonium-ion supercapacitors.' },
  { date: '2026.04', venue: 'Materials Horizons', text: 'Published review on fundamentals and mechanistic insights for ammonium-ion energy storage with MOFs.' },
  { date: '2026.03', venue: 'Journal of Materials Chemistry A', text: 'Published work on tuning dimensionality and linkage in MOFs for enhanced electrochemical energy storage.' },
  { date: '2025.10', venue: 'Chemistry of Materials', text: 'Published work on electrochemical activation of cobalt MOFs via undercoordination chemistry for robust oxygen evolution reaction.' },
  { date: '2025.06', venue: 'ACS Sustainable Chemistry & Engineering', text: 'Published review on MOF-derived single-atom catalysts for sustainable electrocatalysis.' },
  { date: '2025.05', venue: 'Chemical Science', text: 'Published work on oxygen-rich Co-MOF/MXene nanofiber heterostructures for ammonium-ion supercapacitors.' },
  { date: '2024.08', venue: 'Journal of Materials Chemistry A', text: 'Published graphdiyne/MOF heterostructure work for improved energy-storage performance.' },
  { date: '2024.07', venue: 'Journal of Materials Chemistry A', text: 'Published free-standing MOFs on electrospun graphene nanofibers for flexible hybrid supercapacitors.' },
  { date: '2023.10', venue: 'Inorganic Chemistry', text: 'Published MOF-derived metal phosphide heterostructure electrode for enhanced supercapacitor performance.' },
]
