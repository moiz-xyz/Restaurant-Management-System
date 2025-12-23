import { QrCode, ArrowLeft } from 'lucide-react';
import { DB } from '../data/mockDb';

export default function CustomerScanPage({ onScan, onBack }) {
  return (
    // 1. Full viewport handling: uses min-h-screen and flex-col for mobile scrollability
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 sm:p-6 md:p-10 lg:p-16 xl:p-24">
      
      {/* 2. Adaptive Container: 
          - max-w-sm for small phones
          - max-w-4xl for tablets
          - max-w-7xl for large desktop monitors to prevent over-stretching
      */}
      <div className="bg-white rounded-[2rem] sm:rounded-[3rem] shadow-2xl p-6 sm:p-10 lg:p-16 w-full max-w-full sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-7xl transition-all duration-500">
        
        {/* Header: Responsive alignment and font scaling */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 lg:mb-16 gap-6">
          <div className="text-center md:text-left space-y-2">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-gray-900 tracking-tight">
              Select Your <span className="text-orange-500">Table</span>
            </h2>
            <p className="text-gray-500 text-sm sm:text-base lg:text-lg xl:text-xl max-w-2xl mx-auto md:mx-0">
              For this demo, please choose a table to simulate scanning a QR code at your seat.
            </p>
          </div>
          
          {/* Desktop Back Button: Hidden on small screens */}
          <button
            onClick={onBack}
            className="hidden md:flex items-center gap-3 text-gray-400 hover:text-orange-600 font-bold transition-all group px-6 py-3 border-2 border-transparent hover:border-orange-100 rounded-2xl"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="text-lg">Back to Home</span>
          </button>
        </div>

        {/* 3. The Grid: "Proper" responsiveness for every device category
            - 1 col: Mobile
            - 2 cols: Large Mobile / Small Tablet (sm)
            - 3 cols: Large Tablet / Small Laptop (md/lg)
            - 4 cols: Desktop (xl)
            - 5 cols: Ultra-wide (2xl)
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
          {DB.tables.map((table) => (
            <button
              key={table.id}
              onClick={() => onScan(table.tableNumber)}
              className="group relative overflow-hidden bg-white border-2 border-gray-100 hover:border-orange-500 p-6 sm:p-8 lg:p-10 rounded-3xl transition-all duration-300 hover:shadow-2xl hover:shadow-orange-100 transform hover:-translate-y-2 active:scale-95 flex flex-col items-center justify-center gap-4"
            >
              {/* Background Decoration (Visual polish for large screens) */}
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 bg-orange-50 rounded-full group-hover:scale-[3] transition-transform duration-700" />
              
              {/* Icon Container */}
              <div className="relative z-10 bg-orange-500 text-white p-4 sm:p-5 rounded-2xl shadow-lg shadow-orange-200 group-hover:rotate-6 transition-transform">
                <QrCode className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
              
              {/* Table Info */}
              <div className="relative z-10 text-center">
                <span className="block text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-1">
                  Ready to Order
                </span>
                <span className="text-2xl sm:text-3xl font-black text-gray-800">
                  Table {table.tableNumber}
                </span>
              </div>
              
              {/* Hover Prompt (Desktop only interaction) */}
              <div className="relative z-10 mt-2 hidden sm:block opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                <span className="text-xs lg:text-sm font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full">
                  Select Station
                </span>
              </div>
            </button>
          ))}
        </div>
        
        {/* 4. Mobile Back Button: Large touch target for phones */}
        <button
          onClick={onBack}
          className="w-full mt-10 md:hidden bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold py-5 rounded-2xl transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
          Go Back
        </button>

      </div>

      {/* 5. System Status (Extra detail for Large Screens) */}
      <div className="mt-8 hidden lg:flex items-center gap-6 text-white/70 text-sm font-medium">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          System Live
        </div>
        <div className="w-1 h-1 bg-white/30 rounded-full"></div>
        <div>{DB.tables.length} Tables Available</div>
        <div className="w-1 h-1 bg-white/30 rounded-full"></div>
        <div>Responsive View Active</div>
      </div>
    </div>
  );
}