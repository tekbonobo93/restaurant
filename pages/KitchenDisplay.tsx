import React, { useContext, useMemo } from 'react';
import { AppContext } from '../App';
import { OrderStatus } from '../types';
import { Clock, CheckCircle, AlertCircle } from 'lucide-react';

export default function KitchenDisplay() {
  const context = useContext(AppContext);
  if (!context) return null;

  const { orders, updateOrderStatus } = context;

  // Only show active orders for kitchen
  const activeOrders = useMemo(() => {
    return orders
      .filter(o => o.status === OrderStatus.NEW || o.status === OrderStatus.PREPARING)
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  }, [orders]);

  const getElapsedTime = (date: Date) => {
    const diff = Math.floor((new Date().getTime() - new Date(date).getTime()) / 60000);
    return `${diff} min`;
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Pantalla de Cocina (KDS)</h1>
        <div className="flex gap-4">
           <div className="flex items-center gap-2">
             <div className="w-4 h-4 rounded-full bg-red-100 border-2 border-red-500"></div>
             <span className="font-bold text-gray-600">Nuevo</span>
           </div>
           <div className="flex items-center gap-2">
             <div className="w-4 h-4 rounded-full bg-yellow-100 border-2 border-yellow-500"></div>
             <span className="font-bold text-gray-600">Preparando</span>
           </div>
        </div>
      </div>

      {activeOrders.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
          <CheckCircle size={64} className="mb-4 text-green-500 opacity-50" />
          <h2 className="text-2xl font-bold">¡Todo al día!</h2>
          <p>No hay pedidos pendientes en cocina.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 overflow-y-auto pb-4">
          {activeOrders.map(order => (
            <div 
              key={order.id} 
              className={`flex flex-col rounded-xl shadow-md border-l-8 overflow-hidden h-fit transition-all duration-300 ${
                order.status === OrderStatus.NEW 
                  ? 'border-l-red-500 bg-white' 
                  : 'border-l-yellow-500 bg-yellow-50/50'
              }`}
            >
              <div className="p-4 border-b border-gray-100 flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">#{order.id.slice(-4)}</h3>
                  <p className="text-sm font-medium text-gray-500">{order.source}</p>
                </div>
                <div className="flex items-center gap-1 text-red-600 bg-red-50 px-2 py-1 rounded font-mono font-bold">
                  <Clock size={16} />
                  {getElapsedTime(order.createdAt)}
                </div>
              </div>

              <div className="p-4 flex-1 space-y-3">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex gap-3 text-lg">
                    <span className="font-bold text-gray-900 w-6 text-right">{item.quantity}x</span>
                    <div className="flex-1">
                      <span className="text-gray-800 font-semibold">{item.productName}</span>
                      {item.notes && (
                        <p className="text-red-600 text-sm italic mt-1 bg-red-50 p-1 rounded inline-block">
                          <AlertCircle size={12} className="inline mr-1"/>
                          {item.notes}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
                
                {order.notes && (
                  <div className="mt-4 p-3 bg-orange-50 border border-orange-100 rounded text-orange-800 text-sm font-medium">
                    <strong>Nota General:</strong> {order.notes}
                  </div>
                )}
              </div>

              <div className="p-3 bg-gray-50 border-t border-gray-100 grid grid-cols-2 gap-3">
                {order.status === OrderStatus.NEW ? (
                  <button 
                    onClick={() => updateOrderStatus(order.id, OrderStatus.PREPARING)}
                    className="col-span-2 bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 rounded-lg text-lg transition-colors"
                  >
                    EMPEZAR
                  </button>
                ) : (
                  <button 
                    onClick={() => updateOrderStatus(order.id, OrderStatus.READY)}
                    className="col-span-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg text-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <CheckCircle size={20} />
                    MARCAR LISTO
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}