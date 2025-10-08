import { CreditCard, Category, CashbackResult, CategoryBreakdown } from '../types';

export const calculateCashback = (cards: CreditCard[], categories: Category[]): CashbackResult[] => {
  const results: CashbackResult[] = [];

  // Calculate total spend across all categories
  const totalSpend = categories.reduce((total, category) => {
    return total + category.subcategories.reduce((catTotal, subcat) => catTotal + subcat.amount, 0);
  }, 0);

  // Calculate cashback for each card
  cards.forEach(card => {
    const categoryBreakdowns: CategoryBreakdown[] = [];
    let totalCashback = 0;
    let minSpendMet = totalSpend >= card.minSpend;
    
    // Track shared cap groups and their accumulated cashback
    const sharedCapGroups: Record<string, number> = {};
    
    // Initialize shared cap groups
    if (card.sharedCaps) {
      Object.keys(card.sharedCaps).forEach(group => {
        sharedCapGroups[group] = 0;
      });
    }

    // Process each category
    categories.forEach(category => {
      const categorySpend = category.subcategories.reduce((total, subcat) => total + subcat.amount, 0);
      
      if (categorySpend === 0) return; // Skip categories with no spend
      
      let categoryCashback = 0;
      let categoryRate = 0;
      let categorySharedCapGroup: string | undefined;
      const subcategoryBreakdowns = [];

      // Process each subcategory
      category.subcategories.forEach(subcategory => {
        if (subcategory.amount === 0) return; // Skip subcategories with no spend
        
        // Find the most specific cashback rate for this subcategory
        let rate = card.cashbackRates.find(r => 
          r.categoryId === category.id && r.subcategoryId === subcategory.id
        );
        
        // If no specific subcategory rate, find category rate
        if (!rate) {
          rate = card.cashbackRates.find(r => 
            r.categoryId === category.id && !r.subcategoryId
          );
        }
        
        // If no category rate, use general rate
        if (!rate) {
          rate = card.cashbackRates.find(r => r.categoryId === 'general');
        }
        
        if (!rate) return; // No applicable rate found
        
        // Track shared cap group if applicable
        if (rate.sharedCapGroup) {
          categorySharedCapGroup = rate.sharedCapGroup;
        }
        
        // Calculate cashback for this subcategory
        let subcategoryCashback = subcategory.amount * rate.rate;
        
        // Apply min spend requirement
        if (card.minSpend > 0 && !minSpendMet) {
          // If min spend not met, only apply base rate
          const baseRate = card.cashbackRates.find(r => r.categoryId === 'general');
          if (baseRate) {
            subcategoryCashback = subcategory.amount * baseRate.rate;
          } else {
            subcategoryCashback = 0;
          }
        }
        
        // Track subcategory breakdown
        subcategoryBreakdowns.push({
          subcategoryId: subcategory.id,
          subcategoryName: subcategory.name,
          spend: subcategory.amount,
          cashback: subcategoryCashback,
          rate: rate.rate
        });
        
        categoryCashback += subcategoryCashback;
        categoryRate = rate.rate;
        
        // Track shared cap group cashback
        if (rate.sharedCapGroup && card.sharedCaps) {
          sharedCapGroups[rate.sharedCapGroup] = (sharedCapGroups[rate.sharedCapGroup] || 0) + subcategoryCashback;
        }
      });
      
      // Apply category bonus cap if applicable
      if (card.bonusCapType === 'category') {
        // If this category is part of a shared cap group
        if (categorySharedCapGroup && card.sharedCaps) {
          // Don't apply individual category cap here, it will be handled later
        } else {
          // Apply individual category cap
          const categoryRate = card.cashbackRates.find(r => r.categoryId === category.id && !r.subcategoryId);
          if (categoryRate && categoryRate.bonusCap && categoryCashback > categoryRate.bonusCap) {
            const excessSpend = categoryCashback - categoryRate.bonusCap;
            categoryCashback = categoryRate.bonusCap;
            
            // Apply base rate to excess spend if the card's behavior is 'base'
            if (card.aboveCapBehavior === 'base') {
              const baseRate = card.cashbackRates.find(r => r.categoryId === 'general');
              if (baseRate) {
                // Calculate how much spend is in excess
                const totalCategoryRate = categoryRate.rate;
                const excessSpendAmount = excessSpend / totalCategoryRate;
                
                // Apply base rate to excess spend
                const baseCashback = excessSpendAmount * baseRate.rate;
                categoryCashback += baseCashback;
                
                // Update subcategory breakdowns proportionally
                const totalSubcategorySpend = subcategoryBreakdowns.reduce((sum, s) => sum + s.spend, 0);
                subcategoryBreakdowns.forEach(subcat => {
                  const proportion = subcat.spend / totalSubcategorySpend;
                  subcat.cashback = (categoryRate.bonusCap * proportion) + (baseCashback * proportion);
                });
              }
            }
          }
        }
      }
      
      // Add to total cashback
      totalCashback += categoryCashback;
      
      // Add category breakdown
      categoryBreakdowns.push({
        categoryId: category.id,
        categoryName: category.name,
        spend: categorySpend,
        cashback: categoryCashback,
        rate: categoryRate,
        subcategories: subcategoryBreakdowns,
        sharedCapGroup: categorySharedCapGroup
      });
    });
    
    // Apply shared caps
    if (card.sharedCaps) {
      Object.entries(card.sharedCaps).forEach(([group, cap]) => {
        if (sharedCapGroups[group] > cap) {
          // Calculate how much to reduce
          const reduction = sharedCapGroups[group] - cap;
          
          // If the card awards base cashback above cap
          if (card.aboveCapBehavior === 'base') {
            const baseRate = card.cashbackRates.find(r => r.categoryId === 'general');
            if (baseRate) {
              // Find affected categories
              const affectedCategories = categoryBreakdowns.filter(cat => cat.sharedCapGroup === group);
              const totalAffectedSpend = affectedCategories.reduce((sum, cat) => sum + cat.spend, 0);
              
              // Calculate excess spend amount
              const avgRate = affectedCategories.reduce((sum, cat) => sum + (cat.rate * cat.spend), 0) / totalAffectedSpend;
              const excessSpendAmount = reduction / avgRate;
              
              // Calculate base cashback for excess spend
              const baseCashback = excessSpendAmount * baseRate.rate;
              
              // Reduce total cashback by the difference between bonus and base rates
              totalCashback = totalCashback - reduction + baseCashback;
              
              // Adjust category breakdowns proportionally
              affectedCategories.forEach(category => {
                const proportion = category.spend / totalAffectedSpend;
                const categoryReduction = reduction * proportion;
                const categoryBaseCashback = baseCashback * proportion;
                category.cashback = category.cashback - categoryReduction + categoryBaseCashback;
                
                // Also adjust subcategory breakdowns if they exist
                if (category.subcategories) {
                  const totalSubcategorySpend = category.subcategories.reduce((sum, s) => sum + s.spend, 0);
                  category.subcategories.forEach(subcat => {
                    const subcatProportion = subcat.spend / totalSubcategorySpend;
                    const subcatReduction = categoryReduction * subcatProportion;
                    const subcatBaseCashback = categoryBaseCashback * subcatProportion;
                    subcat.cashback = subcat.cashback - subcatReduction + subcatBaseCashback;
                  });
                }
              });
            } else {
              // No base rate found, just reduce the cashback
              totalCashback -= reduction;
              
              // Adjust category breakdowns proportionally
              categoryBreakdowns.forEach(category => {
                if (category.sharedCapGroup === group) {
                  const proportion = category.cashback / sharedCapGroups[group];
                  const categoryReduction = reduction * proportion;
                  category.cashback -= categoryReduction;
                  
                  // Also adjust subcategory breakdowns if they exist
                  if (category.subcategories) {
                    const totalSubcategoryCashback = category.subcategories.reduce((sum, s) => sum + s.cashback, 0);
                    category.subcategories.forEach(subcat => {
                      const subcatProportion = subcat.cashback / totalSubcategoryCashback;
                      const subcatReduction = categoryReduction * subcatProportion;
                      subcat.cashback -= subcatReduction;
                    });
                  }
                }
              });
            }
          } else {
            // Card doesn't award anything above cap
            totalCashback -= reduction;
            
            // Adjust category breakdowns proportionally
            categoryBreakdowns.forEach(category => {
              if (category.sharedCapGroup === group) {
                const proportion = category.cashback / sharedCapGroups[group];
                const categoryReduction = reduction * proportion;
                category.cashback -= categoryReduction;
                
                // Also adjust subcategory breakdowns if they exist
                if (category.subcategories) {
                  const totalSubcategoryCashback = category.subcategories.reduce((sum, s) => sum + s.cashback, 0);
                  if (totalSubcategoryCashback > 0) {
                    category.subcategories.forEach(subcat => {
                      const subcatProportion = subcat.cashback / totalSubcategoryCashback;
                      const subcatReduction = categoryReduction * subcatProportion;
                      subcat.cashback -= subcatReduction;
                    });
                  }
                }
              }
            });
          }
        }
      });
    }
    
    // Apply card-level bonus cap if applicable
    if (card.bonusCapType === 'card' && card.bonusCap && totalCashback > card.bonusCap) {
      const excessCashback = totalCashback - card.bonusCap;
      totalCashback = card.bonusCap;
      
      // If the card awards base cashback above cap
      if (card.aboveCapBehavior === 'base') {
        const baseRate = card.cashbackRates.find(r => r.categoryId === 'general');
        if (baseRate) {
          // Calculate how much spend is in excess
          // Find the average bonus rate across all categories
          const totalBonusSpend = categoryBreakdowns.reduce((sum, cat) => sum + cat.spend, 0);
          const avgBonusRate = totalBonusSpend > 0 ? excessCashback / totalBonusSpend : 0;
          
          // Calculate excess spend amount
          const excessSpendAmount = avgBonusRate > 0 ? excessCashback / avgBonusRate : 0;
          
          // Apply base rate to excess spend
          const baseCashback = excessSpendAmount * baseRate.rate;
          totalCashback += baseCashback;
          
          // Adjust category breakdowns proportionally
          const totalSpend = categoryBreakdowns.reduce((sum, cat) => sum + cat.spend, 0);
          if (totalSpend > 0) {
            categoryBreakdowns.forEach(category => {
              const proportion = category.spend / totalSpend;
              const originalCashback = category.cashback;
              category.cashback = (card.bonusCap * proportion) + (baseCashback * proportion);
              
              // Also adjust subcategory breakdowns if they exist
              if (category.subcategories) {
                const totalSubcategoryCashback = category.subcategories.reduce((sum, s) => sum + s.cashback, 0);
                if (totalSubcategoryCashback > 0) {
                  const adjustmentFactor = category.cashback / originalCashback;
                  category.subcategories.forEach(subcat => {
                    subcat.cashback *= adjustmentFactor;
                  });
                }
              }
            });
          }
        }
      }
    }
    
    // Calculate effective cashback rate
    const effectiveRate = totalSpend > 0 ? totalCashback / totalSpend : 0;
    
    // Add to results
    results.push({
      cardId: card.id,
      cardName: card.name,
      bank: card.bank,
      totalCashback,
      totalSpend,
      effectiveRate,
      categoryBreakdown: categoryBreakdowns,
      minSpendMet,
      logoUrl: card.logoUrl
    });
  });
  
  // Sort results by total cashback (highest first)
  return results.sort((a, b) => b.totalCashback - a.totalCashback);
};
