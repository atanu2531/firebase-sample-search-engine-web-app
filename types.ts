export interface SearchResult {
  query: string;
  answer: string;
  sources: Source[];
  relatedQuestions: string[];
  timestamp: number;
}

export interface Source {
  title: string;
  url: string;
  domain: string;
}

export interface SearchState {
  status: 'idle' | 'loading' | 'success' | 'error';
  data: SearchResult | null;
  error: string | null;
}

export interface HistoryItem {
  id: string;
  query: string;
  timestamp: number;
}

// Google GenAI Specific Types needed for internal mapping
export interface GroundingChunk {
  web?: {
    uri?: string;
    title?: string;
  };
}