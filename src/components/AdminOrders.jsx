import { useState } from 'react';
import { Clock, CheckCircle2, Timer, Package, ChevronRight, Bell } from 'lucide-react';
import { DB } from '../data/mockDb';

export default function AdminOrders() {
  // Local state to trigger re-renders for the demo
  const [, setTick] = useState(0);

  const updateStatus = (orderId, newStatus) => {
    const order = DB.orders.find(o => o.id === orderId);
    if (order) {
      order.status = newStatus;
      setTick(prev => prev + 1); // Refresh UI
    }
  };

  const getStatusConfig = (status) => {
    switch (status) {
      case 'pending':
        return { 
          style: 'bg-amber-50 text-amber-700 border-amber-200', 
          icon: <Bell className="w-4 h-4 animate-bounce" />,
          label: 'New Order'
        };
      case 'accepted':
        return { 
          style: 'bg-blue-50 text-blue-700 border-blue-200', 
          icon: <CheckCircle2 className="w-4 h-4" />,
          label: 'Accepted'
        };
      case 'preparing':
        return { 
          style: 'bg-purple-50 text-purple-700 border-purple-200', 
          icon: <Timer className="w-4 h-4 animate-spin-slow" />,
          label: 'In Kitchen'
        };
      case 'ready':
        return { 
          style: 'bg-green-50 text-green-700 border-green-200', 
          icon: <Package className="w-4 h-4" />,
          label: 'Ready'
        };
      default:
        return { style: 'bg-gray-50 text-gray-700 border-gray-200', icon: null, label: status };
    }
  };

  const getActionButtons = (order) => {
    const btnBase = "w-full sm:w-auto px-6 py-3 rounded-xl font-bold transition-all transform active:scale-95 flex items-center justify-center gap-2 shadow-sm";
    
    switch (order.status) {
      case 'pending':
        return (
          <button
            onClick={() => updateStatus(order.id, 'accepted')}
            className={`${btnBase} bg-blue-600 hover:bg-blue-700 text-white shadow-blue-100`}
          >
            Accept Order <ChevronRight className="w-4 h-4" />
          </button>
        );
      case 'accepted':
        return (
          <button
            onClick={() => updateStatus(order.id, 'preparing')}
            className={`${btnBase} bg-purple-600 hover:bg-purple-700 text-white shadow-purple-100`}
          >
            Send to Kitchen
          </button>
        );
      case 'preparing':
        return (
          <button
            onClick={() => updateStatus(order.id, 'ready')}
            className={`${btnBase} bg-green-600 hover:bg-green-700 text-white shadow-green-100`}
          >
            Mark as Ready
          </button>
        );
      default:
        return (
          <div className="flex items-center gap-2 text-green-600 font-bold px-4 py-2 bg-green-50 rounded-lg">
            <CheckCircle2 className="w-5 h-5" /> Completed
          </div>
        );
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto">
      {/* Header with quick stats */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900">Live Orders</h2>
          <p className="text-gray-500 font-medium">Real-time kitchen management</p>
        </div>
        
        <div className="flex gap-2 sm:gap-4 overflow-x-auto pb-2 md:pb-0">
          <div className="bg-white px-4 py-2 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-3 min-w-[120px]">
            <span className="w-3 h-3 bg-amber-500 rounded-full"></span>
            <span className="text-sm font-bold text-gray-600">{DB.orders.filter(o => o.status === 'pending').length} New</span>
          </div>
          <div className="bg-white px-4 py-2 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-3 min-w-[120px]">
            <span className="w-3 h-3 bg-purple-500 rounded-full"></span>
            <span className="text-sm font-bold text-gray-600">{DB.orders.filter(o => o.status === 'preparing').length} Cooking</span>
          </div>
        </div>
      </div>

      {DB.orders.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] border-2 border-dashed border-gray-200 p-20 text-center">
          <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Clock className="w-10 h-10 text-gray-300" />
          </div>
          <h3 className="text-xl font-bold text-gray-800">No active orders</h3>
          <p className="text-gray-500">When customers order from their tables, they will appear here.</p>
        </div>
      ) : (
        /* Order Grid: Responsive Columns */
        <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6">
          {DB.orders.slice().reverse().map(order => {
            const config = getStatusConfig(order.status);
            return (
              <div 
                key={order.id} 
                className={`group bg-white rounded-[2rem] border-2 transition-all duration-300 shadow-sm hover:shadow-xl ${order.status === 'pending' ? 'border-amber-200 bg-amber-50/20 shadow-amber-100' : 'border-gray-100'}`}
              >
                {/* Order Card Header */}
                <div className="p-6 border-b border-gray-50">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-black text-gray-900 tracking-tighter">Table {order.tableNumber}</span>
                        {order.status === 'pending' && <span className="flex h-2 w-2 rounded-full bg-red-500 animate-ping"></span>}
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                        <Clock className="w-3 h-3" />
                        {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                    <div className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest border ${config.style}`}>
                      {config.icon}
                      {config.label}
                    </div>
                  </div>
                </div>

                {/* Items List */}
                <div className="p-6 space-y-4">
                  <div className="space-y-3">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex items-center justify-between group/item">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded-lg text-xs font-black text-gray-600 group-hover/item:bg-orange-500 group-hover/item:text-white transition-colors">
                            {item.quantity}
                          </span>
                          <span className="font-bold text-gray-700">{item.name}</span>
                        </div>
                        <span className="text-sm font-medium text-gray-400">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  {/* Total & Action */}
                  <div className="pt-6 border-t border-gray-50 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="text-center sm:text-left">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Amount</p>
                      <p className="text-2xl font-black text-gray-900">${order.totalPrice.toFixed(2)}</p>
                    </div>
                    <div className="w-full sm:w-auto">
                      {getActionButtons(order)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}