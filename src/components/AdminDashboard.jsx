import { Package, Grid, TrendingUp, DollarSign, Clock, ChevronRight } from 'lucide-react';
import { DB } from '../data/mockDb';

export default function AdminDashboard() {
  const todayOrders = DB.orders.filter(order => {
    const orderDate = new Date(order.createdAt).toDateString();
    const today = new Date().toDateString();
    return orderDate === today;
  });

  const totalRevenue = todayOrders.reduce((sum, order) => sum + order.totalPrice, 0);

  // Stats configuration for easy maintenance and clean JSX
  const stats = [
    {
      label: "Today's Orders",
      value: todayOrders.length,
      icon: Package,
      color: "text-blue-600",
      bg: "bg-blue-50",
      trend: "+12% from yesterday"
    },
    {
      label: "Today's Revenue",
      value: `$${totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: "text-green-600",
      bg: "bg-green-50",
      trend: "+8.4% growth"
    },
    {
      label: "Active Tables",
      value: DB.tables.length,
      icon: Grid,
      color: "text-orange-600",
      bg: "bg-orange-50",
      trend: "4 VIP sections"
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* 1. Page Title Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Executive Overview</h2>
          <p className="text-gray-500 font-medium">Monitoring restaurant performance in real-time.</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-gray-100 shadow-sm text-sm font-bold text-gray-600">
          <Clock className="w-4 h-4 text-orange-500" />
          Last updated: Just now
        </div>
      </div>

      {/* 2. Stats Cards Grid: 1 col on mobile, 3 on desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="flex justify-between items-start mb-4">
              <div className={`${stat.bg} ${stat.color} p-4 rounded-2xl transition-transform group-hover:scale-110`}>
                <stat.icon className="w-8 h-8" />
              </div>
              <div className="flex items-center gap-1 text-green-500 bg-green-50 px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider">
                <TrendingUp className="w-3 h-3" />
                {stat.trend.split(' ')[0]}
              </div>
            </div>
            <div>
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-4xl font-black text-gray-900 tracking-tighter">{stat.value}</p>
              <p className="mt-4 text-xs font-medium text-gray-400 italic">{stat.trend}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Recent Activity Section */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex items-center justify-between">
          <h3 className="text-xl font-black text-gray-800">Recent Transactions</h3>
          <button className="text-orange-600 text-sm font-bold hover:underline flex items-center gap-1">
            View All Orders <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {DB.orders.length === 0 ? (
          <div className="py-20 text-center">
            <Package className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-400 font-medium">Waiting for your first order...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            {/* Desktop Table View / Mobile Card View via Tailwind utility */}
            <table className="w-full text-left border-collapse">
              <thead className="hidden md:table-header-group bg-gray-50/50">
                <tr>
                  <th className="px-8 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Order Ref</th>
                  <th className="px-8 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Table</th>
                  <th className="px-8 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Items</th>
                  <th className="px-8 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Status</th>
                  <th className="px-8 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {DB.orders.slice(-5).reverse().map(order => (
                  <tr key={order.id} className="block md:table-row group hover:bg-orange-50/30 transition-colors">
                    <td className="block md:table-cell px-8 py-4">
                      <span className="text-xs font-mono font-bold text-gray-400">#ORD-{order.id.slice(-4)}</span>
                      <p className="md:hidden font-black text-gray-900 text-lg">Table {order.tableNumber}</p>
                    </td>
                    <td className="hidden md:table-cell px-8 py-4">
                      <span className="font-black text-gray-700">Table {order.tableNumber}</span>
                    </td>
                    <td className="block md:table-cell px-8 py-4">
                      <p className="text-sm text-gray-600 line-clamp-1">
                        {order.items.map(item => `${item.name} (x${item.quantity})`).join(', ')}
                      </p>
                    </td>
                    <td className="block md:table-cell px-8 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider border ${
                        order.status === 'pending' ? 'bg-amber-50 text-amber-600 border-amber-200' :
                        order.status === 'preparing' ? 'bg-purple-50 text-purple-600 border-purple-200' :
                        'bg-green-50 text-green-600 border-green-200'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          order.status === 'pending' ? 'bg-amber-600 animate-pulse' : 
                          order.status === 'preparing' ? 'bg-purple-600' : 'bg-green-600'
                        }`} />
                        {order.status}
                      </span>
                    </td>
                    <td className="block md:table-cell px-8 py-4 md:text-right">
                      <span className="text-lg font-black text-gray-900">${order.totalPrice.toFixed(2)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 4. Bottom Grid: Insights & Help */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-[2rem] p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h4 className="text-xl font-black mb-2">Need Assistance?</h4>
            <p className="text-gray-400 text-sm mb-6">Contact our 24/7 priority support for hardware or software issues.</p>
            <button className="bg-orange-600 hover:bg-orange-500 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-lg shadow-orange-900/40">
              Open Support Ticket
            </button>
          </div>
          <TrendingUp className="absolute right-[-20px] bottom-[-20px] w-40 h-40 text-white/5 -rotate-12" />
        </div>
        
        <div className="bg-orange-100 rounded-[2rem] p-8 border border-orange-200 flex flex-col justify-center">
          <h4 className="text-orange-900 text-xl font-black mb-1">Daily Goal</h4>
          <div className="flex items-end gap-2 mb-4">
            <span className="text-4xl font-black text-orange-600">72%</span>
            <span className="text-orange-900/60 font-bold mb-1">of revenue target met</span>
          </div>
          <div className="w-full bg-orange-200 rounded-full h-3">
            <div className="bg-orange-600 h-3 rounded-full shadow-sm shadow-orange-300" style={{ width: '72%' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}