import { useState } from 'react';
import { Plus, Minus, Trash2, CheckCircle, ArrowLeft, ShoppingBag } from 'lucide-react';
import { DB } from '../data/mockDb';

export default function CustomerOrderPage({ tableNumber, onBack }) {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const categories = DB.categories;
  const menuItems = DB.menuItems.filter(item => 
    item.isAvailable && (selectedCategory === 'all' || item.categoryId === selectedCategory)
  );

  const addToCart = (item) => {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
      setCart(cart.map(c => c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const updateQuantity = (itemId, delta) => {
    setCart(cart.map(item => {
      if (item.id === itemId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (itemId) => setCart(cart.filter(item => item.id !== itemId));
  const getTotalPrice = () => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);

  const placeOrder = () => {
    if (cart.length === 0) return;
    const order = {
      id: Date.now().toString(),
      tableNumber,
      items: cart.map(item => ({ itemId: item.id, name: item.name, price: item.price, quantity: item.quantity })),
      totalPrice: parseFloat(getTotalPrice()),
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    DB.orders.push(order);
    setOrderPlaced(true);
    setCart([]);
    setTimeout(() => setOrderPlaced(false), 3000);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-orange-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-[3rem] shadow-2xl p-12 max-w-md w-full text-center transform animate-in zoom-in duration-300">
          <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
          <h2 className="text-3xl font-black text-gray-800 mb-2">Order Received!</h2>
          <p className="text-gray-500 text-lg mb-6">Your food is being prepared for <span className="font-bold text-orange-500">Table {tableNumber}</span></p>
          <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 animate-progress"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* 1. Universal Sticky Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-30 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors md:hidden">
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-gray-900">Digital Menu</h1>
              <p className="text-xs font-bold text-orange-500 uppercase tracking-widest">Table {tableNumber}</p>
            </div>
          </div>
          <button onClick={onBack} className="hidden md:flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-orange-500 transition-all">
            <ArrowLeft className="w-4 h-4" /> Exit Menu
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-8 p-4 sm:p-6 lg:p-8">
        
        {/* 2. Menu Section (Scrollable) */}
        <div className="flex-1 space-y-8">
          {/* Category Filter - Extra large targets for touch */}
          <div className="sticky top-24 z-20 bg-gray-50/95 py-2">
            <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-6 py-3 rounded-2xl font-bold whitespace-nowrap transition-all ${selectedCategory === 'all' ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' : 'bg-white text-gray-500 border border-gray-100 hover:border-orange-200'}`}
              >
                🍽️ All Items
              </button>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-6 py-3 rounded-2xl font-bold whitespace-nowrap transition-all ${selectedCategory === cat.id ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' : 'bg-white text-gray-500 border border-gray-100 hover:border-orange-200'}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Grid: 1 col on mobile, 2 on tablet, 3 on large screens */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {menuItems.map(item => (
              <div key={item.id} className="group bg-white rounded-[2rem] border border-gray-100 p-5 sm:p-6 transition-all hover:shadow-xl hover:shadow-gray-200/50 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-black text-gray-800 text-lg sm:text-xl group-hover:text-orange-500 transition-colors">{item.name}</h3>
                    <span className="bg-orange-50 text-orange-600 font-bold px-3 py-1 rounded-full text-sm">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-2">{item.description}</p>
                </div>
                <button
                  onClick={() => addToCart(item)}
                  className="w-full bg-gray-50 hover:bg-orange-500 hover:text-white text-gray-800 font-bold py-3.5 rounded-2xl transition-all flex items-center justify-center gap-2 group/btn"
                >
                  <Plus className="w-5 h-5 group-hover/btn:scale-125 transition-transform" />
                  Add to Order
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Responsive Sidebar Cart (Hidden on Mobile, Sticky on Desktop) */}
        <aside className="hidden lg:block w-96 sticky top-28 h-[calc(100vh-8rem)]">
          <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col h-full overflow-hidden">
            <div className="p-8 border-b border-gray-50 flex items-center gap-3">
              <ShoppingBag className="text-orange-500 w-6 h-6" />
              <h2 className="text-2xl font-black text-gray-800">Your Tray</h2>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <div className="w-20 h-20 bg-gray-100 rounded-full mb-4 flex items-center justify-center">🍱</div>
                  <p className="font-bold">Your tray is empty</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex flex-col gap-2">
                    <div className="flex justify-between font-bold text-gray-800">
                      <span className="flex-1">{item.name}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center bg-gray-100 rounded-xl p-1">
                        <button onClick={() => updateQuantity(item.id, -1)} className="p-1.5 hover:bg-white rounded-lg transition-all shadow-sm"><Minus className="w-4 h-4" /></button>
                        <span className="w-10 text-center font-black">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="p-1.5 hover:bg-white rounded-lg transition-all shadow-sm"><Plus className="w-4 h-4" /></button>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-500 transition-colors p-2"><Trash2 className="w-5 h-5" /></button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-8 bg-gray-50 border-t border-gray-100">
              <div className="flex justify-between mb-6">
                <span className="text-gray-500 font-bold uppercase tracking-wider">Subtotal</span>
                <span className="text-3xl font-black text-gray-900">${getTotalPrice()}</span>
              </div>
              <button
                onClick={placeOrder}
                disabled={cart.length === 0}
                className="w-full bg-orange-500 disabled:bg-gray-200 hover:bg-orange-600 text-white font-black py-5 rounded-[1.5rem] shadow-lg shadow-orange-200 transition-all transform active:scale-95 text-lg"
              >
                Place Order
              </button>
            </div>
          </div>
        </aside>

        {/* 4. Mobile Bottom Sheet (Visible only on mobile when cart has items) */}
        {cart.length > 0 && (
          <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 p-4 animate-in slide-in-from-bottom duration-300">
            <div className="bg-gray-900 rounded-[2rem] p-4 shadow-2xl flex items-center justify-between text-white">
              <div className="flex items-center gap-4 pl-2">
                <div className="relative">
                  <ShoppingBag className="w-6 h-6 text-orange-400" />
                  <span className="absolute -top-2 -right-2 bg-white text-gray-900 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">
                    {cart.reduce((a, b) => a + b.quantity, 0)}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">View Order</p>
                  <p className="text-lg font-black">${getTotalPrice()}</p>
                </div>
              </div>
              <button
                onClick={placeOrder}
                className="bg-orange-500 hover:bg-orange-600 px-8 py-3.5 rounded-2xl font-black text-sm uppercase tracking-widest"
              >
                Confirm
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}