export interface NavFlyoutColumn {
  heading: string;
  elevated?: boolean;
  links: { label: string; to: string }[];
}

export interface GlobalNavItem {
  id: string;
  labelKey: string;
  to: string;
  flyout?: NavFlyoutColumn[];
}

export const GLOBAL_NAV_ITEMS: GlobalNavItem[] = [
  {
    id: 'store',
    labelKey: 'nav.store',
    to: '/store',
    flyout: [
      {
        heading: 'Shop',
        elevated: true,
        links: [
          { label: 'Shop Gifts', to: '/store' },
          { label: 'Mac', to: '/mac' },
          { label: 'iPad', to: '/ipad' },
          { label: 'iPhone', to: '/iphone' },
          { label: 'Apple Watch', to: '/watch' },
          { label: 'Apple Vision Pro', to: '/apple-vision-pro' },
          { label: 'AirPods', to: '/airpods' },
          { label: 'Home', to: '/home' },
          { label: 'Accessories', to: '/accessories' },
        ],
      },
      {
        heading: 'Quick Links',
        links: [
          { label: 'Find a Store', to: '/store' },
          { label: 'Order Status', to: '/store' },
          { label: 'Apple Upgrade', to: '/store' },
          { label: 'Apple Trade In', to: '/store' },
          { label: 'Financing', to: '/store' },
          { label: 'Personal Setup', to: '/support' },
        ],
      },
      {
        heading: 'Shop Special Stores',
        links: [
          { label: 'Certified Refurbished', to: '/store' },
          { label: 'Education', to: '/store' },
          { label: 'Business', to: '/store' },
          { label: 'Veterans and Military', to: '/store' },
          { label: 'Government', to: '/store' },
        ],
      },
    ],
  },
  {
    id: 'mac',
    labelKey: 'nav.mac',
    to: '/mac',
    flyout: [
      {
        heading: 'Explore Mac',
        elevated: true,
        links: [
          { label: 'Explore All Mac', to: '/mac' },
          { label: 'MacBook Neo', to: '/mac' },
          { label: 'MacBook Air', to: '/mac' },
          { label: 'MacBook Pro', to: '/mac' },
          { label: 'iMac', to: '/mac' },
          { label: 'Mac mini', to: '/mac' },
          { label: 'Mac Studio', to: '/mac' },
          { label: 'Displays', to: '/mac' },
        ],
      },
      {
        heading: 'Shop Mac',
        links: [
          { label: 'Shop Mac', to: '/store' },
          { label: 'Help Me Choose', to: '/mac' },
          { label: 'Mac Accessories', to: '/accessories' },
          { label: 'Apple Upgrade', to: '/store' },
          { label: 'Apple Trade In', to: '/store' },
          { label: 'Financing', to: '/store' },
        ],
      },
      {
        heading: 'More from Mac',
        links: [
          { label: 'Mac Support', to: '/support' },
          { label: 'AppleCare', to: '/support' },
          { label: 'macOS 27', to: '/mac' },
          { label: 'Apple Intelligence and Siri', to: '/mac' },
          { label: 'Apps by Apple', to: '/mac' },
          { label: 'iCloud+', to: '/support' },
        ],
      },
    ],
  },
  {
    id: 'ipad',
    labelKey: 'nav.ipad',
    to: '/ipad',
    flyout: [
      {
        heading: 'Explore iPad',
        elevated: true,
        links: [
          { label: 'Explore All iPad', to: '/ipad' },
          { label: 'iPad Pro', to: '/ipad' },
          { label: 'iPad Air', to: '/ipad' },
          { label: 'iPad', to: '/ipad' },
          { label: 'iPad mini', to: '/ipad' },
          { label: 'Apple Pencil', to: '/accessories' },
          { label: 'Keyboards', to: '/accessories' },
        ],
      },
      {
        heading: 'Shop iPad',
        links: [
          { label: 'Shop iPad', to: '/store' },
          { label: 'iPad Accessories', to: '/accessories' },
          { label: 'Apple Upgrade', to: '/store' },
          { label: 'Apple Trade In', to: '/store' },
        ],
      },
      {
        heading: 'More from iPad',
        links: [
          { label: 'iPad Support', to: '/support' },
          { label: 'AppleCare', to: '/support' },
          { label: 'iPadOS 27', to: '/ipad' },
          { label: 'Apple Intelligence and Siri', to: '/ipad' },
        ],
      },
    ],
  },
  {
    id: 'iphone',
    labelKey: 'nav.iphone',
    to: '/iphone',
    flyout: [
      {
        heading: 'Explore iPhone',
        elevated: true,
        links: [
          { label: 'Explore All iPhone', to: '/iphone' },
          { label: 'iPhone Duo', to: '/iphone' },
          { label: 'iPhone 18 Pro', to: '/iphone' },
          { label: 'iPhone Air', to: '/iphone' },
          { label: 'iPhone 17', to: '/iphone' },
          { label: 'iPhone 17e', to: '/iphone' },
          { label: 'iPhone 16', to: '/iphone' },
        ],
      },
      {
        heading: 'Shop iPhone',
        links: [
          { label: 'Shop iPhone', to: '/store' },
          { label: 'iPhone Accessories', to: '/accessories' },
          { label: 'Apple Upgrade', to: '/store' },
          { label: 'Apple Trade In', to: '/store' },
          { label: 'Carrier Deals at Apple', to: '/store' },
        ],
      },
      {
        heading: 'More from iPhone',
        links: [
          { label: 'iPhone Support', to: '/support' },
          { label: 'AppleCare', to: '/support' },
          { label: 'iOS 27', to: '/iphone' },
          { label: 'Apple Intelligence and Siri', to: '/iphone' },
          { label: 'iPhone Privacy', to: '/iphone' },
          { label: 'Wallet, Pay, Card', to: '/store' },
        ],
      },
    ],
  },
  {
    id: 'watch',
    labelKey: 'nav.watch',
    to: '/watch',
    flyout: [
      {
        heading: 'Explore Watch',
        elevated: true,
        links: [
          { label: 'Explore All Apple Watch', to: '/watch' },
          { label: 'Apple Watch Series 12', to: '/watch' },
          { label: 'Apple Watch Ultra 4', to: '/watch' },
          { label: 'Apple Watch SE 3', to: '/watch' },
          { label: 'Apple Watch Nike', to: '/watch' },
          { label: 'Apple Watch Hermès', to: '/watch' },
        ],
      },
      {
        heading: 'Shop Watch',
        links: [
          { label: 'Shop Apple Watch', to: '/store' },
          { label: 'Apple Watch Bands', to: '/accessories' },
          { label: 'Apple Upgrade', to: '/store' },
        ],
      },
      {
        heading: 'More from Watch',
        links: [
          { label: 'Apple Watch Support', to: '/support' },
          { label: 'watchOS 27', to: '/watch' },
          { label: 'Apple Fitness+', to: '/entertainment' },
        ],
      },
    ],
  },
  { id: 'vision', labelKey: 'nav.vision', to: '/apple-vision-pro' },
  {
    id: 'airpods',
    labelKey: 'nav.airpods',
    to: '/airpods',
    flyout: [
      {
        heading: 'Explore AirPods',
        elevated: true,
        links: [
          { label: 'Explore All AirPods', to: '/airpods' },
          { label: 'AirPods 5', to: '/airpods' },
          { label: 'AirPods Pro 3', to: '/airpods' },
          { label: 'AirPods Max 2', to: '/airpods' },
        ],
      },
      {
        heading: 'Shop AirPods',
        links: [
          { label: 'Shop AirPods', to: '/store' },
          { label: 'AirPods Accessories', to: '/accessories' },
        ],
      },
      {
        heading: 'More from AirPods',
        links: [
          { label: 'AirPods Support', to: '/support' },
          { label: 'Apple Music', to: '/entertainment' },
        ],
      },
    ],
  },
  { id: 'home', labelKey: 'nav.home', to: '/home' },
  { id: 'entertainment', labelKey: 'nav.entertainment', to: '/entertainment' },
  { id: 'accessories', labelKey: 'nav.accessories', to: '/accessories' },
  { id: 'support', labelKey: 'nav.support', to: '/support' },
];

