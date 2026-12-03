import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import { buildWhatsAppInquiryUrl } from '../utils/storeLogic';
import { AssetImage } from './AssetImage';

export function Footer() {
  const whatsappGeneralUrl = buildWhatsAppInquiryUrl(
    siteConfig.whatsappNumber,
    "Hello SCENT'S BY SHEIKH, I would like to inquire about ordering a fragrance."
  );

  return (
    <footer className="border-t border-[#D4AF6A]/25 bg-[#060608] text-[#F5F2EB]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3 text-[#D4AF6A] transition-colors hover:text-[#E8D09B]">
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
            <p className="mt-2 font-serif text-lg italic text-[#E8D09B]">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B8B4AA]">
              Luxury 50 ML fragrances crafted for everyday elegance and memorable occasions across Pakistan. Direct personal ordering and delivery coordination via WhatsApp.
            </p>
            <div className="mt-6">
              <a
                href={whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-gold inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wider uppercase whitespace-nowrap"
              >
                Order on WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2">
            <h3 className="font-serif text-lg font-semibold text-[#D4AF6A]">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F2EB]/90">
              <li><Link to="/" className="transition-colors hover:text-[#E8D09B]">Home</Link></li>
              <li><Link to="/shop" className="transition-colors hover:text-[#E8D09B]">Shop All 50</Link></li>
              <li><Link to="/wishlist" className="transition-colors hover:text-[#E8D09B]">Wishlist</Link></li>
              <li><Link to="/about" className="transition-colors hover:text-[#E8D09B]">About Us</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-[#E8D09B]">Contact Us</Link></li>
            </ul>
          </div>

          {/* Collections Column */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-[#D4AF6A]">Collections</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F2EB]/90">
              <li><Link to="/product/sheikh-signature" className="transition-colors hover:text-[#E8D09B]">Sheikh Signature (Rs. 1,999)</Link></li>
              <li><Link to="/collections/mens" className="transition-colors hover:text-[#E8D09B]">Men’s Collection</Link></li>
              <li><Link to="/collections/womens" className="transition-colors hover:text-[#E8D09B]">Women’s Collection</Link></li>
              <li><Link to="/gift-collection" className="transition-colors hover:text-[#E8D09B]">Gift Collection</Link></li>
              <li><Link to="/collections?section=best-sellers" className="transition-colors hover:text-[#E8D09B]">Top 15 Best Sellers</Link></li>
              <li><Link to="/collections?section=new-arrivals" className="transition-colors hover:text-[#E8D09B]">New Arrivals</Link></li>
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-[#D4AF6A]">Connect &amp; Care</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F2EB]/90">
              <li>
                <span className="text-[#A8A49B]">WhatsApp:</span>{' '}
                <a href={whatsappGeneralUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#E8D09B]">
                  {siteConfig.whatsappDisplayNumber}
                </a>
              </li>
              <li>
                <span className="text-[#A8A49B]">Phone:</span>{' '}
                <a href={`tel:${siteConfig.callNumber}`} className="transition-colors hover:text-[#E8D09B]">
                  {siteConfig.callDisplayNumber}
                </a>
              </li>
              <li>
                <span className="text-[#A8A49B]">Email:</span>{' '}
                <a href={`mailto:${siteConfig.businessEmail}`} className="break-all transition-colors hover:text-[#E8D09B]">
                  {siteConfig.businessEmail}
                </a>
              </li>
              <li>
                <span className="text-[#A8A49B]">Delivery:</span> 5–6 Working Days (Pakistan)
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs tracking-wider uppercase text-[#D4AF6A]">
              <a href="https://www.instagram.com/scentsbysheikh?mdxt=NTZwOWllbDY2bmh4" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#F5F2EB]">
                Instagram
              </a>
              <a href={siteConfig.socialLinks.tiktok} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#F5F2EB]">
                TikTok
              </a>
              <a href={siteConfig.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#F5F2EB]">
                Facebook
              </a>
              <a href={siteConfig.socialLinks.whatsappChannel} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#F5F2EB]">
                WhatsApp Channel
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#D4AF6A]/20 pt-8 text-xs text-[#A8A49B] sm:flex-row sm:items-center">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/faq" className="text-[#F5F2EB]/90 transition-colors hover:text-[#D4AF6A]">
              FAQ
            </Link>
            <Link to="/terms" className="text-[#F5F2EB]/90 transition-colors hover:text-[#D4AF6A]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
