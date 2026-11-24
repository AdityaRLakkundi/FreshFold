import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../common/Navbar';
import Footer from '../common/Footer';

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFCFB] dark:bg-[#070D13] text-[#263238] dark:text-[#E2E8F0] transition-colors duration-300 relative selection:bg-[#42B895]/20 selection:text-[#42B895]">
      {/* Subtle Laundry Care Texture Watermark */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.035] dark:opacity-[0.025] z-0 bg-repeat"
        style={{
          backgroundImage: `radial-gradient(#42B895 0.75px, transparent 0.75px), radial-gradient(#172B3A 0.75px, #FAFCFB 0.75px)`,
          backgroundSize: '30px 30px'
        }}
        aria-hidden="true"
      />
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}

