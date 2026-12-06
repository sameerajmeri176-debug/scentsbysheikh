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
  // Use international Pakistan format WITHOUT '+' sign for WhatsApp URL (e.g., 923160616704)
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

  // Announcement Bar (Rotates Special Discount Deals + Official Social & WhatsApp Links)
  announcementBar: {
    enabled: true,
    intervalMs: 3000,
    rotatingLinks: [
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
      {
        id: 'whatsapp',
        platform: 'WhatsApp',
        text: 'Order directly on WhatsApp · +92 316 0616704',
        href: "https://wa.me/923160616704?text=Hello%20SCENT'S%20BY%20SHEIKH%2C%20I%20would%20like%20to%20inquire%20about%20ordering%20a%20fragrance.",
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
      title: 'Sheikh Signature — Flagship 50 ML Edition',
      subtitle:
        'Our signature 50 ML house creation crafted for rich projection and long lasting elegance at Rs. 1,999.',
      ctaLabel: 'Explore Sheikh Signature',
      ctaLink: '/product/sheikh-signature',
      image: '/assets/aistudio/sheikh_signature_bf15223e.jpg',
      imageAlt: 'Sheikh Signature Presentation',
    },
    {
      id: 'offer-wardrobe-collection',
      title: '47 Signature 50 ML Perfumes at Rs. 1,799',
      subtitle:
        'Explore our Men’s and Women’s 50 ML collections and order your favourite scents directly on WhatsApp.',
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
      'Delivery charges will be confirmed according to your city and delivery location through WhatsApp before dispatch.',
    updatesPolicy:
      'All order confirmations, payment verification, and dispatch updates are communicated directly through WhatsApp.',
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
      caption: 'Order seamlessly on WhatsApp in seconds.',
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
    { id: 'support', label: 'WhatsApp Customer Support', detail: 'Personal order confirmation' },
  ],

  // Base URL placeholder for sitemap / canonical tags (set your Netlify URL once live)
  siteUrlPlaceholder: 'https://scents-by-sheikh.netlify.app',
} as const;
