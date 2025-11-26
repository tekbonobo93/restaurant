import React, { useContext, useMemo, useState } from 'react';
import { AppContext } from '../App';
import { OrderStatus, OrderSource } from '../types';
import { Filter, MessageCircle, ShoppingBag, Truck, Check, Grid } from 'lucide-react';

export default function OrdersDashboard() {
  const context = useContext(AppContext);
  if (!context) return null;
  const { orders } = context;

  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'ALL'>('ALL');

  const filteredOrders = useMemo(() => {
    return orders.filter(o => statusFilter === 'ALL' || o.status === statusFilter);
  }, [orders, statusFilter]);

  // Metrics
  const metrics = useMemo(() => {
    return {
        whatsapp: orders.filter(o => o.source === OrderSource.WHATSAPP).length,
        local: orders.filter(o => o.source === OrderSource.LOCAL).length,
        apps: orders.filter(o => [OrderSource.PEDIDOS_YA, OrderSource.UBER_EATS].includes(o.source)).length,
        delivery: orders.filter(o => o.source === OrderSource.DELIVERY_APP).length
    }
  }, [orders]);

  const getSourceIcon = (source: OrderSource) => {
    switch (source) {
      case OrderSource.WHATSAPP: return <MessageCircle size={16} className="text-green-600" />;
      case OrderSource.PEDIDOS_YA:
      case OrderSource.UBER_EATS: return <Grid size={16} className="text-red-600" />;
      case OrderSource.DELIVERY_APP: return <Truck size={16} className="text-blue-600" />;
      default: return <ShoppingBag size={16} className="text-orange-600" />;
    }
  };

  const getStatusColor = (status: OrderStatus) => {
    switch(status) {
      case OrderStatus.NEW: return 'bg-blue-100 text-blue-800';
      case OrderStatus.PREPARING: return 'bg-yellow-100 text-yellow-800';
      case OrderStatus.READY: return 'bg-green-100 text-green-800';
      case OrderStatus.DELIVERED: return 'bg-gray-100 text-gray-600';
      case OrderStatus.CANCELLED: return 'bg-red-100 text-red-800';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Channel Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
            <div>
                <p className="text-gray-500 text-xs font-bold uppercase">Local</p>
                <p className="text-2xl font-bold text-gray-800">{metrics.local}</p>
            </div>
            <div className="bg-orange-100 p-2 rounded-lg text-orange-600"><ShoppingBag size={20}/></div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
            <div>
                <p className="text-gray-500 text-xs font-bold uppercase">WhatsApp</p>
                <p className="text-2xl font-bold text-gray-800">{metrics.whatsapp}</p>
            </div>
            <div className="bg-green-100 p-2 rounded-lg text-green-600"><MessageCircle size={20}/></div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
            <div>
                <p className="text-gray-500 text-xs font-bold uppercase">Apps Externas</p>
                <p className="text-2xl font-bold text-gray-800">{metrics.apps}</p>
            </div>
            <div className="bg-red-100 p-2 rounded-lg text-red-600"><Grid size={20}/></div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center justify-between">
            <div>
                <p className="text-gray-500 text-xs font-bold uppercase">Delivery Propio</p>
                <p className="text-2xl font-bold text-gray-800">{metrics.delivery}</p>
            </div>
            <div className="bg-blue-100 p-2 rounded-lg text-blue-600"><Truck size={20}/></div>
        </div>
      </div>

      <div className="flex justify-between items-center pt-2">
        <h1 className="text-2xl font-bold text-gray-800">Historial de Pedidos</h1>
        <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-gray-200">
          <Filter size={16} className="ml-2 text-gray-400" />
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as OrderStatus | 'ALL')}
            className="bg-transparent border-none focus:ring-0 text-sm font-medium text-gray-600 p-2 outline-none"
          >
            <option value="ALL">Todos los Estados</option>
            {Object.values(OrderStatus).map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-xs uppercase text-gray-500 font-semibold">
              <th className="p-4">ID</th>
              <th className="p-4">Cliente</th>
              <th className="p-4">Canal</th>
              <th className="p-4">Total</th>
              <th className="p-4">Estado</th>
              <th className="p-4">Fecha</th>
              <th className="p-4">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredOrders.map(order => (
              <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="p-4 font-mono text-sm text-gray-600">#{order.id.slice(-6)}</td>
                <td className="p-4">
                  <div className="font-medium text-gray-900">{order.customerName}</div>
                  {order.tableNumber && <div className="text-xs bg-orange-100 text-orange-800 inline-block px-1 rounded mt-1">Mesa {order.tableNumber}</div>}
                  <div className="text-xs text-gray-400">{order.items.length} items</div>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    {getSourceIcon(order.source)}
                    <span className="text-sm">{order.source}</span>
                  </div>
                </td>
                <td className="p-4 font-bold text-gray-900">${order.total.toFixed(2)}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="p-4 text-sm text-gray-500">
                  {new Date(order.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </td>
                <td className="p-4">
                  <button className="text-gray-400 hover:text-orange-600 transition-colors text-sm font-medium">
                    Ver Detalle
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filteredOrders.length === 0 && (
          <div className="p-8 text-center text-gray-400">
            No se encontraron pedidos con el filtro seleccionado.
          </div>
        )}
      </div>
    </div>
  );
}