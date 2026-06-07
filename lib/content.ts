/**
 * Single source of truth for site copy.
 *
 * All text below is extracted verbatim (or lightly de-duplicated) from the
 * client's existing TTG Staffing Solutions website. No placeholder content.
 */
import {
  Award,
  BarChart3,
  Briefcase,
  Building2,
  Factory,
  FileText,
  Fuel,
  Handshake,
  Landmark,
  Linkedin,
  type LucideIcon,
  Search,
  ShieldCheck,
  ShoppingBag,
  Target,
  UsersRound,
} from "lucide-react";
import type {
  CoreValue,
  Faq,
  Industry,
  Pillar,
  Service,
} from "@/lib/types";

export const SITE = {
  name: "TTG Staffing Solutions",
  shortName: "TTG",
  tagline: "Your Caddie in Staffing & Recruiting",
  subTagline: "Connecting Exceptional Talent with Reputable Organizations",
  email: "bbarclay@ttgstaffing.com",
  copyrightYear: 2035,
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/employers", label: "For Employers" },
  { href: "/job-seekers", label: "For Job Seekers" },
  { href: "/contact", label: "Contact Us" },
] as const;

/** Home — "How We Work" intro copy. */
export const HOW_WE_WORK = {
  heading: "How We Work",
  subheading: "Simplified Process",
  employersCopy:
    "For Employers, our process involves a comprehensive analysis to ensure the ideal alignment between candidates and client culture. This is followed by stringent placement standards and a relationship-driven strategy.",
  jobSeekersCopy:
    "For Job Seekers, we strive to set our candidates up for success by writing comprehensive resumes, coaching on interview etiquette, and teaching our candidates how to maximize their exposure on various job sites.",
} as const;

/** Home — the three value pillars. */
export const PILLARS: readonly Pillar[] = [
  {
    id: "alignment-analysis",
    title: "Alignment Analysis",
    description:
      "We pride ourselves in using data-driven insights to source, vet, and present quality candidates to your current job openings.",
    icon: BarChart3,
  },
  {
    id: "placement-standards",
    title: "Stringent Placement Standards",
    description:
      "Every placement undergoes a meticulous vetting process to guarantee excellence in skills, qualifications, and work-culture alignment.",
    icon: ShieldCheck,
  },
  {
    id: "relationship-building",
    title: "Relationship Building",
    description:
      "Our strategy focuses on building lasting relationships with clients and candidates, ensuring mutual success and satisfaction.",
    icon: Handshake,
  },
];

/** Home — FAQ accordion content. */
export const FAQS: readonly Faq[] = [
  {
    id: "submitting-a-request",
    question: "Submitting a Request",
    answer:
      "To submit a request for either employer or job seeker services, visit our contact page and fill out your information. Our team will review your requirements and get in touch with you promptly.",
  },
  {
    id: "why-ttg",
    question: "Why TTG?",
    answer:
      "With a tenured career in staffing and recruiting, we've placed numerous candidates within Fortune 500 companies across numerous industries. With this type of clientele, they have strict hiring standards, large expectations, and demand results in a timely fashion. We're taking those standards and applying them to our process to deliver quality talent to your business.",
  },
  {
    id: "job-seeker-services",
    question: "How do Job Seeker services work?",
    answer:
      "That's entirely up to you. 30 minute consultations are free of charge to get a better picture of what you're needing in your career search before any talk of service / payment.",
  },
  {
    id: "recruitment-process",
    question: "Recruitment Process",
    answer:
      "Our recruitment process involves initial candidate screening, cultural fit analysis, and final placement. We ensure that every candidate aligns with your company's values and requirements.",
  },
  {
    id: "recruitment-duration",
    question: "Recruitment Process Duration",
    answer:
      "The recruitment process duration varies based on the position and candidate availability. On average, it takes between 4 to 6 weeks to finalize a placement. There's a fine line between a candidate that can do the job, and one that is right for the job. We find candidates that are right for the job.",
  },
  {
    id: "industry-expertise",
    question: "Industry Expertise",
    answer:
      "We bring years of staffing and recruiting experience across numerous industries such as Industrial, Finance, Retail, and Oil/Energy to the table to ensure that your specific industry needs are being met.",
  },
];

/** About — mission & narrative copy. */
export const ABOUT = {
  heading: "About TTG",
  mission:
    "At TTG, our mission is to connect quality talent with exceptional organizations, empowering both to thrive.",
  employersCopy:
    "For our employers, we are committed to delivering personalized staffing solutions that drive success, foster growth, and build lasting relationships.",
  jobSeekersCopy:
    "For our job seekers, our goal is to make you stand out from other candidates with a professionally tailored resume, effective interview coaching, and efficient job board / LinkedIn navigation.",
  caddieCopy:
    "From start to finish, or tee to green, we'll be with you or your business every step of the way in your job search, or hiring strategy — like a good caddie should.",
} as const;

/** About — industry verticals. */
export const INDUSTRIES: readonly Industry[] = [
  {
    id: "industrial",
    name: "Industrial",
    blurb:
      "Skilled trades, manufacturing, and operations talent vetted for safety and reliability.",
    icon: Factory,
  },
  {
    id: "finance",
    name: "Finance",
    blurb:
      "Analysts, accountants, and finance leaders matched to your compliance and growth goals.",
    icon: Landmark,
  },
  {
    id: "retail",
    name: "Retail",
    blurb:
      "Customer-facing and management talent that protects your brand and drives revenue.",
    icon: ShoppingBag,
  },
  {
    id: "oil-energy",
    name: "Oil / Energy",
    blurb:
      "Technical and field specialists for the demanding pace of the energy sector.",
    icon: Fuel,
  },
];

