export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  iconName: string;
  benefits: string[];
  duration: string;
  techUsed: string;
  imageUrl: string;
  recovery: string;
  price: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "implants",
    title: "Dental Implants",
    shortDesc: "Permanent, natural-looking replacement for missing teeth using advanced titanium structures.",
    longDesc: "Apex specializes in computer-guided keyhole implants that offer zero-compromise stability and natural aesthetics. Our high-precision surgical guides reduce treatment time and accelerate healing, giving you lifetime permanence.",
    iconName: "Smile",
    benefits: ["Lifetime durability", "Natural tooth appearance & function", "Preserves jawbone structure", "99.2% success rate"],
    duration: "1 - 2 hours per session",
    techUsed: "3D CBCT, Digital Surgical Guides",
    imageUrl: "/images/service_implants.png",
    recovery: "2 - 3 Days (Minimal discomfort)",
    price: "Starting from ₹18,000"
  },
  {
    id: "root-canal",
    title: "Microscopic Root Canal",
    shortDesc: "Painless, precise nerve therapy to save infected teeth using high-magnification endodontics.",
    longDesc: "Say goodbye to traditional painful root canals. At Apex, we perform root canal treatments under high-magnification dental microscopes, ensuring thorough cleaning of root micro-canals with minimal tissue trauma and zero discomfort.",
    iconName: "ShieldAlert",
    benefits: ["Virtually painless procedure", "Preserves the natural tooth", "Microscopic precision cleaning", "Single-visit option available"],
    duration: "45 - 60 minutes",
    techUsed: "Zeiss Microscope, Rotary Endodontics",
    imageUrl: "/images/service_rootcanal.png",
    recovery: "Immediate (No downtime)",
    price: "Starting from ₹3,500"
  },
  {
    id: "whitening",
    title: "Teeth Whitening",
    shortDesc: "Zoom laser teeth whitening for an instantly brighter, radiant smile.",
    longDesc: "Transform dull or stained teeth into a brilliant white smile. Our professional clinical whitening system targets deep-set stains from tea, coffee, and age, providing up to 8 shades of whitening safely in a single session.",
    iconName: "Sparkles",
    benefits: ["Immediate, noticeable results", "Safe for tooth enamel", "Customized sensitivity protection", "Long-lasting brightness"],
    duration: "45 minutes",
    techUsed: "Philips Zoom Laser System",
    imageUrl: "/images/service_whitening.png",
    recovery: "Immediate",
    price: "Starting from ₹7,000"
  },
  {
    id: "smile-makeover",
    title: "Digital Smile Makeover",
    shortDesc: "Custom-designed ceramic veneers and crowns matching your unique facial structure.",
    longDesc: "Using state-of-the-art Digital Smile Design (DSD), we map your facial proportions and design your dream smile before any work begins. Get ultra-thin premium porcelain veneers crafted in our CAD/CAM lab for natural brilliance.",
    iconName: "Award",
    benefits: ["Fully personalized smile design", "Correction of spaces, chips & stains", "Preview your smile beforehand", "Ultra-thin, durable ceramic"],
    duration: "2 - 3 visits",
    techUsed: "CAD/CAM Digital Veneers, Smile Design Software",
    imageUrl: "/images/service_makeover.png",
    recovery: "1 - 2 Days",
    price: "Consultation Required"
  },
  {
    id: "orthodontics",
    title: "Orthodontics & Aligners",
    shortDesc: "Invisalign clear aligners and modern braces for adults and teens.",
    longDesc: "Straighten your teeth discreetly with Invisalign, the world's most advanced clear aligner system. Using our iTero scanner, we generate a 3D simulation of your teeth alignment journey, ensuring custom-fit comfort.",
    iconName: "Activity",
    benefits: ["100% metal-free clear aligners", "Removable and comfortable", "Precise teeth alignment", "Reduced clinic visits"],
    duration: "6 - 18 months",
    techUsed: "iTero 3D Intraoral Scanner, Invisalign System",
    imageUrl: "/images/service_ortho.png",
    recovery: "None (Zero lifestyle disruption)",
    price: "Starting from ₹45,000"
  },
  {
    id: "pediatric",
    title: "Pediatric Dentistry",
    shortDesc: "Warm, friendly, and anxiety-free dental care for children and toddlers.",
    longDesc: "Our pediatric team specializes in building a fun, positive dental experience for kids. From preventative fluorides and sealants to kid-friendly cavity solutions, we foster healthy habits in a comfortable, playful space.",
    iconName: "Heart",
    benefits: ["Gentle, child-focused dentists", "Anxiety-free, play-based environment", "Fluoride treatment & sealants", "Early bite correction advice"],
    duration: "30 - 45 minutes",
    techUsed: "Pain-Free Computerized Anesthesia",
    imageUrl: "/images/service_pediatric.png",
    recovery: "Immediate",
    price: "Starting from ₹1,200"
  },
  {
    id: "general",
    title: "General Dentistry & Hygiene",
    shortDesc: "Comprehensive checkups, ultrasonic scaling, and premium restorations.",
    longDesc: "Maintain optimal oral health with our elite preventative packages. We utilize ultrasonic dental scaling for deep hygiene cleaning and biometric composite materials for natural, durable tooth restorations.",
    iconName: "HeartPulse",
    benefits: ["Deep clean with ultrasonic tech", "High-accuracy early cavity detection", "Biocompatible composite fillings", "Personalized oral health roadmap"],
    duration: "30 - 60 minutes",
    techUsed: "Ultrasonic Scalers, Intraoral Cameras",
    imageUrl: "/images/service_general.png",
    recovery: "Immediate",
    price: "Starting from ₹1,000"
  }
];
