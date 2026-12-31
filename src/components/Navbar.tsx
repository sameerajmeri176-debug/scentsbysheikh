import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  ExternalLink,
  Facebook,
  Heart,
  Instagram,
  Menu,
  MessageCircle,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import { useStore } from '../context/StoreContext';
import { useNewYearOfferStatus } from '../hooks/useNewYearOffer';
import { getNextRotatingIndex } from '../utils/storeLogic';
import { AssetImage } from './AssetImage';
import { RichPriceText } from './Price';
import { NewYearGarland } from './NewYearDecor';

const SHOP_DROPDOWN_LINKS = [
  { label: "Men's", to: '/collections/mens', note: 'Structured & bold 50 ML scents' },
  { label: "Women's", to: '/collections/womens', note: 'Luminous & graceful 50 ML scents' },
  { label: 'All Products', to: '/shop', note: 'All 47 perfumes · Sale Rs. 1,619 (-10%)', expiredNote: 'All 47 perfumes · Sale Rs. 1,799' },
];

const COLLECTIONS_DROPDOWN_LINKS = [
  { label: 'Featured', to: '/collections?section=featured', note: 'Curated house selections' },
  { label: 'Best Sellers', to: '/collections?section=best-sellers', note: 'Our 15 selected customer favourites' },
  { label: 'New Arrivals', to: '/collections?section=new-arrivals', note: 'Latest additions to the collection' },
  { label: 'Exclusive', to: '/collections?section=exclusive', note: 'Sheikh Signature · Sale Rs. 1,799 (-10%)', expiredNote: 'Sheikh Signature · Sale Rs. 1,999' },
];

