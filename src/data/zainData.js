export const SYSTEMS = [
  {
    id: 'fire',
    code: 'SYS-01',
    name: 'Fire Detection & Protection',
    shortName: 'Fire Safety',
    color: '#F88A32',
    accentGlow: 'rgba(248, 138, 50, 0.38)',
    position: [3.2, 0.85, 2.2],
    cameraPos: [6.4, 3.1, 5.2],
    summary:
      'Addressable & conventional fire alarm systems, UL/FM fire pump rooms, sprinkler & hydrant networks, and FM-200 suppression installed to NFPA and Oman Civil Defense standards.',
    deliverables: [
      'Addressable & Conventional Fire Alarm Systems',
      'Electric, Diesel & Jockey Fire Pump Rooms (UL/FM)',
      'Wet, Deluge, Dry & Pre-Action Sprinkler & Hydrant Networks',
      'FM-200 Clean-Agent, Foam & Wet Chemical Suppression',
      'Central Battery & Stand-Alone Emergency Lighting',
    ],
    sectors: ['Commercial Buildings', 'Industrial Plants', 'Hospitals', 'Hotels'],
    standard: 'ROP / Civil Defense & NFPA Aligned',
  },
  {
    id: 'cctv',
    code: 'SYS-02',
    name: 'CCTV & ELV Security Systems',
    shortName: 'CCTV & Security',
    color: '#38BDF8',
    accentGlow: 'rgba(56, 189, 248, 0.35)',
    position: [-3.2, 1.85, 2.1],
    cameraPos: [-6.2, 3.8, 5.1],
    summary:
      'State-of-the-art IP CCTV surveillance, access control, automatic gate barriers, structured & fiber optic cabling, and integrated ELV/IT infrastructure.',
    deliverables: [
      '4K IP Dome, Bullet & PTZ Camera Arrays',
      'Access Control & Automatic Gate Barriers',
      'Structured Cabling & Fiber Optical Backbone',
      'Data, Voice, Call Monitoring & IT Solutions',
    ],
    sectors: ['Offices', 'Warehouses', 'Retail Stores', 'Residential'],
    standard: 'ONVIF / Enterprise ELV & IP Security',
  },
  {
    id: 'electrical',
    code: 'SYS-03',
    name: 'Electrical Engineering',
    shortName: 'Electrical',
    color: '#FACC15',
    accentGlow: 'rgba(250, 204, 21, 0.34)',
    position: [3.1, 1.45, -2.3],
    cameraPos: [6.1, 3.4, -5.2],
    summary:
      'Comprehensive commercial, industrial, and residential electrical installations — from power distribution and plant upgrades to office fit-outs and emergency repairs.',
    deliverables: [
      'Commercial & Industrial Power Distribution (MDB/SMDB)',
      'Offices, Showrooms & Retail Fit-Out Works',
      'Industrial Plant Upgrades & Maintenance',
      'Testing, Earthing & 24/7 Emergency Repairs',
    ],
    sectors: ['Industrial Plants', 'Commercial Buildings', 'Residential Villas', 'Showrooms'],
    standard: 'Oman Electrical Standards & IEC',
  },
  {
    id: 'plumbing',
    code: 'SYS-04',
    name: 'Plumbing & Water Networks',
    shortName: 'Plumbing',
    color: '#2DD4BF',
    accentGlow: 'rgba(45, 212, 191, 0.34)',
    position: [-3.1, 0.75, -2.3],
    cameraPos: [-6.0, 2.9, -5.2],
    summary:
      'Full-spectrum residential, commercial, and industrial plumbing design, installation, and maintenance with real 24/7 emergency response across Oman.',
    deliverables: [
      'Twin Variable-Speed Booster Pump Sets & Supply Networks',
      'Bathroom, Kitchen & Renovation Plumbing Works',
      'Leak Detection, Burst Pipe & Geyser Replacement',
      'Blocked Drain Clearing & Hydrostatic Testing',
    ],
    sectors: ['Residential Villas', 'Hotels', 'Commercial Buildings', 'Industrial'],
    standard: 'BS EN / International Plumbing Codes',
  },
  {
    id: 'lpg',
    code: 'SYS-05',
    name: 'LPG Gas Systems',
    shortName: 'LPG Systems',
    color: '#FB7185',
    accentGlow: 'rgba(251, 113, 133, 0.35)',
    position: [0.0, 0.7, 3.6],
    cameraPos: [2.8, 3.0, 7.2],
    summary:
      'Design, supply, installation, testing, commissioning, and preventive maintenance of LPG systems with automated leak detection and statutory compliance across Oman.',
    deliverables: [
      'Bulk Tank & Multi-Cylinder Manifold Design & Supply',
      'Seamless Piping & Pressure Regulation Stations',
      'Automated Gas Leak Detection & Solenoid Shutoff',
      'Testing, Commissioning & Preventive Maintenance',
    ],
    sectors: ['Hotels', 'Commercial Kitchens', 'Residential', 'Industrial Plants'],
    standard: 'NFPA 58 / Civil Defense Safety Compliance',
  },
];

