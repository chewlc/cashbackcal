import React, { useState } from 'react';
import { CashbackResult } from '../types';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';

interface ResultsTableProps {
  results: CashbackResult[];
}

const ResultsTable: React.FC<ResultsTableProps> = ({ results }) => {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});

  const toggleCard = (cardId: string) => {
    setExpandedCards(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  const toggleCategory = (cardId: string, categoryId: string) => {
    const key = `${cardId}-${categoryId}`;
    setExpandedCategories(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  if (results.length === 0) {
    return (
      <div className="glass p-6 rounded-xl text-center">
        <p>Enter your expenses and click "Calculate Cashback" to see results.</p>
      </div>
    );
  }

  return (
    <div className="glass p-6 rounded-xl mb-8 animate-fadeIn">
      <h2 className="text-xl font-semibold mb-6">Best Cashback Cards for Your Spending</h2>
      
      <div className="space-y-6">
        {results.map((result, index) => (
          <div 
            key={result.cardId} 
            className={`glass-card rounded-lg overflow-hidden ${index === 0 ? 'border-2 border-indigo-500' : ''}`}
          >
            <div className="p-4 flex flex-col md:flex-row justify-between items-start md:items-center">
              <div className="flex items-center mb-3 md:mb-0">
                {index === 0 && (
                  <div className="bg-indigo-500 text-white text-xs font-bold px-2 py-1 rounded mr-3">
                    BEST
                  </div>
                )}
                <div className="flex items-center">
                  {result.logoUrl && (
                    <img 
                      src={result.logoUrl} 
                      alt={result.cardName} 
                      className="w-10 h-10 object-cover rounded-full mr-3"
                    />
                  )}
                  <div>
                    <h3 className="font-semibold">{result.cardName}</h3>
                    <p className="text-gray-500 text-sm">{result.bank}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-2 md:space-y-0 md:space-x-6">
                <div className="text-center">
                  <p className="text-gray-500 text-xs">Monthly Cashback</p>
                  <p className="font-bold text-lg">${result.totalCashback.toFixed(2)}</p>
                </div>
                
                <div className="text-center">
                  <p className="text-gray-500 text-xs">Effective Rate</p>
                  <p className="font-bold text-lg">{(result.effectiveRate * 100).toFixed(2)}%</p>
                </div>
                
                <button 
                  className="glass-button px-3 py-1 rounded-lg text-white text-sm flex items-center"
                  onClick={() => toggleCard(result.cardId)}
                >
                  {expandedCards[result.cardId] ? 'Hide Details' : 'Show Details'}
                  {expandedCards[result.cardId] ? (
                    <ChevronUp size={16} className="ml-1" />
                  ) : (
                    <ChevronDown size={16} className="ml-1" />
                  )}
                </button>
              </div>
            </div>
            
            {!result.minSpendMet && (
              <div className="bg-amber-500/20 p-3 border-t border-amber-500/30">
                <div className="flex items-center text-amber-700 text-sm">
                  <Info size={16} className="mr-2" />
                  <p>Minimum spend requirement of ${result.minSpendMet ? 0 : result.totalSpend} not met. Cashback calculated at base rate.</p>
                </div>
              </div>
            )}
            
            {expandedCards[result.cardId] && (
              <div className="p-4 border-t border-gray-200">
                <h4 className="text-gray-700 font-medium mb-3">Cashback Breakdown</h4>
                
                <div className="space-y-3">
                  {result.categoryBreakdown
                    .filter(category => category.spend > 0)
                    .sort((a, b) => b.cashback - a.cashback)
                    .map(category => (
                    <div key={category.categoryId} className="glass-card rounded-lg overflow-hidden">
                      <div 
                        className="flex justify-between items-center p-3 cursor-pointer"
                        onClick={() => toggleCategory(result.cardId, category.categoryId)}
                      >
                        <div className="flex items-center">
                          <h5 className="text-gray-700 text-sm">{category.categoryName}</h5>
                          <span className="ml-2 text-gray-500 text-xs">(${category.spend.toFixed(2)})</span>
                          {category.sharedCapGroup && (
                            <span className="ml-2 text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">
                              Shared Cap
                            </span>
                          )}
                        </div>
                        
                        <div className="flex items-center">
                          <span className="font-medium mr-3">${category.cashback.toFixed(2)}</span>
                          <span className="text-gray-500 text-xs mr-3">{(category.rate * 100).toFixed(1)}%</span>
                          {category.subcategories && category.subcategories.length > 0 && (
                            expandedCategories[`${result.cardId}-${category.categoryId}`] ? (
                              <ChevronUp size={16} className="text-gray-400" />
                            ) : (
                              <ChevronDown size={16} className="text-gray-400" />
                            )
                          )}
                        </div>
                      </div>
                      
                      {expandedCategories[`${result.cardId}-${category.categoryId}`] && category.subcategories && (
                        <div className="p-3 pt-0 space-y-2">
                          {category.subcategories
                            .filter(subcat => subcat.spend > 0)
                            .map(subcat => (
                            <div key={subcat.subcategoryId} className="flex justify-between items-center pl-4 text-xs">
                              <div className="flex items-center">
                                <span className="text-gray-600">{subcat.subcategoryName}</span>
                                <span className="ml-2 text-gray-500">(${subcat.spend.toFixed(2)})</span>
                              </div>
                              
                              <div className="flex items-center">
                                <span className="text-gray-700 font-medium mr-3">${subcat.cashback.toFixed(2)}</span>
                                <span className="text-gray-500">{(subcat.rate * 100).toFixed(1)}%</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResultsTable;
