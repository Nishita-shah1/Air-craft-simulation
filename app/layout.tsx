import React from 'react';
import { Header } from '../components/Header';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans">
      <Header />
      {children}
      <footer className="bg-slate-800 text-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
          <div>
            <h4 className="font-bold mb-4 uppercase text-gray-400 border-b border-gray-600 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-slate-300">
                  Dashboard
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-300">
                  About System
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-300">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-slate-300">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 uppercase text-gray-400 border-b border-gray-600 pb-2">
              Technical Support
            </h4>
            <p className="text-gray-300">
              Simulation Systems Dept.
              <br />
              Tech Wing, Building 4<br />
              Email: support@simulation-sys.local
            </p>
          </div>
          <div className="col-span-1 md:col-span-2">
            <h4 className="font-bold mb-4 uppercase text-gray-400 border-b border-gray-600 pb-2">
              Disclaimer
            </h4>
            <p className="text-gray-400 text-xs leading-relaxed">
              This portal is designed for authorized personnel only. All
              generated content is simulated and for demonstrative purposes.
              Data integrity is monitored by the system administrator.
              Unauthorized access is prohibited.
            </p>
          </div>
        </div>
        <div className="bg-slate-900 py-4 text-center text-xs text-gray-500">
          <p>© 2025 Aerial Dynamics System. All Rights Reserved.</p>
          <p>Version 3.1.2</p>
        </div>
      </footer>
    </div>
  );
}
