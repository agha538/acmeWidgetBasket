import type { DeliveryRule } from "../types/basket.types";


export const DELIVERY_RULES: DeliveryRule[] = [
  { threshold: 90, cost: 0 },      // $90+ free
  { threshold: 50, cost: 2.95 },   // $50-89.99
  { threshold: 0, cost: 4.95 }     // Under $50
];