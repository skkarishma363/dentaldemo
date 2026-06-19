export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  treatment: string;
  comment: string;
  date: string;
}

export const testimonialsData: Testimonial[] = [
  {
    id: "review-1",
    name: "Ravi Teja Varma",
    location: "Kakinada",
    rating: 5,
    treatment: "Dental Implants",
    comment: "I was very nervous about getting implants, but Dr. Sandeep explained the 3D-guided technique and made me feel completely relaxed. The surgery was practically painless, and my new teeth look and feel 100% natural! Incredible facility.",
    date: "1 month ago"
  },
  {
    id: "review-2",
    name: "Padma Sree K.",
    location: "Ramanayyapeta",
    rating: 5,
    treatment: "Microscopic Root Canal",
    comment: "Excellent treatment by Dr. Sravani. She finished the entire root canal in a single visit with absolutely no pain. The microscope equipment they use is very impressive. The hygiene and sanitization standards are outstanding.",
    date: "2 weeks ago"
  },
  {
    id: "review-3",
    name: "Sandeep Mandipudi",
    location: "Hyderabad / Kakinada",
    rating: 5,
    treatment: "Smile Makeover",
    comment: "I got my smile makeover done here using ceramic veneers. The digitalization of the smile design let me preview the result before the treatment. It completely transformed my confidence. The staff is polite, professional, and world-class.",
    date: "3 weeks ago"
  },
  {
    id: "review-4",
    name: "Ananya Patnaik",
    location: "Samalkot",
    rating: 5,
    treatment: "Pediatric Care",
    comment: "Apex is the absolute best for kids. My 6-year-old son actually enjoys visiting Dr. Sravani. She is incredibly gentle and uses computer-guided anesthesia which means no painful needles. Highly recommend them!",
    date: "2 months ago"
  },
  {
    id: "review-5",
    name: "Satyanarayana Raju",
    location: "Kakinada",
    rating: 5,
    treatment: "Full Mouth Implants",
    comment: "Apex Dental Hospital is the most advanced center in our region. Their digital scans, clean operation theaters, and prompt appointments are incomparable. Dr. Sandeep is highly experienced and treated my severe bone loss successfully.",
    date: "1 month ago"
  }
];
