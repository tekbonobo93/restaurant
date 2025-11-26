import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

// Mock Data for reports
const SALES_DATA = [
  { day: 'Lun', sales: 400 },
  { day: 'Mar', sales: 300 },
  { day: 'Mie', sales: 550 },
  { day: 'Jue', sales: 450 },
  { day: 'Vie', sales: 800 },
  { day: 'Sab', sales: 1200 },
  { day: 'Dom', sales: 900 },
];

const SOURCE_DATA = [
  { name: 'Local', value: 45 },
  { name: 'WhatsApp', value: 30 },
  { name: 'Apps', value: 25 },
];

const COLORS = ['#ea580c', '#22c55e', '#3b82f6'];

export default function Reports() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Reportes de Rendimiento</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-700 mb-4">Ventas Semanales ($)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SALES_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                  cursor={{fill: '#f3f4f6'}}
                />
                <Bar dataKey="sales" fill="#ea580c" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Source Pie Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-700 mb-4">Pedidos por Canal (%)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={SOURCE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {SOURCE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-4">
            {SOURCE_DATA.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[index]}}></div>
                {entry.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
          <div className="text-orange-100 text-sm font-medium mb-1">Ventas Totales (Hoy)</div>
          <div className="text-3xl font-bold">$1,245.50</div>
          <div className="mt-4 text-xs bg-white/20 inline-block px-2 py-1 rounded">+12% vs ayer</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="text-gray-500 text-sm font-medium mb-1">Ticket Promedio</div>
          <div className="text-3xl font-bold text-gray-800">$8.50</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="text-gray-500 text-sm font-medium mb-1">Tiempo Promedio Prep.</div>
          <div className="text-3xl font-bold text-gray-800">12 min</div>
        </div>
      </div>
    </div>
  );
}