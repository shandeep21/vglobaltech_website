export interface CaseGroup {
  title?: string;
  items: string[];
}

export interface CaseStudy {
  slug: string;
  client: string;
  name: string;
  industry: string;
  location: string;
  locationLabel?: string; // defaults to 'Location'
  icon: string;
  headline: string;
  summary: string[];
  highlights: CaseGroup[];
  featuredCustomer?: string;
  deployments?: string[];
  // Per-market client logos shown in the side panel (replaces the plain location text).
  marketClients?: { market: string; clients: { name: string; logo?: string }[]; more?: number }[];
  impactLabel: string;
  impact: string;
  metric?: { value: string; label: string };
  link?: { label: string; href: string };
}

export const cases: CaseStudy[] = [
  {
    slug: 'walmart',
    client: 'Walmart',
    name: 'Daily Deals & Retail Technology',
    industry: 'Retail & E-commerce',
    location: 'USA',
    icon: 'cart',
    headline: 'Engineering Large-Scale Retail Experiences.',
    summary: ["Contributed to Walmart's large-scale retail and e-commerce ecosystem, focusing on the Daily Deals experience, promotional workflows and scalable backend systems."],
    highlights: [{ items: [
      'Daily Deals platform enhancements and automation.',
      'Automated promotional and deal management workflows.',
      'Improved deal discovery and shopping experiences.',
      'Scalable backend services supporting high-volume retail operations.',
      'Large-scale product and promotional data processing.',
      'Cross-market deployment support across the US, Canada and Mexico.',
    ] }],
    impactLabel: 'Business Impact',
    impact: 'Delivered automation improvements contributing to a 42% increase in weekly conversion for the Daily Deals initiative.',
    metric: { value: '42%', label: 'increase in weekly conversion' },
    link: { label: 'Explore Walmart Daily Deals', href: 'https://www.walmart.com/browse/daily-deals/c2hlbGZfaWQ6NTIyOTQzNAieie' },
  },
  {
    slug: 'duneolas',
    client: 'Duneolas',
    name: 'Healthcare Practice Management Platform',
    industry: 'Healthcare Technology',
    location: 'Ireland',
    icon: 'heart',
    headline: 'Connecting Healthcare Operations Through Technology.',
    summary: ['Engineering a comprehensive healthcare practice management ecosystem designed to streamline GP operations, clinical workflows and patient engagement.'],
    highlights: [
      { title: 'Appointment Management', items: [
        'Intelligent appointment scheduling and calendar management.', 'Appointment types, availability and booking workflows.',
        'Online patient booking and practice-specific booking links.', 'Appointment reminders and automated notifications.',
        'Multi-user scheduling and staff calendars.',
      ] },
      { title: 'Electronic Medical Records & Clinical Management', items: [
        'Centralized patient records and clinical history.', 'Medication and prescription management.',
        'Repeat prescription and refill workflows.', 'Clinical reports and patient documentation.',
        'Drug database integration and medication migration.', 'Patient information management.',
      ] },
      { title: 'Internal Live Chat & Communication', items: [
        'Real-time internal messaging.', 'Group-based communication.', 'Live conversations between practice staff.',
        'Session-aware communication and notifications.', 'Improved collaboration across clinical teams.',
      ] },
      { title: 'Task & Workflow Management', items: [
        'Quick tasks and reusable task templates.', 'Automated task creation and assignment.', 'Device investigation workflows.',
        'Task tracking and operational oversight.', 'Staff-based task organization.',
      ] },
      { title: 'Healthcare Integrations & Automation', items: [
        'HL7 healthcare data exchange.', 'Integration with external clinical systems.', 'Automated email and SMS notifications.',
        'Configurable event-driven communication.', 'Billing, invoicing and payment workflows.',
        'Automated patient communication and reminders.',
      ] },
    ],
    impactLabel: 'Business Value',
    impact: 'A unified digital environment that reduces administrative overhead, improves clinical coordination and enables more efficient GP practice operations.',
    link: { label: 'Visit Duneolas', href: 'https://www.duneolas.com/' },
  },
  {
    slug: 'hse',
    client: 'HSE Ireland',
    name: 'National Healthcare Data Intelligence',
    industry: 'Public Healthcare & Data Analytics',
    location: 'Ireland',
    icon: 'chart',
    headline: 'Turning Healthcare Data Into National Intelligence.',
    summary: ['A data intelligence initiative focused on consolidating weekly GP-level information into a centralized analytical ecosystem, enabling a broader view of healthcare activity across Ireland.'],
    highlights: [{ items: [
      'Aggregation of weekly data from GP practices.', 'Centralized data processing and transformation.',
      'National-level healthcare reporting and dashboard statistics.', 'Interactive data visualization and analytical breakdowns.',
      'Geographic and operational data segmentation.', 'Identification of unusual patterns and statistical anomalies.',
      'Breakout detection for emerging trends and abnormal activity.', 'Data-driven insights to support healthcare monitoring and decision-making.',
      'Automated reporting and recurring data processing workflows.',
    ] }],
    impactLabel: 'Business Value',
    impact: 'Transforming fragmented healthcare data into structured national-level insights to support monitoring, trend identification and informed decision-making.',
    link: { label: 'Visit HSE Ireland', href: 'https://www.hse.ie/' },
  },
  {
    slug: 'bot-bureau',
    client: 'Bot Bureau',
    name: 'AI-Powered Voice Automation',
    industry: 'Artificial Intelligence & Conversational Technology',
    location: 'Ireland',
    icon: 'phone',
    headline: 'Intelligent Conversations. Automated Business Operations.',
    summary: [
      'An AI-powered phone assistant platform designed to help businesses manage incoming calls, automate customer interactions and capture business opportunities around the clock.',
      'The platform acts as an intelligent virtual receptionist, handling customer enquiries, appointment bookings and call workflows through natural voice conversations.',
    ],
    highlights: [{ items: [
      '24/7 AI-powered inbound call answering.', 'Natural conversational voice interactions.', 'Intelligent customer enquiry handling.',
      'Automated appointment scheduling.', 'Calendar integrations with Google, Outlook and Apple.',
      'Customizable AI conversation scenarios and workflows.', 'Automated message taking and enquiry capture.',
      'Intelligent call routing and transfer to human representatives.', 'Automated SMS notifications and follow-up links.',
      'Call summaries, transcripts and action tracking.', 'Customer sentiment analysis and lead scoring.',
      'Business knowledge integration using websites and uploaded documents.', 'API-based third-party system integrations.',
      'Multi-language conversational capabilities.',
    ] }],
    impactLabel: 'Business Value',
    impact: 'Helping businesses reduce missed calls, automate routine customer interactions and capture more business opportunities through intelligent voice automation.',
    metric: { value: '24/7', label: 'AI call answering' },
    link: { label: 'Visit Bot Bureau', href: 'https://www.botbureau.ie/' },
  },
  {
    slug: 'allstreak',
    client: 'AllStreak',
    name: 'AI-Powered Conversational Commerce',
    industry: 'AI SaaS · Conversational Commerce · Chatbot',
    location: 'In-house product',
    locationLabel: 'Type',
    icon: 'chat',
    headline: 'Your Catalogue That Talks.',
    summary: [
      'AllStreak helps businesses turn conversations into sales through an intelligent, interactive digital storefront.',
      'A conversational commerce platform that combines product discovery, automated customer responses and order management in one simple experience.',
    ],
    highlights: [
      { title: 'AI-Powered Customer Conversations', items: [
        'AI-assisted conversational customer support.', 'Intelligent responses using seller-approved saved answers.',
        'Automated answers to frequently asked customer questions.', 'Seller-controlled knowledge and responses.',
        'Unanswered or uncertain questions routed back to sellers.',
      ] },
      { title: 'Interactive Digital Catalogue', items: [
        'Product catalogues within chat.', 'Product descriptions, images and videos.',
        'Live product pricing and stock visibility.', 'Easy product discovery and browsing.',
        'Shareable digital storefront links.',
      ] },
      { title: 'Shopping & Order Management', items: [
        'Shopping cart and streamlined checkout.', 'Delivery details and delivery slot selection.',
        'UPI payments and cash-on-delivery support.', 'Real-time order status and tracking.',
        'Customer and sales management.', 'Order notifications and seller dashboard.',
      ] },
    ],
    impactLabel: 'What Makes It Different',
    impact: 'Sellers answer a question once and reuse that answer for future customers. New or uncertain questions can be routed back to the seller rather than allowing the AI to invent answers.',
    link: { label: 'Explore AllStreak', href: 'https://allstreak.com/' },
  },
  {
    slug: 'retail-pos',
    client: 'Retail Businesses',
    name: 'POS & Business Management Deployments',
    industry: 'Retail & E-commerce',
    location: 'India & UAE',
    locationLabel: 'Markets',
    icon: 'receipt',
    headline: 'Powering Everyday Retail Operations.',
    summary: [
      'Our retail technology solution supports businesses with integrated point-of-sale, billing, inventory and accounting capabilities.',
      'Designed for retail businesses operating across different markets, the platform combines daily operational efficiency with regional tax compliance.',
    ],
    highlights: [{ items: [
      'Integrated retail POS and billing.', 'Product and inventory management.', 'Barcode-based billing workflows.',
      'Sales and invoice management.', 'Customer and supplier management.', 'Accounting and financial operations.',
      'GST-compliant invoicing.', 'Business reporting and analytics.', 'Cloud and mobile access.',
    ] }],
    deployments: ['Tamil Nadu, India', 'Odisha, India', 'United Arab Emirates'],
    marketClients: [
      { market: 'India', more: 6, clients: [
        { name: 'Alshaya' },
        { name: 'Nesto Hypermarket' },
      ] },
      { market: 'UAE', more: 3, clients: [
        { name: 'Majid Al Futtaim', logo: '/clients/majid-al-futtaim.png' },
        { name: 'Choithrams', logo: '/clients/choithrams.png' },
        { name: 'Union Coop', logo: '/clients/union-coop.svg' },
      ] },
    ],
    impactLabel: 'Business Value',
    impact: 'Simplifying retail operations through a unified billing and business management platform designed for regional business requirements.',
  },
];

