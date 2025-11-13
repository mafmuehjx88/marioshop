
import type { Timestamp, FieldValue } from "firebase/firestore";

export interface UserProfile {
  uid: string;
  username: string;
  email: string;
  walletBalance: number;
  createdAt: Timestamp | FieldValue;
  isVip?: boolean;
}

export interface Game {
  id: string;
  name: string;
  image: string; // This is now a direct URL or base64
  bannerImage?: string; // Optional banner for the game page
  needsServerId?: boolean;
  needsUserIdentifier?: boolean;
  userIdentifierLabel?: string;
}

export interface Product {
  id: string;
  gameId: string;
  name: string;
  category: string;
  price: number;
  vipPrice?: number;
  image: string; // This is now a direct URL or base64 string
}

// Used for updating/creating product data in the data.ts file
export interface ProductUpdate {
    id: string;
    name?: string;
    category?: string;
    price?: number;
    vipPrice?: number;
    image?: string; // base64 string
    gameId?: string; // only for new products
}

export interface StaticImageUpdate {
    key: string;
    imageUrl: string; // base64 string
}


export interface Order {
    id: string;
    userId: string;
    username: string;
    gameId?: string;
    gameName?: string;
    gameUserName?: string; // For storing checked player name
    itemId?: string;
    itemName: string;
    price: number;
    gameUserId?: string;
    gameServerId?: string;
    paymentMethod?: string;
    status: 'Pending' | 'Completed' | 'Failed';
    createdAt: Timestamp;
    type?: 'Purchase' | 'Top-up';
}

export interface Notification {
    id: string;
    title: string;
    message: string;
    orderId?: string;
    isRead: boolean;
    createdAt: Timestamp | FieldValue;
    // For rich notifications
    gameName?: string;
    itemName?: string;
    price?: number;
}


export interface TopUpRequest {
    id?: string;
    userId: string;
    username: string;
    amount: number;
    screenshotUrl: string;
    status: 'Pending' | 'Approved' | 'Rejected';
    createdAt: Timestamp | FieldValue;
    // The following are not used in the Telegram-only flow,
    // but are kept for potential future use with a database.
    paymentMethod?: string; 
    transactionId?: string;
}

export interface Announcement {
    id: string;
    title: string;
    content: string;
    createdAt: Timestamp;
}

export interface AdminPaymentAccount {
    id: string;
    name: string;
    accountName: string;
    accountNumber: string;
    logo: string;
}

export interface PlaceholderImage {
    imageUrl: string;
    description: string;
    imageHint?: string;
}

export interface AppStats {
    totalOrders: number;
}
