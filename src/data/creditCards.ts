import { CreditCard } from '../types';

export const creditCards: CreditCard[] = [
  // Bonus cap at category level
  {
    id: 'boc-family',
    name: 'BOC Family Card',
    bank: 'Bank of China',
    minSpend: 800,
    bonusCapType: 'category',
    aboveCapBehavior: 'none',
    sharedCaps: {
      'dining-movies': 25,
      'boc-fam-club': 25,
      'grocery-online-others': 25
    },
    cashbackRates: [
      { categoryId: 'dining', rate: 0.10, sharedCapGroup: 'dining-movies' },
      { categoryId: 'lifestyle', subcategoryId: 'cinemas', rate: 0.10, sharedCapGroup: 'dining-movies' },
      { categoryId: 'pharmacy', subcategoryId: 'watsons', rate: 0.05, sharedCapGroup: 'boc-fam-club' },
      { categoryId: 'pharmacy', subcategoryId: 'unity', rate: 0.05, sharedCapGroup: 'boc-fam-club' },
      { categoryId: 'in-person-shopping', subcategoryId: 'best-denki', rate: 0.05, sharedCapGroup: 'boc-fam-club' },
      { categoryId: 'in-person-shopping', subcategoryId: 'popular', rate: 0.05, sharedCapGroup: 'boc-fam-club' },
      { categoryId: 'in-person-shopping', subcategoryId: 'welcia-bhg', rate: 0.05, sharedCapGroup: 'boc-fam-club' },
      { categoryId: 'transport', subcategoryId: 'simplygo', rate: 0.03, bonusCap: 25 },
      { categoryId: 'grocery', rate: 0.03, sharedCapGroup: 'grocery-online-others' },
      { categoryId: 'online-shopping', rate: 0.03, sharedCapGroup: 'grocery-online-others' },
      { categoryId: 'general', rate: 0.003 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'citi-m1',
    name: 'Citi M1 Card',
    bank: 'Citibank',
    minSpend: 600,
    bonusCapType: 'category',
    aboveCapBehavior: 'base',
		sharedCaps: {
			'subs-shows': 60
		},
    cashbackRates: [
      { categoryId: 'telco', subcategoryId: 'm1', rate: 0.03 },
      { categoryId: 'subscription', rate: 0.05, sharedCapGroup: 'subs-shows' },
      { categoryId: 'lifestyle', subcategoryId: 'cinemas', rate: 0.05, sharedCapGroup: 'subs-shows' },
			{ categoryId: 'lifestyle', subcategoryId: 'ticketing', rate: 0.05, sharedCapGroup: 'subs-shows' },
      { categoryId: 'general', rate: 0.003 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'cimb-visa-signature',
    name: 'CIMB Visa Signature',
    bank: 'CIMB',
    minSpend: 800,
    bonusCapType: 'category',
    aboveCapBehavior: 'base',
		sharedCaps: {
			'pet': 60
		},
    cashbackRates: [
      { categoryId: 'lifestyle', subcategoryId: 'beauty-wellness', rate: 0.10, bonusCap: 20 },
      { categoryId: 'online-shopping', subcategoryId: 'online-fashion', rate: 0.10, bonusCap: 20 },
      { categoryId: 'grocery', rate: 0.10, bonusCap: 20 },
			{ categoryId: 'lifestyle', subcategoryId: 'pet-care', rate: 0.10, sharedCapGroup: 'pet' },
			{ categoryId: 'lifestyle', subcategoryId: 'pet-shops', rate: 0.10, sharedCapGroup: 'pet' },
			{ categoryId: 'travel', subcategoryId: 'cruise', rate: 0.10, bonusCap: 20 },
      { categoryId: 'general', rate: 0.002 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'maybank-family-friends',
    name: 'Maybank Family & Friends',
    bank: 'Maybank',
    minSpend: 800,
    bonusCapType: 'category',
    aboveCapBehavior: 'base', //checked
    sharedCaps: {
      'transport-petrol': 25,
			'retail-pets': 25,
			'data-streaming': 25,
			'entertainment': 25,
			'sports': 25,
			'foreign-curr': 25
    },
    cashbackRates: [
      { categoryId: 'grocery', rate: 0.08, bonusCap: 25 },
      { categoryId: 'transport', subcategoryId: 'simplygo', rate: 0.08, sharedCapGroup: 'transport-petrol' },
      { categoryId: 'transport', subcategoryId: 'grabride', rate: 0.08, sharedCapGroup: 'transport-petrol' },
      { categoryId: 'transport', subcategoryId: 'gojek', rate: 0.08, sharedCapGroup: 'transport-petrol' },
			{ categoryId: 'transport', subcategoryId: 'transport-any', rate: 0.08, sharedCapGroup: 'transport-petrol' },
      { categoryId: 'petrol', subcategoryId: 'shell', rate: 0.08, sharedCapGroup: 'transport-petrol' },
      { categoryId: 'petrol', subcategoryId: 'spc', rate: 0.08, sharedCapGroup: 'transport-petrol' },
      { categoryId: 'petrol', subcategoryId: 'ev-charging', rate: 0.08, sharedCapGroup: 'transport-petrol' },
      { categoryId: 'dining', rate: 0.08, bonusCap: 25 },
			{ categoryId: 'shopping-physical', rate: 0.08, bonusCap: 'retail-pets' },
			{ categoryId: 'subscription', subcategoryId: 'pet-care', rate: 0.08, bonusCap: 'retail-pets' },
			{ categoryId: 'in-person-shopping', subcategoryId: 'pet-shops', rate: 0.08, bonusCap: 'retail-pets' },
			{ categoryId: 'in-person-shopping', subcategoryId: 'popular', rate: 0.08, sharedCapGroup: 'retail-pets' },
			{ categoryId: 'in-person-shopping', subcategoryId: 'yamaha', rate: 0.08, sharedCapGroup: 'retail-pets' },
			{ categoryId: 'subscription', subcategoryId: 'streaming-digital', rate: 0.08, sharedCapGroup: 'data-streaming' },
			{ categoryId: 'subscription', subcategoryId: 'streaming-tv', rate: 0.08, sharedCapGroup: 'data-streaming' },
			{ categoryId: 'telco', rate: 0.08, sharedCapGroup: 'data-streaming' },
			{ categoryId: 'online-shopping', rate: 0.08, cap: 25 },
			{ categoryId: 'lifestyle', subcategoryId: 'cinemas', rate: 0.08, sharedCapGroup: 'entertainment' },
			{ categoryId: 'lifestyle', subcategoryId: 'ticketing', rate: 0.08, sharedCapGroup: 'entertainment' },
			{ categoryId: 'dining', subcategoryId: 'bars-drinking', rate: 0.08, sharedCapGroup: 'entertainment' },
      { categoryId: 'pharmacy', rate: 0.08, bonusCap: 25 },
			{ categoryId: 'in-person-shopping', subcategoryId: 'sports', rate: 0.08, sharedCapGroup: 'sports' },
			{ categoryId: 'lifestyle', subcategoryId: 'country-clubs', rate: 0.08, sharedCapGroup: 'sports' },
			{ categoryId: 'lifestyle', subcategoryId: 'beauty-wellness', rate: 0.08, bonusCap: 25 },
			{ categoryId: 'foreign-currency', subcategoryId: 'myr', rate: 0.08, sharedCapGroup: 'foreign-curr' },
			{ categoryId: 'foreign-currency', subcategoryId: 'idr', rate: 0.08, sharedCapGroup: 'foreign-curr' },
      { categoryId: 'general', rate: 0.003 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'uob-evol',
    name: 'UOB EVOL',
    bank: 'UOB',
    minSpend: 600,
    bonusCapType: 'category',
    aboveCapBehavior: 'none', //checked
    sharedCaps: {
      'lifestyle-digital': 25,
			'online-contactless': 30
    },
    cashbackRates: [
			{ categoryId: 'foreign-currency', rate: 0.01, bonusCap: 20},
      { categoryId: 'online-shopping', rate: 0.1, sharedCapGroup: 'online-contactless' },
      { categoryId: 'in-person-shopping', rate: 0.1, sharedCapGroup: 'online-contactless' },
      { categoryId: 'lifestyle', subcategoryId: 'gym', rate: 0.1, sharedCapGroup: 'lifestyle-digital' },
      { categoryId: 'telco', rate: 0.1, sharedCapGroup: 'lifestyle-digital' },
      { categoryId: 'subscription', subcategoryId: 'streaming-digital', rate: 0.1, sharedCapGroup: 'lifestyle-digital' },
      { categoryId: 'subscription', subcategoryId: 'streaming-tv', rate: 0.1, sharedCapGroup: 'lifestyle-digital' },
      { categoryId: 'general', rate: 0.003 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'lazada-uob',
    name: 'Lazada-UOB',
    bank: 'UOB',
    minSpend: 500,
    bonusCapType: 'category',
    aboveCapBehavior: 'none', //checked
		sharedCaps: {
      'laz-redmart': 20,
			'online-contactless': 30
    },
    cashbackRates: [
      { categoryId: 'online-shopping', subcategoryId: 'lazada', rate: 0.2, bonusCap: 20 },
			{ categoryId: 'grocery', subcategoryId: 'redmart', rate: 0.06, bonusCap: 20 },
      { categoryId: 'dining', subcategoryId: 'dining-physical', rate: 0.05, sharedCapGroup: 'dine-entertain-transport' },
			{ categoryId: 'dining', subcategoryId: 'bars-drinks', rate: 0.05, sharedCapGroup: 'dine-entertain-transport' },
			{ categoryId: 'lifestyle', subcategoryId: 'cinemas', rate: 0.05, sharedCapGroup: 'dine-entertain-transport' },
			{ categoryId: 'lifestyle', subcategoryId: 'ticketing', rate: 0.05, sharedCapGroup: 'dine-entertain-transport' },
			{ categoryId: 'attractions', rate: 0.05, sharedCapGroup: 'dine-entertain-transport' },
      { categoryId: 'transport', rate: 0.05, sharedCapGroup: 'dine-entertain-transport' },
      { categoryId: 'general', rate: 0.003, bonusCap: 25 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'dbs-live-fresh',
    name: 'DBS Live Fresh',
    bank: 'DBS',
    minSpend: 800,
    bonusCapType: 'category',
    aboveCapBehavior: 'base', //checked
		sharedCaps: {
      'shopping': 50
    },
    cashbackRates: [
      { categoryId: 'online-shopping', rate: 0.06, sharedCapGroup: 'shopping' },
			{ categoryId: 'in-person-shopping', subcategoryId: 'shopping-physical',  rate: 0.06, sharedCapGroup: 'shopping' },
			{ categoryId: 'lifestyle', subcategoryId: 'beauty-wellness',  rate: 0.06, sharedCapGroup: 'shopping' },
      { categoryId: 'transport', rate: 0.06, bonusCap: 20 },
			{ categoryId: 'foreign-currency', rate: 0.0325, bonusCap: 50 },
      { categoryId: 'general', rate: 0.003 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'posb-everyday',
    name: 'POSB Everyday',
    bank: 'POSB',
    minSpend: 800,
    bonusCapType: 'category',
    aboveCapBehavior: 'base',
		sharedCaps: {
      'diningCap': 20
    },
    cashbackRates: [
      { categoryId: 'grocery', subcategoryId: 'sheng-siong', rate: 0.05, bonusCap: 20 },
      { categoryId: 'petrol', subcategoryId: 'spc', rate: 0.06, bonusCap: 10000000 },
      { categoryId: 'dining', subcategoryId: 'dining-physical', rate: 0.05, sharedCapGroup: 'diningCap' },
			{ categoryId: 'dining', subcategoryId: 'food-delivery-any', rate: 0.1, sharedCapGroup: 'diningCap' },
			{ categoryId: 'online-shopping', rate: 0.05, bonusCap: 20 },
			{ categoryId: 'in-person-shopping', subcategoryId: 'popular', rate: 0.05, bonusCap: 20 },
      { categoryId: 'utilities', rate: 0.05, bonusCap: 30 },
      { categoryId: 'pharmacy', rate: 0.03, bonusCap: 30 },
      { categoryId: 'general', rate: 0.003 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'ocbc-frank',
    name: 'OCBC FRANK',
    bank: 'OCBC',
    minSpend: 600,
    bonusCapType: 'category',
    aboveCapBehavior: 'base',
    cashbackRates: [
      { categoryId: 'online-shopping', rate: 0.06, bonusCap: 25 },
      { categoryId: 'in-person-shopping', rate: 0.06, bonusCap: 25 },
      { categoryId: 'general', rate: 0.0033 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'dcs-flex-visa',
    name: 'DCS Flex Visa Platinum Card',
    bank: 'Diners Club',
    minSpend: 800,
    bonusCapType: 'category',
    aboveCapBehavior: 'base',
    cashbackRates: [
      { categoryId: 'dining', rate: 0.10, bonusCap: 30 },
      { categoryId: 'petrol', rate: 0.10, bonusCap: 30 },
      { categoryId: 'general', rate: 0.0033 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'dcs-donki',
    name: 'DCS Donki Card',
    bank: 'Diners Club',
    minSpend: 500,
    bonusCapType: 'category',
    aboveCapBehavior: 'base',
    cashbackRates: [
      { categoryId: 'grocery', subcategoryId: 'don-don-donki', rate: 0.10, bonusCap: 30 },
      { categoryId: 'dining', rate: 0.05, bonusCap: 30 },
      { categoryId: 'general', rate: 0.0033 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },

  // Bonus cap at card level
  {
    id: 'citi-cash-back',
    name: 'Citi Cash Back Card',
    bank: 'Citibank',
    minSpend: 800,
    bonusCapType: 'card',
    bonusCap: 80,
    aboveCapBehavior: 'base',
    cashbackRates: [
      { categoryId: 'dining', rate: 0.08 },
      { categoryId: 'grocery', rate: 0.08 },
      { categoryId: 'petrol', rate: 0.08 },
      { categoryId: 'general', rate: 0.0025 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'citi-smrt',
    name: 'Citi SMRT Card',
    bank: 'Citibank',
    minSpend: 500,
    bonusCapType: 'card',
    bonusCap: 50,
    aboveCapBehavior: 'base',
    cashbackRates: [
      { categoryId: 'grocery', rate: 0.05 },
      { categoryId: 'transport', subcategoryId: 'simplygo', rate: 0.05 },
      { categoryId: 'online-shopping', rate: 0.03 },
      { categoryId: 'general', rate: 0.0025 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'uob-one',
    name: 'UOB One',
    bank: 'UOB',
    minSpend: 2000,
    bonusCapType: 'card',
    bonusCap: 100,
    aboveCapBehavior: 'none',
    cashbackRates: [
      { categoryId: 'general', rate: 0.05 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'uob-unionpay',
    name: 'UOB UnionPay',
    bank: 'UOB',
    minSpend: 1000,
    bonusCapType: 'card',
    bonusCap: 50,
    aboveCapBehavior: 'none',
    cashbackRates: [
      { categoryId: 'dining', rate: 0.05 },
      { categoryId: 'grocery', rate: 0.05 },
      { categoryId: 'transport', rate: 0.05 },
      { categoryId: 'general', rate: 0.0033 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'maybank-platinum-visa',
    name: 'Maybank Platinum Visa Card',
    bank: 'Maybank',
    minSpend: 300,
    bonusCapType: 'card',
    bonusCap: 100,
    aboveCapBehavior: 'base',
    cashbackRates: [
      { categoryId: 'dining', rate: 0.03 },
      { categoryId: 'petrol', rate: 0.03 },
      { categoryId: 'grocery', rate: 0.03 },
      { categoryId: 'general', rate: 0.0033 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'dbs-yuu',
    name: 'DBS yuu',
    bank: 'DBS',
    minSpend: 800,
    bonusCapType: 'card',
    bonusCap: 40,
    aboveCapBehavior: 'base',
    cashbackRates: [
      { categoryId: 'dining', rate: 0.05 },
      { categoryId: 'grocery', rate: 0.05 },
      { categoryId: 'general', rate: 0.0033 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'ocbc-365',
    name: 'OCBC 365',
    bank: 'OCBC',
    minSpend: 800,
    bonusCapType: 'card',
    bonusCap: 80,
    aboveCapBehavior: 'base',
    cashbackRates: [
      { categoryId: 'dining', rate: 0.06 },
      { categoryId: 'grocery', rate: 0.03 },
      { categoryId: 'transport', rate: 0.03 },
      { categoryId: 'utilities', rate: 0.03 },
      { categoryId: 'online-shopping', rate: 0.03 },
      { categoryId: 'general', rate: 0.0033 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'hsbc-live-plus',
    name: 'HSBC Live+',
    bank: 'HSBC',
    minSpend: 500,
    bonusCapType: 'card',
    bonusCap: 70,
    aboveCapBehavior: 'base',
    cashbackRates: [
      { categoryId: 'dining', rate: 0.05 },
      { categoryId: 'grocery', rate: 0.05 },
      { categoryId: 'transport', rate: 0.05 },
      { categoryId: 'general', rate: 0.0033 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },

  // No bonus cap
  {
    id: 'citi-cash-back-plus',
    name: 'Citi Cash Back+ Card',
    bank: 'Citibank',
    minSpend: 0,
    bonusCapType: 'none',
    cashbackRates: [
      { categoryId: 'general', rate: 0.0165 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'cimb-world-mastercard',
    name: 'CIMB World Mastercard',
    bank: 'CIMB',
    minSpend: 0,
    bonusCapType: 'none',
    cashbackRates: [
      { categoryId: 'dining', rate: 0.02 },
      { categoryId: 'general', rate: 0.015 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'cimb-visa-infinite',
    name: 'CIMB Visa Infinite',
    bank: 'CIMB',
    minSpend: 0,
    bonusCapType: 'none',
    cashbackRates: [
      { categoryId: 'foreign-currency', rate: 0.02 },
      { categoryId: 'general', rate: 0.01 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'mari-credit-card',
    name: 'Mari Credit Card',
    bank: 'Maribank',
    minSpend: 0,
    bonusCapType: 'none',
    cashbackRates: [
      { categoryId: 'general', rate: 0.01 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'uob-absolute-cashback',
    name: 'UOB Absolute Cashback',
    bank: 'UOB',
    minSpend: 0,
    bonusCapType: 'none',
    cashbackRates: [
      { categoryId: 'general', rate: 0.0165 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'ocbc-infinity',
    name: 'OCBC Infinity',
    bank: 'OCBC',
    minSpend: 0,
    bonusCapType: 'none',
    cashbackRates: [
      { categoryId: 'general', rate: 0.0165 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'sc-simplycash',
    name: 'Standard Chartered SimplyCash',
    bank: 'Standard Chartered',
    minSpend: 0,
    bonusCapType: 'none',
    cashbackRates: [
      { categoryId: 'general', rate: 0.0165 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'amex-true-cashback',
    name: 'AMEX True Cashback',
    bank: 'American Express',
    minSpend: 0,
    bonusCapType: 'none',
    cashbackRates: [
      { categoryId: 'general', rate: 0.015 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'dcs-ultimate-platinum',
    name: 'DCS Ultimate Platinum Mastercard',
    bank: 'Diners Club',
    minSpend: 0,
    bonusCapType: 'none',
    cashbackRates: [
      { categoryId: 'general', rate: 0.01 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  },
  {
    id: 'dcs-cashback-diners',
    name: 'DCS Cashback Diners Card',
    bank: 'Diners Club',
    minSpend: 0,
    bonusCapType: 'none',
    cashbackRates: [
      { categoryId: 'general', rate: 0.01 }
    ],
    logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
  }
];
