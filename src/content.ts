export type Pic = { src: string; w: number; h: number; alt: string; label?: string }

export const person = {
  name: "Suzette Sun",
  fullName: "Suzette Elyza S. Sun",
  email: "suzetteelyza2002@gmail.com",
  phoneDisplay: "+63 916 701 4456",
  phoneHref: "tel:+639167014456",
  location: "Imus, Cavite, Philippines",
  linkedin: "https://www.linkedin.com/in/suzette-sun-9b7a05355",
  linkedinLabel: "linkedin.com/in/suzette-sun-9b7a05355",
  cv: "/assets/Suzette-Sun-CV.pdf",
}

export const heroChips = [
  { name: "Campaigns", color: "#e2789a" },
  { name: "Email Marketing", color: "#f2a223" },
  { name: "Social Media", color: "#8b7cf6" },
  { name: "CRM and Automation", color: "#b6f03c" },
  { name: "Web and Landing Pages", color: "#6aa8ff" },
]

export const proof = [
  { value: "+30%", label: "Website traffic growth" },
  { value: "Email", label: "Campaign systems" },
  { value: "CRM", label: "Automation flows" },
  { value: "Content", label: "SEO and web assets" },
]

export const servicesStrip = [
  "Email Marketing",
  "Social Media",
  "Content Creation",
  "CRM and Automation",
  "Web and Landing Pages",
  "SEO",
  "Analytics",
  "Campaign Operations",
  "Virtual Assistance",
]

export const nav = [
  { label: "About", href: "#about" },
  { label: "Lead magnets", href: "#lead-magnets" },
  { label: "Emails", href: "#emails" },
  { label: "Social", href: "#social" },
  { label: "Case studies", href: "#case-studies" },
  { label: "Contact", href: "#contact" },
]

export const experience = [
  { role: "Marketing Assistant", org: "Atlantic Training", where: "Newark, Delaware, United States, Remote", dates: "Nov 2024 - Present" },
  { role: "Marketing Associate", org: "Core Biz Holdings", where: "Singapore, Remote", dates: "Sep 2023 - Nov 2024" },
  { role: "Digital Marketing Assistant", org: "Upwork", where: "Manila, Philippines, Remote", dates: "Sep 2021 - Dec 2022" },
  { role: "Marketing Expert", org: "Cyberwrath Web Development Services", where: "Manila, Philippines, Remote", dates: "Apr 2020 - Dec 2022" },
]

export const licenses = [
  { title: "Certified Marketing Management Specialist (CMMS)", issuer: "CPACE", date: "December 2026" },
  { title: "Registered Psychometrician (RPm)", issuer: "Professional Regulation Commission (PRC)", date: "August 2024" },
  { title: "Certified Human Resource Associate (CHRA)", issuer: "Human Resource Association of the Philippines (HREAP)", date: "February 2024" },
]

export const tools = [
  { short: "Mc", name: "Mailchimp" },
  { short: "Hs", name: "HubSpot" },
  { short: "GHL", name: "GoHighLevel" },
  { short: "n8n", name: "n8n" },
  { short: "GA", name: "Google Analytics" },
  { short: "Cv", name: "Canva" },
  { short: "WP", name: "WordPress" },
]

const W = "/assets/work/"
const S = "/assets/work/social/"

