/**
 * Bilingual (English default + Hindi) knowledge base & intent engine for `nidads_assistance`.
 * Trained on NIDADS website data (courses, mentors, placements, campus, FAQs)
 * and real-world Data Science / AI industry & salary benchmarks,
 * with gentle persuasive guidance toward NIDADS's flagship 12-month Diploma programs.
 */

export const QUICK_PROMPTS = {
  en: [
    "Which Diploma is best for a job?",
    "Fees, duration & batch timings",
    "97% placement & salary scope",
    "Real-world projects & tools",
    "Book free demo / counselling",
  ],
  hi: [
    "Job ke liye best Diploma kaunsa hai?",
    "Fees, duration aur batch timings",
    "97% placement aur salary scope",
    "Real-world projects aur tools",
    "Free demo / counselling book karein",
  ],
};

export const WELCOME_MESSAGE = {
  en: {
    text: "Hi! I'm nidads_assistance. Looking to break into Data Science, Analytics, or AI? Most career-focused learners pick our 12-month Diploma in Data Science & AI (97% placement rate, live projects & 100% placement assistance). Ask me anything about courses, salaries, or book a free demo!",
    cta: { label: "Explore Diploma in Data Science & AI", href: "/course/diploma-in-data-science-and-ai" },
  },
  hi: {
    text: "Namaste! Main nidads_assistance hoon. Agar aap Data Science, Analytics ya AI mein high-paying job chahte hain, toh humara 12-month Diploma in Data Science & AI sabse best choice hai (97% placement rate, live projects aur 100% placement assistance). Course, salary ya free demo ke baare mein kuch bhi poochein!",
    cta: { label: "Diploma in Data Science & AI Dekhein", href: "/course/diploma-in-data-science-and-ai" },
  },
};

