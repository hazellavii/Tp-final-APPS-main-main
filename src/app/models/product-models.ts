export interface Product {
    id: number;
    restaurantId: number;
    categoryId: number;
    name: string;
    description: string;
    price: number;
    imageUrl: string; 
  
    
    isFeatured: boolean;
    hasDiscount: boolean; 
    discountPercentage?: number; 
    isHappyHourActive: boolean; 
  }
  
  export interface Category {
    id: number;
    restaurantId: number;
    name: string;
  }