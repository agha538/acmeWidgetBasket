Acme Widget Co - Shopping Basket System
A TypeScript/React shopping basket implementation with dynamic pricing, delivery rules, and special offers.

🚀 Features
✅ Product catalogue management
✅ Dynamic delivery cost calculation based on order value
✅ Special offer: "Buy one Red Widget, get the next item 50% off"
✅ Clean, responsive UI with real-time updates
✅ TypeScript for complete type safety
✅ Visual feedback for applied discounts
📦 Installation & Setup
Prerequisites
Node.js (v14 or higher)
npm or yarn
Steps
bash
# Clone the repository
git clone https://github.com/yourusername/AcmeWidgetCo.git
cd AcmeWidgetCo

# Install dependencies
npm install

# Start development server
npm start
The application will open at http://localhost:3000

🏗️ Project Structure
AcmeWidgetCo/
├── src/
│   ├── App.tsx              # Main application component with Basket class
│   ├── index.tsx            # Entry point
│   └── index.css            # Global styles
├── package.json
├── tsconfig.json
└── README.md
💡 How It Works
Basket Class
The core Basket class implements the required interface:

typescript
class Basket {
  constructor(catalogue: Product[], deliveryRules: DeliveryRule[], offers: Offer[]);
  add(productCode: string): void;
  remove(index: number): void;
  total(): number;
  getBreakdown(): { subtotal, delivery, total, items };
}
Key Methods:

add(productCode) - Adds a product to the basket by product code
remove(index) - Removes an item at specific index
clear() - Clears all items from basket
total() - Returns the final total including delivery and offers
getBreakdown() - Returns detailed breakdown (subtotal, delivery, total, items)
Business Rules
📦 Products
Code	Name	Price
R01	Red Widget	$32.95
G01	Green Widget	$24.95
B01	Blue Widget	$7.95
🚚 Delivery Costs
Delivery costs are calculated based on the order subtotal (after discounts):

Orders under $50: $4.95 delivery
Orders $50 - $89.99: $2.95 delivery
Orders $90 or more: FREE delivery
🎉 Special Offers
Red Widget Offer: Buy one Red Widget (R01), get the next (R01) 50% off

