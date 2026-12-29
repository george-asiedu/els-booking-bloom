import { whatsappLink } from "@/lib/whatsapp";
import { Calendar, ShoppingBag, Smartphone, Gift, Star } from "lucide-react";
import { PLATFORM } from "@/config/platform";
import nails1 from "@/assets/gallery/nails-1.jpg";
import nails2 from "@/assets/gallery/nails-2.jpg";
import lashes1 from "@/assets/gallery/lashes-1.jpg";
import lashes2 from "@/assets/gallery/lashes-2.jpg";
import siteEls from "@/assets/landing/site-els.webp";
import siteTrendlux from "@/assets/landing/site-trendlux.webp";
import { formatGHS } from "@/lib/currency";

export const GHS = formatGHS;

// ---- Sample studios for the multi-tenant showcase (presentational only) ----
export interface DemoStudio {
  key: string;
  name: string;
  slug: string;
  accent: string; // raw HSL channels, e.g. "341 53% 50%"
  tags: string[];
  featured: { name: string; price: number; duration: string };
  gallery: string[];
  site: string; // capture of the homepage, one template per studio
}

export const STUDIOS: DemoStudio[] = [
  {
    key: "els",
    site: siteEls,
    name: "Zuri Salon",
    slug: "zuri-salon",
    accent: "341 53% 50%",
    tags: ["Nails", "Lashes", "Braids", "Facials"],
    featured: { name: "Gel Extensions", price: 180, duration: "60 min" },
    gallery: [nails1, lashes1, nails2],
  },
  {
    key: "trendlux",
    site: siteTrendlux,
    name: "Zuri Store",
    slug: "zuri-store",
    accent: "18 58% 52%",
    tags: ["Clothing", "Watches", "Perfumes", "Accessories"],
    featured: { name: "Outbound Top-Handle Bag", price: 690, duration: "In stock" },
    gallery: [lashes1, lashes2, nails1],
  },
];

export const FEATURES = [
  {
    icon: Calendar,
    title: "Bookings",
    text: "Clients only see times you're actually free, pay a deposit if you ask for one, and get a reminder the day before.",
  },
  {
    icon: Smartphone,
    title: "Payments",
    text: "Clients pay by Mobile Money or card. The money goes straight to your own account.",
  },
  {
    icon: ShoppingBag,
    title: "Shop",
    text: "Sell the products you use. Clients can add them to a booking and collect them at their appointment.",
  },
  {
    icon: Gift,
    title: "Loyalty points",
    text: "Clients earn points each visit and spend them on a later booking. Referrals earn points too.",
  },
  {
    icon: Star,
    title: "Reviews",
    text: "Clients review you after their appointment. You choose which reviews appear on your page.",
  },
];

export const JOURNEY = [
  { n: "1", title: "They find you", text: "From your link on Instagram, WhatsApp or Google, they land on your own page." },
  { n: "2", title: "They book", text: "They choose a service and a free time. Nothing to download, no account needed to look." },
  { n: "3", title: "They pay", text: "A deposit or the full amount, by Mobile Money or card, and get a receipt by email." },
  { n: "4", title: "They come back", text: "A reminder before the visit, points after it, and a quick review if they're happy." },
];

// The company's services (its registered business activities).
export const SERVICES = [
  { icon: "code", title: "Software and SaaS development", text: "Custom software and subscription (SaaS) applications, from idea and design to launch and support." },
  { icon: "web", title: "Website development", text: "Fast, mobile-friendly business websites, from a simple presence to full web applications." },
  { icon: "mobile", title: "Mobile app development", text: "Apps for Android and iPhone that put your service or shop in your customers' hands." },
  { icon: "consulting", title: "IT consultancy", text: "Practical advice on which tools and systems fit your business, and how to adopt them." },
  { icon: "ecommerce", title: "E-commerce solutions", text: "Online shops with catalogue, cart, checkout and Mobile Money and card payments, like Zuri Stores." },
  { icon: "systems", title: "Business management systems", text: "Booking, customers, staff, stock and reports in one system, like Zuri Studios." },
  { icon: "integration", title: "Systems integration", text: "Connecting the tools you already use, such as payments, messaging and accounting, so they work together." },
] as const;

export const FAQ = [
  {
    q: "What does Zuri Infinity Digital Services do?",
    a: "We are a registered Ghanaian technology company. We build software and SaaS applications, websites and mobile apps, e-commerce solutions and business management systems, and we offer IT consultancy and systems integration. Zuri Studios and Zuri Stores are our own products. To discuss a project for your business, use the Contact page.",
  },
  {
    q: "Do I need any technical skills?",
    a: "None. You add your services, colours and logo from a simple dashboard, and your booking site is ready the same day.",
  },
  {
    q: "How do I get paid?",
    a: "Connect your Mobile Money or bank account and customer payments settle straight to you. Take deposits or full payment at booking.",
  },
  {
    q: "What's the difference between Standard and Premium?",
    a: "Both include bookings, payments, loyalty and your branded site. Premium adds an online shop to sell products and add them during booking.",
  },
  {
    q: "Can I cancel or change my plan?",
    a: "Yes. Upgrade, downgrade or switch between monthly and yearly from your dashboard at any time, or cancel.",
  },
  {
    q: "When do I receive the money from my customers?",
    a: "Customers pay through Paystack by Mobile Money or card, and the money settles to the account you connected, on Paystack's settlement schedule. Zuri does not hold your customers' money.",
  },
  {
    q: "What is Zuri Stores?",
    a: "Zuri Stores is an online shop on its own, for anyone who sells products: a catalogue, cart, checkout and order tracking, with payments paid to your account. Zuri Studios is the booking version, for businesses that take appointments.",
  },
  {
    q: "How do cancellations and refunds work?",
    a: "You can stop using Zuri any time, and plans do not renew by themselves. Fees already paid are not refunded, except when Zuri cannot deliver what you paid for. Customers' bookings and orders are refunded by the business they bought from. The full rules are in our Refund Policy.",
  },
  {
    q: "Who is behind Zuri?",
    a: "Zuri Studios and Zuri Stores are run by Zuri Infinity Digital Services, a company registered in Ghana. You can reach us on the Contact page.",
  },
  {
    q: "Can I use my own domain?",
    a: "Yes. Point your own web address to your studio with a quick DNS verification.",
  },
];

// Root-relative, so they also work from other platform pages (Discover).
export const NAV_LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/#features", label: "Features" },
  { href: "/#how", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#marketplace", label: "Marketplace" },
];

// How a prospective studio gets in touch: WhatsApp when configured, else email.
// Functions, not constants, because PLATFORM is filled from the API at
// startup and can change between visits.
export const isWhatsapp = () => Boolean(whatsappLink(PLATFORM.whatsapp));
export const contactHref = () =>
  whatsappLink(PLATFORM.whatsapp, `Hi ${PLATFORM.name}, I'd like to set up my studio.`) ??
  `mailto:${PLATFORM.email}?subject=${encodeURIComponent(`Setting up my studio on ${PLATFORM.name}`)}`;
