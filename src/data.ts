import { Project, PromptRecipe, CapabilityDetail } from "./types";
import duaHarianImg from "./assets/images/dua_harian_mockup_1781146142023.png";
import brandingIdentityImg from "./assets/images/branding_identity_manual_1783820937836.jpg";
import editingFaceImg from "./assets/images/editing_face_retouch_1783818154488.jpg";

export const SOFTWARES_LIST = [
  {
    name: "Figma",
    category: "UI/UX & Ideation",
    proficiency: "Expert",
    description: "Component systems, typography grids, responsive layouts, high-fidelity prototypes.",
    useCase: "Translating wireframes from Sleek.design and planning interactive web layouts."
  },
  {
    name: "Adobe Illustrator",
    category: "Vector Graphics & Branding",
    proficiency: "Expert",
    description: "Primary vector blueprints, branding assets, custom typographic letters and packaging decals.",
    useCase: "Crafting technical cutter-guides and printing matrices for complex structural packaging boxes."
  },
  {
    name: "Adobe Photoshop",
    category: "Digital Imaging & 3D Mockups",
    proficiency: "Expert",
    description: "Advanced composite rendering, texture mapping, product light-field simulation.",
    useCase: "Refining synthetic AI package concepts into realistic 3D bottle and fold-box prototypes."
  },
  {
    name: "WordPress Elementor",
    category: "CMS & Front-end Layouts",
    proficiency: "Experienced",
    description: "Highly customized canvas setups, CSS-driven layout builders, dynamic API content loop injection.",
    useCase: "Developing pixel-perfect responsive landing pages and corporate homepages without compromise."
  },
  {
    name: "SiteGiant",
    category: "E-Commerce & Retail Fronts",
    proficiency: "Experienced",
    description: "High-volume online storefront management, cart layout optimization, responsive web storefront design.",
    useCase: "Deploying rapid, reliable merchant portals matching premium custom style systems in Malaysia."
  },
  {
    name: "Wix",
    category: "Web Publishing & CMS",
    proficiency: "Experienced",
    description: "Drag-and-drop structural web publishing, custom component templates, and integrated marketing pipelines.",
    useCase: "Configuring elegant layout portfolios with direct responsive content synchronization."
  }
];