export const STATS = [
  { value: '5+', label: 'Years Experience in Oman (Est. 2021)' },
  { value: '200+', label: 'Projects Completed Across Sectors' },
  { value: '100+', label: 'Commercial, Industrial & Public Clients' },
  { value: '24/7', label: 'Emergency Support & Maintenance' },
];

export const PRODUCTS = [
  'Fire Pump Controllers',
  'FM-200 Systems',
  'Fire Alarm Panels',
  'Fire Extinguishers',
  'Fire Hydrant Equipment',
  'Fire Pumps (UL/FM)',
  'Fire Cabinets',
  'Fire Hose Reels',
  'Fire Detection Equipment',
  'Emergency Lights',
  'Smoke Detectors',
  'Suppression Systems',
];

export const BRANDS = [
  'Tyco',
  'Honeywell',
  'Gent',
  'NAFFCO',
  'Dahua',
  'AL Aman',
  'Elite',
  'Bonfire',
  'SHIELD',
];

export const PRODUCT_BRANDS = {
  'Fire Detection & Alarm Panels': ['SHIELD', 'Gent', 'NAFFCO', 'Dahua', 'Honeywell'],
  'Fire Protection, Pumps & FM-200': ['Tyco', 'AL Aman', 'NAFFCO', 'Elite', 'Bonfire'],
};

export const INDUSTRIES = [
  'Commercial Buildings',
  'Industrial Plants',
  'Factories',
  'Warehouses',
  'Residential Villas',
  'Government Buildings',
  'Hospitals',
  'Hotels',
  'Retail Stores',
  'Office Buildings',
];

export const WHY_CHOOSE_US = [
  'Experienced Engineering Team',
  'Certified Professionals',
  'Latest Fire Safety Technologies',
  'International Standards',
  'High Quality Products',
  'Reliable After Sales Support',
  'Fast Response Time',
  'Competitive Pricing',
  'Safety Focused Operations',
];

export const CORE_VALUES = [
  'Quality',
  'Integrity',
  'Professionalism',
  'Safety',
  'Innovation',
  'Reliability',
];

export const PROCESS_STEPS = [
  'Consultation',
  'Site Survey',
  'System Design',
  'Engineering Approval',
  'Material Supply',
  'Installation',
  'Testing',
  'Commissioning',
  'Inspection',
  'Training',
];

export const ETHOS_HEADLINE = 'Do it once, do it right!';

