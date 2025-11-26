import React, { useContext, useState, useMemo } from 'react';
import { AppContext } from '../App';
import { Product, ProductCategory, OrderItem, OrderSource, PaymentMethod, OrderStatus, Order } from '../types';
import { Search, Plus, Minus, Trash2, User, CreditCard, Banknote, Smartphone, ShoppingCart, MapPin, Hash } from 'lucide-react';

export default function POS() {
  const context = useContext(AppContext);
  if (!context) return null;

  const { products, addOrder } = context;
  
  // Local State for current order being built
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Checkout Modal State
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [orderSource, setOrderSource] = useState<OrderSource>(OrderSource.LOCAL);
  const [tableNumber, setTableNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.CASH);
  const [notes, setNotes] = useState('');

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCategory = selectedCategory === 'ALL' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch && p.available;
    });
  }, [products, selectedCategory, searchQuery]);

  // Cart logic
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item => item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { productId: product.id, productName: product.name, price: product.price, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.productId === productId) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setIsCheckoutOpen(true);
  };

  const confirmOrder = () => {
    const newOrder: Order = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      customerName: customerName || 'Cliente General',
      items: cart,
      total: cartTotal,
      status: OrderStatus.NEW,
      source: orderSource,
      createdAt: new Date(),
      paymentMethod: paymentMethod,
      notes: notes,
      tableNumber: orderSource === OrderSource.LOCAL ? tableNumber : undefined
    };
    
    addOrder(newOrder);
    setCart([]);
    setIsCheckoutOpen(false);
    setCustomerName('');
    setNotes('');
    setTableNumber('');
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] gap-6">
      {/* Left Side: Product Selection */}
      <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Header & Filter */}
        <div className="p-4 border-b border-gray-100 bg-white sticky top-0 z-10">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar producto..."
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {['ALL', ...Object.values(ProductCategory)].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat as ProductCategory | 'ALL')}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === cat 
                    ? 'bg-orange-600 text-white shadow-md' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat === 'ALL' ? 'Todos' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredProducts.map(product => (
              <button
                key={product.id}
                onClick={() => addToCart(product)}
                className="bg-white p-3 rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100 flex flex-col items-center text-center group active:scale-95"
              >
                <div className="w-24 h-24 mb-3 overflow-hidden rounded-full border-2 border-gray-50 group-hover:border-orange-200 transition-colors">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-bold text-gray-800 text-sm mb-1 line-clamp-2">{product.name}</h3>
                <span className="text-orange-600 font-bold">${product.price.toFixed(2)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side: Current Order (Cart) */}
      <div className="w-96 bg-white rounded-2xl shadow-xl border border-gray-200 flex flex-col flex-shrink-0">
        <div className="p-5 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">Orden Actual</h2>
          <p className="text-sm text-gray-400">Agrega productos del menú</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 opacity-50">
              <ShoppingCart size={48} className="mb-2" />
              <p>El carrito está vacío</p>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div key={`${item.productId}-${idx}`} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg group">
                 <div className="flex-1">
                   <h4 className="font-semibold text-gray-800 text-sm">{item.productName}</h4>
                   <p className="text-xs text-gray-500">${item.price.toFixed(2)} c/u</p>
                 </div>
                 
                 <div className="flex items-center gap-2 bg-white rounded-lg shadow-sm px-1 py-1">
                    <button onClick={() => updateQuantity(item.productId, -1)} className="p-1 hover:bg-gray-100 rounded text-orange-600"><Minus size={14} /></button>
                    <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.productId, 1)} className="p-1 hover:bg-gray-100 rounded text-green-600"><Plus size={14} /></button>
                 </div>

                 <button onClick={() => removeFromCart(item.productId)} className="text-gray-300 hover:text-red-500 transition-colors">
                   <Trash2 size={16} />
                 </button>
              </div>
            ))
          )}
        </div>

        <div className="p-5 bg-gray-50 border-t border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-500 font-medium">Total a Pagar</span>
            <span className="text-3xl font-bold text-gray-900">${cartTotal.toFixed(2)}</span>
          </div>
          
          <button 
            disabled={cart.length === 0}
            onClick={handleCheckout}
            className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-300 text-white font-bold py-4 rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <span>Cobrar</span>
            <span className="bg-white/20 px-2 py-0.5 rounded text-sm">${cartTotal.toFixed(2)}</span>
          </button>
        </div>
      </div>

      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-[500px] shadow-2xl p-6 animate-in fade-in zoom-in duration-200">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Finalizar Pedido</h2>
            
            <div className="space-y-4">
              {/* Origen y Mesa */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Origen</label>
                   <div className="relative">
                     <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                     <select 
                       value={orderSource} 
                       onChange={(e) => setOrderSource(e.target.value as OrderSource)}
                       className="w-full pl-10 p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
                     >
                       {Object.values(OrderSource).map(src => (
                         <option key={src} value={src}>{src}</option>
                       ))}
                     </select>
                   </div>
                </div>
                
                {orderSource === OrderSource.LOCAL && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nº Mesa</label>
                    <div className="relative">
                      <Hash className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        type="text"
                        value={tableNumber}
                        onChange={(e) => setTableNumber(e.target.value)}
                        placeholder="Ej: 4"
                        className="w-full pl-10 p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del Cliente</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="text" 
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                    placeholder="Consumidor Final"
                  />
                </div>
              </div>

              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Método de Pago</label>
                 <select 
                   value={paymentMethod}
                   onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                   className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-500"
                 >
                   {Object.values(PaymentMethod).map(pm => (
                     <option key={pm} value={pm}>{pm}</option>
                   ))}
                 </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notas de Cocina</label>
                <textarea 
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg h-24 resize-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Ej: Sin cebolla en la ensalada..."
                />
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button 
                onClick={() => setIsCheckoutOpen(false)}
                className="flex-1 py-3 text-gray-600 font-semibold hover:bg-gray-100 rounded-xl transition-colors"
              >
                Cancelar
              </button>
              <button 
                onClick={confirmOrder}
                className="flex-1 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-lg transition-colors"
              >
                Confirmar (${cartTotal.toFixed(2)})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}