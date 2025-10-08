import React from 'react';
import { CreditCard } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="glass p-6 rounded-xl mb-8 animate-fadeIn">
      <div className="flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center mb-4 md:mb-0">
          <div className="p-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 mr-4">
            <CreditCard size={28} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">
              Singapore Credit Card <span className="gradient-text">Cashback Calculator</span>
            </h1>
            <p className="text-gray-500 mt-1">
              Find the best cashback card for your spending habits
            </p>
          </div>
        </div>
        <div className="glass-card p-3 rounded-lg text-gray-600 text-sm">
          <p>Compare <span className="font-semibold text-gray-800">30+ cards</span> from <span className="font-semibold text-gray-800">10+ banks</span></p>
        </div>
      </div>
    </header>
  );
};

export default Header;
