import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="flex flex-col w-full shadow-md z-50">
      {/* Top Bar - Accessibility & System Links */}
      <div className="bg-slate-100 text-slate-600 text-xs border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-4 py-1 flex justify-between items-center">
          <div className="flex space-x-4">
            <span className="hover:text-blue-800 cursor-pointer">
              Official Simulation Portal
            </span>
          </div>
          <div className="flex space-x-3 divide-x divide-gray-300">
            <span className="pl-3 hover:text-blue-800 cursor-pointer">
              Skip to Main Content
            </span>
            <span className="pl-3 hover:text-blue-800 cursor-pointer">
              Accessibility Options
            </span>
            <span className="pl-3 flex items-center space-x-1">
              <span className="cursor-pointer font-bold">A-</span>
              <span className="cursor-pointer font-bold">A</span>
              <span className="cursor-pointer font-bold">A+</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Header - Title */}
      <div className="bg-white py-4">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Generic Logo Placeholder */}
            <div className="w-12 h-12 bg-slate-800 rounded flex items-center justify-center text-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            </div>

            <div className="flex flex-col border-l-2 border-gray-300 pl-4">
              <h1 className="text-xl md:text-2xl font-bold text-slate-900">
                AeroDynamics Simulation System
              </h1>
              <h2 className="text-sm text-gray-600">
                Advanced Flight Visualization Module
              </h2>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="text-right text-xs text-gray-500">
              <div>System ID: ADS-2025-VEO</div>
              <div>
                Status:{' '}
                <span className="text-green-600 font-bold">OPERATIONAL</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="bg-slate-800 border-b-4 border-slate-600">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex items-center space-x-1 text-white text-sm">
            <a
              href="#"
              className="px-4 py-3 hover:bg-slate-700 font-medium bg-slate-700"
            >
              Dashboard
            </a>
            <a href="#" className="px-4 py-3 hover:bg-slate-700 font-medium">
              New Simulation
            </a>
            <a href="#" className="px-4 py-3 hover:bg-slate-700 font-medium">
              Archives
            </a>
            <a href="#" className="px-4 py-3 hover:bg-slate-700 font-medium">
              Reports
            </a>
            <a href="#" className="px-4 py-3 hover:bg-slate-700 font-medium">
              Settings
            </a>
            <a href="#" className="px-4 py-3 hover:bg-slate-700 font-medium">
              Help
            </a>
          </nav>
        </div>
      </div>

      {/* Marquee Scroller */}
      <div className="bg-blue-50 border-b border-gray-300 py-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 w-full flex overflow-hidden">
          <span className="bg-slate-600 text-white px-2 py-0.5 text-xs font-bold mr-2 whitespace-nowrap z-10 relative">
            UPDATES
          </span>
          <div className="flex-1 relative h-6 overflow-hidden">
            <div
              className="absolute whitespace-nowrap top-0.5"
              style={{ animation: 'marquee 25s linear infinite' }}
            >
              <span className="text-sm text-gray-800 font-medium">
                System maintenance scheduled for 02:00 UTC. || Veo 3.1 Model
                integration complete. || Please verify API quota before batch
                processing. || User manual updated v2.4.
              </span>
            </div>
          </div>
        </div>
        <style
          dangerouslySetInnerHTML={{
            __html: `
        @keyframes marquee {
           0% { transform: translateX(100%); }
           100% { transform: translateX(-100%); }
        }
        `,
          }}
        />
      </div>
    </header>
  );
};
