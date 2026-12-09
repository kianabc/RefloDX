// Single source of truth for site content that appears in more than one place.
// Edit copy here and it updates everywhere.

export const site = {
  name: "RefloDx",
  legalName: "RefloDx, Inc.",
  product: "SondeFlux",
  url: "https://www.reflodx.com",
  email: "info@reflodx.com",
  tagline: "Better Diagnostics, Better Lives",
  description:
    "RefloDx is developing SondeFlux, an investigational ultrasound-based device designed to non-invasively detect and characterize laryngopharyngeal reflux (LPR) at home.",
  address: {
    street: "190 N. Cutler Dr., Suite A",
    city: "North Salt Lake",
    region: "UT",
    postal: "84054",
  },
  disclaimer:
    "SondeFlux™ is an investigational device. It is not available for commercial sale and has not been cleared by the U.S. Food and Drug Administration.",
};

export const nav = [
  { href: "/technology", label: "Technology" },
  { href: "/lpr", label: "Why LPR" },
  { href: "/clinicians", label: "Clinicians" },
  { href: "/partners", label: "Investors & Partners" },
  { href: "/about", label: "About" },
  { href: "/news", label: "News" },
];

export const patents = [
  { id: "US 10,617,387 B2", region: "United States" },
  { id: "EP 3,506,816 B1", region: "Europe" },
  { id: "BR 112019003315-7", region: "Brazil" },
];

export const measures = [
  {
    name: "Direction",
    body: "Sensors at several planes along the neck are designed to tell a bolus travelling up from one travelling down.",
  },
  {
    name: "Duration",
    body: "How long the esophagus stays distended during each event.",
  },
  {
    name: "Frequency",
    body: "How often events occur across a full day and night of normal life.",
  },
  {
    name: "Magnitude",
    body: "The relative size of each event, drawn from the strength of the acoustic signature.",
  },
];

export type Person = {
  name: string;
  role: string;
  linkedin?: string;
  photo?: string;
  bio?: string;
};

// Bios use only facts from published sources (University of Utah Health,
// Utah Governor's Office of Economic Opportunity, RefloDx press releases).
// Add `photo` and `bio` for the remaining people when the team supplies them.
export const leadership: Person[] = [
  {
    name: "Gregory Critchfield, M.D., M.S.",
    role: "Chair & Chief Executive Officer",
    linkedin: "https://www.linkedin.com/in/gregory-critchfield-a1402944/",
    photo: "/team/gregory-critchfield.jpg",
    bio: "A physician and diagnostics executive. Dr. Critchfield was president of Myriad Genetic Laboratories from 1998 to 2010 and Chief Medical and Science Officer of Quest Diagnostics before that. As chairman and CEO of Sera Prognostics he led the company from scientific discovery to the public markets. He served 15 years as an NIH grant reviewer and study section chair, holds an M.D. from the University of Utah and an M.S. in biophysical sciences from the University of Minnesota, and received the Utah Governor's Medal for Science and Technology.",
  },
  {
    name: "Rudy Wilcox",
    role: "Founder & Chief Technology Officer",
    photo: "/team/rudy-wilcox.jpg",
    bio: "Rudy founded RefloDx while earning his master's in biomedical engineering at the University of Utah, after clinicians asked his team for a better way to detect reflux. He previously worked at Blackrock Neurotech on technology for people with neurological disorders. He took the idea from a second-place finish at the university's Bench to Bedside competition through NSF Phase I and Phase II awards.",
  },
  {
    name: "David Clark Dobson",
    role: "Software Engineer",
    photo: "/team/david-clark-dobson.jpg",
    linkedin: "https://www.linkedin.com/in/david-clark-dobson-6a9b5a32/",
  },
];

export const board: Person[] = [
  {
    name: "Andrew Gotshalk",
    role: "Board Member",
    photo: "/team/andrew-gotshalk.jpg",
    linkedin: "https://www.linkedin.com/in/andrew-gotshalk-7814433/",
  },
  {
    name: "Theodore Espiritu",
    role: "Board Observer",
    photo: "/team/theodore-espiritu.jpg",
    linkedin: "https://www.linkedin.com/in/theodoreespiritu/",
  },
];

export const investors = [
  "Crocker Ventures",
  "Wild Tree Ventures",
  "Convoi Ventures",
  "Nucleus Fund",
  "Park City Angels",
  "TransAtlantic Angels",
];

export const collaborators = [
  "University of Utah",
  "Mass General Brigham / Brigham and Women's Hospital",
  "Medical College of Wisconsin",
];

export const advisorySpecialties = [
  "Gastroenterology",
  "Otolaryngology",
  "Radiology",
  "Echocardiography",
];

export const supporters = [
  {
    name: "National Science Foundation",
    detail: "SBIR Phase II award",
    logo: "/brand/nsf.png",
  },
  {
    name: "USTAR",
    detail: "Utah Science Technology and Research initiative (historical support)",
    logo: "/brand/ustar.png",
  },
  {
    name: "State of Utah",
    detail: "Technology Acceleration Program (TAP) grant",
    logo: "/brand/utah-goeo.png",
  },
  {
    name: "University of Utah",
    detail: "Spun out of the Center for Medical Innovation",
    logo: "/brand/university-of-utah.svg",
  },
];

export const faqs = [
  {
    q: "Is SondeFlux available to order or prescribe?",
    a: "No. SondeFlux is an investigational device in development. It is not available for commercial sale and has not been cleared by the FDA.",
  },
  {
    q: "What is laryngopharyngeal reflux (LPR)?",
    a: "LPR is the retrograde movement of gastric contents into the upper esophagus. It happens to everyone to some degree. When it is excessive it is associated with respiratory distress, upper and lower airway disease, poor growth, malnutrition, trouble swallowing, and excessive vomiting.",
  },
  {
    q: "How is SondeFlux different from ultrasound imaging?",
    a: "SondeFlux does not form images. It transmits low-pressure sound waves from single-point transducers placed on the skin and analyzes the reflected signal. Without image processing or a trained sonographer at the bedside, the system can be small, portable, and worn for extended periods.",
  },
  {
    q: "What does it replace?",
    a: "It is being developed as a non-invasive alternative to catheter-based pH probe studies and combined pH/multichannel intraluminal impedance (MII-pH) studies, and to empiric treatment with medication in the absence of objective data.",
  },
  {
    q: "Who is it being developed for?",
    a: "Both pediatric and adult populations. The current catheter-based tests are especially burdensome for infants and children, which is where the work began.",
  },
  {
    q: "How can clinicians or institutions get involved?",
    a: "We welcome conversations with gastroenterologists, otolaryngologists, pulmonologists, and researchers interested in clinical collaboration. Use the contact form and choose “Clinician or researcher.”",
  },
];

export const inquiryTypes = [
  "Investor",
  "Strategic partner",
  "Clinician or researcher",
  "Media",
  "Other",
];