export const SEARCH_QUICK_LINKS = [
  { label: 'Shop Gifts', to: '/store' },
  { label: 'Find a Store', to: '/store' },
  { label: 'Apple Gift Card', to: '/store' },
  { label: 'Apple Intelligence', to: '/iphone' },
  { label: 'Apple Trade In', to: '/store' },
];

export interface TvSlide {
  id: string;
  title: string;
  genre: string;
  tagline: string;
  bgGradient: string;
  titleStyle: string;
}

export const TV_CAROUSEL_SLIDES: TvSlide[] = [
  {
    id: 'tv-timberlake',
    title: 'TIMBERLAKE',
    genre: 'Documentary',
    tagline: 'Justin Timberlake addresses it all—unfiltered.',
    bgGradient: 'linear-gradient(125deg, #2b2d31 0%, #525760 48%, #1d3557 100%)',
    titleStyle: 'bg-[#0066cc] text-[#f5ecd7] px-5 py-1.5 font-black tracking-tighter text-3xl sm:text-5xl',
  },
  {
    id: 'tv-bad-monkey',
    title: 'BAD MONKEY',
    genre: 'Comedy',
    tagline: 'New season.',
    bgGradient: 'linear-gradient(125deg, #7f1d1d 0%, #b91c1c 52%, #31102f 100%)',
    titleStyle: 'text-cyan-300 border-2 border-cyan-300 px-4 py-1 rounded-lg font-extrabold tracking-widest text-2xl sm:text-4xl',
  },
  {
    id: 'tv-mls',
    title: 'MLS SEASON PASS',
    genre: 'Sports',
    tagline: 'Watch every club, every match, live—all season long.',
    bgGradient: 'linear-gradient(125deg, #052e16 0%, #14532d 55%, #0f172a 100%)',
    titleStyle: 'text-white font-black tracking-tight text-3xl sm:text-5xl',
  },
  {
    id: 'tv-charlie-brown',
    title: 'A Charlie Brown Christmas',
    genre: 'Animation',
    tagline: 'Happiness is the holidays!',
    bgGradient: 'linear-gradient(125deg, #1e3a8a 0%, #1d4ed8 52%, #0f172a 100%)',
    titleStyle: 'text-amber-200 font-serif font-bold text-2xl sm:text-4xl',
  },
  {
    id: 'tv-widows-bay',
    title: 'Widow’s Bay',
    genre: 'Mystery',
    tagline: 'Nominated for 3 Golden Globes®',
    bgGradient: 'linear-gradient(125deg, #0f172a 0%, #1e293b 52%, #334155 100%)',
    titleStyle: 'text-slate-100 font-light tracking-[0.18em] uppercase text-2xl sm:text-4xl',
  },
  {
    id: 'tv-slow-horses',
    title: 'SLOW HORSES',
    genre: 'Thriller',
    tagline: 'Nominated for 3 Golden Globes®',
    bgGradient: 'linear-gradient(125deg, #1c1917 0%, #3f3f46 54%, #18181b 100%)',
    titleStyle: 'text-amber-400 font-extrabold tracking-wider text-2xl sm:text-4xl',
  },
  {
    id: 'tv-ted-lasso',
    title: 'TED LASSO',
    genre: 'Comedy',
    tagline: 'Believe in every moment.',
    bgGradient: 'linear-gradient(125deg, #7f1d1d 0%, #1d4ed8 100%)',
    titleStyle: 'text-white font-black tracking-tight text-3xl sm:text-5xl',
  },
];

