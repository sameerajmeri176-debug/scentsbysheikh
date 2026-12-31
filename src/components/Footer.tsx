import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/storeLogic';
import { useNewYearOfferStatus } from '../hooks/useNewYearOffer';
import { AssetImage } from './AssetImage';

export function Footer() {
  const { active: nyActive } = useNewYearOfferStatus();
  return (
    <footer className="border-t border-[#C5A46D]/45 bg-[#E8D8C3]/95 text-[#38271F] backdrop-blur-[2px]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3 text-[#38271F] transition-colors hover:text-[#65432F]">
              <AssetImage
                src={siteConfig.logoPath}
                alt={siteConfig.logoAlt}
                variant="logo"
                className="h-9 w-auto object-contain"
              />
              <span className="font-serif text-2xl font-semibold tracking-[0.06em]">
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="mt-2 font-serif text-lg italic text-[#65432F]">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5B4236]">
              Luxury 50 ML fragrances crafted for everyday elegance and memorable occasions across Pakistan. Direct WhatsApp ordering with nationwide Cash on Delivery.
            </p>
            <div className="mt-6">
              <a
                href={buildWhatsAppUrl(
                  siteConfig.whatsappNumber,
                  `Assalam-o-Alaikum ${siteConfig.brandName}! I would like to explore and order a perfume.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-espresso inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wider uppercase whitespace-nowrap"
              >
                Order on WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2">
            <h3 className="font-serif text-lg font-semibold text-[#65432F]">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#38271F]">
              <li><Link to="/" className="transition-colors hover:text-[#65432F]">Home</Link></li>
              <li><Link to="/shop" className="transition-colors hover:text-[#65432F]">Shop All 47</Link></li>
              <li><Link to="/wishlist" className="transition-colors hover:text-[#65432F]">Wishlist</Link></li>
              <li><Link to="/about" className="transition-colors hover:text-[#65432F]">About Us</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-[#65432F]">Contact Us</Link></li>
            </ul>
          </div>

          {/* Collections Column */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-[#65432F]">Collections</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#38271F]">
              <li>
                <Link to="/product/sheikh-signature" className="transition-colors hover:text-[#65432F]">
                  Sheikh Signature (<span className="font-price">{nyActive ? 'Rs. 1,799' : 'Rs. 1,999'}</span>
                  {nyActive ? ' · Sale -10%' : ' · Sale'})
                </Link>
              </li>
              <li><Link to="/collections/mens" className="transition-colors hover:text-[#65432F]">Men’s Collection</Link></li>
              <li><Link to="/collections/womens" className="transition-colors hover:text-[#65432F]">Women’s Collection</Link></li>
              <li><Link to="/gift-collection" className="transition-colors hover:text-[#65432F]">Gift Collection</Link></li>
              <li><Link to="/collections?section=best-sellers" className="transition-colors hover:text-[#65432F]">Top 15 Best Sellers</Link></li>
              <li><Link to="/collections?section=new-arrivals" className="transition-colors hover:text-[#65432F]">New Arrivals</Link></li>
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-[#65432F]">Connect &amp; Care</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#38271F]">
              <li>
                <span className="text-[#65432F]">Phone:</span>{' '}
                <a href={`tel:${siteConfig.callNumber}`} className="transition-colors hover:text-[#65432F]">
                  {siteConfig.callDisplayNumber}
                </a>
              </li>
              <li>
                <span className="text-[#65432F]">Email:</span>{' '}
                <a href={`mailto:${siteConfig.businessEmail}`} className="break-all transition-colors hover:text-[#65432F]">
                  {siteConfig.businessEmail}
                </a>
              </li>
              <li>
                <span className="text-[#65432F]">WhatsApp:</span>{' '}
                <a
                  href={buildWhatsAppUrl(siteConfig.whatsappNumber, `Assalam-o-Alaikum ${siteConfig.brandName}!`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 transition-colors hover:text-[#65432F]"
                >
                  {siteConfig.whatsappDisplayNumber}
                </a>
              </li>
              <li>
                <span className="text-[#65432F]">Delivery:</span> 5–6 Working Days (Pakistan)
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold tracking-wider uppercase text-[#65432F]">
              <a href={siteConfig.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#38271F]">
                Instagram
              </a>
              <a href={siteConfig.socialLinks.tiktok} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#38271F]">
                TikTok
              </a>
              <a href={siteConfig.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#38271F]">
                Facebook
              </a>
              <a href={siteConfig.socialLinks.whatsappChannel} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#38271F]">
                WhatsApp Channel
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#65432F]/20 pt-8 text-xs text-[#5B4236] sm:flex-row sm:items-center">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.brandName}. All rights reserved.
            {nyActive && (
              <span className="text-[#65432F]"> · Happy New Year {siteConfig.newYearOffer.year}</span>
            )}
          </p>
          <div className="flex items-center gap-6">
            <Link to="/faq" className="text-[#38271F] transition-colors hover:text-[#65432F]">
              FAQ
            </Link>
            <Link to="/terms" className="text-[#38271F] transition-colors hover:text-[#65432F]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
