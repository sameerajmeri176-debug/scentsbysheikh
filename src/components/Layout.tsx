import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingActions } from './FloatingActions';
import { SearchOverlay } from './SearchOverlay';
import { CartDrawer } from './CartDrawer';
import { CartToast } from './CartToast';
import { SpotlightModal } from './SpotlightModal';
import { NewYearDecor } from './NewYearDecor';
import { NewYearPromoModal } from './NewYearPromoModal';

const BACKDROP_POSTER_IMAGE =
  '/assets/aistudio/Gemini_Generated_Image_4efs6f4efs6f4efs_f9dfefac.jpg';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Fixed Full-Screen Backdrop Layer (Works on Desktop, Mobile & iOS Safari) */}
      <div
        aria-hidden="true"
        data-testid="fixed-backdrop-layer"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#0c0907]"
      >
        <img
          src={BACKDROP_POSTER_IMAGE}
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-110 object-cover opacity-45 blur-xl"
        />
        <img
          src={BACKDROP_POSTER_IMAGE}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-contain object-center"
        />
      </div>

      {/* Subtle Ambient New Year 2027 Champagne Gold Sparkles */}
      <NewYearDecor />

      {/* Scrolling Foreground Application Shell */}
      <div
        data-testid="foreground-shell"
        className="relative z-10 flex min-h-screen flex-col bg-transparent text-[#38271F]"
      >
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
        <NewYearPromoModal />
      </div>
    </>
  );
}