export const SERVICES_SHELF_CARDS = [
  {
    id: 'srv-fitness',
    service: 'Fitness+',
    title: 'YOASOBI',
    ctaKey: 'cta.watchNow',
    bg: 'linear-gradient(135deg, #1e1b4b 0%, #3b82f6 100%)',
  },
  {
    id: 'srv-music-2026',
    service: 'Music',
    title: 'Best Songs of 2026',
    ctaKey: 'cta.listenNow',
    bg: 'linear-gradient(135deg, #64748b 0%, #94a3b8 100%)',
  },
  {
    id: 'srv-arcade-kitty',
    service: 'Arcade',
    title: 'Hello Kitty Island Adventure',
    ctaKey: 'cta.playNow',
    bg: 'linear-gradient(135deg, #f472b6 0%, #c084fc 100%)',
  },
  {
    id: 'srv-arcade-madden',
    service: 'Arcade',
    title: 'Madden NFL 27 Arcade Edition',
    ctaKey: 'cta.playNow',
    bg: 'linear-gradient(135deg, #0f172a 0%, #1d4ed8 100%)',
  },
  {
    id: 'srv-music-pop',
    service: 'Music',
    title: 'A-List Pop',
    ctaKey: 'cta.listenNow',
    bg: 'linear-gradient(135deg, #be123c 0%, #fb7185 100%)',
  },
];

export interface FooterGroup {
  id: string;
  title: string;
  links: { label: string; to: string }[];
}

