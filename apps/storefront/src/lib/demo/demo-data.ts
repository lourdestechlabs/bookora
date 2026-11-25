import type {
  Cart,
  Category,
  LineItem,
  Market,
  PaginatedResponse,
  Product,
  ProductFiltersResponse,
} from "@spree/sdk";

export const DEMO_MARKETS: Market[] = [
  {
    id: "market-us",
    name: "United States",
    currency: "USD",
    default_locale: "en",
    tax_inclusive: false,
    default: true,
    country_isos: ["US"],
    supported_locales: ["en", "es"],
    countries: [
      {
        id: "country-us",
        iso: "US",
        name: "United States",
        iso3: "USA",
        numcode: 840,
        default_locale: "en",
        supported_locales: ["en", "es"],
      },
    ],
  },
  {
    id: "market-eu",
    name: "European Union",
    currency: "EUR",
    default_locale: "en",
    tax_inclusive: true,
    default: false,
    country_isos: ["DE", "FR", "ES"],
    supported_locales: ["en", "de", "fr", "es"],
    countries: [
      {
        id: "country-de",
        iso: "DE",
        name: "Germany",
        iso3: "DEU",
        numcode: 276,
        default_locale: "de",
        supported_locales: ["de", "en"],
      },
      {
        id: "country-fr",
        iso: "FR",
        name: "France",
        iso3: "FRA",
        numcode: 250,
        default_locale: "fr",
        supported_locales: ["fr", "en"],
      },
      {
        id: "country-es",
        iso: "ES",
        name: "Spain",
        iso3: "ESP",
        numcode: 724,
        default_locale: "es",
        supported_locales: ["es", "en"],
      },
    ],
  },
  {
    id: "market-gb",
    name: "United Kingdom",
    currency: "GBP",
    default_locale: "en",
    tax_inclusive: true,
    default: false,
    country_isos: ["GB"],
    supported_locales: ["en"],
    countries: [
      {
        id: "country-gb",
        iso: "GB",
        name: "United Kingdom",
        iso3: "GBR",
        numcode: 826,
        default_locale: "en",
        supported_locales: ["en"],
      },
    ],
  },
] as unknown as Market[];

export const DEMO_CATEGORIES: Category[] = [
  {
    id: "cat-smart-tech",
    name: "Smart Tech & Wearables",
    permalink: "smart-tech",
    description:
      "Cutting-edge wearable hardware and intelligent devices engineered by Lourdes Techlabs.",
    parent_id: null,
    position: 1,
    children: [],
  },
  {
    id: "cat-workspace",
    name: "Workspace & Precision Gear",
    permalink: "workspace",
    description:
      "Ergonomic tools, mechanical gear, and productivity accessories.",
    parent_id: null,
    position: 2,
    children: [],
  },
  {
    id: "cat-audio",
    name: "Studio & Audio",
    permalink: "audio",
    description:
      "High-fidelity acoustics, studio monitors, and wireless ANC headphones.",
    parent_id: null,
    position: 3,
    children: [],
  },
  {
    id: "cat-accessories",
    name: "Tech Accessories & Carry",
    permalink: "accessories",
    description: "Durable travel gear, modular organizers, and premium cables.",
    parent_id: null,
    position: 4,
    children: [],
  },
] as unknown as Category[];

