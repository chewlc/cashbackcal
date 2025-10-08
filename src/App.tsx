import React, { useState } from 'react';
import Header from './components/Header';
import ExpenseForm from './components/ExpenseForm';
import ResultsTable from './components/ResultsTable';
import { categories as initialCategories } from './data/categories';
import { creditCards } from './data/creditCards';
import { calculateCashback } from './utils/cashbackCalculator';
import { Category, CashbackResult } from './types';

const App: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [results, setResults] = useState<CashbackResult[]>([]);

  const handleCategoriesChange = (updatedCategories: Category[]) => {
    setCategories(updatedCategories);
  };

  const handleCalculate = () => {
    const calculatedResults = calculateCashback(creditCards, categories);
    setResults(calculatedResults);
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto py-8 px-4">
        <Header />
        <ExpenseForm 
          categories={categories} 
          onCategoriesChange={handleCategoriesChange}
          onCalculate={handleCalculate}
        />
        <ResultsTable results={results} />
      </div>
    </div>
  );
};

export default App;