export const AI_TOOLS_LIST = [
  {
    name: "Google Gemini",
    role: "Aesthetic Direction & Code",
    tag: "Pro",
    description: "Orchestrating design requirements, drafting system files, and solving dense technical code paths."
  },
  {
    name: "Claude",
    role: "System Logic & UI Scaffolding",
    tag: "Pro",
    description: "Developing clean modular component structures and solving multi-layered typography / style pipelines."
  },
  {
    name: "Adobe Firefly with AI",
    role: "Lighting & Texture Synthesis",
    tag: "Visual Tool",
    description: "Synthesizing generative texture fills, refining shadow gradients, and testing virtual layout packaging."
  },
  {
    name: "Sleek.design",
    role: "UI/UX Mobile Layout co-pilot",
    tag: "UI Generator",
    description: "Drafting multi-screen layout combinations and modern grid concepts directly for Figma translation."
  },
  {
    name: "ChatGPT & Midjourney",
    role: "Visual Concept & Package Assets",
    tag: "Visual Generator",
    description: "Iterating product rendering prompts, asset mockups, and writing high-fidelity product copy."
  },
  {
    name: "Perplexity AI",
    role: "Market & Trend Grounding",
    tag: "Research Engine",
    description: "Real-time aesthetic trend research, benchmark analysis, and layout standard audits."
  }
];

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: "TGPowerWrap",
    title: "TG PowerWrap Website",
    subtitle: "Corporate Website",
    category: "PACKAGING",
    categoryLabel: "Corporate Website",
    year: "2025",
    imageUrl: "/TGPW/tgpw1.jpg",
    client: "TG PowerWrap Sdn Bhd",
    toolsUsed: ["Wordpress Elementor", "Adobe Illustrator", "Adobe Photoshop", "OpenAI", "Google Gemini"],
    codeAssistedTools: ["HTML", "CSS"],
    summary: "From its manufacturing roots in Sungai Petani established in 2010, TG Power Wrap has evolved into Malaysia's leading producer of reliable PVC food cling films, dedicated to providing high-performance packaging that maintains food hygiene and extends shelf life for global markets spanning five continents.",
    overviewP1: "Engineered a high-performance corporate platform for TG PowerWrap to showcase over a decade of manufacturing leadership in sustainable food packaging solutions.",
    overviewP2: "The design focuses on a clean, professional aesthetic that highlights their global reach across 5 continents, product line versatility (from jumbo rolls to household sizes), and compliance with rigorous international safety standards.",
    challenge: "TG Power Wrap lacked a cohesive digital platform capable of representing their position as a leading global manufacturer, making it difficult to clearly display their vast product lines and international export network to potential distributors.",
    userFlow: "Mapped a clear information architecture starting from the Main Page into key categorized sections; About, Services, Blog, and Contact - providing international clients with smooth access to product details, company values, and direct inquiry forms.",
    solution: "Delivered a modern, minimalist web architecture that transforms a complex manufacturing catalog into an intuitive user experience, effectively spotlighting their industrial scale, product categories, and international distribution network.",
    promptExample: "Premium organic wild forest honey packaging jar mockups, cylindrical amber glass file, minimalist elegant label with deep-embossed gold floral outline patterns, soft studio backlighting, textured cream-white recycled card box background --ar 16:9 --v 6.0",
    results: [
      "Intuitive Navigation Architecture: A clean, minimalist layout designed to help international distributors and B2B clients locate product specs efficiently.",
      "Responsive Multi-Device Design: Fully optimized, high-performance web presentation ensuring seamless viewing across desktop terminals and mobile devices.",
      "Streamlined Business Inquiry Points: Strategic call-to-action sections and contact touchpoints engineered to simplify quotation requests for global buyers."
    ],
    galleryImages: [
      "/TGPW/tgpw1.jpg",
      "/TGPW/3.jpg",
      "/TGPW/TGPW Visual Guideline.jpg",
      "/TGPW/Thumbnail Mobile TGPW.jpg",
      "/TGPW/TGPW Site Map.jpg",
      "/TGPW/5.jpg",
      "/TGPW/TGPW7.jpg",
      "/TGPW/TGPW8.jpg"
    ],
    links: [
      { label: "View Adobe Illustrator Cutter-Guides", url: "#" },
      { label: "Sleek Packaging Concept Folder", url: "#" }
    ]
  },
  {
    id: "RepX",
    title: "RepX | AI- powered Fitness",
    subtitle: "Mobile UI/UX Design for Fitness & Workout Tracking",
    category: "UI_UX",
    categoryLabel: "Mobile UI/UX Design",
    year: "2026",
    imageUrl: "/RepX/RepX1.jpg",
    client: "RepX App",
    toolsUsed: ["Figma", "Stitch", "Sleek.design", "Adobe Photoshop", "Google Gemini"],
    codeAssistedTools: [],
    summary: "Designed a high-performance, intelligent fitness tracking and workout companion application utilizing clean typography, real-time metrics, and dark aesthetic layouts.",
    challenge: "Fitness apps often suffer from complex visual hierarchy and overwhelming charts that distract athletes during intensive training sessions.",
    solution: "Structured intuitive workout logging, live progress analytics, and sleek high-contrast components in Figma to deliver frictionless user interactions.",
    promptExample: "High-fidelity iOS mobile app UI/UX mockup showcasing fitness and workout tracking screens, modern dark aesthetic, vibrant accent highlights, clean typography, rounded card layouts --ar 16:9",
    results: [
      "Streamlined workout logging speed and daily active retention.",
      "High-contrast dark mode praised for gym and outdoor legibility."
    ],
    galleryImages: [
      "/RepX/RepX1.jpg",
      "/RepX/RepX2.jpg",
      "/RepX/RepX3.jpg",
      "/RepX/RepX4.jpg",
      "/RepX/RepX5.jpg",
      "/RepX/RepX9.jpg",
      "/RepX/RepX10.jpg",
      "/RepX/RepX11.png",
      "/RepX/RepX12.jpg"
    ],
    links: [
      { label: "Interactive Figma Prototypes Segment", url: "#" },
      { label: "Design System Specs", url: "#" }
    ]
  },
  {
    id: "Pre-school-Fee-Management",
    title: "Pre-school Fee Management",
    subtitle: "Tadika Mesra, Sungai Petani",
    category: "AI_PROMPT",
    categoryLabel: "Web App & System",
    year: "2025",
    imageUrl: "/PFM/PFM2.jpg",
    client: "Tadika Mesra, Sungai Petani",
    toolsUsed: [
      "Visual Studio Code",
      "Codex",
      "Kilo Code",
      "Google Antigravity",
      "Firebase"
    ],
    codeAssistedTools: ["HTML", "CSS", "JavaScript"],
    deploymentTools: ["Vercel"],
    summary: "A world-class, custom-curated, interactive creative toolkit of premium styling prompt recipes designed for digital marketers, mockup artists, and prompt engineers.",
    challenge: "Most AI designers use copy-paste prompts that yield inconsistent, plastic-looking outputs. This project sought to codify a scientific prompt system with predictable, organic lighting, material textures, and graphic scales.",
    solution: "Engineered a proprietary formula matching visual rules: Camera medium, Aspect Ratio, Art Style Era, Textured Substrate, Key Light temperature, and Renderer specifications. Optimized each variant to create visual consistency.",
    promptExample: "Editorial cosmetic squeeze-tube on raw concrete plinth, extreme minimalist brutalist styling, off-white container, soft afternoon directional shadow castings, Kodak Portra photo, premium --ar 4:3",
    results: [
      "Shared prompt templates have been downloaded 2,400+ times by local packaging creators.",
      "Ensures instant, visually cohesive collateral assets for corporate pitch decks in 30 seconds."
    ],
    galleryImages: [
      "/PFM/PFM1.jpg",
      "/PFM/PFM2.jpg",
      "/PFM/PFM3.jpg",
      "/PFM/PFM4.jpg",
      "/PFM/PFM5.jpg"
    ],
    links: [
      { label: "Access Freely in Prompt Library", url: "#" }
    ]
  },
  {
    id: "ck-lighting",
    title: "CK Lighting Online Store",
    subtitle: "E-Commerce Webstore & Brand Experience",
    category: "WEB_DEV",
    categoryLabel: "CMS & Full Web Development",
    year: "2026",
    imageUrl: "/CK Lighting Web/ck1.jpg",
    objectPosition: "center 30%",
    client: "CK Lighting Sdn Bhd",
    toolsUsed: ["SiteGiant", "Adobe Illustrator", "Adobe Photoshop", "OpenAI", "Adobe Firefly"],
    codeAssistedTools: [],
    summary: "Constructed an elite corporate CMS portal featuring dynamic product cataloging, regional store highlights, and high responsiveness.",
    challenge: "Traditional templates had poor mobile load times and did not support complex custom integrations for multi-hub product showcases.",
    solution: "Engineered a custom webstore setup in SiteGiant, completely optimizing site navigation, responsive layout across banners, icons, and product visuals.",
    results: [
      "Improved mobile conversion and site performance.",
      "Direct online inquiries increased substantially post-relaunch."
    ],
    galleryImages: [
      "/CK Lighting Web/ck1.jpg",
      "/CK Lighting Web/ck2.jpg",
      "/CK Lighting Web/ck5.jpg",
      "/CK Lighting Web/ck4.jpg",
      "/CK Lighting Web/ck6.jpg",
      "/CK Lighting Web/CK8.jpg",
      "/CK Lighting Web/CK9.jpg",
      "/CK Lighting Web/CK10.jpg",
      "/CK Lighting Web/ck11.jpg",
      "/CK Lighting Web/CK12.jpg"
    ],
    links: [
      { label: "Launch Live CK Lighting Portal", url: "#" }
    ]
  },
  {
    id: "BuffBox",
    title: "Buff Packaging",
    subtitle: "Eco-Friendly Structural Packaging & Tactile Carton Craft",
    category: "PACKAGING",
    categoryLabel: "Product Packaging Design",
    year: "2025",
    imageUrl: "/Buff/Buff Packaging_mockup 1.jpg",
    client: "Buff Organics",
    toolsUsed: ["Adobe Illustrator", "Adobe Photoshop", "Adobe Firefly AI", "Google Flow", "Google Gemini"],
    codeAssistedTools: [],
    summary: "Engineered sustainable kraft paperboard packaging with tactile debossed geometric patterns and minimalist typography for premium organic wellness and skincare products.",
    challenge: "Creating eco-conscious packaging that communicates raw luxury without non-recyclable foil coatings or plastic laminates, while maintaining structural durability in shipping.",
    solution: "Developed custom vector cutter-guides with deep blind embossing on FSC-certified unbleached kraft card stock, paired with soy-based monochrome inks and interlocking folding tabs.",
    results: [
      "100% recyclable and biodegradable packaging solution.",
      "Reduced manufacturing and material costs by 22% while elevating shelf appeal.",
      "Flawless folding precision and tactile consumer touchpoints."
    ],
    galleryImages: [
      "/Buff/Buff Packaging_mockup 1.jpg",
      "/Buff/Buff Cling Film on Sunlit Grass.png",
      "/Buff/Buff Packaging_mockup 3.png",
      "/Buff/Buff Packaging_mockup 2.jpg",
      "/Buff/Buff Packaging_mockup 4.jpg",
      "/Buff/Buff Packaging_mockup 5.jpg",
      "/Buff/Buff Packaging-artwork.jpg"
    ],
    links: [
      { label: "View Packaging Cutter-Guides", url: "#" },
      { label: "Material Specifications", url: "#" }
    ]
  },
  {
    id: "atelier-luxe",
    title: "Atelier Botanical Floral Monogram",
    subtitle: "Identity Architecture & Debossed Editorial Assets",
    category: "LOGO_BRANDING",
    categoryLabel: "Brand Identity Design",
    year: "2025",
    imageUrl: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=1200",
    client: "Atelier Cosmetic Botanicals",
    toolsUsed: ["Adobe Illustrator", "Adobe Photoshop", "Fine Art Print Press", "Gemini Image Generation"],
    summary: "Designed a complete custom-illustrated visual monogram logo, business cards template, letterpress stationery matrices, and layout system for an eco-boutique skin care brand, featuring delicate continuous line iconography.",
    challenge: "Eco-cosmetics are often repetitive in their visual languages. Atelier requested a bespoke emblem that merges premium luxurious serif typography with raw handcraft textile patterns.",
    solution: "Drew custom-vector floral crests directly in Adobe Illustrator, optimizing vector nodes for precise letterpress indentation. Applied physical debossing styles on fine heavy linen paperboard substrates and matched them with warm sand-toned brand layouts.",
    promptExample: "Minimalist boutique branding board, Atelier floral monogram logo design, delicate continuous-line golden vector crest, off-white textured fine linen paperboard substrate --ar 4:3",
    results: [
      "Increased luxury client acquisition rate by 65%.",
      "Gained international publication on Design Milk for sensory paperboard layout styles."
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=1200"
    ],
    links: [
      { label: "Brand Standards Guideline Manual", url: "#" },
      { label: "Vector Assets Illustrator Library", url: "#" }
    ]
  },
  {
    id: "Triply",
    title: "Triply | AI-powered Travel Companion",
    subtitle: "Mobile UI/UX Design for Travel Planning",
    category: "VISUAL_DESIGN",
    categoryLabel: "Mobile UI/UX Design",
    year: "2026",
    imageUrl: "/Triply/Triply1.jpg",
    client: "Triply App",
    toolsUsed: ["Figma", "Stitch", "Sleek.design", "Adobe Photoshop", "Google Gemini"],
    codeAssistedTools: [],
    summary: "An AI-powered travel companion that simplifies travel planning through an intuitive mobile experience, helping users discover destinations, organize itineraries, and plan their journeys more efficiently.",
    overviewP1: "Triply is a mobile UI/UX design concept for an AI-powered travel companion, designed to deliver an intuitive and seamless travel planning experience.",
    overviewP2: "The interface focuses on simplifying navigation, organizing travel information, and creating a user-friendly journey from destination discovery to itinerary planning.",
    challenge: "Travel planning can become overwhelming as users navigate multiple platforms to research destinations, compare travel options, discover attractions, and organize their itineraries. Keeping track of different travel details across disconnected sources can make the overall planning process time-consuming and difficult to manage.",
    userFlow: "A structured navigation flow outlining the user journey across Triply, from onboarding and account access to destination exploration, trip management, AI-powered assistance, and personalized itinerary planning.",
    solution: "Designed a structured mobile experience that connects destination discovery, trip management, AI chatbot interactions, and personalized itinerary planning. The interface organizes key features through intuitive navigation, allowing users to explore places, interact with Triply AI Chat, generate AI-powered travel itineraries, manage upcoming and completed trips, and customize their account settings within a cohesive user experience.",
    promptExample: "Premium Japanese minimalist graphic editorial poster, Komorebi carpenters insignia, large elegant serif words, asymmetrical grid layout, delicate black and beige paper substrate texture --ar 16:9",
    results: [
      "Published globally across premium design galleries including Behance Featured and Mindsparkle Mag.",
      "Secured 15,000+ copies distribution across regional botanical and architectural bookshops.",
      "Eliminated 40% paper waste via pre-calculated custom crop layouts."
    ],
    galleryImages: [
      "/Triply/Triply1.jpg",
      "/Triply/Triply2.jpg",
      "/Triply/Triply3.jpg",
      "/Triply/Triply4.jpg",
      "/Triply/Triply5.jpg",
      "/Triply/Triply6.png",
      "/Triply/Triply7.jpg",
      "/Triply/Triply8.jpg",
      "/Triply/Triply9.jpg",
      "/Triply/Triply10.jpg",
      "/Triply/Triply11.jpg",
      "/Triply/Triply12.jpg",
      "/Triply/Triply13.jpg",
      "/Triply/Triply14.png",
      "/Triply/Triply15.jpg"
    ],
    links: [
      { label: "View Adobe InDesign Layout Board", url: "#" },
      { label: "Print Production Pre-flight Profiles", url: "#" }
    ]
  },
  {
    id: "helios-exhibition",
    title: "Helios Architectural Poster Series",
    subtitle: "Chiaroscuro Form Studies & Brutalist Poster Matrices",
    category: "VISUAL_DESIGN",
    categoryLabel: "Visual & Graphic Design",
    year: "2025",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200",
    client: "Helios Mid-Cottage Design Biennale",
    toolsUsed: ["Adobe Illustrator", "Maxon Cinema 4D", "Adobe Photoshop Touchups", "Glyphs App"],
    summary: "Engineered a collection of high-concept graphic posters displaying striking monochromatic geometry and safety-orange typographical layers.",
    challenge: "Traditional biennale campaigns rely on generic stock photos. Helios requested a raw kinetic style capturing tension between structural voids and heavy physical concrete blocks.",
    solution: "Modelled geometric structures in Cinema 4D to achieve extreme shadows (chiaroscuro) under virtual high-index lamps. Merged the rendered elements with raw modernist safety-orange vector guidelines and Helvetica type in Adobe Illustrator.",
    results: [
      "Plastered across 40+ transit shelters throughout metropolitan arts districts.",
      "Archived permanently in the Zurich Typographical Poster Catalog database.",
      "Generated an interactive poster customized generator allowing guests to export their own custom frames."
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1541462608141-27b2c7453c6e?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=1200"
    ],
    links: [
      { label: "Interactive Custom Poster Web App", url: "#" },
      { label: "Biennale Brand Identity Specification Sheet", url: "#" }
    ]
  },
  {
    id: "interpack",
    title: "Interpack Processing & Packaging Event (Germany)",
    subtitle: "International Trade Fair Exhibition & Booth Visual Design",
    category: "VISUAL_DESIGN",
    categoryLabel: "Exhibition & Visual Design",
    year: "2026",
    imageUrl: "/DemoPic/IP.jpg",
    client: "Thong Guan Industries Berhad",
    toolsUsed: ["Adobe Illustrator", "Adobe Photoshop", "Adobe Firefly", "Google Gemini Prompting"],
    codeAssistedTools: [],
    summary: "Comprehensive spatial exhibition visual branding, booth display designs, and countdown promotional collateral engineered for Thong Guan Industries Berhad at Interpack in Düsseldorf, Germany.",
    overviewP1: "Crafted high-impact countdown campaign graphics and large-scale architectural exhibition graphics for Thong Guan Industries Berhad, spotlighting their cutting-edge TG Stretch film and 'Get Greener with Data' sustainability showcase at Interpack Düsseldorf.",
    overviewP2: "The design emphasizes structural clarity, bold typography, and technical testing precision (ASTM D4649-03) across spatial booth displays, distributor touchpoints, and international trade fair announcements.",
    challenge: "Standing out within a world-scale trade fair like Interpack in Düsseldorf requires authoritative visual presence, instant clarity from long hall distances, and seamless communication of technical packaging metrics and sustainability values.",
    userFlow: "Designed an engaging visual campaign flow starting from social media countdown visuals ('7 Days To Go') to trade hall wayfinding signage, prominent booth identification (Booth No: 10E43), and immersive machine & pallet testing display zones.",
    solution: "Engineered a striking, high-contrast visual design system utilizing vibrant brand blues, crisp technical data overlays, and clear architectural spatial mockups that elevate company authority on the international trade stage.",
    promptExample: "International trade fair exhibition booth graphics, Thong Guan Industries Interpack Düsseldorf, modern sustainable packaging trade display, dynamic technical data banners, Booth 10E43, high fidelity industrial rendering --ar 16:9",
    results: [
      "Maximum brand visibility and attendee recall across Hall 10 at Messe Düsseldorf.",
      "Clear spatial communication of Thong Guan's testing capabilities and sustainable film innovations.",
      "Flawless print and digital execution across countdown graphics and trade booth displays."
    ],
    galleryImages: [
      "/DemoPic/IP.jpg",
      "/DemoPic/NT.jpg",
      "/DemoPic/BP.jpg",
      "/DemoPic/MP.jpg"
    ],
    links: [
      { label: "View Exhibition Visual Guidelines", url: "#" },
      { label: "Thong Guan Interpack Showcase", url: "#" }
    ]
  }
];

