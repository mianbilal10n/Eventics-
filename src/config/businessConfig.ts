export interface ServiceItem {
  id: string;
  slug: string;
  confirmed: boolean;
  titleEn: string;
  titleUr: string;
  descriptionEn: string;
  descriptionUr: string;
  highlightsEn: string[];
  highlightsUr: string[];
  image: string;
  imageAltEn: string;
  imageAltUr: string;
  objectPosition?: string;
  whatsappTopicEn: string;
}

export interface EventStyleItem {
  id: string;
  confirmed: boolean;
  titleEn: string;
  titleUr: string;
  subtitleEn: string;
  subtitleUr: string;
  descriptionEn: string;
  descriptionUr: string;
  paletteNotesEn: string;
  paletteNotesUr: string;
  image: string;
  imageAltEn: string;
  imageAltUr: string;
  objectPosition?: string;
}

export interface PortfolioItem {
  id: string;
  category: string;
  titleEn: string;
  titleUr: string;
  subtitleEn: string;
  subtitleUr: string;
  descriptionEn: string;
  descriptionUr: string;
  image: string;
  imageAltEn: string;
  imageAltUr: string;
  objectPosition?: string;
  aspectClass?: string;
}

export interface PackageItem {
  id: string;
  nameEn: string;
  nameUr: string;
  descriptionEn: string;
  descriptionUr: string;
  inclusionsEn: string[];
  inclusionsUr: string[];
}

export interface TestimonialItem {
  id: string;
  customerName: string;
  eventTypeEn: string;
  eventTypeUr: string;
  rating: number;
  reviewEn: string;
  reviewUr: string;
}

export interface FAQItem {
  id: string;
  questionEn: string;
  questionUr: string;
  answerEn: string;
  answerUr: string;
}

export const EVENTICS_IMAGES = {
  heroWeddingStage: '/src/assets/images/hero_wedding_stage_1796987989791.jpg',
  mehndiCelebration: '/src/assets/images/mehndi_celebration_1796987990625.jpg',
  nikkahPavilion: '/src/assets/images/nikkah_floral_aisle_1796987991020.jpg',
  emptyVenueBefore: '/src/assets/images/empty_venue_before_1796987994212.jpg',
  decoratedVenueAfter: '/src/assets/images/decorated_venue_after_1796987995328.jpg',
} as const;

/**
 * Centralized Business Configuration for Eventics.
 * Leave unconfirmed fields empty ('') or false until verified by the business owner.
 */