/** About — recruitment philosophy / core values. */
export const CORE_VALUES: readonly CoreValue[] = [
  {
    id: "fortune-500-standards",
    title: "Fortune 500 Standards",
    description:
      "We apply the strict hiring standards, large expectations, and timely results demanded by Fortune 500 clientele to every business we serve.",
    icon: Award,
  },
  {
    id: "right-for-the-job",
    title: "Right for the Job",
    description:
      "There's a fine line between a candidate who can do the job and one who is right for it. We find candidates who are right for the job.",
    icon: Target,
  },
  {
    id: "data-driven",
    title: "Data-Driven Insights",
    description:
      "We source, vet, and present quality candidates using data-driven insights tailored to your current openings.",
    icon: BarChart3,
  },
  {
    id: "lasting-relationships",
    title: "Lasting Relationships",
    description:
      "Our strategy is built on lasting relationships with clients and candidates, ensuring mutual success and satisfaction.",
    icon: Handshake,
  },
];

/** Employers — services. */
export const EMPLOYER_INTRO =
  "At TTG, we specialize in providing tailored and comprehensive workforce solutions to meet the dynamic needs of your business. From direct placements, to workforce planning consultations, we offer a diverse range of services to address your staffing requirements.";

export const EMPLOYER_SERVICES: readonly Service[] = [
  {
    id: "direct-placements",
    title: "Direct Placements",
    description:
      "Our direct placement services focus on finding the ideal match for your permanent staffing needs, ensuring a seamless integration of top talent into your organization. We provide data-driven market research, a diligent screening process, and a quality guarantee that will reduce employee turnover and boost employee morale.",
    icon: Briefcase,
  },
  {
    id: "retainer-services",
    title: "Retainer Services",
    description:
      "We offer retainer services for our clients that are planning for an organizational change, needing to hire on a large-scale, or that is in need of year-round recruiting and human resources services without hiring a full-time employee or team.",
    icon: Building2,
  },
  {
    id: "consultative-partnership",
    title: "Consultative Partnership",
    description:
      "Benefit from our industry-specific expertise and consultative partnerships for strategic staffing solutions. We work collaboratively with you to understand your unique needs and deliver customized workforce strategies to drive your business forward.",
    icon: UsersRound,
  },
];

/** Employers — the placement lifecycle. */
export const PLACEMENT_LIFECYCLE = [
  {
    id: "screening",
    step: 1,
    title: "Initial Candidate Screening",
    description:
      "Every candidate is screened against the role's hard requirements before they ever reach your desk.",
  },
  {
    id: "cultural-fit",
    step: 2,
    title: "Cultural Fit Analysis",
    description:
      "We analyze alignment with your company's values, work culture, and team dynamics.",
  },
  {
    id: "final-placement",
    step: 3,
    title: "Final Placement",
    description:
      "We finalize a placement that fits — on average within 4 to 6 weeks, backed by our quality guarantee.",
  },
] as const;

/** Job Seekers — intro and services. */
export const CANDIDATE_INTRO =
  "At TTG, we thrive on providing prospective candidates with the knowledge to navigate the ever-changing landscape that is the job market. We're here to coach you in your career search, write a resume that will stand out, and help you leverage sites like LinkedIn to maximize your exposure. Whether you find a position through us, or we can assist you in finding a position elsewhere, we're here to be your caddie in your job search.";

export const CANDIDATE_SERVICES: readonly Service[] = [
  {
    id: "resume-writing",
    title: "Resume Writing",
    description:
      "We all only get one first impression, and most of the time, that's your resume without any context into who you are and what you bring to the table. At TTG, we'll help you write a comprehensive and tailored resume for the career you're looking for.",
    icon: FileText,
  },
  {
    id: "career-coaching",
    title: "Career Coaching",
    description:
      "Navigating the job market isn't the easiest task for everyone, but that's what we're here for. If you're finding yourself stuck in a career that doesn't necessarily fit you, or a job that you don't find meaningful, we're here to provide guidance in your career search.",
    icon: Search,
  },
  {
    id: "linkedin-navigation",
    title: "LinkedIn / Job Board Navigation",
    description:
      "Not sure how to present yourself on a professional job board or LinkedIn? We offer a consultative service that will teach you how to maximize your exposure to potential employers by showcasing what employers are looking for and by maximizing your profile so algorithms pull your profile to the top.",
    icon: Linkedin,
  },
];

/** Service options used by the contact / intake forms. */
export const SERVICE_OPTIONS = [
  "Employer — Direct Placement",
  "Employer — Retainer Services",
  "Employer — Consultative Partnership",
  "Job Seeker — Resume Writing",
  "Job Seeker — Career Coaching",
  "Job Seeker — LinkedIn / Job Board Navigation",
  "General Inquiry",
] as const;

/** Helper to expose the icon set used by industries to non-data modules. */
export const ICONS: Record<string, LucideIcon> = {
  briefcase: Briefcase,
  shield: ShieldCheck,
};