export const DEMO_PRODUCTS: Product[] = [
  {
    id: "prod-vendra-watch",
    name: "Vendra Horizon Pro Smartwatch",
    slug: "vendra-horizon-pro-smartwatch",
    meta_title: "Vendra Horizon Pro Smartwatch | Lourdes Techlabs",
    meta_description:
      "Precision engineered titanium smartwatch with AMOLED edge display and biometric sensors.",
    meta_keywords: "smartwatch, titanium, wearables, vendra, lourdes techlabs",
    variant_count: 1,
    available_on: "2026-01-01T00:00:00Z",
    preorder_ships_at: null,
    purchasable: true,
    preorder: false,
    in_stock: true,
    backorderable: true,
    available: true,
    description:
      "Engineered by Lourdes Techlabs, the Vendra Horizon Pro represents the pinnacle of wearable technology. Aerospace-grade grade 5 titanium chassis, sapphire crystal lens, and a breathtaking 1.4-inch AMOLED display with 2000 nits peak outdoor brightness. Built for executives and athletes alike with multi-band GPS, advanced cardiac telemetry, and 14-day battery life.",
    description_html:
      "<p>Engineered by Lourdes Techlabs, the Vendra Horizon Pro represents the pinnacle of wearable technology. Aerospace-grade grade 5 titanium chassis, sapphire crystal lens, and a breathtaking 1.4-inch AMOLED display with 2000 nits peak outdoor brightness. Built for executives and athletes alike with multi-band GPS, advanced cardiac telemetry, and 14-day battery life.</p>",
    default_variant_id: "var-vendra-watch-1",
    thumbnail_url:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
    tags: ["wearables", "featured", "titanium", "smart-tech"],
    price: {
      id: "price-watch-1",
      amount: "299.00",
      amount_in_cents: 29900,
      currency: "USD",
      display_amount: "$299.00",
      compare_at_amount: "349.00",
      compare_at_amount_in_cents: 34900,
      display_compare_at_amount: "$349.00",
      price_list_id: null,
    },
    original_price: {
      id: "orig-price-watch-1",
      amount: "349.00",
      amount_in_cents: 34900,
      currency: "USD",
      display_amount: "$349.00",
      compare_at_amount: null,
      compare_at_amount_in_cents: null,
      display_compare_at_amount: null,
      price_list_id: null,
    },
    primary_media: {
      id: "media-watch-1",
      product_id: "prod-vendra-watch",
      variant_ids: ["var-vendra-watch-1"],
      position: 1,
      alt: "Vendra Horizon Pro Smartwatch Titanium",
      media_type: "image",
      focal_point_x: null,
      focal_point_y: null,
      external_video_url: null,
      original_url:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&auto=format&fit=crop&q=85",
      mini_url:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&auto=format&fit=crop&q=80",
      small_url:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&fit=crop&q=80",
      medium_url:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
      large_url:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&auto=format&fit=crop&q=80",
      xlarge_url:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600&auto=format&fit=crop&q=85",
      og_image_url:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&auto=format&fit=crop&q=80",
    },
    media: [
      {
        id: "media-watch-1",
        product_id: "prod-vendra-watch",
        variant_ids: ["var-vendra-watch-1"],
        position: 1,
        alt: "Vendra Horizon Pro Smartwatch Titanium",
        media_type: "image",
        focal_point_x: null,
        focal_point_y: null,
        external_video_url: null,
        original_url:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&auto=format&fit=crop&q=85",
        mini_url:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&auto=format&fit=crop&q=80",
        small_url:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&fit=crop&q=80",
        medium_url:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
        large_url:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&auto=format&fit=crop&q=80",
        xlarge_url:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600&auto=format&fit=crop&q=85",
        og_image_url:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&auto=format&fit=crop&q=80",
      },
    ],
    default_variant: {
      id: "var-vendra-watch-1",
      sku: "VND-WTC-TITAN-45",
      purchasable: true,
      in_stock: true,
      backorderable: true,
      price: {
        id: "price-watch-var-1",
        amount: "299.00",
        amount_in_cents: 29900,
        currency: "USD",
        display_amount: "$299.00",
        compare_at_amount: "349.00",
        compare_at_amount_in_cents: 34900,
        display_compare_at_amount: "$349.00",
        price_list_id: null,
      },
      original_price: null,
      option_values: [],
    },
    variants: [],
    categories: [DEMO_CATEGORIES[0]],
  },
  {
    id: "prod-vendra-audio",
    name: "Vendra Studio ANC Wireless Headphones",
    slug: "vendra-studio-anc-wireless-headphones",
    meta_title: "Vendra Studio ANC Wireless Headphones | Lourdes Techlabs",
    meta_description:
      "Audiophile-grade 45mm custom planar drivers with hybrid active noise cancellation.",
    meta_keywords: "headphones, anc, wireless audio, vendra, lourdes techlabs",
    variant_count: 1,
    available_on: "2026-01-01T00:00:00Z",
    preorder_ships_at: null,
    purchasable: true,
    preorder: false,
    in_stock: true,
    backorderable: true,
    available: true,
    description:
      "Immerse yourself in acoustic precision. The Vendra Studio ANC wireless headphones combine beryllium-coated drivers with algorithmic quad-microphone hybrid noise cancellation. Features lossless Bluetooth 5.4, multipoint device pairing, plush memory foam ear cushions, and 40 hours of continuous playback on a single charge.",
    description_html:
      "<p>Immerse yourself in acoustic precision. The Vendra Studio ANC wireless headphones combine beryllium-coated drivers with algorithmic quad-microphone hybrid noise cancellation. Features lossless Bluetooth 5.4, multipoint device pairing, plush memory foam ear cushions, and 40 hours of continuous playback on a single charge.</p>",
    default_variant_id: "var-vendra-audio-1",
    thumbnail_url:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
    tags: ["audio", "featured", "noise-canceling", "studio"],
    price: {
      id: "price-audio-1",
      amount: "249.00",
      amount_in_cents: 24900,
      currency: "USD",
      display_amount: "$249.00",
      compare_at_amount: null,
      compare_at_amount_in_cents: null,
      display_compare_at_amount: null,
      price_list_id: null,
    },
    original_price: null,
    primary_media: {
      id: "media-audio-1",
      product_id: "prod-vendra-audio",
      variant_ids: ["var-vendra-audio-1"],
      position: 1,
      alt: "Vendra Studio ANC Headphones Midnight Black",
      media_type: "image",
      focal_point_x: null,
      focal_point_y: null,
      external_video_url: null,
      original_url:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&auto=format&fit=crop&q=85",
      mini_url:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&auto=format&fit=crop&q=80",
      small_url:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=80",
      medium_url:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
      large_url:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&auto=format&fit=crop&q=80",
      xlarge_url:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1600&auto=format&fit=crop&q=85",
      og_image_url:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&auto=format&fit=crop&q=80",
    },
    media: [
      {
        id: "media-audio-1",
        product_id: "prod-vendra-audio",
        variant_ids: ["var-vendra-audio-1"],
        position: 1,
        alt: "Vendra Studio ANC Headphones Midnight Black",
        media_type: "image",
        focal_point_x: null,
        focal_point_y: null,
        external_video_url: null,
        original_url:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&auto=format&fit=crop&q=85",
        mini_url:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&auto=format&fit=crop&q=80",
        small_url:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=80",
        medium_url:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
        large_url:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&auto=format&fit=crop&q=80",
        xlarge_url:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1600&auto=format&fit=crop&q=85",
        og_image_url:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&auto=format&fit=crop&q=80",
      },
    ],
    default_variant: {
      id: "var-vendra-audio-1",
      sku: "VND-AUD-ANC-PRO",
      purchasable: true,
      in_stock: true,
      backorderable: true,
      price: {
        id: "price-audio-var-1",
        amount: "249.00",
        amount_in_cents: 24900,
        currency: "USD",
        display_amount: "$249.00",
        compare_at_amount: null,
        compare_at_amount_in_cents: null,
        display_compare_at_amount: null,
        price_list_id: null,
      },
      original_price: null,
      option_values: [],
    },
    variants: [],
    categories: [DEMO_CATEGORIES[2]],
  },
  {
    id: "prod-vendra-keyboard",
    name: "Vendra Apex Pro Mechanical Keyboard",
    slug: "vendra-apex-pro-mechanical-keyboard",
    meta_title: "Vendra Apex Pro Mechanical Keyboard | Lourdes Techlabs",
    meta_description:
      "CNC aluminum case, hot-swappable tactile switches, and gasket-mounted acoustics.",
    meta_keywords:
      "keyboard, mechanical, workspace, productivity, lourdes techlabs",
    variant_count: 1,
    available_on: "2026-01-01T00:00:00Z",
    preorder_ships_at: null,
    purchasable: true,
    preorder: false,
    in_stock: true,
    backorderable: true,
    available: true,
    description:
      "Designed for software engineers and power creators, the Vendra Apex Pro keyboard features a solid 6063 CNC milled aluminum frame, triple-stage silicone gasket mount, pre-lubed mechanical linear switches, and seamless tri-mode connectivity (2.4GHz ultra-low latency, Bluetooth 5.3, and USB-C). Fully QMK/VIA programmable.",
    description_html:
      "<p>Designed for software engineers and power creators, the Vendra Apex Pro keyboard features a solid 6063 CNC milled aluminum frame, triple-stage silicone gasket mount, pre-lubed mechanical linear switches, and seamless tri-mode connectivity (2.4GHz ultra-low latency, Bluetooth 5.3, and USB-C). Fully QMK/VIA programmable.</p>",
    default_variant_id: "var-vendra-keyboard-1",
    thumbnail_url:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80",
    tags: ["workspace", "featured", "mechanical", "keyboard"],
    price: {
      id: "price-kb-1",
      amount: "189.00",
      amount_in_cents: 18900,
      currency: "USD",
      display_amount: "$189.00",
      compare_at_amount: "219.00",
      compare_at_amount_in_cents: 21900,
      display_compare_at_amount: "$219.00",
      price_list_id: null,
    },
    original_price: {
      id: "orig-price-kb-1",
      amount: "219.00",
      amount_in_cents: 21900,
      currency: "USD",
      display_amount: "$219.00",
      compare_at_amount: null,
      compare_at_amount_in_cents: null,
      display_compare_at_amount: null,
      price_list_id: null,
    },
    primary_media: {
      id: "media-keyboard-1",
      product_id: "prod-vendra-keyboard",
      variant_ids: ["var-vendra-keyboard-1"],
      position: 1,
      alt: "Vendra Apex Pro Mechanical Keyboard",
      media_type: "image",
      focal_point_x: null,
      focal_point_y: null,
      external_video_url: null,
      original_url:
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1200&auto=format&fit=crop&q=85",
      mini_url:
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=200&auto=format&fit=crop&q=80",
      small_url:
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&auto=format&fit=crop&q=80",
      medium_url:
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80",
      large_url:
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1000&auto=format&fit=crop&q=80",
      xlarge_url:
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1600&auto=format&fit=crop&q=85",
      og_image_url:
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1200&auto=format&fit=crop&q=80",
    },
    media: [
      {
        id: "media-keyboard-1",
        product_id: "prod-vendra-keyboard",
        variant_ids: ["var-vendra-keyboard-1"],
        position: 1,
        alt: "Vendra Apex Pro Mechanical Keyboard",
        media_type: "image",
        focal_point_x: null,
        focal_point_y: null,
        external_video_url: null,
        original_url:
          "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1200&auto=format&fit=crop&q=85",
        mini_url:
          "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=200&auto=format&fit=crop&q=80",
        small_url:
          "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&auto=format&fit=crop&q=80",
        medium_url:
          "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80",
        large_url:
          "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1000&auto=format&fit=crop&q=80",
        xlarge_url:
          "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1600&auto=format&fit=crop&q=85",
        og_image_url:
          "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1200&auto=format&fit=crop&q=80",
      },
    ],
    default_variant: {
      id: "var-vendra-keyboard-1",
      sku: "VND-KB-APEX-RGB",
      purchasable: true,
      in_stock: true,
      backorderable: true,
      price: {
        id: "price-kb-var-1",
        amount: "189.00",
        amount_in_cents: 18900,
        currency: "USD",
        display_amount: "$189.00",
        compare_at_amount: "219.00",
        compare_at_amount_in_cents: 21900,
        display_compare_at_amount: "$219.00",
        price_list_id: null,
      },
      original_price: null,
      option_values: [],
    },
    variants: [],
    categories: [DEMO_CATEGORIES[1]],
  },
  {
    id: "prod-lourdes-dock",
    name: "Lourdes Techlabs Enterprise Thunderbolt 4 Dock",
    slug: "lourdes-techlabs-enterprise-thunderbolt-4-dock",
    meta_title: "Lourdes Techlabs Enterprise Thunderbolt 4 Dock | Vendra",
    meta_description:
      "Enterprise multi-monitor Thunderbolt 4 workstation hub with 100W PD charging.",
    meta_keywords: "thunderbolt, dock, enterprise, workspace, lourdes techlabs",
    variant_count: 1,
    available_on: "2026-01-01T00:00:00Z",
    preorder_ships_at: null,
    purchasable: true,
    preorder: false,
    in_stock: true,
    backorderable: true,
    available: true,
    description:
      "The enterprise workstation anchor. Custom engineered by Lourdes Techlabs to power demanding dual-8K or quad-4K professional developer and designer setups. Delivers 40Gbps bandwidth, 2.5Gbps high-speed Ethernet, SD 4.0 card reader, and 100W intelligent Power Delivery over a single cable.",
    description_html:
      "<p>The enterprise workstation anchor. Custom engineered by Lourdes Techlabs to power demanding dual-8K or quad-4K professional developer and designer setups. Delivers 40Gbps bandwidth, 2.5Gbps high-speed Ethernet, SD 4.0 card reader, and 100W intelligent Power Delivery over a single cable.</p>",
    default_variant_id: "var-lourdes-dock-1",
    thumbnail_url:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80",
    tags: ["workspace", "featured", "thunderbolt", "enterprise"],
    price: {
      id: "price-dock-1",
      amount: "219.00",
      amount_in_cents: 21900,
      currency: "USD",
      display_amount: "$219.00",
      compare_at_amount: null,
      compare_at_amount_in_cents: null,
      display_compare_at_amount: null,
      price_list_id: null,
    },
    original_price: null,
    primary_media: {
      id: "media-dock-1",
      product_id: "prod-lourdes-dock",
      variant_ids: ["var-lourdes-dock-1"],
      position: 1,
      alt: "Lourdes Techlabs Enterprise Thunderbolt 4 Dock",
      media_type: "image",
      focal_point_x: null,
      focal_point_y: null,
      external_video_url: null,
      original_url:
        "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=1200&auto=format&fit=crop&q=85",
      mini_url:
        "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=200&auto=format&fit=crop&q=80",
      small_url:
        "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&auto=format&fit=crop&q=80",
      medium_url:
        "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80",
      large_url:
        "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=1000&auto=format&fit=crop&q=80",
      xlarge_url:
        "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=1600&auto=format&fit=crop&q=85",
      og_image_url:
        "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=1200&auto=format&fit=crop&q=80",
    },
    media: [
      {
        id: "media-dock-1",
        product_id: "prod-lourdes-dock",
        variant_ids: ["var-lourdes-dock-1"],
        position: 1,
        alt: "Lourdes Techlabs Enterprise Thunderbolt 4 Dock",
        media_type: "image",
        focal_point_x: null,
        focal_point_y: null,
        external_video_url: null,
        original_url:
          "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=1200&auto=format&fit=crop&q=85",
        mini_url:
          "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=200&auto=format&fit=crop&q=80",
        small_url:
          "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&auto=format&fit=crop&q=80",
        medium_url:
          "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80",
        large_url:
          "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=1000&auto=format&fit=crop&q=80",
        xlarge_url:
          "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=1600&auto=format&fit=crop&q=85",
        og_image_url:
          "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=1200&auto=format&fit=crop&q=80",
      },
    ],
    default_variant: {
      id: "var-lourdes-dock-1",
      sku: "LTL-TB4-DOC-PRO",
      purchasable: true,
      in_stock: true,
      backorderable: true,
      price: {
        id: "price-dock-var-1",
        amount: "219.00",
        amount_in_cents: 21900,
        currency: "USD",
        display_amount: "$219.00",
        compare_at_amount: null,
        compare_at_amount_in_cents: null,
        display_compare_at_amount: null,
        price_list_id: null,
      },
      original_price: null,
      option_values: [],
    },
    variants: [],
    categories: [DEMO_CATEGORIES[1]],
  },
  {
    id: "prod-vendra-backpack",
    name: "Vendra Minimalist Tech Commuter Backpack",
    slug: "vendra-minimalist-tech-commuter-backpack",
    meta_title: "Vendra Minimalist Tech Commuter Backpack | Lourdes Techlabs",
    meta_description:
      "Weatherproof Cordura ballistic nylon with dedicated 16-inch laptop cocoon.",
    meta_keywords: "backpack, tech commuter, accessories, vendra",
    variant_count: 1,
    available_on: "2026-01-01T00:00:00Z",
    preorder_ships_at: null,
    purchasable: true,
    preorder: false,
    in_stock: true,
    backorderable: true,
    available: true,
    description:
      "Built for urban commuters and globe-trotting tech teams. Crafted from weatherproof 840D ballistic nylon with YKK AquaGuard waterproof zippers. Features an RFID-blocking passport sleeve, dedicated suspended 16-inch workstation compartment, and integrated magnetic key clip.",
    description_html:
      "<p>Built for urban commuters and globe-trotting tech teams. Crafted from weatherproof 840D ballistic nylon with YKK AquaGuard waterproof zippers. Features an RFID-blocking passport sleeve, dedicated suspended 16-inch workstation compartment, and integrated magnetic key clip.</p>",
    default_variant_id: "var-vendra-backpack-1",
    thumbnail_url:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80",
    tags: ["accessories", "featured", "carry", "minimalist"],
    price: {
      id: "price-bp-1",
      amount: "129.00",
      amount_in_cents: 12900,
      currency: "USD",
      display_amount: "$129.00",
      compare_at_amount: "159.00",
      compare_at_amount_in_cents: 15900,
      display_compare_at_amount: "$159.00",
      price_list_id: null,
    },
    original_price: {
      id: "orig-price-bp-1",
      amount: "159.00",
      amount_in_cents: 15900,
      currency: "USD",
      display_amount: "$159.00",
      compare_at_amount: null,
      compare_at_amount_in_cents: null,
      display_compare_at_amount: null,
      price_list_id: null,
    },
    primary_media: {
      id: "media-backpack-1",
      product_id: "prod-vendra-backpack",
      variant_ids: ["var-vendra-backpack-1"],
      position: 1,
      alt: "Vendra Minimalist Tech Commuter Backpack",
      media_type: "image",
      focal_point_x: null,
      focal_point_y: null,
      external_video_url: null,
      original_url:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1200&auto=format&fit=crop&q=85",
      mini_url:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&auto=format&fit=crop&q=80",
      small_url:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&auto=format&fit=crop&q=80",
      medium_url:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80",
      large_url:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1000&auto=format&fit=crop&q=80",
      xlarge_url:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1600&auto=format&fit=crop&q=85",
      og_image_url:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1200&auto=format&fit=crop&q=80",
    },
    media: [
      {
        id: "media-backpack-1",
        product_id: "prod-vendra-backpack",
        variant_ids: ["var-vendra-backpack-1"],
        position: 1,
        alt: "Vendra Minimalist Tech Commuter Backpack",
        media_type: "image",
        focal_point_x: null,
        focal_point_y: null,
        external_video_url: null,
        original_url:
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1200&auto=format&fit=crop&q=85",
        mini_url:
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=200&auto=format&fit=crop&q=80",
        small_url:
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&auto=format&fit=crop&q=80",
        medium_url:
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80",
        large_url:
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1000&auto=format&fit=crop&q=80",
        xlarge_url:
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1600&auto=format&fit=crop&q=85",
        og_image_url:
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1200&auto=format&fit=crop&q=80",
      },
    ],
    default_variant: {
      id: "var-vendra-backpack-1",
      sku: "VND-BP-COMMUTER-BK",
      purchasable: true,
      in_stock: true,
      backorderable: true,
      price: {
        id: "price-bp-var-1",
        amount: "129.00",
        amount_in_cents: 12900,
        currency: "USD",
        display_amount: "$129.00",
        compare_at_amount: "159.00",
        compare_at_amount_in_cents: 15900,
        display_compare_at_amount: "$159.00",
        price_list_id: null,
      },
      original_price: null,
      option_values: [],
    },
    variants: [],
    categories: [DEMO_CATEGORIES[3]],
  },
  {
    id: "prod-lourdes-stand",
    name: "Lourdes Techlabs DevStand Ergonomic Laptop Riser",
    slug: "lourdes-techlabs-devstand-ergonomic-laptop-riser",
    meta_title: "Lourdes Techlabs DevStand Ergonomic Laptop Riser | Vendra",
    meta_description:
      "Precision CNC carved aluminum riser with thermal dissipation channels.",
    meta_keywords: "laptop stand, ergonomic, workspace, lourdes techlabs",
    variant_count: 1,
    available_on: "2026-01-01T00:00:00Z",
    preorder_ships_at: null,
    purchasable: true,
    preorder: false,
    in_stock: true,
    backorderable: true,
    available: true,
    description:
      "Engineered by Lourdes Techlabs to bring screen ergonomics and silent heat dissipation to high-performance workstations. Milled from a single block of sandblasted anodized aluminum, with anti-scratch silicone padding and integrated cable management routing.",
    description_html:
      "<p>Engineered by Lourdes Techlabs to bring screen ergonomics and silent heat dissipation to high-performance workstations. Milled from a single block of sandblasted anodized aluminum, with anti-scratch silicone padding and integrated cable management routing.</p>",
    default_variant_id: "var-lourdes-stand-1",
    thumbnail_url:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80",
    tags: ["workspace", "stand", "ergonomic", "lourdes techlabs"],
    price: {
      id: "price-stand-1",
      amount: "79.00",
      amount_in_cents: 7900,
      currency: "USD",
      display_amount: "$79.00",
      compare_at_amount: null,
      compare_at_amount_in_cents: null,
      display_compare_at_amount: null,
      price_list_id: null,
    },
    original_price: null,
    primary_media: {
      id: "media-stand-1",
      product_id: "prod-lourdes-stand",
      variant_ids: ["var-lourdes-stand-1"],
      position: 1,
      alt: "Lourdes Techlabs DevStand Laptop Riser",
      media_type: "image",
      focal_point_x: null,
      focal_point_y: null,
      external_video_url: null,
      original_url:
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1200&auto=format&fit=crop&q=85",
      mini_url:
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200&auto=format&fit=crop&q=80",
      small_url:
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&auto=format&fit=crop&q=80",
      medium_url:
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&auto=format&fit=crop&q=80",
      large_url:
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1000&auto=format&fit=crop&q=80",
      xlarge_url:
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1600&auto=format&fit=crop&q=85",
      og_image_url:
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1200&auto=format&fit=crop&q=80",
    },
    media: [
      {
        id: "media-stand-1",
        product_id: "prod-lourdes-stand",
        variant_ids: ["var-lourdes-stand-1"],
        position: 1,
        alt: "Lourdes Techlabs DevStand Laptop Riser",
        media_type: "image",
        focal_point_x: null,
        focal_point_y: null,
        external_video_url: null,
        original_url:
          "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1200&auto=format&fit=crop&q=85",
        mini_url:
          "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200&auto=format&fit=crop&q=80",
        small_url:
          "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&auto=format&fit=crop&q=80",
        medium_url:
          "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&auto=format&fit=crop&q=80",
        large_url:
          "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1000&auto=format&fit=crop&q=80",
        xlarge_url:
          "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1600&auto=format&fit=crop&q=85",
        og_image_url:
          "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1200&auto=format&fit=crop&q=80",
      },
    ],
    default_variant: {
      id: "var-lourdes-stand-1",
      sku: "LTL-DEVSTAND-SILVER",
      purchasable: true,
      in_stock: true,
      backorderable: true,
      price: {
        id: "price-stand-var-1",
        amount: "79.00",
        amount_in_cents: 7900,
        currency: "USD",
        display_amount: "$79.00",
        compare_at_amount: null,
        compare_at_amount_in_cents: null,
        display_compare_at_amount: null,
        price_list_id: null,
      },
      original_price: null,
      option_values: [],
    },
    variants: [],
    categories: [DEMO_CATEGORIES[1]],
  },
] as unknown as Product[];

