export interface ServiceGroup {
  title: string;
  items: string[];
}

export interface Service {
  slug: string;
  icon: string;
  title: string;
  short: string; // used on the homepage capability cards
  headline: string;
  intro: string;
  groups: ServiceGroup[];
  approach?: string;
  featured?: boolean; // shown on homepage
}

export const services: Service[] = [
  {
    slug: 'ai',
    icon: 'sparkles',
    title: 'Artificial Intelligence & Generative AI',
    short: 'Build intelligent applications, conversational AI experiences, AI agents and automation systems that transform how businesses operate.',
    headline: 'Make Your Business Smarter with AI.',
    intro: 'We develop practical, production-ready AI solutions that enhance customer experiences, automate complex workflows and unlock new business opportunities.',
    featured: true,
    groups: [{ title: 'Our Capabilities', items: [
      'Generative AI application development', 'Custom AI model development and fine-tuning', 'AI agents and autonomous workflows',
      'Retrieval-Augmented Generation (RAG)', 'Enterprise knowledge assistants', 'AI-powered chatbots and virtual assistants',
      'Conversational AI and voice bots', 'Natural Language Processing (NLP)', 'Intelligent document processing',
      'Predictive analytics and forecasting', 'Recommendation engines', 'Computer vision and image recognition',
      'AI-powered workflow automation', 'LLM integration and orchestration', 'AI model deployment and monitoring',
    ] }],
  },
  {
    slug: 'product-engineering',
    icon: 'cube',
    title: 'Digital Product Engineering',
    short: 'From MVPs to enterprise platforms, we design and develop scalable web, mobile and SaaS applications.',
    headline: 'From Ideas to Scalable Digital Products.',
    intro: 'We transform business ideas into high-performance digital products, from early-stage MVPs to enterprise-grade platforms.',
    featured: true,
    groups: [{ title: 'Our Capabilities', items: [
      'End-to-end product development', 'SaaS platform development', 'Custom enterprise application development',
      'Multi-tenant SaaS architecture', 'Web application development', 'Mobile application development',
      'Progressive Web Applications (PWA)', 'MVP development and rapid prototyping', 'Product modernization and redevelopment',
      'Microservices and distributed systems', 'API-first application architecture', 'Third-party integrations',
      'Product maintenance and engineering support',
    ] }],
  },
  {
    slug: 'cloud-devops',
    icon: 'cloud',
    title: 'Cloud Engineering & DevOps',
    short: 'Modernize infrastructure, migrate workloads and build secure, resilient cloud-native applications.',
    headline: 'Build. Migrate. Scale.',
    intro: 'We help businesses modernize their infrastructure and embrace cloud technologies through secure, resilient and scalable engineering.',
    featured: true,
    groups: [{ title: 'Our Capabilities', items: [
      'Cloud migration and modernization', 'AWS, Microsoft Azure and Google Cloud', 'Cloud-native application development',
      'Infrastructure as Code (IaC)', 'Docker and Kubernetes', 'CI/CD pipeline implementation', 'DevOps and DevSecOps',
      'Serverless architecture', 'Cloud infrastructure optimization', 'High availability and disaster recovery',
      'Cloud security and governance', 'Infrastructure monitoring and observability', 'Managed cloud operations',
    ] }],
  },
  {
    slug: 'data',
    icon: 'database',
    title: 'Data Engineering & Analytics',
    short: 'Transform fragmented data into actionable intelligence through data pipelines, analytics platforms and intelligent dashboards.',
    headline: 'Turn Data Into Business Intelligence.',
    intro: 'We design modern data ecosystems that consolidate information, enable real-time processing and deliver actionable insights.',
    featured: true,
    groups: [{ title: 'Our Capabilities', items: [
      'Enterprise data engineering', 'Data pipeline development', 'Real-time data processing', 'Big data architecture',
      'ETL and ELT implementation', 'Data warehouse development', 'Data lake architecture', 'Business intelligence dashboards',
      'Advanced analytics and reporting', 'Anomaly and fraud detection', 'Predictive data models',
      'Data integration and transformation', 'Data quality and validation', 'Automated regulatory reporting',
    ] }],
  },
  {
    slug: 'enterprise',
    icon: 'workflow',
    title: 'Enterprise Software & Business Automation',
    short: 'Streamline business operations with custom enterprise applications, workflow automation, ERP, CRM and business management systems.',
    headline: 'Simplify Operations. Accelerate Growth.',
    intro: 'We build custom enterprise platforms that streamline operations, connect business systems and automate everyday workflows.',
    featured: true,
    groups: [{ title: 'Our Capabilities', items: [
      'Enterprise Resource Planning (ERP)', 'Customer Relationship Management (CRM)', 'Practice Management Systems',
      'Electronic Medical Records (EMR/EHR)', 'Point of Sale (POS) systems', 'Billing and accounting platforms',
      'Inventory and order management', 'Workflow and task automation', 'Document management systems',
      'Approval and compliance workflows', 'Enterprise system integrations', 'Custom business process automation',
    ] }],
  },
  {
    slug: 'healthcare',
    icon: 'heart',
    title: 'Healthcare Technology & Interoperability',
    short: 'Build connected healthcare ecosystems with EHR/EMR platforms, practice management systems, clinical workflows and healthcare integrations.',
    headline: 'Engineering Connected Healthcare Ecosystems.',
    intro: 'We develop digital healthcare solutions that improve clinical workflows, streamline practice operations and enable secure healthcare data exchange.',
    featured: true,
    groups: [{ title: 'Our Capabilities', items: [
      'Electronic Health Records (EHR)', 'Electronic Medical Records (EMR)', 'Healthcare practice management systems',
      'Appointment and scheduling systems', 'Prescription and medication management', 'Clinical workflow automation',
      'Healthcare dashboards and reporting', 'HL7 data integration and interoperability', 'Healthcare data migration',
      'Patient engagement platforms', 'Clinical data processing and analytics', 'Healthcare system integrations',
    ] }],
  },
  {
    slug: 'retail',
    icon: 'cart',
    title: 'Retail Technology, POS & Business Management',
    short: 'Digitize retail operations through integrated billing, point-of-sale, inventory, accounting and business management solutions.',
    headline: 'Simplifying Retail. Powering Business Growth.',
    intro: 'We build integrated retail technology solutions that streamline billing, accounting, inventory and everyday business operations. Our retail billing platform supports businesses operating across India and the UAE, combining intuitive point-of-sale experiences with financial management and region-specific tax compliance.',
    featured: true,
    groups: [
      { title: 'Point of Sale & Billing', items: [
        'Fast and intuitive POS billing', 'Product and service management', 'Barcode-based product operations',
        'Sales and invoice management', 'Multiple payment methods', 'Returns, refunds and transaction tracking',
      ] },
      { title: 'Accounting & Financial Management', items: [
        'Integrated accounting workflows', 'Income and expense tracking', 'Sales and purchase management',
        'Financial summaries and reports', 'Customer and supplier accounts',
      ] },
      { title: 'Taxation & Compliance', items: [
        'GST-compliant billing and invoicing for India', 'UAE VAT-compliant billing and invoicing',
        'Region-specific tax calculations', 'Tax reporting and financial documentation',
      ] },
      { title: 'Inventory & Business Operations', items: [
        'Inventory and stock management', 'Customer and supplier management', 'Sales analytics and business dashboards',
        'User roles and access control', 'Multi-device business operations',
      ] },
      { title: 'Cloud & Mobile Solutions', items: [
        'Cloud-based business management', 'Mobile application access', 'Connected POS and accounting workflows',
        'Centralized business data and reporting',
      ] },
    ],
    approach: 'From individual retail outlets to multi-location businesses, we deliver flexible retail technology solutions designed to simplify operations, improve financial visibility and support business growth.',
  },
  {
    slug: 'web-mobile',
    icon: 'devices',
    title: 'Web & Mobile Application Development',
    short: 'Intuitive, responsive and high-performance applications that connect businesses with their customers.',
    headline: 'Digital Experiences Without Boundaries.',
    intro: 'We create intuitive, responsive and high-performance applications that connect businesses with their customers.',
    groups: [{ title: 'Our Capabilities', items: [
      'Responsive website development', 'Enterprise web portals', 'E-commerce platforms', 'Native and cross-platform mobile apps',
      'Progressive Web Applications', 'Customer and employee portals', 'UX/UI design and prototyping',
      'Performance optimization', 'Accessibility and responsive design',
    ] }],
  },
  {
    slug: 'integration',
    icon: 'plug',
    title: 'API Development & System Integration',
    short: 'Secure, reliable integration layers that connect applications, services and enterprise ecosystems.',
    headline: 'Connect Systems. Enable Possibilities.',
    intro: 'We build secure, reliable integration layers that connect applications, services and enterprise ecosystems.',
    groups: [{ title: 'Our Capabilities', items: [
      'REST API development', 'GraphQL API development', 'Microservices architecture', 'Third-party API integrations',
      'Payment gateway integrations', 'Enterprise system integration', 'HL7 and healthcare integrations',
      'Real-time messaging and event-driven systems', 'Kafka-based streaming architectures',
      'API security and access management', 'Integration middleware and automation',
    ] }],
  },
  {
    slug: 'security-quality',
    icon: 'shield',
    title: 'Cybersecurity & Quality Engineering',
    short: 'Secure, reliable and production-ready technology through modern security and quality engineering practices.',
    headline: 'Secure by Design. Reliable by Engineering.',
    intro: 'We help businesses build secure, reliable and production-ready technology through modern security and quality engineering practices.',
    groups: [{ title: 'Our Capabilities', items: [
      'Application security assessments', 'Secure software architecture', 'Identity and access management',
      'Authentication and authorization', 'Multi-factor authentication', 'Automated testing frameworks',
      'Performance and load testing', 'API testing', 'Security testing and vulnerability assessment',
      'Code quality and static analysis', 'CI/CD security integration', 'Reliability and resilience engineering',
    ] }],
  },
  {
    slug: 'consulting',
    icon: 'compass',
    title: 'Technology Consulting & Managed Engineering',
    short: 'Technology strategy, informed architectural decisions and accelerated engineering initiatives.',
    headline: 'The Right Technology. The Right Direction.',
    intro: 'We work with businesses to define technology strategies, make informed architectural decisions and accelerate engineering initiatives.',
    groups: [{ title: 'Our Capabilities', items: [
      'Technology strategy and consulting', 'Solution architecture and technical design', 'Digital transformation consulting',
      'Cloud readiness assessments', 'Technology audits', 'Technical due diligence', 'Engineering team augmentation',
      'Dedicated development teams', 'Product roadmap planning', 'Application support and maintenance',
      'Technology modernization', 'Ongoing engineering partnerships',
    ] }],
  },
];
