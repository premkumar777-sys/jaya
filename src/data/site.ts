export type ImageSlot = {
  /** Replace with "/images/your-file.jpg" once Jayalaxmi shares the approved photograph */
  src: string | null;
  alt: string;
  plateCode: string;
  label: string;
  hint: string;
  aspect: "portrait" | "landscape" | "square" | "wide" | "tall";
  tone?: "ivory" | "burgundy" | "charcoal" | "linen";
  objectPosition?: string;
};

export type NavItem = {
  label: string;
  href: string;
  shortLabel?: string;
};

export type TimelineEntry = {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  category: "leadership" | "education" | "international" | "recognition" | "speaking";
};

export type WorkPillar = {
  numeral: string;
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  focusPoints: string[];
  attributionNote?: string;
  plate: ImageSlot;
};

export type LeadershipMetric = {
  figure: string;
  label: string;
  period: string;
  context: string;
};

export type AwardEntry = {
  id: string;
  year: string;
  title: string;
  organisation: string;
  location?: string;
  category: "International" | "National & State" | "Academic & Community";
  featured?: boolean;
  summary: string;
  sourceUrl?: string;
  sourceLabel?: string;
  confirmNote?: string;
};

export type EngagementEntry = {
  id: string;
  date: string;
  year: string;
  title: string;
  organisation: string;
  location: string;
  role: string;
  roleType: "speaker" | "panelist" | "participant" | "presenter" | "guest" | "diplomatic";
  summary: string;
  note?: string;
  link?: string;
  linkLabel?: string;
};

export type MediaItem = {
  id: string;
  type: "Video" | "Press";
  outlet: string;
  title: string;
  date: string;
  summary: string;
  url: string;
  featured?: boolean;
  youtubeId?: string;
};

export type GalleryItem = {
  id: string;
  category:
    | "Portraits"
    | "Children's Parliament & Community"
    | "TEDx & Conferences"
    | "Awards & Recognition"
    | "International & Diplomatic";
  title: string;
  caption: string;
  location: string;
  year: string;
  plate: ImageSlot;
};

export const SITE = {
  name: "Jayalaxmi Aripina",
  monogram: "JA",
  descriptor: "Youth Advocate · TEDx Speaker · Young Trustbuilder of the Year 2026",
  descriptorItems: [
    "Youth Advocate",
    "TEDx Speaker",
    "Young Trustbuilder of the Year 2026",
  ],
  location: "Hyderabad, Telangana, India",
  headline: "My voice. My journey. My purpose.",
  intro:
    "I work to strengthen the voices of children and communities that are often left out of public decision-making.",
  positioning:
    "A youth advocate working at the intersection of child leadership, sanitation worker dignity and grassroots governance—connecting community experiences with public decision-making.",
  pullQuote:
    "Children are not merely beneficiaries of public policy; they are citizens who can identify problems, build evidence, deliberate collectively and engage decision-makers.",
  email: null as string | null, // Set to e.g. "contact@jayalaxmiaripina.com" once confirmed by Jayalaxmi
  emailPlaceholderLabel: "Professional email to be confirmed",
  domain: "https://jayalaxmiaripina.com",
  social: {
    linkedin: "https://in.linkedin.com/in/jayalaxmi-aripina-444056286",
    instagram: "https://www.instagram.com/jayaaripina/",
    tedx: "https://www.youtube.com/watch?v=57EYkSJewZ4",
    msiNewsdesk: "https://msihyd.org/news/newsdesk",
  },
  coreAreas: [
    "Child leadership and participation",
    "Sanitation worker rights and dignity",
    "Grassroots governance",
    "Education",
    "Community-led advocacy",
  ],
  heroPlate: {
    src: "/images/jayalaxmi-tedx-stage.jpg",
    alt: "Jayalaxmi Aripina speaking on stage at TEDxTRP",
    plateCode: "PLATE 01",
    label: "Hero Portrait",
    hint: "High-resolution vertical portrait (3:4), natural light, calm authoritative presence.",
    aspect: "portrait",
    tone: "burgundy",
    objectPosition: "center 28%",
  } satisfies ImageSlot,
  aboutPlate: {
    src: "/images/jayalaxmi-portrait.jpg",
    alt: "Portrait of Jayalaxmi Aripina",
    plateCode: "PLATE 02",
    label: "Editorial Portrait",
    hint: "Three-quarter portrait photograph in warm natural light for the biography spread.",
    aspect: "portrait",
    tone: "linen",
    objectPosition: "center 55%",
  } satisfies ImageSlot,
};