type AdditionalProduct = {
  id: string;
  name: string;
  slug: string;
  sku: string;
  image: string;
  price: number;
  compareAt?: number;
  category: number;
  description: string;
  tags: string[];
};

function createAdditionalProduct(input: AdditionalProduct): Product {
  const template = DEMO_PRODUCTS[0];
  const variantId = `var-${input.slug}-1`;
  const priceAmount = input.price.toFixed(2);
  const compareAmount = input.compareAt?.toFixed(2) ?? null;
  const imageUrl = (width: number) =>
    `https://images.unsplash.com/${input.image}?w=${width}&auto=format&fit=crop&q=85`;
  const price = {
    id: `price-${input.slug}-1`,
    amount: priceAmount,
    amount_in_cents: Math.round(input.price * 100),
    currency: "USD",
    display_amount: `$${priceAmount}`,
    compare_at_amount: compareAmount,
    compare_at_amount_in_cents: input.compareAt
      ? Math.round(input.compareAt * 100)
      : null,
    display_compare_at_amount: compareAmount ? `$${compareAmount}` : null,
    price_list_id: null,
  };
  const media = {
    id: `media-${input.slug}-1`,
    product_id: input.id,
    variant_ids: [variantId],
    position: 1,
    alt: input.name,
    media_type: "image",
    focal_point_x: null,
    focal_point_y: null,
    external_video_url: null,
    original_url: imageUrl(1200),
    mini_url: imageUrl(200),
    small_url: imageUrl(400),
    medium_url: imageUrl(600),
    large_url: imageUrl(1000),
    xlarge_url: imageUrl(1600),
    og_image_url: imageUrl(1200),
  };
  const variant = {
    ...template.default_variant,
    id: variantId,
    sku: input.sku,
    price,
    original_price: null,
  };

  return {
    ...template,
    id: input.id,
    name: input.name,
    slug: input.slug,
    meta_title: `${input.name} | Lourdes Techlabs`,
    meta_description: input.description.slice(0, 155),
    meta_keywords: `${input.tags.join(", ")}, vendra, lourdes techlabs`,
    description: input.description,
    description_html: `<p>${input.description}</p>`,
    default_variant_id: variantId,
    thumbnail_url: imageUrl(800),
    tags: [...input.tags, "featured", "vendra"],
    price,
    original_price: null,
    primary_media: media,
    media: [media],
    default_variant: variant,
    variants: [variant],
    categories: [DEMO_CATEGORIES[input.category]],
  } as unknown as Product;
}

