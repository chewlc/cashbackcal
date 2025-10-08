import React from 'react';
import { CreditCard } from '../types';
import { X } from 'lucide-react';

interface CardInfoModalProps {
  card: CreditCard | null;
  onClose: () => void;
}

const CardInfoModal: React.FC<CardInfoModalProps> = ({ card, onClose }) => {
  if (!card) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="glass rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-slideUp">
        <div className="flex justify-between items-center p-6 border-b border-white/10">
          <h2 className="text-xl font-semibold text-white">{card.name}</h2>
          <button 
            onClick={onClose}
            className="text-white/70 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6">
          <div className="mb-6">
            <h3 className="text-white/90 font-medium mb-2">Card Details</h3>
            <div className="glass-card p-4 rounded-lg">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-white/70 text-sm">Bank</p>
                  <p className="text-white">{card.bank}</p>
                </div>
                <div>
                  <p className="text-white/70 text-sm">Minimum Spend</p>
                  <p className="text-white">${card.minSpend.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-white/70 text-sm">Bonus Cap Type</p>
                  <p className="text-white capitalize">{card.bonusCapType}</p>
                </div>
                {card.bonusCap && (
                  <div>
                    <p className="text-white/70 text-sm">Bonus Cap</p>
                    <p className="text-white">${card.bonusCap.toFixed(2)}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-white/90 font-medium mb-2">Cashback Rates</h3>
            <div className="glass-card p-4 rounded-lg">
              <table className="w-full text-white">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left pb-2 text-white/80 font-medium">Category</th>
                    <th className="text-right pb-2 text-white/80 font-medium">Rate</th>
                    {card.bonusCapType === 'category' && (
                      <th className="text-right pb-2 text-white/80 font-medium">Cap</th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {card.cashbackRates.map((rate, index) => (
                    <tr key={index} className="border-b border-white/5 last:border-0">
                      <td className="py-2 text-white/90">
                        {rate.categoryId === 'general' ? 'General Spend' : 
                          rate.subcategoryId ? `${rate.categoryId} (${rate.subcategoryId})` : rate.categoryId}
                      </td>
                      <td className="py-2 text-right text-white/90">{(rate.rate * 100).toFixed(2)}%</td>
                      {card.bonusCapType === 'category' && (
                        <td className="py-2 text-right text-white/90">
                          {rate.bonusCap ? `$${rate.bonusCap.toFixed(2)}` : '-'}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardInfoModal;