export const NAVIGATION: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "My Journey", href: "/about", shortLabel: "Journey" },
  { label: "My Work", href: "/work", shortLabel: "Work" },
  { label: "Recognition", href: "/recognition" },
  { label: "Speaking", href: "/speaking" },
  { label: "Media & Press", href: "/media", shortLabel: "Media" },
  { label: "Gallery", href: "/gallery" },
  { label: "Connect", href: "/contact" },
];

export const HOME_FEATURE_LINKS = [
  {
    index: "01",
    title: "Explore My Journey",
    subtitle: "Biography, education & milestones",
    href: "/about",
    detail: "From age thirteen in Hyderabad to international trustbuilding recognition.",
  },
  {
    index: "02",
    title: "My Work",
    subtitle: "Child leadership, dignity & governance",
    href: "/work",
    detail: "Connecting community realities with accountable public decision-making.",
  },
  {
    index: "03",
    title: "Recognition",
    subtitle: "Awards & global fellowships (2022–2026)",
    href: "/recognition",
    detail: "Led by Young Trustbuilder of the Year 2026, Initiatives of Change International.",
  },
  {
    index: "04",
    title: "Media & Press",
    subtitle: "TEDxTRP talk & national coverage",
    href: "/media",
    detail: "Features in The Times of India, Deccan Chronicle, The Pioneer & The Logical Indian.",
  },
  {
    index: "05",
    title: "Connect",
    subtitle: "Speaking, media & collaborations",
    href: "/contact",
    detail: "Invite Jayalaxmi for lectures, panels, institutional dialogues and press inquiries.",
  },
];

export const SHORT_BIO =
  "Jayalaxmi Aripina is a youth advocate, TEDx speaker and the 2026 Young Trustbuilder of the Year, recognised by Initiatives of Change International. A first-generation learner from a sanitation-worker family in Hyderabad, she works with children from marginalised communities to strengthen their participation in democratic processes and local governance. Through her association with Montfort Social Institute and the Hyderabad City Children’s Parliament, she has supported children to identify issues in their neighbourhoods, gather evidence, develop resolutions and engage with public representatives and officials. Her areas of engagement include child rights, education, sanitation worker dignity and grassroots leadership. She is an alumna of St. Francis College for Women and the Indian School of Development Management.";

export const LONG_BIO_PARAGRAPHS = [
  "I am Jayalaxmi Aripina, a youth advocate from Hyderabad, working at the intersection of child leadership, sanitation worker dignity and grassroots governance.",
  "I come from a family engaged in door-to-door waste collection. Growing up, I experienced the realities of this work closely while balancing family responsibilities and education. That experience shaped the questions I ask about dignity, access to public services and whose voices are heard in decisions that affect everyday life.",
  "My association with Montfort Social Institute began when I was thirteen. I became involved in the Children’s Parliament and was elected Prime Minister of the Hyderabad City Children’s Parliament. The platform helped me understand that children are not merely beneficiaries of public policy; they are citizens who can identify problems, build evidence, deliberate collectively and engage decision-makers.",
  "Working alongside children from marginalised neighbourhoods, I have been part of efforts to take community concerns to public representatives and officials. These experiences strengthened my commitment to child participation, education, sanitation worker rights and accountable grassroots governance.",
  "I am a Gandhi-King Scholarly Exchange Initiative Scholar (2023), a TEDx speaker and the recipient of the Initiatives of Change International Young Trustbuilder of the Year 2026 award. I see recognition not as an endpoint, but as an opportunity to bring greater attention to the leadership and ideas already present in our communities. My long-term aspiration is to contribute to public service and help make institutions more accessible, responsive and democratic.",
];

