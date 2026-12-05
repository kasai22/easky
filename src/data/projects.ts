import type { Project } from "@/types/project";

/**
 * Portfolio dataset.
 *
 * Source rules (PRD §6.6):
 *  - Facts come from the founder's public portfolio (chsaikomal.site) or from
 *    what is publicly visible on the live website. Nothing here is invented.
 *  - `verification: "portfolio-sourced"` means the founder must still confirm
 *    the wording, dates and permissions before public launch.
 *  - Projects with unconfirmed contribution stay `published: false`.
 *  - `editorialNotes` are internal and never rendered.
 *
 * To add a project, copy an entry, give it a unique `slug`, and set
 * `published: true` only once the role, contribution and permissions are
 * confirmed. Approved screenshots go in /public/work/<slug>/.
 */
export const projects: Project[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "hotelfirst",
    title: "HotelFirst",
    summary:
      "A responsive business website for a boutique hospitality advisory firm — structured around two service verticals and a single, clear route to a consultation request.",
    category: "business-websites",
    projectType: "Business website",
    relationship: "independent",
    attribution: "Independent project · Website design & development",
    role: "Designer & front-end developer",
    organisation: "HotelFirst",
    year: "2025",
    services: ["Web Design", "Web Development"],
    technologies: ["Next.js", "Tailwind CSS", "Vercel"],
    liveUrl: "https://www.hotelfirst.one/",
    overview:
      "HotelFirst is a hospitality advisory firm working with hotel owners, developers and investors. The website introduces the firm, explains its two advisory verticals and gives every visitor one obvious next step: requesting a consultation.",
    context:
      "Advisory services are bought on trust. A visitor — often an owner or investor evaluating partners — needs to understand quickly what the firm does, how it thinks and how to start a conversation, without wading through generic hospitality copy.",
    problem:
      "Present a specialised, relationship-led advisory practice in a way that feels credible to senior decision-makers, while keeping the path to first contact short.",
    objectives: [
      "Make the two advisory verticals easy to tell apart.",
      "Explain the firm's point of view, not just its service list.",
      "Answer common questions before the first conversation.",
      "Route every page towards a consultation request.",
    ],
    audience: [
      { name: "Hotel owners", need: "Confidence that the firm understands asset performance and brand decisions." },
      { name: "Developers", need: "Clarity on brand selection, feasibility and contract support." },
      { name: "Investors", need: "Evidence of market intelligence and an ownership mindset." },
    ],
    informationArchitecture: [
      { label: "Home", children: ["Positioning hero", "About", "Why HotelFirst?", "Services overview", "FAQ", "Contact CTA"] },
      { label: "Services", children: ["Strategy & Asset Advisory", "Operational Performance & Assurance"] },
      { label: "About" },
      { label: "Contact", children: ["Consultation form"] },
      { label: "Legal", children: ["Privacy Policy", "Terms of Use", "Data Deletion"] },
    ],
    workflow: {
      title: "Visitor journey the site is built around",
      steps: [
        { label: "Arrive", detail: "A positioning headline and a single primary action: Request Consultation." },
        { label: "Understand", detail: "Three numbered principles explain how the firm works." },
        { label: "Compare", detail: "Two service verticals, each with its own detail page." },
        { label: "Resolve", detail: "An FAQ accordion with show-all / hide-all controls." },
        { label: "Enquire", detail: "A short consultation form and a direct business email." },
      ],
    },
    features: [
      { title: "Consultation-led hero", description: "The first screen pairs the firm's positioning with one primary call to action." },
      { title: "Two service verticals", description: "Strategy & Asset Advisory and Operational Performance & Assurance are presented as distinct offers with their own pages." },
      { title: "Principles section", description: "Three numbered points — ownership mindset, relentless intelligence, purposeful selectivity — explain the firm's approach." },
      { title: "FAQ accordion", description: "Questions can be opened individually or all at once." },
      { title: "Contact and legal pages", description: "A consultation form alongside privacy, terms and data-deletion pages." },
    ],
    contribution: [
      "Designed and developed the responsive website.",
      "Implemented the build with Next.js and Tailwind CSS.",
      "Deployed the site on Vercel.",
    ],
    outcomes: [
      {
        label: "Delivery status",
        value: "Live",
        detail: "The website is publicly available at hotelfirst.one.",
        source: "Public website",
        kind: "delivery-status",
      },
    ],
    cover: {
      layout: "advisory",
      headline: "Strategic Hotel Advisory, Delivered First.",
      nav: ["Home", "Services", "About", "Contact"],
    },
    screenshots: [],
    featured: true,
    published: true,
    permissionStatus: "needs-approval",
    verification: "portfolio-sourced",
    editorialNotes: [
      "Confirm project year (site footer shows © 2025) and whether this was a paid client engagement — if so, change relationship to 'client-project'.",
      "Confirm HotelFirst is happy to be named and linked.",
      "Add approved screenshots to /public/work/hotelfirst/.",
    ],
    related: ["reality-3d", "gitam-marketplace"],
    order: 1,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "reality-3d",
    title: "Reality 3D",
    summary:
      "A 3D-printing commerce experience covering product discovery, custom-print ordering and account workflows — with front-end features and backend/API integrations implemented end to end.",
    category: "digital-platforms",
    projectType: "Commerce platform",
    relationship: "independent",
    attribution: "Independent project · Design & development",
    role: "Designer & full-stack developer",
    organisation: "Reality 3D",
    year: "2026",
    services: ["Web Design", "Web Development"],
    technologies: ["Next.js 16", "React 19", "TypeScript", "three.js (WebGL)", "Payload CMS 3"],
    liveUrl: "https://reality3d.in/",
    overview:
      "Reality 3D is an on-demand digital manufacturing service that turns digital designs into physical parts. The platform lets visitors shop ready-to-make products, upload their own files for a custom print, compare materials and track orders.",
    context:
      "3D printing serves very different people — product designers, engineering teams, startups, architects, educators and hobbyists. Each arrives with a different level of technical knowledge, so the experience has to explain the manufacturing process without slowing experienced users down.",
    problem:
      "Combine a browsable shop, a technical custom-manufacturing flow and an account area into one coherent commerce experience.",
    objectives: [
      "Explain the manufacturing process in plain steps.",
      "Let visitors upload a design and configure it by material and quality.",
      "Present materials and capabilities transparently, including what is not yet available.",
      "Give customers an account area for orders, saved designs and tracking.",
    ],
    audience: [
      { name: "Product designers & engineers", need: "Accurate material and layer-height information and a fast quoting path." },
      { name: "Startups & architects", need: "Prototypes and models without owning equipment." },
      { name: "Education & hobbyists", need: "Approachable explanations and ready-made products." },
    ],
    informationArchitecture: [
      { label: "Shop", children: ["Ready-to-make parts", "Search"] },
      { label: "Custom Print", children: ["File upload (STL, 3MF, OBJ, STEP)", "Material & quality configuration"] },
      { label: "Materials", children: ["PLA", "PETG", "TPU", "ABS & Resin — coming soon"] },
      { label: "Solutions", children: ["Audience-specific use cases"] },
      { label: "How It Works", children: ["Upload", "Configure", "Manufacture", "Deliver"] },
      { label: "Account", children: ["Orders", "Saved designs", "Order tracking"] },
    ],
    workflow: {
      title: "Custom print flow",
      steps: [
        { label: "Upload", detail: "The customer uploads a 3D file in a supported format." },
        { label: "Configure", detail: "Material and print quality are chosen; the part is analysed for an estimate." },
        { label: "Manufacture", detail: "The part is produced on the studio's machines." },
        { label: "Deliver", detail: "The order is shipped and tracked from the account area." },
      ],
    },
    features: [
      { title: "Upload-to-quote flow", description: "Accepts STL, 3MF, OBJ and STEP files and configures the quote by material and quality." },
      { title: "Part analysis panel", description: "Shows material, volume and an estimated price; the homepage example is clearly labelled as illustrative." },
      { title: "Materials comparison", description: "Compares PLA, PETG and TPU and marks upcoming materials as 'coming soon' rather than implying availability." },
      { title: "Shop and accounts", description: "A shop of ready-to-make parts plus account pages for orders, saved designs and tracking." },
      { title: "3D rendering", description: "WebGL rendering with three.js for product presentation." },
    ],
    contribution: [
      "Designed the commerce experience and its information structure.",
      "Implemented front-end features with Next.js, React and TypeScript.",
      "Implemented backend and API integrations, with content managed through Payload CMS.",
    ],
    outcomes: [
      {
        label: "Delivery status",
        value: "Live",
        detail: "The platform is publicly available at reality3d.in.",
        source: "Public website",
        kind: "delivery-status",
      },
    ],
    cover: {
      layout: "commerce",
      headline: "Manufacturing, reimagined.",
      nav: ["Shop", "Custom Print", "Materials", "Solutions", "How It Works"],
    },
    screenshots: [],
    featured: true,
    published: true,
    permissionStatus: "needs-approval",
    verification: "portfolio-sourced",
    editorialNotes: [
      "Confirm project year and the exact scope personally delivered (portfolio: front-end features and backend/API integrations).",
      "Confirm whether Reality 3D is an independent build or a client engagement.",
    ],
    related: ["gitam-marketplace", "hotelfirst"],
    order: 2,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "gitam-marketplace",
    title: "Gitam Marketplace",
    summary:
      "An independent marketplace where verified GITAM students buy, sell and give away items — with university-email sign-up, quick listings, in-app chat and on-campus safety guidance.",
    category: "digital-platforms",
    projectType: "Web platform",
    relationship: "independent",
    attribution: "Independent project · Design & development",
    role: "Designer & full-stack developer",
    year: "2026",
    services: ["Web Design", "Web Development"],
    technologies: ["Next.js 16 (App Router)", "React 19", "TypeScript (strict)", "Tailwind CSS v4", "shadcn/ui", "Radix UI"],
    liveUrl: "https://gitam-marketplace.in/",
    overview:
      "Gitam Marketplace is a student-to-student marketplace for the GITAM community. Students sign up with their university email, list items in a few minutes, chat in-app and meet on campus to exchange. It is an independent platform and is not owned, operated or endorsed by GITAM (Deemed to be University).",
    context:
      "Students regularly pass on textbooks, cycles, hostel essentials and event tickets, but informal group chats make it hard to find items, trust sellers or keep personal phone numbers private.",
    problem:
      "Create a trusted, free marketplace limited to verified students, where listing is quick, contact details stay private and safety rules are explicit.",
    objectives: [
      "Restrict browsing, listing and chat to verified student accounts.",
      "Keep listing fast and free.",
      "Make safety, permitted items and grievance routes visible.",
      "Organise listings into clear categories, including free items.",
    ],
    audience: [
      { name: "Student sellers", need: "A quick, free way to pass on items without sharing a phone number." },
      { name: "Student buyers", need: "Trustworthy listings from verified peers, searchable by category." },
    ],
    informationArchitecture: [
      { label: "Marketplace", children: ["Search listings", "Browse by category", "Saved items"] },
      { label: "Free items" },
      { label: "Sell an item", children: ["Title, price, condition, photos"] },
      { label: "Community", children: ["Threads"] },
      { label: "Safe meetups", children: ["On-campus guidance"] },
      { label: "Help & policies", children: ["Prohibited items", "Terms of use", "Privacy notice", "Grievance redressal"] },
    ],
    workflow: {
      title: "How the marketplace works",
      steps: [
        { label: "Join", detail: "Sign up with a @student.gitam.edu email address." },
        { label: "List", detail: "Add a title, price, condition and a few photos; permitted items publish right away." },
        { label: "Chat", detail: "Buyers and sellers talk in-app; phone numbers stay private unless shared." },
        { label: "Meet", detail: "Exchange and pay in person on campus, following the safe-meetup guidance." },
      ],
    },
    features: [
      { title: "Verified-student access", description: "Browsing, listing and chat are limited to university email accounts." },
      { title: "Fast listings", description: "A short listing form with automated checks for prohibited items." },
      { title: "In-app chat", description: "Conversation without exposing personal phone numbers." },
      { title: "Trust & safety", description: "Report function, marketplace rules, grievance redressal and appeals pages." },
      { title: "Category browsing", description: "Electronics, books & study material, furniture, cycles, event tickets, hostel essentials and more." },
    ],
    contribution: [
      "Designed the marketplace experience and information structure.",
      "Built and deployed the platform independently with Next.js, React, TypeScript and Tailwind CSS.",
      "Built the interface with shadcn/ui and Radix UI primitives.",
    ],
    outcomes: [
      {
        label: "Delivery status",
        value: "Live",
        detail: "The marketplace is publicly available at gitam-marketplace.in.",
        source: "Public website",
        kind: "delivery-status",
      },
    ],
    cover: {
      layout: "marketplace",
      headline: "Got something to pass on?",
      nav: ["Marketplace", "Free items", "Sell an item", "Community", "Safe meetups"],
    },
    screenshots: [],
    featured: true,
    published: true,
    permissionStatus: "needs-approval",
    verification: "portfolio-sourced",
    editorialNotes: [
      "Confirm ownership: the site's contact address belongs to another person — confirm whether this is a founder project, a collaboration or a client build, and adjust the relationship label.",
      "Confirm project year.",
    ],
    related: ["reality-3d", "hotelfirst"],
    order: 3,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "kudra",
    title: "Kudra",
    summary:
      "Fleet and trip management for a logistics network — field research with operators, a trip-centric information architecture and an enterprise interface that replaced calls, chats and spreadsheets.",
    category: "enterprise-ux",
    projectType: "Enterprise web application",
    relationship: "professional-contribution",
    attribution: "Delivered at ONDL · Product Owner & UX Designer",
    role: "Product Owner & UX Designer",
    organisation: "ONDL",
    year: "2025–2026",
    services: ["UX Research", "Product Design"],
    technologies: ["Figma", "Miro", "FigJam", "Notion"],
    overview:
      "Kudra is a fleet and trip management web application for logistics operations: trip creation, driver and vehicle assignment, fuel tracking, live monitoring and analytics in one system.",
    context:
      "Fleet coordination ran on phone calls, WhatsApp, paper and spreadsheets. Creating a trip meant re-entering details by hand, destination branches often had no warning before a vehicle arrived, and vehicles moved without operational context.",
    problem:
      "Give fleet managers, branch managers and accounts teams one shared, structured view of every trip — from creation to financial reconciliation.",
    objectives: [
      "Make the trip, not the vehicle, the unit of work.",
      "Give managers real-time visibility of fleet status.",
      "Notify destination branches automatically.",
      "Tie fuel and halt data to trips so reports build themselves.",
    ],
    audience: [
      { name: "Fleet managers", need: "Trip creation, assignment, monitoring and analytics." },
      { name: "Branch managers", need: "Incoming and outgoing vehicles, status and dispatch." },
      { name: "Accounts teams", need: "Fuel expenses, driver halt payments and trip reconciliation." },
    ],
    challenges: [
      { title: "Complex real-world workflows", description: "Mid-trip reroutes, driver swaps and branch plan changes were handled with override-capable trip states and built-in exception handling." },
      { title: "Data-heavy interfaces", description: "Progressive disclosure keeps dense operational data scannable." },
      { title: "Multiple stakeholders", description: "Role-based views sit on top of shared trip data." },
    ],
    informationArchitecture: [
      { label: "Dashboard" },
      { label: "Trip Management", children: ["Create", "Dispatch", "Monitor", "Complete"] },
      { label: "Vehicle Management", children: ["Registry", "Add device", "Vehicle reports"] },
      { label: "Driver Management" },
      { label: "Reports & Analytics" },
      { label: "Notifications" },
      { label: "Frequent Routes" },
      { label: "Locations" },
    ],
    approach: [
      { title: "Field research", description: "Structured interviews and contextual observation, shadowing real workflows with logistics operators across multiple branches." },
      { title: "Affinity mapping", description: "Findings from six research areas were clustered into three themes, leading to the key insight that operators think in trips, not vehicles." },
      { title: "Course correction", description: "The first model was vehicle-centric. Field sessions showed managers talk about trips, so the IA was rebuilt around the trip — roughly two weeks of early work was discarded." },
      { title: "Iterative wireframing", description: "Five rounds of low-fidelity wireframes before high-fidelity UI." },
    ],
    workflow: {
      title: "Trip lifecycle states",
      steps: [
        { label: "Created", detail: "Origin, destination, driver, vehicle, route suggestion and freight details." },
        { label: "Dispatched", detail: "Starting odometer and fuel captured; destination branch notified automatically." },
        { label: "Ongoing", detail: "Live map, checkpoints, refuelling and halts recorded against the trip." },
        { label: "Completed", detail: "Ending readings captured; distance, mileage and efficiency calculated." },
        { label: "Closed", detail: "Financial reconciliation complete." },
      ],
    },
    beforeAfter: {
      beforeLabel: "Before",
      afterLabel: "With Kudra",
      before: [
        "Trips coordinated over phone calls and WhatsApp",
        "Details re-entered by hand for every trip",
        "Branches surprised by arriving vehicles",
        "Reports compiled manually from spreadsheets",
      ],
      after: [
        "Every vehicle movement tied to a structured trip",
        "Frequent-route suggestions from historical trips",
        "Automatic branch notifications on dispatch",
        "Fleet reports generated from trip data",
      ],
    },
    features: [
      { title: "Trip lifecycle state machine", description: "Five explicit states with colour-coded status — moving, halted, stopped, inactive." },
      { title: "Live tracking", description: "Route on an interactive map, a halt-point timeline and 48-hour playback." },
      { title: "Fuel & halt tracking", description: "Litres, cost, location and halt reasons recorded per trip." },
      { title: "Role-based analytics", description: "Modular widgets per role over shared data." },
    ],
    contribution: [
      "Owned Kudra's workflows as Product Owner and UX Designer.",
      "Ran field research with drivers, dispatchers and fleet supervisors.",
      "Defined the information architecture, user flows, wireframes, high-fidelity UI and design system.",
    ],
    teamContext: "Worked with fleet-operations subject-matter experts and an engineering team at ONDL, who built the product.",
    outcomes: [
      {
        label: "Trip-creation effort",
        value: "20% less",
        detail: "Reported reduction in trip-creation effort after workflow consolidation.",
        source: "As reported in the founder's portfolio case study. Measurement method and period to be documented before launch.",
        kind: "metric",
      },
      {
        label: "Manual operational effort",
        value: "30% less",
        detail: "Reported reduction in manual operational effort.",
        source: "As reported in the founder's portfolio case study. Measurement method and period to be documented before launch.",
        kind: "metric",
      },
    ],
    reflection:
      "Modelling the system around vehicles first was the wrong starting point. Listening to how managers actually describe their day — in trips — reshaped the entire structure, and the product is simpler for it.",
    deliverables: ["UX research", "Personas", "Workflow mapping", "User flows", "Wireframes", "Dashboard UX", "High-fidelity UI", "Design system"],
    cover: { layout: "dashboard", headline: "Fleet & Trip Management", nav: ["Dashboard", "Trips", "Vehicles", "Drivers", "Reports"] },
    screenshots: [],
    featured: false,
    published: true,
    permissionStatus: "needs-approval",
    verification: "portfolio-sourced",
    editorialNotes: [
      "Confirm ONDL permits publication.",
      "Document how the 20% / 30% figures were measured (definition, period, source) or remove them.",
    ],
    related: ["hindustan-shipyard", "onliest-rex"],
    order: 4,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hindustan-shipyard",
    title: "Hindustan Shipyard Limited",
    summary:
      "A unified public-sector portal redesign that connected recruitment, tenders, vendor management, vigilance and company information under one information architecture and status-first experience.",
    category: "enterprise-ux",
    projectType: "Public-sector website redesign",
    relationship: "professional-contribution",
    attribution: "Delivered at Sweya Infotech · UX Researcher & Designer",
    role: "UX Researcher & Designer",
    organisation: "Sweya Infotech, for Hindustan Shipyard Ltd.",
    year: "2024",
    services: ["UX Research", "Web Design"],
    overview:
      "Hindustan Shipyard Limited builds and repairs ships for the Indian Navy and commercial fleets. The redesign brought five disconnected public modules into one portal with a shared navigation, component set and accessibility baseline.",
    context:
      "Recruitment, tenders, vendor management, vigilance and the company portfolio each worked separately. Applicants received no signal after applying, vendors waited on email, and HR and the tender cell answered status questions by phone.",
    problem:
      "The brief was a website redesign; the underlying problem was status visibility. Wherever people were emailing to find out where they stood, they needed a screen that told them.",
    objectives: [
      "Unify five modules under one information architecture.",
      "Surface application and tender status on screen.",
      "Make the portal responsive and accessible from the start.",
      "Agree one vocabulary across modules with each branch team.",
    ],
    audience: [
      { name: "Job applicants", need: "To know where their application stands." },
      { name: "Vendors & bidders", need: "Live tenders, requirements and updates in one place." },
      { name: "Internal teams", need: "Fewer inbound status calls for HR, the tender cell and vigilance." },
      { name: "Public & partners", need: "A clear picture of the shipyard's capability." },
    ],
    informationArchitecture: [
      { label: "Recruitment / HRMS", children: ["Applications", "Candidate status"] },
      { label: "Tenders", children: ["Live listings", "Requirements", "Updates"] },
      { label: "Vendor Management" },
      { label: "Vigilance", children: ["Raise a case", "Follow-up"] },
      { label: "Company Portfolio" },
    ],
    approach: [
      { title: "Stakeholder-led research", description: "Working sessions with each branch team, walking through current processes rather than relying on surveys." },
      { title: "Empathy & journey mapping", description: "Says / thinks / does / feels maps and journey maps for each audience." },
      { title: "Shared IA", description: "Card sorting and user flows produced one information architecture across all five modules." },
      { title: "Design & validation", description: "Paper wireframes, visual design and prototype, then usability checks and stakeholder review." },
    ],
    workflow: {
      title: "Twelve-week timeline",
      steps: [
        { label: "Understand · wk 1–8", detail: "Strategy, stakeholder sessions and workflow walkthroughs." },
        { label: "Define · wk 1–8", detail: "Empathy and journey mapping, problem and goal statement, competitive analysis and a shared IA." },
        { label: "Design · wk 9–12", detail: "Paper wireframes, visual design and prototype." },
        { label: "Validate · wk 9–12", detail: "Usability checks and stakeholder review." },
      ],
    },
    beforeAfter: {
      before: ["Five modules, five experiences", "No status after applying", "Vendors waiting on email", "Status questions answered by phone"],
      after: ["One navigation and component set", "Candidate login with application status", "Tenders dashboard with live updates", "Status visible on screen"],
    },
    features: [
      { title: "Candidate status", description: "Applicants see their submitted resume and status: submitted, under review, shortlisted, decision." },
      { title: "Tenders dashboard", description: "Live tenders, requirements and updates published on the platform." },
      { title: "Shared design system", description: "Noto Sans typography, a restrained colour system and reusable components across modules." },
      { title: "Accessibility baseline", description: "Responsive and accessible from the start, not as a finishing pass." },
    ],
    contribution: [
      "Sole UX researcher and designer on the project, and stakeholder point of contact.",
      "Led stakeholder sessions, mapping, information architecture and wireframes.",
      "Produced the visual design, prototype and design system.",
    ],
    teamContext: "Delivered as an employee of Sweya Infotech for Hindustan Shipyard Ltd.",
    outcomes: [
      { label: "Delivery status", value: "Shipped", detail: "The redesign shipped to production.", source: "Founder's portfolio case study", kind: "delivery-status" },
      {
        label: "Qualitative signal",
        detail: "HR and the tender cell reported a noticeable drop in inbound status calls. The launch was not instrumented, so no figures are claimed.",
        source: "Reported by the HSL teams, as described in the founder's portfolio",
        kind: "qualitative",
      },
    ],
    reflection: "Reframing the brief from 'redesign the website' to 'show people where they stand' made every module decision easier to make and to defend.",
    deliverables: ["Stakeholder research", "Empathy & journey maps", "Information architecture", "Wireframes", "Visual design", "Prototype", "Design system"],
    cover: { layout: "portal", headline: "Unified Public Sector Portal", nav: ["Careers", "Tenders", "Vendors", "Vigilance", "About"] },
    screenshots: [],
    featured: false,
    published: true,
    permissionStatus: "needs-approval",
    verification: "portfolio-sourced",
    editorialNotes: ["Confirm Sweya Infotech / HSL permit publication of this case study."],
    related: ["kudra", "onliest-rex"],
    order: 5,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "onliest-rex",
    title: "Onliest REX",
    summary:
      "UX for an AI recommendation engine in a luxury fashion platform — four entry paths, explainable match scores and explicit AI response states so recommendations stay trustworthy.",
    category: "product-design",
    projectType: "AI web application",
    relationship: "professional-contribution",
    attribution: "Delivered at Onliest · Product design contribution",
    role: "UX Designer",
    organisation: "Onliest",
    year: "2026",
    services: ["Product Design"],
    technologies: ["Figma", "Notion", "Jira"],
    overview:
      "REX is the AI recommendation and product-intelligence layer of Onliest, a luxury fashion platform focused on sarees and blouses. It helps customers discover designs that suit their occasion, preferences and budget through chat, a guided wizard, inspiration uploads or curated collections.",
    context:
      "Customers struggle to judge what suits their body, skin tone, occasion or budget, and generic recommenders ignore that a saree, blouse and jewellery follow different fit and drape rules. The AI must never invent availability, price or delivery dates — bridal timing is non-negotiable.",
    problem: "Design a recommendation experience people can trust: explain why something is recommended, ask when unsure, and never make claims the business cannot keep.",
    objectives: [
      "Offer several ways in, not a single search bar.",
      "Explain every recommendation with a visible match breakdown.",
      "Define behaviour for loading, empty, low-confidence, no-result and error states.",
      "Keep weights, thresholds and prompts configurable by admins rather than hard-coded.",
    ],
    informationArchitecture: [
      { label: "Conversational stylist", children: ["Text", "Voice", "Image"] },
      { label: "Guided design wizard", children: ["14 steps: fabric to fasteners"] },
      { label: "Upload your inspiration", children: ["Up to five images"] },
      { label: "Curated collections", children: ["Filter by material, occasion, price, colour"] },
      { label: "Design Studio handoff" },
    ],
    workflow: {
      title: "Recommendation request flow",
      steps: [
        { label: "Entry", detail: "Chat, wizard, inspiration upload or collections." },
        { label: "Orchestrate", detail: "An orchestrator routes the request to specialist agents." },
        { label: "Discover & score", detail: "Preferences are interpreted and designs scored." },
        { label: "Guardrail", detail: "Product, price, inventory and delivery claims are validated." },
        { label: "Display", detail: "Results appear with a match-score breakdown." },
      ],
    },
    approach: [
      { title: "Requirements ownership", description: "Owned the Business Requirements Document end to end and translated it into conversational, wizard and try-on experiences." },
      { title: "Explainability", description: "The same match-score panel — confidence, colour harmony, occasion and preference match — appears in both chat and wizard." },
      { title: "Ask, don't guess", description: "When confidence is low, REX asks a clarifying question instead of presenting a weak answer." },
      { title: "Course correction", description: "Initially chat-first with the wizard as a fallback; the wizard became a first-class path and the scoring panel was redesigned for both layouts." },
    ],
    features: [
      { title: "Interactive stylist chat", description: "Text or voice conversation about occasion, style and budget." },
      { title: "Guided design wizard", description: "Fourteen tracked steps with a live preview." },
      { title: "Inspiration upload", description: "Extracts colour, motif, fabric and embroidery to suggest similar — not copied — designs." },
      { title: "AI response states", description: "Loading, empty, cold start, low confidence, no result, error and recovery are each designed explicitly." },
    ],
    contribution: [
      "UX design for REX across chat, wizard, inspiration upload and collections.",
      "Owned the Business Requirements Document and admin governance model.",
      "Defined AI response and error states and contributed to the design system.",
    ],
    teamContext: "Worked alongside the CTO, AI/ML lead, GenAI/RAG lead, fashion curator and security lead. This is a product design contribution, not a web development engagement.",
    outcomes: [
      {
        label: "Status",
        value: "Pre-launch",
        detail: "A requirements-driven, pre-launch product. No launch results are claimed.",
        source: "Founder's portfolio case study",
        kind: "delivery-status",
      },
    ],
    deliverables: ["Business Requirements Document", "Conversational & wizard UX", "Design system", "Admin governance model"],
    cover: { layout: "ai-chat", headline: "A personal AI stylist", nav: ["Stylist", "Wizard", "Inspiration", "Collections"] },
    screenshots: [],
    featured: false,
    published: true,
    permissionStatus: "needs-approval",
    verification: "portfolio-sourced",
    editorialNotes: ["Confirm Onliest permits publication of a pre-launch product."],
    related: ["kudra", "hindustan-shipyard"],
    order: 6,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "founder-portfolio",
    title: "Founder portfolio",
    summary:
      "The founder's own portfolio — a case-study-led site with infographic storytelling, process diagrams and motion, designed and built from scratch.",
    category: "web-development",
    projectType: "Portfolio website",
    relationship: "founder-project",
    attribution: "Founder project · Design & development",
    role: "Designer & developer",
    year: "2026",
    services: ["Web Design", "Web Development"],
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Motion"],
    liveUrl: "https://www.chsaikomal.site/",
    overview:
      "A personal portfolio presenting product design and engineering work through long-form case studies, figure-numbered diagrams and process artefacts. It is the clearest single example of how eaSKy Technology Studio approaches design-led storytelling in code.",
    features: [
      { title: "Case-study system", description: "Long-form case studies with consistent sections, numbered figures and course-correction notes." },
      { title: "Infographic storytelling", description: "Process flows, affinity maps, lifecycle diagrams and scope matrices built into the page." },
      { title: "Motion", description: "Purposeful transitions with Motion for React." },
    ],
    contribution: ["Designed, built and deployed the site.", "Wrote and structured all case-study content."],
    outcomes: [{ label: "Delivery status", value: "Live", detail: "Publicly available at chsaikomal.site.", source: "Public website", kind: "delivery-status" }],
    cover: { layout: "portfolio", headline: "Product Designer & UX Engineer", nav: ["Work", "About", "Experience", "Contact"] },
    screenshots: [],
    featured: false,
    published: true,
    permissionStatus: "approved",
    verification: "portfolio-sourced",
    related: ["hotelfirst", "kudra"],
    order: 7,
  },

  /* ------------------------------------------------------------------ */
  /* Drafts — not rendered publicly until contribution and permission    */
  /* are confirmed. Preview with NEXT_PUBLIC_SHOW_DRAFTS=true.            */
  /* ------------------------------------------------------------------ */
  {
    slug: "ondl",
    title: "ONDL",
    summary:
      "Website for a logistics orchestration platform serving enterprise shippers and carrier networks. Contribution and scope to be confirmed before publication.",
    category: "business-websites",
    projectType: "B2B platform website",
    relationship: "professional-contribution",
    attribution: "Delivered at ONDL · Scope to be confirmed",
    role: "To be confirmed",
    organisation: "ONDL",
    year: "To be confirmed",
    services: ["Web Design"],
    liveUrl: "https://www.ondl.in/",
    overview:
      "ONDL describes itself as a hubless logistics orchestration platform routing heavy shipments through rail parcel, bus cargo and regional operators. This entry is a draft until the founder's role on the website is confirmed.",
    contribution: ["To be confirmed by the founder."],
    cover: { layout: "logistics", headline: "Express network. Built for heavy shipments.", nav: ["Serviceability", "Case Studies", "About Us", "API"] },
    screenshots: [],
    featured: false,
    published: false,
    permissionStatus: "needs-approval",
    verification: "pending",
    editorialNotes: ["Confirm what was personally designed/built on ondl.in and whether ONDL permits it to be shown."],
    order: 20,
  },
  {
    slug: "jolt-delivery",
    title: "Jolt Delivery",
    summary: "Service / logistics website. Domain did not resolve during review — confirm the live address, contribution and permission before publication.",
    category: "business-websites",
    projectType: "Service website",
    relationship: "professional-contribution",
    attribution: "ONDL context · Scope to be confirmed",
    role: "To be confirmed",
    year: "To be confirmed",
    services: ["Web Design", "Web Development"],
    overview: "Draft entry. joltdelivery.in did not resolve during the December 2026 review.",
    contribution: ["To be confirmed by the founder."],
    cover: { layout: "logistics", headline: "Jolt Delivery", nav: ["Services", "Coverage", "Contact"] },
    screenshots: [],
    featured: false,
    published: false,
    permissionStatus: "needs-approval",
    verification: "pending",
    editorialNotes: ["Neither joltdelivery.in nor www.joltdelivery.in resolved. Confirm domain, role and permission."],
    order: 21,
  },
  {
    slug: "talent833",
    title: "Talent833 Partners",
    summary:
      "Website for an executive hiring and learning-solutions firm. Canonical domain appears to be talent833.com; contribution and permission to be confirmed.",
    category: "business-websites",
    projectType: "Service website",
    relationship: "client-project",
    attribution: "Relationship to be confirmed",
    role: "To be confirmed",
    year: "To be confirmed",
    services: ["Web Design", "Web Development"],
    liveUrl: "https://talent833.com/",
    overview:
      "Talent833 Partners offers corporate training, capability development and executive and bulk hiring. talent833.com loads; talent83.com did not resolve during review. Draft until the founder confirms ownership, role and permission.",
    contribution: ["To be confirmed by the founder."],
    cover: { layout: "talent", headline: "Turning people potential into business performance.", nav: ["Home", "About", "Services", "Contact"] },
    screenshots: [],
    featured: false,
    published: false,
    permissionStatus: "needs-approval",
    verification: "pending",
    editorialNotes: ["PRD §6.3: confirm canonical domain (talent833.com loads; talent83.com does not), role and publish permission."],
    order: 22,
  },
];
