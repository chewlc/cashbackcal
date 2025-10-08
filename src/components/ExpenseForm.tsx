import React, { useState } from 'react';
import { Category } from '../types';
import { ChevronDown, ChevronUp, DollarSign } from 'lucide-react';

interface ExpenseFormProps {
  categories: Category[];
  onCategoriesChange: (categories: Category[]) => void;
  onCalculate: () => void;
}

const ExpenseForm: React.FC<ExpenseFormProps> = ({ categories, onCategoriesChange, onCalculate }) => {
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});
  const [searchTerm, setSearchTerm] = useState('');

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  const handleAmountChange = (categoryId: string, subcategoryId: string, amount: number) => {
    const updatedCategories = categories.map(category => {
      if (category.id === categoryId) {
        return {
          ...category,
          subcategories: category.subcategories.map(subcategory => {
            if (subcategory.id === subcategoryId) {
              return { ...subcategory, amount };
            }
            return subcategory;
          })
        };
      }
      return category;
    });
    
    onCategoriesChange(updatedCategories);
  };

  const filteredCategories = categories.filter(category => {
    if (!searchTerm) return true;
    
    const categoryMatch = category.name.toLowerCase().includes(searchTerm.toLowerCase());
    const subcategoryMatch = category.subcategories.some(
      subcategory => subcategory.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    return categoryMatch || subcategoryMatch;
  });

  const getTotalSpend = () => {
    return categories.reduce((total, category) => {
      return total + category.subcategories.reduce((catTotal, subcat) => catTotal + subcat.amount, 0);
    }, 0);
  };

  return (
    <div className="glass p-6 rounded-xl mb-8 animate-fadeIn">
      <h2 className="text-xl font-semibold mb-4">Enter Your Monthly Expenses</h2>
      
      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search categories or subcategories..."
            className="glass-input w-full p-3 pl-10 rounded-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="absolute left-3 top-3 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
        </div>
      </div>
      
      <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
        {filteredCategories.map(category => (
          <div key={category.id} className="glass-card rounded-lg overflow-hidden">
            <div 
              className="flex justify-between items-center p-4 cursor-pointer"
              onClick={() => toggleCategory(category.id)}
            >
              <h3 className="font-medium">{category.name}</h3>
              <div className="flex items-center">
                {expandedCategories[category.id] ? (
                  <ChevronUp size={20} className="text-gray-400" />
                ) : (
                  <ChevronDown size={20} className="text-gray-400" />
                )}
              </div>
            </div>
            
            {expandedCategories[category.id] && (
              <div className="p-4 pt-0 space-y-3">
                {category.subcategories.map(subcategory => (
                  <div key={subcategory.id} className="flex items-center justify-between">
                    <label className="text-gray-600 text-sm">{subcategory.name}</label>
                    <div className="relative">
                      <DollarSign size={16} className="absolute left-3 top-3 text-gray-400" />
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        className="glass-input pl-9 p-2 w-32 rounded-lg text-right"
                        value={subcategory.amount || ''}
                        onChange={(e) => handleAmountChange(
                          category.id, 
                          subcategory.id, 
                          parseFloat(e.target.value) || 0
                        )}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-6 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <span className="text-gray-500">Total Monthly Spend:</span> 
          <span className="ml-2 font-bold text-xl">${getTotalSpend().toFixed(2)}</span>
        </div>
        
        <button 
          className="glass-button px-6 py-3 rounded-lg text-white font-medium hover:shadow-lg transition-all"
          onClick={onCalculate}
        >
          Calculate Cashback
        </button>
      </div>
    </div>
  );
};

export default ExpenseForm;
