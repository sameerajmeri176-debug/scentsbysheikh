import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The page you requested could not be found on SCENT'S BY SHEIKH."
      />
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#D4AF6A]">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-[#E8D09B] sm:text-5xl">
          This page could not be found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#C8C3B8]">
          Return to our storefront to explore Sheikh Signature or browse all 50 perfumes.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="btn-royal-gold px-6 py-3 text-xs font-semibold tracking-wider uppercase"
          >
            Back to Home
          </Link>
          <Link
            to="/shop"
            className="btn-royal-outline px-6 py-3 text-xs font-semibold tracking-wider uppercase"
          >
            Shop All 50 Perfumes
          </Link>
        </div>
      </div>
    </>
  );
}
