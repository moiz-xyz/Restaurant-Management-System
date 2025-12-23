import { Menu, QrCode, User } from 'lucide-react';

export default function LandingPage({ onAdminClick, onCustomerClick }) {
  return (
    // min-h-screen ensures it fills the height of any device
    <div className="min-h-screen bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center p-4 sm:p-6 md:p-12 lg:p-24">
      
      {/* Container logic:
          - Mobile: Full width (max-w-md)
          - Tablet: 2-column layout (max-w-2xl)
          - Desktop: Wider 2-column layout (max-w-5xl)
      */}
      <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden w-full max-w-sm sm:max-w-md md:max-w-3xl lg:max-w-5xl flex flex-col md:flex-row min-h-[500px] md:min-h-[600px]">
        
        {/* Branding Side (Left on Desktop, Top on Mobile) */}
        <div className="bg-gray-50 p-8 sm:p-10 md:p-16 md:w-1/2 flex flex-col justify-center items-center text-center border-b md:border-b-0 md:border-r border-gray-100">
          <div className="bg-orange-100 p-5 sm:p-7 rounded-3xl mb-6 sm:mb-8 animate-bounce-slow">
            <Menu className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 text-orange-500" />
          </div>
          
          <h1 className="text-2xl sm:text-3xl lg:text-5xl font-black text-gray-800 leading-tight mb-4">
            Restaurant <span className="text-orange-500">Management</span>
          </h1>
          
          <p className="text-gray-500 text-base sm:text-lg lg:text-xl max-w-[280px] sm:max-w-none">
            Streamline your dining experience with our digital solution.
          </p>
          
          {/* Subtle decoration for Large Screens only */}
          <div className="hidden lg:block mt-12 w-16 h-1 bg-orange-200 rounded-full"></div>
        </div>
        
        {/* Interaction Side (Right on Desktop, Bottom on Mobile) */}
        <div className="p-8 sm:p-10 md:p-16 md:w-1/2 flex flex-col justify-center bg-white">
          <div className="w-full max-w-sm mx-auto space-y-6 lg:space-y-8">
            
            <div className="space-y-2">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-400">
                Getting Started
              </h2>
              <p className="text-gray-600 text-sm sm:text-base">Please select your portal access:</p>
            </div>

            <div className="space-y-4">
              {/* Customer Button */}
              <button
                onClick={onCustomerClick}
                className="group w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 sm:py-5 lg:py-6 rounded-2xl transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-4 shadow-xl shadow-orange-200"
              >
                <QrCode className="w-6 h-6 lg:w-8 lg:h-8 group-hover:rotate-6 transition-transform" />
                <span className="text-lg lg:text-xl">I'm a Customer</span>
              </button>
              
              {/* Decorative Divider */}
              <div className="flex items-center gap-4 py-2">
                <div className="h-[1px] w-full bg-gray-100"></div>
                <span className="text-xs font-bold text-gray-300">OR</span>
                <div className="h-[1px] w-full bg-gray-100"></div>
              </div>

              {/* Admin Button */}
              <button
                onClick={onAdminClick}
                className="group w-full bg-gray-900 hover:bg-black text-white font-bold py-4 sm:py-5 lg:py-6 rounded-2xl transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-4 shadow-xl shadow-gray-200"
              >
                <User className="w-6 h-6 lg:w-8 lg:h-8 group-hover:text-orange-400 transition-colors" />
                <span className="text-lg lg:text-xl">Staff Login</span>
              </button>
            </div>

            <footer className="pt-6 text-center">
              <p className="text-xs sm:text-sm text-gray-400 font-medium">
                &copy; 2024 Restaurant System • Enterprise v1.2
              </p>
            </footer>
          </div>
        </div>

      </div>
    </div>
  );
}