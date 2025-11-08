
import React from 'react';

interface TabButtonProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const TabButton: React.FC<TabButtonProps> = ({ icon, label, isActive, onClick }) => {
  const baseClasses = "flex flex-col sm:flex-row items-center justify-center w-full p-3 rounded-lg text-sm font-medium transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-brand-primary";
  const activeClasses = "bg-brand-primary text-white shadow-lg";
  const inactiveClasses = "bg-dark-card text-dark-text-secondary hover:bg-dark-card/70 hover:text-dark-text-primary";

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
    >
      <span className="mb-1 sm:mb-0 sm:mr-2">{icon}</span>
      {label}
    </button>
  );
};

export default TabButton;