export function Navbar() {
  const { wishlistIds, cartCount, openCart, openSearch } = useStore();
  const { active: nyActive } = useNewYearOfferStatus();
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState<'shop' | 'collections' | null>(null);
  const openMenuRef = useRef<'shop' | 'collections' | null>(null);
  const lastHoverOpenAtRef = useRef<number>(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const [mobileCollectionsOpen, setMobileCollectionsOpen] = useState(false);
  const [promoIndex, setPromoIndex] = useState(0);
  const rotatingLinks = nyActive
    ? siteConfig.announcementBar.rotatingLinks
    : siteConfig.announcementBar.rotatingLinks.filter(
        (item) => item.id !== 'new-year-first-10' && item.id !== 'new-year-sale-10'
      );
  const activePromo = rotatingLinks[promoIndex % rotatingLinks.length];
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const setMenuState = (next: 'shop' | 'collections' | null) => {
    openMenuRef.current = next;
    setOpenMenu(next);
  };

  const openMenuOnHover = (menu: 'shop' | 'collections') => {
    if (openMenuRef.current !== menu) {
      lastHoverOpenAtRef.current = Date.now();
      setMenuState(menu);
    }
  };

  const toggleMenuOnClick = (menu: 'shop' | 'collections') => {
    if (openMenuRef.current === menu && Date.now() - lastHoverOpenAtRef.current < 500) {
      return;
    }
    setMenuState(openMenuRef.current === menu ? null : menu);
  };

  useEffect(() => {
    setMenuState(null);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuState(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!siteConfig.announcementBar.enabled || rotatingLinks.length <= 1) return;
    const timer = window.setInterval(() => {
      setPromoIndex((prev) => getNextRotatingIndex(prev, rotatingLinks.length));
    }, siteConfig.announcementBar.intervalMs);
    return () => window.clearInterval(timer);
  }, [rotatingLinks.length]);

  return (
    <>
      {siteConfig.announcementBar.enabled && activePromo && (
        <div
          data-testid="top-rotating-bar"
          className="border-b border-[#C5A46D]/35 bg-[#65432F] px-4 py-2 text-center text-[11px] leading-snug tracking-wide text-[#FFFDF8] sm:text-xs"
        >
          <p className="mx-auto flex max-w-7xl items-center justify-center gap-2 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={activePromo.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center justify-center"
              >
                {activePromo.isInternal ? (
                  <Link
                    to={activePromo.href}
                    data-testid="top-rotating-link"
                    className="inline-flex items-center gap-2 font-semibold text-[#FFFDF8] underline-offset-4 transition-colors hover:text-[#E8D8C3] hover:underline"
                  >
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                    <span>{activePromo.text}</span>
                  </Link>
                ) : (
                  <a
                    href={activePromo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="top-rotating-link"
                    className="inline-flex items-center gap-2 font-medium text-[#FFFDF8] underline-offset-4 transition-colors hover:text-[#E8D8C3] hover:underline"
                  >
                    {activePromo.id === 'instagram' && (
                      <Instagram className="h-3.5 w-3.5 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                    )}
                    {activePromo.id === 'tiktok' && (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-3.5 w-3.5 shrink-0 text-[#C5A46D]"
                        aria-hidden="true"
                      >
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.23 8.23 0 0 0 4.76 1.51V6.79a4.8 4.8 0 0 1-1-.1Z" />
                      </svg>
                    )}
                    {activePromo.id === 'facebook' && (
                      <Facebook className="h-3.5 w-3.5 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                    )}
                    {activePromo.id === 'whatsapp-channel' && (
                      <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                    )}
                    <span>{activePromo.text}</span>
                    <ExternalLink className="h-3 w-3 shrink-0 text-[#C5A46D]" aria-hidden="true" />
                  </a>
                )}
              </motion.span>
            </AnimatePresence>
          </p>
        </div>
      )}

      <header
        className="sticky top-0 z-40 border-b border-[#C5A46D]/45 bg-[#FFFDF8]/95 backdrop-blur-md"
        onMouseLeave={() => setMenuState(null)}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-6 sm:px-6 md:gap-8 lg:px-8">
          {/* Zone 1: Brand Wordmark / Logo */}
          <Link
            to="/"
            className="flex min-w-0 items-center gap-2 whitespace-nowrap text-[#38271F] transition-colors hover:text-[#65432F] sm:shrink-0 sm:gap-2.5"
          >
            <AssetImage
              src={siteConfig.logoPath}
              alt={siteConfig.logoAlt}
              variant="logo"
              className="h-7 w-auto shrink-0 object-contain sm:h-8"
            />
            <span className="truncate font-serif text-base font-semibold tracking-[0.04em] sm:text-xl sm:tracking-[0.06em] lg:text-2xl">
              {siteConfig.brandName}
            </span>
          </Link>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#5B4236] md:flex"
          >
            <Link
              to="/"
              className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#38271F] ${
                location.pathname === '/' ? 'text-[#38271F] underline underline-offset-8 decoration-[#C5A46D]' : ''
              }`}
            >
              Home
            </Link>

            {/* Shop Mega Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => openMenuOnHover('shop')}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'shop'}
                aria-haspopup="true"
                onClick={() => toggleMenuOnClick('shop')}
                className={`flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#38271F] ${
                  location.pathname.startsWith('/shop') ||
                  location.pathname.startsWith('/collections/m') ||
                  location.pathname.startsWith('/collections/w')
                    ? 'text-[#38271F] underline underline-offset-8 decoration-[#C5A46D]'
                    : ''
                }`}
              >
                <span>Shop</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#65432F]" aria-hidden="true" />
              </button>
            </div>

            {/* Collections Mega Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => openMenuOnHover('collections')}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'collections'}
                aria-haspopup="true"
                onClick={() => toggleMenuOnClick('collections')}
                className={`flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#38271F] ${
                  location.pathname === '/collections'
                    ? 'text-[#38271F] underline underline-offset-8 decoration-[#C5A46D]'
                    : ''
                }`}
              >
                <span>Collections</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#65432F]" aria-hidden="true" />
              </button>
            </div>

            <Link
              to="/about"
              className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#38271F] ${
                location.pathname === '/about' ? 'text-[#38271F] underline underline-offset-8 decoration-[#C5A46D]' : ''
              }`}
            >
              About
            </Link>

            <Link
              to="/contact"
              className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#38271F] ${
                location.pathname === '/contact' ? 'text-[#38271F] underline underline-offset-8 decoration-[#C5A46D]' : ''
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Zone 3: Search, Wishlist, & Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-0.5 sm:gap-2">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Open fragrance search"
              className="flex h-10 w-10 items-center justify-center text-[#38271F] transition-colors hover:text-[#65432F]"
            >
              <Search className="h-4.5 w-4.5" aria-hidden="true" />
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlistIds.length} saved)`}
              className="relative flex h-10 w-10 items-center justify-center text-[#38271F] transition-colors hover:text-[#65432F]"
            >
              <Heart className="h-4.5 w-4.5" aria-hidden="true" />
              {wishlistIds.length > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center bg-[#38271F] px-1 text-[10px] font-bold text-[#FFFDF8] tabular-nums">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open scent bag (${cartCount} items)`}
              data-testid="navbar-cart-button"
              className="relative flex h-10 w-10 items-center justify-center text-[#38271F] transition-colors hover:text-[#65432F]"
            >
              <ShoppingBag className="h-4.5 w-4.5" aria-hidden="true" />
              {cartCount > 0 && (
                <span
                  data-testid="navbar-cart-count"
                  className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center bg-[#65432F] px-1 text-[10px] font-bold text-[#FFFDF8] tabular-nums"
                >
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center text-[#38271F] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop Luxury Mega Menu Panel */}
        {openMenu && (
          <div className="hidden border-t border-[#C5A46D]/45 bg-[#FFFDF8] shadow-[0_24px_50px_-14px_rgba(56,39,31,0.18)] md:block">
            <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-8">
              <div className="col-span-4 border-r border-[#C5A46D]/35 pr-6">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#65432F]">
                  {openMenu === 'shop' ? 'Shop by Fragrance Wardrobe' : 'Curated House Edits'}
                </p>
                <p className="mt-2 font-serif text-2xl font-semibold text-[#38271F]">
                  {openMenu === 'shop' ? 'Explore 50 ML Creations' : 'Signature & Seasonal Picks'}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#5B4236]">
                  <RichPriceText
                    text={
                      openMenu === 'shop'
                        ? nyActive
                          ? 'Sale Offer + New Year 10% Off! Regular 50 ML: Rs. 1,999 → Rs. 1,799 → Rs. 1,619 PKR with nationwide COD.'
                          : 'Sale Offer: Regular 50 ML Rs. 1,999 → Rs. 1,799 PKR with direct WhatsApp ordering and nationwide COD.'
                        : 'Discover our 15 selected Best Sellers, new additions, Gift Collection, and flagship Sheikh Signature.'
                    }
                  />
                </p>
              </div>

              <div className="col-span-5 grid grid-cols-2 gap-4">
                {(openMenu === 'shop' ? SHOP_DROPDOWN_LINKS : COLLECTIONS_DROPDOWN_LINKS).map(
                  (item, idx) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMenuState(null)}
                      className={`group border border-[#C5A46D]/35 bg-[#F5EFE5] p-4 transition-colors hover:border-[#65432F] hover:bg-[#E8D8C3] ${
                        openMenu === 'shop' && idx === 2 ? 'col-span-2' : ''
                      }`}
                    >
                      <span className="block font-serif text-lg font-semibold text-[#38271F] group-hover:text-[#65432F]">
                        {item.label}
                      </span>
                      <span className="mt-1 block text-xs text-[#5B4236]">
                        <RichPriceText
                          text={!nyActive && 'expiredNote' in item && item.expiredNote ? item.expiredNote : item.note}
                        />
                      </span>
                    </Link>
                  )
                )}
              </div>

              <div className="col-span-3 flex flex-col justify-between border border-[#C5A46D]/60 bg-gradient-to-b from-[#E8D8C3] to-[#F5EFE5] p-5">
                <div>
                  <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#65432F]">
                    Special Spotlight
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#38271F]">
                    {openMenu === 'shop' ? 'Sheikh Signature' : 'Gift Collection'}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5B4236]">
                    <RichPriceText
                      text={
                        openMenu === 'shop'
                          ? nyActive
                            ? 'Flagship 50 ML (Was Rs. 2,499 → Sale Rs. 1,999 → New Year Rs. 1,799) for bold long lasting presence.'
                            : 'Flagship 50 ML (Was Rs. 2,499 → Sale Rs. 1,999) for bold long lasting presence.'
                          : 'Bespoke gift box packaging available for any 50 ML perfume (Rs. 250).'
                      }
                    />
                  </p>
                </div>
                <Link
                  to={openMenu === 'shop' ? '/product/sheikh-signature' : '/gift-collection'}
                  onClick={() => setMenuState(null)}
                  className="mt-4 inline-block text-xs font-semibold tracking-wider uppercase text-[#65432F] transition-colors hover:text-[#38271F]"
                >
                  {openMenu === 'shop' ? 'Explore Signature →' : 'View Gift Guide →'}
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Hamburger Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-[#C5A46D]/40 bg-[#F5EFE5] px-4 py-5 md:hidden"
          >
            <ul className="space-y-1 text-base font-medium text-[#38271F]">
              <li>
                <Link
                  to="/"
                  className="block border-b border-[#C5A46D]/25 py-3 hover:text-[#65432F]"
                >
                  Home
                </Link>
              </li>

              <li className="border-b border-[#C5A46D]/25">
                <button
                  type="button"
                  aria-expanded={mobileShopOpen}
                  onClick={() => setMobileShopOpen((v) => !v)}
                  className="flex w-full items-center justify-between py-3 text-left text-[#38271F]"
                >
                  <span>Shop</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#65432F] transition-transform ${mobileShopOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {mobileShopOpen && (
                  <ul className="space-y-1 pb-3 pl-4 text-sm text-[#5B4236]">
                    {SHOP_DROPDOWN_LINKS.map((item) => (
                      <li key={item.to}>
                        <Link to={item.to} className="block py-2 hover:text-[#38271F]">
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              <li className="border-b border-[#C5A46D]/25">
                <button
                  type="button"
                  aria-expanded={mobileCollectionsOpen}
                  onClick={() => setMobileCollectionsOpen((v) => !v)}
                  className="flex w-full items-center justify-between py-3 text-left text-[#38271F]"
                >
                  <span>Collections</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#65432F] transition-transform ${mobileCollectionsOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {mobileCollectionsOpen && (
                  <ul className="space-y-1 pb-3 pl-4 text-sm text-[#5B4236]">
                    {COLLECTIONS_DROPDOWN_LINKS.map((item) => (
                      <li key={item.to}>
                        <Link to={item.to} className="block py-2 hover:text-[#38271F]">
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              <li>
                <Link to="/gift-collection" className="block border-b border-[#C5A46D]/25 py-3 hover:text-[#65432F]">
                  Gift Collection
                </Link>
              </li>
              <li>
                <Link to="/about" className="block border-b border-[#C5A46D]/25 py-3 hover:text-[#65432F]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="block border-b border-[#C5A46D]/25 py-3 hover:text-[#65432F]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="block border-b border-[#C5A46D]/25 py-3 hover:text-[#65432F]">
                  Wishlist ({wishlistIds.length})
                </Link>
              </li>
              <li>
                <Link to="/faq" className="block border-b border-[#C5A46D]/25 py-3 hover:text-[#65432F]">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/terms" className="block py-3 hover:text-[#65432F]">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </nav>
        )}
        {/* Top Scroll-Progress Hairline (2px GPU scaleX) */}
        <motion.div
          aria-hidden="true"
          data-testid="scroll-progress-hairline"
          style={{ scaleX }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#65432F] via-[#C5A46D] to-[#65432F]"
        />
        {/* Delicate New Year 2027 Champagne Gold Garland */}
        <div className="pointer-events-none absolute inset-x-0 top-full">
          <NewYearGarland />
        </div>
      </header>
    </>
  );
}
