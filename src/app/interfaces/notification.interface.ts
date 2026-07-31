export interface Notification {
  message: string;
  type: 'success' | 'error' | 'info' | 'auth' | 'product';
  id: number;
  photo?: string | null;
  authType?: 'login' | 'logout';
  productType?: 'cart' | 'wishlist';
}
