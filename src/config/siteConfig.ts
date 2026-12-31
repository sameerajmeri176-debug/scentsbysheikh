/**
 * CENTRAL EDITABLE CONFIGURATION — SCENT'S BY SHEIKH
 * ---------------------------------------------------------------------------
 * Update your brand details, contact phone, social links, payment details,
 * banners, and gift packaging charges in this single file.
 *
 * IMPORTANT PLACEHOLDER NOTICE:
 * Replace all [PLACEHOLDER] values below with your actual business details
 * before deploying to production.
 */

export interface PaymentAccount {
  id: string;
  method: 'Cash on Delivery (COD)' | 'Bank Transfer' | 'Easypaisa' | 'JazzCash';
  description: string;
  accountTitle: string;
  accountNumber: string;
  bankOrProvider?: string;
  iban?: string;
}

export interface BannerItem {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaLink: string;
  image: string;
  imageAlt: string;
}

export interface InstagramPostItem {
  id: string;
  image: string;
  caption: string;
  link: string;
  alt: string;
}

export const siteConfig = {
  // Brand Identity
  brandName: "SCENT'S BY SHEIKH",
  tagline: 'Elegance in Every Drop',
  market: 'Pakistan',
  currencySymbol: 'Rs.',
  currencyCode: 'PKR',
  copyrightYear: '2027',

  // New Year 2027 Sale & First 10 Orders Offer (Auto-expires after 1 week)
  newYearOffer: {
    enabled: true,
    year: 2027,
    endsAt: '2027-01-07T23:59:59+05:00',
    saleTitle: 'New Year 2027 Sale',
    discountPercent: 10,
    discountLabel: 'New Year Sale · 10% Off',
    first10DiscountPercent: 15,
    first10Badge: 'First 10 Orders · 15% Off',
    promoCode: 'NY2027-15',
    altPromoCode: 'TOP 10 CUSTOMER',
    promoCodes: ['NY2027-15', 'TOP 10 CUSTOMER'] as const,
    popupHeadline: 'Welcome 2027 in Royal Style',
    popupSubheadline:
      'Limited 1-week New Year celebration. First 10 orders enjoy 15% OFF with code NY2027-15 or TOP 10 CUSTOMER — everyone else gets 10% OFF Sale Offer prices.',
    popupImage: '/assets/aistudio/new-year-2027-coupon-poster.jpg',
    popupStorageKey: 'sbs_ny2027_popup_v3_dismissed',
  },

  // Logo Path (Place your original logo at public/images/brand/logo.png)
  logoPath: '/images/brand/logo.png',
  logoAlt: "SCENT'S BY SHEIKH Official Brand Logo",

  // Contact Configuration
  whatsappNumber: '923160616704',
  whatsappDisplayNumber: '+92 316 0616704',
  callNumber: '+923160616704',
  callDisplayNumber: '+92 316 0616704',
  businessEmail: 'hello@scentsbysheikh.example', // [PLACEHOLDER — Replace with your official email]
  businessLocation: 'Pakistan (Nationwide Delivery)',

  // Official Social Media & Channel Links
  socialLinks: {
    instagram: 'https://www.instagram.com/scentsbysheikh?mdxt=NTZwOWllbDY2bmh4',
    tiktok: 'https://www.tiktok.com/@scentbysheikh?_r=1&_t=ZN-9BSbQKUa92s',
    facebook: 'https://www.facebook.com/share/1EKK8b7dw8/',
    whatsappChannel: 'https://whatsapp.com/channel/0029Vb9PUDrHltY4nHlfTg40',
  },

  // Announcement Bar (Rotates Special Discount Deals & Official Social Channels)
  announcementBar: {
    enabled: true,
    intervalMs: 3000,
    rotatingLinks: [
      {
        id: 'new-year-first-10',
        platform: 'New Year 2027',
        text: '1 WEEK ONLY · First 10 Orders 15% Off — Code: NY2027-15 or TOP 10 CUSTOMER →',
        href: '/shop',
        isInternal: true,
      },
      {
        id: 'new-year-sale-10',
        platform: 'New Year Sale',
        text: 'SALE OFFER + 10% OFF · Regular Rs. 1,619 · Sheikh Signature Rs. 1,799 →',
        href: '/shop',
        isInternal: true,
      },
      {
        id: 'deal-pack-3',
        platform: 'Special Discount',
        text: 'SPECIAL DISCOUNT · 10 ML Pack of 3 Rs. 1,000 (Save Rs. 50) →',
        href: '/shop#tester-packs',
        isInternal: true,
      },
      {
        id: 'deal-sig-4',
        platform: 'Signature Deal',
        text: 'SPECIAL DISCOUNT · Sheikh Signature Pack of 4 (10 ML) Rs. 1,500 →',
        href: '/product/sheikh-signature#signature-pack',
        isInternal: true,
      },
      {
        id: 'instagram',
        platform: 'Instagram',
        text: 'Follow SCENT’S BY SHEIKH on Instagram · @scentsbysheikh',
        href: 'https://www.instagram.com/scentsbysheikh?mdxt=NTZwOWllbDY2bmh4',
        isInternal: false,
      },
      {
        id: 'tiktok',
        platform: 'TikTok',
        text: 'Watch our latest reels on TikTok · @scentbysheikh',
        href: 'https://www.tiktok.com/@scentbysheikh?_r=1&_t=ZN-9BSbQKUa92s',
        isInternal: false,
      },
      {
        id: 'facebook',
        platform: 'Facebook',
        text: 'Connect with SCENT’S BY SHEIKH on Facebook',
        href: 'https://www.facebook.com/share/1EKK8b7dw8/',
        isInternal: false,
      },
      {
        id: 'whatsapp-channel',
        platform: 'WhatsApp Channel',
        text: 'Join our Official WhatsApp Channel for drops & offers',
        href: 'https://whatsapp.com/channel/0029Vb9PUDrHltY4nHlfTg40',
        isInternal: false,
      },
    ],
  },

  // Hero & Promotional Banners (Place images in public/images/banners/)
  heroBanner: {
    headline: 'Sheikh Signature',
    eyebrow: 'Flagship House Edition · 50 ML',
    subheadline:
      'Our most distinguished creation, composed for lasting presence, royal depth, and a long lasting signature impression.',
    image: '/assets/aistudio/Gemini_Generated_Image_kahs56kahs56kahs_4ee81577.jpg',
    imageAlt: 'Sheikh Signature Perfume Bottle on Satin Campaign Visual',
  },

  specialOffers: [
    {
      id: 'offer-signature-edition',
      title: 'Sheikh Signature — Rs. 1,799 (Sale + 10% Off)',
      subtitle:
        'Was Rs. 2,499, Sale Offer Rs. 1,999, now Rs. 1,799 with New Year 10% off. Our signature 50 ML creation crafted for long lasting elegance.',
      ctaLabel: 'Explore Sheikh Signature',
      ctaLink: '/product/sheikh-signature',
      image: '/assets/aistudio/sheikh_signature_bf15223e.jpg',
      imageAlt: 'Sheikh Signature Presentation',
    },
    {
      id: 'offer-wardrobe-collection',
      title: '47 Perfumes — Rs. 1,619 (Sale + 10% Off)',
      subtitle:
        'Was Rs. 1,999, Sale Offer Rs. 1,799, now Rs. 1,619 in our New Year 2027 Sale. First 10 orders enjoy 15% off with code NY2027-15.',
      ctaLabel: 'Shop All 47 Perfumes',
      ctaLink: '/shop',
      image: '/assets/aistudio/ameer-ul-oud_f22cb58f.png',
      imageAlt: 'SCENT’S BY SHEIKH 50 ML Perfume Collection',
    },
  ] as BannerItem[],

  giftCollectionImage: '/assets/aistudio/gift-set.jpg_09230f35.jpg',

  // Delivery Information Policy (Do not invent fixed delivery charges)
  deliveryInfo: {
    estimatedTime: '5–6 working days',
    chargesPolicy:
      'Delivery charges are confirmed according to your city and delivery address before dispatch.',
    updatesPolicy:
      'Order confirmation and dispatch updates are coordinated directly on WhatsApp.',
  },

  // Gift Packaging Policy (Rs. 250 across all 50 ML perfumes)
  giftPackaging: {
    feeAmount: 250,
    chargeLabel: 'Rs. 250',
    policySummary:
      'Bespoke luxury gift box & ribbon wrapping is available on any 50 ML perfume—including Sheikh Signature and our 47 core fragrances—for Rs. 250.',
    otherPerfumesPolicy:
      'Add luxury gift box packaging to any 50 ML fragrance order for Rs. 250 per gift box.',
    additionalChargeDisplay: 'Rs. 250 per gift box',
  },

  // Payment Methods & Editable Account Placeholders
  paymentMethods: [
    {
      id: 'cod',
      method: 'Cash on Delivery (COD)',
      description: 'Pay in cash upon receiving your parcel anywhere in Pakistan once your order is confirmed on WhatsApp.',
      accountTitle: 'Payable to courier at delivery',
      accountNumber: 'Available nationwide',
    },
    {
      id: 'bank',
      method: 'Bank Transfer',
      description: 'Direct bank transfer prior to dispatch. Reference your Order ID when completing your transfer.',
      bankOrProvider: '[PLACEHOLDER — Bank Name]',
      accountTitle: '[PLACEHOLDER — Account Holder Title]',
      accountNumber: '[PLACEHOLDER — Account Number]',
      iban: '[PLACEHOLDER — IBAN Number]',
    },
    {
      id: 'easypaisa',
      method: 'Easypaisa',
      description: 'Quick mobile wallet payment via Easypaisa. Quote your Order ID as payment reference.',
      bankOrProvider: 'Easypaisa Mobile Account',
      accountTitle: '[PLACEHOLDER — Easypaisa Account Title]',
      accountNumber: '[PLACEHOLDER — 03XX XXXXXXX]',
    },
    {
      id: 'jazzcash',
      method: 'JazzCash',
      description: 'Quick mobile wallet payment via JazzCash. Quote your Order ID as payment reference.',
      bankOrProvider: 'JazzCash Mobile Account',
      accountTitle: '[PLACEHOLDER — JazzCash Account Title]',
      accountNumber: '[PLACEHOLDER — 03XX XXXXXXX]',
    },
  ] as PaymentAccount[],

  // Why Choose Us Pillars
  whyChooseUs: [
    {
      id: 'craft',
      number: '01',
      title: 'Curated Luxury Profiles',
      description:
        'Each 50 ML bottle is selected and presented to deliver refined projection, memorable character, and everyday elegance.',
    },
    {
      id: 'personal-service',
      number: '02',
      title: 'Direct WhatsApp Ordering',
      description:
        'Order directly through WhatsApp with personal assistance, city delivery confirmation, and smooth nationwide coordination.',
    },
    {
      id: 'packaging',
      number: '03',
      title: 'Protected Presentation',
      description:
        'Every fragrance is carefully cushioned and sealed for nationwide transit, with optional luxury gift wrapping available for Rs. 250.',
    },
    {
      id: 'variety',
      number: '04',
      title: '47 Curated Scents & Signature',
      description:
        'Browse 47 signature 50 ML fragrances across Men’s and Women’s collections alongside our flagship Sheikh Signature.',
    },
  ],

  // Manually Managed Instagram Gallery (No automatic feed — edit images & captions here)
  instagramGallery: [
    {
      id: 'ig-1',
      image: '/assets/aistudio/sheikh_signature_bf15223e.jpg',
      caption: 'Sheikh Signature — Elegance in Every Drop.',
      link: 'https://www.instagram.com/scentsbysheikh?mdxt=NTZwOWllbDY2bmh4',
      alt: "SCENT'S BY SHEIKH Sheikh Signature Showcase",
    },
    {
      id: 'ig-2',
      image: '/assets/aistudio/ameer-ul-oud_f22cb58f.png',
      caption: 'Ameer Ul Oud — Warm Eastern depth in a 50 ML crystal bottle.',
      link: 'https://www.instagram.com/scentsbysheikh?mdxt=NTZwOWllbDY2bmh4',
      alt: "SCENT'S BY SHEIKH Ameer Ul Oud Bottle",
    },
    {
      id: 'ig-3',
      image: '/assets/aistudio/gift-set.jpg_09230f35.jpg',
      caption: 'Thoughtful gifting for weddings, Eid, and milestones.',
      link: 'https://www.instagram.com/scentsbysheikh?mdxt=NTZwOWllbDY2bmh4',
      alt: "SCENT'S BY SHEIKH Exclusive Gift Collection",
    },
    {
      id: 'ig-4',
      image: '/assets/aistudio/ladies-special_a0079bcc.jpg',
      caption: 'Ladies Special & Women’s editions delivered nationwide.',
      link: 'https://www.instagram.com/scentsbysheikh?mdxt=NTZwOWllbDY2bmh4',
      alt: "SCENT'S BY SHEIKH Ladies Special Bottle",
    },
    {
      id: 'ig-5',
      image: '/assets/aistudio/dareej_34eabf67.png',
      caption: 'Explore 47 signature 50 ML scents in our core collection.',
      link: 'https://www.instagram.com/scentsbysheikh?mdxt=NTZwOWllbDY2bmh4',
      alt: "SCENT'S BY SHEIKH Dareej Bottle",
    },
    {
      id: 'ig-6',
      image: '/assets/aistudio/burberry-body_11c130ff.jpg',
      caption: 'Order directly on WhatsApp with nationwide Cash on Delivery.',
      link: 'https://www.instagram.com/scentsbysheikh?mdxt=NTZwOWllbDY2bmh4',
      alt: "SCENT'S BY SHEIKH Burberry Body Bottle",
    },
  ] as InstagramPostItem[],

  // Trust Badges
  trustBadges: [
    { id: 'premium', label: 'Premium Fragrances', detail: '50 ML Signature & Core Collection' },
    { id: 'packaging', label: 'Secure Packaging', detail: 'Protective transit cushioning' },
    { id: 'cod', label: 'Cash on Delivery', detail: 'COD, Bank, Easypaisa & JazzCash' },
    { id: 'delivery', label: '5–6 Working Days Delivery', detail: 'Nationwide across Pakistan' },
    { id: 'support', label: 'Direct WhatsApp Ordering', detail: 'Fast personal confirmation' },
  ],

  // Base URL placeholder for sitemap / canonical tags (set your Netlify URL once live)
  siteUrlPlaceholder: 'https://scents-by-sheikh.netlify.app',
} as const;
