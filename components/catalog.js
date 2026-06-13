/* ============================================================
   AMER 24/7 — Service catalog (single source of truth)
   Mirrors amer247.com category structure. Powers the
   Home → Service hub → Category → Form flow.
   window.AMER = { hubs, forms, touristVisas }
   ============================================================ */
// Tourist visa product cards (kept from the production app)
  const touristVisas = [
    { name: "On-Arrival Visa Extension", price: 1100, proc: "1 day", stay: "20–30 days" },
    { name: "96 Hours Transit Visa", price: 400, proc: "2–4 days", stay: "4 days", validity: "30 days", entry: "Single", note: "Air ticket copies required" },
    { name: "14 Days Tourist Visa", price: 650, proc: "2–4 days", stay: "14 days", validity: "58 days", entry: "Single" },
    { name: "14 Days Tourist Visa — Express", price: 750, proc: "24 hours", stay: "14 days", validity: "58 days", entry: "Single", express: true },
    { name: "30 Days Tourist Visa", price: 650, proc: "2–4 days", stay: "30 days", validity: "58 days", entry: "Single", popular: true },
    { name: "30 Days Multiple Entry", price: 900, proc: "2–4 days", stay: "30 days", validity: "58 days", entry: "Multiple" },
    { name: "30 Days Tourist Visa — Express", price: 750, proc: "24 hours", stay: "30 days", validity: "58 days", entry: "Single", express: true },
    { name: "60 Days Tourist Visa — Express", price: 950, proc: "24 hours", stay: "60 days", validity: "58 days", entry: "Single", express: true },
    { name: "60 Days Tourist Visa", price: 850, proc: "2–4 days", stay: "60 days", entry: "Single" },
    { name: "60 Days Multiple Entry", price: 1100, proc: "2–4 days", stay: "60 days", entry: "Multiple" },
    { name: "90 Days Single Entry", price: 1900, proc: "2–4 days", stay: "90 days", entry: "Single" },
  ];

  const hubs = [
    /* ---------------- TOURIST VISA ---------------- */
    {
      id: "tourist", title: "Tourist Visa", sub: "Visit visas",
      blurb: "Short-stay visit & transit visas for travellers to the UAE.",
      icon: "Plane", accent: "primary", formType: "A", kind: "visa",
      groups: [
        { id: "tourist-visas", group: "UAE Tourist & Transit Visas", icon: "Plane", items: touristVisas.map(v => ({
          name: v.name, price: v.price, badge: v.popular ? "Popular" : (v.express ? "Express" : null),
          meta: [v.proc, "Stay " + v.stay, v.entry].filter(Boolean), note: v.note,
        })) },
        { id: "sponsored-visit", group: "Sponsored Visit Visa", icon: "Users", items: [
          { name: "Sponsored Visit Visa – 30 Days", inside: 1260, outside: 610 },
          { name: "Sponsored Visit Visa – 90 Days", inside: 1530, outside: 860 },
        ] },
      ],
    },

    /* ---------------- RESIDENCY VISAS ---------------- */
    {
      id: "residency", title: "Residency Visas", sub: "Entry permits & residence",
      blurb: "Entry permits, renewals, stamping, cancellations & change of status.",
      icon: "Stamp", accent: "primary", formType: "A", kind: "amer",
      groups: [
        { id: "new-entry", group: "New Entry Permits", icon: "Stamp", items: [
          { name: "Spouse Entry Permit", inside: 1198.90, outside: 548.90 },
          { name: "Son / Daughter Entry Permit", inside: 1198.90, outside: 548.90 },
          { name: "Parent's Entry Permit", inside: 1198.90, outside: 548.90 },
          { name: "Investor / Partner Visa", inside: 1235.90, outside: 586.90 },
          { name: "Employment Visa", inside: 1235.90, outside: 586.90 },
          { name: "Virtual Work Visa (Remote Work Visa)", inside: 1235.90 },
          { name: "Job Seeker Visa (Inside UAE)", inside: 1665.90 },
          { name: "Re-Entry Permit", outside: 498.90 },
        ] },
        { id: "extension", group: "Visa Extension", icon: "CalendarCheck", items: [
          { name: "Sponsored Visit Visa Extend", inside: 1005.90 },
          { name: "Gulf Residents Visit Visa Extend", inside: 1005.90 },
        ] },
        { id: "new-born", group: "New Born", icon: "HeartPulse", items: [
          { name: "New Born Residence Visa", inside: 619.90 },
        ] },
        { id: "renewal", group: "Residence Visa Renewal", icon: "Stamp", items: [
          { name: "Spouse & Children Visa Renewal", inside: 619.90 },
          { name: "Parents Visa Renewal (01 Year)", inside: 519.90 },
          { name: "Employment Visa Renewal", inside: 656.90 },
          { name: "Partner / Investor Visa Renewal", inside: 656.90 },
          { name: "Virtual Visa Renewal", inside: 556.90 },
        ] },
        { id: "stamping", group: "Residence Visa Stamping", icon: "Printer", items: [
          { name: "Spouse & Children Visa Stamping", inside: 619.90 },
          { name: "Parents Visa Stamping (01 Year)", inside: 519.90 },
          { name: "Employment Visa Stamping", inside: 656.90 },
          { name: "Partner / Investor Visa Stamping", inside: 656.90 },
          { name: "Virtual Visa Stamping (01 Year)", inside: 556.90 },
        ] },
        { id: "cancellation", group: "Cancellation", icon: "X", items: [
          { name: "Family Residence Visa Cancellation", inside: 298.90, outside: 398.90 },
          { name: "Employment Visa Cancellation", inside: 335.90, outside: 435.90 },
          { name: "Partner / Investor Visa Cancellation", inside: 335.90, outside: 435.90 },
          { name: "Virtual Work Visa Cancellation", inside: 335.90, outside: 435.90 },
          { name: "Entry Permit Cancellation (After Entry) – Company (1)", inside: 298.90 },
          { name: "Entry Permit Cancellation (After Entry) – Company (2)", inside: 335.90 },
        ] },
        { id: "change-status", group: "Change Status", icon: "TrendingUp", items: [
          { name: "Change Status – Family", price: 748.90 },
          { name: "Change Status – Company", price: 785.90 },
          { name: "Change Status – Sponsored Visit Visa", price: 728.90 },
        ] },
        { id: "holding", group: "Holding Visa", icon: "ShieldCheck", items: [
          { name: "Holding Visa", price: 508.90 },
        ] },
        { id: "security-deposit", group: "Security Deposit", icon: "Landmark", items: [
          { name: "Security Deposit", note: "Cost depends on application" },
        ] },
      ],
    },

    /* ---------------- GOLDEN VISA ---------------- */
    {
      id: "golden", title: "Golden Visa", sub: "5 & 10-year residency",
      blurb: "Long-term UAE residency for investors, talent & their families.",
      icon: "Gem", accent: "gold", formType: "C", kind: "golden",
      groups: [
        { id: "golden-all", group: "All Golden Visa Services", icon: "Gem", items: [
          { name: "Golden Visa for Commercial Investor", price: 2988.90 },
          { name: "Golden Visa for Director / Manager", price: 2988.90 },
          { name: "Golden Visa for Doctors", price: 2988.90 },
          { name: "Golden Visa for Engineers", price: 2988.90 },
          { name: "Golden Visa for New Born Baby", price: 1588.90, badge: "From" },
          { name: "Golden Visa for PhD Holder", price: 2988.90 },
          { name: "Golden Visa for Scientists", price: 2988.90 },
          { name: "Golden Visa for Family Members", price: 2988.90 },
          { name: "Golden Visa for Bachelor Degree Holder / Professionals (30,000 AED+ Salary)", price: 2988.90 },
          { name: "Golden Visa for Commercial Investor (2 Million Fixed Deposit)", price: 2988.90 },
          { name: "Golden Visa for Outstanding Student / Highschool Graduate", price: 2988.90 },
          { name: "Golden Visa for Outstanding Student / University Graduate", price: 2988.90 },
          { name: "Golden Visa for Creative People in Culture & Art", price: 2988.90 },
        ] },
      ],
    },

    /* ---------------- EMIRATES ID ---------------- */
    {
      id: "emirates-id", title: "Emirates ID", sub: "ID applications",
      blurb: "New, renewal, replacement & sponsor-transfer Emirates ID services.",
      icon: "IdCard", accent: "primary", formType: "B", kind: "eid",
      groups: [
        { id: "eid-newborn", group: "New Born Emirates ID", icon: "HeartPulse", items: [
          { name: "New Born Emirates ID / 1 Year", price: 362 },
          { name: "New Born Emirates ID / 2 Year", price: 462 },
        ] },
        { id: "eid-newres", group: "New Residency", icon: "IdCard", items: [
          { name: "New Residency (1st Time Visiting) / 1 Year", price: 362 },
          { name: "New Residency (1st Time Visiting) / 2 Year", price: 462 },
          { name: "New Residency (Previously Visited UAE) / 1 Year", price: 362 },
          { name: "New Residency (Previously Visited UAE) / 2 Year", price: 462 },
        ] },
        { id: "eid-transfer", group: "Sponsor Transfer", icon: "Users", items: [
          { name: "Emirates ID Sponsor Transfer / 1 Year", price: 362 },
          { name: "Emirates ID Sponsor Transfer / 2 Year", price: 462 },
        ] },
        { id: "eid-renewal", group: "Emirates ID Renewal", icon: "CalendarCheck", items: [
          { name: "Emirates ID Renewal / 1 Year", price: 362 },
          { name: "Emirates ID Renewal / 2 Year", price: 462 },
        ] },
        { id: "eid-replace", group: "Replacement / Lost", icon: "ShieldPlus", items: [
          { name: "Emirates ID Replacement / Lost", price: 562 },
        ] },
        { id: "eid-golden", group: "Golden Emirates ID", icon: "Gem", items: [
          { name: "Golden Emirates ID", price: 1262 },
        ] },
      ],
    },

    /* ---------------- TAS-HEEL (placeholder; medical + insurance are their own mains) ---------------- */
    {
      id: "tasheel", title: "Tas-Heel Services", sub: "MOL online services",
      blurb: "Tas'heel provides comprehensive online services covering the full spectrum of MOL application processes & more.",
      icon: "FileText", accent: "primary", formType: "D", kind: "tasheel",
      groups: [
        { id: "tasheel-soon", group: "Tas-heel Services", icon: "FileText", items: [
          { name: "More Tas-heel services — coming soon", note: "Available shortly" },
        ] },
      ],
    },

    /* ---------------- MEDICAL TEST ---------------- */
    {
      id: "medical", title: "Medical Test", sub: "Medical fitness test",
      blurb: "DHA-approved medical fitness tests — Normal, VIP & VVIP processing.",
      icon: "Stethoscope", accent: "primary", formType: "D", kind: "tasheel",
      groups: [
        { id: "medical", group: "Medical Test", icon: "Stethoscope", items: [
          { name: "New Entry", tiers: [
            { label: "Normal · 24 hrs", price: 382.50 },
            { label: "VIP · 06 hrs", price: 812.50 },
            { label: "VVIP · 02 hrs", price: 812.50 },
          ] },
          { name: "Renewal", tiers: [
            { label: "Normal · 24 hrs", price: 382.50 },
            { label: "VIP · 06 hrs", price: 812.50 },
            { label: "VVIP · 02 hrs", price: 812.50 },
          ] },
          { name: "Golden Visa", tiers: [
            { label: "Normal · 24 hrs", price: 382.50 },
            { label: "VIP · 06 hrs", price: 812.50 },
            { label: "VVIP · 02 hrs", price: 812.50 },
          ] },
        ] },
      ],
    },

    /* ---------------- INSURANCE ---------------- */
    {
      id: "insurance", title: "Insurance", sub: "Health insurance plans",
      blurb: "Health insurance for employees, partners, children, spouses & parents.",
      icon: "ShieldPlus", accent: "primary", formType: "D", kind: "tasheel",
      groups: [
        { id: "insurance", group: "Insurance", icon: "ShieldPlus", items: [
          { name: "Employees (Age 18–90) · Salary below AED 4,000", price: 816.35 },
          { name: "Employees / Partners / Investors (Age 18–65) · Salary AED 4,000+", price: 1162.75 },
          { name: "Child Son / Daughter (Age 0–5)", price: 1403.30 },
          { name: "Child Son / Daughter (Age 06–25)", price: 1264.70 },
          { name: "Daughter (Age 26–28)", price: 1264.70 },
          { name: "Spouse (Age 18–60)", tiers: [
            { label: "Husband", price: 2605.55 },
            { label: "Wife", price: 2926.85 },
          ] },
          { name: "Spouse (Age 61–90)", tiers: [
            { label: "Husband", price: 5902.55 },
            { label: "Wife", price: 5902.55 },
          ] },
          { name: "Parents (Aged up to 90)", price: 5902.55 },
        ] },
      ],
    },

    /* ---------------- AMER SERVICES (full umbrella per amer247.com) ---------------- */
    {
      id: "amer-business", title: "Amer Services", sub: "Entry permits, residency & more",
      blurb: "Entry permits, renewals, stamping, cancellations, reports & business services.",
      icon: "Building2", accent: "primary", formType: "A", kind: "amer",
      groups: [
        { id: "ams-new-entry", group: "New Entry Permits", icon: "Stamp", items: [
          { name: "Spouse Entry Permit", inside: 1198.90, outside: 548.90 },
          { name: "Son / Daughter Entry Permit", inside: 1198.90, outside: 548.90 },
          { name: "Parent's Entry Permit", inside: 1198.90, outside: 548.90 },
          { name: "Investor / Partner Visa", inside: 1235.90, outside: 586.90 },
          { name: "Employment Visa", inside: 1235.90, outside: 586.90 },
          { name: "Virtual Work Visa (Remote Work Visa)", inside: 1235.90 },
          { name: "Job Seeker Visa (Inside UAE)", inside: 1665.90 },
          { name: "Re-Entry Permit", outside: 498.90 },
        ] },
        { id: "ams-extension", group: "Visa Extension", icon: "CalendarCheck", items: [
          { name: "Sponsored Visit Visa Extend", inside: 1005.90 },
          { name: "Gulf Residents Visit Visa Extend", inside: 1005.90 },
        ] },
        { id: "ams-new-born", group: "New Born", icon: "HeartPulse", items: [
          { name: "New Born Residence Visa", inside: 619.90 },
        ] },
        { id: "ams-renewal", group: "Residence Visa Renewal", icon: "Stamp", items: [
          { name: "Spouse & Children Visa Renewal", inside: 619.90 },
          { name: "Parents Visa Renewal (01 Year)", inside: 519.90 },
          { name: "Employment Visa Renewal", inside: 656.90 },
          { name: "Partner / Investor Visa Renewal", inside: 656.90 },
          { name: "Virtual Visa Renewal", inside: 556.90 },
        ] },
        { id: "ams-stamping", group: "Residence Visa Stamping", icon: "Printer", items: [
          { name: "Spouse & Children Visa Stamping", inside: 619.90 },
          { name: "Parents Visa Stamping (01 Year)", inside: 519.90 },
          { name: "Employment Visa Stamping", inside: 656.90 },
          { name: "Partner / Investor Visa Stamping", inside: 656.90 },
          { name: "Virtual Visa Stamping (01 Year)", inside: 556.90 },
        ] },
        { id: "ams-cancellation", group: "Cancellation", icon: "X", items: [
          { name: "Family Residence Visa Cancellation", inside: 298.90, outside: 398.90 },
          { name: "Employment Visa Cancellation", inside: 335.90, outside: 435.90 },
          { name: "Partner / Investor Visa Cancellation", inside: 335.90, outside: 435.90 },
          { name: "Virtual Work Visa Cancellation", inside: 335.90, outside: 435.90 },
          { name: "Entry Permit Cancellation (After Entry) – Company (1)", inside: 298.90 },
          { name: "Entry Permit Cancellation (After Entry) – Company (2)", inside: 335.90 },
        ] },
        { id: "ams-data-mod", group: "Data Modification", icon: "FileText", items: [
          { name: "Data Modification – Family", price: 419.90 },
          { name: "Data Modification – Company", price: 457.90 },
        ] },
        { id: "ams-travel-report", group: "Travel Report", icon: "Globe", items: [
          { name: "Travel Report – Family", price: 348.90 },
          { name: "Travel Report – Investor / Partner", price: 384.90 },
          { name: "Travel Report – Golden Visa", price: 484.90 },
        ] },
        { id: "ams-establishment", group: "Establishment Card", icon: "Building2", items: [
          { name: "New Establishment Card with Online", price: 2890.90 },
          { name: "New Establishment Card without Online", price: 586.90 },
          { name: "Renewal – Establishment Card with Online", price: 1835.90 },
          { name: "Renewal – Establishment Card without Online", price: 686.90 },
        ] },
        { id: "ams-change-status", group: "Change Status", icon: "TrendingUp", items: [
          { name: "Change Status – Family", price: 748.90 },
          { name: "Change Status – Company", price: 785.90 },
          { name: "Change Status – Sponsored Visit Visa", price: 728.90 },
        ] },
        { id: "ams-security-deposit", group: "Security Deposit", icon: "Landmark", items: [
          { name: "Security Deposit", note: "Cost depends on application" },
        ] },
        { id: "ams-holding", group: "Holding Visa", icon: "ShieldCheck", items: [
          { name: "Holding Visa", price: 508.90 },
        ] },
        { id: "ams-sponsored-visit", group: "Sponsored Visit Visa", icon: "Users", items: [
          { name: "Sponsored Visit Visa – 30 Days", inside: 1260, outside: 610 },
          { name: "Sponsored Visit Visa – 90 Days", inside: 1530, outside: 860 },
        ] },
      ],
    },
  ];

  /* ---------------- FORM DEFINITIONS ----------------
     Each form type maps to a set of fields. Field kinds:
     text | email | phone | select | priority | location | apptype | emirates | upload | textarea
  */
  const forms = {
    A: {
      title: "AMER Service Application",
      desc: "Entry permits, renewals, stamping, cancellations & change of status.",
      fields: [
        { k: "applicant", kind: "text", label: "Full Name of Applicant", req: true, ph: "As on passport" },
        { k: "sponsor", kind: "text", label: "Full Name of Sponsor", req: true, ph: "Sponsor's full name" },
        { k: "email", kind: "email", label: "Email ID", req: true, ph: "you@example.com" },
        { k: "phone", kind: "phone", label: "Mobile No. (with country code)", req: true },
        { k: "priority", kind: "priority", label: "Application Priority" },
        { k: "location", kind: "location", label: "Inside or Outside UAE" },
        { k: "docs", kind: "upload", label: "Upload Required Documents" },
        { k: "address", kind: "text", label: "Address", req: true, ph: "Building, street, area, emirate" },
        { k: "comment", kind: "textarea", label: "Comment", ph: "Any specific requirements (optional)" },
      ],
    },
    B: {
      title: "Emirates ID Application",
      desc: "New, renewal, replacement & sponsor-transfer Emirates ID services.",
      fields: [
        { k: "applicant", kind: "text", label: "Full Name of Applicant", req: true, ph: "As on passport" },
        { k: "email", kind: "email", label: "Email ID", req: true, ph: "you@example.com" },
        { k: "phone", kind: "phone", label: "Mobile No. (with country code)", req: true },
        { k: "emirates", kind: "emirates", label: "Emirates" },
        { k: "docs", kind: "upload", label: "Upload Required Documents" },
        { k: "address", kind: "text", label: "Address", req: true, ph: "Building, street, area, emirate" },
        { k: "comment", kind: "textarea", label: "Comment", ph: "Any specific requirements (optional)" },
      ],
    },
    C: {
      title: "Golden Visa Application",
      desc: "Long-term residency for investors, talent & families.",
      fields: [
        { k: "applicant", kind: "text", label: "Full Name of Applicant", req: true, ph: "As on passport" },
        { k: "email", kind: "email", label: "Email ID", req: true, ph: "you@example.com" },
        { k: "phone", kind: "phone", label: "Mobile No. (with country code)", req: true },
        { k: "doc_passport", kind: "uploadOne", label: "Passport of Applicant", req: true },
        { k: "doc_visa", kind: "uploadOne", label: "Visa Copy of Applicant", req: true },
        { k: "doc_eid", kind: "uploadOne", label: "Emirates ID Copy of Applicant", req: true },
        { k: "doc_photo", kind: "uploadOne", label: "One Photo of Applicant", req: true },
      ],
    },
    D: {
      title: "Medical & Insurance Application",
      desc: "Medical fitness tests & health insurance plans.",
      fields: [
        { k: "applicant", kind: "text", label: "Full Name of Applicant", req: true, ph: "As on passport" },
        { k: "email", kind: "email", label: "Email ID", req: true, ph: "you@example.com" },
        { k: "phone", kind: "phone", label: "Mobile No. (with country code)", req: true },
        { k: "priority", kind: "priority", label: "Application Priority" },
        { k: "apptype", kind: "apptype", label: "Application Type" },
        { k: "docs", kind: "upload", label: "Upload Required Documents" },
        { k: "address", kind: "text", label: "Address", req: true, ph: "Building, street, area, emirate" },
        { k: "comment", kind: "textarea", label: "Comment", ph: "Any specific requirements (optional)" },
      ],
    },
  };

export const AMER = { hubs, forms, touristVisas };
export default AMER;
