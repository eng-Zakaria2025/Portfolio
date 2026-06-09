import { PortfolioData } from './types';

export const INITIAL_PORTFOLIO_DATA: PortfolioData = {
  personal: {
    nameAr: "زكريا صادق طه",
    nameEn: "Zakaria Sadeq Taha",
    titleAr: "خريج تقنية معلومات | مهندس شبكات ومطور برمجيات",
    titleEn: "IT Graduate | Network Engineer & Software Developer",
    bioAr: "خريج تقنية معلومات شغوف بحل المشكلات التقنية، تصميم وإدارة الشبكات الآمنة، وتطوير تطبيقات الويب المتكاملة. أسعى لتوظيف المعرفة الأكاديمية والعملية في بناء حلول تقنية ذكية ومستدامة تلائم تطلعات التحول الرقمي.",
    bioEn: "An enthusiastic Information Technology graduate passionate about solving technical queries, designing secure networks, and developing full-stack web applications. Dedicated to applying practical and theoretical knowledge to build secure and smart digital solutions.",
    email: "eng.zakaria.sadeq.taha@gmail.com",
    phone: "+966 50 000 0000",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    locationAr: "المملكة العربية السعودية",
    locationEn: "Saudi Arabia",
    avatarUrl: "" // Will render beautiful fallback placeholder based on initials
  },
  skills: [
    // Networking & Security
    { id: "s1", name: "Cisco Routing & Switching", categoryAr: "الشبكات والأمن", categoryEn: "Networking & Security", level: 5 },
    { id: "s2", name: "Network Security & Firewalls", categoryAr: "الشبكات والأمن", categoryEn: "Networking & Security", level: 4 },
    { id: "s11", name: "Wireshark Packet Analysis", categoryAr: "الشبكات والأمن", categoryEn: "Networking & Security", level: 4 },
    // Software Development
    { id: "s3", name: "TypeScript / React", categoryAr: "تطوير البرمجيات", categoryEn: "Software Development", level: 5 },
    { id: "s4", name: "Python & Scripting", categoryAr: "تطوير البرمجيات", categoryEn: "Software Development", level: 4 },
    { id: "s5", name: "Node.js (Express)", categoryAr: "تطوير البرمجيات", categoryEn: "Software Development", level: 4 },
    // Databases & Cloud
    { id: "s6", name: "SQL (Postgres, MySQL)", categoryAr: "قواعد البيانات والسحابية", categoryEn: "Databases & Cloud", level: 5 },
    { id: "s7", name: "Cloud Computing (AWS / GCP)", categoryAr: "قواعد البيانات والسحابية", categoryEn: "Databases & Cloud", level: 4 },
    // IT Operations & Admin
    { id: "s8", name: "Linux System Administration", categoryAr: "إدارة الأنظمة والعمليات", categoryEn: "IT Operations & Admin", level: 4 },
    { id: "s9", name: "Docker & Containerization", categoryAr: "إدارة الأنظمة والعمليات", categoryEn: "IT Operations & Admin", level: 4 },
    { id: "s10", name: "Active Directory / DNS / DHCP", categoryAr: "إدارة الأنظمة والعمليات", categoryEn: "IT Operations & Admin", level: 5 }
  ],
  projects: [
    {
      id: "p1",
      titleAr: "تصميم ومحاكاة شبكة مؤسسية آمنة",
      titleEn: "Secure Enterprise Network Design & Simulation",
      descriptionAr: "تصميم ومحاكاة شبكة واسعة النطاق لمؤسسة تتكون من عدة فروع باستخدام Cisco Packet Tracer. تم تطبيق تقنيات WAN و VLAN و ACLs و OSPF بالإضافة إلى تأمين الشبكة عبر جدار حماية (ASA Firewall) وحماية منافذ المبدلات.",
      descriptionEn: "Designed and simulated a multi-branch corporate network using Cisco Packet Tracer. Implemented VLANs, OSPF routing, Access Control Lists (ACLs), DHCP snooping, Port Security, and configured a Cisco ASA Firewall for core protection.",
      techStack: ["Cisco Packet Tracer", "OSPF", "VLANs", "ASA Firewall", "VPN"],
      categoryAr: "هندسة الشبكات والاتصالات",
      categoryEn: "Networking & Security",
      featured: true
    },
    {
      id: "p2",
      titleAr: "نظام إدارة تذاكر الدعم الفني الذكي",
      titleEn: "AI-Powered Helpdesk Ticketing System",
      descriptionAr: "تطبيق ويب متكامل يتيح لموظفي تقنية المعلومات إدارة طلبات الدعم الفني للمستخدمين الداخليين. يدمج التطبيق مميزات تصنيف تلقائي للتذاكر بناءً على مدى الأهمية، ولوحة تحكم شاملة لقياس مؤشرات الأداء (KPIs).",
      descriptionEn: "A web-based IT ticketing system featuring priority assignment, request categorization, and real-time support chats. Includes a detailed dashboard displaying team solve-rates and key performance metrics (KPIs).",
      techStack: ["React", "TypeScript", "Node.js", "Express", "SQLite"],
      categoryAr: "تطوير برمجيات",
      categoryEn: "Software Development",
      featured: true
    },
    {
      id: "p3",
      titleAr: "نظام مراقبة وتحليل قواعد البيانات SQL",
      titleEn: "Custom SQL Database Monitoring Suite",
      descriptionAr: "برنامج نصي بلغة بايثون مدمج بلوحة تحكم ويب لمراقبة أداء خوادم قواعد البيانات، ويقوم بتحليل الاستعلامات البطيئة ومراقبة مساحات التخزين، مع إرسال تنبيهات تلقائية للبريد الإلكتروني عند تجاوز حدود الاستخدام الطبيعية.",
      descriptionEn: "A server monitoring and health dashboard for SQL databases. Tracks memory consumption, locks, and slow queries with automatic critical event alerts delivered via email and Telegram webhook integrations.",
      techStack: ["Python", "PostgreSQL", "Flask", "TailwindCSS"],
      categoryAr: "إدارة قواعد البيانات",
      categoryEn: "Database Management",
      featured: false
    },
    {
      id: "p4",
      titleAr: "سكربت أتمتة النسخ الاحتياطي السحابي",
      titleEn: "Automated Cloud Backup & Recovery Script",
      descriptionAr: "سكربت بش لـ Linux يقوم بأتمتة وضغط النسخ الاحتياطية لقواعد البيانات ومجلدات النظام الحساسة يوميًا، ثم يرفعها بشكل آمن إلى مساحة تخزين سحابية S3 مع الاحتفاظ بسجل تفصيلي للأخطاء.",
      descriptionEn: "Bash automated script for Linux servers that schedules, compresses, and securely uploads sensitive configurations and database backups directly to AWS S3 storage with comprehensive logs.",
      techStack: ["Bash Scripting", "AWS CLI", "Linux", "Cronjobs"],
      categoryAr: "البنية التحتية والعمليات",
      categoryEn: "DevOps & Infrastructure",
      featured: false
    }
  ],
  education: [
    {
      id: "e1",
      degreeAr: "بكالوريوس في تقنية المعلومات",
      degreeEn: "Bachelor of Science in Information Technology",
      schoolAr: "جامعة الملك سعود",
      schoolEn: "King Saud University",
      year: "2021 - 2025",
      detailsAr: "تخرج بمرونة في تخصص إدارة الموارد والشبكات بمعدل تراكمي متميز (4.75 / 5.0). تضمنت الدراسة مشاريع عملية متقدمة في الشبكات، قواعد البيانات، أمن المعلومات، وإدارة مشاريع تقنية المعلومات.",
      detailsEn: "Graduated with honors in Networks and Resource Management (GPA: 4.75 / 5.0). Completed advanced courses in network protocols, operating systems, structural databases, and information security management."
    }
  ],
  experience: [
    {
      id: "ex1",
      roleAr: "متدرب دعم فني وإدارة شبكات",
      roleEn: "IT Support & Network Admin Intern",
      companyAr: "الشركة الوطنية للحلول الرقمية",
      companyEn: "National Digital Solutions Co.",
      period: "2024 (3 أشهر)",
      detailsAr: "المساهمة في تهيئة أجهزة المبدلات والموجهات Cisco، التعامل مع تذاكر الدعم الفني للموظفين، تهيئة خوادم Active Directory، وإجراء فحوصات السلامة الأمنية الدورية للشبكة المحلية.",
      detailsEn: "Assisted in configuring switches and routers, handling incoming helpdesk support requests, deploying system updates, managing domain accounts via Active Directory, and performing regular network integrity audits."
    }
  ],
  certifications: [
    {
      id: "c1",
      nameAr: "شهادة مساعد شبكات معتمد من سيسكو (CCNA)",
      nameEn: "Cisco Certified Network Associate (CCNA 200-301)",
      issuerAr: "سيسكو (Cisco)",
      issuerEn: "Cisco",
      year: "2025",
      credentialUrl: "https://www.credly.com"
    },
    {
      id: "c2",
      nameAr: "شهادة محلل أمن معلومات معتمد (CompTIA Security+)",
      nameEn: "CompTIA Security+",
      issuerAr: "كومبتيا (CompTIA)",
      issuerEn: "CompTIA",
      year: "2025",
      credentialUrl: "https://www.credly.com"
    },
    {
      id: "c3",
      nameAr: "أساسيات الحوسبة السحابية (AWS Cloud Practitioner)",
      nameEn: "AWS Certified Cloud Practitioner",
      issuerAr: "أمازون لخدمات الويب (AWS)",
      issuerEn: "Amazon Web Services",
      year: "2024",
      credentialUrl: "https://aws.amazon.com"
    }
  ],
  theme: 'tech-dark'
};
