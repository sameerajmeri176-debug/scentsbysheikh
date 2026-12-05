import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingActions } from './FloatingActions';
import { SearchOverlay } from './SearchOverlay';
import { CartDrawer } from './CartDrawer';
import { CartToast } from './CartToast';
import { SpotlightModal } from './SpotlightModal';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5EFE5] text-[#38271F]">
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <FloatingActions />
      <SearchOverlay />
      <CartDrawer />
      <CartToast />
      <SpotlightModal />
    </div>
  );
}
