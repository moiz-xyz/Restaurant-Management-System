import { useState } from 'react';
import { Plus, Trash2, QrCode, X, Check, LayoutGrid } from 'lucide-react';
import { DB } from '../data/mockDb';

export default function AdminTables() {
  const [isAdding, setIsAdding] = useState(false);
  const [tableNumber, setTableNumber] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!tableNumber.trim()) return;
    
    DB.tables.push({
      id: Date.now().toString(),
      tableNumber: tableNumber.trim(),
      qrCode: `TABLE-${tableNumber.trim()}-QR`,
      isOccupied: false
    });
    
    setTableNumber('');
    setIsAdding(false);
  };

  const handleDelete = (id) => {
    if (!confirm('Delete this table?')) return;
    const index = DB.tables.findIndex(t => t.id === id);
    if (index !== -1) DB.tables.splice(index, 1);
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* 1. Header Section: Responsive layout with stats */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100">
        <div className="flex items-center gap-4">
          <div className="bg-orange-100 p-3 rounded-2xl">
            <LayoutGrid className="text-orange-600 w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Table Management</h2>
            <p className="text-sm text-gray-500 font-medium">Manage {DB.tables.length} floor stations</p>
          </div>
        </div>

        {!isAdding && (
          <button
            onClick={() => setIsAdding(true)}
            className="w-full sm:w-auto bg-gray-900 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-gray-200 transform active:scale-95"
          >
            <Plus size={20} strokeWidth={3} /> Add New Table
          </button>
        )}
      </div>

      {/* 2. Add Table Form: Floating Card style */}
      {isAdding && (
        <div className="bg-white rounded-[2.5rem] shadow-2xl border-2 border-orange-100 p-8 sm:p-10 animate-in slide-in-from-top-4 duration-300">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-black text-gray-800">Assign New Station</h3>
            <button onClick={() => setIsAdding(false)} className="text-gray-400 hover:text-red-500 p-2"><X /></button>
          </div>
          
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 ml-1">Table Number or Label</label>
              <input
                type="text"
                autoFocus
                value={tableNumber}
                onChange={e => setTableNumber(e.target.value)}
                placeholder="e.g. 12, VIP-1, Terrace-4"
                className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white rounded-2xl outline-none transition-all text-lg font-semibold"
                required
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-green-100 flex items-center justify-center gap-2"
              >
                <Check size={20} /> Create
              </button>
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="px-6 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold py-4 rounded-2xl transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 3. The Table Grid: Universal spacing
          - 1 col: Small phones
          - 2 cols: Large phones/Tablets
          - 3 cols: Small Laptops
          - 4 cols: Desktops
          - 5 cols: Large monitors
      */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
        {DB.tables.map(table => (
          <div 
            key={table.id} 
            className="group bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:border-orange-200 transition-all duration-300 flex flex-col h-full"
          >
            {/* Card Header */}
            <div className="p-6 flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2 mb-1">
                   <div className={`w-2 h-2 rounded-full ${table.isOccupied ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`} />
                   <span className="text-[10px] font-bold uppercase tracking-tighter text-gray-400">
                    {table.isOccupied ? 'In Use' : 'Available'}
                   </span>
                </div>
                <h3 className="font-black text-2xl text-gray-800">Table {table.tableNumber}</h3>
              </div>
              <button
                onClick={() => handleDelete(table.id)}
                className="p-3 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100"
              >
                <Trash2 size={20} />
              </button>
            </div>

            {/* QR Visual Area */}
            <div className="px-6 pb-6 mt-auto">
              <div className="bg-gray-50 rounded-[1.5rem] p-8 flex flex-col items-center justify-center group-hover:bg-orange-50 transition-colors">
                <div className="relative">
                  <QrCode className="w-16 h-16 text-gray-300 group-hover:text-orange-500 transition-colors" />
                  <div className="absolute inset-0 border-2 border-dashed border-gray-200 rounded-lg group-hover:border-orange-200 group-hover:rotate-6 transition-all" />
                </div>
                <p className="mt-4 text-[10px] font-mono text-gray-400 uppercase tracking-widest">{table.qrCode}</p>
              </div>
              
              <button className="w-full mt-4 py-3 text-xs font-bold text-gray-400 hover:text-orange-600 border-t border-gray-50 flex items-center justify-center gap-2 transition-colors">
                Download Label QR
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 4. Empty State */}
      {DB.tables.length === 0 && (
        <div className="text-center py-20 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
          <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
            <LayoutGrid className="text-gray-300 w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold text-gray-700">No tables created yet</h3>
          <p className="text-gray-400">Get started by adding your first restaurant station.</p>
        </div>
      )}
    </div>
  );
}