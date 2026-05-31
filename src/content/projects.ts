// ---------------------------------------------------------------------------
// PROJECT DATA — every field is drawn from Shubhrajyoti Sarkar's uploaded
// portfolio, CV, and project reports. This is the single source of truth for
// the /projects index and each /projects/[slug] case study.
// ---------------------------------------------------------------------------

export type ProjectGroup =
  | "Research Work"
  | "Competition Projects"
  | "Climate & Sustainability"
  | "Crowd Management"
  | "Regional Planning"
  | "Housing Studies"
  | "Studio Projects"
  | "Infrastructure Planning";

export type VisualKey =
  | "contour"
  | "flow"
  | "bars"
  | "blocks"
  | "radial"
  | "intersection"
  | "fabric"
  | "watershed"
  | "org";

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  group: ProjectGroup;
  tags: string[];
  year: string;
  type: "Thesis" | "Studio" | "Competition" | "Internship";
  location: string;
  role: string;
  featured: boolean;
  visual: VisualKey;
  summary: string; // one line for cards
  overview: string;
  context: string;
  objectives: string[];
  methodology: string[];
  analysis: string[];
  outcomes: string[];
  tools: string[];
  skills: string[];
  metrics: { value: string; label: string }[];
}

export const projects: Project[] = [
  // 1 — FLAGSHIP -----------------------------------------------------------
  {
    slug: "urban-flood-resilience-index-guwahati",
    title: "Urban Flood Resilience Index",
    subtitle: "A ward-level GIS resilience model for the Guwahati Municipal Area",
    group: "Research Work",
    tags: ["Climate & Sustainability", "Competition Projects", "GIS"],
    year: "2025–26",
    type: "Thesis",
    location: "Guwahati, Assam",
    role: "Sole author · Bachelor's thesis · NOSPlan Dristi 2026 (1st)",
    featured: true,
    visual: "contour",
    summary:
      "Ward-level flood-resilience index integrating exposure, vulnerability, and adaptive capacity through GIS weighted overlay.",
    overview:
      "An integrated, ward-level Urban Flood Resilience Index for the Guwahati Municipal Area that measures how well each ward can withstand, absorb, adapt to, and recover from flooding. It moves beyond hazard-only mapping by combining physical, socio-economic, and institutional dimensions of resilience into a single, comparable score — and won first position at NOSPlan Dristi 2026.",
    context:
      "Urban flood risk in Indian cities is rising, yet most assessments stop at hazard mapping and rarely operate at the ward level where interventions are actually delivered. There is a clear gap in tools that integrate physical, social, and governance indicators. Guwahati — low-lying, densely built, and chronically flood-affected — was selected and verified against ward-wise flood zonation drawn from news reports, peer-reviewed studies, government releases, and video documentation.",
    objectives: [
      "Build an integrated Urban Flood Resilience Index applicable to Indian cities.",
      "Quantify resilience across physical, social, economic, and institutional dimensions.",
      "Identify intra-city disparities to support targeted, data-driven interventions.",
      "Translate the index into actionable, ward-level planning recommendations.",
    ],
    methodology: [
      "Literature review on resilience concepts and global flood-assessment techniques, followed by parameter finalisation and gap identification.",
      "Primary household survey of 209 samples (940 population) capturing income, housing, occupation, and infrastructure access.",
      "Three thematic layers built in GIS — Exposure & Hazard, Vulnerability, and Adaptive Capacity.",
      "GIS weighted-overlay analysis to combine indicators into risk and resilience surfaces.",
      "Validation by overlaying observed flood points against modelled high-risk zones.",
    ],
    analysis: [
      "Exposure & Hazard: elevation, slope, Topographic Wetness Index, river buffer, land use / land cover, and population density — 54% of the area falls in high-exposure terrain.",
      "Vulnerability: drainage condition, solid-waste blocking, housing type, income, occupation, and access to facilities mapped across all 60 wards.",
      "Adaptive Capacity: drainage and road networks, hospital proximity, dewatering pumps, emergency-warning efficiency, and social learning.",
      "Model logic: Risk = (Exposure·Hazard × Vulnerability); Resilience = (Risk / Adaptive Capacity) — keeping physical flood-generating conditions distinct from social vulnerability to avoid over-amplification.",
      "Result: 42.6% of the area is high-risk; only 18.9% is high-resilience, revealing a clear spatial mismatch between risk and adaptive capacity in peripheral, underserved wards.",
    ],
    outcomes: [
      "A reusable, transferable resilience index that ranks all 60 wards for prioritised investment.",
      "Evidence that high risk concentrates in low-lying, drainage-stressed central and western wards while peripheral wards lack response capacity.",
      "First position at NOSPlan Dristi 2026 with an integrated blue-green digital framework and global case-study adaptations.",
    ],
    tools: ["ArcGIS Pro", "QGIS", "SPSS", "Python", "Illustrator"],
    skills: ["Weighted Overlay", "Multi-Criteria Analysis", "Primary Survey Design", "Spatial Statistics", "Resilience Framework"],
    metrics: [
      { value: "60", label: "Wards modelled" },
      { value: "209", label: "Household surveys" },
      { value: "42.6%", label: "Area at high risk" },
      { value: "1st", label: "NOSPlan Dristi 2026" },
    ],
  },

  // 2 — FLAGSHIP -----------------------------------------------------------
  {
    slug: "crowd-craft-puri",
    title: "Crowd Craft",
    subtitle: "Climate-sensitive, tech-enabled crowd management for Puri",
    group: "Crowd Management",
    tags: ["Competition Projects", "Climate & Sustainability"],
    year: "2025",
    type: "Competition",
    location: "Puri, Odisha",
    role: "Team member · NOSPlan Dakshtava 2025 (2nd)",
    featured: true,
    visual: "flow",
    summary:
      "Crowd-safety strategy for the Rath Yatra blending AI monitoring, RFID, sponge-city design, and a multi-module app.",
    overview:
      "A crowd-management framework for Puri's high-footfall religious events — above all the Rath Yatra — that balances safety, efficiency, and visitor experience. The proposal pairs technology (AI crowd modelling, RFID, live density maps) with climate-sensitive urban design, and secured second position at NOSPlan Dakshtava 2025.",
    context:
      "Religious mass gatherings in India repeatedly expose gaps in crowd safety — overcrowding, infrastructure shortfalls, and limited emergency response. Puri receives roughly 71,766 daily tourists and far more during festival peaks. The team studied global precedents (Hajj, Kumbh Mela, Tirupati, Kedarnath, Sabarimala) to extract transferable management approaches.",
    objectives: [
      "Assess current crowd-management practices at major religious destinations.",
      "Explore the role of stakeholders and evaluate visitor experience.",
      "Identify the core issues and challenges in the study area.",
      "Recommend context-specific solutions that ensure safety and satisfaction.",
    ],
    methodology: [
      "Comparative case studies of five global pilgrimage sites and their management models.",
      "Site analysis of Puri's circulation, heritage circuits, and footfall peaks.",
      "Stakeholder mapping and visitor-experience assessment.",
      "Multi-dimensional carrying-capacity assessment (physical, water, waste, accommodation, transport).",
    ],
    analysis: [
      "Carrying capacity quantified across five systems — physical (71,766), water (240,000), waste (80,000), accommodation (58,750), and transport (300,000).",
      "Crowd dynamics modelled with agent-based and social-force models plus ML footfall forecasting.",
      "Heritage circuits and microclimate (shade, canopy, street comfort) analysed for pedestrian routing.",
    ],
    outcomes: [
      "A 7-module visitor app: pre-booking, RFID darshan access, tourist maps, alerts, bus routes, helplines, and a medical-facility locator.",
      "Climate-friendly Yatra measures: sponge-city design, pedestrian-only zones, canopy planting, and a grid bus pattern.",
      "Real-time live density maps and emergency notifications for peak periods.",
      "Second position at NOSPlan Dakshtava 2025.",
    ],
    tools: ["QGIS", "Agent-Based Modelling", "Social Force Model", "Illustrator", "Figma"],
    skills: ["Carrying-Capacity Analysis", "Case-Study Research", "Stakeholder Mapping", "Tech-Enabled Planning", "Report Writing"],
    metrics: [
      { value: "71,766", label: "Daily tourists" },
      { value: "5", label: "Global case studies" },
      { value: "7", label: "App modules" },
      { value: "2nd", label: "NOSPlan Dakshtava 2025" },
    ],
  },

  // 3 — Regional Planning --------------------------------------------------
  {
    slug: "amritsar-regional-economy",
    title: "Regional Economy Analysis — Amritsar",
    subtitle: "Sectoral economics and a 2047 growth strategy for the Amritsar region",
    group: "Regional Planning",
    tags: ["Regional Planning", "Economics"],
    year: "2025",
    type: "Studio",
    location: "Amritsar, Punjab",
    role: "Economy lead · District Development Plan Studio",
    featured: true,
    visual: "bars",
    summary:
      "Quantitative economic-base analysis (LQ, DPP Matrix, Gini) feeding a sectoral 2047 development strategy.",
    overview:
      "An economic-base analysis of the Amritsar region that diagnoses its sectoral structure, workforce patterns, and inequality, then projects a sector-by-sector growth strategy to 2047. The study uses formal regional-economics methods — Location Quotient, the DPP Matrix, and the Gini/Lorenz framework — to ground proposals in evidence.",
    context:
      "Amritsar's Gross District Domestic Product reached ₹41,80,548 lakhs in 2021-22, recovering sharply after the pandemic dip. Punjab's economy is services-led (47%), with industry (28%) and agriculture (26%). The brief was to read Amritsar's economy within this state context and design a resilient, inclusive growth path.",
    objectives: [
      "Diagnose sectoral and sub-sectoral economic structure using GDDP, GVA, and workforce data.",
      "Identify export-oriented (basic) versus local-serving (non-basic) sectors.",
      "Measure income inequality and spatial workforce disparities.",
      "Project growth and frame primary, secondary, and tertiary sector strategies to 2047.",
    ],
    methodology: [
      "Location Quotient (LQ) method to classify sectors as basic or non-basic against Punjab averages.",
      "DPP Matrix (an SPA-developed, BCG-inspired tool) to position sectors by growth potential and economic significance.",
      "Lorenz curve and Gini Index estimation for income inequality.",
      "Trend analysis of GVA (2011–2021) and tourism flows, with projection to 2047.",
    ],
    analysis: [
      "Export strengths: storage (LQ 1.94), construction (1.90), communication (1.56), railways (1.41), transport (1.38) — driving regional trade and connectivity.",
      "Lagging sectors: manufacturing (0.64), agriculture (0.74), forestry (0.75), livestock (0.80) — signalling modernisation gaps.",
      "Estimated Gini of ~0.32 — moderate inequality, slightly below the national average, but with income concentrated in top groups.",
      "Workforce participation is higher in rural-border blocks (agriculture-dependent) and lower in the better-serviced urban core.",
      "A regional multiplier of ~2.5 underscores the leverage of strengthening basic sectors.",
    ],
    outcomes: [
      "Strategy to position Amritsar as a logistics and cross-border trade hub via corridor-based industrial development.",
      "Sectoral roadmap: diversified agriculture, intensified industrial clusters, and tourism revenue projected to grow more than tenfold by 2047.",
      "Inclusive-growth measures — 'Brand Amritsar', GI branding, MSME skilling, and Invest-Punjab-led export facilitation.",
    ],
    tools: ["Excel", "SPSS", "ArcGIS", "Illustrator"],
    skills: ["Location Quotient", "DPP Matrix", "Gini / Lorenz Analysis", "Economic Projection", "Policy Synthesis"],
    metrics: [
      { value: "₹41.8L Cr*", label: "GDDP (2021-22, lakhs)" },
      { value: "2.5", label: "Economic multiplier" },
      { value: "10×", label: "Projected tourism growth by 2047" },
      { value: "0.32", label: "Estimated Gini" },
    ],
  },

  // 4 — Housing Studies ----------------------------------------------------
  {
    slug: "dimapur-housing-master-plan",
    title: "Housing for All — Greater Dimapur",
    subtitle: "Housing demand, shortage, and a 2047 housing strategy",
    group: "Housing Studies",
    tags: ["Housing Studies", "Studio Projects", "Master Planning"],
    year: "2024",
    type: "Studio",
    location: "Greater Dimapur, Nagaland",
    role: "Housing team lead · Master / Development Plan Studio",
    featured: false,
    visual: "blocks",
    summary:
      "Led the housing sector of the Greater Dimapur Master Plan 2047 — demand assessment, typologies, policy, and eco-villages.",
    overview:
      "The housing component of the Greater Dimapur Master Plan 2047. As housing-team lead, the work assessed current and projected housing need, mapped typologies and conditions, and proposed a participatory, culturally-rooted, and environmentally sustainable 'Housing for All' strategy — including an eco-village transformation for the most dilapidated settlements.",
    context:
      "The Greater Dimapur Planning Area had a 2025 population of ~371,000 across ~86,872 households (up from 46,341 in the 2011 census), with residential land at 36% of the GMDA. New industry is expected to drive fresh demand for affordable and rental housing.",
    objectives: [
      "Develop a participatory, community-driven housing plan.",
      "Deliver inclusive and affordable housing across income groups.",
      "Integrate customary beliefs and practices into housing design.",
      "Ensure resilient, environmentally sustainable housing.",
    ],
    methodology: [
      "Detailed household surveys capturing size, composition, typology, stock, density, and ownership.",
      "Housing need and demand assessment with shortage analysis and projection.",
      "Qualitative analysis of housing condition, income mix, and amenities.",
      "Zoning and regulation design with calibrated setbacks, FAR, and buffers.",
    ],
    analysis: [
      "Zone-wise density mapped from 139 PPH (Dimapur MC) to 18 PPH (villages).",
      "Identification of areas for affordable and rental group housing near proposed industry and commercial nodes.",
      "Five most-dilapidated villages flagged; Chumukedima and Chumukedima-A selected for eco-village transformation.",
    ],
    outcomes: [
      "Housing typology and income-mix proposals tied to BLC, AHP, ARHC, and interest-subsidy schemes.",
      "Zoning regulations — agricultural (FAR 0.5), residential (15 m setback), industrial (100 m buffer, FAR 1.0), road-control and green buffers.",
      "Eco-village model: climate-responsive rural housing, solar, biogas, greywater reuse, composting, and green livelihoods targeting ~75% of renewable goals.",
    ],
    tools: ["ArcGIS", "AutoCAD", "Excel", "SketchUp"],
    skills: ["Housing Demand Modelling", "Survey Design", "Zoning & Regulation", "Team Leadership", "Policy Mapping"],
    metrics: [
      { value: "371k", label: "Population (2025)" },
      { value: "86,872", label: "Households (2025)" },
      { value: "139 PPH", label: "Peak zonal density" },
      { value: "2047", label: "Plan horizon" },
    ],
  },

  // 5 — Studio / Site Planning --------------------------------------------
  {
    slug: "yeida-sector-22a-site-plan",
    title: "Sector 22A, YEIDA — TOD Site Plan",
    subtitle: "Transit-oriented, mixed-use site planning and design",
    group: "Studio Projects",
    tags: ["Studio Projects", "Housing Studies", "Climate & Sustainability"],
    year: "2024",
    type: "Studio",
    location: "YEIDA, Uttar Pradesh",
    role: "Studio project · Site Planning & Design",
    featured: false,
    visual: "radial",
    summary:
      "Land-suitability-driven master plan of a 245 Ha residential sector and a 5 Ha transit-oriented mixed-use cluster.",
    overview:
      "Site planning and design for Sector 22A of YEIDA: a 245 Ha residential sector and a 5 Ha mixed-use cluster organised around Transit-Oriented Development (TOD) principles, with sustainability and social inclusivity as design drivers.",
    context:
      "TOD links land use and transport to build compact, sustainable communities within the 500–800 m influence zone of transit stations. The brief asked for an environmentally-grounded layout that optimises transit use while keeping the village fabric and green systems intact.",
    objectives: [
      "Run a rigorous land-suitability and site analysis.",
      "Master-plan a 245 Ha residential sector and a 5 Ha mixed-use cluster.",
      "Apply TOD principles around the transit node.",
      "Embed sustainability and inclusivity in the layout.",
    ],
    methodology: [
      "Comprehensive site analysis — sun-path diagrams, windrose diagrams, NDVI, and slope analysis.",
      "Land-suitability analysis to guide developable zones.",
      "Density and dwelling-unit programming across EWS, LIG, and MIG typologies.",
      "Street-section and right-of-way design (9 m, 24 m, 30 m ROW) with climate-appropriate tree palettes.",
    ],
    analysis: [
      "Land-use breakup balanced across residential, facilities, circulation, green, canal, commercial, and village (200 Ha total).",
      "Sector-level facilities programmed at 33.45 Ha (education, healthcare, socio-cultural, open space, sports, services).",
      "Inclusivity and green-gentrification considerations built into open-space access.",
    ],
    outcomes: [
      "A 5 Ha cluster achieving 968 PPH — 4,840 population in 1,075 households.",
      "Typology mix: EWS (G+3, 140 DUs), LIG (S+8, 190 DUs), MIG (G+29, 620 DUs).",
      "TOD layout integrating green corridors, local produce markets, and transit-anchored public space.",
    ],
    tools: ["AutoCAD", "ArcGIS", "SketchUp", "Photoshop"],
    skills: ["Land-Suitability Analysis", "Site & Climate Analysis", "TOD Design", "Density Programming", "Urban Design"],
    metrics: [
      { value: "245 Ha", label: "Residential sector" },
      { value: "968 PPH", label: "Density achieved" },
      { value: "1,075", label: "Households" },
      { value: "5 Ha", label: "Mixed-use cluster" },
    ],
  },

  // 6 — Infrastructure / Transport ----------------------------------------
  {
    slug: "sahibabad-rrts-mobility-plan",
    title: "Neighbourhood Accessibility & Mobility Plan",
    subtitle: "Traffic surveys and intersection redesign around the Sahibabad RRTS",
    group: "Infrastructure Planning",
    tags: ["Infrastructure Planning", "Studio Projects", "Transport"],
    year: "2024",
    type: "Studio",
    location: "Sahibabad, Ghaziabad",
    role: "TMC analysis lead · Transport Planning Studio",
    featured: false,
    visual: "intersection",
    summary:
      "Full transport-survey suite and multimodal intersection redesigns for safer TOD around the Sahibabad RRTS.",
    overview:
      "An accessibility and mobility plan for the neighbourhood around the Sahibabad RRTS station. The work ran a full suite of transport surveys, diagnosed four key intersections, and proposed redesigns for multimodal integration, pedestrian safety, and transit-oriented access.",
    context:
      "RRTS stations reshape local mobility, but surrounding intersections often lag on geometry, signalisation, and pedestrian provision. Four intersections — Mohan Nagar, Sabji Mandi, RRTS, and Atal Chowk — were studied across peak periods and control typologies.",
    objectives: [
      "Quantify movement and demand through standard transport surveys.",
      "Diagnose safety and capacity issues at key intersections.",
      "Redesign intersections for multimodal integration and safety.",
      "Develop TOD scenario proposals from land-use and accessibility modelling.",
    ],
    methodology: [
      "Transport surveys: TVC, TMC, RNI, IPT, PT, pedestrian, establishment, and parking counts.",
      "Led the Traffic Movement Count (TMC) analysis and conflict-point assessment.",
      "Intersection geometry checks against standards (radius of curvature, roundabout diameter, green time).",
      "Land-use and accessibility modelling to frame TOD scenarios.",
    ],
    analysis: [
      "Identified 32 conflict points at an unsignalised 4-arm intersection with a sub-standard 10 m curvature radius.",
      "Found inadequate green time (18 s for 4,110 PCU/hr on one arm), missing footpaths, zebra crossings, table-tops, and refuge islands.",
      "Flagged encroachment, inconsistent footpath width, and direct collector-to-arterial connections as safety risks.",
    ],
    outcomes: [
      "Intersection redesigns: signalisation, corrected curvature, roundabout diameter raised 16 m → 20 m, new footpaths, table-tops, refuge islands, and signage.",
      "A metro-integrated bus stand and auxiliary/acceleration lanes for smoother merging.",
      "TOD scenario proposals improving last-mile access and pedestrian safety.",
    ],
    tools: ["AutoCAD", "Excel", "ArcGIS", "Illustrator"],
    skills: ["Transport Surveys", "Intersection Design", "Traffic Analysis", "Multimodal Planning", "TOD"],
    metrics: [
      { value: "8", label: "Survey types run" },
      { value: "4", label: "Intersections redesigned" },
      { value: "32", label: "Conflict points found" },
      { value: "4,110", label: "Peak PCU/hr (one arm)" },
    ],
  },

  // 7 — Studio / Area Appreciation ----------------------------------------
  {
    slug: "chirag-dilli-sheikh-sarai",
    title: "Area Appreciation — Chirag Dilli & Sheikh Sarai",
    subtitle: "Comparing an urban village with planned group housing",
    group: "Studio Projects",
    tags: ["Studio Projects", "Housing Studies", "Urban Design"],
    year: "2023",
    type: "Studio",
    location: "South Delhi",
    role: "Studio project · 2nd Year",
    featured: false,
    visual: "fabric",
    summary:
      "Spatial and socio-economic comparison of a dense urban village against a planned DDA group-housing typology.",
    overview:
      "A comparative 'area appreciation' of two contrasting housing typologies in South Delhi — the organic urban village of Chirag Dilli and the planned DDA group housing of Sheikh Sarai Phase II — to understand how form, density, and tenure shape livability.",
    context:
      "Urban villages are original settlements absorbed by the city's growth. Chirag Dilli grew incrementally inside its Lal Dora boundary into a dense, mixed-use fabric; Sheikh Sarai Phase II was planned as G+3 group-housing clusters with defined open space and circulation. Both have since transformed under densification pressure.",
    objectives: [
      "Document and compare spatial structure, density, and land use.",
      "Trace socio-economic change — tenure shifts, migration, informality.",
      "Benchmark infrastructure provision against MPD norms.",
      "Propose interventions for circulation, mixed-use, and public space.",
    ],
    methodology: [
      "Primary surveys and layout analysis of both areas.",
      "MPD-based benchmarking of densities and provisions.",
      "Comparative assessment of infrastructure gaps and land-use transformation.",
    ],
    analysis: [
      "Chirag Dilli: ~21.16 Ha, ~25,000 people, gross density ~1,181 PPH — owner-occupied housing shifting to rental since the 2000s, straining infrastructure.",
      "Sheikh Sarai II: ~10.30 Ha, ~7,000 people, gross density ~680 PPH — better infrastructure but rising vertical extensions and parking pressure.",
      "Both show densification and changing user needs altering original design intent.",
    ],
    outcomes: [
      "Planning interventions focused on circulation, mixed-use regulation, and public-space improvement.",
      "A clear read on how planned vs. organic typologies age under the same urban pressures.",
    ],
    tools: ["AutoCAD", "ArcGIS", "Photoshop", "Illustrator"],
    skills: ["Comparative Analysis", "Primary Surveys", "Density & Typology Study", "MPD Benchmarking", "Urban Morphology"],
    metrics: [
      { value: "1,181", label: "PPH — Chirag Dilli" },
      { value: "680", label: "PPH — Sheikh Sarai" },
      { value: "21.16 Ha", label: "Urban-village area" },
      { value: "2", label: "Typologies compared" },
    ],
  },

  // 8 — Regional / Internship ---------------------------------------------
  {
    slug: "vellore-regional-plan",
    title: "Vellore Regional Plan",
    subtitle: "GIS-led regional spatial framework for four Tamil Nadu districts",
    group: "Regional Planning",
    tags: ["Regional Planning", "Internship", "GIS", "Climate & Sustainability"],
    year: "2025",
    type: "Internship",
    location: "Vellore region, Tamil Nadu",
    role: "Planning Intern · SPA New Delhi",
    featured: false,
    visual: "watershed",
    summary:
      "Internship contributing GIS land-suitability, forest-buffer, and river-buffer strategies to a statutory regional plan.",
    overview:
      "A 6-week internship at SPA New Delhi on the statutory Vellore Regional Plan — a 20+ year strategic framework for Vellore, Ranipet, Tirupathur, and Tiruvannamalai aligned with Tamil Nadu's Vision 2047. The work was GIS-led, integrating environmental, infrastructural, and socio-economic data.",
    context:
      "Regional plans must balance growth with ecological preservation across multiple districts. The plan rests on situation assessments, spatial and environmental analysis, and land-suitability mapping, integrating demographic, economic, and infrastructure data within a statutory framework.",
    objectives: [
      "Strengthen the regional economy via industry, agriculture, and tourism.",
      "Improve quality of life — housing, connectivity, and infrastructure.",
      "Ensure balanced, sustainable regional growth.",
      "Conserve forests, rivers, and water bodies with governance mechanisms.",
    ],
    methodology: [
      "Multi-criteria land-suitability evaluation weighting slope, road/rail networks, land use, geology, water bodies, reserved forest, elevation, agriculture, industry, and airport constraints.",
      "Stream ordering and buffer mapping across the regional drainage network.",
      "Forest-buffer zoning with graded permitted and prohibited activities.",
      "River- and tank-buffer strategy keyed to water-body size and distance.",
    ],
    analysis: [
      "Suitability classified into most / moderately / least suitable development zones.",
      "Forest interventions targeted by issue — fire-line management (Jawadhu Hills), buffer planting and corridor re-linking (Yelagiri), zoning and bio-fencing (Alangayam, Anaicut).",
      "Graded buffer strategy linking large tanks, medium tanks, and village ponds to rivers via odai revival, recharge canals, and managed aquifer recharge.",
    ],
    outcomes: [
      "Land-suitability and buffer outputs feeding the statutory regional spatial framework.",
      "Sectoral strategies on ecological buffers, disaster-risk reduction, and housing.",
    ],
    tools: ["ArcGIS Pro", "QGIS", "DEM Analysis", "Excel"],
    skills: ["Land-Suitability Modelling", "Stream Ordering", "Buffer Analysis", "Regional Framework", "Environmental Planning"],
    metrics: [
      { value: "4", label: "Districts" },
      { value: "20+ yr", label: "Plan horizon" },
      { value: "10", label: "Suitability criteria" },
      { value: "2047", label: "Vision alignment" },
    ],
  },

  // 9 — Studio / Governance -----------------------------------------------
  {
    slug: "indore-local-area-plan-governance",
    title: "Local Area Plan — Indore",
    subtitle: "Governance, finance, and institutional framework for a LAP",
    group: "Studio Projects",
    tags: ["Studio Projects", "Governance", "Urban Finance"],
    year: "2024",
    type: "Studio",
    location: "Indore, Madhya Pradesh",
    role: "Governance & finance · Local Area Plan Studio",
    featured: false,
    visual: "org",
    summary:
      "Governance, finance, and statutory-process framework for an Indore Local Area Plan, with an e-governance maturity review.",
    overview:
      "The governance-and-finance component of a Local Area Plan for Indore — establishing the statutory basis, institutional structures, staged preparation process, and an e-governance maturity assessment, alongside a contribution to the DPR for a multi-level parking facility.",
    context:
      "The power to prepare a Local Area Plan in Indore comes from Sections 20–23 of the Madhya Pradesh Nagar Tatha Gram Nivesh Adhiniyam, 1973. Delivering a LAP requires clear institutional roles across the Development Authority, Municipal Corporation, and Smart City company, plus a defined finance and process roadmap.",
    objectives: [
      "Establish the statutory basis and staged process for the LAP.",
      "Map the institutional and organisational structures involved.",
      "Assess e-governance maturity and service delivery.",
      "Frame infrastructure and environmental finance planning.",
    ],
    methodology: [
      "Statutory review of the MP Nagar Tatha Gram Nivesh Adhiniyam, 1973.",
      "Stage-and-timeline mapping — preliminary (2 months) and draft (10 months) with survey, mapping, and GPR-based infrastructure assessment.",
      "Organisational-structure mapping of the IDA, Indore Municipal Corporation, and Indore Smart City Limited.",
      "E-governance maturity assessment across web-presence stages.",
    ],
    analysis: [
      "Reviewed existing Development, Zonal, Smart Cities Mission, and AMRUT plans for the city.",
      "Benchmarked e-governance service delivery against a staged maturity model.",
      "Identified inter-agency coordination as the key governance challenge.",
    ],
    outcomes: [
      "A clear governance-and-finance roadmap for LAP preparation and enforcement.",
      "Contribution to the DPR for a multi-level parking facility.",
      "Recommendations strengthening urban governance and environmental finance planning.",
    ],
    tools: ["Lucidchart", "Excel", "ArcGIS"],
    skills: ["Statutory Review", "Institutional Mapping", "Urban Finance", "E-Governance Assessment", "DPR Contribution"],
    metrics: [
      { value: "1973", label: "Enabling Act" },
      { value: "3", label: "Agencies mapped" },
      { value: "12 mo", label: "LAP process timeline" },
      { value: "DPR", label: "Multi-level parking" },
    ],
  },
];

// Ordered list of groups for the /projects index
export const projectGroupOrder: ProjectGroup[] = [
  "Research Work",
  "Competition Projects",
  "Climate & Sustainability",
  "Crowd Management",
  "Regional Planning",
  "Housing Studies",
  "Infrastructure Planning",
  "Studio Projects",
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getFeatured() {
  return projects.filter((p) => p.featured);
}