const additionalProducts = [
  createAdditionalProduct({
    id: "prod-vendra-arc-earbuds",
    name: "Vendra Arc True Wireless Earbuds",
    slug: "vendra-arc-true-wireless-earbuds",
    sku: "VEN-ARC-EARBUDS-BLK",
    image: "photo-1606220945770-b5b6c2c55bf1",
    price: 149,
    compareAt: 179,
    category: 2,
    description:
      "Premium true wireless earbuds with adaptive noise cancellation, detailed balanced audio, clear call microphones, and a pocket-sized wireless charging case. Designed for focused listening from the commute to the studio.",
    tags: ["audio", "earbuds", "wireless", "noise-cancelling"],
  }),
  createAdditionalProduct({
    id: "prod-vendra-nova-camera",
    name: "Vendra Nova Mirrorless Camera Kit",
    slug: "vendra-nova-mirrorless-camera-kit",
    sku: "VEN-NOVA-CAM-KIT",
    image: "photo-1516035069371-29a1b244cc32",
    price: 899,
    compareAt: 999,
    category: 0,
    description:
      "A refined mirrorless camera kit for creators who want dependable everyday performance. Enjoy crisp high-resolution stills, responsive autofocus, 4K video capture, and intuitive controls in a compact travel-ready body.",
    tags: ["camera", "photography", "creator", "4k-video"],
  }),
  createAdditionalProduct({
    id: "prod-vendra-pulse-speaker",
    name: "Vendra Pulse Portable Bluetooth Speaker",
    slug: "vendra-pulse-portable-bluetooth-speaker",
    sku: "VEN-PULSE-SPEAKER-GRY",
    image: "photo-1608043152269-423dbba4e7e1",
    price: 229,
    compareAt: 279,
    category: 2,
    description:
      "Room-filling sound in a durable, portable design. The Vendra Pulse pairs rich low tones with clear vocals, simple wireless pairing, and a long-lasting battery for home listening and weekends away.",
    tags: ["audio", "speaker", "portable", "bluetooth"],
  }),
  createAdditionalProduct({
    id: "prod-vendra-halo-desk-lamp",
    name: "Vendra Halo Smart Desk Lamp",
    slug: "vendra-halo-smart-desk-lamp",
    sku: "VEN-HALO-LAMP-WHT",
    image: "photo-1507473885765-e6ed057f782c",
    price: 119,
    compareAt: 139,
    category: 1,
    description:
      "A clean, adjustable desk light with smooth brightness control and warm-to-cool illumination. Its compact footprint and considered finish make it an easy upgrade for focused work, reading, and late-night study.",
    tags: ["workspace", "lighting", "desk", "smart-home"],
  }),
];

