import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  UtensilsCrossed, ShoppingBag, MapPin, Phone, Star, 
  Clock, ChefHat, PhoneCall, Search, X, Plus, Minus, CheckCircle2,
  CreditCard, Smartphone, Banknote, Loader2, ChevronRight, ReceiptText, MessageSquare
} from 'lucide-react';
import { create } from 'zustand';

// --- DATA TYPES & MENU DATA ---
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  type: 'veg' | 'non-veg' | 'beverage' | 'dessert' | 'bread';
  image?: string;
}

export const menuData: MenuItem[] = [
  // Starters (Veg)
  { id: 'v1', category: 'Starters (Veg)', type: 'veg', name: 'Veg Pakora', description: 'Crispy mixed vegetable fritters', price: 120, image: '/Vag Pakora.png' },
  { id: 'v2', category: 'Starters (Veg)', type: 'veg', name: 'Paneer Pakora', description: 'Crispy cottage cheese fritters', price: 220, image: '/Paneer Pakora.png' },
  { id: 'v3', category: 'Starters (Veg)', type: 'veg', name: 'Hara Bhara Kabab', description: 'Spinach & peas patties', price: 180, image: '/Hara bhara kabab.png' },
  { id: 'v4', category: 'Starters (Veg)', type: 'veg', name: 'Chilli Paneer', description: 'Indo-Chinese spicy paneer', price: 240, image: '/Chilli Paneer.png' },
  
  // Starters (Non-Veg)
  { id: 'nv1', category: 'Starters (Non-Veg)', type: 'non-veg', name: 'Chicken Pakora', description: 'Deep fried spicy chicken bites', price: 180, image: '/Chicken pakora .png' },
  { id: 'nv2', category: 'Starters (Non-Veg)', type: 'non-veg', name: 'Chicken Tikka', description: 'Tandoori grilled chicken', price: 260, image: '/Chicken Tikka.png' },
  { id: 'nv3', category: 'Starters (Non-Veg)', type: 'non-veg', name: 'Chilli Chicken', description: 'Spicy Indo-Chinese chicken', price: 250, image: '/chili chicken.png' },
  { id: 'nv4', category: 'Starters (Non-Veg)', type: 'non-veg', name: 'Fish Fry (Rohu)', description: 'Bengali-style fried fish', price: 200, image: '/Fish fry.png' },

  // Main Course (Veg)
  { id: 'mcv1', category: 'Main Course (Veg)', type: 'veg', name: 'Paneer Butter Masala', description: 'Creamy tomato gravy paneer', price: 260, image: '/Paneer butter masala.jpg' },
  { id: 'mcv2', category: 'Main Course (Veg)', type: 'veg', name: 'Shahi Paneer', description: 'Rich cashew gravy paneer', price: 270, image: '/Shahi Paneer.png' },
  { id: 'mcv3', category: 'Main Course (Veg)', type: 'veg', name: 'Mix Veg Curry', description: 'Seasonal vegetables curry', price: 200, image: '/Mixed Veg.png' },
  { id: 'mcv4', category: 'Main Course (Veg)', type: 'veg', name: 'Dal Tadka', description: 'Yellow dal with tempering', price: 160, image: '/Dal Tadka.png' },
  { id: 'mcv5', category: 'Main Course (Veg)', type: 'veg', name: 'Aloo Dum', description: 'Spicy potato curry', price: 150, image: '/Aloo Dum.png' },

  // Main Course (Non-Veg)
  { id: 'mcnv1', category: 'Main Course (Non-Veg)', type: 'non-veg', name: 'Chicken Curry', description: 'Traditional Bengali style', price: 280, image: '/Chicken Curry.png' },
  { id: 'mcnv2', category: 'Main Course (Non-Veg)', type: 'non-veg', name: 'Butter Chicken', description: 'Creamy tomato chicken', price: 300, image: '/Butter Chicken.png' },
  { id: 'mcnv3', category: 'Main Course (Non-Veg)', type: 'non-veg', name: 'Egg Curry', description: 'Boiled eggs in gravy', price: 180, image: '/Egg Curry.png' },
  { id: 'mcnv4', category: 'Main Course (Non-Veg)', type: 'non-veg', name: 'Fish Curry (Katla)', description: 'Bengali fish curry', price: 260, image: '/Fish curry.png' },
  { id: 'mcnv5', category: 'Main Course (Non-Veg)', type: 'non-veg', name: 'Mutton Curry', description: 'Spicy mutton gravy', price: 380, image: '/mutton curry.png' },

  // Rice & Biryani
  { id: 'r1', category: 'Rice & Biryani', type: 'veg', name: 'Plain Rice', description: 'Steamed basmati rice', price: 80, image: '/Plain Rice.png' },
  { id: 'r2', category: 'Rice & Biryani', type: 'veg', name: 'Jeera Rice', description: 'Cumin flavored rice', price: 120, image: '/jeera rice.png' },
  { id: 'r3', category: 'Rice & Biryani', type: 'veg', name: 'Veg Fried Rice', description: 'Indo-Chinese rice', price: 180, image: '/veg fried rice.png' },
  { id: 'r4', category: 'Rice & Biryani', type: 'non-veg', name: 'Chicken Biryani', description: 'Aromatic biryani with chicken', price: 280, image: '/chicken biryani.png' },
  { id: 'r5', category: 'Rice & Biryani', type: 'non-veg', name: 'Mutton Biryani', description: 'Rich mutton biryani', price: 350, image: '/mutton biryani.png' },
  { id: 'r6', category: 'Rice & Biryani', type: 'non-veg', name: 'Egg Biryani', description: 'Biryani with boiled eggs', price: 220, image: '/Egg Biryani.png' },

  // Noodles & Chinese
  { id: 'n1', category: 'Noodles & Chinese', type: 'veg', name: 'Veg Chowmein', description: 'Stir-fried noodles', price: 160, image: '/Veg Chowmein.png' },
  { id: 'n2', category: 'Noodles & Chinese', type: 'non-veg', name: 'Egg Chowmein', description: 'Noodles with egg', price: 180, image: '/egg Chowmein.png' },
  { id: 'n3', category: 'Noodles & Chinese', type: 'non-veg', name: 'Chicken Chowmein', description: 'Chicken noodles', price: 220, image: '/Chicken ChowMein.png' },
  { id: 'n4', category: 'Noodles & Chinese', type: 'veg', name: 'Schezwan Noodles', description: 'Spicy noodles', price: 200, image: '/schezwan noodles.png' },

  // Breads
  { id: 'b1', category: 'Breads', type: 'bread', name: 'Tandoori Roti', description: 'Whole wheat bread', price: 20, image: '/Tandoori Roti.png' },
  { id: 'b2', category: 'Breads', type: 'bread', name: 'Butter Roti', description: 'Roti with butter', price: 25, image: '/Butter Roti.png' },
  { id: 'b3', category: 'Breads', type: 'bread', name: 'Plain Naan', description: 'Soft refined bread', price: 40, image: '/plain-naan.jpg' },
  { id: 'b4', category: 'Breads', type: 'bread', name: 'Butter Naan', description: 'Butter naan', price: 50, image: '/butter-naan.png' },
  { id: 'b5', category: 'Breads', type: 'bread', name: 'Garlic Naan', description: 'Naan with garlic', price: 70, image: '/Garlic_Naan.png' },

  // Beverages
  { id: 'bev1', category: 'Beverages', type: 'beverage', name: 'Mineral Water', description: '1L bottle', price: 20, image: '/Water.png' },
  { id: 'bev2', category: 'Beverages', type: 'beverage', name: 'Soft Drinks', description: 'Coke/Pepsi/Sprite', price: 40, image: '/Soft Drinks.png' },
  { id: 'bev3', category: 'Beverages', type: 'beverage', name: 'Lassi (Sweet/Salted)', description: 'Yogurt drink', price: 80, image: '/lassi.png' },
  { id: 'bev4', category: 'Beverages', type: 'beverage', name: 'Cold Coffee', description: 'Chilled coffee', price: 120, image: '/Cold-Coffee.png' },
  { id: 'bev5', category: 'Beverages', type: 'beverage', name: 'Tea', description: 'Indian chai', price: 20, image: '/tea.png' },

  // Desserts
  { id: 'd1', category: 'Desserts', type: 'dessert', name: 'Gulab Jamun', description: 'Sweet syrup balls (2 pcs)', price: 60, image: '/Gulab Jamun.png' },
  { id: 'd2', category: 'Desserts', type: 'dessert', name: 'Rasgulla', description: 'Bengali sweet', price: 50, image: '/rasgulla.png' },
  { id: 'd3', category: 'Desserts', type: 'dessert', name: 'Ice Cream', description: 'Vanilla/Chocolate', price: 80, image: '/Ice Cream.png' },
  { id: 'd4', category: 'Desserts', type: 'dessert', name: 'Mishti Doi', description: 'Sweet curd', price: 70, image: '/Mishti Doi.png' },
];

