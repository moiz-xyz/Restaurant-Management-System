import { useState } from 'react';
import { Plus, Edit, Trash2, Search, Package, DollarSign, Tag, Info, Check, X } from 'lucide-react';
import { DB } from '../data/mockDb';

export default function AdminMenuItems() {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    categoryId: '',
    isAvailable: true
  });

  // Filter items based on search
  const filteredItems = DB.menuItems.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const itemData = {
      ...formData,
      price: parseFloat(formData.price)
    };

    if (editingId) {
      const index = DB.menuItems.findIndex(i => i.id === editingId);
      DB.menuItems[index] = { ...DB.menuItems[index], ...itemData };
      setEditingId(null);
    } else {
      DB.menuItems.push({
        id: Date.now().toString(),
        ...itemData,
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format' // Default placeholder
      });
      setIsAdding(false);
    }
    
    setFormData({ name: '', description: '', price: '', categoryId: '', isAvailable: true });
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      categoryId: item.categoryId,
      isAvailable: item.isAvailable
    });
    setIsAdding(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id) => {
    if (!confirm('Delete this menu item?')) return;
    const index = DB.menuItems.findIndex(i => i.id === id);
    if (index !== -1) DB.menuItems.splice(index, 1);
  };

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      
      {/* 1. Header & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100">
        <div>
          <h2 className="text-3xl font-black text-gray-900">Menu Catalog</h2>
          <p className="text-gray-500 font-medium">Manage dishes, pricing, and availability</p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch gap-3">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
            <input 
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-6 py-3 bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white rounded-2xl outline-none transition-all w-full sm:w-64"
            />
          </div>
          {!isAdding && (
            <button
              onClick={() => setIsAdding(true)}
              className="bg-gray-900 hover:bg-orange-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95"
            >
              <Plus size={20} strokeWidth={3} /> Add Item
            </button>
          )}
        </div>
      </div>

      {/* 2. Responsive Form Layout */}
      {isAdding && (
        <div className="bg-white rounded-[2.5rem] shadow-2xl border-2 border-orange-100 p-8 animate-in slide-in-from-top-4 duration-300">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-black text-gray-800">
              {editingId ? 'Modify Dish' : 'New Dish Entry'}
            </h3>
            <button onClick={() => { setIsAdding(false); setEditingId(null); }} className="p-2 text-gray-400 hover:text-red-500"><X /></button>
          </div>
          
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-6 gap-6">
            <div className="md:col-span-3 space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-1">Item Name</label>
              <div className="relative">
                <Package className="absolute left-4 top-4 w-5 h-5 text-gray-300" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white rounded-2xl outline-none transition-all font-semibold"
                  placeholder="e.g. Wagyu Beef Burger"
                  required
                />
              </div>
            </div>

            <div className="md:col-span-3 space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-1">Base Price ($)</label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-4 w-5 h-5 text-gray-300" />
                <input
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={e => setFormData({...formData, price: e.target.value})}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white rounded-2xl outline-none transition-all font-semibold"
                  placeholder="0.00"
                  required
                />
              </div>
            </div>

            <div className="md:col-span-4 space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-1">Ingredients & Description</label>
              <div className="relative">
                <Info className="absolute left-4 top-4 w-5 h-5 text-gray-300" />
                <textarea
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white rounded-2xl outline-none transition-all font-semibold min-h-[120px]"
                  placeholder="Describe the flavors and allergens..."
                  rows={3}
                />
              </div>
            </div>

            <div className="md:col-span-2 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-1">Category</label>
                <div className="relative">
                  <Tag className="absolute left-4 top-4 w-5 h-5 text-gray-300" />
                  <select
                    value={formData.categoryId}
                    onChange={e => setFormData({...formData, categoryId: e.target.value})}
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white rounded-2xl outline-none transition-all font-semibold appearance-none"
                    required
                  >
                    <option value="">Choose Category</option>
                    {DB.categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border-2 border-transparent hover:border-orange-200 transition-all cursor-pointer">
                <input
                  type="checkbox"
                  id="available"
                  checked={formData.isAvailable}
                  onChange={e => setFormData({...formData, isAvailable: e.target.checked})}
                  className="w-6 h-6 accent-orange-500"
                />
                <label htmlFor="available" className="font-bold text-gray-700 cursor-pointer">In Stock & Available</label>
              </div>
            </div>

            <div className="md:col-span-6 flex flex-col sm:flex-row gap-3 pt-4">
              <button type="submit" className="flex-1 bg-green-500 hover:bg-green-600 text-white font-black py-4 rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2">
                <Check /> {editingId ? 'Save Changes' : 'Confirm & Add to Menu'}
              </button>
              <button
                type="button"
                onClick={() => { setIsAdding(false); setEditingId(null); }}
                className="px-12 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold py-4 rounded-2xl transition-all"
              >
                Discard
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 3. The Grid (Adaptive columns) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredItems.map(item => {
          const category = DB.categories.find(c => c.id === item.categoryId);
          return (
            <div key={item.id} className="group bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:border-orange-200 transition-all duration-500 flex flex-col">
              
              {/* Image & Overlay */}
              <div className="relative h-48 bg-gray-100 overflow-hidden">
                <img 
                  src={item.image || 'https://via.placeholder.com/400x300?text=No+Image'} 
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm ${
                    item.isAvailable ? 'bg-white text-green-600' : 'bg-red-500 text-white'
                  }`}>
                    {item.isAvailable ? '● Available' : '○ Out of Stock'}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-black text-xl text-gray-800 leading-tight">{item.name}</h3>
                  <span className="text-2xl font-black text-orange-600">${item.price.toFixed(2)}</span>
                </div>
                
                <p className="text-xs font-bold text-orange-500 uppercase tracking-widest mb-3">
                  {category?.name || 'Uncategorized'}
                </p>
                
                <p className="text-sm text-gray-500 font-medium line-clamp-2 mb-6 flex-1">
                  {item.description || 'No description provided for this item.'}
                </p>

                {/* Actions */}
                <div className="flex gap-2 pt-4 border-t border-gray-50">
                  <button
                    onClick={() => startEdit(item)}
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-50 text-blue-600 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-all"
                  >
                    <Edit size={16} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="px-4 py-3 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-600 hover:text-white transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="py-20 text-center bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
          <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-700">No dishes found</h3>
          <p className="text-gray-400">Try searching for something else or add a new item.</p>
        </div>
      )}
    </div>
  );
}