export const leadMagnets: Pic[] = [
  { src: W + "guide-beat-the-heat-field-safety-checklist.webp", w: 1400, h: 1751, alt: "Beat the Heat field safety checklist cover" },
  { src: W + "guide-heat-stress-compliance-checklist.webp", w: 1400, h: 1751, alt: "Heat Stress Compliance checklist cover" },
  { src: W + "guide-eap-pre-season-audit-checklist-2.webp", w: 1122, h: 1402, alt: "EAP Pre-Season Audit checklist cover" },
  { src: W + "guide-the-new-hire-safety-onboarding-checklist.webp", w: 1103, h: 1426, alt: "New Hire Safety Onboarding checklist cover" },
  { src: W + "guide-the-safety-program-scorecard-2.webp", w: 1122, h: 1402, alt: "Safety Program Scorecard cover" },
  { src: W + "guide-executive-safety-leadership-guide-1.webp", w: 1400, h: 1751, alt: "Executive Safety Leadership guide cover" },
  { src: W + "guide-work-vehicle-safety-audit-checklist-2.webp", w: 1400, h: 1751, alt: "Work Vehicle Safety Audit checklist cover" },
  { src: W + "guide-the-manager-s-check-in-guide-5-minute-me.webp", w: 1347, h: 1683, alt: "The Manager's Check-In Guide cover" },
  { src: W + "guide-safety-through-the-decades-a-premium-ame.webp", w: 1400, h: 1751, alt: "Safety Through the Decades guide cover" },
  { src: W + "guide-atlantic-training---active-shooter-survi.webp", w: 980, h: 1268, alt: "Active shooter survival guide cover for Atlantic Training" },
]

export const emailsHero: Pic[] = [
  { src: W + "email-coffee-compliance.webp", w: 1155, h: 2505, alt: "Coffee & Compliance webinar email with speaker lineup and registration button", label: "Coffee & Compliance" },
  { src: W + "email-back-to-school.webp", w: 951, h: 1654, alt: "Back to School seat-boost promo email for existing customers", label: "Back to School" },
]

export const emailPromos: Pic[] = [
  { src: W + "email-fall-promo.webp", w: 977, h: 1400, alt: "September and October custom course bundle promo, page one" },
  { src: W + "email-fall-promo-p2.webp", w: 977, h: 1400, alt: "September and October custom course bundle promo, page two" },
  { src: W + "email-back-to-school-p2.webp", w: 1027, h: 1531, alt: "Back to School seat-boost promo, page two" },
  { src: W + "email-course-access.webp", w: 1400, h: 2434, alt: "Course access campaign email with six training course tiles" },
]

export const socialBoard: Pic[] = [
  { src: S + "social-hidden-costs.webp", w: 1080, h: 1080, alt: "Post about the hidden costs of poor safety training" },
  { src: S + "social-safety-shift.webp", w: 1080, h: 1080, alt: "Editorial post titled The Safety Shift" },
]

export const socialCards: Pic[] = [
  { src: S + "social-new-course.webp", w: 1080, h: 1080, alt: "New course announcement for sexual harassment prevention training" },
  { src: S + "social-whats-new.webp", w: 1080, h: 1080, alt: "Monthly company update highlighting new courses" },
  { src: S + "social-compliance-struggle.webp", w: 1080, h: 1080, alt: "Question-led post about compliance struggles" },
  { src: S + "social-team-compliance.webp", w: 1080, h: 1080, alt: "Post about keeping a team compliant" },
]

export const socialFeed = [
  "social-hidden-costs", "social-safety-shift-dark", "social-new-course",
  "social-whats-new", "social-struggling", "social-hidden-costs-alt",
  "social-team-compliance", "social-safety-shift", "social-compliance-struggle",
].map((n) => S + n + ".webp")

export const guides: Pic[] = [
  { src: W + "guide-ii-ftt-core-roadmap.webp", w: 893, h: 1600, alt: "FTT Core Trading Roadmap guide for Core Invest Institute", label: "FTT Core Roadmap" },
  { src: W + "guide-ii-ftt-101-smart-money.webp", w: 893, h: 1600, alt: "FTT 101 Smart Money Concept guide", label: "FTT 101" },
  { src: W + "guide-ii-ftt-201-blueprint.webp", w: 893, h: 1600, alt: "FTT 201 Professional Trading Blueprint guide", label: "FTT 201" },
  { src: W + "guide-ii-ftt-3.webp", w: 893, h: 1600, alt: "FTT 301 Advanced Trading Models guide", label: "FTT 301" },
  { src: W + "guide-ii-ftt-2.webp", w: 893, h: 1600, alt: "FTT 401 Sharp Sniper Scaling guide", label: "FTT 401" },
  { src: W + "guide-ii-mvi-options-payment.webp", w: 1024, h: 1536, alt: "MVI Options and 0DTE payment decision guide for Market Vector Intelligence", label: "MVI Payment Guide" },
]