export const ETHOS = [
  { title: 'Think efficiency', text: 'Is there a way to get the job done more efficiently?' },
  { title: 'Enjoy what you do', text: 'We believe everyone should enjoy what they do. Every action has an effect on others.' },
  { title: 'Earn recommendations', text: 'Every job well done results in our clients recommending us to their friends and family.' },
  { title: 'Meet and greet', text: 'Let clients know who we are and what we do. Be polite.' },
  { title: 'Tidy workplace', text: 'Tools and vehicles tidy and clean. Always leave the site as tidy as we find it, or better.' },
  { title: 'Accountability', text: 'We are accountable for our actions. If something needs fixing, we get it done.' },
];

export const QUALITY_POLICY = [
  'High standards of service in fire detection and protection, electrical, plumbing and CCTV systems.',
  'High customer satisfaction through quality products and services.',
  'Continued research into improving our products and services.',
  'Quality inspection of all materials, machines and equipment used on each project.',
  'Verifying and validating both existing and new programs.',
  'Regular internal quality audits and management reviews.',
  'Site quality procedures well communicated among all employees.',
];

export const SAFETY_POLICY = [
  'A safe workplace: environment, facilities, equipment and substances under safe systems of work.',
  'Defensive driving techniques by all car drivers and machinery operators.',
  'Continuous monitoring of safety policy effectiveness.',
  'Personal responsibility: everyone avoids and prevents hazards to themselves and others.',
  'Safety as a line management responsibility.',
];

export const WORKFORCE = [
  'CEO',
  'GM',
  'Managers',
  'Accounts',
  'Sales',
  'Maintenance',
  'Projects Engineer',
  'Supervisor / Technician',
  'Labours',
];

export const LIFECYCLE_STEPS = [
  {
    step: '01',
    title: 'Design & Engineering',
    desc: 'Consultation, site survey, hydraulic & load calculations, CAD/3D coordination, and authority-ready technical submittals.',
  },
  {
    step: '02',
    title: 'Certified Supply',
    desc: 'Sourcing UL/FM, LPCB, and Oman-approved equipment from Tyco, Honeywell, Gent, NAFFCO, Dahua, AL Aman, SHIELD, and Elite.',
  },
  {
    step: '03',
    title: 'Precision Installation',
    desc: 'Dedicated MEP and life-safety technicians executing clean, code-compliant site installation on schedule.',
  },
  {
    step: '04',
    title: 'Testing & QA',
    desc: 'Hydrostatic pressure tests, loop diagnostics, insulation resistance, and fail-safe interlock checks.',
  },
  {
    step: '05',
    title: 'Commissioning & Training',
    desc: 'Full system integration, witness inspections, Civil Defense handover, and operator training.',
  },
  {
    step: '06',
    title: 'Service & Maintenance',
    desc: 'Preventive AMC inspections, 24/7 emergency callout support, and lifecycle reliability across Oman.',
  },
];

