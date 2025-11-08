
import React, { useState } from 'react';
import { getComplexAnalysis } from '../services/geminiService';
import Spinner from './Spinner';
import { ChatMessage } from '../types';
import { BrainIcon } from './icons';

const ComplexAnalyzer: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [history, setHistory] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setError('');
    const userMessage: ChatMessage = { role: 'user', text: prompt };
    setHistory(prev => [...prev, userMessage]);
    setPrompt('');

    try {
      const result = await getComplexAnalysis(prompt);
      const modelMessage: ChatMessage = { role: 'model', text: result };
      setHistory(prev => [...prev, modelMessage]);
    } catch (err) {
      setError('Failed to get analysis. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-h-[75vh]">
      <div className="flex items-center gap-3 mb-4">
        <BrainIcon/>
        <h2 className="text-2xl font-bold text-dark-text-primary">Complex Analysis (Thinking Mode)</h2>
      </div>
      <p className="text-sm text-dark-text-secondary mb-4">Ask complex financial or market-related questions. Gemini Pro will use its maximum thinking budget to provide a detailed, in-depth analysis.</p>

      <div className="flex-grow overflow-y-auto bg-dark-bg p-4 rounded-lg mb-4 space-y-4">
        {history.length === 0 && <p className="text-center text-dark-text-secondary">Analysis will appear here...</p>}
        {history.map((msg, index) => (
          <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xl p-3 rounded-lg ${msg.role === 'user' ? 'bg-brand-primary text-white' : 'bg-dark-card text-dark-text-secondary'}`}>
              <p className="whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && <div className="flex justify-start"><div className="p-3 rounded-lg bg-dark-card"><Spinner/></div></div>}
        {error && <p className="text-red-500">{error}</p>}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-4">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., Analyze the long-term impact of halving events on BTC price..."
          className="flex-grow bg-dark-card border border-dark-card focus:border-brand-primary focus:ring-brand-primary rounded-lg p-3 text-dark-text-primary placeholder-dark-text-secondary transition-colors"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={!prompt.trim() || isLoading}
          className="bg-brand-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-brand-secondary disabled:bg-gray-500 transition-colors"
        >
          Analyze
        </button>
      </form>
    </div>
  );
};

export default ComplexAnalyzer;
