export interface Product {
  code: string;
  name: string;
  price: number;
}

export interface DeliveryRule {
  threshold: number;
  cost: number;
} 

export interface Offer {
  type: "buy-one-get-second-half-price";
  productCode: string;
}