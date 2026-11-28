export const WHO_CAN_JOIN = [
  {
    id: "students",
    title: "College Students & Freshers",
    subtitle: "B.Tech, BCA, B.Sc, B.Com, BBA, BA (Any Stream)",
    description:
      "Start from zero coding knowledge. Build live portfolio projects during college and graduate job-ready with placement support.",
    recommended: [
      {
        title: "Diploma in Data Science & AI",
        slug: "diploma-in-data-science-and-ai",
        duration: "12 Months",
      },
      {
        title: "Applied Data Analytics with Python & SQL",
        slug: "applied-data-analytics-with-python-and-sql",
        duration: "3 Months",
      },
    ],
  },
  {
    id: "non-it",
    title: "Working Professionals (Non-IT)",
    subtitle: "Finance, Marketing, Sales, Operations, HR",
    description:
      "Transition smoothly into Data Analyst & Business Intelligence roles using Excel, SQL, Power BI, and Python without prior tech background.",
    recommended: [
      {
        title: "Diploma in Data Analytics & AI",
        slug: "diploma-in-data-analytics-and-ai",
        duration: "12 Months",
      },
      {
        title: "Business Intelligence with Power BI",
        slug: "business-intelligence-with-power-bi",
        duration: "3 Months",
      },
    ],
  },
  {
    id: "it-pros",
    title: "IT & Software Professionals",
    subtitle: "Developers, QA Testers, Support & Analysts",
    description:
      "Upgrade your tech career into Machine Learning, Deep Learning, MLOps, and Generative AI with real production deployments.",
    recommended: [
      {
        title: "Advanced Certification in Data Science & AI",
        slug: "advanced-certification-in-data-science-and-ai",
        duration: "6 Months",
      },
      {
        title: "Post Graduation Program in AI",
        slug: "pg-program-in-ai",
        duration: "2 Years",
      },
    ],
  },
  {
    id: "twelfth-pass",
    title: "12th Pass & Career Starters",
    subtitle: "Science, Commerce or Arts (No Coding Required)",
    description:
      "Launch a future-proof AI career right after school with structured university-aligned Degree & Diploma pathways.",
    recommended: [
      {
        title: "Degree Program in Artificial Intelligence",
        slug: "degree-program-in-ai",
        duration: "3 Years",
      },
      {
        title: "Certification in Data Analytics & AI",
        slug: "certification-in-data-analytics-and-ai",
        duration: "3 Months",
      },
    ],
  },
  {
    id: "managers",
    title: "Managers & Business Owners",
    subtitle: "Product Managers, Team Leads, Founders",
    description:
      "Learn how to lead AI teams, build data-driven product roadmaps, and automate business insights with modern BI tools.",
    recommended: [
      {
        title: "Data Science for Product Managers",
        slug: "data-science-for-product-managers",
        duration: "3 Months",
      },
      {
        title: "Advanced Data Visualization",
        slug: "advanced-data-visualization",
        duration: "3 Months",
      },
    ],
  },
];

