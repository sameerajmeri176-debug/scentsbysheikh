/**
 * CENTRAL EDITABLE CONFIGURATION — SCENT'S BY SHEIKH
 * ---------------------------------------------------------------------------
 * Update your brand details, WhatsApp number, social links, payment details,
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
  copyrightYear: '2026',

  // Logo Path (Place your original logo at public/images/brand/logo.png)
  logoPath: '/images/brand/logo.png',
  logoAlt: "SCENT'S BY SHEIKH Official Brand Logo",

  // Contact & WhatsApp Configuration
  // Use international Pakistan format WITHOUT '+' sign for WhatsApp URL (e.g., 923001234567)
  whatsappNumber: '923000000000', // [PLACEHOLDER — Replace with your active WhatsApp number without +]
  whatsappDisplayNumber: '+92 300 0000000', // [PLACEHOLDER — Human-readable display]
  callNumber: '+923000000000', // [PLACEHOLDER — Replace with your phone number for Call Now]
  callDisplayNumber: '+92 300 0000000', // [PLACEHOLDER]
  businessEmail: 'hello@scentsbysheikh.example', // [PLACEHOLDER — Replace with your official email]
  businessLocation: 'Pakistan (Nationwide Delivery)',

  // Social Media Links (Replace # / placeholder URLs with your official links)
  socialLinks: {
    instagram: 'https://instagram.com/PLACEHOLDER_SCENTSBYSHEIKH', // [PLACEHOLDER]
    tiktok: 'https://tiktok.com/@PLACEHOLDER_SCENTSBYSHEIKH', // [PLACEHOLDER]
    facebook: 'https://facebook.com/PLACEHOLDER_SCENTSBYSHEIKH', // [PLACEHOLDER]
    whatsappChannel: 'https://whatsapp.com/channel/PLACEHOLDER_SCENTSBYSHEIKH', // [PLACEHOLDER]
  },

  // Announcement Bar (Editable single-line top bar message)
  announcementBar: {
    enabled: true,
    text: 'Complimentary gift packaging on Sheikh Signature · Nationwide delivery across Pakistan in 5–6 working days · Order directly via WhatsApp',
  },

  // Hero & Promotional Banners (Place images in public/images/banners/)
  heroBanner: {
    headline: 'Sheikh Signature',
    eyebrow: 'Flagship House Edition · 50 ML',
    subheadline:
      'Our most distinguished creation, composed for lasting presence and refined impression — presented in complimentary signature gift packaging.',
    image: '/assets/aistudio/sheikh_signature_bf15223e.jpg',
    imageAlt: 'Sheikh Signature 50 ML Perfume Original Product Photograph',
  },

  specialOffers: [
    {
      id: 'offer-signature-gift',
      title: 'Complimentary Gift Packaging on Sheikh Signature',
      subtitle:
        'Every 50 ML bottle of Sheikh Signature (Rs. 1,999) includes luxury gift presentation at no extra cost.',
      ctaLabel: 'Explore Sheikh Signature',
      ctaLink: '/product/sheikh-signature',
      image: '/images/banners/special-offer-banner.jpg',
      imageAlt: 'Sheikh Signature Gift Presentation',
    },
    {
      id: 'offer-wardrobe-collection',
      title: '50 Signature 50 ML Perfumes at Rs. 1,799',
      subtitle:
        'Explore our Men’s and Women’s 50 ML collections and order your favourite scent directly on WhatsApp.',
      ctaLabel: 'Shop All 50 Perfumes',
      ctaLink: '/shop',
      image: '/images/banners/gift-collection-banner.jpg',
      imageAlt: 'SCENT’S BY SHEIKH 50 ML Perfume Collection',
    },
  ] as BannerItem[],

  // Delivery Information Policy (Do not invent fixed delivery charges)
  deliveryInfo: {
    estimatedTime: '5–6 working days',
    chargesPolicy:
      'Delivery charges will be confirmed according to your city and delivery location through WhatsApp before dispatch.',
    updatesPolicy:
      'All order confirmations, payment verification, and dispatch updates are communicated directly through WhatsApp.',
  },

  // Gift Packaging Policy
  giftPackaging: {
    sheikhSignaturePolicy: 'Free complimentary luxury gift packaging included with every Sheikh Signature order.',
    otherPerfumesPolicy:
      'Optional bespoke gift packaging is available on all 50 ML regular perfumes for an additional charge.',
    // Editable placeholder for additional gift packaging charge on regular perfumes
    additionalChargeDisplay: 'Additional charges apply (Confirmed on WhatsApp — Editable Placeholder)', // [PLACEHOLDER — Replace with your exact PKR charge e.g. "Rs. 250 PKR"]
  },

  // Payment Methods & Editable Account Placeholders
  paymentMethods: [
    {
      id: 'cod',
      method: 'Cash on Delivery (COD)',
      description: 'Pay in cash upon receiving your parcel anywhere in Pakistan after WhatsApp order confirmation.',
      accountTitle: 'Payable to courier at delivery',
      accountNumber: 'Available nationwide',
    },
    {
      id: 'bank',
      method: 'Bank Transfer',
      description: 'Direct bank transfer prior to dispatch. Share your transfer receipt on WhatsApp for confirmation.',
      bankOrProvider: '[PLACEHOLDER — Bank Name]',
      accountTitle: "[PLACEHOLDER — Account Holder Title]",
      accountNumber: '[PLACEHOLDER — Account Number]',
      iban: '[PLACEHOLDER — IBAN Number]',
    },
    {
      id: 'easypaisa',
      method: 'Easypaisa',
      description: 'Quick mobile wallet payment via Easypaisa. Send screenshot on WhatsApp after transfer.',
      bankOrProvider: 'Easypaisa Mobile Account',
      accountTitle: '[PLACEHOLDER — Easypaisa Account Title]',
      accountNumber: '[PLACEHOLDER — 03XX XXXXXXX]',
    },
    {
      id: 'jazzcash',
      method: 'JazzCash',
      description: 'Quick mobile wallet payment via JazzCash. Send screenshot on WhatsApp after transfer.',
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
      title: 'Direct WhatsApp Concierge',
      description:
        'Speak directly with our team to confirm stock, delivery charges for your city, gift requests, and fragrance guidance.',
    },
    {
      id: 'packaging',
      number: '03',
      title: 'Protected Presentation',
      description:
        'Every fragrance is carefully cushioned and sealed for nationwide transit, with complimentary gift wrapping on Sheikh Signature.',
    },
    {
      id: 'variety',
      number: '04',
      title: '50 Curated Scents & Signature',
      description:
        'Browse 50 signature 50 ML fragrances across Men’s and Women’s collections alongside our flagship Sheikh Signature.',
    },
  ],

  // Manually Managed Instagram Gallery (No automatic feed — edit images & captions here)
  instagramGallery: [
    {
      id: 'ig-1',
      image: '/images/gallery/insta-01.jpg',
      caption: 'Sheikh Signature — Elegance in Every Drop.',
      link: 'https://instagram.com/PLACEHOLDER_SCENTSBYSHEIKH',
      alt: "SCENT'S BY SHEIKH Instagram Showcase 1",
    },
    {
      id: 'ig-2',
      image: '/images/gallery/insta-02.jpg',
      caption: '50 ML glass flacons crafted for your daily ritual.',
      link: 'https://instagram.com/PLACEHOLDER_SCENTSBYSHEIKH',
      alt: "SCENT'S BY SHEIKH Instagram Showcase 2",
    },
    {
      id: 'ig-3',
      image: '/images/gallery/insta-03.jpg',
      caption: 'Thoughtful gifting for weddings, Eid, and milestones.',
      link: 'https://instagram.com/PLACEHOLDER_SCENTSBYSHEIKH',
      alt: "SCENT'S BY SHEIKH Instagram Showcase 3",
    },
    {
      id: 'ig-4',
      image: '/images/gallery/insta-04.jpg',
      caption: 'Men’s & Women’s editions delivered nationwide.',
      link: 'https://instagram.com/PLACEHOLDER_SCENTSBYSHEIKH',
      alt: "SCENT'S BY SHEIKH Instagram Showcase 4",
    },
    {
      id: 'ig-5',
      image: '/images/gallery/insta-05.jpg',
      caption: 'Explore 50 signature 50 ML scents in our core collection.',
      link: 'https://instagram.com/PLACEHOLDER_SCENTSBYSHEIKH',
      alt: "SCENT'S BY SHEIKH Instagram Showcase 5",
    },
    {
      id: 'ig-6',
      image: '/images/gallery/insta-06.jpg',
      caption: 'Order seamlessly on WhatsApp in seconds.',
      link: 'https://instagram.com/PLACEHOLDER_SCENTSBYSHEIKH',
      alt: "SCENT'S BY SHEIKH Instagram Showcase 6",
    },
  ] as InstagramPostItem[],

  // Trust Badges
  trustBadges: [
    { id: 'premium', label: 'Premium Fragrances', detail: '50 ML Signature & Core Collection' },
    { id: 'packaging', label: 'Secure Packaging', detail: 'Protective transit cushioning' },
    { id: 'cod', label: 'Cash on Delivery', detail: 'COD, Bank, Easypaisa & JazzCash' },
    { id: 'delivery', label: '5–6 Working Days Delivery', detail: 'Nationwide across Pakistan' },
    { id: 'support', label: 'WhatsApp Customer Support', detail: 'Personal order confirmation' },
  ],

  // Base URL placeholder for sitemap / canonical tags (set your Netlify URL once live)
  siteUrlPlaceholder: 'https://scents-by-sheikh.netlify.app',
} as const;
