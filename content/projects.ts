export type ProjectCategory = "commercial-furniture" | "modular" | "turnkey";

export interface ProjectMetric {
  value: string;
  label: string;
  confirmFlag?: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  clientType: string;
  location: string;
  locationConfirmFlag?: string;
  featured: boolean;
  heroImage: string;
  galleryImages: string[];
  metrics: ProjectMetric[];
  brief: {
    overview: string;
    spaceDetails: string;
    headcountTarget: string;
  };
  challenge: {
    summary: string;
    keyPoints: string[];
  };
  whatWeDid: {
    summary: string;
    executionPoints: string[];
  };
  outcome: {
    summary: string;
    keyPoints: string[];
  };
  turnkeyBeforeAfter?: {
    beforeImage: string;
    afterImage: string;
    caption: string;
  };
  warrantyNote: string;
}

export interface KeyProjectHighlight {
  name: string;
  scope: string;
  location: string;
}

export const keyProjectsHighlight: KeyProjectHighlight[] = [
  {
    name: "MPSC Office",
    scope: "14-floor building workspace fit-out",
    location: "Belapur, Navi Mumbai",
  },
  {
    name: "Antaya",
    scope: "12-floor IT building modular deployment",
    location: "Balewadi, Pune",
  },
  {
    name: "Whitehills Limited",
    scope: "3 floors, 10,000 sq. ft. each (30,000 sq. ft. total)",
    location: "Pan-India",
  },
  {
    name: "Al Monte IT Office",
    scope: "20,000 sq. ft. complete IT office",
    location: "Kharadi, Pune",
  },
  {
    name: "Sprint Work Spaces (Noida)",
    scope: "2 floors, 15,000 sq. ft. managed office",
    location: "Noida",
  },
  {
    name: "TCS IT Office",
    scope: "Enterprise IT office at Empire IT Park",
    location: "Airoli, Navi Mumbai",
  },
  {
    name: "AET Laboratories",
    scope: "3-floor corporate building",
    location: "Hyderabad",
  },
  {
    name: "Sprint Work Spaces (Kolkata)",
    scope: "2-floor managed workspace office",
    location: "Kolkata",
  },
  {
    name: "Xolopak Office",
    scope: "10,000 sq. ft. corporate office",
    location: "Pune",
  },
];

export const satisfiedClients: string[] = [
  "Drone Acharya Aerial Innovations",
  "Shore wise Consulting Pvt. Ltd.",
  "Sprint Work Spaces",
  "Crescendo Worldwide",
  "Monarch Workspace",
  "Rubic Tech Spaces LLP",
  "Reliable TechPark, Airoli",
  "AET Laboratories",
  "Xolopak",
  "Whitehills Limited",
];

export const deploymentCities: string[] = [
  "Mumbai",
  "Pune",
  "Noida",
  "New Delhi",
  "Kolkata",
  "Hyderabad",
  "Bengaluru",
];

