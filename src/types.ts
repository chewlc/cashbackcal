export interface CashbackRate {
  categoryId: string;
  subcategoryId?: string;
  rate: number;
  bonusCap?: number;
  sharedCapGroup?: string; // Added for shared caps
}

export interface CreditCard {
  id: string;
  name: string;
  bank: string;
  minSpend: number;
  bonusCapType: 'category' | 'card' | 'none';
  bonusCap?: number; // Only for card-level caps
  cashbackRates: CashbackRate[];
  logoUrl: string;
  sharedCaps?: { // Added for shared caps
    [key: string]: number; // key is the shared cap group id, value is the cap amount
  };
}

export interface Subcategory {
  id: string;
  name: string;
  amount: number;
}

export interface Category {
  id: string;
  name: string;
  subcategories: Subcategory[];
}

export interface SubcategoryBreakdown {
  subcategoryId: string;
  subcategoryName: string;
  spend: number;
  cashback: number;
  rate: number;
}

export interface CategoryBreakdown {
  categoryId: string;
  categoryName: string;
  spend: number;
  cashback: number;
  rate: number;
  subcategories: SubcategoryBreakdown[];
  sharedCapGroup?: string; // Added for shared caps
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
  logoUrl: string;
}