export const EDUCATION = [
  {
    period: "Completed October 2025",
    qualification: "Development Management Studies",
    institution: "Indian School of Development Management (ISDM)",
    location: "Noida, India",
    note: "Exact formal award/qualification wording to be confirmed before final publication.",
  },
  {
    period: "Undergraduate Degree",
    qualification: "B.A. in Economics, Public Administration and Social Management",
    institution: "St. Francis College for Women",
    location: "Hyderabad, India",
    note: "Served as President, Smile Club (2024–2025); recipient of the Best Usage of Library Award (2024).",
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    year: "Early Years",
    title: "Association with Montfort Social Institute",
    subtitle: "Age thirteen · Hyderabad",
    description:
      "Began participating in community-based children’s forums through Montfort Social Institute, building an early grounding in civic dialogue, rights and collective action.",
    category: "leadership",
  },
  {
    year: "2019",
    title: "Prime Minister, Hyderabad City Children’s Parliament",
    subtitle: "Elected leadership · Extended term during the pandemic",
    description:
      "Elected to lead the Hyderabad City Children’s Parliament, supporting neighbourhood parliaments to document local issues, draft resolutions and engage civic authorities.",
    category: "leadership",
  },
  {
    year: "2022",
    title: "Provisional / World Children’s Parliament & National Recognition",
    subtitle: "Global youth representation · India",
    description:
      "Elected Prime Minister of the Provisional/World Children’s Parliament. Named among Top 3 Change-Makers in India (Delhi), one of 8 Strongest Women in Telangana, and Runner-up in the British High Commission #DayOfTheGirl Challenge.",
    category: "recognition",
  },
  {
    year: "2023",
    title: "Gandhi-King Scholarly Exchange Initiative",
    subtitle: "Scholar · United States",
    description:
      "Selected for the Gandhi-King Scholarly Exchange Initiative in the United States and participated as a panelist at the Emergent Future Conference in Panchgani, Maharashtra.",
    category: "international",
  },
  {
    year: "2024",
    title: "British Deputy High Commissioner for a Day & State Honours",
    subtitle: "Telangana & Andhra Pradesh · India",
    description:
      "Won the British Deputy High Commission #DayOfTheGirl initiative and served as British Deputy High Commissioner for a Day (November 2024). Received the Vishishta Mahila Puraskaram (Government of Telangana), met then U.S. Ambassador Eric Garcetti, presented research at SDGConf2024, and led neighbourhood stationery distribution and advocacy efforts.",
    category: "international",
  },
  {
    year: "2025",
    title: "ISDM Studies & TEDxTRP Speaker",
    subtitle: "October 2025 · National Visibility",
    description:
      "Completed Development Management studies at the Indian School of Development Management (ISDM). Delivered the TEDxTRP talk “From Garbage Collector to Changemaker: The Power of Education” and was profiled by The Pioneer.",
    category: "speaking",
  },
  {
    year: "2026",
    title: "Young Trustbuilder of the Year 2026",
    subtitle: "Initiatives of Change International · Kathmandu, Nepal",
    description:
      "Honoured with the 2026 Young Trustbuilder of the Year award at the IofC Annual Lecture and Trustbuilding Awards ceremony in November 2026, drawing coverage in Deccan Chronicle, The Logical Indian and The Times of India.",
    category: "recognition",
  },
];

