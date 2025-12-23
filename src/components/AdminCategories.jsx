import { useState } from 'react';
import { Plus, Edit, Trash2, Grid, List, Search, MoreVertical } from 'lucide-react';
import { DB } from '../data/mockDb';

export default function AdminCategories() {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [viewMode, setViewMode] = useState('list'); 
  const [searchTerm, setSearchTerm] = useState('');
  
  const [categories, setCategories] = useState([...DB.categories]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      const index = DB.categories.findIndex(c => c.id === editingId);
      DB.categories[index] = { ...DB.categories[index], ...formData };
    } else {
      DB.categories.push({
        id: Date.now().toString(),
        ...formData
      });
    }
    setCategories([...DB.categories]); // Update local state to trigger re-render
    setEditingId(null);
    setIsAdding(false);
    setFormData({ name: '', description: '' });
  };

  const startEdit = (category) => {
    setEditingId(category.id);
    setFormData({ name: category.name, description: category.description });
    setIsAdding(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id) => {
    if (!confirm('Are you sure you want to delete this category?')) return;
    const index = DB.categories.findIndex(c => c.id === id);
    if (index !== -1) {
      DB.categories.splice(index, 1);
      setCategories([...DB.categories]);
    }
  };

  const filteredCategories = categories.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 lg:p-8">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Top Action Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Menu Categories</h1>
            <p className="text-gray-500 mt-1">Organize and manage your restaurant menu sections</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            {/* Search Bar - Great for Web */}
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors" size={18} />
              <input 
                type="text"
                placeholder="Search categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-gray-100 border-transparent focus:bg-white focus:ring-2 focus:ring-orange-500 rounded-xl transition-all w-full md:w-64"
              />
            </div>

            <div className="h-8 w-[1px] bg-gray-200 mx-2 hidden md:block"></div>

            <div className="flex bg-gray-100 p-1 rounded-xl">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-orange-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <Grid size={20} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-orange-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <List size={20} />
              </button>
            </div>

            <button
              onClick={() => setIsAdding(true)}
              className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-orange-200"
            >
              <Plus size={20} /> 
              <span className="font-semibold">Add New Category</span>
            </button>
          </div>
        </div>

        {/* Add/Edit Form Overlay or Inline */}
        {isAdding && (
          <div className="bg-white rounded-2xl shadow-xl border-2 border-orange-100 p-8 mb-8 animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">
                {editingId ? 'Modify Category' : 'Create New Category'}
              </h3>
            </div>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Category Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all outline-none"
                  placeholder="e.g. Italian Pasta"
                  required
                />
              </div>
              <div className="lg:col-span-1">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all outline-none"
                  placeholder="Tell customers about this section"
                />
              </div>
              <div className="lg:col-span-1 flex items-end gap-3">
                <button type="submit" className="flex-1 bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors">
                  {editingId ? 'Save Changes' : 'Confirm & Add'}
                </button>
                <button
                  type="button"
                  onClick={() => { setIsAdding(false); setEditingId(null); setFormData({ name: '', description: '' }); }}
                  className="px-6 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Categories Display */}
        {filteredCategories.length === 0 ? (
          <div className="bg-white rounded-3xl border-2 border-dashed border-gray-200 p-20 text-center">
             <div className="bg-orange-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Grid size={40} className="text-orange-500" />
             </div>
             <h3 className="text-2xl font-bold text-gray-800">No results found</h3>
             <p className="text-gray-500 mt-2">Try adjusting your search or add a new category.</p>
          </div>
        ) : (
          <>
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredCategories.map(category => (
                  <div key={category.id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 font-bold text-xl">
                        {category.name.charAt(0)}
                      </div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => startEdit(category)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit size={16}/></button>
                        <button onClick={() => handleDelete(category.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={16}/></button>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{category.name}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
                      {category.description || 'Provide a description to help organize your items.'}
                    </p>
                    <div className="pt-4 border-t border-gray-50 flex items-center justify-between text-xs font-medium text-gray-400">
                      <span>ID: #{category.id.slice(-4)}</span>
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-md">Active</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-gray-50/50 border-b border-gray-100">
                      <th className="px-8 py-5 font-bold text-gray-700 uppercase text-xs tracking-wider">Category Details</th>
                      <th className="px-8 py-5 font-bold text-gray-700 uppercase text-xs tracking-wider">Description</th>
                      <th className="px-8 py-5 font-bold text-gray-700 uppercase text-xs tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredCategories.map(category => (
                      <tr key={category.id} className="hover:bg-orange-50/30 transition-colors group">
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center font-bold text-gray-500 group-hover:bg-orange-200 group-hover:text-orange-700 transition-colors">
                              {category.name.charAt(0)}
                            </div>
                            <span className="font-bold text-gray-800 text-lg">{category.name}</span>
                          </div>
                        </td>
                        <td className="px-8 py-5 text-gray-500 max-w-md">
                          {category.description || <span className="text-gray-300 italic">No description provided</span>}
                        </td>
                        <td className="px-8 py-5">
                          <div className="flex justify-end gap-3">
                            <button onClick={() => startEdit(category)} className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                              <Edit size={16} /> Edit
                            </button>
                            <button onClick={() => handleDelete(category.id)} className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                              <Trash2 size={16} /> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}