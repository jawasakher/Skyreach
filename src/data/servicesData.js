import assets from '../assets/assets'

const servicesData = [
  {
    slug: 'seo-optimization',
    title: 'SEO Optimization',
    description: 'Boost visibility and rank higher on search engines.',
    icon: assets.ads_icon,
    color: 'bg-sky-100 text-sky-600',
    category: 'Organic Growth',
    duration: '8-12 Weeks',
    outcome: 'Sustainable traffic growth with intent-driven visibility.',
    challenge:
      'The website had weak technical structure, low keyword relevance, and minimal authority signals.',
    strategy: [
      'Technical SEO audit with priority-based fix roadmap.',
      'Search-intent keyword clustering and content architecture mapping.',
      'On-page optimization with schema, internal links, and SERP-focused metadata.'
    ],
    deliverables: [
      'Technical SEO report and implementation checklist.',
      'Keyword map across commercial and informational funnels.',
      'Content briefs and on-page optimization templates.'
    ],
    results: [
      { label: 'Organic Sessions', value: '+146%' },
      { label: 'Top-10 Keywords', value: '+91' },
      { label: 'Crawl Errors', value: '-78%' },
      { label: 'Lead Quality', value: '+39%' }
    ]
  },
  {
    slug: 'performance-marketing',
    title: 'Performance Marketing',
    description: 'Turn ad spend into measurable growth and ROI.',
    icon: assets.social_icon,
    color: 'bg-cyan-100 text-cyan-600',
    category: 'Paid Acquisition',
    duration: 'Always-On',
    outcome: 'Predictable pipeline through data-backed media buying.',
    challenge:
      'Campaign spend was fragmented across channels with weak attribution and inconsistent profitability.',
    strategy: [
      'Funnel-first media structure with creative mapped to audience intent.',
      'A/B testing framework for hooks, offers, and landing experiences.',
      'Budget allocation model based on blended CAC and marginal return curves.'
    ],
    deliverables: [
      'Acquisition dashboard with weekly performance snapshots.',
      'Creative testing matrix and performance library.',
      'Optimization playbook for scale and efficiency balance.'
    ],
    results: [
      { label: 'ROAS', value: '5.8x' },
      { label: 'CAC', value: '-34%' },
      { label: 'Qualified Leads', value: '+172%' },
      { label: 'Revenue Lift', value: '+219%' }
    ]
  },
  {
    slug: 'branding-identity',
    title: 'Branding and Identity',
    description: 'Craft a brand that leaves a lasting impression.',
    icon: assets.content_icon,
    color: 'bg-amber-100 text-amber-600',
    category: 'Brand Strategy',
    duration: '6-10 Weeks',
    outcome: 'Clear, memorable positioning that aligns market perception with business value.',
    challenge:
      'The brand lacked clear differentiation, cohesive visuals, and message consistency across touchpoints.',
    strategy: [
      'Brand discovery workshops with audience and competitor analysis.',
      'Positioning framework with voice, personality, and narrative system.',
      'Visual identity system for scalable, consistent execution.'
    ],
    deliverables: [
      'Brand strategy document and messaging matrix.',
      'Logo suite, color system, and typography hierarchy.',
      'Brand guideline kit for web, social, and marketing collateral.'
    ],
    results: [
      { label: 'Brand Recall', value: '+57%' },
      { label: 'Engagement Rate', value: '+83%' },
      { label: 'Conversion Confidence', value: '+46%' },
      { label: 'Sales Cycle', value: '-21%' }
    ]
  },
  {
    slug: 'web-design-development',
    title: 'Web Design and Development',
    description: 'Design websites that convert visitors into customers.',
    icon: assets.marketing_icon,
    color: 'bg-emerald-100 text-emerald-600',
    category: 'Digital Experience',
    duration: '5-9 Weeks',
    outcome: 'High-converting web experience optimized for clarity, speed, and trust.',
    challenge:
      'The previous site suffered from weak UX hierarchy, slow performance, and low conversion flow clarity.',
    strategy: [
      'Journey-first information architecture and UX wireframing.',
      'Conversion-centric UI system with persuasive content blocks.',
      'Performance optimization for Core Web Vitals and mobile-first delivery.'
    ],
    deliverables: [
      'UX wireframes and full UI design kit.',
      'Responsive production-ready frontend implementation.',
      'Analytics events and conversion tracking plan.'
    ],
    results: [
      { label: 'Conversion Rate', value: '+64%' },
      { label: 'Bounce Rate', value: '-38%' },
      { label: 'Page Speed', value: '+52%' },
      { label: 'Qualified Inquiries', value: '+97%' }
    ]
  }
]

export default servicesData
