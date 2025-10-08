import React from 'react';
import { Github, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="glass p-6 rounded-xl mt-8 animate-fadeIn">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p className="text-white/80 text-sm">
            © {new Date().getFullYear()} Singapore Credit Card Cashback Calculator
          </p>
          <p className="text-white/60 text-xs mt-1">
            Disclaimer: Rates and information may change. Always verify with the bank.
          </p>
        </div>
        
        <div className="flex space-x-4">
          <a href="#" className="text-white/70 hover:text-white transition-colors">
            <Github size={20} />
          </a>
          <a href="#" className="text-white/70 hover:text-white transition-colors">
            <Twitter size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