export const FOOTER_COLUMNS: FooterGroup[][] = [
  [
    {
      id: 'shop-and-learn',
      title: 'Shop and Learn',
      links: [
        { label: 'Store', to: '/store' },
        { label: 'Mac', to: '/mac' },
        { label: 'iPad', to: '/ipad' },
        { label: 'iPhone', to: '/iphone' },
        { label: 'Watch', to: '/watch' },
        { label: 'Vision', to: '/apple-vision-pro' },
        { label: 'AirPods', to: '/airpods' },
        { label: 'Home', to: '/home' },
        { label: 'AirTag', to: '/accessories' },
        { label: 'Accessories', to: '/accessories' },
        { label: 'Gift Cards', to: '/store' },
      ],
    },
    {
      id: 'apple-wallet',
      title: 'Apple Wallet',
      links: [
        { label: 'Wallet', to: '/store' },
        { label: 'Apple Card', to: '/store' },
        { label: 'Apple Pay', to: '/store' },
        { label: 'Apple Cash', to: '/store' },
      ],
    },
  ],
  [
    {
      id: 'account',
      title: 'Account',
      links: [
        { label: 'Manage Your Apple Account', to: '/support' },
        { label: 'Apple Store Account', to: '/store' },
        { label: 'iCloud.com', to: '/support' },
      ],
    },
    {
      id: 'entertainment',
      title: 'Entertainment',
      links: [
        { label: 'Apple One', to: '/entertainment' },
        { label: 'Apple TV', to: '/entertainment' },
        { label: 'Apple Music', to: '/entertainment' },
        { label: 'Apple Arcade', to: '/entertainment' },
        { label: 'Apple Fitness+', to: '/entertainment' },
        { label: 'Apple News+', to: '/entertainment' },
        { label: 'Apple Podcasts', to: '/entertainment' },
        { label: 'Apple Books', to: '/entertainment' },
        { label: 'App Store', to: '/entertainment' },
      ],
    },
  ],
  [
    {
      id: 'apple-store',
      title: 'Apple Store',
      links: [
        { label: 'Find a Store', to: '/store' },
        { label: 'Genius Bar', to: '/support' },
        { label: 'Today at Apple', to: '/store' },
        { label: 'Group Reservations', to: '/store' },
        { label: 'Apple Camp', to: '/store' },
        { label: 'Apple Store App', to: '/store' },
        { label: 'Certified Refurbished', to: '/store' },
        { label: 'Apple Upgrade', to: '/store' },
        { label: 'Apple Trade In', to: '/store' },
        { label: 'Financing', to: '/store' },
        { label: 'Carrier Deals at Apple', to: '/store' },
        { label: 'Order Status', to: '/store' },
        { label: 'Shopping Help', to: '/support' },
      ],
    },
  ],
  [
    {
      id: 'for-business',
      title: 'For Business',
      links: [
        { label: 'Apple and Business', to: '/store' },
        { label: 'Shop for Business', to: '/store' },
      ],
    },
    {
      id: 'for-education',
      title: 'For Education',
      links: [
        { label: 'Apple and Education', to: '/store' },
        { label: 'Shop for K-12', to: '/store' },
        { label: 'Shop for College', to: '/store' },
      ],
    },
    {
      id: 'for-healthcare',
      title: 'For Healthcare',
      links: [{ label: 'Apple and Healthcare', to: '/store' }],
    },
    {
      id: 'for-government',
      title: 'For Government',
      links: [
        { label: 'Apple and Government', to: '/store' },
        { label: 'Shop for Veterans and Military', to: '/store' },
        { label: 'Shop for State and Local Employees', to: '/store' },
        { label: 'Shop for Federal Employees', to: '/store' },
      ],
    },
  ],
  [
    {
      id: 'apple-values',
      title: 'Apple Values',
      links: [
        { label: 'Accessibility', to: '/support' },
        { label: 'Education', to: '/store' },
        { label: 'Environment', to: '/support' },
        { label: 'Inclusion and Diversity', to: '/support' },
        { label: 'Privacy', to: '/support' },
        { label: 'Racial Equity and Justice', to: '/support' },
        { label: 'Supply Chain Innovation', to: '/support' },
      ],
    },
    {
      id: 'about-apple',
      title: 'About Apple',
      links: [
        { label: 'Newsroom', to: '/support' },
        { label: 'Apple Leadership', to: '/support' },
        { label: 'Career Opportunities', to: '/support' },
        { label: 'Investors', to: '/support' },
        { label: 'Ethics & Compliance', to: '/support' },
        { label: 'Events', to: '/support' },
        { label: 'Contact Apple', to: '/support' },
      ],
    },
  ],
];

export const FOOTNOTES_TEXT = [
  '1. Testing conducted by Apple in July and August 2026 using preproduction Apple Watch Series 12 paired with iPhone; heart rate accuracy compared against clinical-grade wearable reference sensors. See apple.com/HRAccuracy for more information.',
  '2. Apple Upgrade device leasing program is provided by Klarna in the U.S. Subject to eligibility and credit approval. Terms apply.',
  'To access and use all Apple Card features and products available only to Apple Card users, you must add Apple Card to Wallet on an iPhone or iPad that supports and has the latest version of iOS or iPadOS. Apple Card is subject to credit approval, available only for qualifying applicants in the United States, and issued by Goldman Sachs Bank USA, Salt Lake City Branch.',
  'A subscription is required for Apple Arcade, Apple Fitness+, Apple Music, and Apple TV.',
  'Features are subject to change. Some features, applications, and services may not be available in all regions or all languages.',
];

