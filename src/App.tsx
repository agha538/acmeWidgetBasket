import React, { useState } from "react";
import { ShoppingCart, Trash2, Plus } from "lucide-react";
import Basket from "./classes/Basket";

// Types
interface Product {
  code: string;
  name: string;
  price: number;
}

interface DeliveryRule {
  threshold: number;
  cost: number;
}

interface Offer {
  type: "buy-one-get-second-half-price";
  productCode: string;
}



// Product Catalogue
const CATALOGUE: Product[] = [
  { code: "R01", name: "Red Widget", price: 32.95 },
  { code: "G01", name: "Green Widget", price: 24.95 },
  { code: "B01", name: "Blue Widget", price: 7.95 },
];

// Delivery Rules
const DELIVERY_RULES: DeliveryRule[] = [
  { threshold: 90, cost: 0 }, // $90+ free
  { threshold: 50, cost: 2.95 }, // $50-89.99
  { threshold: 0, cost: 4.95 }, // Under $50
];

// Offers
const OFFERS: Offer[] = [
  { type: "buy-one-get-second-half-price", productCode: "R01" },
];

// React Component
export default function App() {
  const [basket] = useState(
    () => new Basket(CATALOGUE, DELIVERY_RULES, OFFERS)
  );
  const [items, setItems] = useState<string[]>([]);
  const [breakdown, setBreakdown] = useState({
    subtotal: 0,
    delivery: 0,
    total: 0,
  });

  const updateBasket = () => {
    setItems(basket.getItems());
    setBreakdown(basket.getBreakdown());
  };

  const handleAdd = (productCode: string) => {
    basket.add(productCode);
    updateBasket();
  };

  const handleRemove = (index: number) => {
    basket.remove(index);
    updateBasket();
  };

  const handleClear = () => {
    basket.clear();
    updateBasket();
  };

  const getProductByCode = (code: string) =>
    CATALOGUE.find((p) => p.code === code);

  const getItemCounts = () => {
    const counts: { [key: string]: number } = {};
    items.forEach((code) => {
      counts[code] = (counts[code] || 0) + 1;
    });
    return counts;
  };

  return (
 <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-indigo-900 flex items-center gap-3">
            <ShoppingCart className="w-8 h-8" />
            Acme Widget Co
          </h1>
          <p className="text-gray-600 mt-2">Leading Provider of Made-Up Widgets</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Products Section */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Products</h2>
            
            <div className="space-y-3">
              {CATALOGUE.map(product => (
                <div 
                  key={product.code}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-indigo-300 transition-colors"
                >
                  <div>
                    <h3 className="font-semibold text-gray-900">{product.name}</h3>
                    <p className="text-sm text-gray-500">Code: {product.code}</p>
                    <p className="text-lg font-bold text-indigo-600">${product.price.toFixed(2)}</p>
                  </div>
                  <button
                    onClick={() => handleAdd(product.code)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Add
                  </button>
                </div>
              ))}
            </div>
            
            {/* Special Offers Info */}
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">🎉 Special Offer!</h3>
              <p className="text-sm text-green-700">Buy one Red Widget, get the second half price!</p>
            </div>
            
            {/* Delivery Info */}
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-2">🚚 Delivery Costs</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Under $50: $4.95</li>
                <li>• $50 - $89.99: $2.95</li>
                <li>• $90+: FREE</li>
              </ul>
            </div>
          </div>
          
          {/* Basket Section */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Your Basket</h2>
              {items.length > 0 && (
                <button
                  onClick={handleClear}
                  className="text-red-600 hover:text-red-700 flex items-center gap-1 text-sm"
                >
                  <Trash2 className="w-4 h-4" />
                  Clear
                </button>
              )}
            </div>
            
            {items.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <ShoppingCart className="w-16 h-16 mx-auto mb-3 opacity-50" />
                <p>Your basket is empty</p>
                <p className="text-sm mt-1">Add some widgets to get started!</p>
              </div>
            ) : (
              <div>
                {/* Basket Items with pricing breakdown */}
                <div className="space-y-2 mb-6 max-h-64 overflow-y-auto">
                  {breakdown.items.map((item: any, index: number) => (
                    <div 
                      key={index}
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        item.isDiscounted ? 'bg-green-50 border border-green-200' : 'bg-gray-50'
                      }`}
                    >
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">
                          {item.name}
                          {item.isDiscounted && (
                            <span className="ml-2 text-xs bg-green-600 text-white px-2 py-0.5 rounded-full">
                              50% OFF
                            </span>
                          )}
                        </p>
                        <p className="text-sm text-gray-500">{item.code}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <p className={`font-semibold ${item.isDiscounted ? 'text-green-700' : 'text-gray-700'}`}>
                          ${item.price.toFixed(2)}
                        </p>
                        <button
                          onClick={() => handleRemove(index)}
                          className="text-red-500 hover:text-red-700 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Summary */}
                <div className="border-t border-gray-200 pt-4 space-y-2">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal:</span>
                    <span className="font-semibold">${breakdown.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Delivery:</span>
                    <span className="font-semibold">
                      {breakdown.delivery === 0 ? 'FREE' : `$${breakdown.delivery.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-indigo-900 pt-2 border-t border-gray-300">
                    <span>Total:</span>
                    <span>${breakdown.total.toFixed(2)}</span>
                  </div>
                </div>
                
                {/* Item Count Summary */}
                <div className="mt-4 p-3 bg-indigo-50 rounded-lg">
                  <p className="text-sm font-semibold text-indigo-900 mb-2">Basket Summary:</p>
                  <div className="text-sm text-indigo-700 space-y-1">
                    {Object.entries(getItemCounts()).map(([code, count]) => {
                      const product = getProductByCode(code);
                      return (
                        <div key={code} className="flex justify-between">
                          <span>{product?.name} ({code})</span>
                          <span className="font-semibold">× {count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

