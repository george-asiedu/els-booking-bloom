// Platform-level details (the "Zuri" platform, distinct from any individual
// studio): its name, contact details and plan prices.
//
// The super admin edits these in the platform console (Settings, Billing).
// main.tsx calls loadPlatformConfig() before the first render, which fills
// PLATFORM and PLANS in place, so every page reads live values without
// fetching anything itself. The values below are only the fallback for a
// field the super admin hasn't set, or when the API can't be reached.
// Only the API URL and root domain still come from the build environment.

const env = import.meta.env as Record<string, string | undefined>;

export const SITE_DEFAULTS = {
  name: "Zuri",
  // Short line above the hero headline: who the product is for. Deliberately
  // not a list of trades, so no beauty business reads itself as left out.
  heroBadge: "Made for businesses across Ghana",
  // Digits with country code: what a wa.me link needs.
  whatsapp: "233203631199",
  email: "zuristudios53@gmail.com",
  // For calls (digits with country code), shown as 0544 738 983.
  phone: "233544738983",
  // A live studio to showcase from the landing page.
  demoSlug: "zuri-salon",
};

/**
 * Who is behind Zuri, for the Terms, Privacy Policy and Refund Policy. Change
 * it here and every legal page follows.
 */
export const LEGAL = {
  updated: "28 December 2026",
  // The registered company, and the products it runs.
  company: "Zuri Infinity Digital Services",
  registrationNumber: "BN796401226",
  operator:
    "Zuri Infinity Digital Services (Business Registration No. BN796401226), the registered company behind Zuri Studios and Zuri Stores",
  address: "Kasoa, Ofaakor, Central Region, Ghana",
  phoneDisplay: "0544 738 983",
  whatsappDisplay: "0203 631 199",
  // The Data Protection Commission registration number. Leave empty until
  // Zuri has one; the Privacy Policy only mentions it once it is set.
  dpcRegistrationNumber: "",
};

export const PLATFORM = {
  ...SITE_DEFAULTS,
  description:
    "Zuri gives studios and shops their own website: customers book a free time or order online, pay by Mobile Money or card, and earn loyalty points.",
  // Platform root domain (studios live at <slug>.<rootDomain> in production).
  // Normalised to a bare host: strips any scheme, path, port and stray dots so a
  // misconfigured value (e.g. an API URL) can't produce a broken storefront URL.
  rootDomain: normalizeDomain(env.VITE_ROOT_DOMAIN),
};