export const WORK_PILLARS: WorkPillar[] = [
  {
    numeral: "I",
    slug: "childrens-parliament",
    title: "Children’s Parliament & Child Participation",
    eyebrow: "Civic Agency",
    summary:
      "Enabling children from underserved neighbourhoods to organise democratically, identify local priorities, deliberate together, prepare formal resolutions and engage public institutions as active citizens.",
    focusPoints: [
      "Supporting neighbourhood-level children’s parliaments to articulate everyday infrastructure, safety and learning concerns",
      "Mentoring young representatives to draft evidence-based resolutions rather than informal appeals",
      "Creating peer spaces where children build confidence in public speaking, listening and collective decision-making",
    ],
    plate: {
      src: null,
      alt: "Children's Parliament session in Hyderabad",
      plateCode: "PLATE 03",
      label: "Children’s Parliament",
      hint: "Wide documentary photograph of a Children's Parliament deliberation or meeting.",
      aspect: "landscape",
      tone: "linen",
    },
  },
  {
    numeral: "II",
    slug: "grassroots-governance",
    title: "Grassroots Governance",
    eyebrow: "Public Accountability",
    summary:
      "Bridging lived neighbourhood realities with formal democratic processes—through community-based problem identification, structured evidence gathering, representation and sustained dialogue with officials.",
    focusPoints: [
      "Systematic documentation of civic gaps experienced by marginalised urban settlements",
      "Preparing community delegations for constructive dialogue with elected representatives and municipal officials",
      "Advancing institutional responsiveness so public services reach communities with consistency and respect",
    ],
    plate: {
      src: null,
      alt: "Community dialogue on grassroots governance",
      plateCode: "PLATE 04",
      label: "Grassroots Governance",
      hint: "Photograph depicting community dialogue, civic representation or neighbourhood consultation.",
      aspect: "landscape",
      tone: "ivory",
    },
  },
  {
    numeral: "III",
    slug: "sanitation-worker-dignity",
    title: "Sanitation Worker Rights & Dignity",
    eyebrow: "Labour & Respect",
    summary:
      "Bringing sustained public attention to the recognition, safe working conditions, social protection and dignity of sanitation workers—informed by lived family experience rather than distant observation.",
    focusPoints: [
      "Reframing waste-collection and sanitation labour as essential civic work deserving safety, respect and fair recognition",
      "Drawing public and institutional attention to access to social protection and welfare entitlements",
      "Participating in worker-solidarity platforms and public conversations centred on dignity over charity",
    ],
    plate: {
      src: null,
      alt: "Dignity and visibility advocacy for sanitation workers",
      plateCode: "PLATE 05",
      label: "Sanitation Worker Dignity",
      hint: "Respectful documentary photograph celebrating community presence and voice.",
      aspect: "landscape",
      tone: "charcoal",
    },
  },
  {
    numeral: "IV",
    slug: "education-youth-leadership",
    title: "Education & Youth Leadership",
    eyebrow: "Access & Mentorship",
    summary:
      "Strengthening learning continuity, academic access and leadership pathways for children and young people from underserved communities—ensuring talent is met with practical tools and encouragement.",
    focusPoints: [
      "Mentoring children through the Hyderabad Children’s Parliament ecosystem",
      "Supporting slum-based education, learning continuity and advocacy initiatives",
      "Coordinating large-scale educational resource access, including stationery distribution across neighbourhood parliaments",
    ],
    plate: {
      src: "/images/jayalaxmi-community.jpg",
      alt: "Jayalaxmi Aripina with children during a neighbourhood community outreach initiative",
      plateCode: "PLATE 06",
      label: "Education & Mentoring",
      hint: "Photograph of learning sessions, workshops or stationery distribution with youth.",
      aspect: "portrait",
      tone: "burgundy",
      objectPosition: "center 78%",
    },
  },
  {
    numeral: "V",
    slug: "montfort-social-institute",
    title: "Association with Montfort Social Institute",
    eyebrow: "Collective & Individual Context",
    summary:
      "Jayalaxmi’s public journey is deeply rooted in her long-standing association with Montfort Social Institute (MSI), which began when she was thirteen. While MSI is an established organisation advancing social development and civic participation, this website represents Jayalaxmi’s personal public profile and voice.",
    focusPoints: [
      "Individual role: Elected youth leader, peer mentor, speaker, researcher and independent advocate speaking from lived experience",
      "Collective platform: Neighbourhood mobilisation, Children’s Parliament structures and institutional convening undertaken alongside MSI and community partners",
      "Transparency: Achievements shared here clearly distinguish Jayalaxmi’s direct participation and leadership from MSI’s broader organisational programmes",
    ],
    attributionNote:
      "For official institutional updates, reports and organisational initiatives of Montfort Social Institute, please visit the MSI Newsdesk.",
    plate: {
      src: null,
      alt: "Collaborative civic work associated with Montfort Social Institute",
      plateCode: "PLATE 07",
      label: "Community & Institutional Context",
      hint: "Group photograph of collaborative workshop or institutional forum.",
      aspect: "landscape",
      tone: "linen",
    },
  },
];

export const LEADERSHIP_METRICS: LeadershipMetric[] = [
  {
    figure: "1.5 Lakh",
    label: "Stationery Materials",
    period: "2024",
    context:
      "Led distribution of educational stationery materials across 30 slum-based children’s parliaments (as recorded in supplied achievements sheet).",
  },
  {
    figure: "30+",
    label: "Children Mentored",
    period: "2022–2023",
    context:
      "Mentored young leaders through Hyderabad Children’s Parliament (as recorded in supplied achievements sheet).",
  },
  {
    figure: "30",
    label: "Slum-Based Parliaments",
    period: "2023–2024",
    context:
      "Reached through education, stationery access and community advocacy initiatives.",
  },
  {
    figure: "2024–25",
    label: "President, Smile Club",
    period: "Campus Leadership",
    context: "Led student community engagement at St. Francis College for Women, Hyderabad.",
  },
];

export const LEADERSHIP_ROLES = [
  {
    role: "Prime Minister, Hyderabad City Children’s Parliament",
    period: "2019 onward (extended term during the pandemic)",
    note: "Exact tenure wording to be confirmed before final publication.",
  },
  {
    role: "Prime Minister, Provisional / World Children’s Parliament",
    period: "Elected in 2022",
    note: "Formal organisation title and current role wording to be confirmed.",
  },
  {
    role: "President, Smile Club",
    period: "2024–2025",
    note: "St. Francis College for Women, Hyderabad.",
  },
];

