import { Category } from '../types';

export const categories: Category[] = [
  {
    id: 'dining',
    name: 'Dining',
    subcategories: [
      { id: 'dining-physical', name: 'Restaurant, Fast Food', amount: 0 },
			{ id: 'bars-drinks', name: 'Bars & Drinking Places', amount: 0 },
      { id: 'dining-delivery', name: 'Food Delivery', amount: 0 },
      { id: 'grabfood', name: 'GrabFood', amount: 0 },
      { id: 'foodpanda', name: 'foodpanda', amount: 0 },
      { id: 'food-delivery-any', name: 'Food Delivery - Any - Not Specific', amount: 0 }
    ]
  },
  {
    id: 'grocery',
    name: 'Grocery',
    subcategories: [
      { id: 'fairprice', name: 'FairPrice', amount: 0 },
      { id: 'cold-storage', name: 'Cold Storage', amount: 0 },
      { id: 'giant', name: 'Giant', amount: 0 },
      { id: 'don-don-donki', name: 'Don Don Donki', amount: 0 },
      { id: 'sheng-siong', name: 'Sheng Siong', amount: 0 },
      { id: 'redmart', name: 'Redmart', amount: 0 },
      { id: 'grocery-any', name: 'Grocery - Any Supermarket - Not Specific', amount: 0 }
    ]
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy',
    subcategories: [
      { id: 'guardian', name: 'Guardian', amount: 0 },
      { id: 'watsons', name: 'Watsons', amount: 0 },
      { id: 'pharmacy-any', name: 'Pharmacy - Any - Not Specific', amount: 0 }
    ]
  },
  {
    id: 'transport',
    name: 'Transport',
    subcategories: [
      { id: 'simplygo', name: 'SimplyGo (Public Transport)', amount: 0 },
      { id: 'grabride', name: 'GrabRide', amount: 0 },
      { id: 'gojek', name: 'Gojek', amount: 0 },
      { id: 'transport-any', name: 'Transport - Any Ride Hailing - Not Specific', amount: 0 }
    ]
  },
  {
    id: 'petrol',
    name: 'Petrol',
    subcategories: [
      { id: 'shell', name: 'Shell', amount: 0 },
      { id: 'spc', name: 'SPC', amount: 0 },
      { id: 'ev-charging', name: 'EV Charging', amount: 0 },
      { id: 'petrol-any', name: 'Petrol - Any - Not Specific', amount: 0 }
    ]
  },
  {
    id: 'telco',
    name: 'Telco',
    subcategories: [
      { id: 'm1', name: 'M1 Shop / Bill', amount: 0 },
      { id: 'singtel', name: 'Singtel / Gomo', amount: 0 },
      { id: 'telco-any', name: 'Telco - Any - Not Specific', amount: 0 }
    ]
  },
  {
    id: 'online-shopping',
    name: 'Online Shopping',
    subcategories: [
      { id: 'shopee', name: 'Shopee', amount: 0 },
      { id: 'lazada', name: 'Lazada', amount: 0 },
      { id: 'redmart', name: 'Redmart', amount: 0 },
			{ id: 'online-fashion', name: 'Clothing, Electronic, Department', amount: 0 },
      { id: 'online-excl-travel', name: 'Online (Excl Travel) - Not Specific', amount: 0 }
    ]
  },
  {
    id: 'in-person-shopping',
    name: 'In Person Shopping',
    subcategories: [
      { id: 'shopping-physical', name: 'Clothes, Accessories, Department Stores', amount: 0 },
			{ id: 'sports', name: 'Sports', amount: 0 },
			{ id: 'yamaha', name: 'Yamaha', amount: 0 },
			{ id: 'yamaha', name: 'Popular', amount: 0 },
      { id: 'pet-care', name: 'Pet Care', amount: 0 },
      { id: 'pet-shops', name: 'Pet Shops & Veterinary Services', amount: 0 },
			{ id: 'best-denki', name: 'Best Denki', amount: 0 },
			{ id: 'welcia-bhg', name: 'Welcia-BHG', amount: 0 }
    ]
  },
  {
    id: 'lifestyle',
    name: 'Life Style',
    subcategories: [
      { id: 'beauty-wellness', name: 'Beauty and Wellness', amount: 0 },
      { id: 'gym', name: 'Gym', amount: 0 },
      { id: 'cinemas', name: 'Cinemas', amount: 0 },
      { id: 'luxury-goods', name: 'Luxury Goods', amount: 0 },
      { id: 'ticketing', name: 'Ticketing - Theatres', amount: 0 },
      { id: 'country-clubs', name: 'Country clubs and memberships / sports club / gold courses', amount: 0 }
    ]
  },
  {
    id: 'subscription',
    name: 'Subscription',
    subcategories: [
      { id: 'streaming-digital', name: 'Streaming subscription - Digital Books / Movies / Music', amount: 0 },
      { id: 'streaming-tv', name: 'Streaming subscription - TV & Radio', amount: 0 }
    ]
  },
  {
    id: 'travel',
    name: 'Travel',
    subcategories: [
      { id: 'airlines', name: 'Airlines', amount: 0 },
      { id: 'tour-agencies', name: 'Tour Agencies', amount: 0 },
      { id: 'accommodation', name: 'Accommodation', amount: 0 },
      { id: 'cruise', name: 'Cruise', amount: 0 }
    ]
  },
  {
    id: 'utilities',
    name: 'Utilities',
    subcategories: [
      { id: 'singapore-power', name: 'Singapore Power', amount: 0 },
      { id: 'utilities-any', name: 'Utilities - Any - Not Specific', amount: 0 }
    ]
  },
  {
    id: 'attractions',
    name: 'Attractions Entrance Tickets',
    subcategories: [
      { id: 'mandai', name: 'Mandai Wildlife Group', amount: 0 },
      { id: 'other-attractions', name: 'Other attractions, exhibits, aquariums and amusement parks', amount: 0 }
    ]
  },
  {
    id: 'foreign-currency',
    name: 'Foreign Currency Spend',
    subcategories: [
      { id: 'myr', name: 'MYR', amount: 0 },
      { id: 'idr', name: 'IDR', amount: 0 },
      { id: 'other-currencies', name: 'Other currencies', amount: 0 }
    ]
  },
  {
    id: 'general',
    name: 'General Spend',
    subcategories: [
      { id: 'general-spend', name: 'All Other Spending', amount: 0 }
    ]
  }
];