export const DUMMY_RECIPES: PromptRecipe[] = [
  // PACKAGING DESIGN
  {
    id: "recipe-pack-1",
    title: "Zenith Nourishing Forest Serum Jars",
    description: "Premium skin-care frosted amber bottle mockups inside a natural woodland moss setting.",
    category: "packaging",
    software: "Midjourney v6.0 + Photoshop",
    rawConcept: "Sleek organic cosmetics glass bottle with real solid wood cap on a bed of dry moss",
    refinedPrompt: "Stunning cosmetic skin-care bottle container mockup, heavy frosted amber glass jar with natural solid oak wood cap, resting on forest dry moss and raw cedar wood substrate, soft direct morning sunlight casting beautiful leaf shadows, depth of field, premium editorial organic beauty shot --ar 4:3 --v 6.0",
    parameters: "Aspect Ratio: 4:3, Style: Minimal Organic, Lighting: Soft Morning Sun Side shadows",
    imageUrl: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800",
    productDesignUse: "Serves as the tactile structure sample for cosmetic packaging. The Amber glass 3D coordinate from the prompt was mapped onto a standardized manufacturing template in Adobe Illustrator to print exact adhesive labels with matte-white finishing.",
    contentUse: "Repurposed for Shopify banner carousels and Instagram product grids. Added transparent typography and vector vector-leaf patterns, creating a cohesive clean organic lifestyle vibe."
  },
  {
    id: "recipe-pack-2",
    title: "Coterie Botanical Honey Flask",
    description: "Bespoke hexagonal glass vessel showing golden honey viscosity under high-contrast lights.",
    category: "packaging",
    software: "Midjourney v6.0 + Illustrator",
    rawConcept: "Hexagonal glass honey jar with a brass metallic screw lid, clean brand monogram paper labels",
    refinedPrompt: "Premium organic wild honey jar mockup, bespoke hexagonal glass flask containing brilliant amber-gold fluid, modern brass metal lid, minimalist textured cream-paper label with gold foil embossed floral line art, studio soft side backlighting, reflective matte-black concrete tabletop --ar 4:3 --v 6.0",
    parameters: "Aspect Ratio: 4:3, Style: Premium Gourmet Retail, Lighting: Chiaroscuro Side-Refraction",
    imageUrl: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=800",
    productDesignUse: "Used to study highlight/lowlight glass refraction values. The gold-foil vector dieline was finalized in Adobe Illustrator and embedded directly in Photoshop mockups to prove high-end metallic foil density to retail buyers.",
    contentUse: "Deployed on Wix landing pages and marketing email headers. The negative workspace borders were extended to blend beautifully with rich dark-chocolate background divs, showcasing the raw golden honey glow."
  },
  {
    id: "recipe-pack-3",
    title: "EcoSleeve Minimal Grey Soap Box",
    description: "A highly sustainable, folded card-stock package with raw debossed minimalist typography.",
    category: "packaging",
    software: "Gemini Image Pro + Illustrator",
    rawConcept: "Minimalistic square soap bar package box in recycled grey paperboard with raw texture",
    refinedPrompt: "High-end minimalist product box mockup, bespoke square organic soap bar package in thick recycled charcoal grey card-stock, debossed geometric monogram in center, raw textured paper substrate, beautiful soft natural shadows, Scandinavian editorial design photography layout --ar 4:3",
    parameters: "Aspect Ratio: 4:3, Style: Scandinavian Eco-Brutalist, Finish: Debossed letterpress texturing",
    imageUrl: "https://images.unsplash.com/photo-1607006342411-10077ef7b7c2?auto=format&fit=crop&q=80&w=800",
    productDesignUse: "Helped develop zero-waste folding dieline cutter-guides in Adobe Illustrator. Allowed the client to authorize exact gray cardboard pulping tint and letterpress indentation depth beforehand.",
    contentUse: "Utilized for TikTok video backdrops and Pinterest style boards. Combined with crisp Swiss typography overlay elements to showcase ZN Studio's sustainable product design values."
  },

  // DIGITAL UI/UX
  {
    id: "recipe-ui-1",
    title: "Vela Mobile Crypto Wallet",
    description: "Dazzling high-fidelity iOS FinTech layout using clean bento grids and neon active states.",
    category: "uiux",
    software: "Sleek.design + Figma",
    rawConcept: "A sleek black phone screen interface for cryptocurrency analytics app with neon green line graphs",
    refinedPrompt: "Ultra-modern iOS FinTech app screen dashboard, Vela cryptocurrency transaction interface, dark anthracite background, floating bento card system, gorgeous emerald-green high-index neon light glows, futuristic vector charts, Space Grotesk premium typography --ar 9:16",
    parameters: "Aspect Ratio: 9:16, Theme: High-Contrast Dark FinTech, Fonts: Space Grotesk System",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    productDesignUse: "Translated directly to active Figma visual elements. The modular bento dividers and glowing gradients were converted into reusable auto-layout components for rapid prototype compilation.",
    contentUse: "Integrated as a visual hero mockup inside the main agency portfolio. Adorned with glowing overlays in social media slides to drive UX contract leads."
  },
  {
    id: "recipe-ui-2",
    title: "Loom Elegant Retail E-Commerce",
    description: "Spacious, editorial catalog grids focusing on negative workspace margins and high-fashion assets.",
    category: "uiux",
    software: "Sleek.design + WordPress Elementor",
    rawConcept: "A high-end minimal clothing shop web browser design screen",
    refinedPrompt: "Luxury fashion e-commerce storefront browser screen layout, minimalist design approach, off-white background theme, large high-fashion editorial product images in beige frames, clean tracking typography, fluid bento catalog columns, pristine visual architecture --ar 16:9",
    parameters: "Aspect Ratio: 16:9, Style: Swiss Editorial Minimalism, Palette: Matte Beige & Clean White",
    imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800",
    productDesignUse: "Provided inspiration for a customized WordPress Elementor layout. Recreated the exact asymmetrical spacing and header typography to establish a premium retail catalog feel.",
    contentUse: "Published as a core case-study showcase layout on Wix and LinkedIn. Served as a design benchmark for prospective luxury apparel retailers."
  },
  {
    id: "recipe-ui-3",
    title: "Apex Smart-Home Control Hub",
    description: "A tablet glassmorphism command panel for luxury climate and lighting configurations.",
    category: "uiux",
    software: "Gemini Image Pro + Figma",
    rawConcept: "Smart home dashboard app on a tablet with clean climate controls and light sliders",
    refinedPrompt: "Sleek iPad tablet interface mockup of a luxury smart home automation hub, climate and lighting controls, frosted glass card components with bright amber active indicators, translucent glassmorphism panels, soft ambient orange lighting glow behind cards --ar 4:3",
    parameters: "Aspect Ratio: 4:3, UI Style: Frosted Glassmorphism, Theme: Warm Autumn Hues",
    imageUrl: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=800",
    productDesignUse: "Assisted the UX workflow concept for touch-target safety margin spacing. Designed tactile slider components in Figma that mimic the prompt's frosted glow under responsive touch states.",
    contentUse: "Utilized to produce high-click Facebook lead ads. Paired with interactive video walkthroughs detailing how the frontend UI translates directly to responsive CSS variables."
  },

  // BRAND IDENTITY
  {
    id: "recipe-brand-1",
    title: "Solstice Iridescent Brand Swatches",
    description: "Iridescent geometric and holographic prisms engineered to anchor tech-studio visual collateral.",
    category: "brand",
    software: "ChatGPT DALL-E 3 + Photoshop",
    rawConcept: "Abstract iridescent glass shapes on pitch black background for premium visual identity",
    refinedPrompt: "Modern abstract branding visual board, dynamic floating translucent iridescent 3D geometric shapes, liquid color prisms, matte-black clean flat background, high contrast studio light-field, professional graphic design campaign style sheet --ar 16:9",
    parameters: "Aspect Ratio: 16:9, Style: Prismatic Fluid Glass, Palette: Acid Prism & Deep Anthracite",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    productDesignUse: "Provided the key visual direction for a creative software agency's brand identity package. Built matching high-contrast vector logos in Adobe Illustrator that interact with the iridescent color spectrum.",
    contentUse: "Deployed as full-bleed parallax website backgrounds on corporate homepages. Created animated video loops overlaying the prompt aesthetics to drive Wix merchant portal sign-ups."
  },
  {
    id: "recipe-brand-2",
    title: "Atelier Floral Monogram",
    description: "An elegant, continuous line-art vector logo paired with fine organic stationery paperboards.",
    category: "brand",
    software: "Gemini Image Pro + Illustrator",
    rawConcept: "Elegant luxury emblem for luxury cosmetic brand of a minimalist delicate flower and serif logo",
    refinedPrompt: "Minimalist boutique branding board, Atelier floral monogram logo design, delicate continuous-line golden vector crest, off-white textured fine linen paperboard substrate, high-contrast serif typography branding guidelines --ar 4:3",
    parameters: "Aspect Ratio: 4:3, Style: Floral Line-art Crest, Feel: Delicate Boutique Luxe",
    imageUrl: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800",
    productDesignUse: "Extracted into Adobe Illustrator vectors, polished anchors, and generated custom brand monograms. Applied on physical business cards utilizing high-build spot UV finishing over the flower petals.",
    contentUse: "Integrated into Pinterest styling packages and Instagram reels for branding audits. Allowed clients to instantly understand the power of cohesive serif typography layouts."
  },
  {
    id: "recipe-brand-3",
    title: "Helvetica Swiss Campaign Layouts",
    description: "Bold grid layouts showcasing structural brutalism, neon accents, and raw poster alignments.",
    category: "brand",
    software: "Midjourney v6.0 + Illustrator",
    rawConcept: "Swiss graphic posters with strong bold geometric shapes and minimal typography layout",
    refinedPrompt: "Avant-garde Swiss graphic poster design collection, bold Helvetica typography layout, high-contrast neon orange and matte-slate grey color blocked grids, clean lines, minimalist layout inspiration board, crisp paper finish --ar 16:9",
    parameters: "Aspect Ratio: 16:9, Style: Swiss Typographic Brutalism, Colors: Safety Orange & Slate",
    imageUrl: "https://images.unsplash.com/photo-1541462608141-27b2c7453c6e?auto=format&fit=crop&q=80&w=800",
    productDesignUse: "Inspired the typography hierarchy and structure of ZN Studio's own visual portfolio grid. Created consistent font size ratios across multi-screen bento grids.",
    contentUse: "Utilized as bold poster art headers on Wix and Wordpress landing pages to break the monotony of conventional responsive structures."
  }
];