export const UNIVERSITIES = [
  {
    id: "du",
    name: "University of Delhi (DU Colleges)",
    shortName: "Delhi University (DU)",
    location: "New Delhi",
    region: "Delhi NCR",
    type: "Central University",
    coursesOffered: [
      { title: "Diploma in Data Analytics & AI", slug: "diploma-in-data-analytics-and-ai", mode: "Campus + Live" },
      { title: "Applied Data Analytics with Python & SQL", slug: "applied-data-analytics-with-python-and-sql", mode: "Workshop & Cert" },
      { title: "Business Intelligence with Power BI", slug: "business-intelligence-with-power-bi", mode: "Weekend Track" },
    ],
  },
  {
    id: "ggsipu",
    name: "GGSIPU (IP University)",
    shortName: "IP University (GGSIPU)",
    location: "New Delhi",
    region: "Delhi NCR",
    type: "State University",
    coursesOffered: [
      { title: "Diploma in Data Science & AI", slug: "diploma-in-data-science-and-ai", mode: "Placement Track" },
      { title: "Advanced Certification in Data Science & AI", slug: "advanced-certification-in-data-science-and-ai", mode: "6 Months" },
      { title: "Degree Program in Artificial Intelligence", slug: "degree-program-in-ai", mode: "3 Years" },
    ],
  },
  {
    id: "amity",
    name: "Amity University",
    shortName: "Amity University",
    location: "Noida & Gurugram",
    region: "Delhi NCR",
    type: "Private University",
    coursesOffered: [
      { title: "Post Graduation Program in AI", slug: "pg-program-in-ai", mode: "2 Years PG" },
      { title: "Diploma in Data Science & AI", slug: "diploma-in-data-science-and-ai", mode: "12 Months" },
      { title: "Advanced Data Visualization", slug: "advanced-data-visualization", mode: "3 Months" },
    ],
  },
  {
    id: "sharda",
    name: "Sharda University",
    shortName: "Sharda University",
    location: "Greater Noida",
    region: "Delhi NCR",
    type: "Private University",
    coursesOffered: [
      { title: "Degree Program in Artificial Intelligence", slug: "degree-program-in-ai", mode: "3 Years" },
      { title: "Advanced Certification in Data Analytics & AI", slug: "advanced-certification-in-data-analytics-and-ai", mode: "6 Months" },
    ],
  },
  {
    id: "bennett",
    name: "Bennett University (Times Group)",
    shortName: "Bennett University",
    location: "Greater Noida",
    region: "Delhi NCR",
    type: "Private University",
    coursesOffered: [
      { title: "Diploma in Data Science & AI", slug: "diploma-in-data-science-and-ai", mode: "Hybrid" },
      { title: "Data Science for Product Managers", slug: "data-science-for-product-managers", mode: "3 Months" },
    ],
  },
  {
    id: "galgotias",
    name: "Galgotias University",
    shortName: "Galgotias University",
    location: "Greater Noida",
    region: "Delhi NCR",
    type: "Private University",
    coursesOffered: [
      { title: "Diploma in Data Analytics & AI", slug: "diploma-in-data-analytics-and-ai", mode: "12 Months" },
      { title: "Applied Data Analytics with Python & SQL", slug: "applied-data-analytics-with-python-and-sql", mode: "3 Months" },
    ],
  },
  {
    id: "lpu",
    name: "Lovely Professional University (LPU)",
    shortName: "LPU Punjab",
    location: "Phagwara, Punjab",
    region: "North India",
    type: "Private University",
    coursesOffered: [
      { title: "Post Graduation Program in AI", slug: "pg-program-in-ai", mode: "2 Years" },
      { title: "Advanced Certification in Data Science & AI", slug: "advanced-certification-in-data-science-and-ai", mode: "6 Months" },
    ],
  },
  {
    id: "chandigarh",
    name: "Chandigarh University",
    shortName: "Chandigarh University",
    location: "Mohali, Punjab",
    region: "North India",
    type: "Private University",
    coursesOffered: [
      { title: "Degree Program in Artificial Intelligence", slug: "degree-program-in-ai", mode: "3 Years" },
      { title: "Business Intelligence with Power BI", slug: "business-intelligence-with-power-bi", mode: "3 Months" },
    ],
  },
  {
    id: "manipal",
    name: "Manipal University Jaipur",
    shortName: "Manipal University",
    location: "Jaipur, Rajasthan",
    region: "North India",
    type: "Private University",
    coursesOffered: [
      { title: "Diploma in Data Science & AI", slug: "diploma-in-data-science-and-ai", mode: "12 Months" },
      { title: "Certification in Data Analytics & AI", slug: "certification-in-data-analytics-and-ai", mode: "3 Months" },
    ],
  },
  {
    id: "srm",
    name: "SRM Institute of Science & Technology",
    shortName: "SRM University",
    location: "Chennai & Delhi NCR",
    region: "Pan-India",
    type: "Deemed University",
    coursesOffered: [
      { title: "Post Graduation Program in AI", slug: "pg-program-in-ai", mode: "2 Years" },
      { title: "Advanced Certification in Data Analytics & AI", slug: "advanced-certification-in-data-analytics-and-ai", mode: "6 Months" },
    ],
  },
  {
    id: "jmi",
    name: "Jamia Millia Islamia",
    shortName: "Jamia Millia Islamia",
    location: "New Delhi",
    region: "Delhi NCR",
    type: "Central University",
    coursesOffered: [
      { title: "Applied Data Analytics with Python & SQL", slug: "applied-data-analytics-with-python-and-sql", mode: "3 Months" },
      { title: "Diploma in Data Science & AI", slug: "diploma-in-data-science-and-ai", mode: "12 Months" },
    ],
  },
  {
    id: "dtu",
    name: "Delhi Technological University (DTU)",
    shortName: "DTU Delhi",
    location: "New Delhi",
    region: "Delhi NCR",
    type: "State University",
    coursesOffered: [
      { title: "Advanced Certification in Data Science & AI", slug: "advanced-certification-in-data-science-and-ai", mode: "6 Months" },
      { title: "Post Graduation Program in AI", slug: "pg-program-in-ai", mode: "2 Years" },
    ],
  },
  {
    id: "nsut",
    name: "Netaji Subhas University of Technology (NSUT)",
    shortName: "NSUT Delhi",
    location: "New Delhi",
    region: "Delhi NCR",
    type: "State University",
    coursesOffered: [
      { title: "Diploma in Data Science & AI", slug: "diploma-in-data-science-and-ai", mode: "12 Months" },
      { title: "Business Intelligence with Power BI", slug: "business-intelligence-with-power-bi", mode: "3 Months" },
    ],
  },
  {
    id: "manav-rachna",
    name: "Manav Rachna International Institute",
    shortName: "Manav Rachna",
    location: "Faridabad",
    region: "Delhi NCR",
    type: "Deemed University",
    coursesOffered: [
      { title: "Diploma in Data Analytics & AI", slug: "diploma-in-data-analytics-and-ai", mode: "12 Months" },
      { title: "Certification in Data Analytics & AI", slug: "certification-in-data-analytics-and-ai", mode: "3 Months" },
    ],
  },
  {
    id: "upes",
    name: "UPES Dehradun",
    shortName: "UPES Dehradun",
    location: "Dehradun, Uttarakhand",
    region: "North India",
    type: "Private University",
    coursesOffered: [
      { title: "Degree Program in Artificial Intelligence", slug: "degree-program-in-ai", mode: "3 Years" },
      { title: "Data Science for Product Managers", slug: "data-science-for-product-managers", mode: "3 Months" },
    ],
  },
  {
    id: "christ",
    name: "Christ University",
    shortName: "Christ University",
    location: "Bengaluru & Delhi NCR",
    region: "Pan-India",
    type: "Deemed University",
    coursesOffered: [
      { title: "Diploma in Data Analytics & AI", slug: "diploma-in-data-analytics-and-ai", mode: "12 Months" },
      { title: "Advanced Data Visualization", slug: "advanced-data-visualization", mode: "3 Months" },
    ],
  },
  {
    id: "symbiosis",
    name: "Symbiosis International University",
    shortName: "Symbiosis (SIU)",
    location: "Pune & Noida",
    region: "Pan-India",
    type: "Deemed University",
    coursesOffered: [
      { title: "Data Science for Product Managers", slug: "data-science-for-product-managers", mode: "3 Months" },
      { title: "Business Intelligence with Power BI", slug: "business-intelligence-with-power-bi", mode: "3 Months" },
    ],
  },
  {
    id: "vit",
    name: "Vellore Institute of Technology (VIT)",
    shortName: "VIT",
    location: "Vellore & Bhopal",
    region: "Pan-India",
    type: "Deemed University",
    coursesOffered: [
      { title: "Advanced Certification in Data Science & AI", slug: "advanced-certification-in-data-science-and-ai", mode: "6 Months" },
      { title: "Post Graduation Program in AI", slug: "pg-program-in-ai", mode: "2 Years" },
    ],
  },
  {
    id: "chitkara",
    name: "Chitkara University",
    shortName: "Chitkara University",
    location: "Punjab & Himachal",
    region: "North India",
    type: "Private University",
    coursesOffered: [
      { title: "Diploma in Data Science & AI", slug: "diploma-in-data-science-and-ai", mode: "12 Months" },
      { title: "Applied Data Analytics with Python & SQL", slug: "applied-data-analytics-with-python-and-sql", mode: "3 Months" },
    ],
  },
  {
    id: "aktu",
    name: "AKTU Affiliated Colleges",
    shortName: "AKTU Network",
    location: "Uttar Pradesh",
    region: "North India",
    type: "State Technical University",
    coursesOffered: [
      { title: "Diploma in Data Analytics & AI", slug: "diploma-in-data-analytics-and-ai", mode: "12 Months" },
      { title: "Certification in Data Analytics & AI", slug: "certification-in-data-analytics-and-ai", mode: "3 Months" },
    ],
  },
];