export const AWARDS: AwardEntry[] = [
  {
    id: "iofc-2026",
    year: "2026",
    title: "Young Trustbuilder of the Year",
    organisation: "Initiatives of Change (IofC) International",
    location: "Kathmandu, Nepal",
    category: "International",
    featured: true,
    summary:
      "Presented at the IofC Annual Lecture and Trustbuilding Awards ceremony in November 2026 in recognition of youth leadership connecting marginalised communities, trustbuilding and civic participation.",
    sourceUrl:
      "https://www.cop.iofc.org/en/news/2026-iofc-annual-lecture-and-trustbuilding-awards-ceremony",
    sourceLabel: "IofC International Announcement",
    confirmNote:
      "Public sources describe her as the first Indian recipient; confirm preferred official phrasing against the certificate/organiser.",
  },
  {
    id: "vishishta-mahila-2024",
    year: "2024",
    title: "Vishishta Mahila Puraskaram",
    organisation: "Government of Telangana",
    location: "Telangana, India",
    category: "National & State",
    summary: "State-level recognition honouring women demonstrating exemplary leadership and public contribution.",
  },
  {
    id: "bdhc-2024",
    year: "2024",
    title: "British Deputy High Commissioner for a Day",
    organisation: "British Deputy High Commission — #DayOfTheGirl Initiative",
    location: "Telangana & Andhra Pradesh",
    category: "International",
    summary:
      "Winner of the #DayOfTheGirl / High Commissioner for a Day initiative for Telangana and Andhra Pradesh; served as British Deputy High Commissioner for a Day in November 2024.",
    sourceUrl:
      "https://hyderabadmail.com/hyderabad-girl-from-slum-becomes-british-deputy-high-commissioner-for-a-day/",
    sourceLabel: "Read Coverage",
  },
  {
    id: "rotary-2024",
    year: "2024",
    title: "Rotary Vocational Excellence Award",
    organisation: "Rotaract Mavericks",
    category: "Academic & Community",
    summary: "Recognised for commitment to community advocacy, youth empowerment and purposeful civic service.",
  },
  {
    id: "library-2024",
    year: "2024",
    title: "Best Usage of Library Award",
    organisation: "St. Francis College for Women",
    location: "Hyderabad, India",
    category: "Academic & Community",
    summary: "Academic recognition for sustained intellectual curiosity and dedicated scholarship.",
  },
  {
    id: "hrudaya-2024",
    year: "2024",
    title: "Hrudaya Bharathi Charitable Trust Award",
    organisation: "Hrudaya Bharathi Charitable Trust",
    category: "Academic & Community",
    summary: "Honoured for grassroots engagement and contribution to community wellbeing.",
  },
  {
    id: "gandhi-king-2023",
    year: "2023",
    title: "Gandhi-King Scholarly Exchange Initiative Scholar",
    organisation: "Gandhi-King Scholarly Exchange Initiative",
    location: "United States",
    category: "International",
    summary:
      "Selected to participate in the bilateral scholarly exchange exploring democratic leadership, civil rights and non-violent civic action.",
  },
  {
    id: "changemaker-2022",
    year: "2022",
    title: "Change-Maker Award (Top 3 in India)",
    organisation: "National Recognition",
    location: "Delhi, India",
    category: "National & State",
    summary: "Selected among the top three young changemakers in India.",
  },
  {
    id: "strongest-women-2022",
    year: "2022",
    title: "8 Strongest Women in Telangana",
    organisation: "State Recognition",
    location: "Telangana, India",
    category: "National & State",
    summary: "Recognised among eight inspiring women leaders across Telangana.",
  },
  {
    id: "bhc-runner-up-2022",
    year: "2022",
    title: "Runner-up, #DayOfTheGirl Challenge",
    organisation: "British High Commission",
    location: "India",
    category: "International",
    summary: "Recognised as runner-up in the 2022 #DayOfTheGirl Challenge (as recorded in supplied achievements sheet).",
  },
];

