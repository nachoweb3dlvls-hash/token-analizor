
import React, { useState, useCallback } from 'react';
import { Tab } from './types';
import Header from './components/Header';
import TabButton from './components/TabButton';
import TokenAnalyzer from './components/TokenAnalyzer';
import BitcoinReporter from './components/BitcoinReporter';
import ComplexAnalyzer from './components/ComplexAnalyzer';
import QuickChat from './components/QuickChat';
import { ChartIcon, BitcoinIcon, BrainIcon, FlashIcon } from './components/icons';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.TokenAnalyzer);

  const renderContent = useCallback(() => {
    switch (activeTab) {
      case Tab.TokenAnalyzer:
        return <TokenAnalyzer />;
      case Tab.BitcoinReporter:
        return <BitcoinReporter />;
      case Tab.ComplexAnalysis:
        return <ComplexAnalyzer />;
      case Tab.QuickChat:
        return <QuickChat />;
      default:
        return <TokenAnalyzer />;
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text-primary font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-6">
        <div className="mb-6 bg-dark-surface rounded-xl p-2 shadow-lg">
          <nav className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <TabButton
              icon={<ChartIcon />}
              label="Token Screener"
              isActive={activeTab === Tab.TokenAnalyzer}
              onClick={() => setActiveTab(Tab.TokenAnalyzer)}
            />
            <TabButton
              icon={<BitcoinIcon />}
              label="BTC Reporter"
              isActive={activeTab === Tab.BitcoinReporter}
              onClick={() => setActiveTab(Tab.BitcoinReporter)}
            />
            <TabButton
              icon={<BrainIcon />}
              label="Complex Analysis"
              isActive={activeTab === Tab.ComplexAnalysis}
              onClick={() => setActiveTab(Tab.ComplexAnalysis)}
            />
            <TabButton
              icon={<FlashIcon />}
              label="Quick Chat"
              isActive={activeTab === Tab.QuickChat}
              onClick={() => setActiveTab(Tab.QuickChat)}
            />
          </nav>
        </div>
        <div className="bg-dark-surface rounded-xl p-4 md:p-6 shadow-lg min-h-[60vh]">
          {renderContent()}
        </div>
      </main>
      <footer className="text-center py-4 text-dark-text-secondary text-sm">
        <p>Powered by Google Gemini. Not financial advice.</p>
      </footer>
    </div>
  );
};

export default App;
