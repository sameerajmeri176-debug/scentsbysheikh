import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Heart, Menu, Search, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useStore } from '../context/StoreContext';
import { AssetImage } from './AssetImage';

const SHOP_DROPDOWN_LINKS = [
  { label: "Men's", to: '/collections/mens', note: 'Structured & bold 50 ML scents' },
  { label: "Women's", to: '/collections/womens', note: 'Luminous & graceful 50 ML scents' },
  { label: 'All Products', to: '/shop', note: 'Browse all 50 perfumes (Rs. 1,799)' },
];

const COLLECTIONS_DROPDOWN_LINKS = [
  { label: 'Featured', to: '/collections?section=featured', note: 'Curated house selections' },
  { label: 'Best Sellers', to: '/collections?section=best-sellers', note: 'Our 15 selected customer favourites' },
  { label: 'New Arrivals', to: '/collections?section=new-arrivals', note: 'Latest additions to the collection' },
  { label: 'Exclusive', to: '/collections?section=exclusive', note: 'Sheikh Signature (Rs. 1,999)' },
];

export function Navbar() {
  const { wishlistIds, openSearch } = useStore();
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState<'shop' | 'collections' | null>(null);
  const openMenuRef = useRef<'shop' | 'collections' | null>(null);
  const lastHoverOpenAtRef = useRef<number>(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const [mobileCollectionsOpen, setMobileCollectionsOpen] = useState(false);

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

  return (
    <>
      {siteConfig.announcementBar.enabled && (
        <div className="border-b border-[#D4AF6A]/20 bg-[#050507] px-4 py-2 text-center text-[11px] leading-snug tracking-wide text-[#E8D09B] sm:text-xs">
          <p className="mx-auto max-w-7xl">{siteConfig.announcementBar.text}</p>
        </div>
      )}

      <header
        className="sticky top-0 z-40 border-b border-[#D4AF6A]/25 bg-[#0A0A0C]/95 backdrop-blur-md"
        onMouseLeave={() => setMenuState(null)}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark / Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-[#D4AF6A] transition-colors hover:text-[#E8D09B]"
          >
            <AssetImage
              src={siteConfig.logoPath}
              alt={siteConfig.logoAlt}
              variant="logo"
              className="h-8 w-auto object-contain"
            />
            <span className="font-serif text-xl font-semibold tracking-[0.06em] sm:text-2xl">
              {siteConfig.brandName}
            </span>
          </Link>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-[#C8C3B8] md:flex"
          >
            <Link
              to="/"
              className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#E8D09B] ${
                location.pathname === '/' ? 'text-[#E8D09B] underline underline-offset-8 decoration-[#D4AF6A]' : ''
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
                className={`flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#E8D09B] ${
                  location.pathname.startsWith('/shop') ||
                  location.pathname.startsWith('/collections/m') ||
                  location.pathname.startsWith('/collections/w')
                    ? 'text-[#E8D09B] underline underline-offset-8 decoration-[#D4AF6A]'
                    : ''
                }`}
              >
                <span>Shop</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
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
                className={`flex items-center gap-1 whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#E8D09B] ${
                  location.pathname === '/collections'
                    ? 'text-[#E8D09B] underline underline-offset-8 decoration-[#D4AF6A]'
                    : ''
                }`}
              >
                <span>Collections</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#D4AF6A]" aria-hidden="true" />
              </button>
            </div>

            <Link
              to="/about"
              className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#E8D09B] ${
                location.pathname === '/about' ? 'text-[#E8D09B] underline underline-offset-8 decoration-[#D4AF6A]' : ''
              }`}
            >
              About
            </Link>

            <Link
              to="/contact"
              className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#E8D09B] ${
                location.pathname === '/contact' ? 'text-[#E8D09B] underline underline-offset-8 decoration-[#D4AF6A]' : ''
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Zone 3: Search, Wishlist, & Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Open fragrance search"
              className="flex h-10 w-10 items-center justify-center text-[#D4AF6A] transition-colors hover:text-[#E8D09B]"
            >
              <Search className="h-4.5 w-4.5" aria-hidden="true" />
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlistIds.length} saved)`}
              className="relative flex h-10 w-10 items-center justify-center text-[#D4AF6A] transition-colors hover:text-[#E8D09B]"
            >
              <Heart className="h-4.5 w-4.5" aria-hidden="true" />
              {wishlistIds.length > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center bg-[#D4AF6A] px-1 text-[10px] font-bold text-[#0A0A0C] tabular-nums">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center text-[#D4AF6A] md:hidden"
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
          <div className="hidden border-t border-[#D4AF6A]/25 bg-[#101013] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.9)] md:block">
            <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-8">
              <div className="col-span-4 border-r border-[#D4AF6A]/20 pr-6">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#D4AF6A]">
                  {openMenu === 'shop' ? 'Shop by Fragrance Wardrobe' : 'Curated House Edits'}
                </p>
                <p className="mt-2 font-serif text-2xl font-semibold text-[#E8D09B]">
                  {openMenu === 'shop' ? 'Explore 50 ML Creations' : 'Signature & Seasonal Picks'}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#B8B4AA]">
                  {openMenu === 'shop'
                    ? 'Every regular 50 ML perfume is Rs. 1,799 PKR. Order seamlessly via WhatsApp with nationwide Cash on Delivery.'
                    : 'Discover our 15 selected Best Sellers, new additions, Gift Collection, and flagship Sheikh Signature.'}
                </p>
              </div>

              <div className="col-span-5 grid grid-cols-2 gap-4">
                {(openMenu === 'shop' ? SHOP_DROPDOWN_LINKS : COLLECTIONS_DROPDOWN_LINKS).map(
                  (item, idx) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMenuState(null)}
                      className={`group border border-[#D4AF6A]/20 bg-[#15151A] p-4 transition-colors hover:border-[#D4AF6A]/70 hover:bg-[#1B1B22] ${
                        openMenu === 'shop' && idx === 2 ? 'col-span-2' : ''
                      }`}
                    >
                      <span className="block font-serif text-lg font-semibold text-[#D4AF6A] group-hover:text-[#E8D09B]">
                        {item.label}
                      </span>
                      <span className="mt-1 block text-xs text-[#B8B4AA]">{item.note}</span>
                    </Link>
                  )
                )}
              </div>

              <div className="col-span-3 flex flex-col justify-between border border-[#D4AF6A]/30 bg-gradient-to-b from-[#17171C] to-[#111114] p-5">
                <div>
                  <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#D4AF6A]">
                    Special Spotlight
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#E8D09B]">
                    {openMenu === 'shop' ? 'Sheikh Signature' : 'Gift Collection'}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B8B4AA]">
                    {openMenu === 'shop'
                      ? 'Flagship 50 ML house edition (Rs. 1,999) with complimentary gift packaging.'
                      : 'Free gift packaging on Sheikh Signature (Rs. 1,999).'}
                  </p>
                </div>
                <Link
                  to={openMenu === 'shop' ? '/product/sheikh-signature' : '/gift-collection'}
                  onClick={() => setMenuState(null)}
                  className="mt-4 inline-block text-xs font-semibold tracking-wider uppercase text-[#D4AF6A] transition-colors hover:text-[#F5F2EB]"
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
            className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-[#D4AF6A]/25 bg-[#0A0A0C] px-4 py-5 md:hidden"
          >
            <ul className="space-y-1 text-base font-medium text-[#F5F2EB]">
              <li>
                <Link
                  to="/"
                  className="block border-b border-[#D4AF6A]/15 py-3 hover:text-[#E8D09B]"
                >
                  Home
                </Link>
              </li>

              <li className="border-b border-[#D4AF6A]/15">
                <button
                  type="button"
                  aria-expanded={mobileShopOpen}
                  onClick={() => setMobileShopOpen((v) => !v)}
                  className="flex w-full items-center justify-between py-3 text-left text-[#F5F2EB]"
                >
                  <span>Shop</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#D4AF6A] transition-transform ${mobileShopOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {mobileShopOpen && (
                  <ul className="space-y-1 pb-3 pl-4 text-sm text-[#B8B4AA]">
                    {SHOP_DROPDOWN_LINKS.map((item) => (
                      <li key={item.to}>
                        <Link to={item.to} className="block py-2 hover:text-[#E8D09B]">
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              <li className="border-b border-[#D4AF6A]/15">
                <button
                  type="button"
                  aria-expanded={mobileCollectionsOpen}
                  onClick={() => setMobileCollectionsOpen((v) => !v)}
                  className="flex w-full items-center justify-between py-3 text-left text-[#F5F2EB]"
                >
                  <span>Collections</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#D4AF6A] transition-transform ${mobileCollectionsOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {mobileCollectionsOpen && (
                  <ul className="space-y-1 pb-3 pl-4 text-sm text-[#B8B4AA]">
                    {COLLECTIONS_DROPDOWN_LINKS.map((item) => (
                      <li key={item.to}>
                        <Link to={item.to} className="block py-2 hover:text-[#E8D09B]">
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              <li>
                <Link to="/gift-collection" className="block border-b border-[#D4AF6A]/15 py-3 hover:text-[#E8D09B]">
                  Gift Collection
                </Link>
              </li>
              <li>
                <Link to="/about" className="block border-b border-[#D4AF6A]/15 py-3 hover:text-[#E8D09B]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="block border-b border-[#D4AF6A]/15 py-3 hover:text-[#E8D09B]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="block border-b border-[#D4AF6A]/15 py-3 hover:text-[#E8D09B]">
                  Wishlist ({wishlistIds.length})
                </Link>
              </li>
              <li>
                <Link to="/faq" className="block border-b border-[#D4AF6A]/15 py-3 hover:text-[#E8D09B]">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/terms" className="block py-3 hover:text-[#E8D09B]">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
