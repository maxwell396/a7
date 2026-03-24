import { CaseStudy, Service, AuditQuestion } from './types';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'luxe-retail',
    client: 'Aethelgard',
    title: 'Scaling Luxury in a Saturated Market',
    category: 'Growth Strategy',
    problem: 'A heritage luxury brand struggling to translate its physical prestige into digital revenue without diluting brand equity.',
    strategy: 'Shifted focus from broad reach to high-intent "silent luxury" audiences. Implemented a content-first funnel that prioritized storytelling over discounts.',
    execution: 'Redesigned the entire digital experience. Launched targeted paid media campaigns on premium networks. Developed an exclusive CRM track for high-net-worth individuals.',
    results: '240% increase in online revenue within 6 months. 45% improvement in customer lifetime value. Zero brand dilution.',
    lessons: 'In luxury, friction is often a feature, not a bug. High-intent audiences value exclusivity over convenience.',
    metrics: [
      { label: 'Revenue Growth', value: '+240%' },
      { label: 'CLV Increase', value: '45%' },
      { label: 'ROAS', value: '8.4x' }
    ],
    image: 'https://picsum.photos/seed/luxury/1200/800'
  },
  {
    id: 'fintech-scale',
    client: 'Novex',
    title: 'The Path to 1M Users',
    category: 'Paid Media',
    problem: 'A fintech startup with a great product but high customer acquisition costs (CAC) that threatened scalability.',
    strategy: 'Aggressive multi-channel testing phase followed by a shift to "educational arbitrage"—using content to lower intent costs before conversion.',
    execution: 'Deployed a full-funnel Meta and Google Ads strategy. Built custom landing pages for 12 distinct user personas. Automated lead nurturing via email.',
    results: 'CAC reduced by 62%. Monthly active users grew from 50k to 1.2M in 14 months.',
    lessons: 'Scalability is found in the margins. Small optimizations in the middle of the funnel yield the largest top-line results.',
    metrics: [
      { label: 'CAC Reduction', value: '-62%' },
      { label: 'User Growth', value: '24x' },
      { label: 'Retention', value: '+18%' }
    ],
    image: 'https://picsum.photos/seed/fintech/1200/800'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'growth-strat',
    title: 'Growth Strategy',
    category: 'Growth Strategy',
    problem: 'Directionless marketing spend and plateauing revenue.',
    solution: 'A data-backed roadmap that aligns your brand with high-intent market opportunities.',
    outcome: 'A clear, executable plan that prioritizes high-ROI channels and sustainable scaling.'
  },
  {
    id: 'paid-media',
    title: 'Paid Media',
    category: 'Paid Media',
    problem: 'Inefficient ad spend and low-quality lead generation.',
    solution: 'Precision-targeted campaigns across Meta, Google, and LinkedIn focused on bottom-line profit.',
    outcome: 'Lower CAC, higher ROAS, and a predictable engine for new customer acquisition.'
  },
  {
    id: 'cro',
    title: 'Conversion Optimization',
    category: 'Conversion Optimization',
    problem: 'High traffic but low conversion rates.',
    solution: 'Scientific A/B testing and UX refinement to turn more visitors into customers.',
    outcome: 'Increased revenue from existing traffic without increasing ad spend.'
  }
];

export const AUDIT_QUESTIONS: AuditQuestion[] = [
  {
    id: 1,
    text: "How would you describe your current brand presence?",
    options: [
      { text: "Strong brand, but it's not converting into sales.", score: 3, type: "brand" },
      { text: "We have sales, but our brand feels generic or dated.", score: 1, type: "conversion" },
      { text: "Both our brand and our sales are struggling.", score: 0, type: "both" },
      { text: "We are market leaders in both brand and performance.", score: 5, type: "none" }
    ]
  },
  {
    id: 2,
    text: "What is your primary marketing bottleneck?",
    options: [
      { text: "Not enough traffic to our site.", score: 1, type: "traffic" },
      { text: "Plenty of traffic, but they don't buy.", score: 3, type: "conversion" },
      { text: "We can't track what's actually working.", score: 2, type: "data" },
      { text: "Our cost per acquisition is too high to scale.", score: 4, type: "efficiency" }
    ]
  }
];
