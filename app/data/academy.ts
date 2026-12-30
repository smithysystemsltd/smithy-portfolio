export type AcademyProgram = {
  slug: "data-analytics" | "web-development" | "ai-automation"
  name: string
  outcome: string
  level: string
  accent: "red" | "steel" | "ink"
  skills: string[]
  tools: string[]
  roles: string[]
  outcomes: string[]
  weeks: {
    title: string
    topics: string[]
    deliverable: string
  }[]
  capstone: {
    brief: string
    scenarios: string[]
    assessment: string[]
  }
  prerequisites: string[]
  sampleWeek: { day: string; focus: string }[]
  outOfScope?: string
  nextStart: string | null
  cohortSizeCap: number | null
  sessionTime: string
}

export type AcademyFaq = {
  question: string
  answer: string
}

export const academyConfig = {
  brand: "Smithy Systems Academy",
  eyebrow: "Smithy Systems Academy / Nairobi",
  price: 20000,
  priceLabel: "KES 20,000",
  duration: "4 weeks",
  liveHours: "About 30 live hours",
  guidedPractice: "Roughly 4 to 5 hours per week",
  weeklySessions: 3,
  sessionLength: "2.5 hours",
  deliveryDefault: "Live online classes",
  weekendCohortDefault: false,
  inPersonNairobiDefault: false,
  laptopRequirements: "Minimum: Core i5 processor, 4 GB RAM",
  stableInternet: "Stable internet",
  basicComputerLiteracy: "Basic computer literacy",
  communityChannel: "https://chat.whatsapp.com/FieFwm6KAjgBLLKflYofQo",
  communityChannelLabel: "Join the class WhatsApp community",
  certificatesEnabled: true,
  certificateWording:
    "Smithy Systems certificate of completion",
  capstoneEnabled: true,
  toolkitEnabled: true,
  toolkitLabel: "Toolkit of templates and notes",
  communityEnabled: true,
  installmentsEnabled: false,
  feePolicy:
    "Refunds are not possible once a program starts.",
  institutionPriceLabel: "KES 20,000 per participant per program",
  mpesaDetails: "M-Pesa payment details coming soon",
  bankDetails: "Bank transfer details coming soon",
  cohortStartRule: "The next cohort starts on the first Monday of every month.",
  syllabusLinks: {
    "data-analytics": "https://drive.google.com/file/d/1PEut8ZcYRJMYevPRWndniTZn72dobEqj/view?usp=sharing",
    "web-development": "https://drive.google.com/file/d/1PEut8ZcYRJMYevPRWndniTZn72dobEqj/view?usp=sharing",
    "ai-automation": "https://drive.google.com/file/d/1PEut8ZcYRJMYevPRWndniTZn72dobEqj/view?usp=sharing",
  } as Record<string, string>,
  passCriteria: "Complete the capstone, submit the required work and take part in the capstone walkthrough.",
  trainTheTrainerDefault: false,
  institutionOptions: [
    "Universities and colleges",
    "TVET institutions",
    "Secondary schools",
    "NGOs and development programs",
    "SMEs and corporate teams",
  ],
  deliveryModels: [
    "Open-enrolment seats for staff",
    "A dedicated cohort for the institution",
    "A bootcamp during a school break",
  ],
  institutionIncludes: [
    "Curriculum aligned to the selected academy program",
    "Live instruction",
    "A capstone per participant or per team",
    "Progress reporting for the institution",
    "Certificates of completion",
  ],
  optionalInstitutionCustomizations: [
    "Industry examples",
    "Local datasets",
    "Institution branding of materials",
    "A schedule to fit your timetable",
  ],
  faq: [
    {
      question: "Do I need experience?",
      answer: "No. Each program starts from zero.",
    },
    {
      question: "What laptop do I need?",
      answer:
        "Minimum requirement: a Core i5 laptop with 4 GB RAM. Looker Studio is used as the default for Data Analytics; Power BI Desktop is optional and requires Windows.",
    },
    {
      question: "How are classes delivered?",
      answer:
        "The default delivery is live online classes. Some cohort options, including in-person delivery in Nairobi, can be enabled in the academy configuration.",
    },
    {
      question: "Are sessions recorded?",
      answer: "All live classes are recorded for participant reference.",
    },
    {
      question: "What if I miss a class?",
      answer: "Review the class recording and use the guided practice materials to catch up.",
    },
    {
      question: "How much time should I plan per week?",
      answer:
        "Plan for about 30 live hours across four weeks, plus roughly 4 to 5 hours of guided practice each week.",
    },
    {
      question: "How do I pay and what is the policy?",
      answer:
        "Individuals can pay via M-Pesa or bank transfer. Institutions can use an invoice or LPO. Refunds are not possible once a program starts.",
    },
    {
      question: "Will I get a certificate?",
      answer:
        "Participants receive a Smithy Systems certificate of completion. It is not presented as an accredited qualification.",
    },
    {
      question: "Can my organization enrol a group?",
      answer:
        "Yes. Group and institutional pricing is available on request.",
    },
    {
      question: "Can I take more than one program?",
      answer: "Yes. Submit a separate application or group enquiry for each program you are interested in.",
    },
    {
      question: "What happens after I apply?",
      answer:
        "We confirm your place and programme details, share reservation payment instructions, and send onboarding information.",
    },
  ] satisfies AcademyFaq[],
} as const

