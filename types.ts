
export enum Tab {
  TokenAnalyzer = 'TOKEN_ANALYZER',
  BitcoinReporter = 'BITCOIN_REPORTER',
  ComplexAnalysis = 'COMPLEX_ANALYSIS',
  QuickChat = 'QUICK_CHAT',
}

export interface BitcoinReport {
  id: number;
  price: string;
  analysis: string;
  imageUrl: string;
  timestamp: string;
}

export interface ChatMessage {
    role: 'user' | 'model';
    text: string;
}