const INTENTS = [
  {
    id: "diploma",
    keywords: [
      "diploma",
      "best course",
      "which course",
      "recommend",
      "kaunsa",
      "konsa",
      "beginner",
      "fresher",
      "switch",
      "career",
      "job ready",
      "program",
      "course",
    ],
    en: {
      text: "If your goal is a guaranteed job-ready transformation, our 12-month Diploma programs are the strongest choice:\n• Diploma in Data Science & AI (12 Months): Python, SQL, Power BI, Machine Learning, Deep Learning, TensorFlow & GenAI.\n• Diploma in Data Analytics & AI (12 Months): Excel, SQL, Power BI, Tableau, Python & Business Intelligence.\n\nWhy Diploma over short 3-month courses? Employers prefer 12-month end-to-end project portfolios — that's why our Diploma learners achieve a 97% placement rate with 100% placement assistance.",
      cta: { label: "View Diploma in Data Science & AI", href: "/course/diploma-in-data-science-and-ai" },
      secondaryCta: { label: "View Diploma in Data Analytics & AI", href: "/course/diploma-in-data-analytics-and-ai" },
    },
    hi: {
      text: "Job-ready career banane ke liye humare 12-month Diploma programs sabse best aur result-driven hain:\n• Diploma in Data Science & AI (12 Months): Python, SQL, Power BI, Machine Learning, Deep Learning, TensorFlow aur GenAI.\n• Diploma in Data Analytics & AI (12 Months): Excel, SQL, Power BI, Tableau, Python aur Business Intelligence.\n\nShort courses ke mukable Diploma mein aapko real end-to-end project portfolio aur 100% placement assistance milti hai — jiski wajah se humara placement rate 97% hai.",
      cta: { label: "Diploma in Data Science & AI Dekhein", href: "/course/diploma-in-data-science-and-ai" },
      secondaryCta: { label: "Diploma in Data Analytics & AI Dekhein", href: "/course/diploma-in-data-analytics-and-ai" },
    },
  },
  {
    id: "placement_salary",
    keywords: [
      "placement",
      "salary",
      "package",
      "job",
      "hiring",
      "company",
      "companies",
      "interview",
      "resume",
      "lpa",
      "scope",
      "future",
      "demand",
      "naukri",
    ],
    en: {
      text: "Real-World Market & NIDADS Placement Outcomes:\n• Industry Demand: India's Data & AI sector is growing 25%+ YoY, with freshers in Data Analytics earning ₹4.5–8 LPA and ML/Data Science roles reaching ₹7–15+ LPA.\n• NIDADS Edge: 97% placement rate, 50+ hiring partners, mock technical interviews, GitHub portfolio building, and 100% placement assistance.\n\nWant the highest chance of cracking top interviews? Start with our 12-month Diploma in Data Science & AI.",
      cta: { label: "See Diploma Placement Roadmap", href: "/course/diploma-in-data-science-and-ai" },
    },
    hi: {
      text: "Real-World Market aur NIDADS Placement Details:\n• Industry Scope: India mein Data & AI hiring 25%+ tezi se badh rahi hai. Freshers ko Data Analytics mein ₹4.5–8 LPA aur Data Science/ML mein ₹7–15+ LPA tak ke packages milte hain.\n• NIDADS Support: 97% placement rate, 50+ hiring partners, mock interviews, GitHub portfolio aur 100% placement assistance.\n\nTop companies crack karne ke liye humara 12-month Diploma in Data Science & AI sabse effective track hai.",
      cta: { label: "Diploma Placement Roadmap Dekhein", href: "/course/diploma-in-data-science-and-ai" },
    },
  },
  {
    id: "fees_duration",
    keywords: [
      "fee",
      "fees",
      "price",
      "cost",
      "emi",
      "discount",
      "scholarship",
      "duration",
      "month",
      "time",
      "timing",
      "weekend",
      "online",
      "offline",
      "batch",
      "kitna",
      "kitne",
    ],
    en: {
      text: "Flexible Batches & Duration:\n• Flagship Diplomas: 12 Months (Online & Offline at Greater Kailash II, New Delhi).\n• Advanced Certifications: 6 Months | Fast-Track Certifications: 3 Months.\n• Working Professionals: Weekend & evening live batches + portal recordings.\n• Fees & Scholarships: Zero-cost EMI and early-bird/scholarship options are available. Book a 1-on-1 counselling call to get the exact Diploma fee breakdown!",
      cta: { label: "Book Free Counselling", href: "/contact-us" },
    },
    hi: {
      text: "Batch Timings aur Duration:\n• Flagship Diplomas: 12 Months (Online aur Offline — Greater Kailash II, New Delhi campus).\n• Advanced Certifications: 6 Months | Fast-Track Certifications: 3 Months.\n• Working Professionals ke liye weekend/evening live batches aur recordings available hain.\n• Fees aur Scholarship: Easy EMI aur scholarship options ke saath exact Diploma fee structure jaanne ke liye free counselling book karein!",
      cta: { label: "Free Counselling Book Karein", href: "/contact-us" },
    },
  },
  {
    id: "projects_tools",
    keywords: [
      "project",
      "projects",
      "tool",
      "tools",
      "python",
      "sql",
      "power bi",
      "tableau",
      "ml",
      "machine learning",
      "ai",
      "genai",
      "llm",
      "vscode",
      "curriculum",
      "syllabus",
    ],
    en: {
      text: "Tools & Real-World Projects You Build at NIDADS:\n• Tech Stack: Python, Pandas, NumPy, SQL, Power BI, Tableau, Excel, Scikit-Learn, TensorFlow, XGBoost & Generative AI.\n• Real Industry Projects: Telecom Churn Prediction (94.8% ROC-AUC), RFM Customer Segmentation in SQL, Inventory Stockout Reduction, and Executive Power BI Dashboards.\n\nAll of these are covered end-to-end inside our 12-month Diploma in Data Science & AI!",
      cta: { label: "Check Full Diploma Syllabus", href: "/course/diploma-in-data-science-and-ai" },
    },
    hi: {
      text: "NIDADS mein aap seekhte hain real industry tools aur live projects:\n• Tools: Python, Pandas, NumPy, SQL, Power BI, Tableau, Excel, Scikit-Learn, TensorFlow, XGBoost aur Generative AI.\n• Real Projects: Telecom Churn Prediction, SQL Customer Segmentation, Stockout Forecasting aur Power BI Executive Dashboards.\n\nYe saara practical stack aapko humare 12-month Diploma in Data Science & AI mein step-by-step sikhaya jaata hai!",
      cta: { label: "Diploma Syllabus Dekhein", href: "/course/diploma-in-data-science-and-ai" },
    },
  },
  {
    id: "mentors_campus",
    keywords: [
      "mentor",
      "trainer",
      "faculty",
      "teacher",
      "shagun",
      "gulshan",
      "deepanshu",
      "address",
      "location",
      "delhi",
      "campus",
      "visit",
      "contact",
      "phone",
      "whatsapp",
      "demo",
      "kaha",
    ],
    en: {
      text: "Learn from Industry Mentors at NIDADS:\n• Miss Shagun Shrivastav (Lead Data Science Trainer, 4+ yrs exp), Deepanshu Soni (Senior Data Analyst, 3+ yrs exp), and Dr. Gulshan Kumar (Founder & Trainer).\n• Campus: Savitri Cinema, Space Time Building, Greater Kailash II, New Delhi - 110048 (4.9/5 Google Rating).\n• Call / WhatsApp: +91 92054 36796.\n\nYou can also drop your number right below for a free live demo class!",
      cta: { label: "Schedule Campus Visit / Demo", href: "/contact-us" },
    },
    hi: {
      text: "NIDADS ke Expert Mentors aur Campus:\n• Trainers: Miss Shagun Shrivastav (Lead Data Science Trainer, 4+ yrs exp), Deepanshu Soni (Senior Data Analyst, 3+ yrs exp) aur Dr. Gulshan Kumar (Founder & Trainer).\n• Campus: Savitri Cinema, Space Time Building, Greater Kailash II, New Delhi - 110048 (4.9/5 Google Rating).\n• Call / WhatsApp: +91 92054 36796.\n\nAap neeche form mein apna number dekar free demo class book kar sakte hain!",
      cta: { label: "Free Demo Book Karein", href: "/contact-us" },
    },
  },
  {
    id: "degree_university",
    keywords: [
      "degree",
      "pg",
      "post graduation",
      "university",
      "college",
      "du sol",
      "amity",
      "ugc",
      "b.sc",
      "m.sc",
      "mca",
    ],
    en: {
      text: "Yes! Alongside our flagship 12-month Diplomas, NIDADS partners with 100+ Indian universities & colleges (including DU SOL and Amity University Online) for UGC-approved 3-Year Degree & 2-Year PG Programs in AI.\n\nIf you want faster job readiness in 12 months, our Diploma in Data Science & AI is the quickest path to industry hiring!",
      cta: { label: "Explore 3-Year AI Degree", href: "/course/degree-program-in-ai" },
      secondaryCta: { label: "Compare 12-Month Diploma", href: "/course/diploma-in-data-science-and-ai" },
    },
    hi: {
      text: "Haan! Humare 12-month Diplomas ke saath-saath NIDADS ka 100+ Indian universities & colleges (DU SOL aur Amity University Online) ke saath tie-up hai UGC-approved 3-Year AI Degree aur 2-Year PG Program ke liye.\n\nAgar aap 12 mahine mein jaldi job-ready banna chahte hain, toh Diploma in Data Science & AI sabse fast aur practical option hai!",
      cta: { label: "AI Degree Program Dekhein", href: "/course/degree-program-in-ai" },
      secondaryCta: { label: "12-Month Diploma Compare Karein", href: "/course/diploma-in-data-science-and-ai" },
    },
  },
];