export interface LineupProduct {
  id: string;
  name: string;
  badge?: string;
  categoryTab?: string;
  tagline: string;
  priceText: string;
  priceNum: number;
  leaseText?: string;
  swatches: string[];
  accentBg: string;
  specs: string[];
}

export interface ProductFamilyConfig {
  slug: string;
  title: string;
  ribbon: string;
  chapterItems: { label: string; isNew?: boolean }[];
  tabs?: string[];
  heroHeadline: string;
  heroSubhead: string;
  heroDark?: boolean;
  products: LineupProduct[];
}

export const PRODUCT_FAMILIES: Record<string, ProductFamilyConfig> = {
  mac: {
    slug: 'mac',
    title: 'Mac',
    ribbon:
      'Lease a new Mac with low monthly payments for 24 or 36 months and upgrade at the end of your term with Apple Upgrade.◊',
    chapterItems: [
      { label: 'MacBook Neo' },
      { label: 'MacBook Air' },
      { label: 'MacBook Pro', isNew: true },
      { label: 'iMac', isNew: true },
      { label: 'Mac mini', isNew: true },
      { label: 'Mac Studio', isNew: true },
      { label: 'Compare' },
      { label: 'Help Me Choose' },
      { label: 'Displays' },
      { label: 'Accessories' },
      { label: 'Shop Mac' },
      { label: 'macOS 27' },
    ],
    tabs: ['All products', 'Laptops', 'Desktops', 'Displays'],
    heroHeadline: 'MacBook Neo',
    heroSubhead: 'Amazing Mac. Surprising price.',
    products: [
      {
        id: 'macbook-neo',
        name: 'MacBook Neo',
        badge: 'New',
        categoryTab: 'Laptops',
        tagline: ' striking colorful aluminum design with all-day battery life.',
        priceText: 'From $699 or $58.25/mo. for 12 mo.',
        priceNum: 699,
        swatches: ['#e2e8f0', '#fbcfe8', '#bef264', '#6366f1'],
        accentBg: '#ecfccb',
        specs: ['13.0” Liquid Retina display', 'Apple Silicon efficiency', 'Up to 18 hours battery life'],
      },
      {
        id: 'macbook-air',
        name: 'MacBook Air 13” and 15”',
        categoryTab: 'Laptops',
        tagline: ' strikingly thin and fast so you can work, play, or create anywhere.',
        priceText: 'From $1299 or $108.25/mo. for 12 mo.',
        priceNum: 1299,
        leaseText: 'Lease from $24.99/mo. for 36 mo. with Apple Upgrade',
        swatches: ['#bae6fd', '#e2e8f0', '#fef3c7', '#1e293b'],
        accentBg: '#e0f2fe',
        specs: ['13.6” or 15.3” Liquid Retina display', 'Apple Intelligence ready', 'MagSafe 3 & two Thunderbolt ports'],
      },
      {
        id: 'macbook-pro-m6',
        name: 'MacBook Pro 14” and 16”',
        badge: 'New 14” with M6',
        categoryTab: 'Laptops',
        tagline: 'The most advanced Mac laptops for demanding workflows.',
        priceText: 'From $1999 or $166.58/mo. for 12 mo.',
        priceNum: 1999,
        leaseText: 'Lease from $38.99/mo. for 36 mo. with Apple Upgrade',
        swatches: ['#18181b', '#d4d4d8'],
        accentBg: '#ede9fe',
        specs: ['M6, M6 Pro, or M6 Max chip', 'PROLED XDR Display option', 'Up to 24 hours battery life'],
      },
      {
        id: 'imac-24',
        name: 'iMac',
        badge: 'New',
        categoryTab: 'Desktops',
        tagline: 'A stunning all-in-one desktop for creativity and productivity.',
        priceText: 'From $1499 or $124.91/mo. for 12 mo.',
        priceNum: 1499,
        leaseText: 'Lease from $28.99/mo. for 36 mo. with Apple Upgrade',
        swatches: ['#3b82f6', '#a855f7', '#ec4899', '#f97316', '#eab308', '#22c55e', '#cbd5e1'],
        accentBg: '#dbeafe',
        specs: ['24” 4.5K Retina display', '12MP Center Stage camera', 'Six-speaker sound system'],
      },
      {
        id: 'mac-studio',
        name: 'Mac Studio',
        badge: 'New',
        categoryTab: 'Desktops',
        tagline: 'Supercharged performance and extensive connectivity for pro studios.',
        priceText: 'From $2499 or $208.25/mo. for 12 mo.',
        priceNum: 2499,
        swatches: ['#cbd5e1'],
        accentBg: '#f1f5f9',
        specs: ['Front and back Thunderbolt 5 ports', 'Compact thermal architecture', 'Supports up to 8 displays'],
      },
      {
        id: 'studio-display',
        name: 'Studio Display',
        categoryTab: 'Displays',
        tagline: 'A 5K Retina display with stellar camera and audio.',
        priceText: 'From $1599 or $133.25/mo. for 12 mo.',
        priceNum: 1599,
        swatches: ['#cbd5e1'],
        accentBg: '#fae8ff',
        specs: ['27” 5K Retina display', '600 nits brightness', 'Spatial Audio six-speaker array'],
      },
    ],
  },
  ipad: {
    slug: 'ipad',
    title: 'iPad',
    ribbon:
      'Lease a new iPad with low monthly payments for 24 or 36 months and upgrade at the end of your term with Apple Upgrade.◊',
    chapterItems: [
      { label: 'iPad Pro' },
      { label: 'iPad Air' },
      { label: 'iPad' },
      { label: 'iPad mini', isNew: true },
      { label: 'Compare' },
      { label: 'Apple Pencil' },
      { label: 'Keyboards' },
      { label: 'Accessories' },
      { label: 'iPadOS 27' },
      { label: 'Shop iPad' },
    ],
    heroHeadline: 'iPad',
    heroSubhead: 'Now with the speed of the A16 chip and double the starting storage.',
    products: [
      {
        id: 'ipad-pro',
        name: 'iPad Pro',
        tagline: 'The ultimate iPad experience with the most advanced technology.',
        priceText: 'From $1199 or $99.91/mo. for 12 mo.',
        priceNum: 1199,
        leaseText: 'Lease from $24.99/mo. for 36 mo. with Apple Upgrade',
        swatches: ['#18181b', '#d4d4d8'],
        accentBg: '#e2e8f0',
        specs: ['11” or 13” Ultra Retina XDR display', 'ProMotion technology', 'Apple Pencil Pro support'],
      },
      {
        id: 'ipad-air',
        name: 'iPad Air',
        tagline: 'Serious performance in a thin and light design.',
        priceText: 'From $749 or $62.41/mo. for 12 mo.',
        priceNum: 749,
        leaseText: 'Lease from $15.99/mo. for 36 mo. with Apple Upgrade',
        swatches: ['#64748b', '#93c5fd', '#d8b4fe', '#fef3c7'],
        accentBg: '#e0e7ff',
        specs: ['11” or 13” Liquid Retina display', 'Landscape 12MP Center Stage camera', 'Touch ID in top button'],
      },
      {
        id: 'ipad-a16',
        name: 'iPad',
        tagline: 'The colorful, all-screen iPad for the things you do every day.',
        priceText: 'From $449 or $37.41/mo. for 12 mo.',
        priceNum: 449,
        swatches: ['#60a5fa', '#f472b6', '#facc15', '#e2e8f0'],
        accentBg: '#fce7f3',
        specs: ['10.9” Liquid Retina display', 'A16 chip & double starting storage', 'Works with Magic Keyboard Folio'],
      },
      {
        id: 'ipad-mini-new',
        name: 'iPad mini',
        badge: 'New',
        tagline: 'The full iPad experience in an ultraportable design.',
        priceText: 'From $699 or $58.25/mo. for 12 mo.',
        priceNum: 699,
        leaseText: 'Lease from $14.99/mo. for 36 mo. with Apple Upgrade',
        swatches: ['#1e293b', '#fef3c7'],
        accentBg: '#fef9c3',
        specs: ['8.3” Liquid Retina display', 'Apple Intelligence built in', 'Apple Pencil Pro support'],
      },
    ],
  },
  iphone: {
    slug: 'iphone',
    title: 'iPhone',
    ribbon:
      'Lease a new iPhone with low monthly payments for 12 or 24 months and upgrade at the end of your term with Apple Upgrade.§',
    chapterItems: [
      { label: 'iPhone Duo' },
      { label: 'iPhone 18 Pro' },
      { label: 'iPhone Air' },
      { label: 'iPhone 17' },
      { label: 'iPhone 17e' },
      { label: 'iPhone 16' },
      { label: 'Compare' },
      { label: 'Accessories' },
      { label: 'Shop iPhone' },
      { label: 'iOS 27' },
    ],
    heroHeadline: 'iPhone Duo',
    heroSubhead: 'Hello, hello.',
    products: [
      {
        id: 'iphone-duo',
        name: 'iPhone Duo',
        badge: 'New',
        tagline: 'Unfolds into an expansive dual-display workspace in your pocket.',
        priceText: 'From $1999 or $83.29/mo. for 24 mo.',
        priceNum: 1999,
        leaseText: 'Lease from $57.99/mo. for 24 mo. with Apple Upgrade',
        swatches: ['#f8fafc', '#18181b'],
        accentBg: '#f1f5f9',
        specs: ['Dual unfolded Super Retina XDR canvas', 'Precision titanium hinge', 'iOS 27 multitasking'],
      },
      {
        id: 'iphone-18-pro',
        name: 'iPhone 18 Pro',
        badge: 'New',
        tagline: 'Pro camera system, A20 Pro chip, and striking Burgundy finish.',
        priceText: 'From $1199 or $49.95/mo. for 24 mo.',
        priceNum: 1199,
        leaseText: 'Lease from $34.99/mo. for 24 mo. with Apple Upgrade',
        swatches: ['#581c2c', '#18181b', '#e2e8f0', '#d6c7b2'],
        accentBg: '#fce7f3',
        specs: ['6.3” or 6.9” ProMotion XDR display', '48MP Pro Fusion triple camera', 'Camera Control & Action button'],
      },
      {
        id: 'iphone-air',
        name: 'iPhone Air',
        tagline: 'Impossibly thin profile with flagship performance.',
        priceText: 'From $1099 or $45.79/mo. for 24 mo.',
        priceNum: 1099,
        leaseText: 'Lease from $31.99/mo. for 24 mo. with Apple Upgrade',
        swatches: ['#e0f2fe', '#f8fafc', '#fde68a', '#1e293b'],
        accentBg: '#e0f2fe',
        specs: ['Ultra-thin aerospace frame', '48MP Fusion camera', 'All-day battery life'],
      },
      {
        id: 'iphone-17',
        name: 'iPhone 17',
        tagline: 'A total powerhouse packed with Apple Intelligence.',
        priceText: 'From $899 or $37.45/mo. for 24 mo.',
        priceNum: 899,
        leaseText: 'Lease from $25.99/mo. for 24 mo. with Apple Upgrade',
        swatches: ['#c4b5fd', '#93c5fd', '#bbf7d0', '#fbcfe8', '#1e293b'],
        accentBg: '#ede9fe',
        specs: ['6.1” or 6.7” Super Retina XDR', 'Dual-camera system', 'USB-C & MagSafe'],
      },
    ],
  },
  watch: {
    slug: 'watch',
    title: 'Apple Watch',
    ribbon:
      'Lease a new Apple Watch with low monthly payments for 12 or 24 months and upgrade at the end of your term with Apple Upgrade.◊',
    chapterItems: [
      { label: 'Apple Watch Series 12' },
      { label: 'Apple Watch Ultra 4' },
      { label: 'Apple Watch SE 3' },
      { label: 'Apple Watch Nike' },
      { label: 'Apple Watch Hermès' },
      { label: 'Compare' },
      { label: 'Bands' },
      { label: 'Accessories' },
      { label: 'Apple Fitness+' },
      { label: 'Shop Watch' },
      { label: 'watchOS 27' },
    ],
    heroHeadline: 'Apple Watch Series 12',
    heroSubhead: 'The most accurate heart rate sensing in a wearable.¹',
    heroDark: true,
    products: [
      {
        id: 'watch-s12',
        name: 'Apple Watch Series 12',
        badge: 'New',
        tagline: 'Next-generation optical heart sensing and wide-angle OLED display.',
        priceText: 'From $399 or $33.25/mo. for 12 mo.',
        priceNum: 399,
        leaseText: 'Lease from $11.99/mo. for 24 mo. with Apple Upgrade',
        swatches: ['#18181b', '#e2e8f0', '#f9a8d4', '#78350f'],
        accentBg: '#dbeafe',
        specs: ['42mm or 46mm Always-On Retina', 'Clinical-grade heart rate sensor', 'Fast charge to 80% in 30 min'],
      },
      {
        id: 'watch-ultra-4',
        name: 'Apple Watch Ultra 4',
        badge: 'New',
        tagline: 'The ultimate sports and adventure watch in Grade 5 titanium.',
        priceText: 'From $799 or $66.58/mo. for 12 mo.',
        priceNum: 799,
        leaseText: 'Lease from $24.99/mo. for 24 mo. with Apple Upgrade',
        swatches: ['#18181b', '#d6d3d1'],
        accentBg: '#ffedd5',
        specs: ['49mm rugged titanium case', 'Up to 72 hours in Low Power Mode', 'Precision dual-frequency GPS'],
      },
      {
        id: 'watch-se-3',
        name: 'Apple Watch SE 3',
        tagline: 'All the essentials to stay active, connected, and safe.',
        priceText: 'From $249 or $20.75/mo. for 12 mo.',
        priceNum: 249,
        swatches: ['#1e293b', '#fef3c7', '#e2e8f0'],
        accentBg: '#f1f5f9',
        specs: ['40mm or 44mm Retina display', 'Crash Detection & Fall Detection', 'Swimproof 50m'],
      },
    ],
  },
  airpods: {
    slug: 'airpods',
    title: 'AirPods',
    ribbon: 'Get 3 months of Apple Music free with your AirPods 5.*',
    chapterItems: [
      { label: 'AirPods', isNew: true },
      { label: 'AirPods Pro' },
      { label: 'AirPods Max' },
      { label: 'Compare' },
      { label: 'Accessories' },
      { label: 'Apple Music' },
    ],
    heroHeadline: 'AirPods 5',
    heroSubhead: 'Discover the magic of Active Noise Cancellation.',
    heroDark: true,
    products: [
      {
        id: 'airpods-5',
        name: 'AirPods 5',
        badge: 'New',
        tagline: 'Redesigned contour for exceptional all-day comfort and clarity.',
        priceText: '$129 or $21.50/mo. for 6 mo.',
        priceNum: 129,
        swatches: ['#f8fafc'],
        accentBg: '#f1f5f9',
        specs: ['Personalized Spatial Audio', 'Voice Isolation calls', 'USB-C charging case'],
      },
      {
        id: 'airpods-5-anc',
        name: 'AirPods 5 with Active Noise Cancellation',
        badge: 'New',
        tagline: 'Open-ear design meets Active Noise Cancellation and wireless charging.',
        priceText: '$179 or $29.83/mo. for 6 mo.',
        priceNum: 179,
        swatches: ['#f8fafc'],
        accentBg: '#e0f2fe',
        specs: ['Active Noise Cancellation & Transparency', 'Wireless charging case with speaker', 'Up to 22 hrs listening'],
      },
      {
        id: 'airpods-pro-3',
        name: 'AirPods Pro 3',
        tagline: 'The world’s best in-ear Active Noise Cancellation and heart rate sensing.',
        priceText: '$249 or $41.50/mo. for 6 mo.',
        priceNum: 249,
        swatches: ['#f8fafc'],
        accentBg: '#ede9fe',
        specs: ['Up to 3x Active Noise Cancellation', 'In-ear heart rate & Hearing Health', '8 hrs listening on single charge'],
      },
      {
        id: 'airpods-max-2',
        name: 'AirPods Max 2',
        tagline: 'Listening. Remastered in over-ear high-fidelity sound.',
        priceNum: 549,
        priceText: '$549 or $91.50/mo. for 6 mo.',
        swatches: ['#1e293b', '#fef3c7', '#93c5fd', '#d8b4fe', '#fed7aa'],
        accentBg: '#fef3c7',
        specs: ['1.5x ANC vs original AirPods Max', 'Digital Crown precision control', 'Lossless USB-C audio'],
      },
    ],
  },
};

