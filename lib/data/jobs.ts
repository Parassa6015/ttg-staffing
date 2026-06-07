import type { JobPosting } from "@/lib/types";

/**
 * Mock job-board postings used by the filterable job board on the
 * For Job Seekers page. Representative of TTG's verticals (Industrial,
 * Finance, Retail, Oil/Energy) plus common openings.
 */
export const JOB_POSTINGS: readonly JobPosting[] = [
  {
    id: "dm-001",
    title: "Digital Marketing Manager",
    category: "Marketing",
    type: "Full-time",
    location: "Houston, TX",
    remote: true,
    salaryRange: "$85k – $105k",
    postedDaysAgo: 2,
    summary:
      "Own multi-channel campaigns and reporting for a fast-growing retail brand. SEO, paid social, and lifecycle email experience required.",
    tags: ["SEO", "Paid Social", "Analytics"],
  },
  {
    id: "sc-002",
    title: "Sales Consultant",
    category: "Sales",
    type: "Full-time",
    location: "Dallas, TX",
    remote: false,
    salaryRange: "$60k base + commission",
    postedDaysAgo: 4,
    summary:
      "Consultative B2B sales role with a defined territory and warm pipeline. Two-plus years of quota-carrying experience preferred.",
    tags: ["B2B", "Pipeline", "CRM"],
  },
  {
    id: "ac-003",
    title: "Administrative Coordinator",
    category: "Administrative",
    type: "Full-time",
    location: "Austin, TX",
    remote: false,
    salaryRange: "$48k – $58k",
    postedDaysAgo: 1,
    summary:
      "Keep a busy executive office running smoothly — scheduling, vendor coordination, and document management for a regional team.",
    tags: ["Scheduling", "MS Office", "Coordination"],
  },
  {
    id: "fa-004",
    title: "Financial Analyst",
    category: "Finance",
    type: "Full-time",
    location: "Remote (US)",
    remote: true,
    salaryRange: "$78k – $95k",
    postedDaysAgo: 6,
    summary:
      "Build forecasts, variance analyses, and board-ready reporting for a mid-market finance team applying Fortune 500 rigor.",
    tags: ["FP&A", "Excel", "Modeling"],
  },
  {
    id: "mt-005",
    title: "Maintenance Technician",
    category: "Industrial",
    type: "Contract-to-Hire",
    location: "San Antonio, TX",
    remote: false,
    salaryRange: "$28 – $34 / hr",
    postedDaysAgo: 3,
    summary:
      "Preventive and reactive maintenance on plant equipment. Strong mechanical and electrical troubleshooting skills required.",
    tags: ["Mechanical", "Electrical", "Safety"],
  },
  {
    id: "ps-006",
    title: "Production Supervisor",
    category: "Industrial",
    type: "Full-time",
    location: "Fort Worth, TX",
    remote: false,
    salaryRange: "$70k – $82k",
    postedDaysAgo: 8,
    summary:
      "Lead a shift on the production floor, owning throughput, quality, and team development in a fast-paced manufacturing setting.",
    tags: ["Leadership", "Lean", "Quality"],
  },
  {
    id: "fe-007",
    title: "Field Engineer — Energy",
    category: "Energy",
    type: "Contract",
    location: "Midland, TX",
    remote: false,
    salaryRange: "$95k – $120k",
    postedDaysAgo: 5,
    summary:
      "On-site engineering support for upstream operations. Energy-sector field experience and a strong safety record are essential.",
    tags: ["Upstream", "Field Ops", "HSE"],
  },
  {
    id: "sm-008",
    title: "Store Manager",
    category: "Retail",
    type: "Full-time",
    location: "Plano, TX",
    remote: false,
    salaryRange: "$62k – $74k",
    postedDaysAgo: 9,
    summary:
      "Run all aspects of a flagship location — P&L, staffing, merchandising, and a customer experience that protects the brand.",
    tags: ["P&L", "Merchandising", "Team Lead"],
  },
  {
    id: "ar-009",
    title: "Accounts Receivable Specialist",
    category: "Finance",
    type: "Contract-to-Hire",
    location: "Remote (US)",
    remote: true,
    salaryRange: "$24 – $30 / hr",
    postedDaysAgo: 7,
    summary:
      "Manage invoicing, collections, and reconciliations with a keen eye for accuracy and timely month-end close.",
    tags: ["AR", "Reconciliation", "ERP"],
  },
];
