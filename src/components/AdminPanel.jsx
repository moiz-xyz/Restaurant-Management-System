import { useState } from 'react';
import { 
  LogOut, 
  LayoutDashboard, 
  Tags, 
  UtensilsCrossed, 
  Table as TableIcon, 
  ClipboardList, 
  Menu as MenuIcon, 
  X 
} from 'lucide-react';
import {
  AdminDashboard,
  AdminCategories,
  AdminMenuItems,
  AdminTables,
  AdminOrders
} from '.';

export default function AdminPanel({ currentPage, onNavigate, onLogout }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'admin-dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'admin-categories', label: 'Categories', icon: Tags },
    { id: 'admin-menu-items', label: 'Menu Items', icon: UtensilsCrossed },
    { id: 'admin-tables', label: 'Tables', icon: TableIcon },
    { id: 'admin-orders', label: 'Orders', icon: ClipboardList },
  ];

  const handleNavigation = (id) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      
      {/* 1. Mobile Header (Visible only on small screens) */}
      <div className="md:hidden bg-gray-900 text-white p-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-orange-500 p-1.5 rounded-lg">
            <UtensilsCrossed className="w-5 h-5 text-white" />
          </div>
          <span className="font-black tracking-tight">ADMIN</span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 hover:bg-gray-800 rounded-xl transition-colors"
        >
          {isMobileMenuOpen ? <X /> : <MenuIcon />}
        </button>
      </div>

      {/* 2. Sidebar Navigation (Permanent on Desktop, Drawer on Mobile) */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-72 bg-gray-900 text-gray-300 transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="h-full flex flex-col p-6">
          {/* Sidebar Branding */}
          <div className="hidden md:flex items-center gap-3 mb-10 px-2">
            <div className="bg-orange-500 p-2 rounded-xl">
              <UtensilsCrossed className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-white font-black text-lg tracking-tight leading-none">RestoPro</h1>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">Management</span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className={`
                    w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold transition-all
                    ${isActive 
                      ? 'bg-orange-500 text-white shadow-lg shadow-orange-900/20' 
                      : 'hover:bg-gray-800 hover:text-white'}
                  `}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Sidebar Footer */}
          <div className="pt-6 border-t border-gray-800">
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all"
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* 3. Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar for Desktop */}
        <header className="hidden md:flex bg-white h-20 items-center justify-between px-8 border-b border-gray-200 sticky top-0 z-20">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em]">
            Current View: <span className="text-gray-900 ml-1">{navItems.find(n => n.id === currentPage)?.label}</span>
          </h2>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-black text-gray-900 leading-none">System Admin</p>
              <p className="text-[10px] text-green-500 font-bold uppercase tracking-widest mt-1">● Online</p>
            </div>
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center border border-gray-200">
              <span className="text-gray-600 font-bold">AD</span>
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="p-4 sm:p-6 lg:p-10 overflow-y-auto max-w-[1600px]">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {currentPage === 'admin-dashboard' && <AdminDashboard />}
            {currentPage === 'admin-categories' && <AdminCategories />}
            {currentPage === 'admin-menu-items' && <AdminMenuItems />}
            {currentPage === 'admin-tables' && <AdminTables />}
            {currentPage === 'admin-orders' && <AdminOrders />}
          </div>
        </div>
      </main>

    </div>
  );
}