export const ENGAGEMENTS: EngagementEntry[] = [
  {
    id: "tedx-trp-2025",
    date: "October 2025",
    year: "2025",
    title: "TEDxTRP — “From Garbage Collector to Changemaker: The Power of Education”",
    organisation: "TEDxTRP",
    location: "India",
    role: "Speaker",
    roleType: "speaker",
    summary:
      "Delivered a TEDx talk examining dignity, educational access and how children from overlooked communities shape democratic futures.",
    link: "https://www.youtube.com/watch?v=57EYkSJewZ4",
    linkLabel: "Watch Official Talk",
  },
  {
    id: "bdhc-day-2024",
    date: "November 2024",
    year: "2024",
    title: "British Deputy High Commissioner for a Day",
    organisation: "British Deputy High Commission",
    location: "Hyderabad, India",
    role: "Diplomatic Initiative",
    roleType: "diplomatic",
    summary:
      "Stepped into diplomatic leadership responsibilities for a day under the #DayOfTheGirl initiative covering Telangana and Andhra Pradesh.",
    link: "https://hyderabadmail.com/hyderabad-girl-from-slum-becomes-british-deputy-high-commissioner-for-a-day/",
    linkLabel: "Read Coverage",
  },
  {
    id: "nizam-college-2024",
    date: "August 2024",
    year: "2024",
    title: "Institutional Programme at Nizam College",
    organisation: "Nizam College",
    location: "Hyderabad, India",
    role: "Chief Guest",
    roleType: "guest",
    summary: "Invited as Chief Guest (as listed in the supplied achievements sheet).",
  },
  {
    id: "aiwpa-2024",
    date: "July 2024",
    year: "2024",
    title: "All India Waste Pickers Alliance Convening",
    organisation: "All India Waste Pickers Alliance",
    location: "Bengaluru, India",
    role: "Participant · Attendance Only",
    roleType: "participant",
    summary:
      "Attended and participated in the national convening engaging waste-picker collectives and solidarity allies.",
    note: "Recorded as attendance and participation only — not a guest-speaker engagement.",
  },
  {
    id: "sdgconf-2024",
    date: "2024",
    year: "2024",
    title: "SDGConf2024",
    organisation: "University of Hyderabad",
    location: "Hyderabad, India",
    role: "Research Paper Presenter",
    roleType: "presenter",
    summary: "Presented a research paper contributing grassroots perspectives to sustainable development discourse.",
  },
  {
    id: "we-enable-2024",
    date: "2024",
    year: "2024",
    title: "WeEnable Orientation",
    organisation: "WE Hub, Government of Telangana",
    location: "Hyderabad, India",
    role: "Speaker",
    roleType: "speaker",
    summary: "Spoke at the WeEnable Orientation hosted by WE Hub (as listed in the supplied achievements sheet).",
  },
  {
    id: "eric-garcetti-2024",
    date: "January 2024",
    year: "2024",
    title: "Meeting with Eric Garcetti, then U.S. Ambassador to India",
    organisation: "U.S. Mission in India",
    location: "India",
    role: "Invited Interaction",
    roleType: "diplomatic",
    summary:
      "Met with Eric Garcetti, then United States Ambassador to India, sharing perspectives on youth participation and community leadership.",
  },
  {
    id: "gandhi-king-exchange-2023",
    date: "2023",
    year: "2023",
    title: "Gandhi-King Scholarly Exchange Initiative",
    organisation: "U.S.–India Scholarly Exchange",
    location: "United States",
    role: "Scholar / Participant",
    roleType: "diplomatic",
    summary:
      "Participated as a selected scholar engaging in cross-cultural dialogue on civic leadership, democracy and non-violent social change.",
  },
  {
    id: "emergent-future-2023",
    date: "January 2023",
    year: "2023",
    title: "Emergent Future Conference",
    organisation: "Emergent Future Conference",
    location: "Panchgani, Maharashtra",
    role: "Panelist",
    roleType: "panelist",
    summary: "Contributed to panel discussions examining youth voice, community resilience and emerging leadership.",
  },
];