// Short labels for the homepage "featured engagements" strip.
export const engagements = [
  { client: 'Walmart', area: 'Enterprise Retail & E-commerce', slug: 'walmart' },
  { client: 'Duneolas', area: 'Healthcare Technology', slug: 'duneolas' },
  { client: 'HSE Ireland', area: 'Healthcare Data Intelligence', slug: 'hse' },
  { client: 'Bot Bureau', area: 'AI-Powered Voice Automation', slug: 'bot-bureau' },
  { client: 'Retail Businesses', area: 'POS & Business Management Solutions', slug: 'retail-pos' },
];

// Scrolling client-logo strip on the homepage. Logo files live in public/clients/.
// Clients without a `logo` show their name as text until a logo file is added.
export const clientLogos: { name: string; logo?: string }[] = [
  { name: 'Walmart', logo: '/clients/walmart.svg' },
  { name: 'Duneolas' },
  { name: 'HSE Ireland', logo: '/clients/hse-ireland.svg' },
  { name: 'Bot Bureau', logo: '/clients/bot-bureau.svg' },
  { name: 'Majid Al Futtaim', logo: '/clients/majid-al-futtaim.png' },
  { name: 'Alshaya' },
  { name: 'Nesto Hypermarket' },
  { name: 'Choithrams', logo: '/clients/choithrams.png' },
  { name: 'Union Coop', logo: '/clients/union-coop.svg' },
];
