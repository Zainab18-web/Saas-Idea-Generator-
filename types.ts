export enum DifficultyLevel {
  Easy = "Easy",
  Medium = "Medium",
  Hard = "Hard"
}

export enum MarketSize {
  Niche = "Niche",
  Growing = "Growing",
  Massive = "Massive"
}

export interface SaaSMetrics {
  developmentCost: number; // 1-10 scale
  marketingEffort: number; // 1-10 scale
  monthlyRecurringRevenuePotential: number; // 1-10 scale
}

export interface SaaSIdea {
  id: string;
  title: string;
  tagline: string;
  description: string;
  targetAudience: string;
  whiteLabelStrategy: string;
  keyFeatures: string[];
  techStackRecommendation: string[];
  metrics: SaaSMetrics;
  marketSize: MarketSize;
  difficulty: DifficultyLevel;
}