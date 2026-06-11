import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  UtensilsCrossed, ShoppingBag, MapPin, Phone, Star, 
  Clock, ChefHat, PhoneCall, Search, X, Plus, Minus, CheckCircle2,
  CreditCard, Smartphone, Banknote, Loader2, ChevronRight, ReceiptText, MessageSquare,
  MessageCircle
} from 'lucide-react';
import { create } from 'zustand';

// --- DATA TYPES & MENU DATA ---
const SOBER_IMAGES = [
  "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=2087&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1544333346-60144f86055d?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1633337474564-1d9478ca4e2e?q=80&w=2071&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1552590635-27c2c2128b15?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517244681291-4d9d5dfad268?q=80&w=2070&auto=format&fit=crop"
];

// Helper to generate WhatsApp message
const generateWhatsAppMessage = (items: CartItem[], total: number, details: any) => {
  const orderId = Math.random().toString(36).substr(2, 6).toUpperCase();
  const itemList = items.map(i => `• ${i.name} (${i.quantity}x) - ₹${i.price * i.quantity}`).join('\n');
  
  const message = `*NEW ORDER - Maa Tara Restaurant*\n` +
    `----------------------------\n` +
    `*Order ID:* #${orderId}\n` +
    `*Customer:* ${details.name}\n` +
    `*Phone:* ${details.phone}\n` +
    `*Address:* ${details.address || 'Takeaway'}\n` +
    `*Type:* ${details.type.toUpperCase()}\n` +
    `----------------------------\n` +
    `*ITEMS:*\n${itemList}\n` +
    `----------------------------\n` +
    `*Total Amount:* ₹${total}\n` +
    `----------------------------\n` +
    `Please confirm receipt of this order.`;
    
  return `https://wa.me/918420789064?text=${encodeURIComponent(message)}`;
};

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
  orderStatus: 'none' | 'received' | 'preparing' | 'on-the-way' | 'delivered';
  setOrderStatus: (status: 'none' | 'received' | 'preparing' | 'on-the-way' | 'delivered') => void;
  addItem: (item: MenuItem) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  orderStatus: 'none',
  setOrderStatus: (status) => set({ orderStatus: status }),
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
  clearCart: () => set({ items: [], orderStatus: 'none' }),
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
    <section id="menu" className="py-32 bg-[#FDFCFB]">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 text-amber-800 font-bold text-[10px] uppercase tracking-[0.4em] mb-4">
               <div className="w-12 h-[1px] bg-amber-800"></div>
               Selection d'Excellence
            </div>
            <h2 className="text-6xl md:text-7xl font-serif text-stone-900 mb-6 tracking-tighter">The Menu.</h2>
            <p className="text-stone-500 font-light text-xl leading-relaxed">Each plate is an artisanal composition of heritage flavors, meticulously curated for the discerning palate.</p>
          </div>
          
          <div className="w-full md:w-96 relative group">
            <Search className="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-stone-300 group-focus-within:text-stone-900 transition-colors" />
            <input 
              type="text" 
              placeholder="Search for a specific flavor..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-6 py-4 rounded-full bg-stone-50 border border-stone-100 focus:outline-none focus:bg-white focus:border-stone-900/10 focus:ring-4 focus:ring-stone-900/5 transition-all text-sm font-medium"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-20">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500 ${
                activeCategory === cat 
                  ? 'bg-stone-900 text-white shadow-2xl shadow-stone-900/20 scale-105' 
                  : 'text-stone-400 border border-stone-100 hover:border-stone-900 hover:text-stone-900 bg-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
          <AnimatePresence mode="popLayout">
            {filteredMenu.map((item, index) => {
              const qty = getItemQuantity(item.id);
              
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.6, delay: index * 0.05, ease: "circOut" }}
                  key={item.id}
                  className="group flex flex-col"
                >
                  <div className="relative aspect-[16/10] rounded-[2rem] overflow-hidden mb-6 bg-stone-50 shadow-sm group-hover:shadow-xl group-hover:shadow-stone-900/5 transition-all duration-700">
                    {item.image && (
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    <div className="absolute top-4 left-4">
                       <span className={`px-2.5 py-1 rounded-full text-[8px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md ${item.type === 'veg' ? 'bg-green-600/60' : 'bg-red-600/60'}`}>
                         {item.type}
                       </span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col flex-1 px-4">
                    <div className="flex justify-between items-baseline gap-4 mb-2">
                      <h3 className="text-2xl font-serif text-stone-900 leading-tight">
                        {item.name}
                      </h3>
                      <span className="text-lg font-serif font-bold text-stone-900">₹{item.price}</span>
                    </div>
                    <p className="text-stone-400 font-light text-sm line-clamp-2 mb-6 leading-relaxed">
                      {item.description}
                    </p>
                    
                    <div className="mt-auto">
                       {qty === 0 ? (
                        <button 
                          onClick={() => addItem(item)}
                          className="group/btn relative w-full py-4.5 rounded-2xl bg-white border border-stone-200 text-stone-900 text-[10px] font-bold uppercase tracking-[0.2em] overflow-hidden transition-all duration-500 hover:border-stone-900 hover:shadow-lg"
                        >
                          <span className="relative z-10">Add to Order</span>
                          <div className="absolute inset-0 bg-stone-900 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500"></div>
                          <span className="absolute inset-0 z-20 flex items-center justify-center text-white opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500">Add to Order</span>
                        </button>
                      ) : (
                        <div className="flex items-center justify-between bg-stone-900 rounded-2xl p-1.5 shadow-xl shadow-stone-900/20">
                          <button 
                            onClick={() => updateQuantity(item.id, qty - 1)}
                            className="p-3 text-white/50 hover:text-white hover:bg-white/10 rounded-xl transition-all"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-bold text-white text-[10px] uppercase tracking-widest">{qty} Ordered</span>
                          <button 
                            onClick={() => updateQuantity(item.id, qty + 1)}
                            className="p-3 text-white/50 hover:text-white hover:bg-white/10 rounded-xl transition-all"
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
          <div className="text-center py-32">
            <Search className="w-12 h-12 text-stone-100 mx-auto mb-6" />
            <p className="text-stone-400 font-serif italic text-xl">No flavors found in this corner...</p>
          </div>
        )}
      </div>
    </section>
  );
}

function OrderTracking({ status }: { status: string }) {
  const steps = [
    { id: 'received', label: 'Order Received', icon: ShoppingBag },
    { id: 'preparing', label: 'Preparing', icon: UtensilsCrossed },
    { id: 'on-the-way', label: 'Out for Delivery', icon: MapPin },
    { id: 'delivered', label: 'Delivered', icon: CheckCircle2 },
  ];

  const currentStepIndex = steps.findIndex(s => s.id === status);

  return (
    <div className="py-6 space-y-8">
      <div className="relative">
        <div className="absolute top-5 left-0 w-full h-[2px] bg-stone-100 -z-10"></div>
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
          className="absolute top-5 left-0 h-[2px] bg-amber-600 -z-10 transition-all duration-1000"
        />
        
        <div className="flex justify-between items-start">
          {steps.map((step, idx) => {
            const isCompleted = idx < currentStepIndex;
            const isActive = idx === currentStepIndex;
            const Icon = step.icon;

            return (
              <div key={step.id} className="flex flex-col items-center gap-3 w-1/4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 border-4 ${
                  isCompleted 
                    ? 'bg-amber-600 border-amber-50 shadow-lg shadow-amber-600/20 text-white' 
                    : isActive 
                      ? 'bg-white border-amber-600 border-[3px] text-amber-600 animate-pulse' 
                      : 'bg-white border-stone-100 text-stone-300'
                }`}>
                  {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                </div>
                <span className={`text-[9px] font-bold uppercase tracking-widest text-center ${
                  isActive ? 'text-amber-800' : isCompleted ? 'text-stone-600' : 'text-stone-300'
                }`}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function CartDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { items, updateQuantity, totalPrice, clearCart, orderStatus, setOrderStatus } = useCartStore();
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'details' | 'payment-method' | 'payment-process' | 'sending-notifications' | 'success'>('cart');
  const [orderDetails, setOrderDetails] = useState({ name: '', phone: '', address: '', type: 'delivery' });
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('cod');
  const [isProcessing, setIsProcessing] = useState(false);
  const [notificationStatus, setNotificationStatus] = useState({ customer: 'pending', owner: 'pending' });

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutStep('payment-method');
  };

  const simulateOrderTracking = () => {
    setOrderStatus('received');
    
    // Status Transition Simulation
    setTimeout(() => {
      setOrderStatus('preparing');
      setTimeout(() => {
        setOrderStatus('on-the-way');
        setTimeout(() => {
          setOrderStatus('delivered');
        }, 8000);
      }, 7000);
    }, 5000);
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
          simulateOrderTracking();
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
            transition={{ type: 'spring', bounce: 0, duration: 0.6 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-white shadow-3xl z-50 flex flex-col font-sans border-l border-stone-100"
          >
            <div className="flex items-center justify-between p-8 border-b border-stone-100">
              <div>
                <h2 className="text-2xl font-serif text-stone-900">
                  {checkoutStep === 'success' ? 'Bon Appétit' : 
                   checkoutStep === 'sending-notifications' ? 'Finalizing' :
                   checkoutStep === 'payment-process' ? 'Verifying' :
                   checkoutStep === 'payment-method' ? 'Payment' :
                   checkoutStep === 'details' ? 'Delivery' : 'Cart'}
                </h2>
                <p className="text-[10px] uppercase tracking-widest text-stone-400 mt-1 font-bold">Maa Tara Gastronomy</p>
              </div>
              <button onClick={resetAndClose} className="w-10 h-10 flex items-center justify-center hover:bg-stone-50 rounded-full transition-colors group">
                <X className="w-5 h-5 text-stone-400 group-hover:text-stone-900 transition-colors" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-8 py-10 scrollbar-hide">
              {checkoutStep === 'cart' && (
                <>
                  {items.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                      <div className="w-20 h-20 rounded-full bg-stone-50 flex items-center justify-center text-stone-200">
                        <ShoppingBag className="w-10 h-10" />
                      </div>
                      <div>
                        <p className="text-stone-900 font-serif text-xl">Your cart is quiet.</p>
                        <p className="text-stone-400 text-sm mt-1">Shall we add some flavor?</p>
                      </div>
                      <button onClick={onClose} className="px-8 py-3 bg-stone-900 text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:scale-105 transition-transform">Start Browsing</button>
                    </div>
                  ) : (
                    <div className="space-y-10">
                      {items.map((item) => (
                        <div key={item.id} className="flex gap-6 items-start group">
                          <div className="w-20 h-24 rounded-2xl overflow-hidden bg-stone-100 shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-serif text-lg text-stone-900 mb-1">{item.name}</h4>
                            <p className="text-xs text-stone-400 uppercase tracking-widest font-bold">₹{item.price} per unit</p>
                            
                            <div className="flex items-center gap-4 mt-4">
                              <div className="flex items-center gap-3 bg-stone-50 rounded-full px-3 py-1.5 border border-stone-100">
                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-stone-300 hover:text-stone-900 transition-colors">
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="w-4 text-center text-xs font-bold text-stone-900">{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-stone-300 hover:text-stone-900 transition-colors">
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <span className="text-stone-900 font-serif font-bold ml-auto">₹{item.price * item.quantity}</span>
                            </div>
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
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center shadow-inner relative">
                      <CheckCircle2 className="w-10 h-10" />
                      <motion.div 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1.5, opacity: 0 }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="absolute inset-0 bg-green-200 rounded-full -z-10"
                      />
                    </div>
                    <div>
                      <h3 className="text-3xl font-serif text-stone-800 mb-2">Order Confirmed!</h3>
                      <p className="text-stone-500 text-sm">
                        Hooray! Your meal is being prepared by our chefs.
                      </p>
                    </div>
                  </div>

                  <div className="bg-stone-50/50 rounded-[2.5rem] p-6 border border-stone-100 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                       <Clock className="w-20 h-20" />
                    </div>
                    <h4 className="text-[10px] uppercase tracking-[0.3em] text-stone-400 font-bold mb-6 flex items-center gap-2">
                       <Loader2 className="w-3 h-3 animate-spin text-amber-600" /> Real-time Tracking
                    </h4>
                    <OrderTracking status={orderStatus} />
                    
                    <div className="mt-4 pt-6 border-t border-stone-100 flex items-center justify-between">
                       <span className="text-xs text-stone-500 font-medium italic">
                         {orderStatus === 'received' && 'We have received your order.'}
                         {orderStatus === 'preparing' && 'Chef is crafting your selection...'}
                         {orderStatus === 'on-the-way' && 'Out for delivery! Almost there.'}
                         {orderStatus === 'delivered' && 'Delivered. Enjoy your meal!'}
                       </span>
                       <span className="text-[10px] font-bold text-amber-800 uppercase tracking-widest">{estimatedTime} left</span>
                    </div>
                  </div>

                  {/* Confirmation Notifications Details */}
                  <div className="grid grid-cols-1 gap-3">
                    <a 
                      href={generateWhatsAppMessage(items, totalPrice(), orderDetails)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-5 rounded-3xl bg-green-600 text-white shadow-xl shadow-green-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                         <MessageCircle className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-0.5 opacity-80">Action Required</p>
                        <p className="text-sm font-bold">Dispatch Order to Kitchen</p>
                        <p className="text-[10px] opacity-70 mt-1">Send summary to +91 84207 89064 via WhatsApp</p>
                      </div>
                      <ChevronRight className="w-4 h-4 opacity-50" />
                    </a>

                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-stone-100 shadow-sm">
                      <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
                         <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-bold uppercase tracking-wider text-stone-900 mb-0.5">Order Verified</p>
                        <p className="text-xs text-stone-500">Your local session is now active.</p>
                      </div>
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
  const [previewIndex, setPreviewIndex] = useState(0);
  const totalItemsCount = useCartStore(state => state.totalItems());

  // Filter menu items that have images for the hero slideshow
  const heroImages = [
    ...menuData.filter(item => item.image && !item.image.includes('placeholder')).map(item => item.image as string),
    ...SOBER_IMAGES
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Slideshow timer
    const slideTimer = setInterval(() => {
      setPreviewIndex(prev => (prev + 1) % heroImages.length);
    }, 4000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(slideTimer);
    };
  }, [heroImages.length]);

  const scrollToMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] font-sans text-stone-900 selection:bg-amber-100 selection:text-stone-900">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-40 transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.03)] py-3 border-b border-stone-100' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-stone-900 flex items-center justify-center p-2 shadow-lg shadow-stone-900/10 overflow-hidden shrink-0">
              <img src="/logo.png" alt="Logo" className="w-full h-full object-contain invert" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling?.classList.remove('hidden'); }} />
              <span className="hidden font-serif text-xl font-bold italic text-white">M</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold tracking-tight text-stone-900 leading-none">Maa Tara</span>
              <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-amber-700 font-bold">Est. 2016</span>
            </div>
          </div>
          
          <div className="flex items-center gap-10">
            <div className="hidden lg:flex items-center gap-10 font-medium text-stone-500 text-sm tracking-wide">
              {['Home', 'Menu', 'Location', 'About'].map((item) => (
                <button 
                  key={item}
                  onClick={() => {
                    const id = item.toLowerCase();
                    if (item === 'Home') window.scrollTo({ top: 0, behavior: 'smooth' });
                    else document.getElementById(id === 'location' ? 'info' : id)?.scrollIntoView({ behavior: 'smooth' });
                  }} 
                  className="hover:text-stone-900 transition-colors relative group py-2"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-600 transition-all duration-300 group-hover:w-full"></span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <a href="tel:+918420789064" className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200 transition-all text-sm font-semibold">
                <Phone className="w-3.5 h-3.5" />
                +91 84207 89064
              </a>
              
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 bg-white hover:bg-stone-900 hover:text-white border border-stone-200 shadow-sm rounded-xl transition-all duration-300 transform active:scale-95"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full ring-4 ring-white shadow-lg">
                    {totalItemsCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center pt-20 overflow-hidden bg-[#FDFCFB]">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-stone-50/50 -z-10 hidden lg:block"></div>
        
        <div className="max-w-7xl mx-auto px-8 w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 md:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="md:col-span-1 lg:col-span-6 z-10"
          >
            <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 text-[11px] font-bold uppercase tracking-[0.2em] mb-8 animate-fade-in border border-amber-100 shadow-sm">
              <ChefHat className="w-3.5 h-3.5" />
              Krishnanagar's Finest
            </div>
            <h1 className="text-6xl md:text-8xl font-serif leading-[0.95] text-stone-900 mb-8 tracking-tighter">
              A Culinary <br/>
              <span className="text-amber-800 italic underline decoration-stone-200 underline-offset-8">Odyssey.</span>
            </h1>
            <p className="text-lg text-stone-500 mb-12 max-w-lg font-light leading-relaxed">
              Where heritage recipes meet modern hospitality. We invite you to a journey through the heart of Bengal and the vibrant spices of the North.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <button 
                onClick={scrollToMenu}
                className="group relative px-10 py-5 bg-stone-900 text-white font-semibold rounded-2xl hover:bg-stone-800 transition-all shadow-2xl shadow-stone-900/10 flex items-center gap-3 overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                <UtensilsCrossed className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                Reserve Tastes
              </button>
              <a 
                href="#menu"
                onClick={(e) => { e.preventDefault(); scrollToMenu(); }}
                className="text-stone-400 hover:text-stone-900 font-bold text-sm uppercase tracking-widest flex items-center gap-2 transition-colors py-4"
              >
                Explore Menu
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
            
            <div className="mt-20 flex gap-12 items-center grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
               <div className="flex flex-col">
                  <span className="text-2xl font-serif font-bold text-stone-900">4.1+</span>
                  <span className="text-[10px] uppercase tracking-widest font-bold">Google Rating</span>
               </div>
               <div className="h-8 w-[1px] bg-stone-200"></div>
               <div className="flex flex-col">
                  <span className="text-2xl font-serif font-bold text-stone-900">10k+</span>
                  <span className="text-[10px] uppercase tracking-widest font-bold">Happy Diners</span>
               </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="md:col-span-1 lg:col-span-6 relative h-[450px] md:h-[600px] flex items-center justify-center pt-10"
          >
            {/* Minimal Background abstract element */}
            <div className="absolute inset-0 flex items-center justify-center -z-10 scale-125 md:scale-150">
               <div className="w-64 h-64 md:w-96 md:h-96 rounded-full border border-stone-100 animate-slow-spin"></div>
            </div>

            <div className="relative w-full h-full">
              {/* Main Image Frame - High Modernity */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[380px] h-[380px] md:h-[480px] z-20">
                <div className="absolute inset-4 bg-stone-900/5 blur-3xl rounded-[4rem]"></div>
                <div className="absolute inset-0 bg-white rounded-[2.5rem] md:rounded-[3rem] border border-stone-100 overflow-hidden shadow-2xl relative">
                  <AnimatePresence mode="wait">
                    <motion.img 
                      key={previewIndex}
                      src={heroImages[previewIndex]} 
                      alt="Main Dish" 
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.2, ease: "anticipate" }}
                      className="w-full h-full object-cover" 
                    />
                  </AnimatePresence>
                  
                  <div className="absolute top-6 right-6 z-10">
                     <div className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-stone-900 letter-spacing shadow-sm border border-white/50 uppercase tracking-widest">
                        Freshly Prepared
                     </div>
                  </div>
                </div>
              </div>

              {/* Modern Grid/Collage Accents */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-12 left-[-20px] w-48 h-48 rounded-[2.5rem] overflow-hidden border-[10px] border-white shadow-xl z-30"
              >
                <img 
                  src={heroImages[(previewIndex + 1) % heroImages.length]} 
                  className="w-full h-full object-cover" 
                  alt="Side Dish 1"
                />
              </motion.div>

              <motion.div 
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-16 right-[-20px] w-52 h-52 rounded-[3.5rem] border-[10px] border-white shadow-xl z-30 overflow-hidden"
              >
                <img 
                  src={heroImages[(previewIndex + 2) % heroImages.length]} 
                  className="w-full h-full object-cover" 
                  alt="Side Dish 2"
                />
              </motion.div>

              {/* Floating review badge - Refined */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute -bottom-6 left-12 bg-stone-900 text-white px-8 py-5 rounded-2xl shadow-3xl z-40 max-w-[240px] border border-white/10 backdrop-blur-md hover:scale-105 transition-transform"
              >
                <div className="flex gap-1 mb-2">
                   {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 text-amber-500 fill-amber-500" />)}
                </div>
                <p className="font-serif italic text-white text-base leading-snug">"Homely taste, just like my mom's cooking."</p>
                <p className="text-[10px] text-stone-400 mt-2 uppercase font-bold tracking-widest">— Rahul K.</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Info Section - High End Boutique Style */}
      <section id="info" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border border-stone-100 rounded-[3rem] overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-stone-100">
            {[
              { icon: MapPin, title: 'Heritage Site', desc: '45 College Street, Near Ghurni More, Krishnanagar, 741103', sub: 'The heart of Nadia' },
              { icon: Clock, title: 'Open Hours', desc: 'Mon - Sun: 11:00 AM - 10:30 PM', sub: 'Closed on major festivals' },
              { icon: Phone, title: 'Connect', desc: '+91 84207 89064', sub: 'Direct line to concierge' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center p-12 hover:bg-stone-50 transition-colors duration-500">
                <div className="w-16 h-16 rounded-full bg-stone-900 flex items-center justify-center mb-8 text-white shadow-xl shadow-stone-900/10">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-stone-900 mb-4">{item.title}</h3>
                <p className="text-stone-500 font-light text-lg mb-2">{item.desc}</p>
                <p className="text-[10px] uppercase tracking-widest font-bold text-amber-800 leading-none">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Menu */}
      <MenuSection />

      {/* Footer - Symmetrically Sophisticated */}
      <footer id="about" className="bg-[#11100F] text-stone-500 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center p-2.5">
                  <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-2xl font-bold text-white leading-none">Maa Tara</span>
                  <span className="text-[10px] uppercase tracking-[0.4em] text-amber-700 font-bold mt-1">Gastronomy</span>
                </div>
              </div>
              <p className="text-lg text-stone-400 font-light max-w-sm mb-10 leading-relaxed">
                Crafting culinary legacies since 2016. Every dish is a tribute to the timeless traditions of Bengal and Northern India.
              </p>
              <div className="flex gap-3">
                {['Mastercard', 'Visa', 'UPI', 'Amex'].map(tag => (
                  <span key={tag} className="px-4 py-1.5 rounded-full border border-stone-800 text-[10px] uppercase tracking-widest font-medium text-stone-400">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-white text-[11px] font-bold uppercase tracking-[0.3em] mb-10">Navigation</h4>
              <ul className="space-y-4">
                {['Home', 'Our Story', 'Menu', 'Location'].map(link => (
                  <li key={link}>
                    <button className="text-sm hover:text-white transition-colors duration-300">{link}</button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="text-white text-[11px] font-bold uppercase tracking-[0.3em] mb-10">Legal</h4>
              <ul className="space-y-4">
                {['Privacy', 'Terms', 'Ordering', 'Licenses'].map(link => (
                  <li key={link}>
                    <button className="text-sm hover:text-white transition-colors duration-300">{link}</button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <div className="p-8 rounded-[2rem] bg-stone-900 border border-stone-800 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 blur-3xl rounded-full"></div>
                <h4 className="text-white text-lg font-serif mb-6">Concierge</h4>
                <a href="tel:+918420789064" className="flex items-center gap-4 text-white group-hover:scale-105 transition-transform duration-500">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-amber-600" />
                  </div>
                  <span className="text-lg font-serif font-bold text-stone-100">+91 84207 89064</span>
                </a>
                <p className="mt-4 text-xs text-stone-500 leading-relaxed font-light">Available Mon - Sun for reservations and party bookings.</p>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-stone-900 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-xs text-stone-600 uppercase tracking-widest font-bold">
              &copy; {new Date().getFullYear()} Maa Tara Restaurant. All Rights Reserved.
            </p>
            <div className="flex gap-8">
              <a href="#" className="text-xs uppercase tracking-widest font-bold hover:text-white transition-colors">Instagram</a>
              <a href="#" className="text-xs uppercase tracking-widest font-bold hover:text-white transition-colors">Facebook</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Cart Drawer Overlay */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}

export default App;