export const STORE_LATEST_CARDS = [
  {
    id: 'st-ip18pro',
    eyebrow: 'NEW',
    title: 'iPhone 18 Pro',
    pricing: 'From $1199 or $49.95/mo. for 24 mo. Lease from $34.99/mo. with Apple Upgrade.',
    priceNum: 1199,
    bg: '#f7d6e0',
    to: '/iphone',
  },
  {
    id: 'st-watch12',
    eyebrow: 'NEW',
    title: 'Apple Watch Series 12',
    pricing: 'From $399 or $33.25/mo. for 12 mo. Lease from $11.99/mo. with Apple Upgrade.',
    priceNum: 399,
    bg: '#bfd7ed',
    to: '/watch',
  },
  {
    id: 'st-mbp-m6',
    eyebrow: 'NEW 14” WITH M6',
    title: 'MacBook Pro',
    pricing: 'From $1999 or $166.58/mo. for 12 mo. Lease from $38.99/mo. with Apple Upgrade.',
    priceNum: 1999,
    bg: '#cfc5f7',
    to: '/mac',
  },
  {
    id: 'st-homeview',
    eyebrow: 'NEW',
    title: 'Apple HomeView',
    pricing: '$299.00 — Designed for life at home.',
    priceNum: 299,
    bg: '#d1fae5',
    to: '/home',
  },
  {
    id: 'st-ipduo',
    eyebrow: 'NEW',
    title: 'iPhone Duo',
    pricing: 'From $1999 or $83.29/mo. for 24 mo. Lease from $57.99/mo. with Apple Upgrade.',
    priceNum: 1999,
    bg: '#f1f5f9',
    to: '/iphone',
  },
];