DEMO_PRODUCTS.splice(2, 0, ...additionalProducts);

export function getDemoProductsResponse(
  params?: Record<string, unknown>,
): PaginatedResponse<Product> {
  let list = [...DEMO_PRODUCTS];

  if (params?.in_category) {
    list = list.filter((p) =>
      p.categories?.some(
        (c) =>
          c.id === params.in_category || c.permalink === params.in_category,
      ),
    );
  }

  return {
    data: list,
    meta: {
      page: 1,
      limit: 12,
      count: list.length,
      pages: 1,
      from: 1,
      to: list.length,
      in: list.length,
      previous: null,
      next: null,
    },
  };
}

export function getDemoProduct(slugOrId: string): Product | undefined {
  return DEMO_PRODUCTS.find((p) => p.slug === slugOrId || p.id === slugOrId);
}

export function getDemoProductFiltersResponse(): ProductFiltersResponse {
  return {
    filters: [
      {
        id: "category",
        name: "Category",
        param: "category_id",
        type: "category",
        options: DEMO_CATEGORIES.map((c) => ({
          id: c.id,
          name: c.name,
          value: c.id,
          count: DEMO_PRODUCTS.filter((p) =>
            p.categories?.some((cat) => cat.id === c.id),
          ).length,
        })),
      },
      {
        id: "price",
        name: "Price",
        param: "price",
        type: "price",
        min: 79,
        max: 299,
      },
    ],
    sort_options: [
      { name: "Featured", value: "-created_at" },
      { name: "Price: Low to High", value: "price" },
      { name: "Price: High to Low", value: "-price" },
    ],
    default_sort: "-created_at",
    total_count: DEMO_PRODUCTS.length,
  } as unknown as ProductFiltersResponse;
}

