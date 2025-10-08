export interface Category {
  id: string;
  name: string;
  subcategories: Subcategory[];
}

export interface Subcategory {
  id: string;
  name: string;
  amount: number;
}

export interface CreditCard {
  id: string;
  name: string;
  bank: string;
  minSpend: number;
  bonusCapType: 'category' | 'card' | 'none';
  bonusCap?: number;
  cashbackRates: CashbackRate[];
  logoUrl?: string;
  sharedCaps?: Record<string, number>;
  // Determines what happens when spending exceeds the bonus cap
  // 'base' - continue to award base cashback rate
  // 'none' - award nothing above the cap
  aboveCapBehavior?: 'base' | 'none';
}

export interface CashbackRate {
  categoryId: string;
  subcategoryId?: string;
  rate: number;
  bonusCap?: number;
  minSpend?: number;
  sharedCapGroup?: string;
}

export interface CashbackResult {
  cardId: string;
  cardName: string;
  bank: string;
  totalCashback: number;
  totalSpend: number;
  effectiveRate: number;
  categoryBreakdown: CategoryBreakdown[];
  minSpendMet: boolean;
  logoUrl?: string;
}

export interface CategoryBreakdown {
  categoryId: string;
  categoryName: string;
  spend: number;
  cashback: number;
  rate: number;
  subcategories?: SubcategoryBreakdown[];
  sharedCapGroup?: string;
}

export interface SubcategoryBreakdown {
  subcategoryId: string;
  subcategoryName: string;
  spend: number;
  cashback: number;
  rate: number;
}