export const projectsData: CaseStudy[] = [
  {
    id: "project-01",
    slug: "mpsc-office-belapur-navi-mumbai",
    title: "MPSC Office — 14-Floor Institutional Fit-Out",
    category: "turnkey",
    categoryLabel: "Turnkey Handover",
    clientType: "Maharashtra Public Service Commission (MPSC)",
    location: "Belapur, Navi Mumbai",
    featured: true,
    heroImage: "/placeholders/project-01.jpg",
    galleryImages: [
      "/placeholders/project-01.jpg",
      "/placeholders/project-01-detail-1.jpg",
      "/placeholders/project-01-detail-2.jpg",
    ],
    metrics: [
      {
        value: "14 Floors",
        label: "Multi-Level Building Execution",
      },
      {
        value: "Belapur",
        label: "Navi Mumbai Deployment",
      },
      {
        value: "1-Year",
        label: "Direct Warranty Coverage",
      },
    ],
    brief: {
      overview:
        "Comprehensive workspace furniture and modular station deployment across a 14-floor institutional building in Belapur, Navi Mumbai—requiring uniform finish consistency across executive cabins, staff bays, and meeting zones.",
      spaceDetails: "14-floor commercial and administrative building",
      headcountTarget: "Multi-department administrative, executive & meeting teams",
    },
    challenge: {
      summary:
        "Staging, delivering, and assembling modular furniture across 14 vertical floors inside a busy administrative campus without disrupting active building operations.",
      keyPoints: [
        "Floor-by-floor logistics planning and vertical elevator staging across 14 levels",
        "Maintaining strict finish uniformity across cabin tables, workstations, and storages",
        "Coordinating simultaneous installation crews across multiple wings",
      ],
    },
    whatWeDid: {
      summary:
        "Dreamz handled consolidated procurement, floor-tagged freight staging, and multi-crew on-site assembly of modular workstations, MD & cabin tables, conference rooms, pedestals, storages, and lockers.",
      executionPoints: [
        "Batch-labelled modular components per floor level before dispatch to Belapur",
        "Supplied straight workstations with integrated raceways, lockable pedestals, and full-height storage cabinets",
        "Installed conference tables, boardroom setups, and executive cabin desks with dedicated site supervision",
      ],
    },
    outcome: {
      summary:
        "All 14 floors handed over cleanly under single-point accountability, ready for departmental operations.",
      keyPoints: [
        "Consistent ergonomic and modular standards delivered across every floor plate",
        "Formal handover documentation and 1-year warranty initiated upon completion",
      ],
    },
    warrantyNote:
      "Covered under Dreamz 1-year warranty. Water and fire damage are not covered.",
  },
  {
    id: "project-02",
    slug: "antaya-it-building-balewadi-pune",
    title: "Antaya — 12-Floor IT Building Workstations",
    category: "modular",
    categoryLabel: "Modular Systems",
    clientType: "Antaya (IT Commercial Building)",
    location: "Balewadi, Pune",
    featured: true,
    heroImage: "/placeholders/project-02.jpg",
    galleryImages: [
      "/placeholders/project-02.jpg",
      "/placeholders/project-02-detail-1.jpg",
      "/placeholders/project-02-detail-2.jpg",
    ],
    metrics: [
      {
        value: "12 Floors",
        label: "IT Building Scale",
      },
      {
        value: "Balewadi",
        label: "Pune Tech Corridor",
      },
      {
        value: "1-Year",
        label: "Direct Warranty Coverage",
      },
    ],
    brief: {
      overview:
        "High-capacity modular workstation and cabin furniture deployment across a 12-floor IT building at Balewadi, Pune—engineered for clean cable routing, acoustic screening, and scalable team layouts.",
      spaceDetails: "12-floor IT commercial building floor plates",
      headcountTarget: "Multi-tenant IT engineering & management teams",
    },
    challenge: {
      summary:
        "Executing repeatable modular framing and power/data routing alignment across 12 consecutive IT floors under synchronized schedule milestones.",
      keyPoints: [
        "Supporting high-density straight and curvilinear workstation runs with clean under-desk cable management",
        "Balancing open-plan collaboration with acoustic divider and glass partition cabins",
        "Minimizing vertical freight bottlenecks during multi-floor staging",
      ],
    },
    whatWeDid: {
      summary:
        "Dreamz deployed precision modular workstation systems featuring aluminium-frame soft board panels, acrylic/sandwich glass dividers, under-desk cable trays, mobile pedestals, and cabin tables.",
      executionPoints: [
        "Laser-levelled structural workstation frames across long open-plan IT bays",
        "Installed modular divider screens (soft board, marker board, and sandwich glass options) with lockable pedestals",
        "Outfitted executive cabins, reception counters, and meeting tables across floors",
      ],
    },
    outcome: {
      summary:
        "Delivered standardized, IT-ready modular floors across the 12-floor Balewadi complex with zero vendor finger-pointing.",
      keyPoints: [
        "Wire-free desk aesthetics engineered for immediate IT commissioning",
        "Single point of contact maintained from layout planning through final punch-list sign-off",
      ],
    },
    warrantyNote:
      "Covered under Dreamz 1-year warranty. Water and fire damage are not covered.",
  },
  {
    id: "project-03",
    slug: "sprint-spaces-noida-kolkata",
    title: "Sprint Work Spaces — Noida & Kolkata Rollout",
    category: "turnkey",
    categoryLabel: "Turnkey Handover",
    clientType: "Sprint Work Spaces",
    location: "Noida & Kolkata",
    featured: true,
    heroImage: "/placeholders/project-03.jpg",
    galleryImages: [
      "/placeholders/project-03.jpg",
      "/placeholders/project-03-detail-1.jpg",
      "/placeholders/project-03-detail-2.jpg",
    ],
    metrics: [
      {
        value: "15,000+",
        label: "Sq. Ft. in Noida (2 Floors)",
      },
      {
        value: "2 Cities",
        label: "Noida & Kolkata (2 Floors Each)",
      },
      {
        value: "1-Year",
        label: "Direct Warranty Coverage",
      },
    ],
    brief: {
      overview:
        "Multi-city managed workspace deployments for Sprint Work Spaces—covering 2 floors (15,000 sq. ft.) in Noida and a 2-floor managed office center in Kolkata.",
      spaceDetails: "2 floors (15,000 sq. ft.) in Noida + 2 floors in Kolkata",
      headcountTarget: "Managed coworking enterprises & client member suites",
    },
    challenge: {
      summary:
        "Replicating consistent managed-workspace aesthetics, reception branding, and durable daily-use furniture across geographically distant hubs in North and East India.",
      keyPoints: [
        "Coordinating inter-state freight logistics cleanly into commercial towers in Noida and Kolkata",
        "Combining high-density workstation bays with reception counters, meeting rooms, and shared storage lockers",
        "Meeting strict tenant launch dates for managed coworking openings",
      ],
    },
    whatWeDid: {
      summary:
        "Dreamz took end-to-end responsibility for sourcing, inter-city dispatch, and on-site installation of custom workstations, acoustic booths, meeting tables, reception counters, and pedestals.",
      executionPoints: [
        "Supplied straight and curvilinear workstations with marker & soft board divider panels",
        "Built reception counters, conference rooms, collaborative meeting pods, and lockable pedestals",
        "Deployed Dreamz installation supervision in both Noida and Kolkata for consistent finish quality",
      ],
    },
    outcome: {
      summary:
        "Both multi-floor Sprint Work Spaces hubs opened ready for immediate enterprise member occupancy.",
      keyPoints: [
        "Uniform furniture specification maintained across Noida and Kolkata centers",
        "Delivered on committed handover milestones with full 1-year warranty coverage",
      ],
    },
    turnkeyBeforeAfter: {
      beforeImage: "/placeholders/project-03-before.jpg",
      afterImage: "/placeholders/project-03.jpg",
      caption:
        "From initial site staging to a fully furnished, enterprise-ready multi-floor managed workspace.",
    },
    warrantyNote:
      "Covered under Dreamz 1-year warranty. Water and fire damage are not covered.",
  },
  {
    id: "project-04",
    slug: "al-monte-it-office-kharadi-pune",
    title: "Al Monte — 20,000 Sq. Ft. IT Office Fit-Out",
    category: "commercial-furniture",
    categoryLabel: "Commercial Furniture",
    clientType: "IT Enterprise at Al Monte",
    location: "Kharadi, Pune",
    featured: true,
    heroImage: "/placeholders/project-04.jpg",
    galleryImages: [
      "/placeholders/project-04.jpg",
      "/placeholders/project-04-detail-1.jpg",
    ],
    metrics: [
      {
        value: "20,000",
        label: "Sq. Ft. Complete IT Office",
      },
      {
        value: "Kharadi",
        label: "Pune IT Corridor",
      },
      {
        value: "1-Year",
        label: "Direct Warranty Coverage",
      },
    ],
    brief: {
      overview:
        "Complete commercial office furniture specification, delivery, and assembly for a 20,000 sq. ft. IT office at Al Monte, Kharadi—covering workstations, executive cabins, conference tables, and storages.",
      spaceDetails: "20,000 sq. ft. commercial IT floor plate",
      headcountTarget: "Software engineering, leadership & client operations teams",
    },
    challenge: {
      summary:
        "Integrating high-capacity open workstation bays alongside executive MD/cabin desks, training rooms, and boardrooms within a cohesive visual language.",
      keyPoints: [
        "Matching laminate, steel frame, and acoustic panel finishes across multiple furniture categories",
        "Integrating concealed table power access in conference and meeting tables",
        "Zero-damage delivery and tight assembly tolerance across 20,000 sq. ft.",
      ],
    },
    whatWeDid: {
      summary:
        "Curated and deployed a full commercial furniture suite—combining modular workstations, MD & cabin tables, conference & boardroom tables, training tables, pedestals, and tall storage units.",
      executionPoints: [
        "Planned furniture density and walkway clearances directly against the Kharadi floor plate",
        "Delivered acrylic-panel and soft-board workstations paired with matching mobile pedestals",
        "Completed precision on-site assembly, levelling, and final joint walkthrough",
      ],
    },
    outcome: {
      summary:
        "A cohesive 20,000 sq. ft. IT workplace in Kharadi delivered turnkey-ready with one accountable partner.",
      keyPoints: [
        "All workstations, cabins, and conference rooms inspected and signed off",
        "Full 1-year warranty coverage active from handover date",
      ],
    },
    warrantyNote:
      "Covered under Dreamz 1-year warranty. Water and fire damage are not covered.",
  },
  {
    id: "project-05",
    slug: "tcs-empire-it-park-airoli-mumbai",
    title: "TCS IT Office — Empire IT Park",
    category: "modular",
    categoryLabel: "Modular Systems",
    clientType: "TCS IT Office",
    location: "Empire IT Park, Airoli, Navi Mumbai",
    featured: false,
    heroImage: "/placeholders/solution-modular.jpg",
    galleryImages: [
      "/placeholders/solution-modular.jpg",
      "/placeholders/project-02-detail-1.jpg",
    ],
    metrics: [
      {
        value: "Airoli",
        label: "Empire IT Park, Navi Mumbai",
      },
      {
        value: "Enterprise",
        label: "IT Campus Standards",
      },
      {
        value: "1-Year",
        label: "Direct Warranty Coverage",
      },
    ],
    brief: {
      overview:
        "Enterprise modular workstation and office furniture execution for the TCS IT Office at Empire IT Park, Airoli, Navi Mumbai—built to strict corporate durability and cable management standards.",
      spaceDetails: "Enterprise IT campus floor plate at Empire IT Park",
      headcountTarget: "Enterprise IT & delivery engineering teams",
    },
    challenge: {
      summary:
        "Delivering inside a major IT SEZ/campus environment with strict freight gate scheduling, safety norms, and zero-tolerance finish inspection.",
      keyPoints: [
        "Coordinating campus dock passes and off-peak freight elevator slots at Empire IT Park",
        "Strict adherence to structural stability, cable tray clearance, and edge-banding tolerances",
      ],
    },
    whatWeDid: {
      summary:
        "Executed scheduled batch deliveries and precision assembly of heavy-duty modular workstations, acoustic partition panels, pedestals, and collaborative meeting tables.",
      executionPoints: [
        "Supplied standardized modular desk frames with integrated under-desk wire raceways",
        "Supervised complete on-site levelling, fastener torque checks, and floor cleanup",
      ],
    },
    outcome: {
      summary:
        "Delivered a compliant, enterprise-grade IT workspace floor at Empire IT Park ready for immediate team onboarding.",
      keyPoints: [
        "Passed campus facility safety and finish inspections on schedule",
        "Backed by Dreamz 1-year direct warranty coverage",
      ],
    },
    warrantyNote:
      "Covered under Dreamz 1-year warranty. Water and fire damage are not covered.",
  },
  {
    id: "project-06",
    slug: "aet-laboratories-hyderabad",
    title: "AET Laboratories — 3-Floor Corporate Building",
    category: "commercial-furniture",
    categoryLabel: "Commercial Furniture",
    clientType: "AET Laboratories",
    location: "Hyderabad, Telangana",
    featured: false,
    heroImage: "/placeholders/solution-commercial.jpg",
    galleryImages: [
      "/placeholders/solution-commercial.jpg",
      "/placeholders/project-04-detail-1.jpg",
    ],
    metrics: [
      {
        value: "3 Floors",
        label: "Full Corporate Building",
      },
      {
        value: "Hyderabad",
        label: "Telangana Deployment",
      },
      {
        value: "1-Year",
        label: "Direct Warranty Coverage",
      },
    ],
    brief: {
      overview:
        "Multi-floor commercial furniture and modular workstation deployment for AET Laboratories across a 3-floor corporate building in Hyderabad.",
      spaceDetails: "3-floor corporate administration and technical office building",
      headcountTarget: "Corporate leadership, R&D admin & operations teams",
    },
    challenge: {
      summary:
        "Managing long-haul inter-state freight logistics from Pune to Hyderabad while guaranteeing zero-damage arrival and synchronized 3-floor installation.",
      keyPoints: [
        "Coordinating protective transit packaging for executive cabin desks, conference tables, and glass panels",
        "Synchronizing all 3 floors with conference suites, storage lockers, and modular workstation clusters",
      ],
    },
    whatWeDid: {
      summary:
        "Specified, dispatched, and assembled modular workstations, MD & cabin desks, conference tables, meeting tables, pedestals, and lockers across all 3 levels.",
      executionPoints: [
        "Executed consolidated dispatch and staged vertical placement across all 3 floors",
        "Installed custom conference tables, storage cabinetry, and ergonomic workstation systems",
      ],
    },
    outcome: {
      summary:
        "Handed over a unified 3-floor corporate headquarters in Hyderabad under single-point accountability.",
      keyPoints: [
        "Complete building furniture scope delivered by a single accountable partner",
        "Backed by Dreamz 1-year direct warranty coverage",
      ],
    },
    warrantyNote:
      "Covered under Dreamz 1-year warranty. Water and fire damage are not covered.",
  },
];