export function createDemoCart(items: LineItem[] = []): Cart {
  let totalNum = 0;
  let totalQty = 0;

  for (const item of items) {
    const p = Number.parseFloat(item.price || "0");
    totalNum += p * item.quantity;
    totalQty += item.quantity;
  }

  const formattedTotal = `$${totalNum.toFixed(2)}`;

  return {
    id: "vendra-demo-cart-id",
    market_id: "market-us",
    channel_id: "dtc",
    number: "VND-DEMO-9001",
    token: "demo-token-12345",
    email: null,
    customer_note: null,
    currency: "USD",
    locale: "en",
    total_quantity: totalQty,
    warnings: [],
    item_total: totalNum.toFixed(2),
    display_item_total: formattedTotal,
    adjustment_total: "0.00",
    display_adjustment_total: "$0.00",
    discount_total: "0.00",
    display_discount_total: "$0.00",
    tax_total: "0.00",
    display_tax_total: "$0.00",
    included_tax_total: "0.00",
    display_included_tax_total: "$0.00",
    additional_tax_total: "0.00",
    display_additional_tax_total: "$0.00",
    total: totalNum.toFixed(2),
    display_total: formattedTotal,
    gift_card_total: "0.00",
    display_gift_card_total: "$0.00",
    amount_due: totalNum.toFixed(2),
    display_amount_due: formattedTotal,
    delivery_total: "0.00",
    display_delivery_total: "$0.00",
    store_credit_total: "0.00",
    display_store_credit_total: "$0.00",
    covered_by_store_credit: false,
    current_step: "address",
    completed_steps: [],
    requirements: [],
    shipping_eq_billing_address: true,
    discounts: [],
    items,
    fulfillments: [],
    payments: [],
    billing_address: null,
    shipping_address: null,
    payment_methods: [],
    gift_card: null,
    market: DEMO_MARKETS[0],
  } as unknown as Cart;
}

