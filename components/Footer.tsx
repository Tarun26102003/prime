'use client';

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: PRIME DECORS */}
          <div>
            <div className="flex items-center mb-6">
              {/* Logo - Yellow abstract shape */}
              <div className="w-12 h-12 bg-yellow-400 rounded-lg mr-4 flex items-center justify-center">
                <div className="w-6 h-6 bg-black rounded-sm"></div>
              </div>
              <h3 className="text-2xl font-bold">PRIME DECORS</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              HIGH-PERFORMANCE SURFACES FOR ARCHITECTURAL EXCELLENCE. 
              REDEFINING MODERN INTERIORS SINCE 2012.
            </p>
          </div>
          
          {/* Column 2: COLLECTIONS */}
          <div>
            <div className="flex items-center mb-6">
              <div className="w-1 h-8 bg-yellow-400 mr-4"></div>
              <h3 className="text-xl font-bold uppercase tracking-wide">COLLECTIONS</h3>
            </div>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">PVC SURFACE PANELS</a></li>
              <li><a href="#" className="text-yellow-400 hover:text-yellow-300 transition-colors text-sm font-semibold">WPC LOUVER SERIES</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">INDUSTRIAL MARBLE</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">PRO INSTALL KITS</a></li>
            </ul>
          </div>
          
          {/* Column 3: OPERATIONS */}
          <div>
            <div className="flex items-center mb-6">
              <div className="w-1 h-8 bg-yellow-400 mr-4"></div>
              <h3 className="text-xl font-bold uppercase tracking-wide">OPERATIONS</h3>
            </div>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">SHIPPING & LOGISTICS</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">B2B WHOLESALE</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">TECHNICAL MANUALS</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">PRIVACY POLICY</a></li>
            </ul>
          </div>
          
          {/* Column 4: CONNECT */}
          <div>
            <div className="flex items-center mb-6">
              <div className="w-1 h-8 bg-yellow-400 mr-4"></div>
              <h3 className="text-xl font-bold uppercase tracking-wide">CONNECT</h3>
            </div>
            <div className="flex space-x-4">
              {/* Globe Icon */}
              <div className="w-12 h-12 border-2 border-gray-600 rounded-lg flex items-center justify-center hover:border-yellow-400 transition-all duration-300 cursor-pointer">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9 9m9-9c1.657 0 3 1.343 3 3s-1.343 3-3 3m0 0a3 3 0 00-3-3m3 3v-3m-3 3h3" />
                </svg>
              </div>
              {/* Chat Icon */}
              <div className="w-12 h-12 border-2 border-gray-600 rounded-lg flex items-center justify-center hover:border-yellow-400 transition-all duration-300 cursor-pointer">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.003 9.003 0 00-9 8c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8z" />
                </svg>
              </div>
              {/* Email Icon */}
              <div className="w-12 h-12 border-2 border-gray-600 rounded-lg flex items-center justify-center hover:border-yellow-400 transition-all duration-300 cursor-pointer">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>
          
        </div>
        
        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              © 2024 PRIME DECORS INDUSTRIAL. ALL RIGHTS RESERVED.
            </p>
            <div className="flex space-x-8">
              <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">COOKIE POLICY</a>
              <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm">TERMS OF TRADE</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
