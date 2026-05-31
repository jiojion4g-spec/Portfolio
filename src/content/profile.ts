// ---------------------------------------------------------------------------
// SOURCE OF TRUTH — drawn only from Shubhrajyoti Sarkar's CV & portfolio.
// Edit the values here; every page reads from this file.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Shubhrajyoti Sarkar",
  role: "Urban & Regional Planner",
  tagline: "Bachelor of Planning · School of Planning and Architecture, New Delhi",
  location: "Nagaon, Assam · New Delhi, India",
  email: "jiojion4g@gmail.com",
  phone: "+91 70023 26283",
  linkedin: "https://www.linkedin.com/in/shubhrajyoti-sarkar-ba79042a1",
  // Place the file at /public/files/Shubhrajyoti_Sarkar_CV.pdf
  cvPath: "/files/Shubhrajyoti_Sarkar_CV.pdf",

  // One-line positioning statement
  positioning:
    "Data-driven urban planner specialising in GIS-based spatial analysis, climate resilience, and evidence-led policy.",

  // Long-form, recruiter-facing summary (from CV summary, refined)
  summary:
    "I am a Bachelor of Planning graduate from SPA New Delhi who turns spatial data into planning decisions. My work spans GIS-based resilience modelling, regional economic analysis, housing and master planning, transport and crowd management — built on primary surveys, statutory policy review, and quantitative methods. I am most interested in the intersection of climate resilience, infrastructure, and public policy.",

  // The brand pillars — what the site should communicate
  pillars: [
    "Analytical & research-oriented thinker",
    "GIS and spatial-analysis specialist",
    "Data-driven, evidence-led decisions",
    "Strong technical report writing",
    "Stakeholder & community engagement",
    "Competition-tested under pressure",
  ],

  goals: [
    "Research internships",
    "Planning internships",
    "Urban consulting roles",
    "GIS opportunities",
    "Graduate study",
    "International opportunities",
  ],
};

export const education = [
  {
    institution: "School of Planning and Architecture, New Delhi",
    qualification: "Bachelor of Planning",
    period: "2022 – 2026",
    result: "CGPA 7.78 (through 3rd year)",
    note: "Awaiting final results.",
  },
  {
    institution: "PM Shri Kendriya Vidyalaya, Nagaon",
    qualification: "Class XII · CBSE (Computer Science)",
    period: "2021 – 2022",
    result: "86.8%",
    note: "",
  },
  {
    institution: "PM Shri Kendriya Vidyalaya, Nagaon",
    qualification: "Class X · CBSE",
    period: "2019 – 2020",
    result: "77.8%",
    note: "",
  },
];

export const experience = [
  {
    role: "Planning Intern",
    org: "School of Planning and Architecture, New Delhi",
    project: "Vellore Regional Plan",
    location: "IP Estate, New Delhi",
    period: "Jun – Jul 2025 · 6 weeks",
    points: [
      "Conducted GIS-based spatial analysis integrating environmental, infrastructural, and socio-economic data for regional planning.",
      "Performed land-suitability, stream-ordering, and buffer mapping across a four-district statutory framework (Vellore, Ranipet, Tirupathur, Tiruvannamalai).",
      "Contributed to sectoral strategies on ecological buffers, disaster-risk reduction, and housing under Tamil Nadu's Vision 2047.",
    ],
  },
  {
    role: "Planning Intern",
    org: "Northern Coalfields Ltd. (NCL)",
    project: "25 MTPA Coal Mine Expansion",
    location: "Nigahi, Madhya Pradesh",
    period: "Jun – Jul 2024 · 6 weeks",
    points: [
      "Analysed the 25 MTPA opencast coal-mine expansion plan and its land-use implications.",
      "Reviewed DigiCoal software and authored a compatibility and functionality report.",
      "Contributed to internal reporting on mining impact and land-use change.",
    ],
  },
];

export const skillGroups = [
  {
    label: "GIS & Spatial",
    items: ["ArcGIS", "ArcGIS Pro", "QGIS", "Weighted Overlay", "Multi-Criteria Analysis"],
  },
  {
    label: "CAD & 3D",
    items: ["AutoCAD", "SketchUp"],
  },
  {
    label: "Data & Analysis",
    items: ["SPSS", "Python", "Java", "HTML", "Statistical Modelling"],
  },
  {
    label: "Design & Visualisation",
    items: ["Illustrator", "Photoshop", "Figma", "Lucidchart"],
  },
  {
    label: "Planning Methods",
    items: ["Location Quotient", "DPP Matrix", "Gini / Lorenz", "TOD Modelling", "Carrying Capacity"],
  },
  {
    label: "Professional",
    items: ["Report Writing", "Stakeholder Engagement", "Primary Surveys", "Policy Review", "Team Leadership"],
  },
];

export const achievements = [
  {
    year: "2026",
    title: "NOSPLAN Dristi 2026 — 1st Position",
    detail:
      "Won first place for a proposal on tech-enabled urban flood resilience in Guwahati, built on an integrated blue-green digital framework and global case-study adaptations.",
    kind: "Award",
  },
  {
    year: "2026",
    title: "GATE 2026 — AIR 39",
    detail: "All-India Rank 39 in the Graduate Aptitude Test in Engineering (Planning), conducted by IIT Guwahati.",
    kind: "Examination",
  },
  {
    year: "2025",
    title: "NOSPLAN Dakshtava 2025 — 2nd Position",
    detail:
      "Second place for 'Crowd Management at Jagannath Puri', focused on climate resilience and tech-enabled safety, backed by a research report and presentation.",
    kind: "Award",
  },
  {
    year: "2024",
    title: "NOSPLAN Samarasya 2024 — 2nd Position",
    detail:
      "Second place in Nagpur for a spatial proposal on 'Eco-Centric Planning for Climate Resilience', supported by a research presentation, report, and concept note with global best practices.",
    kind: "Award",
  },
  {
    year: "Ongoing",
    title: "HMC Coordinator cum Treasurer — SPA Delhi",
    detail: "Leads event planning, coordination, and finances for the Hostel Management Committee.",
    kind: "Leadership",
  },
  {
    year: "Ongoing",
    title: "Anti-Drug Committee — SPA Delhi",
    detail: "Member of the institutional Anti-Drug Committee.",
    kind: "Leadership",
  },
];

export const languages = ["English", "Hindi", "Bengali", "Assamese"];

// Headline metrics shown across the site
export const metrics = [
  { value: "AIR 39", label: "GATE 2026 (Planning)" },
  { value: "3×", label: "NOSPlan podium finishes" },
  { value: "209", label: "Household surveys led (Guwahati)" },
  { value: "245 Ha", label: "Master-planned (YEIDA Sector 22A)" },
];
