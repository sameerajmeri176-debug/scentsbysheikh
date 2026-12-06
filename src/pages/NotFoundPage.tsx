import { Link } from 'react-router-dom';
import { REGULAR_PRODUCTS } from '../data/products';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The page you requested could not be found on SCENT'S BY SHEIKH."
      />
      <div className="bg-[#F5EFE5]/92 backdrop-blur-[2px]">
        <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#65432F]">
            404 · Page Not Found
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold text-[#38271F] sm:text-5xl">
            This page could not be found
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#5B4236]">
            Return to our storefront to explore Sheikh Signature or browse all {REGULAR_PRODUCTS.length} perfumes.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="btn-espresso px-6 py-3 text-xs font-semibold tracking-wider uppercase"
            >
              Back to Home
            </Link>
            <Link
              to="/shop"
              className="btn-beige-outline px-6 py-3 text-xs font-semibold tracking-wider uppercase"
            >
              Shop All {REGULAR_PRODUCTS.length} Perfumes
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
