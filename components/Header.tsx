
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6 text-center bg-dark-surface shadow-md">
      <h1 className="text-3xl md:text-4xl font-bold text-brand-primary tracking-wide">
        Gemini Crypto Analyst Suite
      </h1>
      <p className="text-md text-dark-text-secondary mt-1">
        AI-Powered Market Insights
      </p>
    </header>
  );
};

export default Header;
