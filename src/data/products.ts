/**
 * PRODUCT CATALOGUE DATA — SCENT'S BY SHEIKH
 * ---------------------------------------------------------------------------
 * Central editable product catalogue file.
 * - `SHEIKH_SIGNATURE` is the exclusive flagship edition priced at Rs. 1,999 PKR.
 * - `REGULAR_PRODUCTS` contains 47 individual 50 ML perfumes priced at Rs. 1,799 PKR
 *   (28 Men's & 19 Women's fragrances).
 *
 * HOW TO EDIT:
 * - Toggle `inStock`, `featured`, `bestSeller` (keep 15 selected for Best Sellers),
 *   or `newArrival` manually at any time.
 * - Replace `editableDetails` with factual notes/accords only if you choose to list them.
 */

/**
 * CENTRAL EDITABLE PRICING — Change all 50 ML, 10 ML Tester & Pack prices here
 */
export const REGULAR_ORIGINAL_PRICE = 1999;
export const REGULAR_PRICE = 1799;
export const SIGNATURE_ORIGINAL_PRICE = 2499;
export const SIGNATURE_PRICE = 1999;
export const SALE_OFFER_LABEL = 'Sale Offer';

/**
 * NEW YEAR 2027 PROMOTION CONSTANTS (Auto-expires 1 week after launch)
 */
export const NEW_YEAR_YEAR = 2027;
export const NEW_YEAR_OFFER_ENDS_AT = '2027-01-07T23:59:59+05:00';
export const NEW_YEAR_DISCOUNT_PERCENT = 10;
export const FIRST_10_DISCOUNT_PERCENT = 15;
export const FIRST_10_PROMO_CODE = 'NY2027-15';
export const FIRST_10_ALT_PROMO_CODE = 'TOP 10 CUSTOMER';
export const FIRST_10_PROMO_CODES = [FIRST_10_PROMO_CODE, FIRST_10_ALT_PROMO_CODE] as const;

export const TESTER_PRICE = 350;
export const SIGNATURE_TESTER_PRICE = 450;
export const TESTER_PACK_3_PRICE = 1000;
export const SIGNATURE_PACK_4_PRICE = 1500;

export type ProductCollection = "Men's" | "Women's" | 'Exclusive';
export type OlfactoryFamily = 'Amber' | 'Floral' | 'Woody' | 'Citrus' | 'Musk';

export interface ScentNotes {
  top: string;
  heart: string;
  base: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  saleLabel?: string;
  testerPrice: number;
  image: string;
  size: string;
  description: string;
  collection: ProductCollection;
  olfactoryFamily: OlfactoryFamily;
  liquidColor: string;
  scentNotes: ScentNotes;
  inStock: boolean;
  featured: boolean;
  bestSeller: boolean;
  newArrival: boolean;
  isSignature?: boolean;
  /** Higher orderIndex appears earlier when sorting "Newest First" */
  orderIndex: number;
  relatedSlugs: string[];
  /** Editable placeholder — populate only with verified fragrance notes */
  editableDetails?: string;
}

export const SHEIKH_SIGNATURE: Product = {
  id: 'SBS-SIG-001',
  name: 'Sheikh Signature',
  slug: 'sheikh-signature',
  price: SIGNATURE_PRICE,
  originalPrice: SIGNATURE_ORIGINAL_PRICE,
  saleLabel: SALE_OFFER_LABEL,
  testerPrice: SIGNATURE_TESTER_PRICE,
  image: '/assets/aistudio/sheikh_signature_bf15223e.jpg',
  size: '50 ML',
  description:
    'Rich royal oud, warm amber & smooth sandalwood with long lasting signature impression.',
  collection: 'Exclusive',
  olfactoryFamily: 'Amber',
  liquidColor: '#C5A46D',
  scentNotes: { top: 'Saffron · Bergamot', heart: 'Royal Oud · Rose', base: 'Amber · Sandalwood' },
  inStock: true,
  featured: true,
  bestSeller: false,
  newArrival: false,
  isSignature: true,
  orderIndex: 100,
  relatedSlugs: ['ameer-ul-oud', 'dareej', 'bleu-de-chanel', 'jasmine-des-anges'],
  editableDetails: 'House notes & accord profile: [Editable — Add verified fragrance notes here if desired]',
};

const RAW_REGULAR_PRODUCTS: Omit<
  Product,
  'testerPrice' | 'olfactoryFamily' | 'liquidColor' | 'scentNotes'