export const coffee = {
  title: "Coffee & Compliance",
  meta: "Atlantic Training, 2026",
  summary: "A multi-touch email campaign and registration page for a live webinar on OSHA's final rule for PPE fit in construction.",
  steps: [
    { h: "Challenge", p: "Drive qualified registrations for a webinar on a dense regulatory topic without losing the audience to dry subject matter." },
    { h: "Strategy", p: "A sequenced campaign with segmented sends, a dedicated registration page, and automated reminders, supported by social promotion and UTM tracking." },
    { h: "Execution", p: "Designed and built the series in Mailchimp and HubSpot, structured the registration page, set up follow-ups, and tracked results in Google Analytics." },
  ],
  deliverables: ["Event email series", "Registration page", "Reminder flow", "Social assets", "UTM plan"],
  link: { label: "View the live registration page", url: "https://www.atlantictraining.com/coffee-and-compliance-registration-page" },
  image: emailsHero[0],
}

export const hub = {
  title: "Resource Hub",
  meta: "Atlantic Training, 2024-2026",
  summary: "Web content and page structure for Atlantic Training's resource hub, checklist landings, course pages, blog, and company story, all tied to lead magnets and SEO.",
  links: [
    { label: "Resource Hub", url: "https://www.atlantictraining.com/resource-hub" },
    { label: "EAP Pre-Season Audit", url: "https://www.atlantictraining.com/checklist/eap-pre-season-audit" },
    { label: "Safety Toolbox", url: "https://www.atlantictraining.com/safety-toolbox" },
    { label: "Our Story", url: "https://www.atlantictraining.com/our-story" },
    { label: "Fall Prevention Course", url: "https://www.atlantictraining.com/course/fall-prevention-canada-training-course" },
    { label: "Blog", url: "https://www.atlantictraining.com/blog/" },
    { label: "EAP Template Post", url: "https://www.atlantictraining.com/blog/emergency-action-plan-template/" },
    { label: "Safety Culture Post", url: "https://www.atlantictraining.com/blog/build-safety-culture-small-teams/" },
  ],
  image: { src: W + "guide-complete-emergency-action-plan-template.webp", w: 1122, h: 1402, alt: "Cover of The Complete Emergency Action Plan Template guide" } as Pic,
}

export const certs: Pic[] = [
  { src: "/assets/certs/cert-at036-remote-work-success-strategies.webp", w: 980, h: 1268, alt: "Certificate: Remote Work Success Strategies" },
  { src: "/assets/certs/cert-cybersecurity-protecting-your-digital-worksp.webp", w: 980, h: 1268, alt: "Certificate: Cybersecurity, Protecting Your Digital Workspace" },
  { src: "/assets/certs/cert-workplace-culture-building-effective-teams-t.webp", w: 980, h: 1268, alt: "Certificate: Workplace Culture, Building Effective Teams" },
  { src: "/assets/certs/cert-workplace-culture-problem-solving.webp", w: 980, h: 1268, alt: "Certificate: Workplace Culture, Problem Solving" },
  { src: "/assets/certs/cert-workplace-culture-positivity-in-the-workplac.webp", w: 980, h: 1268, alt: "Certificate: Workplace Culture, Positivity in the Workplace" },
  { src: "/assets/certs/cert-employee-development-avoid-being-overwhelmed.webp", w: 980, h: 1268, alt: "Certificate: Employee Development, Avoid Being Overwhelmed" },
]

export const courses = [
  "Digital Marketing & E-commerce",
  "Digital Marketing Trends",
  "YouTube Strategy & SEO",
  "WordPress & SEO Masterclass",
  "Social Media Marketing Mastery",
  "Canva Mastery | AI & GPT",
]