export const MEDIA_ITEMS: MediaItem[] = [
  {
    id: "media-tedx-trp",
    type: "Video",
    outlet: "TEDxTRP",
    title: "From Garbage Collector to Changemaker: The Power of Education",
    date: "October 2025",
    summary:
      "Official TEDx talk reflecting on lived experience, education, dignity and building spaces where marginalised children lead.",
    url: "https://www.youtube.com/watch?v=57EYkSJewZ4",
    youtubeId: "57EYkSJewZ4",
    featured: true,
  },
  {
    id: "media-toi-2026",
    type: "Press",
    outlet: "The Times of India",
    title:
      "Born into a garbage collector’s family, she became an international award-winning youth leader — now she is giving marginalised children a voice",
    date: "December 2026",
    summary:
      "National education and leadership profile documenting Jayalaxmi’s Young Trustbuilder of the Year 2026 recognition and work with children.",
    url: "https://timesofindia.indiatimes.com/education/news/born-into-a-garbage-collectors-family-she-became-an-international-award-winning-youth-leader-now-she-is-giving-marginalised-children-a-voice/articleshow/136363299.cms",
  },
  {
    id: "media-logical-indian-2026",
    type: "Press",
    outlet: "The Logical Indian",
    title: "From A Waste-Picker Family To A Voice For Hyderabad’s Marginalised Children",
    date: "December 2026",
    summary:
      "Feature story chronicling Jayalaxmi’s journey in child participation, grassroots leadership and international recognition.",
    url: "https://thelogicalindian.com/waste-picker-family-voice-hyderabad-children-136685/",
  },
  {
    id: "media-deccan-chronicle-2026",
    type: "Press",
    outlet: "Deccan Chronicle",
    title:
      "First-generation learner from garbage collector’s family in Hyderabad wins global youth leadership award",
    date: "29 November 2026",
    summary:
      "Coverage of the 2026 Young Trustbuilder of the Year award presented by Initiatives of Change International in Kathmandu.",
    url: "https://www.deccanchronicle.com/southern-states/telangana/first-generation-learner-from-garbage-collectors-family-in-hyderabad-wins-global-youth-leadership-award-2009217",
  },
  {
    id: "media-pioneer-2025",
    type: "Press",
    outlet: "The Pioneer",
    title: "Rising from the Garbage Grounds — Fight for Voice and Visibility",
    date: "9 July 2025",
    summary:
      "In-depth feature examining Jayalaxmi’s advocacy for sanitation worker dignity, education and community voice.",
    url: "https://pynr.in/rising-from-the-garbage-grounds-fight-for-voice-and-visibility/",
  },
  {
    id: "media-hyderabad-mail-2024",
    type: "Press",
    outlet: "Hyderabad Mail",
    title: "British Deputy High Commissioner for a Day",
    date: "28 November 2024",
    summary:
      "Report covering Jayalaxmi’s selection under the British Deputy High Commission #DayOfTheGirl initiative.",
    url: "https://hyderabadmail.com/hyderabad-girl-from-slum-becomes-british-deputy-high-commissioner-for-a-day/",
  },
];