>[] = [
  {
    id: 'SBS-001',
    name: 'Ameer Ul Oud',
    slug: 'ameer-ul-oud',
    price: 1799,
    image: '/assets/aistudio/ameer-ul-oud_f22cb58f.png',
    size: '50 ML',
    description:
      'Deep smoky oud, sweet caramel & warm resinous woods with rich long lasting evening projection.',
    collection: "Men's",
    inStock: true,
    featured: true,
    bestSeller: true,
    newArrival: true,
    orderIndex: 47,
    relatedSlugs: ['velvet-desert-oud', 'dareej', 'white-oud', 'sultan'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-002',
    name: 'Jasmine des Anges',
    slug: 'jasmine-des-anges',
    price: 1799,
    image: '/assets/aistudio/jasmine-des-anges_cbb411f3.jpg',
    size: '50 ML',
    description:
      'Sweet blooming white jasmine, soft honey & tender floral musk with graceful long lasting charm.',
    collection: "Women's",
    inStock: true,
    featured: true,
    bestSeller: true,
    newArrival: true,
    orderIndex: 46,
    relatedSlugs: ['burberry-body', 'bloom', 'ladies-special', 'romance-rasasi'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-003',
    name: 'Dareej',
    slug: 'dareej',
    price: 1799,
    image: '/assets/aistudio/dareej_34eabf67.png',
    size: '50 ML',
    description:
      'Warm cardamom spice, sweet vanilla & creamy sandalwood with captivating long lasting warmth.',
    collection: "Men's",
    inStock: true,
    featured: true,
    bestSeller: true,
    newArrival: false,
    orderIndex: 45,
    relatedSlugs: ['ameer-ul-oud', 'dirham', 'sultan', '1-million'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-004',
    name: 'Burberry Body',
    slug: 'burberry-body',
    price: 1799,
    image: '/assets/aistudio/burberry-body_11c130ff.jpg',
    size: '50 ML',
    description:
      'Soft powdery rose, warm peach & silky cashmere musk offering delicate long lasting elegance.',
    collection: "Women's",
    inStock: true,
    featured: true,
    bestSeller: true,
    newArrival: false,
    orderIndex: 44,
    relatedSlugs: ['jasmine-des-anges', 'komal', 'dune-by-dior', 'charlie'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-005',
    name: 'Bleu de Chanel',
    slug: 'bleu-de-chanel',
    price: 1799,
    image: '/assets/aistudio/bleu-de-chanel_98a36e33.jpg',
    size: '50 ML',
    description:
      'Crisp grapefruit citrus, aromatic incense & clean cedarwood with sharp long lasting freshness.',
    collection: "Men's",
    inStock: true,
    featured: true,
    bestSeller: true,
    newArrival: false,
    orderIndex: 43,
    relatedSlugs: ['office-for-men', 'mr-burberry', 'hugo-boss', 'bvlgari-aqua'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-006',
    name: 'Versace Bright Crystal',
    slug: 'versace-bright-crystal',
    price: 1799,
    image: '/assets/aistudio/versace-bright-crystal_b8095269.jpg',
    size: '50 ML',
    description:
      'Fresh juicy pomegranate, chilled citrus & soft peony florals with breezy long lasting radiance.',
    collection: "Women's",
    inStock: true,
    featured: true,
    bestSeller: true,
    newArrival: false,
    orderIndex: 42,
    relatedSlugs: ['victoria-crush', 'white-diamond', 'bloom', 'jasmine-des-anges'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-007',
    name: 'White Oud',
    slug: 'white-oud',
    price: 1799,
    image: '/assets/aistudio/white-oud_57200a5e.jpg',
    size: '50 ML',
    description:
      'Clean velvety oud softened with light musk & warm saffron for smooth long lasting poise.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: true,
    newArrival: true,
    orderIndex: 41,
    relatedSlugs: ['ameer-ul-oud', 'velvet-desert-oud', 'sultan', 'dirham'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-008',
    name: 'Ladies Special',
    slug: 'ladies-special',
    price: 1799,
    image: '/assets/aistudio/ladies-special_a0079bcc.jpg',
    size: '50 ML',
    description:
      'Sweet Eastern rose petals, creamy amber & soft floral musk with festive long lasting allure.',
    collection: "Women's",
    inStock: true,
    featured: false,
    bestSeller: true,
    newArrival: true,
    orderIndex: 40,
    relatedSlugs: ['jasmine-des-anges', 'romance-rasasi', 'komal', 'burberry-body'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-009',
    name: '1 Million',
    slug: '1-million',
    price: 1799,
    image: '/assets/aistudio/1-million_1e617050.png',
    size: '50 ML',
    description:
      'Bold cinnamon spice, sweet blood mandarin & warm leather with powerful long lasting night trail.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: true,
    newArrival: false,
    orderIndex: 39,
    relatedSlugs: ['dareej', 'smoking-hot', 'pi-givenchy', 'srk'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-010',
    name: 'Romance Rasasi',
    slug: 'romance-rasasi',
    price: 1799,
    image: '/assets/aistudio/romance-rasasi_df1579e3.jpg',
    size: '50 ML',
    description:
      'Velvety Damask rose, soft jasmine & warm woody musk with enchanting long lasting sweetness.',
    collection: "Women's",
    inStock: true,
    featured: false,
    bestSeller: true,
    newArrival: false,
    orderIndex: 38,
    relatedSlugs: ['ladies-special', 'bloom', 'victoria-crush', 'komal'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-011',
    name: 'Velvet Desert Oud',
    slug: 'velvet-desert-oud',
    price: 1799,
    image: '/assets/aistudio/velvet-desert-oud_829ee079.jpg',
    size: '50 ML',
    description:
      'Opulent smoky incense, golden amber & deep oud with intense long lasting evening power.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: true,
    newArrival: true,
    orderIndex: 37,
    relatedSlugs: ['ameer-ul-oud', 'white-oud', 'dareej', 'dirham'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-012',
    name: 'Office for Men',
    slug: 'office-for-men',
    price: 1799,
    image: '/assets/aistudio/office-for-men_4a812138.jpg',
    size: '50 ML',
    description:
      'Ultra-clean ambroxan, sharp bergamot & woody freshness built for strong long lasting workday wear.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: true,
    newArrival: false,
    orderIndex: 36,
    relatedSlugs: ['bleu-de-chanel', 'hugo-boss', 'mr-burberry', 'professor'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-013',
    name: 'Hawas Ice',
    slug: 'hawas-ice',
    price: 1799,
    image: '/assets/aistudio/hawas-ice_6966feab.jpg',
    size: '50 ML',
    description:
      'Chilled Italian lemon, crisp plum & fresh aquatic amber with energetic long lasting vitality.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: true,
    newArrival: true,
    orderIndex: 35,
    relatedSlugs: ['cool-water-men', 'bvlgari-aqua', 'saif-ul-malook', 'chrome-legend'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-014',
    name: 'Sultan',
    slug: 'sultan',
    price: 1799,
    image: '/assets/aistudio/sultan_94d99887.jpg',
    size: '50 ML',
    description:
      'Classic aromatic woods, crisp juniper & earthy patchouli delivering steady long lasting confidence.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: true,
    newArrival: false,
    orderIndex: 34,
    relatedSlugs: ['ameer-ul-oud', 'zarar', 'dirham', 'white-oud'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-015',
    name: 'Dirham',
    slug: 'dirham',
    price: 1799,
    image: '/assets/aistudio/dirham_f20fae7c.jpg',
    size: '50 ML',
    description:
      'Zesty lemon, fresh cardamom & herbal lavender settling into light woody long lasting clarity.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: true,
    newArrival: false,
    orderIndex: 33,
    relatedSlugs: ['dareej', 'sultan', 'ameer-ul-oud', 'white-oud'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-016',
    name: 'Victoria Crush',
    slug: 'victoria-crush',
    price: 1799,
    image: '/assets/aistudio/victoria-crush_9c6e6ca2.jpg',
    size: '50 ML',
    description:
      'Juicy red berries, blooming pink peony & sweet floral musk with playful long lasting sparkle.',
    collection: "Women's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: true,
    orderIndex: 32,
    relatedSlugs: ['versace-bright-crystal', 'bloom', 'party-kiss', 'romance-rasasi'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-017',
    name: 'Komal',
    slug: 'komal',
    price: 1799,
    image: '/assets/aistudio/komal_2b24c4d9.jpg',
    size: '50 ML',
    description:
      'Creamy white florals, soft vanilla & tender sandalwood offering comforting long lasting softness.',
    collection: "Women's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: true,
    orderIndex: 31,
    relatedSlugs: ['ladies-special', 'burberry-body', 'jasmine-des-anges', 'romance-rasasi'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-018',
    name: 'Hugo Boss',
    slug: 'hugo-boss',
    price: 1799,
    image: '/assets/aistudio/hugo-boss_c70162d9.jpg',
    size: '50 ML',
    description:
      'Crisp green apple, warm cinnamon & smooth sandalwood with polished long lasting character.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 30,
    relatedSlugs: ['office-for-men', 'mr-burberry', 'bleu-de-chanel', 'professor'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-019',
    name: 'Dune by Dior',
    slug: 'dune-by-dior',
    price: 1799,
    image: '/assets/aistudio/dune-by-dior_e829ee5e.jpg',
    size: '50 ML',
    description:
      'Warm amber, soft mandarin & creamy vanilla woods giving serene long lasting grace.',
    collection: "Women's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 29,
    relatedSlugs: ['burberry-body', 'charlie', 'komal', 'jasmine-des-anges'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-020',
    name: 'Bombshell Night',
    slug: 'bombshell-night',
    price: 1799,
    image: '/assets/aistudio/bombshell-night_8198b465.jpg',
    size: '50 ML',
    description:
      'Sweet black currant, velvet floral notes & warm dark woods with alluring long lasting night glamour.',
    collection: "Women's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 28,
    relatedSlugs: ['party-kiss', 'sexy-graffiti', 'spell-on-you', 'poison'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-021',
    name: 'Green Irish Tweed',
    slug: 'green-irish-tweed',
    price: 1799,
    image: '/assets/aistudio/green-irish-tweed_3e5f4610.jpg',
    size: '50 ML',
    description:
      'Crisp lemon verbena, fresh violet leaf & classic sandalwood offering refined long lasting freshness.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 27,
    relatedSlugs: ['sultan', 'polo-sports', 'escape', 'ck-one'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-022',
    name: 'Mr Burberry',
    slug: 'mr-burberry',
    price: 1799,
    image: '/assets/aistudio/mr-burberry_0440dfde.jpg',
    size: '50 ML',
    description:
      'Zesty grapefruit, warm tarragon spice & smoky vetiver with tailored long lasting evening depth.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 26,
    relatedSlugs: ['hugo-boss', 'office-for-men', 'bleu-de-chanel', 'drakkar-noir'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-023',
    name: 'Paris YSL',
    slug: 'paris-ysl',
    price: 1799,
    image: '/assets/aistudio/paris-ysl_4e6e2f2e.jpg',
    size: '50 ML',
    description:
      'Romantic powdery violet, fresh rose & gentle cedar warmth with graceful long lasting bloom.',
    collection: "Women's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 25,
    relatedSlugs: ['romance-rasasi', 'charlie', 'bloom', 'ladies-special'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-024',
    name: 'Cool Water Men',
    slug: 'cool-water-men',
    price: 1799,
    image: '/assets/aistudio/cool-water-men_16dc1397.jpg',
    size: '50 ML',
    description:
      'Crisp aquatic freshness, cool mint & clean lavender giving refreshing long lasting coastal breeze.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 24,
    relatedSlugs: ['bvlgari-aqua', 'hawas-ice', 'chrome-legend', 'escape'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-025',
    name: 'White Diamond',
    slug: 'white-diamond',
    price: 1799,
    image: '/assets/aistudio/white-diamond_290ee002.jpg',
    size: '50 ML',
    description:
      'Classic white lily, bright neroli & creamy warm amber with timeless long lasting formal radiance.',
    collection: "Women's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 23,
    relatedSlugs: ['versace-bright-crystal', 'still', 'jasmine-des-anges', 'ladies-special'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-026',
    name: 'Pi Givenchy',
    slug: 'pi-givenchy',
    price: 1799,
    image: '/assets/aistudio/pi-givenchy_8a93b6b4.jpg',
    size: '50 ML',
    description:
      'Sweet roasted almond, warm vanilla & golden benzoin resin with cozy long lasting richness.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 22,
    relatedSlugs: ['1-million', 'dareej', 'velvet-desert-oud', 'fahrenheit'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-027',
    name: 'Bvlgari Aqua',
    slug: 'bvlgari-aqua',
    price: 1799,
    image: '/assets/aistudio/bvlgari-aqua_13931f35.jpg',
    size: '50 ML',
    description:
      'Crisp marine citrus, aromatic sea notes & smooth amber woods for clean long lasting balance.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 21,
    relatedSlugs: ['cool-water-men', 'chrome-legend', 'hawas-ice', 'bleu-de-chanel'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-028',
    name: 'Bloom',
    slug: 'bloom',
    price: 1799,
    image: '/assets/aistudio/bloom_3979d327.jpg',
    size: '50 ML',
    description:
      'Pure creamy tuberose and soft white jasmine delivering gentle long lasting floral warmth.',
    collection: "Women's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 20,
    relatedSlugs: ['jasmine-des-anges', 'victoria-crush', 'romance-rasasi', 'paris-ysl'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-029',
    name: 'Drakkar Noir',
    slug: 'drakkar-noir',
    price: 1799,
    image: '/assets/aistudio/drakkar-noir_0b287889.jpg',
    size: '50 ML',
    description:
      'Bold aromatic lavender, sharp pine & dark oakmoss with strong long lasting classic signature.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 19,
    relatedSlugs: ['fahrenheit', 'smoking-hot', 'mr-burberry', 'zarar'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-030',
    name: 'Poison',
    slug: 'poison',
    price: 1799,
    image: '/assets/aistudio/poison_f7bdaee3.jpg',
    size: '50 ML',
    description:
      'Rich spiced plum, smoky incense & lush honeyed florals with dramatic long lasting evening mystique.',
    collection: "Women's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 18,
    relatedSlugs: ['spell-on-you', 'bombshell-night', 'sexy-graffiti', 'dune-by-dior'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-031',
    name: 'Fahrenheit',
    slug: 'fahrenheit',
    price: 1799,
    image: '/assets/aistudio/fahrenheit_1411b943.jpg',
    size: '50 ML',
    description:
      'Warm spiced leather, nutmeg & bold violet leaf offering unforgettable long lasting presence.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 17,
    relatedSlugs: ['smoking-hot', 'drakkar-noir', 'pi-givenchy', '1-million'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-032',
    name: 'Charlie',
    slug: 'charlie',
    price: 1799,
    image: '/assets/aistudio/charlie_73ade697.jpg',
    size: '50 ML',
    description:
      'Bright uplifting florals, soft jasmine & gentle sandalwood with classic long lasting daily charm.',
    collection: "Women's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 16,
    relatedSlugs: ['burberry-body', 'dune-by-dior', 'paris-ysl', 'still'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-033',
    name: 'Saif Ul Malook',
    slug: 'saif-ul-malook',
    price: 1799,
    image: '/assets/aistudio/saif-ul-malook_ded2ae72.jpg',
    size: '50 ML',
    description:
      'Crisp cool mountain air, light citrus & clean woody musk offering refreshing long lasting clarity.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 15,
    relatedSlugs: ['hawas-ice', 'escape', 'cool-water-men', 'zarar'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-034',
    name: 'Sexy Graffiti',
    slug: 'sexy-graffiti',
    price: 1799,
    image: '/assets/aistudio/sexy-graffiti_fe029f17.png',
    size: '50 ML',
    description:
      'Sweet wild strawberry, fresh grapefruit & soft cashmere vanilla with vibrant long lasting glow.',
    collection: "Women's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 14,
    relatedSlugs: ['bombshell-night', 'party-kiss', 'spell-on-you', 'poison'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-035',
    name: 'Smoking Hot',
    slug: 'smoking-hot',
    price: 1799,
    image: '/assets/aistudio/smoking-hot_8b8b8135.jpg',
    size: '50 ML',
    description:
      'Smoky sweet apple, warm cinnamon & rich amber warmth with fiery long lasting night energy.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 13,
    relatedSlugs: ['fahrenheit', '1-million', 'drakkar-noir', 'srk'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-036',
    name: 'Spell on You',
    slug: 'spell-on-you',
    price: 1799,
    image: '/assets/aistudio/spell-on-you_dc318276.jpg',
    size: '50 ML',
    description:
      'Velvety iris, delicate rose & sweet peach musk delivering romantic long lasting softness.',
    collection: "Women's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 12,
    relatedSlugs: ['poison', 'bombshell-night', 'naughty-mist', 'sexy-graffiti'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-037',
    name: 'CK One',
    slug: 'ck-one',
    price: 1799,
    image: '/assets/aistudio/ck-one_d721b742.jpg',
    size: '50 ML',
    description:
      'Clean green tea, bright bergamot & light white musk for effortless long lasting everyday ease.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 11,
    relatedSlugs: ['green-irish-tweed', 'cool-water-men', 'blue-jeans', 'polo-sports'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-038',
    name: 'Zarar',
    slug: 'zarar',
    price: 1799,
    image: '/assets/aistudio/zarar_b31157e7.jpg',
    size: '50 ML',
    description:
      'Fresh herbal rosemary, crisp citrus & warm earthy woods delivering reliable long lasting poise.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 10,
    relatedSlugs: ['sultan', 'saif-ul-malook', 'drakkar-noir', 'white-oud'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-039',
    name: 'Party Kiss',
    slug: 'party-kiss',
    price: 1799,
    image: '/assets/aistudio/party-kiss_c5355089.jpg',
    size: '50 ML',
    description:
      'Sweet sparkling berries, playful florals & warm vanilla sugar with lively long lasting sweetness.',
    collection: "Women's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 9,
    relatedSlugs: ['bombshell-night', 'sexy-graffiti', 'victoria-crush', 'versace-bright-crystal'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-040',
    name: 'SRK',
    slug: 'srk',
    price: 1799,
    image: '/assets/aistudio/srk_d5d626fb.jpg',
    size: '50 ML',
    description:
      'Bold smoky oud-leather, warm cardamom & sensual amber musk with magnetic long lasting trail.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 8,
    relatedSlugs: ['1-million', 'smoking-hot', 'dareej', 'mr-burberry'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-041',
    name: 'Still',
    slug: 'still',
    price: 1799,
    image: '/assets/aistudio/still_6d3bdb07.jpg',
    size: '50 ML',
    description:
      'Calming Earl Grey tea, soft white pepper & airy floral musk for graceful long lasting serenity.',
    collection: "Women's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 7,
    relatedSlugs: ['white-diamond', 'charlie', 'naughty-mist', 'versace-bright-crystal'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-042',
    name: 'Professor',
    slug: 'professor',
    price: 1799,
    image: '/assets/aistudio/professor_7356eb1b.jpg',
    size: '50 ML',
    description:
      'Refined dry cedarwood, subtle cardamom & smooth amber musk with composed long lasting poise.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 6,
    relatedSlugs: ['office-for-men', 'hugo-boss', 'mr-burberry', 'green-irish-tweed'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-043',
    name: 'Naughty Mist',
    slug: 'naughty-mist',
    price: 1799,
    image: '/assets/aistudio/naughty-mist_c2fd87f8.jpg',
    size: '50 ML',
    description:
      'Light sparkling citrus mist, sweet berries & soft clean musk for breezy long lasting brightness.',
    collection: "Women's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 5,
    relatedSlugs: ['spell-on-you', 'still', 'bloom', 'victoria-crush'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-044',
    name: 'Chrome Legend',
    slug: 'chrome-legend',
    price: 1799,
    image: '/assets/aistudio/chrome-legend_56a1fe39.jpg',
    size: '50 ML',
    description:
      'Fresh crisp green apple, brisk tea & clean metallic musk delivering bright long lasting energy.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 4,
    relatedSlugs: ['bvlgari-aqua', 'cool-water-men', 'hawas-ice', 'escape'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-045',
    name: 'Blue Jeans',
    slug: 'blue-jeans',
    price: 1799,
    image: '/assets/aistudio/blue-jeans_e7c92c78.jpg',
    size: '50 ML',
    description:
      'Aromatic citrus, lavender & smooth vanilla-cedar warmth with relaxed long lasting comfort.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 3,
    relatedSlugs: ['ck-one', 'polo-sports', 'cool-water-men', 'hugo-boss'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-046',
    name: 'Escape',
    slug: 'escape',
    price: 1799,
    image: '/assets/aistudio/escape_6a411408.jpg',
    size: '50 ML',
    description:
      'Crisp eucalyptus, cool melon & fresh herbal woods giving energizing long lasting daytime freshness.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 2,
    relatedSlugs: ['bvlgari-aqua', 'chrome-legend', 'saif-ul-malook', 'green-irish-tweed'],
    editableDetails: '[Editable fragrance profile details]',
  },
  {
    id: 'SBS-047',
    name: 'Polo Sports',
    slug: 'polo-sports',
    price: 1799,
    image: '/assets/aistudio/polo-sports_7a81f913.jpg',
    size: '50 ML',
    description:
      'Iced peppermint, zesty lemon & clean athletic musk offering brisk long lasting active freshness.',
    collection: "Men's",
    inStock: true,
    featured: false,
    bestSeller: false,
    newArrival: false,
    orderIndex: 1,
    relatedSlugs: ['hawas-ice', 'green-irish-tweed', 'cool-water-men', 'blue-jeans'],
    editableDetails: '[Editable fragrance profile details]',
  },
];

export const OLFACTORY_FAMILIES: readonly OlfactoryFamily[] = [
  'Amber',
  'Floral',
  'Woody',
  'Citrus',
  'Musk',
] as const;

const PRODUCT_OLFACTORY_META: Record<
  string,
  Pick<Product, 'olfactoryFamily' | 'liquidColor' | 'scentNotes'>
> = {
  'ameer-ul-oud': {
    olfactoryFamily: 'Amber',
    liquidColor: '#B87B3B',
    scentNotes: { top: 'Saffron · Caramel', heart: 'Smoky Oud · Wood', base: 'Amber · Resin' },
  },
  'jasmine-des-anges': {
    olfactoryFamily: 'Floral',
    liquidColor: '#E5BE7D',
    scentNotes: { top: 'Apricot · Honey', heart: 'White Jasmine', base: 'Floral Musk' },
  },
  dareej: {
    olfactoryFamily: 'Amber',
    liquidColor: '#C48A47',
    scentNotes: { top: 'Cardamom · Cumin', heart: 'Rose · Orris', base: 'Vanilla · Sandalwood' },
  },
  'burberry-body': {
    olfactoryFamily: 'Musk',
    liquidColor: '#D6A692',
    scentNotes: { top: 'Peach · Freesia', heart: 'Powdery Rose', base: 'Cashmere Musk' },
  },
  'bleu-de-chanel': {
    olfactoryFamily: 'Citrus',
    liquidColor: '#5B84B1',
    scentNotes: { top: 'Grapefruit · Mint', heart: 'Ginger · Incense', base: 'Cedarwood · Amber' },
  },
  'versace-bright-crystal': {
    olfactoryFamily: 'Floral',
    liquidColor: '#E39AA8',
    scentNotes: { top: 'Pomegranate · Yuzu', heart: 'Peony · Lotus', base: 'Musk · Mahogany' },
  },
  'white-oud': {
    olfactoryFamily: 'Woody',
    liquidColor: '#D7B98E',
    scentNotes: { top: 'Cardamom · Saffron', heart: 'White Oud · Artemisia', base: 'Clean Musk · Amber' },
  },
  'ladies-special': {
    olfactoryFamily: 'Floral',
    liquidColor: '#D98B7C',
    scentNotes: { top: 'Saffron · Mandarin', heart: 'Eastern Rose', base: 'Creamy Amber · Musk' },
  },
  '1-million': {
    olfactoryFamily: 'Amber',
    liquidColor: '#D49B35',
    scentNotes: { top: 'Blood Mandarin', heart: 'Cinnamon · Rose', base: 'Warm Leather · Amber' },
  },
  'romance-rasasi': {
    olfactoryFamily: 'Floral',
    liquidColor: '#E0B298',
    scentNotes: { top: 'Hyacinth · Peach', heart: 'Damask Rose · Jasmine', base: 'Woody Musk' },
  },
  'velvet-desert-oud': {
    olfactoryFamily: 'Amber',
    liquidColor: '#9A6332',
    scentNotes: { top: 'Incense Smoke', heart: 'Saffron · Oud', base: 'Golden Amber · Woods' },
  },
  'office-for-men': {
    olfactoryFamily: 'Citrus',
    liquidColor: '#D4B97A',
    scentNotes: { top: 'Bergamot · Ambroxan', heart: 'Floral Woods', base: 'Clean Woods · Musk' },
  },
  'hawas-ice': {
    olfactoryFamily: 'Citrus',
    liquidColor: '#7DB5D9',
    scentNotes: { top: 'Italian Lemon · Apple', heart: 'Crisp Plum · Star Anise', base: 'Aquatic Amber · Moss' },
  },
  sultan: {
    olfactoryFamily: 'Woody',
    liquidColor: '#B59B6D',
    scentNotes: { top: 'Juniper Berry', heart: 'Cedar · Vetiver', base: 'Patchouli · Sandalwood' },
  },
  dirham: {
    olfactoryFamily: 'Citrus',
    liquidColor: '#C5B37C',
    scentNotes: { top: 'Zesty Lemon · Bergamot', heart: 'Cardamom · Lavender', base: 'Light Cedar · Vetiver' },
  },
  'victoria-crush': {
    olfactoryFamily: 'Floral',
    liquidColor: '#DE889C',
    scentNotes: { top: 'Red Berries · Citrus', heart: 'Pink Peony', base: 'Ashoka Flower · Musk' },
  },
  komal: {
    olfactoryFamily: 'Floral',
    liquidColor: '#DFB69D',
    scentNotes: { top: 'Sweet Mandarin', heart: 'White Florals', base: 'Vanilla · Sandalwood' },
  },
  'hugo-boss': {
    olfactoryFamily: 'Woody',
    liquidColor: '#C9B17E',
    scentNotes: { top: 'Green Apple · Plum', heart: 'Warm Cinnamon', base: 'Sandalwood · Olive Wood' },
  },
  'dune-by-dior': {
    olfactoryFamily: 'Amber',
    liquidColor: '#C98A54',
    scentNotes: { top: 'Mandarin · Rosewood', heart: 'Wallflower · Lily', base: 'Amber · Vanilla Woods' },
  },
  'bombshell-night': {
    olfactoryFamily: 'Musk',
    liquidColor: '#A96D89',
    scentNotes: { top: 'Black Currant · Apple', heart: 'Dark Dahlia', base: 'Dark Woods · Musk' },
  },
  'green-irish-tweed': {
    olfactoryFamily: 'Woody',
    liquidColor: '#6D986D',
    scentNotes: { top: 'Lemon Verbena · Iris', heart: 'Violet Leaf', base: 'Sandalwood · Ambergris' },
  },
  'mr-burberry': {
    olfactoryFamily: 'Woody',
    liquidColor: '#9C7C5E',
    scentNotes: { top: 'Grapefruit · Cardamom', heart: 'Tarragon · Birch', base: 'Smoky Vetiver · Guaiac' },
  },
  'paris-ysl': {
    olfactoryFamily: 'Floral',
    liquidColor: '#DDA098',
    scentNotes: { top: 'Powdery Violet', heart: 'May Rose · Mimosa', base: 'Sandalwood · Cedar' },
  },
  'cool-water-men': {
    olfactoryFamily: 'Citrus',
    liquidColor: '#639AC2',
    scentNotes: { top: 'Sea Water · Mint', heart: 'Lavender · Rosemary', base: 'Cedar · Clean Musk' },
  },
  'white-diamond': {
    olfactoryFamily: 'Floral',
    liquidColor: '#D6C8A5',
    scentNotes: { top: 'Neroli · Aldehydes', heart: 'White Lily · Tuberose', base: 'Warm Amber · Oakmoss' },
  },
  'pi-givenchy': {
    olfactoryFamily: 'Amber',
    liquidColor: '#C8924C',
    scentNotes: { top: 'Mandarin · Tarragon', heart: 'Roasted Almond · Anise', base: 'Vanilla · Benzoin Resin' },
  },
  'bvlgari-aqua': {
    olfactoryFamily: 'Citrus',
    liquidColor: '#5B98A8',
    scentNotes: { top: 'Petitgrain · Mandarin', heart: 'Seaweed · Lavender', base: 'Amber Woods · Clary Sage' },
  },
  bloom: {
    olfactoryFamily: 'Floral',
    liquidColor: '#E1BEB5',
    scentNotes: { top: 'Rangoon Creeper', heart: 'Creamy Tuberose', base: 'White Jasmine · Orris' },
  },
  'drakkar-noir': {
    olfactoryFamily: 'Woody',
    liquidColor: '#637A67',
    scentNotes: { top: 'Aromatic Lavender · Mint', heart: 'Pine · Juniper', base: 'Oakmoss · Leather' },
  },
  poison: {
    olfactoryFamily: 'Amber',
    liquidColor: '#9B5E7D',
    scentNotes: { top: 'Spiced Plum · Coriander', heart: 'Tuberose · Incense', base: 'Honey · Opoponax' },
  },
  fahrenheit: {
    olfactoryFamily: 'Woody',
    liquidColor: '#B9643B',
    scentNotes: { top: 'Nutmeg · Mandarin', heart: 'Violet Leaf · Cedar', base: 'Spiced Leather · Vetiver' },
  },
  charlie: {
    olfactoryFamily: 'Floral',
    liquidColor: '#D9BC84',
    scentNotes: { top: 'Hyacinth · Peach', heart: 'Jasmine · Lily', base: 'Sandalwood · Oakmoss' },
  },
  'saif-ul-malook': {
    olfactoryFamily: 'Musk',
    liquidColor: '#81A9B8',
    scentNotes: { top: 'Cool Mountain Breeze', heart: 'Alpine Citrus', base: 'Woody White Musk' },
  },
  'sexy-graffiti': {
    olfactoryFamily: 'Musk',
    liquidColor: '#D87A88',
    scentNotes: { top: 'Wild Strawberry · Grapefruit', heart: 'Violet · Red Peony', base: 'Cashmere Vanilla · Musk' },
  },
  'smoking-hot': {
    olfactoryFamily: 'Amber',
    liquidColor: '#B5633A',
    scentNotes: { top: 'Smoky Apple · Cinnamon', heart: 'Bourbon Vanilla · Tobacco', base: 'Warm Amber · Moss' },
  },
  'spell-on-you': {
    olfactoryFamily: 'Floral',
    liquidColor: '#DF99A0',
    scentNotes: { top: 'Violet · Green Notes', heart: 'Iris · Delicate Rose', base: 'Peach · White Musk' },
  },
  'ck-one': {
    olfactoryFamily: 'Citrus',
    liquidColor: '#C2CDAA',
    scentNotes: { top: 'Bergamot · Lemon', heart: 'Green Tea · Violet', base: 'Light White Musk' },
  },
  zarar: {
    olfactoryFamily: 'Woody',
    liquidColor: '#A99C6B',
    scentNotes: { top: 'Rosemary · Lemon', heart: 'Geranium · Sea Breeze', base: 'Earthy Woods · Amber' },
  },
  'party-kiss': {
    olfactoryFamily: 'Musk',
    liquidColor: '#DF9399',
    scentNotes: { top: 'Sparkling Berries', heart: 'Jasmine · Sweet Peony', base: 'Vanilla Sugar · Musk' },
  },
  srk: {
    olfactoryFamily: 'Amber',
    liquidColor: '#9E6E47',
    scentNotes: { top: 'Cardamom · Bergamot', heart: 'Oud · Smoky Leather', base: 'Amber Musk · Patchouli' },
  },
  still: {
    olfactoryFamily: 'Musk',
    liquidColor: '#BFCAD1',
    scentNotes: { top: 'Earl Grey Tea · White Pepper', heart: 'Honeysuckle · Freesia', base: 'Airy Musk · Orris' },
  },
  professor: {
    olfactoryFamily: 'Woody',
    liquidColor: '#A98A61',
    scentNotes: { top: 'Dry Cedar · Mandarin', heart: 'Subtle Cardamom', base: 'Amber Musk · Vetiver' },
  },
  'naughty-mist': {
    olfactoryFamily: 'Citrus',
    liquidColor: '#E0AB9B',
    scentNotes: { top: 'Sparkling Citrus', heart: 'Sweet Red Berries', base: 'Soft Clean Musk' },
  },
  'chrome-legend': {
    olfactoryFamily: 'Citrus',
    liquidColor: '#78A7C8',
    scentNotes: { top: 'Crisp Green Apple', heart: 'Brisk Tea · Sea Moss', base: 'Metallic Musk · Vetiver' },
  },
  'blue-jeans': {
    olfactoryFamily: 'Musk',
    liquidColor: '#7692B5',
    scentNotes: { top: 'Bergamot · Citrus', heart: 'Lavender · Nutmeg', base: 'Vanilla · Cedarwood' },
  },
  escape: {
    olfactoryFamily: 'Citrus',
    liquidColor: '#7EA996',
    scentNotes: { top: 'Eucalyptus · Melon', heart: 'Birch Leaf · Cypress', base: 'Herbal Woods · Oakmoss' },
  },
  'polo-sports': {
    olfactoryFamily: 'Citrus',
    liquidColor: '#6997B8',
    scentNotes: { top: 'Iced Peppermint · Lemon', heart: 'Seagrass · Ginger', base: 'Clean Athletic Musk' },
  },
};

export const REGULAR_PRODUCTS: Product[] = RAW_REGULAR_PRODUCTS.map((item) => {
  const meta = PRODUCT_OLFACTORY_META[item.slug] ?? {
    olfactoryFamily: 'Woody' as OlfactoryFamily,
    liquidColor: '#C5A46D',
    scentNotes: { top: 'Fresh Citrus', heart: 'Aromatic Heart', base: 'Warm Woods & Musk' },
  };
  return {
    ...item,
    price: REGULAR_PRICE,
    originalPrice: REGULAR_ORIGINAL_PRICE,
    saleLabel: SALE_OFFER_LABEL,
    testerPrice: TESTER_PRICE,
    olfactoryFamily: meta.olfactoryFamily,
    liquidColor: meta.liquidColor,
    scentNotes: meta.scentNotes,
  };
});

export const ALL_PRODUCTS: Product[] = [SHEIKH_SIGNATURE, ...REGULAR_PRODUCTS];

export function getProductBySlug(slug: string): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, count = 4): Product[] {
  const mapped = product.relatedSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((item): item is Product => Boolean(item && item.id !== product.id));

  if (mapped.length >= count) {
    return mapped.slice(0, count);
  }

  const fallback = REGULAR_PRODUCTS.filter(
    (item) => item.id !== product.id && !mapped.some((m) => m.id === item.id)
  );
  return [...mapped, ...fallback].slice(0, count);
}
