export interface TechFeature {
  id: string;
  name: string;
  category: string;
  description: string;
  highlight: string;
  benefit: string;
  iconName: string;
  gridSpan: string; // Tailwind grid span class for Bento design
}

export const technologyData: TechFeature[] = [
  {
    id: "microscope",
    name: "Carl Zeiss Dental Microscope",
    category: "Microscopic Precision",
    description: "Enables root canal treatments and restorations under 25x high magnification, revealing structural details invisible to the naked eye.",
    highlight: "25x Magnification",
    benefit: "Saves teeth that would otherwise need extraction.",
    iconName: "Binary",
    gridSpan: "md:col-span-2 md:row-span-2"
  },
  {
    id: "cbct",
    name: "Carestream 3D CBCT Scanner",
    category: "3D Digital Diagnostics",
    description: "Generates high-definition 3D dental scans for ultra-precise bone density assessment and virtual implant planning with 90% less radiation than medical CT scans.",
    highlight: "HD 3D Imaging",
    benefit: "Flawless implant alignment & safer surgical guide fabrication.",
    iconName: "Layers",
    gridSpan: "md:col-span-1 md:row-span-1"
  },
  {
    id: "itero",
    name: "iTero Element Intraoral Scanner",
    category: "Digital Impressions",
    description: "Replaces uncomfortable clay impressions with clean, instant, high-precision 3D scans of the entire oral cavity in less than 2 minutes.",
    highlight: "6000 frames/sec",
    benefit: "Instant visual preview of orthodontic alignment results.",
    iconName: "Scan",
    gridSpan: "md:col-span-1 md:row-span-2"
  },
  {
    id: "cadcam",
    name: "In-house CAD/CAM Veneer Lab",
    category: "Prosthodontics",
    description: "Utilizes advanced digital design and ceramic milling systems to craft custom veneers, crowns, and inlays with micrometer accuracy.",
    highlight: "Same-Day Delivery",
    benefit: "Eliminates multiple visits and temporary crowns.",
    iconName: "Cpu",
    gridSpan: "md:col-span-1 md:row-span-1"
  },
  {
    id: "sterilization",
    name: "Class-B Autoclave Sterilization",
    category: "Safety Standards",
    description: "Implements high-vacuum steam sterilization conforming to rigid European EN13060 medical standards, ensuring 100% elimination of all microbes.",
    highlight: "100% Sterile",
    benefit: "Zero cross-contamination risk, absolute patient safety.",
    iconName: "ShieldCheck",
    gridSpan: "md:col-span-2 md:row-span-1"
  }
];