export const PROJECTS = [
  {
    id: 'al-madina-complex',
    title: 'Al Madina Complex Fire Protection',
    category: 'Fire Protection',
    location: 'Muscat, Oman',
    year: '2024',
    client: 'Al Madina Group',
    status: 'completed',
    description: 'Complete fire protection system design, supply & installation with diesel fire pump, piping, and control panel.',
    image: '/assets/projects/project-diesel-fire-pump-installation.webp',
  },
  {
    id: 'royal-hospital-salalah',
    title: 'Royal Hospital Fire Detection Upgrade',
    category: 'Fire Detection',
    location: 'Salalah, Oman',
    year: '2024',
    client: 'Ministry of Health',
    status: 'completed',
    description: 'Addressable fire alarm system & emergency lighting upgrade for critical healthcare operations.',
    image: '/assets/projects/project-reinforced-concrete-commercial.webp',
  },
  {
    id: 'sohar-industrial-electrical',
    title: 'Sohar Industrial Zone Electrical',
    category: 'Electrical',
    location: 'Sohar, Oman',
    year: '2023',
    client: 'Sohar Industrial Estate',
    status: 'completed',
    description: 'Industrial power distribution, pump room electrical integration, and switchgear infrastructure.',
    image: '/assets/projects/project-fire-pump-room-installation.webp',
  },
  {
    id: 'al-mouj-villa-cctv',
    title: 'Al Mouj Villa CCTV Installation',
    category: 'CCTV',
    location: 'Muscat, Oman',
    year: '2024',
    client: 'Private Client',
    status: 'completed',
    description: 'HD IP CCTV surveillance system with remote monitoring and structured cabling.',
    image: '/assets/projects/project-completed-commercial-residential.webp',
  },
  {
    id: 'hala-hotel-suites',
    title: 'HALA HOTEL SUITES — Fire Safety System',
    category: 'Fire Protection',
    location: 'Muscat, Oman',
    year: '2023',
    client: 'Hospitality Group',
    status: 'completed',
    description: 'Sprinkler system, hydrants, and fire pump room supporting modern hotel operations.',
    image: '/assets/projects/project-hala-hotel-suites.webp',
  },
  {
    id: 'duqm-warehouse-fire',
    title: 'Duqm Warehouse Fire Protection',
    category: 'Fire Protection',
    location: 'Duqm, Oman',
    year: '2024',
    client: 'Duqm Logistics',
    status: 'completed',
    description: 'Large-span industrial warehouse sprinkler & fire suppression systems.',
    image: '/assets/projects/project-industrial-warehouse-factory.webp',
  },
  {
    id: 'barka-fire-pump-room',
    title: 'Fire Pump Room — Barka',
    category: 'Fire Protection',
    location: 'Barka, South Al Batinah',
    year: '2024',
    client: 'Commercial Facility',
    status: 'completed',
    description: 'High-capacity fire protection pump room engineered, piped, tested, and commissioned.',
    image: '/assets/projects/project-fire-pump-room-barka.webp',
  },
  {
    id: 'nizwa-fort-detection',
    title: 'Nizwa Fort Fire Detection System',
    category: 'Fire Detection',
    location: 'Nizwa, Oman',
    year: '2025',
    client: 'Ministry of Heritage & Tourism',
    status: 'ongoing',
    description: 'Heritage building addressable fire detection & alarm system.',
    image: '/assets/projects/project-multistory-commercial-scaffolding.webp',
  },
  {
    id: 'ibri-industrial-electrical',
    title: 'Ibri Industrial City Electrical Infrastructure',
    category: 'Electrical',
    location: 'Ibri, Oman',
    year: '2025',
    client: 'Ibri Industrial Estate',
    status: 'ongoing',
    description: 'High-voltage power distribution, pump room automation & substation installation.',
    image: '/assets/projects/project-fire-pump-room-oman.webp',
  },
  {
    id: 'sur-corniche-cctv',
    title: 'Sur Corniche CCTV Surveillance Project',
    category: 'CCTV',
    location: 'Sur, Oman',
    year: '2025',
    client: 'Sur Municipality',
    status: 'ongoing',
    description: 'Public area CCTV surveillance & centralized monitoring system.',
    image: '/assets/projects/project-commercial-office-glass.webp',
  },
];

export const PROJECT_GALLERY = [
  { title: 'Diesel & Electric Fire Pump Room', image: '/assets/projects/project-fire-pump-room-diesel-electric.webp', tag: 'Pump Room' },
  { title: 'Electric Fire Pump & Isolation Valves', image: '/assets/projects/project-electric-fire-pump.webp', tag: 'Fire Protection' },
  { title: 'Diesel Fire Pump Set & Control Panel', image: '/assets/projects/project-diesel-fire-pump-set.webp', tag: 'Commissioning' },
  { title: 'Fire Water Storage Tank & Piping', image: '/assets/projects/project-fire-water-storage-tank.webp', tag: 'Water Supply' },
  { title: 'Outdoor Fire Pump Station', image: '/assets/projects/project-outdoor-fire-pump-station.webp', tag: 'Industrial' },
  { title: 'Pump Control Panel Integration', image: '/assets/projects/project-pump-control-panel.webp', tag: 'Controls' },
  { title: 'Steel Frame Warehouse Facility', image: '/assets/projects/project-steel-frame-warehouse.webp', tag: 'Warehouse' },
  { title: 'Commercial & Residential Complex', image: '/assets/projects/project-residential-apartment-final.webp', tag: 'Residential' },
];

