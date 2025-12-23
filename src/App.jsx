import { useState } from 'react';
import { 
  LandingPage, 
  AdminLogin, 
  CustomerScanPage, 
  CustomerOrderPage, 
  AdminPanel 
} from "./components"

function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [isAdmin, setIsAdmin] = useState(false);
  const [selectedTable, setSelectedTable] = useState(null);

  const handleAdminLogin = () => {
    setIsAdmin(true);
    setCurrentView('admin-dashboard');
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    setCurrentView('landing');
  };

  const handleCustomerScan = (tableNumber) => {
    setSelectedTable(tableNumber);
    setCurrentView('customer-order');
  };

  if (currentView === 'landing') {
    return <LandingPage
      onAdminClick={() => setCurrentView('admin-login')} 
      onCustomerClick={() => setCurrentView('customer-scan')} 
    />;
  }

  if (currentView === 'admin-login') {
    return <AdminLogin 
      onLogin={handleAdminLogin} 
      onBack={() => setCurrentView('landing')} 
    />;
  }

  if (currentView === 'customer-scan') {
    return <CustomerScanPage 
      onScan={handleCustomerScan} 
      onBack={() => setCurrentView('landing')} 
    />;
  }

  if (currentView === 'customer-order') {
    return <CustomerOrderPage 
      tableNumber={selectedTable} 
      onBack={() => setCurrentView('customer-scan')} 
    />;
  }

  // All admin views
  if (currentView.startsWith('admin-')) {
    return <AdminPanel 
      currentPage={currentView} 
      onNavigate={setCurrentView} 
      onLogout={handleAdminLogout} 
    />;
  }

  return null;
}

export default App;