export const BusinessConfig = {
  businessName: 'Eventics',
  businessTagline: 'EVENTS · DESIGN · CELEBRATIONS',
  businessCategory: 'Event Planning / Event Decoration / Event Styling',
  displayPhone: '0307 0222110',
  internationalPhone: '+92 307 0222110',
  whatsappNumber: '923070222110',
  whatsappUrl: 'https://wa.me/923070222110',
  callUrl: 'tel:+923070222110',

  // [OWNER TO CONFIRM] — Leave empty until verified by the owner
  city: '',
  completeAddress: '',
  serviceAreas: [] as string[],
  instagramHandle: '',
  instagramUrl: '',
  facebookUrl: '',
  tiktokUrl: '',
  businessEmail: '',
  workingHours: '',
  yearsOfExperience: '',
  googleMapsEmbedUrl: '',
  googleMapsDirectionsUrl: '',

  heroSlides: [
    {
      id: 'slide-1',
      image: EVENTICS_IMAGES.heroWeddingStage,
      altEn: 'Luxury Pakistani wedding stage decoration with cascading ivory jasmine and antique gold arches',
      altUr: 'پاکستانی شادی کے اسٹیج کی خوبصورت آرائش اور سنہری محرابیں',
    },
    {
      id: 'slide-2',
      image: EVENTICS_IMAGES.mehndiCelebration,
      altEn: 'Upscale Pakistani Mehndi celebration courtyard with marigold floral drapes and brass lanterns',
      altUr: 'مہندی کی خوبصورت تقریب، گیندے کے پھولوں اور پیتل کے فانوسوں کے ساتھ',
    },
    {
      id: 'slide-3',
      image: EVENTICS_IMAGES.nikkahPavilion,
      altEn: 'Serene outdoor Nikkah floral pavilion with ivory silk drapery and white roses',
      altUr: 'نکاح کی پُرسکون تقریب، سفید گلابوں اور ہلکے سنہری ستونوں کی سجاوٹ',
    },
  ],

  services: [
    {
      // [OWNER TO CONFIRM] Complete Event Management / Full Planning — hidden until confirmed
      id: 'complete-wedding-planning',
      slug: 'complete-wedding-planning',
      confirmed: false,
      titleEn: 'Complete Wedding Planning',
      titleUr: 'مکمل ویڈنگ پلاننگ',
      descriptionEn: 'Coordinated celebration planning across wedding ceremonies and styling details.',
      descriptionUr: 'شادی کی تمام تقریبات کی مکمل منصوبہ بندی اور آرائش۔',
      highlightsEn: ['Concept planning', 'Ceremony styling', 'Timeline coordination'],
      highlightsUr: ['تصور کی تیاری', 'تقریب کی سجاوٹ', 'وقت کی ترتیب'],
      image: EVENTICS_IMAGES.decoratedVenueAfter,
      imageAltEn: 'Luxury wedding hall decoration concept',
      imageAltUr: 'شادی ہال کی شاندار سجاوٹ',
      whatsappTopicEn: 'Complete Wedding Planning',
    },
    {
      id: 'wedding-decoration',
      slug: 'wedding-decoration',
      confirmed: true,
      titleEn: 'Wedding Decoration',
      titleUr: 'شادی کی سجاوٹ',
      descriptionEn: 'Bespoke floral installations, drapery, and refined ambience tailored to your wedding vision.',
      descriptionUr: 'آپ کی شادی کے تصور کے مطابق دلکش پھولوں، پردوں اور روشنیوں کی خاص سجاوٹ۔',
      highlightsEn: ['Custom floral backdrops', 'Drapery & ambient lighting', 'Aisle & table styling'],
      highlightsUr: ['منفرد فلورل بیک ڈراپ', 'خوبصورت روشنی اور پردے', 'راہداری اور میزوں کی آرائش'],
      image: EVENTICS_IMAGES.heroWeddingStage,
      imageAltEn: 'Luxury wedding decoration with white florals and warm chandeliers',
      imageAltUr: 'سفید پھولوں اور فانوسوں کے ساتھ شادی کی سجاوٹ',
      objectPosition: 'center',
      whatsappTopicEn: 'Wedding Decoration',
    },
    {
      id: 'wedding-stage-styling',
      slug: 'wedding-stage-styling',
      confirmed: true,
      titleEn: 'Wedding Stage Styling',
      titleUr: 'اسٹیج کی خاص آرائش',
      descriptionEn: 'Architectural focal stages crafted with delicate textures, floral layering, and antique gold accents.',
      descriptionUr: 'نفاست، تازہ پھولوں اور ہلکے سنہری انداز سے تیار کردہ دلکش مرکزی اسٹیج۔',
      highlightsEn: ['Custom stage framing', 'Curated seating & floral accents', 'Balanced lighting'],
      highlightsUr: ['اسٹیج کا منفرد فریم', 'موزوں نشستیں اور پھول', 'متوازن روشنی'],
      image: EVENTICS_IMAGES.decoratedVenueAfter,
      imageAltEn: 'Wedding stage styling with floral arch and warm gold illumination',
      imageAltUr: 'پھولوں کی محراب اور سنہری روشنی میں دلہن کا اسٹیج',
      objectPosition: 'center 55%',
      whatsappTopicEn: 'Wedding Stage Styling',
    },
    {
      id: 'mehndi-decoration',
      slug: 'mehndi-decoration',
      confirmed: true,
      titleEn: 'Mehndi Decoration',
      titleUr: 'مہندی کی سجاوٹ',
      descriptionEn: 'Warm marigold garlands, mogra strings, brass lanterns, and intimate lounge seating for vibrant evenings.',
      descriptionUr: 'گیندے اور موتیا کے پھولوں، پیتل کے فانوسوں اور روایتی بیٹھک کے ساتھ رنگا رنگ مہندی۔',
      highlightsEn: ['Marigold & jasmine drapes', 'Traditional lounge seating', 'Warm lantern lighting'],
      highlightsUr: ['گیندے اور موتیا کی لڑیاں', 'روایتی بیٹھک کا انتظام', 'فانوسوں کی دلکش روشنی'],
      image: EVENTICS_IMAGES.mehndiCelebration,
      imageAltEn: 'Pakistani Mehndi courtyard decorated with marigold garlands and cushions',
      imageAltUr: 'گیندے کے پھولوں اور کشنوں سے سجی مہندی کی تقریب',
      objectPosition: 'center',
      whatsappTopicEn: 'Mehndi Decoration',
    },
    {
      id: 'mayun-decoration',
      slug: 'mayun-decoration',
      confirmed: true,
      titleEn: 'Mayun Decoration',
      titleUr: 'مایوں کی سجاوٹ',
      descriptionEn: 'Intimate home or courtyard styling infused with fresh jasmine, warm yellows, and heirloom warmth.',
      descriptionUr: 'گھر یا صحن کے لیے تازہ موتیا، زرد پھولوں اور خاندانی گرم جوشی سے بھرپور مایوں کی سجاوٹ۔',
      highlightsEn: ['Intimate seating backdrop', 'Fresh mogra garlands', 'Soft festive accents'],
      highlightsUr: ['گھریلو و پُروقار بیٹھک', 'تازہ موتیا کے ہار', 'سادہ اور دلکش سجاوٹ'],
      image: EVENTICS_IMAGES.mehndiCelebration,
      imageAltEn: 'Warm courtyard floral backdrop for Mayun celebration',
      imageAltUr: 'مایوں کی تقریب کے لیے صحن کی روایتی سجاوٹ',
      objectPosition: 'left center',
      whatsappTopicEn: 'Mayun Decoration',
    },
    {
      id: 'nikkah-decoration',
      slug: 'nikkah-decoration',
      confirmed: true,
      titleEn: 'Nikkah Decoration',
      titleUr: 'نکاح کی سجاوٹ',
      descriptionEn: 'Serene ivory drapery, delicate white roses, and graceful floral dividers creating a peaceful ceremony.',
      descriptionUr: 'سفید ریشمی پردوں، تازہ گلابوں اور پُرسکون ماحول کے ساتھ باوقار نکاح کی آرائش۔',
      highlightsEn: ['Ivory silk canopies', 'White floral aisle styling', 'Graceful Nikkah partition'],
      highlightsUr: ['سفید ریشمی شامیانہ', 'پھولوں سے سجی راہداری', 'نفاست بھرا نکاح سیٹ اپ'],
      image: EVENTICS_IMAGES.nikkahPavilion,
      imageAltEn: 'Serene outdoor Nikkah pavilion with ivory silk and white roses',
      imageAltUr: 'سفید گلابوں اور ریشمی پردوں سے سجا نکاح کا منڈپ',
      objectPosition: 'center',
      whatsappTopicEn: 'Nikkah Decoration',
    },
    {
      id: 'barat-decoration',
      slug: 'barat-decoration',
      confirmed: true,
      titleEn: 'Barat Decoration',
      titleUr: 'بارات کی سجاوٹ',
      descriptionEn: 'Regal entrances, candlelit walkways, and rich architectural backdrops worthy of a grand Barat arrival.',
      descriptionUr: 'شاہانہ داخلی راستے، شمعوں سے روشن راہداری اور بارات کے پُرشکوہ استقبال کی آرائش۔',
      highlightsEn: ['Grand entrance walkway', 'Candlelit floral runners', 'Regal stage styling'],
      highlightsUr: ['شاندار استقبالیہ راستہ', 'شمعوں اور پھولوں کی قطاریں', 'پُروقار مرکزی اسٹیج'],
      image: EVENTICS_IMAGES.heroWeddingStage,
      imageAltEn: 'Grand Barat aisle lined with white roses and glowing lanterns',
      imageAltUr: 'بارات کے لیے شمعوں اور سفید پھولوں سے سجی راہداری',
      objectPosition: 'right bottom',
      whatsappTopicEn: 'Barat Decoration',
    },
    {
      id: 'walima-decoration',
      slug: 'walima-decoration',
      confirmed: true,
      titleEn: 'Walima Decoration',
      titleUr: 'ولیمہ کی سجاوٹ',
      descriptionEn: 'Soft neutral palettes, crystal chandeliers, and sophisticated floral arrangements for an elegant reception.',
      descriptionUr: 'نرم رنگوں، کرسٹل فانوسوں اور نفیس پھولوں کے ساتھ باوقار ولیمہ استقبالیہ کی سجاوٹ۔',
      highlightsEn: ['Ivory & gold tablescapes', 'Suspended floral clouds', 'Soft reception lighting'],
      highlightsUr: ['آئیوری اور گولڈ میز آرائش', 'چھت پر پھولوں کی سجاوٹ', 'مدہم اور پُرسکون روشنی'],
      image: EVENTICS_IMAGES.decoratedVenueAfter,
      imageAltEn: 'Walima reception hall with suspended ivory florals and crystal chandeliers',
      imageAltUr: 'ولیمہ ہال کی نفیس سجاوٹ اور کرسٹل فانوس',
      objectPosition: 'center 35%',
      whatsappTopicEn: 'Walima Decoration',
    },
    {
      id: 'engagement-decoration',
      slug: 'engagement-decoration',
      confirmed: true,
      titleEn: 'Engagement Decoration',
      titleUr: 'منگنی کی سجاوٹ',
      descriptionEn: 'Romantic floral arches, refined backdrop lettering, and intimate candlelit styling for your milestone.',
      descriptionUr: 'منگنی کی خوبصورت تقریب کے لیے رومانوی پھولوں کی محراب اور دلکش پس منظر۔',
      highlightsEn: ['Floral ring backdrop', 'Intimate dining setup', 'Personalized palette'],
      highlightsUr: ['منگنی کا خاص بیک ڈراپ', 'مختصر و دلکش نشستیں', 'پسندیدہ رنگوں کا انتخاب'],
      image: EVENTICS_IMAGES.nikkahPavilion,
      imageAltEn: 'Romantic white floral pavilion suitable for engagement celebrations',
      imageAltUr: 'منگنی کی تقریب کے لیے سفید پھولوں کی آرائش',
      objectPosition: 'center 35%',
      whatsappTopicEn: 'Engagement Decoration',
    },
    {
      id: 'birthday-decoration',
      slug: 'birthday-decoration',
      confirmed: true,
      titleEn: 'Birthday Decoration',
      titleUr: 'سالگرہ کی سجاوٹ',
      descriptionEn: 'Tasteful custom backdrops, sculptural floral accents, and curated table styling for milestone birthdays.',
      descriptionUr: 'سالگرہ کی خاص تقریب کے لیے منفرد بیک ڈراپ، خوبصورت میز آرائش اور تھیم اسٹائلنگ۔',
      highlightsEn: ['Custom milestone backdrop', 'Curated cake table styling', 'Themed color coordination'],
      highlightsUr: ['منفرد تھیم بیک ڈراپ', 'کیک ٹیبل کی خاص آرائش', 'رنگوں کا خوبصورت امتزاج'],
      image: EVENTICS_IMAGES.decoratedVenueAfter,
      imageAltEn: 'Styled celebration table and floral backdrop for milestone birthday',
      imageAltUr: 'سالگرہ کی تقریب کے لیے خوبصورت میز اور بیک ڈراپ',
      objectPosition: 'left bottom',
      whatsappTopicEn: 'Birthday Decoration',
    },
    {
      id: 'bridal-shower-decoration',
      slug: 'bridal-shower-decoration',
      confirmed: true,
      titleEn: 'Bridal Shower Decoration',
      titleUr: 'برائیڈل شاور کی سجاوٹ',
      descriptionEn: 'Soft botanical tablescapes, ivory linens, and charming photo corners crafted for close-knit gatherings.',
      descriptionUr: 'سہلیوں اور اہلِ خانہ کے لیے نازک پھولوں، دلکش میزوں اور خوبصورت فوٹو کارنر کی آرائش۔',
      highlightsEn: ['Floral brunch tablescape', 'Photo-ready floral arch', 'Delicate linen styling'],
      highlightsUr: ['پھولوں سے سجی میز', 'تصاویر کے لیے خوبصورت محراب', 'نفیس کپڑوں کی سجاوٹ'],
      image: EVENTICS_IMAGES.nikkahPavilion,
      imageAltEn: 'Soft sunlit floral canopy ideal for a bridal shower',
      imageAltUr: 'برائیڈل شاور کے لیے روشن اور دلکش پھولوں کی سجاوٹ',
      objectPosition: 'left center',
      whatsappTopicEn: 'Bridal Shower Decoration',
    },
    {
      id: 'baby-shower-decoration',
      slug: 'baby-shower-decoration',
      confirmed: true,
      titleEn: 'Baby Shower Decoration',
      titleUr: 'بیبی شاور کی سجاوٹ',
      descriptionEn: 'Gentle pastel florals, welcoming entrance accents, and serene seating concepts for joyful family mornings.',
      descriptionUr: 'ہلکے نرم رنگوں، تازہ پھولوں اور پُرسکون ماحول کے ساتھ خوشگوار بیبی شاور کی سجاوٹ۔',
      highlightsEn: ['Soft neutral palettes', 'Welcoming guest backdrop', 'Thoughtful table accents'],
      highlightsUr: ['نرم اور پُرسکون رنگ', 'خوش آمدید کا خوبصورت انداز', 'میزوں کی دلکش سجاوٹ'],
      image: EVENTICS_IMAGES.nikkahPavilion,
      imageAltEn: 'Gentle ivory and floral styling concept for a baby shower',
      imageAltUr: 'بیبی شاور کے لیے ہلکے آئیوری اور پھولوں کا انداز',
      objectPosition: 'right center',
      whatsappTopicEn: 'Baby Shower Decoration',
    },
    {
      id: 'floral-decoration',
      slug: 'floral-decoration',
      confirmed: true,
      titleEn: 'Floral Decoration',
      titleUr: 'تازہ پھولوں کی سجاوٹ',
      descriptionEn: 'Abundant fresh seasonal blooms, suspended garlands, and sculpted floral runners for every space.',
      descriptionUr: 'تازہ موسمی پھولوں کے گلدستے، معلق لڑیاں اور ہر مقام کے لیے نفیس فلورل ڈیزائن۔',
      highlightsEn: ['Suspended floral ceilings', 'Aisle flower runners', 'Bespoke centerpieces'],
      highlightsUr: ['چھت پر پھولوں کا جال', 'راہداری کے پھول', 'خاص ٹیبل سینٹر پیس'],
      image: EVENTICS_IMAGES.heroWeddingStage,
      imageAltEn: 'Cascading white jasmine and floral ceiling installation',
      imageAltUr: 'سفید موتیا اور گلابوں کی چھت سے لٹکتی سجاوٹ',
      objectPosition: 'top center',
      whatsappTopicEn: 'Floral Decoration',
    },
    {
      id: 'event-entrance-styling',
      slug: 'event-entrance-styling',
      confirmed: true,
      titleEn: 'Event Entrance Styling',
      titleUr: 'استقبالیہ و داخلی راستے کی سجاوٹ',
      descriptionEn: 'First impressions framed with floral walkways, lantern clusters, and architectural archway passages.',
      descriptionUr: 'مہمانوں کے پہلے تاثر کے لیے پھولوں کی راہداری، فانوسوں اور محرابی داخلی راستوں کی آرائش۔',
      highlightsEn: ['Floral passageways', 'Lantern & candle framing', 'Welcoming focal arches'],
      highlightsUr: ['پھولوں کی گزرگاہ', 'فانوس اور شمعوں کی ترتیب', 'استقبالیہ محراب'],
      image: EVENTICS_IMAGES.decoratedVenueAfter,
      imageAltEn: 'Candlelit floral entrance aisle leading into decorated venue',
      imageAltUr: 'تقریب میں داخل ہونے والی پھولوں اور شمعوں کی راہداری',
      objectPosition: 'center bottom',
      whatsappTopicEn: 'Event Entrance Styling',
    },
    {
      id: 'corporate-events',
      slug: 'corporate-events',
      confirmed: true,
      titleEn: 'Corporate Events',
      titleUr: 'کارپوریٹ ایونٹس کی سجاوٹ',
      descriptionEn: 'Clean architectural stage styling, dinner tablescapes, and refined ambiance for formal gatherings.',
      descriptionUr: 'کارپوریٹ ڈنر، افتتاحی تقریبات اور باوقار اجتماعات کے لیے نفیس اور پیشہ ورانہ سجاوٹ۔',
      highlightsEn: ['Minimalist stage backdrops', 'Formal dining table styling', 'Ambient venue lighting'],
      highlightsUr: ['سادہ و باوقار اسٹیج', 'رسمی ڈنر ٹیبل آرائش', 'متوازن روشنی کا انتظام'],
      image: EVENTICS_IMAGES.emptyVenueBefore,
      imageAltEn: 'Architectural banquet space styled for formal corporate gatherings',
      imageAltUr: 'کارپوریٹ تقریب کے لیے صاف اور باوقار ہال',
      objectPosition: 'center',
      whatsappTopicEn: 'Corporate Event Styling',
    },
    {
      id: 'customized-celebrations',
      slug: 'customized-celebrations',
      confirmed: true,
      titleEn: 'Customized Celebrations',
      titleUr: 'اپنی مرضی کی منفرد تقریبات',
      descriptionEn: 'Tailored styling concepts built around your moodboard, heritage traditions, or private venue setting.',
      descriptionUr: 'آپ کے ذوق، روایات اور تقریب کی نوعیت کے مطابق خصوصی طور پر تیار کردہ سجاوٹ۔',
      highlightsEn: ['Moodboard translation', 'Private home or lawn styling', 'Bespoke color palettes'],
      highlightsUr: ['آپ کے خیال کی عملی شکل', 'گھر یا لان کی سجاوٹ', 'منفرد رنگوں کا انتخاب'],
      image: EVENTICS_IMAGES.mehndiCelebration,
      imageAltEn: 'Custom outdoor celebration styled with warm lanterns and florals',
      imageAltUr: 'ذاتی تقریب کے لیے فانوسوں اور پھولوں کی خصوصی سجاوٹ',
      objectPosition: 'right center',
      whatsappTopicEn: 'Customized Celebration Styling',
    },
  ] as ServiceItem[],

  eventStyles: [
    {
      id: 'royal-elegance',
      confirmed: true,
      titleEn: 'Royal Elegance',
      titleUr: 'شاہانہ وقار',
      subtitleEn: 'Architectural Gold · Chandeliers · Grand Florals',
      subtitleUr: 'سنہری محرابیں · کرسٹل فانوس · پُرشکوہ پھول',
      descriptionEn:
        'Inspired by grand reception halls with intricate brass latticework, cascading ivory blooms, and warm crystal chandelier glow.',
      descriptionUr:
        'شاندار محرابوں، کرسٹل فانوسوں کی سنہری روشنی اور سفید پھولوں کی آبشاروں سے سجا شاہانہ انداز۔',
      paletteNotesEn: 'Warm Ivory · Antique Gold · Deep Espresso',
      paletteNotesUr: 'آئیوری · قدیم سنہرا · گہرا کتھئی',
      image: EVENTICS_IMAGES.heroWeddingStage,
      imageAltEn: 'Royal Elegance wedding stage with gold arches and crystal chandeliers',
      imageAltUr: 'شاہانہ وقار انداز میں سنہری محرابوں والا اسٹیج',
      objectPosition: 'center',
    },
    {
      id: 'floral-romance',
      confirmed: true,
      titleEn: 'Floral Romance',
      titleUr: 'پھولوں کی نزاکت',
      subtitleEn: 'Ivory Silk · Garden Roses · Soft Daylight',
      subtitleUr: 'ریشمی پردے · سفید گلاب · نرم روشنی',
      descriptionEn:
        'Sheer draped canopies layered with lush white roses, baby’s breath, and soft candlelight for dreamy daytime or twilight ceremonies.',
      descriptionUr:
        'نرم ریشمی پردوں، تازہ سفید گلابوں اور شمعوں کی مدہم روشنی میں ڈھلا رومانوی و پُرسکون انداز۔',
      paletteNotesEn: 'Pure Ivory · Pearl White · Sage Hint',
      paletteNotesUr: 'خالص آئیوری · موتی سفید · ہلکا سبز',
      image: EVENTICS_IMAGES.nikkahPavilion,
      imageAltEn: 'Floral Romance outdoor canopy with flowing ivory silk and white roses',
      imageAltUr: 'سفید گلابوں اور ریشمی پردوں والا رومانوی منڈپ',
      objectPosition: 'center',
    },
    {
      id: 'traditional-pakistani',
      confirmed: true,
      titleEn: 'Traditional Pakistani',
      titleUr: 'روایتی پاکستانی انداز',
      subtitleEn: 'Marigold · Mogra · Heirloom Brass Lanterns',
      subtitleUr: 'گیندے کے پھول · موتیا · روایتی فانوس',
      descriptionEn:
        'Rich heritage celebration styling featuring hand-strung marigold and jasmine drapes, velvet floor seating, and warm brass lanterns.',
      descriptionUr:
        'تہذیب و ثقافت سے جڑا انداز جس میں گیندے اور موتیا کی لڑیاں، مخملی بیٹھک اور روایتی فانوس شامل ہیں۔',
      paletteNotesEn: 'Marigold Saffron · Mogra Ivory · Burnished Brass',
      paletteNotesUr: 'گیندے کا زرد · موتیا سفید · پیتل کا سنہرا',
      image: EVENTICS_IMAGES.mehndiCelebration,
      imageAltEn: 'Traditional Pakistani courtyard celebration with marigold garlands and velvet cushions',
      imageAltUr: 'روایتی پاکستانی مہندی کی رنگین اور باوقار سجاوٹ',
      objectPosition: 'center',
    },
    {
      id: 'modern-minimal',
      confirmed: true,
      titleEn: 'Modern Minimal',
      titleUr: 'جدید سادگی',
      subtitleEn: 'Clean Lines · Monochromatic Neutrals · Sculptural Glow',
      subtitleUr: 'سادہ خطوط · یکساں نرم رنگ · نفیس روشنی',
      descriptionEn:
        'Understated luxury guided by open architectural space, refined neutral linens, balanced symmetry, and deliberate floral restraint.',
      descriptionUr:
        'کھلی فضا، نفیس غیر شوخ رنگوں اور متوازن روشنی کے ساتھ جدید اور باوقار سادگی کا حسین امتزاج۔',
      paletteNotesEn: 'Soft Beige · Warm Marble · Brushed Gold',
      paletteNotesUr: 'ہلکا بیج · سنگ مرمر · مدہم سنہرا',
      image: EVENTICS_IMAGES.decoratedVenueAfter,
      imageAltEn: 'Modern minimal luxury banquet hall with ivory floral ceiling and clean aisle',
      imageAltUr: 'جدید اور سادہ مگر پُروقار شادی ہال کی سجاوٹ',
      objectPosition: 'center',
    },
  ] as EventStyleItem[],

  portfolioCategories: [
    'All',
    'Weddings',
    'Mehndi',
    'Mayun',
    'Nikkah',
    'Barat',
    'Walima',
    'Engagement',
    'Birthdays',
    'Floral Decoration',
    'Corporate Events',
    'Other Celebrations',
  ],

  /**
   * Centralized Gallery Configuration Array.
   * Note: Photographs serve as visual style & decoration references until owner uploads live event archives.
   */
  portfolioItems: [
    {
      id: 'port-1',
      category: 'Weddings',
      titleEn: 'Grand Ivory & Brass Reception Stage',
      titleUr: 'آئیوری اور سنہری استقبالیہ اسٹیج',
      subtitleEn: 'Visual Style Reference · Weddings',
      subtitleUr: 'بصری حوالہ · شادی',
      descriptionEn: 'Cascading white florals framed against arched brass latticework and candlelit aisle runners.',
      descriptionUr: 'سنہری محرابوں اور شمعوں سے سجی راہداری کے ساتھ سفید پھولوں کا حسین منظر۔',
      image: EVENTICS_IMAGES.heroWeddingStage,
      imageAltEn: 'Wedding stage visual reference with cascading white jasmine and chandeliers',
      imageAltUr: 'شادی کے اسٹیج کا بصری حوالہ',
      objectPosition: 'center',
    },
    {
      id: 'port-2',
      category: 'Mehndi',
      titleEn: 'Courtyard Marigold & Lantern Evening',
      titleUr: 'صحن میں گیندے اور فانوسوں کی شام',
      subtitleEn: 'Visual Style Reference · Mehndi',
      subtitleUr: 'بصری حوالہ · مہندی',
      descriptionEn: 'Warm courtyard setting with hand-strung marigold garlands, velvet cushions, and brass lanterns.',
      descriptionUr: 'گیندے کی لڑیوں، مخملی نشستوں اور پیتل کے فانوسوں سے سجی مہندی۔',
      image: EVENTICS_IMAGES.mehndiCelebration,
      imageAltEn: 'Mehndi courtyard visual reference with marigold garlands',
      imageAltUr: 'مہندی کی سجاوٹ کا بصری حوالہ',
      objectPosition: 'center',
    },
    {
      id: 'port-3',
      category: 'Nikkah',
      titleEn: 'Sunlit Ivory Silk Nikkah Canopy',
      titleUr: 'دھوپ میں روشن سفید ریشمی نکاح منڈپ',
      subtitleEn: 'Visual Style Reference · Nikkah',
      subtitleUr: 'بصری حوالہ · نکاح',
      descriptionEn: 'Daytime ceremony canopy with sheer ivory silk draping and marble walkway lined with white roses.',
      descriptionUr: 'سفید ریشمی پردوں اور گلابوں سے سجی دن کی پُرسکون تقریب۔',
      image: EVENTICS_IMAGES.nikkahPavilion,
      imageAltEn: 'Nikkah pavilion visual reference with ivory silk and roses',
      imageAltUr: 'نکاح کی سجاوٹ کا بصری حوالہ',
      objectPosition: 'center',
    },
    {
      id: 'port-4',
      category: 'Walima',
      titleEn: 'Suspended Floral Ceiling & Chandelier Hall',
      titleUr: 'پھولوں کی چھت اور فانوسوں والا ہال',
      subtitleEn: 'Visual Style Reference · Walima',
      subtitleUr: 'بصری حوالہ · ولیمہ',
      descriptionEn: 'Grand indoor reception styled with dense ivory floral ceiling clouds and warm ambient table lighting.',
      descriptionUr: 'چھت پر سفید پھولوں کے بادلوں اور مدہم روشنی سے سجا ولیمہ ہال۔',
      image: EVENTICS_IMAGES.decoratedVenueAfter,
      imageAltEn: 'Walima reception visual reference with suspended florals',
      imageAltUr: 'ولیمہ کی سجاوٹ کا بصری حوالہ',
      objectPosition: 'center',
    },
    {
      id: 'port-5',
      category: 'Barat',
      titleEn: 'Candlelit Floral Barat Walkway',
      titleUr: 'شمعوں اور پھولوں کی بارات راہداری',
      subtitleEn: 'Visual Style Reference · Barat',
      subtitleUr: 'بصری حوالہ · بارات',
      descriptionEn: 'Lush white rose aisle borders illuminated by glass pillar candles and antique lanterns.',
      descriptionUr: 'شیشے کے فانوسوں اور سفید گلابوں سے روشن بارات کے استقبال کی راہداری۔',
      image: EVENTICS_IMAGES.heroWeddingStage,
      imageAltEn: 'Barat floral walkway visual reference',
      imageAltUr: 'بارات کی راہداری کا بصری حوالہ',
      objectPosition: 'right bottom',
    },
    {
      id: 'port-6',
      category: 'Mayun',
      titleEn: 'Intimate Heritage Courtyard Lounge',
      titleUr: 'گھریلو صحن کی روایتی بیٹھک',
      subtitleEn: 'Visual Style Reference · Mayun',
      subtitleUr: 'بصری حوالہ · مایوں',
      descriptionEn: 'Embroidered floor cushions, brass vessels, and warm overhead string lights for an intimate Mayun.',
      descriptionUr: 'مخملی کشنوں اور ہلکی روشنیوں کے ساتھ مایوں کی پُرسکون سجاوٹ۔',
      image: EVENTICS_IMAGES.mehndiCelebration,
      imageAltEn: 'Mayun seating visual reference with cushions and brass accents',
      imageAltUr: 'مایوں کی سجاوٹ کا بصری حوالہ',
      objectPosition: 'left bottom',
    },
    {
      id: 'port-7',
      category: 'Engagement',
      titleEn: 'Garden Arch & Pearl White Florals',
      titleUr: 'باغیچے کی محراب اور سفید پھول',
      subtitleEn: 'Visual Style Reference · Engagement',
      subtitleUr: 'بصری حوالہ · منگنی',
      descriptionEn: 'Refined outdoor backdrop featuring crystal accents, silk drapes, and classic white arrangements.',
      descriptionUr: 'کرسٹل اور ریشمی پردوں کے ساتھ منگنی کی نفیس بیرونی سجاوٹ۔',
      image: EVENTICS_IMAGES.nikkahPavilion,
      imageAltEn: 'Engagement backdrop visual reference',
      imageAltUr: 'منگنی کی سجاوٹ کا بصری حوالہ',
      objectPosition: 'center 25%',
    },
    {
      id: 'port-8',
      category: 'Floral Decoration',
      titleEn: 'Cascading Mogra & Rose Installation',
      titleUr: 'موتیا اور گلابوں کی معلق آرائش',
      subtitleEn: 'Visual Style Reference · Floral Decoration',
      subtitleUr: 'بصری حوالہ · پھولوں کی سجاوٹ',
      descriptionEn: 'Dense overhead floral canopy combining trailing jasmine strings with white garden roses.',
      descriptionUr: 'تازہ موتیا کی لڑیوں اور سفید گلابوں کا دلکش امتزاج۔',
      image: EVENTICS_IMAGES.decoratedVenueAfter,
      imageAltEn: 'Floral ceiling installation visual reference',
      imageAltUr: 'پھولوں کی سجاوٹ کا بصری حوالہ',
      objectPosition: 'top center',
    },
    {
      id: 'port-9',
      category: 'Birthdays',
      titleEn: 'Warm Evening Celebration Tablescape',
      titleUr: 'خوشگوار تقریب کی میز آرائش',
      subtitleEn: 'Visual Style Reference · Birthdays',
      subtitleUr: 'بصری حوالہ · سالگرہ',
      descriptionEn: 'Intimate banquet tables styled with soft ivory linen, warm candlelight, and floral centerpieces.',
      descriptionUr: 'مدہم شمعوں اور نفیس پھولوں سے سجی سالگرہ کی خاص میز۔',
      image: EVENTICS_IMAGES.decoratedVenueAfter,
      imageAltEn: 'Birthday banquet table styling visual reference',
      imageAltUr: 'سالگرہ کی میز آرائش کا بصری حوالہ',
      objectPosition: 'left bottom',
    },
    {
      id: 'port-10',
      category: 'Corporate Events',
      titleEn: 'Architectural Venue Canvas',
      titleUr: 'کارپوریٹ تقریب کا پُروقار ماحول',
      subtitleEn: 'Visual Style Reference · Corporate Events',
      subtitleUr: 'بصری حوالہ · کارپوریٹ',
      descriptionEn: 'Clean symmetrical hall canvas prepared for bespoke corporate staging and formal dinner layouts.',
      descriptionUr: 'کارپوریٹ تقریب اور باوقار ڈنر کے لیے متوازن اور صاف ستھرا ہال۔',
      image: EVENTICS_IMAGES.emptyVenueBefore,
      imageAltEn: 'Minimalist corporate banquet space visual reference',
      imageAltUr: 'کارپوریٹ ہال کا بصری حوالہ',
      objectPosition: 'center',
    },
    {
      id: 'port-11',
      category: 'Other Celebrations',
      titleEn: 'Evening Lanterns & Swing Seating',
      titleUr: 'شام کے فانوس اور جھولا بیٹھک',
      subtitleEn: 'Visual Style Reference · Other Celebrations',
      subtitleUr: 'بصری حوالہ · دیگر تقریبات',
      descriptionEn: 'Festive swing draped in fresh marigold and jasmine blooms beneath warm courtyard lights.',
      descriptionUr: 'پھولوں سے سجا جھولا اور شام کی خوشگوار روشنیاں۔',
      image: EVENTICS_IMAGES.mehndiCelebration,
      imageAltEn: 'Custom celebration swing and lantern styling visual reference',
      imageAltUr: 'دیگر تقریبات کی سجاوٹ کا بصری حوالہ',
      objectPosition: 'right center',
    },
  ] as PortfolioItem[],

  // [OWNER TO CONFIRM] — Keep hidden until owner confirms package names, inclusions, and pricing structure
  packagesConfig: {
    isConfirmed: false,
    packages: [
      {
        id: 'essential-celebration',
        nameEn: 'Essential Celebration',
        nameUr: 'بنیادی تقریب',
        descriptionEn: 'Refined backdrop and focal styling ideal for intimate home or boutique gatherings.',
        descriptionUr: 'گھریلو یا مختصر تقریبات کے لیے نفیس پس منظر اور مرکزی آرائش۔',
        inclusionsEn: ['Owner to confirm specific inclusions'],
        inclusionsUr: ['تفصیلات مالک کی تصدیق کے بعد شامل کی جائیں گی'],
      },
      {
        id: 'signature-experience',
        nameEn: 'Signature Experience',
        nameUr: 'نمایاں تجربہ',
        descriptionEn: 'Balanced stage, floral aisle, and entrance styling for medium-scale celebrations.',
        descriptionUr: 'درمیانے درجے کی تقریبات کے لیے اسٹیج، راہداری اور استقبالیہ کی سجاوٹ۔',
        inclusionsEn: ['Owner to confirm specific inclusions'],
        inclusionsUr: ['تفصیلات مالک کی تصدیق کے بعد شامل کی جائیں گی'],
      },
      {
        id: 'royal-celebration',
        nameEn: 'Royal Celebration',
        nameUr: 'شاہانہ تقریب',
        descriptionEn: 'Full architectural floral styling, grand stage framing, and tablescape curation.',
        descriptionUr: 'بڑے پیمانے کی تقریبات کے لیے مکمل فلورل آرائش، اسٹیج اور میزوں کی سجاوٹ۔',
        inclusionsEn: ['Owner to confirm specific inclusions'],
        inclusionsUr: ['تفصیلات مالک کی تصدیق کے بعد شامل کی جائیں گی'],
      },
    ] as PackageItem[],
  },

  // [OWNER TO CONFIRM] — Keep hidden until genuine client reviews are supplied
  testimonialsConfig: {
    isConfirmed: false,
    items: [] as TestimonialItem[],
  },

  faqs: [
    {
      id: 'faq-1',
      questionEn: 'How can I contact Eventics?',
      questionUr: 'میں Eventics سے کیسے رابطہ کر سکتا ہوں؟',
      answerEn:
        'You can connect with us directly on WhatsApp at +92 307 0222110 or call 0307 0222110. Every "Inquire on WhatsApp" button on this website opens a pre-filled conversation with our team.',
      answerUr:
        'آپ ہم سے براہِ راست واٹس ایپ (+92 307 0222110) یا فون نمبر 0307 0222110 پر رابطہ کر سکتے ہیں۔ ویب سائٹ پر موجود ہر واٹس ایپ بٹن آپ کو براہِ راست ہماری ٹیم سے جوڑتا ہے۔',
    },
    {
      id: 'faq-2',
      questionEn: 'How early should I plan my event?',
      questionUr: 'مجھے اپنی تقریب کی منصوبہ بندی کتنی جلدی شروع کرنی چاہیے؟',
      answerEn:
        'We encourage reaching out as soon as your celebration date is envisioned so we have ample time to discuss your theme, floral preferences, and venue styling requirements.',
      answerUr:
        'جیسے ہی آپ کی تقریب کی تاریخ طے ہو، ہم سے رابطہ کریں تاکہ ہم آپ کے ذوق کے مطابق تھیم، پھولوں اور آرائش کی تفصیلات بروقت ترتیب دے سکیں۔',
    },
    {
      id: 'faq-3',
      questionEn: 'Can I request a customized event theme?',
      questionUr: 'کیا میں اپنی مرضی کا ایونٹ تھیم بنوا سکتا ہوں؟',
      answerEn:
        'Yes. Whether you prefer traditional Pakistani warmth, ivory floral romance, or modern minimalism, our decoration concepts are tailored to your personal vision and venue space.',
      answerUr:
        'جی ہاں۔ چاہے آپ روایتی پاکستانی انداز چاہتے ہوں، سفید پھولوں کی نزاکت یا جدید سادگی، ہم آپ کی پسند اور مقام کے مطابق منفرد تھیم تیار کرتے ہیں۔',
    },
    {
      id: 'faq-4',
      questionEn: 'Do you provide wedding decoration?',
      questionUr: 'کیا آپ شادی کی تقریبات کی سجاوٹ کرتے ہیں؟',
      answerEn:
        'Yes. Eventics provides decoration and styling across Mehndi, Mayun, Nikkah, Barat, Walima, and related family celebrations.',
      answerUr:
        'جی ہاں۔ Eventics مہندی، مایوں، نکاح، بارات، ولیمہ اور دیگر خاندانی تقریبات کے لیے دلکش سجاوٹ اور اسٹائلنگ کی خدمات فراہم کرتا ہے۔',
    },
    {
      id: 'faq-5',
      questionEn: 'Can I share inspiration photographs?',
      questionUr: 'کیا میں اپنی پسند کی تصاویر یا آئیڈیاز شیئر کر سکتا ہوں؟',
      answerEn:
        'Absolutely. Once you message us on WhatsApp, please feel free to share reference photographs, color swatches, or stage concepts you admire.',
      answerUr:
        'بالکل۔ واٹس ایپ پر رابطہ کرنے کے بعد آپ اپنی پسندیدہ تصاویر، رنگوں کے نمونے اور اسٹیج کے آئیڈیاز ہمارے ساتھ شیئر کر سکتے ہیں۔',
    },
    {
      id: 'faq-6',
      questionEn: 'How can I inquire about availability?',
      questionUr: 'تقریب کی تاریخ کی دستیابی کے بارے میں کیسے معلوم کروں؟',
      answerEn:
        'Use the five-step "Plan Your Event" section on this page to select your event type, preferred date, guest range, and style—then click Inquire on WhatsApp to check availability directly.',
      answerUr:
        'اس صفحے پر موجود پانچ مراحل والے پلانر میں اپنی تقریب کی قسم، تاریخ، مہمانوں کی تعداد اور انداز منتخب کریں اور براہِ راست واٹس ایپ پر دستیابی دریافت کریں۔',
    },
    {
      id: 'faq-7',
      questionEn: 'How can I receive event details and pricing?',
      questionUr: 'تقریب کی تفصیلات اور قیمتوں کے بارے میں معلومات کیسے ملیں گی؟',
      answerEn:
        'Because each event depends on venue dimensions, floral volume, and bespoke styling choices, please message Eventics on WhatsApp with your requirements so we can guide you personally.',
      answerUr:
        'چونکہ ہر تقریب کی لاگت ہال کے رقبے، پھولوں کی مقدار اور سجاوٹ کے انتخاب پر منحصر ہوتی ہے، اس لیے اپنی تفصیلات کے ساتھ واٹس ایپ پر رابطہ کریں تاکہ ہم آپ کی بہتر رہنمائی کر سکیں۔',
    },
  ] as FAQItem[],
};