export const CERTIFICATIONS = [
  {
    title: 'ISO 9001:2015',
    subtitle: 'Quality Management System',
    description: 'Ensuring consistent quality across engineering design, material supply, installation, and maintenance.',
  },
  {
    title: 'ISO 14001:2015',
    subtitle: 'Environmental Management',
    description: 'Demonstrating our commitment to environmentally responsible site execution and operations.',
  },
  {
    title: 'ISO 45001:2018',
    subtitle: 'Occupational Health & Safety',
    description: 'Protecting our workforce, subcontractors, and clients through zero-harm safety systems.',
  },
  {
    title: 'Oman Civil Defense Approval',
    subtitle: 'Statutory Authority License',
    description: 'Official approval from Oman Civil Defense & ROP for fire alarm, firefighting, and LPG system installation.',
  },
  {
    title: 'Manufacturer Certifications',
    subtitle: 'Honeywell · Gent · Tyco · NAFFCO',
    description: 'Engineers trained and certified by leading global fire & ELV equipment manufacturers.',
  },
  {
    title: 'Quality Assurance & Testing',
    subtitle: 'NFPA & BS5839 Protocols',
    description: 'Rigorous hydrostatic testing, loop diagnostics, and commissioning protocols on every project.',
  },
];

export const CERTIFICATE_GALLERY = [
  {
    src: '/assets/certificates/fire-extinguisher-license-oman.webp',
    title: 'Fire Extinguishers License — Oman',
    category: 'Civil Defense License',
    orientation: 'portrait',
  },
  {
    src: '/assets/certificates/fire-alarm-installation-oman.webp',
    title: 'Installation of Fire Fighting & Fire Alarm (FFFA)',
    category: 'Authorized Contractor',
    orientation: 'portrait',
  },
  {
    src: '/assets/certificates/lpg-system-certification-oman.webp',
    title: 'LPG System Certification — Oman',
    category: 'Gas Safety Approval',
    orientation: 'landscape',
  },
];

export const COMPLIANCE_STANDARDS = [
  'NFPA 72 — National Fire Alarm and Signaling Code',
  'NFPA 20 — Installation of Stationary Pumps for Fire Protection',
  'NFPA 13 — Installation of Sprinkler Systems',
  'BS 5839 — Fire Detection and Fire Alarm Systems (British Standard)',
  'Oman Civil Defense & ROP Regulations',
  'International Building Code (IBC)',
  'LEED Certification Support',
];

export const COMPANY_INFO = {
  name: 'ZAIN TECHNICAL & INTEGRATED SERVICES LLC',
  shortName: 'ZAIN TECHNICAL',
  established: '2021',
  address: {
    area: 'P.O.Box: 124, P.C: 122, Barka, Sumuhan',
    region: 'South Al Batinah',
    country: 'Sultanate of Oman',
    near: 'Near ROP Barka',
  },
  location: 'P.O.Box: 124, P.C: 122, Barka, Sumuhan, South Al Batinah, Sultanate of Oman (Near ROP Barka)',
  workingHours: 'Sunday - Thursday: 8:00 AM - 6:00 PM',
  phones: [
    { display: '+968 9214 4367', href: 'tel:+96892144367' },
    { display: '+968 7174 4429', href: 'tel:+96871744429' },
  ],
  email: 'info@zaintechoman.com',
  emails: [
    'info@zaintechoman.com',
    'zainprojectsoman@gmail.com',
    'zaintechnicaloman@gmail.com',
  ],
  website: 'https://zaintechoman.com',
};
