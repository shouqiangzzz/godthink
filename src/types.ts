export interface Dimension {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  tradition: string;
  iconName: string;
  summary: string;
  deepDive: string[];
  keyQuote: {
    text: string;
    author: string;
    source?: string;
  };
  keyConcepts: {
    term: string;
    definition: string;
  }[];
  metaphor: string;
}

export interface ThinkerQuote {
  id: string;
  author: string;
  era: string;
  tradition: 'Scientific' | 'Philosophical' | 'Mystical' | 'Mathematical' | 'Eastern Wisdom';
  quote: string;
  source: string;
  commentary: string;
  tags: string[];
}

export interface ThoughtExperiment {
  id: string;
  title: string;
  authorOrTradition: string;
  premise: string;
  steps: {
    label: string;
    description: string;
    inquiryPrompt: string;
  }[];
  paradoxResolution: string;
}

export interface JournalEntry {
  id: string;
  timestamp: number;
  prompt: string;
  text: string;
  tags: string[];
}
