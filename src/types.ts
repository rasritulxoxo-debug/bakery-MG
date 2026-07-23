export type TabType = 'dashboard' | 'inventory' | 'recipes' | 'sales' | 'users';

export type UserRole = 'admin' | 'staff';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  photoURL?: string;
  createdAt?: string;
}

export interface IngredientItem {
  id: string;
  name: string;
  brandOrNote?: string;
  remainingAmount: number;
  unit: string; // kg, pcs, g
  pricePerUnit: number; // THB
  subUnitLabel: string; // e.g., "฿0.035 / g"
  status: 'low' | 'available' | 'out_of_stock';
  icon: string;
}

export interface RecentSale {
  id: string;
  itemName: string;
  category: string;
  time: string;
  quantityStr: string;
  amount: number;
  profit: number;
  icon: string;
}

export interface RecipeIngredient {
  id: string;
  name: string;
  quantity: string;
  costPerUnitStr: string;
  totalCost: number;
}

export interface RecipeOverhead {
  id: string;
  name: string;
  note: string;
  cost: number;
  icon: string;
}

export interface CategoryReportItem {
  id: string;
  categoryName: string;
  itemCount: number;
  marginPercent: number;
  totalSales: number;
  sharePercent: number;
  icon: string;
  products: { name: string; sales: number; unitsSold: number }[];
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'alert' | 'info' | 'success';
}
