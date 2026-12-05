import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { StoreProvider } from './context/StoreContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ShopAllPage } from './pages/ShopAllPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { CollectionCategoryPage } from './pages/CollectionCategoryPage';
import { GiftCollectionPage } from './pages/GiftCollectionPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { WishlistPage } from './pages/WishlistPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace(/^#/, '');
      const timer = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <StoreProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopAllPage />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route
                path="/collections/mens"
                element={
                  <CollectionCategoryPage
                    collection="Men's"
                    title="Men's Collection"
                    description="Structured, commanding 50 ML fragrances crafted for confident daily wear and evening presence."
                  />
                }
              />
              <Route
                path="/collections/womens"
                element={
                  <CollectionCategoryPage
                    collection="Women's"
                    title="Women's Collection"
                    description="Luminous, graceful 50 ML creations designed to linger softly from daylight into twilight."
                  />
                }
              />
              <Route path="/gift-collection" element={<GiftCollectionPage />} />
              <Route path="/product/:slug" element={<ProductDetailPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </StoreProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