// --- STORE LOGIC ---
interface CartItem extends MenuItem {
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: MenuItem) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  addItem: (item) => set((state) => {
    const existingItem = state.items.find(i => i.id === item.id);
    if (existingItem) {
      return {
        items: state.items.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)
      };
    }
    return { items: [...state.items, { ...item, quantity: 1 }] };
  }),
  removeItem: (itemId) => set((state) => ({
    items: state.items.filter(i => i.id !== itemId)
  })),
  updateQuantity: (itemId, quantity) => set((state) => {
    if (quantity <= 0) {
      return { items: state.items.filter(i => i.id !== itemId) };
    }
    return {
      items: state.items.map(i => i.id === itemId ? { ...i, quantity } : i)
    };
  }),
  clearCart: () => set({ items: [] }),
  totalItems: () => get().items.reduce((total, item) => total + item.quantity, 0),
  totalPrice: () => get().items.reduce((total, item) => total + (item.price * item.quantity), 0),
}));

// --- COMPONENTS ---

function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const { items: cartItems, addItem, updateQuantity } = useCartStore();

  const categories = ['All', ...new Set(menuData.map(item => item.category))];

  const filteredMenu = menuData.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getItemQuantity = (id: string) => {
    return cartItems.find(item => item.id === id)?.quantity || 0;
  };

  return (
    <section id="menu" className="py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-stone-800 mb-4">Our Menu</h2>
          <div className="w-16 h-1 bg-amber-600 mx-auto rounded-full mb-8"></div>
          
          {/* Search bar */}
          <div className="max-w-md mx-auto relative mb-12">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
            <input 
              type="text" 
              placeholder="Search for your favorite dish..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full bg-white border border-stone-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 shadow-sm transition-all"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat 
                    ? 'bg-amber-800 text-white shadow-md' 
                    : 'bg-white border border-stone-200 text-stone-600 hover:border-amber-400 hover:text-amber-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredMenu.map((item) => {
              const qty = getItemQuantity(item.id);
              
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  key={item.id}
                  className="bg-white rounded-2xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  {item.image && (
                    <div className="w-full h-48 bg-stone-100 overflow-hidden relative group shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-4 mb-2">
                        <h3 className="text-xl font-serif font-medium text-stone-800 leading-tight">
                          {item.name}
                        </h3>
                        <div className="flex items-center gap-2 bg-stone-50 px-3 py-1 rounded-full shrink-0">
                          <span className={`w-2 h-2 rounded-full ${item.type === 'veg' ? 'bg-green-500' : item.type === 'non-veg' ? 'bg-red-500' : 'bg-stone-400'}`}></span>
                          <span className="font-semibold text-stone-800">₹{item.price}</span>
                        </div>
                      </div>
                      <p className="text-stone-500 text-sm mb-5">{item.description}</p>
                    </div>
                    
                    <div className="flex justify-between items-center mt-auto pt-4 border-t border-stone-100/80 border-dashed">
                    {qty === 0 ? (
                      <button 
                        onClick={() => addItem(item)}
                        className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-amber-200 bg-amber-50 text-amber-700 font-medium hover:bg-amber-100 transition-colors"
                      >
                        <Plus className="w-4 h-4" /> Add to Order
                      </button>
                    ) : (
                      <div className="w-full flex items-center justify-between border border-amber-600 bg-white rounded-xl p-1 shadow-[0_0_0_2px_rgba(217,119,6,0.1)]">
                        <button 
                          onClick={() => updateQuantity(item.id, qty - 1)}
                          className="p-2 text-amber-700 hover:bg-amber-50 rounded-lg transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-semibold text-stone-800 w-8 text-center">{qty}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, qty + 1)}
                          className="p-2 text-amber-700 hover:bg-amber-50 rounded-lg transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
        
        {filteredMenu.length === 0 && (
          <div className="text-center text-stone-500 py-12">
            <p>No items found matching your search.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function CartDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { items, updateQuantity, totalPrice, clearCart } = useCartStore();
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'details' | 'payment-method' | 'payment-process' | 'sending-notifications' | 'success'>('cart');
  const [orderDetails, setOrderDetails] = useState({ name: '', phone: '', address: '', type: 'delivery' });
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('cod');
  const [isProcessing, setIsProcessing] = useState(false);
  const [notificationStatus, setNotificationStatus] = useState({ customer: 'pending', owner: 'pending' });

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep('payment-method');
  };

  const triggerNotifications = () => {
    setCheckoutStep('sending-notifications');
    
    // Simulate sending message to customer
    setTimeout(() => {
      setNotificationStatus(prev => ({ ...prev, customer: 'sent' }));
      
      // Simulate sending message to owner
      setTimeout(() => {
        setNotificationStatus(prev => ({ ...prev, owner: 'sent' }));
        
        // Move to final success screen
        setTimeout(() => {
          setCheckoutStep('success');
        }, 1000);
      }, 1500);
    }, 1500);
  };

  const handlePaymentSubmit = () => {
    if (paymentMethod === 'cod') {
      triggerNotifications();
    } else {
      setCheckoutStep('payment-process');
      setIsProcessing(true);
      // Simulate payment processing delay
      setTimeout(() => {
        setIsProcessing(false);
        triggerNotifications();
      }, 3000);
    }
  };

  const resetAndClose = () => {
    if (checkoutStep === 'success') {
      clearCart();
    }
    setCheckoutStep('cart');
    onClose();
  };

  const estimatedTime = orderDetails.type === 'delivery' ? '35-45 mins' : '15-20 mins';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-stone-50 shadow-2xl z-50 flex flex-col font-sans border-l border-stone-200"
          >
            <div className="flex items-center justify-between p-6 border-b border-stone-200 bg-white">
              <h2 className="text-xl font-serif font-semibold text-stone-800 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-600" />
                {checkoutStep === 'success' ? 'Order Confirmed' : 
                 checkoutStep === 'sending-notifications' ? 'Finalizing Order' :
                 checkoutStep === 'payment-process' ? 'Processing Payment' :
                 checkoutStep === 'payment-method' ? 'Payment Option' :
                 checkoutStep === 'details' ? 'Delivery Details' : 'Your Order'}
              </h2>
              <button onClick={resetAndClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
                <X className="w-5 h-5 text-stone-500" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {checkoutStep === 'cart' && (
                <>
                  {items.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-stone-400 space-y-4">
                      <ShoppingBag className="w-16 h-16 opacity-50" />
                      <p>Your cart is empty</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {items.map((item) => (
                        <div key={item.id} className="flex gap-4">
                          <div className="flex-1">
                            <h4 className="font-medium text-stone-800">{item.name}</h4>
                            <p className="text-sm text-stone-500">₹{item.price}</p>
                          </div>
                          <div className="flex items-center gap-3 bg-white border border-stone-200 rounded-full px-3 py-1 scale-90 origin-right">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-stone-400 hover:text-amber-600">
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-6 text-center font-medium text-stone-800">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-stone-400 hover:text-amber-600">
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="font-medium text-stone-800 w-16 text-right pt-1">
                            ₹{item.price * item.quantity}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {checkoutStep === 'details' && (
                <form id="details-form" onSubmit={handleDetailsSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Order Type</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setOrderDetails(prev => ({ ...prev, type: 'delivery' }))}
                        className={`py-2 px-4 rounded-full border text-sm font-medium transition-colors ${orderDetails.type === 'delivery' ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-stone-600 border-stone-200'}`}
                      >
                        Home Delivery
                      </button>
                      <button
                        type="button"
                        onClick={() => setOrderDetails(prev => ({ ...prev, type: 'takeaway' }))}
                        className={`py-2 px-4 rounded-full border text-sm font-medium transition-colors ${orderDetails.type === 'takeaway' ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-stone-600 border-stone-200'}`}
                      >
                        Takeaway
                      </button>
                    </div>
                    {orderDetails.type === 'delivery' && <p className="text-xs text-stone-500 mt-2">* Delivery within 5 km radius</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Name</label>
                    <input required type="text" value={orderDetails.name} onChange={e => setOrderDetails(prev => ({ ...prev, name: e.target.value }))} className="w-full px-4 py-2 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 bg-white" placeholder="Your full name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Phone Number</label>
                    <input required type="tel" value={orderDetails.phone} onChange={e => setOrderDetails(prev => ({ ...prev, phone: e.target.value }))} className="w-full px-4 py-2 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 bg-white" placeholder="+91" />
                  </div>
                  {orderDetails.type === 'delivery' && (
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-1">Delivery Address</label>
                      <textarea required rows={3} value={orderDetails.address} onChange={e => setOrderDetails(prev => ({ ...prev, address: e.target.value }))} className="w-full px-4 py-2 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 bg-white resize-none" placeholder="Full address with landmark" />
                    </div>
                  )}
                </form>
              )}

              {checkoutStep === 'payment-method' && (
                <div className="space-y-4">
                  <p className="text-sm text-stone-500 mb-4">Choose how you'd like to pay for your order.</p>
                  
                  <button 
                    onClick={() => setPaymentMethod('upi')}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${paymentMethod === 'upi' ? 'border-amber-600 bg-amber-50 ring-1 ring-amber-600' : 'border-stone-200 bg-white hover:border-stone-300'}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                        <Smartphone className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-stone-800">PhonePe / Google Pay / UPI</p>
                        <p className="text-xs text-stone-500">Pay securely via UPI app</p>
                      </div>
                    </div>
                    {paymentMethod === 'upi' && <div className="w-5 h-5 rounded-full bg-amber-600 flex items-center justify-center"><div className="w-2 h-2 rounded-full bg-white"></div></div>}
                  </button>

                  <button 
                    onClick={() => setPaymentMethod('card')}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${paymentMethod === 'card' ? 'border-amber-600 bg-amber-50 ring-1 ring-amber-600' : 'border-stone-200 bg-white hover:border-stone-300'}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center">
                        <CreditCard className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-stone-800">Debit / Credit Card</p>
                        <p className="text-xs text-stone-500">All major cards supported</p>
                      </div>
                    </div>
                    {paymentMethod === 'card' && <div className="w-5 h-5 rounded-full bg-amber-600 flex items-center justify-center"><div className="w-2 h-2 rounded-full bg-white"></div></div>}
                  </button>

                  <button 
                    onClick={() => setPaymentMethod('cod')}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${paymentMethod === 'cod' ? 'border-amber-600 bg-amber-50 ring-1 ring-amber-600' : 'border-stone-200 bg-white hover:border-stone-300'}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
                        <Banknote className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-stone-800">Cash on Delivery</p>
                        <p className="text-xs text-stone-500">Pay when your food arrives</p>
                      </div>
                    </div>
                    {paymentMethod === 'cod' && <div className="w-5 h-5 rounded-full bg-amber-600 flex items-center justify-center"><div className="w-2 h-2 rounded-full bg-white"></div></div>}
                  </button>
                </div>
              )}

              {checkoutStep === 'payment-process' && (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-8">
                  {isProcessing ? (
                    <>
                      <div className="relative">
                        <Loader2 className="w-16 h-16 text-amber-600 animate-spin" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <ShoppingBag className="w-6 h-6 text-amber-400" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-2xl font-serif text-stone-800 mb-2">Talking to Bank...</h3>
                        <p className="text-stone-500 text-sm">Please do not refresh or close this window.</p>
                      </div>
                      <div className="w-full max-w-xs h-1 bg-stone-200 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 3 }}
                          className="h-full bg-amber-600"
                        />
                      </div>
                    </>
                  ) : (
                    <div className="space-y-6 w-full">
                       {paymentMethod === 'upi' ? (
                         <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm inline-block mx-auto">
                            <div className="w-48 h-48 bg-stone-100 rounded-2xl flex items-center justify-center border-2 border-dashed border-stone-300 relative overflow-hidden">
                                <div className="absolute inset-4 grid grid-cols-4 grid-rows-4 gap-1 opacity-20">
                                  {[...Array(16)].map((_, i) => <div key={i} className="bg-stone-800 rounded-sm"></div>)}
                                </div>
                                <Smartphone className="w-12 h-12 text-stone-400 relative z-10" />
                            </div>
                            <p className="mt-4 font-medium text-stone-800">Scan QR to Pay</p>
                            <p className="text-xs text-stone-500">Maa Tara Restaurant</p>
                         </div>
                       ) : (
                         <div className="bg-gradient-to-br from-stone-800 to-stone-900 p-6 rounded-2xl text-white text-left shadow-xl max-w-xs mx-auto">
                            <div className="flex justify-between mb-8">
                              <div className="w-10 h-8 bg-amber-400/50 rounded-md"></div>
                              <CreditCard className="w-8 h-8 opacity-50" />
                            </div>
                            <div className="space-y-4">
                              <div className="h-4 w-48 bg-white/20 rounded"></div>
                              <div className="flex gap-4">
                                <div className="h-4 w-12 bg-white/20 rounded"></div>
                                <div className="h-4 w-12 bg-white/20 rounded"></div>
                              </div>
                            </div>
                         </div>
                       )}
                       <p className="text-sm text-stone-500">Wait, this is just a demo simulation!</p>
                    </div>
                  )}
                </div>
              )}

              {checkoutStep === 'sending-notifications' && (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-8">
                  <div className="relative">
                    <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center animate-pulse">
                      <MessageSquare className="w-10 h-10 text-amber-600" />
                    </div>
                    <div className="absolute -top-1 -right-1">
                      <Loader2 className="w-6 h-6 text-amber-600 animate-spin" />
                    </div>
                  </div>
                  
                  <div className="space-y-6 w-full max-w-xs">
                    <div className={`p-4 rounded-2xl border transition-all flex items-center gap-4 ${notificationStatus.customer === 'sent' ? 'bg-green-50 border-green-200' : 'bg-white border-stone-200'}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${notificationStatus.customer === 'sent' ? 'bg-green-500 text-white' : 'bg-stone-100 text-stone-400'}`}>
                        {notificationStatus.customer === 'sent' ? <CheckCircle2 className="w-5 h-5" /> : <Loader2 className="w-4 h-4 animate-spin" />}
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-semibold text-stone-800">Customer Message</p>
                        <p className="text-xs text-stone-500">{notificationStatus.customer === 'sent' ? 'Sent to your phone' : 'Sending order details...'}</p>
                      </div>
                    </div>

                    <div className={`p-4 rounded-2xl border transition-all flex items-center gap-4 ${notificationStatus.owner === 'sent' ? 'bg-green-50 border-green-200' : 'bg-white border-stone-200'}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${notificationStatus.owner === 'sent' ? 'bg-green-500 text-white' : 'bg-stone-100 text-stone-400'}`}>
                        {notificationStatus.owner === 'sent' ? <CheckCircle2 className="w-5 h-5" /> : <Loader2 className="w-4 h-4 animate-spin" />}
                      </div>
                      <div className="text-left">
                        <p className="text-sm font-semibold text-stone-800">Restaurant Notification</p>
                        <p className="text-xs text-stone-500">{notificationStatus.owner === 'sent' ? 'Received by Maa Tara' : 'Notifying waitstaff...'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {checkoutStep === 'success' && (
                <div className="space-y-8 py-4">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center shadow-inner">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-serif text-stone-800 mb-2">Order Confirmed!</h3>
                      <p className="text-stone-500 text-sm">
                        Hooray! Your meal is being prepared by our chefs.
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
                    <div className="bg-stone-50 px-4 py-3 border-b border-stone-100 flex items-center gap-2">
                      <ReceiptText className="w-4 h-4 text-stone-400" />
                      <span className="text-xs font-bold uppercase tracking-wider text-stone-500">Order Summary</span>
                    </div>
                    <div className="p-4 space-y-3">
                       {items.map(item => (
                         <div key={item.id} className="flex justify-between items-center text-sm">
                            <span className="text-stone-600"><span className="font-semibold text-stone-800">{item.quantity}x</span> {item.name}</span>
                            <span className="font-medium text-stone-800">₹{item.price * item.quantity}</span>
                         </div>
                       ))}
                       <div className="pt-3 border-t border-dashed border-stone-200 flex justify-between items-center">
                          <span className="font-semibold text-stone-800">Total Paid</span>
                          <span className="text-lg font-serif font-bold text-amber-700">₹{totalPrice()}</span>
                       </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100">
                      <div className="flex items-center gap-2 text-amber-800 mb-1">
                        <Clock className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase">Estimated Time</span>
                      </div>
                      <p className="text-xl font-serif font-bold text-amber-900">{estimatedTime}</p>
                    </div>
                    <div className="bg-stone-50 p-4 rounded-2xl border border-stone-100">
                      <div className="flex items-center gap-2 text-stone-500 mb-1">
                        <Banknote className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase">Payment</span>
                      </div>
                      <p className="text-lg font-medium text-stone-800 uppercase text-xs">
                        {paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod === 'upi' ? 'UPI Paid' : 'Card Paid'}
                      </p>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-stone-200 flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-stone-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold uppercase text-stone-500 mb-0.5">Delivering To</p>
                      <p className="text-sm text-stone-700">{orderDetails.name}</p>
                      <p className="text-xs text-stone-500 line-clamp-1">{orderDetails.address || 'Takeaway Pickup'}</p>
                    </div>
                  </div>

                  <p className="text-xs text-center text-stone-400 px-8">
                    An order receipt has been sent to your phone and the restaurant owner has been notified. Thank you for choosing Maa Tara!
                  </p>
                </div>
              )}
            </div>

            {items.length > 0 && checkoutStep !== 'success' && checkoutStep !== 'payment-process' && checkoutStep !== 'sending-notifications' && (
              <div className="p-6 bg-white border-t border-stone-200 space-y-4">
                <div className="flex justify-between items-end">
                  <span className="text-stone-500 font-medium">{checkoutStep === 'cart' ? 'Subtotal' : 'Total Payable'}</span>
                  <span className="text-2xl font-serif font-medium text-stone-800">₹{totalPrice()}</span>
                </div>
                
                {checkoutStep === 'cart' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <a href="tel:+919832104567" className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full border border-amber-600 text-amber-700 font-medium hover:bg-amber-50 transition-colors">
                      <PhoneCall className="w-4 h-4" /> Order via Call
                    </a>
                    <button onClick={() => setCheckoutStep('details')} className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-amber-600 text-white font-medium hover:bg-amber-700 transition-colors shadow-lg shadow-amber-600/20 group">
                      Checkout <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                ) : checkoutStep === 'details' ? (
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setCheckoutStep('cart')} className="px-6 py-3 rounded-full border border-stone-200 text-stone-600 font-medium hover:bg-stone-50 transition-colors">
                      Back
                    </button>
                    <button form="details-form" type="submit" className="flex-1 py-3 px-4 rounded-full bg-amber-600 text-white font-medium hover:bg-amber-700 transition-colors shadow-lg shadow-amber-600/20">
                      Next Step
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-3">
                    <button type="button" onClick={() => setCheckoutStep('details')} className="px-6 py-3 rounded-full border border-stone-200 text-stone-600 font-medium hover:bg-stone-50 transition-colors">
                      Back
                    </button>
                    <button onClick={handlePaymentSubmit} className="flex-1 py-3 px-4 rounded-full bg-stone-900 text-white font-medium hover:bg-stone-800 transition-colors shadow-lg">
                      {paymentMethod === 'cod' ? 'Confirm Order' : `Pay ₹${totalPrice()}`}
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// --- MAIN APP ---

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const totalItemsCount = useCartStore(state => state.totalItems());

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] font-sans text-stone-800 selection:bg-amber-200 selection:text-stone-900">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4 border-b border-stone-200' : 'bg-transparent py-6 border-b border-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-800 shadow-sm p-1 overflow-hidden shrink-0">
              <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling?.classList.remove('hidden'); }} />
              <span className="hidden font-serif text-xl font-bold italic">M</span>
            </div>
            <div className="font-serif text-xl font-bold tracking-tight text-stone-900">
              Maa Tara <span className="font-sans text-xs uppercase tracking-widest text-amber-700 block -mt-1 font-semibold">Restaurant</span>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-8 font-medium text-stone-600">
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-amber-700 transition-colors">Home</button>
              <button onClick={scrollToMenu} className="hover:text-amber-700 transition-colors">Menu</button>
              <button onClick={() => document.getElementById('info')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-amber-700 transition-colors">Location</button>
              <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-amber-700 transition-colors">About</button>
            </div>

            <div className="flex items-center gap-6">
              <a href="tel:+918420789064" className="hidden md:flex items-center gap-2 font-medium text-stone-600 hover:text-amber-700 transition-colors">
                <Phone className="w-4 h-4" />
                Contact Us
              </a>
              
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-3 bg-white hover:bg-stone-50 border border-stone-200 shadow-sm rounded-full text-stone-700 hover:text-amber-700 hover:scale-105 transition-all"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm">
                    {totalItemsCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#EAE5DF]">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-[50%] h-[60%] rounded-full bg-amber-200/40 blur-3xl"></div>
          <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[70%] rounded-full bg-orange-200/30 blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-24">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-300 bg-amber-50/50 text-amber-800 text-sm font-semibold mb-6 uppercase tracking-wider backdrop-blur-sm">
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              4.1 (256+ Reviews)
            </div>
            <h1 className="text-5xl md:text-7xl font-serif leading-[1.1] text-stone-900 mb-6 drop-shadow-sm">
              Taste of tradition <br className="hidden md:block"/>
              <span className="text-amber-700 italic">in every bite.</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-600 mb-10 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
              Experience the authentic flavors of Bengali thali, North Indian delicacies, and quick snacks in a warm, family-friendly atmosphere.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <button 
                onClick={scrollToMenu}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-stone-900 text-white font-medium hover:bg-stone-800 transition-colors shadow-xl shadow-stone-900/20 flex items-center justify-center gap-2 text-lg"
              >
                <UtensilsCrossed className="w-5 h-5" />
                View Menu & Order
              </button>
              <a 
                href="tel:+918420789064"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white border-2 border-stone-200 text-stone-800 font-medium hover:border-stone-300 transition-colors flex items-center justify-center gap-2 text-lg"
              >
                <PhoneCall className="w-5 h-5 text-stone-400" />
                Call to Order
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-stone-900 rounded-[4rem] rotate-3 shadow-2xl"></div>
              <div className="absolute inset-0 bg-stone-800 rounded-[4rem] -rotate-3 border-8 border-[#FAF9F6] flex flex-col items-center justify-center text-white overflow-hidden shadow-inner">
                <img src="/cover.jpg" alt="Dish Preview" className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity" />
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#fff 2px, transparent 2px)", backgroundSize: "30px 30px" }}></div>
                <div className="relative z-10 flex flex-col items-center justify-center p-8 text-center bg-stone-900/60 rounded-3xl backdrop-blur-md m-8 border border-white/20">
                  <ChefHat className="w-20 h-20 mb-4 text-amber-400" />
                  <h3 className="font-serif text-3xl italic mb-2 text-white drop-shadow-md">Authentic Recipes</h3>
                  <p className="font-sans uppercase tracking-[0.2em] text-xs text-stone-300">Since 2016</p>
                </div>
              </div>
              
              {/* Floating review badge */}
              <div className="absolute -bottom-8 -left-8 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 border border-stone-100 transform -rotate-6">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <span className="font-serif font-bold text-amber-700 text-xl">"</span>
                </div>
                <div>
                  <p className="font-serif italic text-stone-800 text-sm max-w-[150px]">Amazing fish curry & rice, homely taste.</p>
                  <p className="text-xs text-stone-500 mt-1 uppercase font-semibold">— Aniket P.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Info Section */}
      <section id="info" className="py-16 bg-white border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-stone-200">
            <div className="flex flex-col items-center md:items-start p-6">
              <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center mb-4 text-amber-700">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-medium text-stone-800 mb-2">Location</h3>
              <p className="text-stone-500">45 College Street, Near Ghurni More<br/>Krishnanagar, West Bengal 741103</p>
            </div>
            
            <div className="flex flex-col items-center md:items-start p-6">
              <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center mb-4 text-amber-700">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-medium text-stone-800 mb-2">Services</h3>
              <p className="text-stone-500">Dine-in • Takeaway<br/>Home Delivery (within 5km)</p>
            </div>

            <div className="flex flex-col items-center md:items-start p-6">
              <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center mb-4 text-amber-700">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-medium text-stone-800 mb-2">Contact</h3>
              <p className="text-stone-500">+91 84207 89064<br/>maatara.restaurant@gmail.com</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Menu */}
      <MenuSection />

      {/* Footer */}
      <footer id="about" className="bg-stone-900 text-stone-400 py-16 border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="font-serif text-2xl font-bold tracking-tight text-white mb-4">
              Maa Tara <span className="font-sans text-xs uppercase tracking-widest text-amber-600 block mt-1 font-semibold">Restaurant</span>
            </div>
            <p className="max-w-md text-stone-400 mb-6 leading-relaxed">
              Serving the authentic taste of Bengal and North India since 2016. Founded by Subhendu Chakraborty. A perfect place for family gatherings and delicious meals.
            </p>
            <div className="flex gap-4">
              <span className="px-3 py-1 bg-stone-800 rounded-full text-xs font-medium text-stone-300 border border-stone-700">Cash</span>
              <span className="px-3 py-1 bg-stone-800 rounded-full text-xs font-medium text-stone-300 border border-stone-700">UPI</span>
              <span className="px-3 py-1 bg-stone-800 rounded-full text-xs font-medium text-stone-300 border border-stone-700">Cards</span>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3">
              <li><button onClick={scrollToMenu} className="hover:text-amber-500 transition-colors">Menu</button></li>
              <li><button className="hover:text-amber-500 transition-colors">About Us</button></li>
              <li><button className="hover:text-amber-500 transition-colors">Contact</button></li>
              <li><button className="hover:text-amber-500 transition-colors">Party Orders</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">Opening Hours</h4>
            <ul className="space-y-3">
              <li className="flex justify-between"><span>Mon - Sun:</span> <span>11:00 AM - 10:30 PM</span></li>
            </ul>
            <div className="mt-8">
              <a href="tel:+918420789064" className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 transition-colors">
                <PhoneCall className="w-4 h-4" /> +91 84207 89064
              </a>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© {new Date().getFullYear()} Maa Tara Family Restaurant. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed for taste, built with love.</p>
        </div>
      </footer>

      {/* Cart Drawer Overlay */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}

export default App;
