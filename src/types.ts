export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: string;
  problem: string;
  strategy: string;
  execution: string;
  results: string;
  lessons: string;
  metrics: { label: string; value: string }[];
  image: string;
}

export interface Service {
  id: string;
  title: string;
  category: 'Growth Strategy' | 'Paid Media' | 'Conversion Optimization' | 'Content Systems' | 'Email / CRM';
  problem: string;
  solution: string;
  outcome: string;
}

export interface AuditQuestion {
  id: number;
  text: string;
  options: { text: string; score: number; type: string }[];
}

export interface AuditResult {
  title: string;
  description: string;
  insight: string;
  nextSteps: string[];
}
