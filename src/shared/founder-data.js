// index.html is the only page in this project now, so this can be a plain
// document-relative path (like the favicon/og:image references in index.html)
// instead of an import.meta.url traversal that assumed a nested /founders/<name>/ route.
const assets = {
  karam: "./assets/founders/karam-editorial-sticker-v2.png"
};

export const founders = {
  karam: {
    name: "Karam Alhams",
    method: "AI · MACHINE LEARNING · CONTENT",
    role: "Co-founder of Crowdix",
    subtitle: "AI Solutions Developer · Machine Learning Specialist · Content Creator · AI Workflow Builder",
    portrait: assets.karam,
    portraitAlt: "Karam Alhams, Crowdix co-founder",
    contact: {
      phone: "+972 59-813-1148",
      phoneHref: "tel:+972598131148",
      email: "karamalhams@gmail.com"
    },
    profile: "Karam Alhams is a co-founder of Crowdix working across AI solutions, machine learning, content creation, AI workflows, client websites, creative workflows, technical execution, and practical AI education.",
    crowdixRole: "At Crowdix, Karam contributes to building AI-powered systems, shaping creative workflows, supporting technical execution, and helping people understand AI in a practical and useful way.",
    skillGroups: [
      { title: "AI & Machine Learning", items: ["AI Solutions", "Machine Learning", "AI Agents", "AI Workflow Building", "AI-assisted Development"] },
      { title: "Content & Creative Workflows", items: ["Content Creation", "AI-driven Content Workflows", "Creative Workflow Design", "Content Planning"] },
      { title: "Web & Digital Products", items: ["Client Websites", "Web Apps", "Productivity Platforms", "Technical Execution"] },
      { title: "Collaboration & Community", items: ["Team Leadership", "Client Communication", "Practical AI Education", "Community Support"] }
    ],
    projects: [
      { title: "Clinic Landing Page", tag: "Website", visualType: "website", description: "A landing page developed for a dental clinic to present services and support client conversion.", contribution: "Designed and developed the web experience." },
      { title: "Al-Dakkan", tag: "AI workflow", visualType: "commerce", description: "A website for a Palestinian marketing agency that takes a client brief and generates ideas, shooting plans, and editing directions.", contribution: "Built the AI-assisted creative workflow and web experience." },
      { title: "Productivity Platform", tag: "Web app", visualType: "productivity", description: "A platform for tasks, habits, teams, members, and task assignment.", contribution: "Built platform features for workflow organization and team collaboration." },
      { title: "Crowdix Company Website", tag: "Website", visualType: "company-site", description: "The Crowdix company website built from the ground up.", contribution: "Designed and developed the company web presence." },
      { title: "Gaza Price Watch Content Management", tag: "Content workflow", visualType: "price-watch", description: "Social media and content work including AI-assisted carousels, stories, and on-camera content.", contribution: "Managed content planning, design, and publishing support." },
      { title: "AI-driven Content Workflows", tag: "AI workflow", visualType: "creative-workflow", description: "Practical workflows for organizing AI-assisted content preparation and creative production.", contribution: "Workflow building, content structure, and practical execution." },
      { title: "Dental Clinic WhatsApp AI Agent", tag: "AI workflow", visualType: "shared-clinic", description: "A Crowdix AI agent designed to handle clinic conversations and support appointment booking for a dental clinic.", contribution: "AI workflow planning, automation logic, client communication flow, and practical implementation to create a system that behaves like a real clinic assistant." }
    ],
    experienceTitle: "AI / Machine Learning / Content Workflow Experience",
    experienceLead: "Karam connects practical AI development with content systems and client-facing digital work, keeping the work understandable and useful.",
    experienceItems: ["AI solution and agent workflows", "Machine learning-focused exploration", "Creative content production systems", "Practical AI education and support"]
  }
};

export { assets };
