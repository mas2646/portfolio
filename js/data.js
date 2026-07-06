// Miguel Angel Santivañez López — Portfolio data
// Category codes follow the author's own filing system:
// U = Urbanism, A = Architecture, L = Landscape, R = Research

const CATEGORY_LABELS = {
  U: "Urbanism",
  A: "Architecture",
  L: "Landscape",
  R: "Research"
};

const PROJECTS = [
  {
    slug: "eixo-atlantico-school-bridge",
    title: "Eixo Atlántico School Bridge",
    category: "A",
    year: "2019",
    location: "Valença do Minho, Portugal",
    program: "Projects 6 — ETSAM, Madrid",
    role: "Personal project, academic",
    credits: "Advised by Prof. Ginés Garrido",
    cover: "images/eixo-1.jpg",
    images: ["images/eixo-1.jpg", "images/eixo-2.jpg", "images/eixo-3.jpg"],
    summary: "A border intervention on the Miño Interborder Plan, contrasting the mass of a historic fortress with a light steel bridge that carries a school.",
    description: [
      "This border intervention for the Miño Interborder Plan creates a strategic turning point in the international border between Spain and Portugal, constructing a bridge at a historically significant crossing of the Miño river.",
      "The project also negotiates a transition between the existing fortress facing the river and the new bridge. Material and spatial logics contrast the massiveness of the fortress with the lightness of the bridge, so that every choice — from siting to materials — reads as a rigorous, conscious arrangement.",
      "It is a multi-scalar project: at the macro scale it engages the Eixo Atlántico railway line, while at ground level it incorporates a sculpture workshop, a school, and exhibition spaces, forming a seamless transition between fortress and river."
    ]
  },
  {
    slug: "nursery-reef",
    title: "Nursery Reef",
    category: "A",
    year: "2025",
    location: "Brooklyn, New York, USA",
    program: "Seed Bombs: Technologies in Ecological Design",
    role: "Pair project, academic",
    credits: "With Xire Sangpei · Prof. Emily Bauer-Cieslikiewicz",
    cover: "images/reef-1.jpg",
    images: ["images/reef-1.jpg", "images/reef-2.jpg", "images/reef-3.jpg"],
    summary: "A floating micro-habitat of recyclable plywood and cork, regenerating biodiversity above and below the waterline in Bushwick Inlet Park.",
    description: [
      "Nursery Reef is a floating micro-habitat designed to regenerate biodiversity in Bushwick Inlet Park. Conceived as a small estuarine system, it supports life both above and, most critically, below the waterline — sheltering juvenile fish, marine species, and rooted vegetation.",
      "Built from recyclable plywood and recycled cork, the structure combines durability with gradual biodegradation. As materials weather and soften, they reintegrate into the ecosystem, reinforcing a circular life cycle.",
      "The project is modular and scalable: individual units can operate alone or aggregate into a larger network across different zones of the inlet, developed in dialogue with Friends of Bushwick Inlet Park in response to development pressure along the waterfront."
    ]
  },
  {
    slug: "residencia-resiliente",
    title: "Residencia Resiliente",
    category: "A",
    year: "2023",
    location: "Ilo, Moquegua, Peru",
    program: "First Award, CONSTRUYE PARA CRECER XI Contest",
    role: "Collective project, contest",
    credits: "FONDO MI VIVIENDA — Peruvian Ministry of Housing · Team: Miguel Santiváñez Pimentel, Marcos Rafael, Scolli Huaranga, Mario de los Santos, Diego Vivas, Miguel Angel Santiváñez López, with engineer Silvia López",
    cover: "images/resiliente-1.jpg",
    images: ["images/resiliente-1.jpg", "images/resiliente-2.jpg", "images/resiliente-3.jpg", "images/resiliente-4.jpg"],
    summary: "A social housing neighborhood built around the Boulevard of Cares — a shared spine of gardens and commerce that lets residents self-manage and grow their homes over time.",
    description: [
      "This social housing proposal articulates a neighbourhood model meant to serve as the physical setting for resilient communities, in a moment defined by ongoing crises and fast-changing technology.",
      "Family life extends into the complex's public spaces, forming the basis for everyday self-management and for the Boulevard of Cares — a central common space with gardens that extends the shared and commercial areas of the complex. Designed for Moquegua, the model can be adapted elsewhere in Peru with variation.",
      "Single-family homes, flats, and duplexes cater to the diversity of Peruvian families, with green roofs at intermediate heights giving the upper units a human scale. Conventional construction systems allow guided self-construction and future growth toward double-height interiors, while water reuse and solar and wind power support long-term sustainability."
    ]
  },
  {
    slug: "fair-promenade-regeneration",
    title: "Fair Promenade Regeneration",
    category: "L",
    year: "2022–2023",
    location: "Chumbao Riverbank, Andahuaylas, Peru",
    program: "\u201CCiudades de Río\u201D publication — Lab-Pahiru workshop on hydric landscapes",
    role: "Collective project, research",
    credits: "Led by Prof. Wiley Ludeña & Prof. Luis Rodríguez · with architects Anabel Velarde, Diego Vivas, Mario de los Santos · renders by Claudia Calenzani",
    cover: "images/fair-1.jpg",
    images: ["images/fair-1.jpg", "images/fair-2.jpg", "images/fair-3.jpg", "images/fair-4.jpg"],
    summary: "Turning the site of Andahuaylas' weekly regional fair into a permanent linear public space along the Chumbao River, sheltered by a single covering roof.",
    description: [
      "Andahuaylas hosts the largest regional fair in Peru's south, a weekly gathering that defines local identity. Developed through Lab-Pahiru's workshop on hydric landscapes, this project reimagines the fair's heart as a linear public space along the Chumbao River — consolidating multifunctional pavements for itinerant commerce, recreation, and community gathering.",
      "Climatic comfort is established through a tree canopy that recovers the historic weeping willows along the riverbed, alongside a large covering roof for rain protection. Multifunctional pavements let vendors, artists, and recreational users occupy the space flexibly, alternating paved and vegetated surfaces to renaturalize the boundary between fair and river.",
      "The design responds to three temporal scenarios — weekday leisure, the Sunday Fair, and the Pukllay Carnival — treating the river not as backdrop but as an active component of public life, showing how ecological restoration and economic vitality can advance together."
    ]
  },
  {
    slug: "landscapes-of-apprehension-and-resilience",
    title: "Landscapes of Apprehension and Resilience",
    category: "L",
    year: "2020–2021",
    location: "Rimac-Huaycoloro Riverbank, Lurigancho, Lima, Peru",
    program: "PUCP degree thesis",
    role: "Personal project, academic",
    credits: "Advised by Prof. Luis Rodríguez Rivero",
    cover: "images/landscapes-1.jpg",
    images: ["images/landscapes-1.jpg", "images/landscapes-2.jpg", "images/landscapes-3.jpg", "images/landscapes-4.jpg"],
    summary: "An infrastructural park that reframes a flood-risk riverbank in Lima's periphery as a pedagogical system — a border of regeneration between city and river.",
    description: [
      "The climate crisis forces a rethink of cities whose natural systems have become risk spaces. The Rimac river in Lurigancho, at Lima's periphery, is environmentally and socially unsustainable — hydrologically vulnerable to floods, disconnected from the city it fragments, and ecologically degrading. When the river exists in the citizen's imagination solely as a risk, can it be reconciled with the city instead, understood as a system for learning?",
      "Landscapes of Apprehension and Resilience is an experimental proposal for public space and landscape architecture that relates the urban-natural border to its inhabitants through an ecological dimension of learning. The rehabilitation of the riverbank — currently risky and unknown — proposes an infrastructural park with a pedagogical approach that treats ecosystem values as benefits.",
      "Mitigation, articulation, and regeneration strategies turn the river into a space of opportunity and green infrastructure, exposing natural logics safely and sensitively so residents can finally live in balance with their environment."
    ]
  },
  {
    slug: "urban-dimension-of-venezuelan-migration",
    title: "Urban Dimension of Venezuelan Migration in Lima",
    category: "R",
    year: "2022–2025",
    location: "Lima Metropolitana, Lima, Peru",
    program: "Research project with CIES & CAP-PUCP",
    role: "Collective project, research",
    credits: "CONURB-PUCP with sociologist Omar Pereyra · lawyers Andrés Devoto & Erick Lau · with Soc. students Maria Portal & Lucía Villegas",
    cover: "images/migration-1.jpg",
    images: ["images/migration-1.jpg", "images/migration-2.jpg", "images/migration-3.jpg", "images/migration-4.jpg"],
    summary: "Forty-plus interviews trace how Venezuelan migrants' residential paths and social networks shape — and are shaped by — urban segregation in Lima.",
    description: [
      "Since 2022, the CONURB-PUCP research team has investigated how Venezuelan migrants' residential paths and social networks shape urban segregation in Lima. Funded by the Economic and Social Research Consortium (CIES) with GIZ and EU support, the study responds to Lima's role as the continent's primary destination for Venezuelan refugees — now 1 in 10 residents — amid widespread discrimination and existing urban inequality.",
      "Research across two phases reveals a critical pattern: migrants' residential trajectories are determined by employment location, forcing frequent moves and instability. Long hours and temporary jobs result in ephemeral social relationships and spatial segregation, leaving migrants without lasting community ties.",
      "A follow-up, PUCP-funded phase deepens this analysis through 40+ interviews with migrants, landlords, and policymakers, complemented by site visits to rental homes and neighborhood facilities — aiming to document overlooked narratives and translate findings into actionable policy for safer, more cohesive urban spaces."
    ]
  },
  {
    slug: "abancay-lineal-park",
    title: "Abancay Lineal Park",
    category: "U",
    year: "2024",
    location: "Lima Historical Center, Lima, Peru",
    program: "Diagnosis and Conceptual Urban Design — Consultant for PROLIMA, Lima Municipality",
    role: "Collective project, professional",
    credits: "Team: Karina Puente, Varinia Prada, Sandra Vigo, Margareth Chávez, Francis Bustamante, Valeria Concha",
    cover: "images/abancay-1.jpg",
    images: ["images/abancay-1.jpg", "images/abancay-2.jpg", "images/abancay-3.jpg"],
    summary: "64,000 m² of Avenue Abancay reimagined as a lineal park, uncovering the archaeological layers of Lima's historic center beneath a calmer, greener street.",
    description: [
      "The project enhances 64,000 square meters of Avenue Abancay through green areas, modern infrastructure, and the recovery of lost archaeological traces. As part of Lima's Historic Center, the avenue is a chance to improve quality of life for residents and visitors while emphasizing its historical and cultural significance.",
      "Traffic calming limits vehicular traffic to a single lane for ambulances, night deliveries, and residents, freeing space for wider sidewalks and a bidirectional bike lane. Strategically placed plazas revitalize the corridor as gathering points and educational spaces, integrating historical elements of the city.",
      "Archaeological recovery focuses on uncovering and preserving remnants of demolished monuments, such as the Convent of San Francisco, integrated into the street through 'archaeological windows' that give the public access to the avenue's historical layers — museums, gardens, and public art installations."
    ]
  },
  {
    slug: "from-terminal-to-table",
    title: "From Terminal to Table",
    category: "U",
    year: "2025",
    location: "Queens & Brooklyn, New York City, USA",
    program: "The New York Studio — Columbia GSAPP Urban Design Summer Studio 2025",
    role: "Collective project, academic",
    credits: "Studio crits with Nans Voron, Sagi Golan, Austin Sakong, Sean Gallagher, Ankita Chachra, Leah Kahler, Daphne Lundi, Grant McCracken, Seunghu Kim · Team: Junbo Chen, Nicole Eng Wei Quah, Yi Jou Lin",
    cover: "images/terminal-1.jpg",
    images: ["images/terminal-1.jpg", "images/terminal-2.jpg", "images/terminal-3.jpg", "images/terminal-4.jpg"],
    summary: "Turning the future Interborough Express into a dual-use corridor for transit and food distribution, closing the last mile into New York City's food deserts.",
    description: [
      "Urban food distribution in New York City faces critical challenges. Most of the city's supply flows through Hunts Point, a single hub vulnerable to flooding, while many neighborhoods in Brooklyn and Queens remain food deserts, lacking access to fresh, affordable food.",
      "From Terminal to Table proposes turning the Interborough Express (IBX) passenger line into a dual-use corridor for both transit and food distribution. Linking the route to regional hubs and maritime freight nodes — using the Brooklyn Army Terminal as the first-mile food gateway — creates a climate-resilient network connecting distribution centers with local vendors.",
      "Cargo bikes, green carts, and micro-market zones bridge the gap between rail and neighborhood, cutting truck dependence. Last-mile interventions like the Utica Distribution Zone transform stations into dual-purpose spaces — distribution centers by night, activated public space by day — decentralizing distribution and strengthening the city's social and logistical fabric."
    ]
  },
  {
    slug: "la-cuenca-ensena",
    title: "La Cuenca Enseña",
    category: "U",
    year: "2026",
    location: "Tijuana, Mexico & San Diego, USA",
    program: "GSAPP Urban Design Earth Studio",
    role: "Collective project, academic",
    credits: "Daniela Monroy, Samantha Nowak, Mason Rape",
    cover: "images/cuenca-1.jpg",
    images: ["images/cuenca-1.jpg", "images/cuenca-2.jpg", "images/cuenca-3.jpg", "images/cuenca-4.jpg"],
    summary: "A binational landscape classroom along the Tijuana River Watershed that turns environmental education into a tool for restoration, stewardship, and cross-border collaboration.",
    description: [
      "La Cuenca Enseña is a binational landscape classroom between San Diego and Tijuana that reimagines environmental education as a tool for ecological restoration, community stewardship, and cross-border collaboration within the Tijuana River Watershed.",
      "Rather than limiting learning to enclosed classrooms, the project transforms the arroyo, canyon, estuary, and coast into spaces for public education, environmental monitoring, and collective action. Focusing initially on the Arroyo Alamar, the proposal responds to threats such as industrial expansion, toxic runoff, habitat loss, and ecological fragmentation.",
      "Through strategies of regeneration, connection, and activation, the project introduces ecological buffers, restored tributaries, pedestrian networks, field stations, bridges, and outdoor classrooms that reconnect communities with the watershed. By learning directly from water systems, native ecologies, and restoration practices, students and communities become active participants in caring for the landscape."
    ]
  },
  {
    slug: "marshkeeper-land",
    title: "Marshkeeper Land",
    category: "U",
    year: "2025",
    location: "Babylon, New York State, USA",
    program: "The Bight Studio — Columbia GSAPP Urban Design Fall Studio 2025",
    role: "Collective project, academic",
    credits: "Studio crits with Thaddeus Pawlowski, Julia Murphy, Nadine Maleh, Frank Ruchala Jr, Christopher Kroner, Candelaria Mas, Bria Miller · Team: Samantha Nowak, Daniela Monroy, Mason Rape",
    cover: "images/marshkeeper-1.jpg",
    images: ["images/marshkeeper-1.jpg", "images/marshkeeper-2.jpg", "images/marshkeeper-3.jpg", "images/marshkeeper-4.jpg"],
    summary: "A coastal growth plan from Babylon to Robert Moses State Park that treats the historic marsh as social infrastructure — housing, gondola, and wetland grown together.",
    description: [
      "Marshkeeper Land reimagines the coastal landscape from Babylon to Robert Moses State Park through the historic marsh habitats that once shaped Long Island's edge. The project envisions inclusionary coastal landscapes where access to water, environmental stewardship, and a renewed sense of community identity come together.",
      "Understanding the marsh as both social and resilient infrastructure, the design creates spaces that bring people together while restoring natural systems that filter stormwater and reduce coastal flood risk. Guided by access, rewilding, living with water, and a distinct identity, the proposal weaves tidal paths and adaptive habitats into a unified coastal fabric.",
      "Water becomes a familiar presence — new tidal channels and boardwalks reveal the shifting rhythms of the Great South Bay. Floating SALTpod housing, grown alongside marsh reseeding and dune recovery, offers a way of living with the coast that honors the past, embraces change, and supports a community rooted in care for the marshes."
    ]
  },
  {
    slug: "pando-superblock",
    title: "Pando Superblock",
    category: "U",
    year: "2023",
    location: "San Miguel, Lima, Peru",
    program: "Transforming Public Safety through Community-Centered Design",
    role: "Collective project, professional",
    credits: "San Miguel Municipality, with Lima Municipality & The World Bank",
    cover: "images/pando-1.jpg",
    images: ["images/pando-1.jpg", "images/pando-2.jpg", "images/pando-3.jpg"],
    summary: "A World Bank-funded superblock in San Miguel, tested through tactical pilots and shaped by four community workshops before its permanent implementation.",
    description: [
      "The Pando neighborhood in San Miguel faced critical urban challenges: persistent insecurity from vehicle intrusion and fragmented public space. The World Bank-funded intervention (16.9 Ha) responded by expanding sidewalks for pedestrian circulation, creating flexible spaces for pop-up activations, and prioritizing ecological infrastructure and shade.",
      "Design emerged through four community workshops with around 100 residents and neighborhood leaders, ensuring interventions reflected local priorities and social cohesion needs. Tactical urbanism pilots, supervised by World Bank representatives, tested permanent concepts through multi-day activations, validating the superblock model's potential to address safety while fostering neighborhood identity.",
      "The project remains in transition toward permanent implementation, navigating municipal coordination and internal discussions — illustrating a core capacity-building principle: design efficacy depends on iterative community feedback, tactical validation, and sustained institutional alignment."
    ]
  },
  {
    slug: "public-spaces-guidelines",
    title: "Public Spaces Guidelines",
    category: "R",
    year: "2021",
    location: "Nationwide, Peru",
    program: "Strategies to promote the use of public spaces before COVID-19",
    role: "Institutional project, professional",
    credits: "Peruvian Ministry of Housing — Accessibility and Technological Development Direction",
    cover: "images/guidelines-1.jpg",
    images: ["images/guidelines-1.jpg", "images/guidelines-2.jpg", "images/guidelines-3.jpg"],
    summary: "Three national guides for regulating open public space during the pandemic, socialized in over 100 sessions and still shaping streets in Peru today.",
    description: [
      "Peru's Supreme Decree 008-2021-PCM declared a national health emergency, citing risks from closed spaces, rising depression and inactivity, and economic crisis. In response, three urban design guides were created to safely regulate open public spaces: conditioning open public spaces, temporary use of spaces near food markets, and implementing active roads.",
      "To socialize these guidelines, over 100 virtual sessions were held with local governments and more than 20 private institutions nationwide.",
      "A standout case was Tecsecocha Street in Cusco, where sales rose up to 30% in open spaces found to be 18 times less prone to contagion than indoor settings. Though five guidelines were ultimately developed, the practices they introduced continue today, keeping streets and public spaces more vibrant across Peru."
    ]
  }
];

function getProjectBySlug(slug) {
  return PROJECTS.find(p => p.slug === slug);
}
