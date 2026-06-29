export interface MenuItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: "all" | "populer" | "murmer" | "sehat" | "minuman" | "snack";
  tagText: string;
  tagBg: string; // Tailwind class e.g. "bg-blue-600/10 text-blue-600"
  description: string;
  rating?: number;
  estimatedTime?: number; // in minutes
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  note?: string;
}

export type OrderStatus = "pending" | "preparing" | "ready" | "completed" | "cancelled";

export interface Order {
  id: string;
  items: CartItem[];
  totalPrice: number;
  paymentMethod: string;
  status: OrderStatus;
  createdAt: string;
  orderNumber: string;
  etaMinutes: number;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  phone: string;
  canteenPref: string;
  balance: number;
}

export type ActiveTab = "explore" | "search" | "orders" | "profile";