export const academyPrograms: AcademyProgram[] = [
  {
    slug: "data-analytics",
    name: "Data Analytics",
    outcome: "Clean, analyse and present data so teams can make better decisions.",
    level: "Beginner",
    accent: "red",
    skills: ["Spreadsheet analysis", "SQL", "Dashboards", "Storytelling"],
    tools: ["Excel or Google Sheets", "SQL", "Looker Studio", "Power BI", "Python intro"],
    roles: ["Junior Data Analyst", "Reporting/BI Assistant", "Operations Analyst", "Data skills for any role"],
    outcomes: [
      "Clean and prepare a dataset",
      "Use formulas and lookups to answer questions",
      "Query data with SQL",
      "Choose and build clear visualisations",
      "Create an interactive dashboard",
      "Present findings and recommendations",
    ],
    weeks: [
      {
        title: "Spreadsheet analysis",
        topics: ["Data types and cleaning", "Formulas and lookups", "Pivot tables", "Charts"],
        deliverable: "A cleaned dataset and a one-page summary",
      },
      {
        title: "SQL for analysis",
        topics: ["SELECT, WHERE and ORDER BY", "GROUP BY", "Joins", "Subqueries basics", "Working with dates"],
        deliverable: "Ten answered business questions from a sample database",
      },
      {
        title: "Dashboards and visualization",
        topics: ["Choosing the right chart", "KPIs", "Looker Studio or Power BI", "Connecting sheets and databases"],
        deliverable: "A working dashboard",
      },
      {
        title: "Insight and storytelling",
        topics: ["Framing a business question", "Structuring findings", "Presenting recommendations"],
        deliverable: "A five-minute capstone walkthrough",
      },
    ],
    capstone: {
      brief: "Analyse a real-style dataset end to end and present practical recommendations.",
      scenarios: ["Sales", "Health clinic", "School", "Logistics"],
      assessment: [
        "A cleaned and documented dataset",
        "A clear dashboard",
        "A five-minute business walkthrough",
      ],
    },
    prerequisites: ["No prior experience required", "Basic computer literacy", "Laptop and stable internet"],
    sampleWeek: [
      { day: "Monday", focus: "Live teaching and guided practice" },
      { day: "Wednesday", focus: "Live skills lab and feedback" },
      { day: "Saturday", focus: "Live build session and review" },
    ],
    nextStart: null,
    cohortSizeCap: null,
    sessionTime: "Sessions: 3 times per week",
  },
  {
    slug: "web-development",
    name: "Web Development",
    outcome: "Design, build and deploy a responsive website you can show to employers or clients.",
    level: "Beginner",
    accent: "steel",
    skills: ["HTML and CSS", "JavaScript", "React", "Deployment"],
    tools: ["VS Code", "Git and GitHub", "HTML", "CSS", "Tailwind CSS", "JavaScript", "React or Next.js", "Vercel or Netlify", "AI coding assistants"],
    roles: ["Junior Front-End Developer", "Freelance web developer", "In-house web support"],
    outcomes: [
      "Structure accessible web pages",
      "Build responsive layouts",
      "Use JavaScript for interactions",
      "Create components and manage state",
      "Consume data from an API",
      "Deploy a complete website",
    ],
    weeks: [
      {
        title: "Foundations",
        topics: ["How the web works", "HTML structure", "CSS layout", "Flexbox and Grid", "Responsive design", "Git and GitHub"],
        deliverable: "A responsive multi-section landing page",
      },
      {
        title: "JavaScript",
        topics: ["Variables and functions", "Arrays and objects", "DOM manipulation", "Events", "Forms", "Fetching API data"],
        deliverable: "An interactive web app",
      },
      {
        title: "Modern front end",
        topics: ["Components", "State and props", "Routing", "Tailwind CSS", "Public APIs", "Responsible AI coding assistants"],
        deliverable: "A multi-page React or Next.js site",
      },
      {
        title: "Ship it",
        topics: ["Accessibility", "Performance basics", "SEO basics", "Environment variables", "Deployment", "Portfolio and GitHub"],
        deliverable: "A live deployed website",
      },
    ],
    capstone: {
      brief: "Build and deploy a real website for a small business, institution or personal brand.",
      scenarios: ["Small business", "Institution", "Personal brand"],
      assessment: [
        "A responsive working website",
        "Source code in GitHub",
        "A live deployment",
        "A short project walkthrough",
      ],
    },
    prerequisites: ["No prior experience required", "Basic computer literacy", "Laptop and stable internet"],
    sampleWeek: [
      { day: "Monday", focus: "Live teaching and guided practice" },
      { day: "Wednesday", focus: "Live coding lab and feedback" },
      { day: "Saturday", focus: "Live build session and review" },
    ],
    outOfScope: "Full back-end and databases are only introduced. We recommend a follow-on path.",
    nextStart: null,
    cohortSizeCap: null,
    sessionTime: "Sessions: 3 times per week",
  },
  {
    slug: "ai-automation",
    name: "AI Automation",
    outcome: "Use AI and automation tools to remove repetitive work and build useful workflows for a team or business.",
    level: "Beginner",
    accent: "ink",
    skills: ["Prompting", "No-code workflows", "AI workflows", "Reliability"],
    tools: ["ChatGPT", "Claude", "Gemini", "n8n", "Make", "Zapier", "Google Workspace", "Airtable", "Sheets", "Webhooks", "REST APIs", "Light JavaScript or Python"],
    roles: ["Operations or Automation Specialist", "AI workflow consultant", "Freelance automation builder", "A productivity upgrade in your current role"],
    outcomes: [
      "Write structured prompts",
      "Evaluate AI outputs",
      "Build no-code triggers and actions",
      "Handle errors and approvals",
      "Create AI document workflows",
      "Add guardrails and measure impact",
    ],
    weeks: [
      {
        title: "AI literacy and prompting",
        topics: ["How LLMs work", "Strengths and limits", "Prompt structures", "System prompts", "Evaluating outputs", "Privacy and responsible use"],
        deliverable: "A personal prompt library for a real job role",
      },
      {
        title: "No-code automation",
        topics: ["Triggers and actions", "Filters and scheduling", "Webhooks", "Error handling", "Sheets, Gmail, Calendar and Forms"],
        deliverable: "Three working automations",
      },
      {
        title: "AI-powered workflows",
        topics: ["Calling AI models", "Classification", "Summarisation", "Data extraction", "Document chat", "Human approvals"],
        deliverable: "An AI workflow that processes real documents",
      },
      {
        title: "Agents and reliability",
        topics: ["Simple tool-using agents", "Guardrails", "Logging and monitoring", "Measuring time and cost saved"],
        deliverable: "An end-to-end automation with impact reporting",
      },
    ],
    capstone: {
      brief: "Automate one real business process end to end and present the before-and-after impact.",
      scenarios: ["Lead capture", "Invoice reminders", "Meeting summaries", "Document processing"],
      assessment: [
        "An end-to-end working workflow",
        "Clear error handling",
        "Documented responsible-use decisions",
        "A before-and-after walkthrough",
      ],
    },
    prerequisites: ["No coding required", "Basic computer literacy", "Laptop and stable internet"],
    sampleWeek: [
      { day: "Monday", focus: "Live teaching and guided practice" },
      { day: "Wednesday", focus: "Live workflow lab and feedback" },
      { day: "Saturday", focus: "Live build session and review" },
    ],
    nextStart: null,
    cohortSizeCap: null,
    sessionTime: "Sessions: 3 times per week",
  },
]

export function getNextAcademyCohort(now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1)
  const firstMondayOffset = (8 - firstDay.getDay()) % 7
  const firstMonday = new Date(now.getFullYear(), now.getMonth(), 1 + firstMondayOffset)

  if (today > firstMonday) {
    const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1)
    const nextMondayOffset = (8 - nextMonth.getDay()) % 7
    return new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 1 + nextMondayOffset)
  }

  return firstMonday
}

export function formatAcademyCohortDate(date: Date) {
  return new Intl.DateTimeFormat("en-KE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date)
}

export function getAcademyProgram(slug: string): AcademyProgram | undefined {
  return academyPrograms.find((program) => program.slug === slug)
}