export const GALLERY_CATEGORIES = [
  "All",
  "Portraits",
  "Children's Parliament & Community",
  "TEDx & Conferences",
  "Awards & Recognition",
  "International & Diplomatic",
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-01",
    category: "Portraits",
    title: "Official Editorial Portrait",
    caption: "Primary monochrome or warm-light portrait for press and speaking kits.",
    location: "Hyderabad",
    year: "2026",
    plate: {
      src: null,
      alt: "Official editorial portrait of Jayalaxmi Aripina",
      plateCode: "ARC 01",
      label: "Portrait I",
      hint: "Vertical studio or daylight portrait (3:4).",
      aspect: "portrait",
      tone: "burgundy",
    },
  },
  {
    id: "gal-02",
    category: "Awards & Recognition",
    title: "Young Trustbuilder of the Year Ceremony",
    caption: "Initiatives of Change International Annual Lecture and Trustbuilding Awards.",
    location: "Kathmandu, Nepal",
    year: "2026",
    plate: {
      src: null,
      alt: "Young Trustbuilder of the Year 2026 ceremony in Kathmandu",
      plateCode: "ARC 02",
      label: "IofC Awards 2026",
      hint: "Award presentation photograph from Kathmandu ceremony (4:3).",
      aspect: "landscape",
      tone: "linen",
    },
  },
  {
    id: "gal-03",
    category: "TEDx & Conferences",
    title: "TEDxTRP Stage Talk",
    caption: "“From Garbage Collector to Changemaker: The Power of Education”.",
    location: "India",
    year: "2025",
    plate: {
      src: null,
      alt: "Jayalaxmi Aripina speaking on the TEDxTRP stage",
      plateCode: "ARC 03",
      label: "TEDxTRP Stage",
      hint: "High-resolution stage still showing Jayalaxmi on the red dot (16:9 / 4:3).",
      aspect: "landscape",
      tone: "charcoal",
    },
  },
  {
    id: "gal-04",
    category: "Children's Parliament & Community",
    title: "Hyderabad City Children’s Parliament",
    caption: "Deliberating neighbourhood priorities and preparing resolutions with young citizens.",
    location: "Hyderabad",
    year: "2024",
    plate: {
      src: null,
      alt: "Hyderabad City Children's Parliament session",
      plateCode: "ARC 04",
      label: "Children’s Parliament",
      hint: "Community session photograph capturing children's participation (4:3).",
      aspect: "landscape",
      tone: "ivory",
    },
  },
  {
    id: "gal-05",
    category: "International & Diplomatic",
    title: "British Deputy High Commissioner for a Day",
    caption: "Diplomatic leadership engagement under the #DayOfTheGirl initiative.",
    location: "Hyderabad",
    year: "2024",
    plate: {
      src: null,
      alt: "British Deputy High Commissioner for a Day engagement",
      plateCode: "ARC 05",
      label: "Diplomatic Engagement",
      hint: "Official engagement photograph with the British Deputy High Commission.",
      aspect: "landscape",
      tone: "linen",
    },
  },
  {
    id: "gal-06",
    category: "International & Diplomatic",
    title: "Gandhi-King Scholarly Exchange Initiative",
    caption:
      "Speaking at the Gandhi-King Scholarly Exchange Initiative 2023–2024 India Residency.",
    location: "New Delhi – Ahmedabad",
    year: "2024",
    plate: {
      src: "/images/jayalaxmi-gandhi-king.jpg",
      alt: "Jayalaxmi Aripina speaking at the Gandhi-King Scholarly Exchange Initiative 2023–2024 India Residency podium",
      plateCode: "ARC 06",
      label: "Gandhi-King Exchange",
      hint: "Programme photograph from the India Residency exchange.",
      aspect: "portrait",
      tone: "burgundy",
      objectPosition: "center 22%",
    },
  },
  {
    id: "gal-07",
    category: "Children's Parliament & Community",
    title: "Education & Stationery Distribution",
    caption: "Supporting 30 slum-based children’s parliaments with learning resources.",
    location: "Hyderabad",
    year: "2024",
    plate: {
      src: null,
      alt: "Stationery distribution for slum-based children's parliaments",
      plateCode: "ARC 07",
      label: "Community Learning",
      hint: "Field photograph from educational resource distribution (4:3).",
      aspect: "square",
      tone: "linen",
    },
  },
  {
    id: "gal-08",
    category: "Awards & Recognition",
    title: "Vishishta Mahila Puraskaram",
    caption: "State recognition presented by the Government of Telangana.",
    location: "Telangana",
    year: "2024",
    plate: {
      src: null,
      alt: "Vishishta Mahila Puraskaram recognition",
      plateCode: "ARC 08",
      label: "State Honour 2024",
      hint: "Photograph from the award ceremony or certificate detail.",
      aspect: "portrait",
      tone: "ivory",
    },
  },
  {
    id: "gal-09",
    category: "TEDx & Conferences",
    title: "SDGConf2024 & Public Dialogues",
    caption: "Research presentation at the University of Hyderabad and conference forums.",
    location: "Hyderabad",
    year: "2024",
    plate: {
      src: null,
      alt: "Conference and research presentation photograph",
      plateCode: "ARC 09",
      label: "Conference Forum",
      hint: "Speaking or panel photograph from SDGConf2024 or Emergent Future.",
      aspect: "landscape",
      tone: "charcoal",
    },
  },
  {
    id: "gal-10",
    category: "International & Diplomatic",
    title: "Meeting with Eric Garcetti",
    caption: "Conversation with Eric Garcetti, then U.S. Ambassador to India.",
    location: "India",
    year: "2024",
    plate: {
      src: null,
      alt: "Meeting with then U.S. Ambassador Eric Garcetti",
      plateCode: "ARC 10",
      label: "Ambassador Meeting",
      hint: "Photograph from the January 2024 meeting.",
      aspect: "landscape",
      tone: "linen",
    },
  },
  {
    id: "gal-11",
    category: "Portraits",
    title: "Candid Profile Portrait",
    caption: "Relaxed editorial frame for long-form profiles and magazine features.",
    location: "Hyderabad",
    year: "2025",
    plate: {
      src: null,
      alt: "Candid editorial portrait of Jayalaxmi Aripina",
      plateCode: "ARC 11",
      label: "Portrait II",
      hint: "Horizontal or square candid portrait for press use.",
      aspect: "square",
      tone: "ivory",
    },
  },
];

export const INQUIRY_TYPES = [
  "Speaking Invitation",
  "Media / Press Request",
  "Collaboration",
  "Institutional Engagement",
  "Other",
] as const;

export const SOURCES_VERIFICATION = [
  {
    title: "IofC International — 2026 Annual Lecture & Trustbuilding Awards",
    url: "https://www.cop.iofc.org/en/news/2026-iofc-annual-lecture-and-trustbuilding-awards-ceremony",
  },
  {
    title: "TEDxTRP — Official Talk Video",
    url: "https://www.youtube.com/watch?v=57EYkSJewZ4",
  },
  {
    title: "Montfort Social Institute Newsdesk",
    url: "https://msihyd.org/news/newsdesk",
  },
];
