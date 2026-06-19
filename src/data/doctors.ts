export interface DoctorProfile {
  id: string;
  name: string;
  role: string;
  qualifications: string;
  specialty: string;
  experience: string;
  bio: string;
  imagePlaceholder: string;
  achievements: string[];
  focus: string[];
}

export const doctorsData: DoctorProfile[] = [
  {
    id: "dr-sandeep",
    name: "Dr. G. Sandeep Kumar, MDS",
    role: "Clinical Director & Principal Implantologist",
    qualifications: "BDS, MDS (Prosthodontics & Crown Bridge), Fellowship in Oral Implantology (USA)",
    specialty: "Dental Implants & Full Mouth Reconstruction Specialist",
    experience: "10+ Years of Excellence",
    bio: "Dr. Sandeep is an award-winning Prosthodontist and Implant Specialist. Having completed advanced fellowships in computerized implantology in the United States, he specializes in painless immediate-load implants, bone graft surgeries, and full-mouth rehabilitation. He has successfully placed over 3,000 implants.",
    imagePlaceholder: "/images/dr-sandeep.jpg", // Placeholder path but will render premium SVG/CSS representation if files missing
    achievements: [
      "Fellow of the International Congress of Oral Implantologists (ICOI)",
      "Best Implantologist Award (State Healthcare Awards 2024)",
      "Certified Digital Smile Design Specialist"
    ],
    focus: [
      "Zygomatic & Basal Implants",
      "Digital Full Mouth Rehabilitation",
      "Porcelain Veneers & Ceramic Crowns",
      "Guided Bone Regeneration"
    ]
  },
  {
    id: "dr-sravani",
    name: "Dr. G. Sravani, MDS",
    role: "Chief Consultant Endodontist & Pediatric Specialist",
    qualifications: "BDS, MDS (Conservative Dentistry & Endodontics)",
    specialty: "Microscopic Root Canal & Restorative Specialist",
    experience: "8+ Years of Clinical Expertise",
    bio: "Dr. Sravani is a leading micro-endodontist specialized in saving natural teeth and managing pediatric dental health. She is widely praised by patients for her extremely gentle, patient-centric approach and expertise in performing single-visit microscopic root canal procedures under high-magnification Carl Zeiss scopes.",
    imagePlaceholder: "/images/dr-sravani.jpg",
    achievements: [
      "Member of the Indian Association of Conservative Dentistry and Endodontics",
      "Pioneer in Computer-Controlled Anesthesia in the East Godavari Region",
      "Published Researcher in Laser-Assisted Root Canals"
    ],
    focus: [
      "Single-visit Microscopic Root Canals",
      "Laser-Assisted Endodontics",
      "Anxiety-free Pediatric Dentistry",
      "Tooth-Colored Biocompatible Restorations"
    ]
  }
];
