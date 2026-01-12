import type { DeliveryRule, Offer, Product } from "../types/basket.types";

// Basket Class Implementation
class Basket {
  private items: string[] = [];

  constructor(
    private catalogue: Product[],
    private deliveryRules: DeliveryRule[],
    private offers: Offer[]
  ) {}

  add(productCode: string): void {
    const product = this.catalogue.find((p) => p.code === productCode);
    if (product) {
      this.items.push(productCode);
    }
  }

  remove(index: number): void {
    this.items.splice(index, 1);
  }

  clear(): void {
    this.items = [];
  }

  getItems(): string[] {
    return [...this.items];
  }

  private calculateSubtotal(): number {
    let subtotal = 0;
    
    // Group items by product code
    const itemsByCode: { [key: string]: string[] } = {};
    this.items.forEach(code => {
      if (!itemsByCode[code]) {
        itemsByCode[code] = [];
      }
      itemsByCode[code].push(code);
    });
    
    // Calculate price for each product type
    Object.entries(itemsByCode).forEach(([code, itemsArray]) => {
      const product = this.catalogue.find(p => p.code === code);
      if (!product) return;
      
      const count = itemsArray.length;
      const offer = this.offers.find(o => o.productCode === code);
      
      if (offer && offer.type === 'buy-one-get-second-half-price') {
        // Apply discount: alternate full price and half price
        for (let i = 0; i < count; i++) {
          if (i % 2 === 0) {
            // Even index (0, 2, 4...) = full price
            subtotal += product.price;
          } else {
            // Odd index (1, 3, 5...) = half price
            subtotal += product.price / 2;
          }
        }
      } else {
        // No offer, just add regular price
        subtotal += count * product.price;
      }
    });
    
    return subtotal;
  }


    private getItemBreakdown() {
    const breakdown: { code: string; name: string; price: number; isDiscounted: boolean }[] = [];
    
    const itemsByCode: { [key: string]: number } = {};
    this.items.forEach(code => {
      itemsByCode[code] = (itemsByCode[code] || 0) + 1;
    });
    
    this.items.forEach((code, index) => {
      const product = this.catalogue.find(p => p.code === code);
      if (!product) return;
      
      const offer = this.offers.find(o => o.productCode === code);
      const itemsOfThisTypeBefore = this.items.slice(0, index).filter(c => c === code).length;
      
      let price = product.price;
      let isDiscounted = false;
      
      if (offer && offer.type === 'buy-one-get-second-half-price') {
        if (itemsOfThisTypeBefore % 2 === 1) {
          price = product.price / 2;
          isDiscounted = true;
        }
      }
      
      breakdown.push({
        code: product.code,
        name: product.name,
        price: Math.round(price * 100) / 100,
        isDiscounted
      });
    });
    
    return breakdown;
  }

  private calculateDelivery(subtotal: number): number {
    // Sort rules by threshold descending to check from highest to lowest
    const sortedRules = [...this.deliveryRules].sort(
      (a, b) => b.threshold - a.threshold
    );

    for (const rule of sortedRules) {
      if (subtotal >= rule.threshold) {
        return rule.cost;
      }
    }

    return 0;
  }

  total(): number {
    const subtotal = this.calculateSubtotal();
    const delivery = this.calculateDelivery(subtotal);
    return Math.round((subtotal + delivery) * 100) / 100;
  }

  getBreakdown() {
    const subtotal = this.calculateSubtotal();
    const delivery = this.calculateDelivery(subtotal);
    return {
      subtotal: Math.round(subtotal * 100) / 100,
      delivery: Math.round(delivery * 100) / 100,
      total: Math.round((subtotal + delivery) * 100) / 100,
       items: this.getItemBreakdown()
    };
  }


  
}

export default  Basket