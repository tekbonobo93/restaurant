import React, { useState, useEffect, useMemo } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UtensilsCrossed, 
  ChefHat, 
  Settings, 
  LogOut, 
  Menu as MenuIcon,
  ShoppingCart,
  TrendingUp
} from 'lucide-react';

// Components
import POS from './pages/POS';
import KitchenDisplay from './pages/KitchenDisplay';
import OrdersDashboard from './pages/OrdersDashboard';
import MenuManager from './pages/MenuManager';
import Reports from './pages/Reports';

// Types and Constants
import { Order, Product, Role, OrderStatus } from './types';
import { INITIAL_PRODUCTS, MOCK_ORDERS } from './constants';

// --- Global State Context (Simulating a Store) ---
interface AppContextType {
  orders: Order[];
  products: Product[];
  role: Role;
  setRole: (role: Role) => void;
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
}

export const AppContext = React.createContext<AppContextType | null>(null);

const Sidebar = ({ role, setRole }: { role: Role, setRole: (r: Role) => void }) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path ? 'bg-orange-600 text-white shadow-lg shadow-orange-900/20' : 'text-gray-400 hover:bg-gray-800 hover:text-white transition-all';

  return (
    <div className="w-64 bg-gray-900 min-h-screen flex flex-col fixed left-0 top-0 z-50 border-r border-gray-800">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-2 rounded-lg shadow-lg shadow-orange-900/20">
          <UtensilsCrossed className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight leading-none">ASADOS</h1>
          <span className="text-orange-500 text-sm font-bold tracking-widest">MASTER</span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {(role === 'ADMIN' || role === 'CASHIER') && (
          <>
            <Link to="/pos" className={`flex items-center gap-3 px-4 py-3 rounded-xl ${isActive('/pos')}`}>
              <ShoppingCart size={20} />
              <span className="font-medium">Nueva Orden</span>
            </Link>
            <Link to="/orders" className={`flex items-center gap-3 px-4 py-3 rounded-xl ${isActive('/orders')}`}>
              <LayoutDashboard size={20} />
              <span className="font-medium">Tablero Pedidos</span>
            </Link>
          </>
        )}

        {(role === 'ADMIN' || role === 'KITCHEN') && (
          <Link to="/kitchen" className={`flex items-center gap-3 px-4 py-3 rounded-xl ${isActive('/kitchen')}`}>
            <ChefHat size={20} />
            <span className="font-medium">Cocina (KDS)</span>
          </Link>
        )}

        {role === 'ADMIN' && (
          <>
            <div className="pt-4 pb-2">
              <p className="px-4 text-xs font-bold text-gray-600 uppercase tracking-wider">Administración</p>
            </div>
            <Link to="/menu" className={`flex items-center gap-3 px-4 py-3 rounded-xl ${isActive('/menu')}`}>
              <MenuIcon size={20} />
              <span className="font-medium">Menú</span>
            </Link>
            <Link to="/reports" className={`flex items-center gap-3 px-4 py-3 rounded-xl ${isActive('/reports')}`}>
              <TrendingUp size={20} />
              <span className="font-medium">Reportes</span>
            </Link>
          </>
        )}
      </nav>

      <div className="p-4 border-t border-gray-800 bg-gray-900/50">
        <div className="px-2">
          <p className="text-xs font-bold text-gray-500 uppercase mb-3 flex items-center gap-2">
            <Settings size={14} /> 
            Simular Rol
          </p>
          <div className="space-y-2">
            {(['ADMIN', 'CASHIER', 'KITCHEN'] as Role[]).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`w-full px-3 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-between group ${
                  role === r 
                    ? 'bg-orange-600 text-white shadow-lg shadow-orange-900/20' 
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-200'
                }`}
              >
                {r}
                {role === r && <span className="block w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [role, setRole] = useState<Role>('ADMIN');

  const addOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  const addProduct = (product: Product) => {
    setProducts(prev => [...prev, product]);
  };

  const updateProduct = (product: Product) => {
    setProducts(prev => prev.map(p => p.id === product.id ? product : p));
  };

  const contextValue = useMemo(() => ({
    orders,
    products,
    role,
    setRole,
    addOrder,
    updateOrderStatus,
    addProduct,
    updateProduct
  }), [orders, products, role]);

  return (
    <AppContext.Provider value={contextValue}>
      <HashRouter>
        <div className="flex min-h-screen bg-gray-50">
          <Sidebar role={role} setRole={setRole} />
          
          <main className="flex-1 ml-64 p-8 overflow-y-auto h-screen">
            <Routes>
              <Route path="/" element={<Navigate to="/pos" replace />} />
              <Route path="/pos" element={<POS />} />
              <Route path="/kitchen" element={<KitchenDisplay />} />
              <Route path="/orders" element={<OrdersDashboard />} />
              <Route path="/menu" element={<MenuManager />} />
              <Route path="/reports" element={<Reports />} />
            </Routes>
          </main>
        </div>
      </HashRouter>
    </AppContext.Provider>
  );
}