export const CAPABILITIES_DATA: CapabilityDetail[] = [
  {
    id: "web-design-cms",
    label: "WEB DEV & DESIGN",
    title: "Web Design & CMS Systems",
    subtitle: "High-Performance Responsive Front-Ends & Component Architectures",
    category: "DEVELOPMENT & SYSTEMS",
    categoryLabel: "Engineering & Architecture",
    image: "/Services/Web Development & Design.png",
    summary: "Engineering fast, scalable, and responsive custom websites. Seamlessly bridging the gap between bespoke modular layout code and flexible, client-friendly CMS platforms like WordPress (Elementor) and modern headless frameworks.",
    challenge: "Clients require the pixel-perfect translation of rich Figma files into production websites that remain blazing fast, SEO-optimized, and extremely easy for internal non-technical teams to update and manage without developer bottlenecking.",
    solution: "Developed a clean design-to-code layout blueprint standard combining highly optimized custom styling structures with clean modular blocks. Leveraged local asset optimization, smart caching, and fluid layout transitions to maintain ultra-fast performance.",
    results: [
      "Custom CMS architecture with easily editable layout fields, eliminating developer dependency.",
      "100% Core Web Vitals score and sub-second page loads across both mobile and desktop screens.",
      "Fluid responsive grid systems mapping layout proportions perfectly down to the smallest screens."
    ],
    toolsUsed: ["WordPress Elementor", "Figma", "Tailwind CSS", "Vite", "HTML5 & CSS3"],
    showcases: [
      { title: "TG PowerWrap Website", image: "/TGPW/tgpw1.jpg", projectId: "TGPowerWrap", url: "/case-study-project/TGPowerWrap" },
      { title: "CK Lighting Online Store", image: "/CK Lighting Web/ck1.jpg", projectId: "ck-lighting", url: "/case-study-project/ck-lighting" },
      { title: "SolarEco Website Project", image: "/DemoPic/Demo1.png", isComingSoon: true }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "ui-ux",
    label: "MOBILE UI/UX",
    title: "User Interface & Experience Design",
    subtitle: "Cognitive Interaction Flows, Component Libraries & Design Systems",
    category: "PRODUCT & INTERACTION",
    categoryLabel: "User Interface & User Experience",
    image: "/Services/Mobile UIUX.png",
    summary: "Designing intuitive, beautiful digital products with clean interaction hierarchies. Every component is crafted to minimize cognitive load, utilizing rigorous typography rules, grid alignment, and motion feedback to guide the user naturally.",
    challenge: "Modern web applications often suffer from cluttered dashboard configurations, inconsistent styling tokens, and confusing multi-step flows that increase friction and lead to massive user dropoffs.",
    solution: "Established dynamic design patterns directly on Figma, leveraging layout co-pilots like Sleek.design for rapid wireframing. Standardized consistent color tokens, typography scales, and absolute interactive focus boundaries to maximize usability.",
    results: [
      "Complete responsive component design systems containing buttons, dialog inputs, and state variables.",
      "High-fidelity interactive prototypes simulating absolute final web behavior before code execution.",
      "Sleek layout optimizations reducing conversion friction and dropoff rates by over 35%."
    ],
    toolsUsed: ["Figma", "Sleek.design", "Adobe Photoshop", "Framer", "Tailwind CSS"],
    showcases: [
      { title: "Triply | AI-powered Travel Companion", image: "/Triply/Triply1.jpg", projectId: "Triply", url: "/case-study-project/Triply" },
      { title: "RepX | AI-powered Fitness", image: "/RepX/RepX1.jpg", projectId: "RepX", url: "/case-study-project/RepX" },
      { title: "AI Workspace Apps", image: "/DemoPic/Demo2.png", isComingSoon: true }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1551033406-611cf9a28f67?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "web-app-system",
    label: "WEB APP & SYSTEM",
    title: "Web Applications & Scalable Systems",
    subtitle: "Full-Stack Architecture, High-Performance Backends & Scalable Web Platforms",
    category: "ENGINEERING & SYSTEMS",
    categoryLabel: "Web App & System",
    image: "/Services/Web App & System.png",
    summary: "Building robust, enterprise-grade web applications and scalable system architectures. From high-performance backend databases and secure REST APIs to dynamic responsive front-ends designed for seamless user interaction.",
    challenge: "Growing businesses require robust systems that can handle complex data structures, high concurrent user traffic, and seamless multi-device synchronization without compromising security or speed.",
    solution: "Architected modular full-stack web applications utilizing clean Express servers, secure database integrations, and optimized React front-ends. Implemented rigorous data validation and state management for reliable performance.",
    results: [
      "Scalable system architecture capable of high-throughput data processing.",
      "Secure API endpoints and robust database management systems.",
      "Blazing-fast responsive interfaces ensuring optimal user experience across devices."
    ],
    toolsUsed: ["React & Vite", "Node.js & Express", "TypeScript", "Tailwind CSS", "PostgreSQL / Firestore"],
    showcases: [
      { title: "Pre-school Fee Management System", image: "/PFM/PFM1.jpg", projectId: "Pre-school-Fee-Management", url: "/case-study-project/Pre-school-Fee-Management" },
      { title: "Travel Claim Management System", image: "/DemoPic/Demo6.png", isComingSoon: true },
      { title: "Analytics Management Hub", image: "/DemoPic/Demo3.png", isComingSoon: true }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "ai-native-development",
    label: "AI-Native Development",
    title: "AI-Native Development & Vibe Coding",
    subtitle: "AI-Driven Full-Stack Architecture, Rapid Prototyping & Generative Workflows",
    category: "AI & ENGINEERING",
    categoryLabel: "AI & Full-Stack Systems",
    image: "/Services/AI-native dev.png",
    summary: "Leveraging cutting-edge AI models, agentic workflows, and modern full-stack frameworks to build high-performance, intelligent web applications at unprecedented speed. From custom prompt engineering to automated code generation and AI API integrations.",
    challenge: "Traditional software engineering cycles can be slow and costly when launching new digital products, requiring extensive manual boilerplate and iterative prototyping overhead.",
    solution: "Integrated AI-driven co-pilots and custom agentic coding pipelines to accelerate component generation, automate API route integrations, and optimize design-to-code velocity without sacrificing code quality or security.",
    results: [
      "10x acceleration from concept to high-fidelity production application deployment.",
      "Seamless server-side integration of Gemini API and intelligent LLM workflows.",
      "Clean, modular, and maintainable TypeScript codebase engineered for scale."
    ],
    toolsUsed: ["Google Gemini API", "React & Vite", "TypeScript", "Tailwind CSS", "Node.js"],
    showcases: [
      { title: "KertasDagang | Intelligent Finance for Everyone", image: "/DemoPic/Demo4.png", isComingSoon: true },
      { title: "Smart Copilot Assistant", image: "/DemoPic/Demo3.png", isComingSoon: true },
      { title: "GenAI Workflow Orchestrator", image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800", isComingSoon: true }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "brand-identity",
    label: "Brand Identity",
    title: "Brand Strategy & Visual Systems",
    subtitle: "Meaningful Typography, Identity Frameworks & Vector Guidelines",
    category: "VISUAL STRATEGY",
    categoryLabel: "Brand Strategy & Logo Design",
    image: "/Services/Brand Identity.png",
    summary: "Crafting distinct visual signatures that capture a brand's soul. Defining memorable logo marks, bespoke typography systems, precise color coordinates, and complete design standards that guarantee absolute visual consistency across print and digital media.",
    challenge: "Brands need to build immediate trust and recognition in highly saturated physical and digital marketplaces. Generic templates fail; bespoke, high-contrast visual systems are required to stand out.",
    solution: "Researched regional and global visual trends with Perplexity AI, built expressive moodboards in Adobe Firefly, and drafted pixel-perfect vector guidelines in Adobe Illustrator. Refined visual proportions to guarantee readability at any scale.",
    results: [
      "Scalable vector master assets including custom-modified typographic glyphs and unique symbols.",
      "Comprehensive brand guidelines detailing color schemes, safety margins, and typography pairs.",
      "Cohesive collateral asset package ready for instant digital and physical commercial deployment."
    ],
    toolsUsed: ["Adobe Illustrator", "Adobe Photoshop", "Adobe Firefly", "Google Gemini Prompting"],
    showcases: [
      { title: "Warisan Ayah 3Q Catering", image: "/DemoPic/WA.jpg", isComingSoon: true },
      { title: "NBZ Pest Control & Cleaning Service", image: "/DemoPic/NBZ.jpg", isComingSoon: true },
      { title: "Verdant Organic Identity", image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1635492491273-455af7728453?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "packaging",
    label: "BRAND PACKAGING",
    title: "Structural Packaging & Print Craft",
    subtitle: "3D Renderings, Carton Cutter-Guides & Tactile Material Finishes",
    category: "PHYSICAL CRAFT",
    categoryLabel: "Product Packaging Design",
    image: "/Services/Brand Packaging.png",
    summary: "Merging artistic aesthetics with physical manufacturing precision. Drafting perfect carton structural templates, laser-embossing vector layers, and using generative AI workflows to model photo-realistic 3D product previews.",
    challenge: "Transitioning from a flat visual concept to a physical, manufactured folding carton or bottle that folds correctly, protects contents, and commands premium shelf space in retail environments.",
    solution: "Engineered exact packaging flat-patterns (cutter-guides) in Adobe Illustrator. Created hyper-realistic product textures using Midjourney prompted with Gemini, and blended them seamlessly onto 3D bottle prototypes inside Adobe Photoshop.",
    results: [
      "Ready-for-manufacturer vector cutter-guides with score, crease, and bleed markings.",
      "Ultra-high-resolution 3D product composite mockups for advertising and marketing.",
      "Premium print specification layers (laser embossing, spot UV, tactile matte finishes)."
    ],
    toolsUsed: ["Adobe Illustrator", "Adobe Photoshop", "Adobe Firefly AI", "Google Flow", "Google Gemini Prompting"],
    showcases: [
      { title: "Buff Packaging", image: "/Buff/Buff Packaging_mockup 1.jpg", projectId: "BuffBox", url: "/case-study-project/BuffBox" },
      { title: "BoltDuo", image: "/DemoPic/Front BoltDuo Picture.jpg", isComingSoon: true },
      { title: "DailyWhite by Dollykish", image: "/DemoPic/Dollykish.jpg", isComingSoon: true }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1559163263-e3c11f45c55d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1627389955805-7389d424b953?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "visual-design",
    label: "MARKETING DIGITAL DESIGN",
    title: "High-Impact Visual Art & Composition",
    subtitle: "Editorial Layouts, Artistic Collages & Generative Visual Direction",
    category: "ART & LAYOUT",
    categoryLabel: "Visual Art & Graphic Design",
    image: "/Services/Marketing Digital Design.png",
    summary: "Orchestrating shape, negative space, and depth to craft memorable, museum-grade visual stories. Applying classic Swiss grid principles blended with cutting-edge generative AI layers to elevate web headers, magazine spreads, and digital artwork.",
    challenge: "Capturing short modern attention spans in digital environments requires bold, beautifully balanced compositions that stand out from flat, repetitive stock layouts.",
    solution: "Combined high-fidelity digital graphics with generative textures and custom gradients. Leveraged advanced compositing techniques to align lighting, shadow, and depth to create powerful, evocative visual statements.",
    results: [
      "Breathtaking hero graphics, headers, and digital campaign asset designs.",
      "Sophisticated asymmetric grid templates prioritizing visual hierarchy and readability.",
      "Art-directed asset libraries ready for seamless multi-channel campaign use."
    ],
    toolsUsed: ["Adobe Photoshop", "Adobe Illustrator", "Adobe Firefly", "Midjourney"],
    showcases: [
      { title: "Interpack Processing & Packaging Event (Germany)", image: "/Interpack/interpack-2026-logo.jpg", projectId: "interpack", url: "/case-study-project/interpack" },
      { title: "Newton R&D Centre | Corporate Social Media Design", image: "/DemoPic/NT.jpg", isComingSoon: true },
      { title: "Money Pocket (CK Lighting X Black Hanifah)", image: "/DemoPic/MP.jpg", isComingSoon: true }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1550684847-75bdda21cc95?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?auto=format&fit=crop&q=80&w=800"
    ]
  }
];