function normalizeDomain(v: string | undefined): string {
  return (v || "")
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "") // drop scheme
    .replace(/[/?#].*$/, "") // drop path/query/hash
    .replace(/:\d+$/, "") // drop port
    .replace(/^\.+|\.+$/g, ""); // drop leading/trailing dots
}

// URL to a studio's storefront: its real subdomain in production, or the local
// /s/<slug> preview in dev. Opened in a new tab so the landing page is kept.
export const studioUrl = (slug: string) =>
  PLATFORM.rootDomain
    ? // The port only appears locally (els.localhost:8080); production has none.
      `${window.location.protocol}//${slug}.${PLATFORM.rootDomain}${window.location.port ? `:${window.location.port}` : ""}`
    : `/s/${slug}`;

// A yearly plan is priced at 12 months minus this many. The server derives
// yearly prices the same way (YEARLY_MONTHS_CHARGED in ELS-Server
// platformService), so the "save 2 months" label is always true.
export const YEARLY_FREE_MONTHS = 2;

export type PlanId = "STANDARD" | "PREMIUM" | "STOREFRONT";

// Two products: Zuri Studios (booking, with an optional shop on Premium) and
// Zuri Stores (a shop on its own, for any seller).
export type Product = "studio" | "storefront";

export interface PlanDef {
  id: PlanId;
  product: Product;
  name: string;
  blurb: string;
  monthly: number; // GHS
  yearly: number; // GHS
  featured?: boolean;
  features: string[];
}

const STANDARD_FEATURES = [
  "Online bookings & scheduling",
  "Your own website and web address",
  "Accept booking payments (Mobile Money & card)",
  "Loyalty points & referrals",
  "Reviews & photo/video gallery",
  "Manage your staff",
  "A banner for offers and promotions",
  "{storageStandard} of storage for photos and videos",
  "{storageExtra}",
  "Free listing on the Zuri marketplace",
];

export const PLANS: PlanDef[] = [
  {
    id: "STANDARD",
    product: "studio",
    name: "Standard",
    blurb: "Everything you need to take bookings and get paid.",
    monthly: 200,
    yearly: 2000,
    features: STANDARD_FEATURES,
  },
  {
    id: "PREMIUM",
    product: "studio",
    name: "Premium",
    blurb: "Standard, plus an online shop to sell your products.",
    monthly: 300,
    yearly: 3000,
    featured: true,
    features: [
      "Everything in Standard",
      "An online shop with cart and checkout",
      "Sell products during booking",
      "Payments settled straight to your account",
      "Business insights: what to act on, not just charts",
      "{storagePremium} of storage for photos and videos",
      "{storageExtra}",
      "Free listing on the Zuri marketplace",
    ],
  },
  {
    id: "STOREFRONT",
    product: "storefront",
    name: "Storefront",
    blurb: "An online shop of your own, for anything you sell.",
    monthly: 250,
    yearly: 2500,
    features: [
      "Your own shop website and web address",
      "A shop design made for what you sell",
      "Cart, checkout and order tracking",
      "Mobile Money & card payments, paid to your account",
      "Customer accounts, loyalty points & referrals",
      "Promotions and discount banners",
      "Business insights: what to act on, not just charts",
      "Free listing on the Zuri marketplace",
    ],
  },
];

// ---- Storage wording (kept in step with the super admin's storage plans) ----

export interface StorageSettings {
  standardMb: number;
  premiumMb: number;
  blockMb: number;
  blockPrice: number;
}

/** 500 -> "500 MB", 1024 -> "1 GB", 1536 -> "1.5 GB". */
export const formatStorage = (mb: number): string => {
  if (mb >= 1024) {
    const gb = Math.round((mb / 1024) * 10) / 10;
    return `${gb} GB`;
  }
  return `${mb} MB`;
};

const DEFAULT_STORAGE: StorageSettings = { standardMb: 500, premiumMb: 1024, blockMb: 500, blockPrice: 5 };

// The plan lines with their {placeholders}, so they can be filled again when
// the super admin changes the storage plans.
const FEATURE_TEMPLATES = new Map(PLANS.map((p) => [p.id, [...p.features]]));

const applyStorage = (st: StorageSettings) => {
  const price = Number.isInteger(st.blockPrice) ? String(st.blockPrice) : st.blockPrice.toFixed(2);
  const fill = (line: string) =>
    line
      .replace("{storageStandard}", formatStorage(st.standardMb))
      .replace("{storagePremium}", formatStorage(st.premiumMb))
      .replace("{storageExtra}", `Need more? Add ${formatStorage(st.blockMb)} for GHS ${price} a month`);
  for (const plan of PLANS) {
    const template = FEATURE_TEMPLATES.get(plan.id);
    if (template) plan.features = template.map(fill);
  }
};
applyStorage(DEFAULT_STORAGE);

export const STUDIO_PLANS = PLANS.filter((p) => p.product === "studio");
export const STOREFRONT_PLANS = PLANS.filter((p) => p.product === "storefront");
export const productOf = (id: PlanId): Product => (id === "STOREFRONT" ? "storefront" : "studio");

export const planPrice = (plan: PlanDef, cadence: "MONTHLY" | "YEARLY") =>
  cadence === "YEARLY" ? plan.yearly : plan.monthly;

// ---- Live values from the API ---------------------------------------------

// GET /platform/public-config. Site fields are null when the super admin
// hasn't set them; prices are always the effective (charged) prices.
export interface PublicPlatformConfig {
  site: {
    siteName: string | null;
    siteHeroBadge: string | null;
    supportEmail: string | null;
    supportWhatsapp: string | null;
    demoStudioSlug: string | null;
  };
  billing: {
    priceStandardMonthly: number;
    priceStandardYearly: number;
    pricePremiumMonthly: number;
    pricePremiumYearly: number;
    priceStorefrontMonthly?: number;
    priceStorefrontYearly?: number;
  };
  // What each plan includes and what an extra block costs (optional: an older API leaves it out).
  storage?: StorageSettings;
}

const CACHE_KEY = "zuri_platform_config";

const applyPlatformConfig = (cfg: PublicPlatformConfig) => {
  PLATFORM.name = cfg.site.siteName || SITE_DEFAULTS.name;
  PLATFORM.heroBadge = cfg.site.siteHeroBadge || SITE_DEFAULTS.heroBadge;
  PLATFORM.email = cfg.site.supportEmail || SITE_DEFAULTS.email;
  PLATFORM.whatsapp = cfg.site.supportWhatsapp || SITE_DEFAULTS.whatsapp;
  PLATFORM.demoSlug = cfg.site.demoStudioSlug || SITE_DEFAULTS.demoSlug;
  applyStorage(cfg.storage ?? DEFAULT_STORAGE);
  for (const plan of PLANS) {
    const b = cfg.billing;
    if (plan.id === "STOREFRONT") {
      plan.monthly = b.priceStorefrontMonthly ?? plan.monthly;
      plan.yearly = b.priceStorefrontYearly ?? plan.yearly;
    } else {
      plan.monthly = plan.id === "PREMIUM" ? b.pricePremiumMonthly : b.priceStandardMonthly;
      plan.yearly = plan.id === "PREMIUM" ? b.pricePremiumYearly : b.priceStandardYearly;
    }
  }
};

/**
 * Fill PLATFORM and PLANS before the app renders. The last values seen are
 * applied straight away (so a repeat visit is instant), then fresh ones are
 * fetched; a slow or failed request leaves whatever is already applied rather
 * than holding the page up for more than `timeoutMs`.
 */
export const loadPlatformConfig = async (
  fetchConfig: () => Promise<PublicPlatformConfig>,
  timeoutMs = 2500,
): Promise<void> => {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) applyPlatformConfig(JSON.parse(cached) as PublicPlatformConfig);
  } catch {
    // Unreadable cache: carry on with the defaults.
  }
  try {
    const fresh = await Promise.race([
      fetchConfig(),
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), timeoutMs)),
    ]);
    applyPlatformConfig(fresh);
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(fresh));
    } catch {
      // Storage full or blocked: next visit just fetches again.
    }
  } catch {
    // Offline or slow API: keep the cached or default values.
  }
};

/** "Standard", "Premium" or "Storefront". */
export const planLabel = (id: string | null | undefined) =>
  id === "PREMIUM" ? "Premium" : id === "STOREFRONT" ? "Storefront" : "Standard";