export function parseDemoCartCookie(cookieVal?: string): Cart | null {
  if (!cookieVal) return null;
  try {
    const rawItems = JSON.parse(cookieVal);
    if (!Array.isArray(rawItems) || rawItems.length === 0) return null;
    return createDemoCart(rawItems);
  } catch {
    return null;
  }
}

export function addDemoCartItem(
  variantId: string,
  quantity: number,
  currentCookie?: string,
) {
  let items: LineItem[] = [];
  if (currentCookie) {
    try {
      items = JSON.parse(currentCookie);
    } catch {
      items = [];
    }
  }

  const product =
    DEMO_PRODUCTS.find(
      (p) =>
        p.default_variant_id === variantId ||
        p.id === variantId ||
        p.variants?.some((v) => v.id === variantId),
    ) || DEMO_PRODUCTS[0];

  const priceStr = product.price.amount || "0.00";
  const existingIdx = items.findIndex(
    (item) => item.variant_id === variantId || item.id === `item-${product.id}`,
  );

  if (existingIdx >= 0) {
    items[existingIdx].quantity += quantity;
    const itemTotal = (
      Number.parseFloat(priceStr) * items[existingIdx].quantity
    ).toFixed(2);
    items[existingIdx].total = itemTotal;
    items[existingIdx].display_total = `$${itemTotal}`;
  } else {
    const itemTotal = (Number.parseFloat(priceStr) * quantity).toFixed(2);
    items.push({
      id: `item-${product.id}`,
      variant_id: variantId,
      preorder: false,
      preorder_ships_at: null,
      quantity,
      currency: "USD",
      name: product.name,
      slug: product.slug,
      options_text: "",
      price: priceStr,
      display_price: `$${priceStr}`,
      total: itemTotal,
      display_total: `$${itemTotal}`,
      adjustment_total: "0.00",
      display_adjustment_total: "$0.00",
      additional_tax_total: "0.00",
      display_additional_tax_total: "$0.00",
      included_tax_total: "0.00",
      display_included_tax_total: "$0.00",
      discount_total: "0.00",
      display_discount_total: "$0.00",
      pre_tax_amount: priceStr,
      display_pre_tax_amount: `$${priceStr}`,
      discounted_amount: priceStr,
      display_discounted_amount: `$${priceStr}`,
      display_compare_at_amount: null,
      compare_at_amount: null,
      thumbnail_url: product.thumbnail_url,
      option_values: [],
      digital_links: [],
    });
  }

  const cookieVal = JSON.stringify(items);
  const cart = createDemoCart(items);
  return { cart, cookieVal };
}

export function updateDemoCartItem(
  lineItemId: string,
  quantity: number,
  currentCookie?: string,
) {
  let items: LineItem[] = [];
  if (currentCookie) {
    try {
      items = JSON.parse(currentCookie);
    } catch {
      items = [];
    }
  }

  if (quantity <= 0) {
    items = items.filter((i) => i.id !== lineItemId);
  } else {
    const idx = items.findIndex((i) => i.id === lineItemId);
    if (idx >= 0) {
      items[idx].quantity = quantity;
      const p = Number.parseFloat(items[idx].price || "0");
      const total = (p * quantity).toFixed(2);
      items[idx].total = total;
      items[idx].display_total = `$${total}`;
    }
  }

  const cookieVal = JSON.stringify(items);
  const cart = createDemoCart(items);
  return { cart, cookieVal };
}

export function removeDemoCartItem(lineItemId: string, currentCookie?: string) {
  return updateDemoCartItem(lineItemId, 0, currentCookie);
}