const HINDI_HINT_REGEX =
  /\b(hai|hain|kya|kaise|kitna|kitne|kaunsa|konsa|chahiye|chiye|batao|bata|karo|karein|mujhe|mera|hum|aap|bhai|nhi|nahi|krna|karna|sakte|milega|hoga)\b/i;

export function detectLanguageHint(text, currentLang = "en") {
  if (/[\u0900-\u097F]/.test(text) || HINDI_HINT_REGEX.test(text)) {
    return "hi";
  }
  return currentLang;
}

export function getAssistantReply(query, lang = "en") {
  const normalized = (query || "").toLowerCase().trim();
  const effectiveLang = detectLanguageHint(normalized, lang);

  if (!normalized) {
    return {
      lang: effectiveLang,
      ...WELCOME_MESSAGE[effectiveLang],
    };
  }

  for (const intent of INTENTS) {
    if (intent.keywords.some((kw) => normalized.includes(kw))) {
      return {
        lang: effectiveLang,
        ...intent[effectiveLang],
      };
    }
  }

  // Fallback persuasive answer nudging toward Diploma & Free Demo
  if (effectiveLang === "hi") {
    return {
      lang: "hi",
      text: "Bahut accha sawal hai! NIDADS mein hum beginners aur working professionals dono ko 0 se job-ready banate hain — Python, SQL, Power BI, ML aur GenAI ke real projects ke saath.\n\n97% placement rate ke liye humara 12-month Diploma in Data Science & AI sabse zyada recommended hai. Kya main aapke liye ek free demo session schedule karoon?",
      cta: { label: "Diploma in Data Science & AI Dekhein", href: "/course/diploma-in-data-science-and-ai" },
    };
  }

  return {
    lang: "en",
    text: "Great question! At NIDADS (Delhi's 4.9★ rated Data Science & AI Institute), we train learners from scratch with live industry projects in Python, SQL, Power BI, Machine Learning & GenAI.\n\nFor maximum hiring success (97% placement rate + 100% placement assistance), our 12-month Diploma in Data Science & AI is our #1 recommended track. Would you like to explore the syllabus or book a free demo?",
    cta: { label: "Explore Diploma in Data Science & AI", href: "/course/diploma-in-data-science-and-ai" },
  };
}
