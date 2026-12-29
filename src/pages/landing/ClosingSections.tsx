import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Gift, GraduationCap, Mail, Users, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/BrandLogo";
import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import { PLATFORM, LEGAL, PLANS, planPrice, YEARLY_FREE_MONTHS } from "@/config/platform";
import { cn } from "@/lib/utils";
import { GHS, FAQ, isWhatsapp, contactHref } from "./content";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { whatsappLink } from "@/lib/whatsapp";
import { FooterCol } from "./Visuals";
import { hasNoSetupFee, subscriptionSetup, useOnboardingConfig } from "@/lib/setupFee";

/** Free online training for every new business; in-person for a fee. */
const TEACH = [
  {
    icon: GraduationCap,
    title: "Learn at your own pace",
    text: "Short guides inside your dashboard, in the order you need them. Each step is checked against your account, so you know it is really done.",
    tag: "Free",
  },
  {
    icon: Video,
    title: "Join a live session",
    text: "Bring your questions to a live online session and follow along with other business owners.",
    tag: "Free",
  },
  {
    icon: Users,
    title: "Have us beside you",
    text: "Prefer a person? We come to your business and set it up with you. We confirm the fee before anything is booked.",
    tag: "Fee on request",
  },
];

export const TrainingSection = () => (
  <section id="training" className="relative overflow-hidden bg-band py-16 text-band-foreground md:py-24">
    <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl" aria-hidden />
    <div className="container relative mx-auto px-4">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Free training</p>
        <h2 className="mt-3 text-balance font-serif text-3xl font-semibold md:text-5xl">We&apos;ll teach you. It&apos;s free.</h2>
        <p className="mt-4 text-band-foreground/70">
          You do not need to be good with technology. Every new business gets training that gets you running it yourself, usually within a day.
        </p>
      </div>
      <ol className="relative mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">
        {TEACH.map((t, i) => (
          <li key={t.title} className="relative rounded-2xl border border-band-foreground/15 bg-band-foreground/5 p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <t.icon className="h-5 w-5" aria-hidden />
              </span>
              <span className="text-xs font-semibold tabular-nums text-band-foreground/40">0{i + 1}</span>
            </div>
            <h3 className="mt-5 font-serif text-xl font-semibold">{t.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-band-foreground/70">{t.text}</p>
            <span className={cn("mt-4 inline-block rounded-full px-3 py-1 text-xs font-semibold", t.tag === "Free" ? "bg-primary/20 text-primary" : "bg-band-foreground/10 text-band-foreground/80")}>
              {t.tag}
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-9 text-center">
        <Button size="lg" className="rounded-full px-8" asChild>
          <Link to="/onboarding">Set up your website</Link>
        </Button>
      </div>
    </div>
  </section>
);

export const PricingSection = () => {
  const [cadence, setCadence] = useState<"MONTHLY" | "YEARLY">("MONTHLY");
  const { data: billing } = useOnboardingConfig();
  const anySetup =
    subscriptionSetup(billing, "STANDARD", cadence) ?? subscriptionSetup(billing, "PREMIUM", cadence);

  return (
    <>
      {/* ------------------------------------------------------------ Pricing */}
      <section id="pricing" className="bg-secondary py-12 md:py-28">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <div>
              <h2 className="font-serif text-3xl font-semibold md:text-5xl">
                Simple plans, paid monthly or yearly.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Zuri Studios (Standard and Premium) is for businesses with bookings, and
                Premium adds an online shop. Zuri Stores is a shop on its own, for
                anything you sell.{" "}
                {anySetup
                  ? `A one-time ${GHS(anySetup.fee)} setup fee is added to your first payment. After that it's just the plan price. Cancel at any time.`
                  : hasNoSetupFee(billing)
                    ? "There's no setup fee and you can cancel at any time."
                    : "You can cancel at any time."}
              </p>
              {(billing?.newStudioDiscountPercent ?? 0) > 0 && (
                <p className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-2 text-sm font-semibold">
                  <Gift className="h-4 w-4 text-primary" aria-hidden />
                  Welcome offer: {billing?.newStudioDiscountPercent}% off your plan for your first {billing?.newStudioDiscountMonths} months
                </p>
              )}
            </div>
            <div className="mt-6 inline-flex rounded-full border border-border bg-card p-1">
              {(["MONTHLY", "YEARLY"] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setCadence(c)}
                  className={cn(
                    "rounded-full px-5 py-1.5 text-sm font-medium transition-colors",
                    cadence === c
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {c === "MONTHLY" ? "Monthly" : "Yearly"}
                  {c === "YEARLY" && (
                    <span className="ml-1 text-xs opacity-80">
                      save {YEARLY_FREE_MONTHS} months
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PLANS.map((plan) => (
              <div
                key={plan.id}
                className={cn(
                  "relative flex flex-col rounded-xl border bg-card p-6 md:p-8",
                  plan.featured
                    ? "border-primary shadow-lg ring-1 ring-primary/20"
                    : "border-border",
                )}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Adds the online shop
                  </span>
                )}
                <p className="text-xs font-medium text-muted-foreground">
                  {plan.product === "storefront" ? "Zuri Stores · shop only" : "Zuri Studios · booking"}
                </p>
                <h3 className="mt-1 text-xl font-semibold">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{plan.blurb}</p>
                <div className="mt-5 flex items-end gap-1">
                  <span className="font-serif text-4xl font-semibold">
                    {GHS(planPrice(plan, cadence))}
                  </span>
                  <span className="mb-1 text-sm text-muted-foreground">
                    /{cadence === "MONTHLY" ? "month" : "year"}
                  </span>
                </div>
                {(() => {
                  const setup = subscriptionSetup(billing, plan.id, cadence);
                  return setup ? (
                    <p className="mt-3 rounded-md bg-accent/60 px-3 py-2 text-sm">
                      Starts with a{" "}
                      <span className="font-semibold tabular-nums">{GHS(setup.fee)}</span>{" "}
                      one-time setup fee on your first payment. Renewals are the plan price alone.
                    </p>
                  ) : null;
                })()}
                {/* flex-1 takes up the spare height, so every card's button
                    lines up at the bottom whatever its feature count. */}
                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="mt-8 w-full"
                  variant={plan.featured ? "default" : "outline"}
                  asChild
                >
                  <Link to={`/onboarding?plan=${plan.id}&cadence=${cadence}`}>
                    Choose {plan.name}
                  </Link>
                </Button>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-xl text-center text-sm text-muted-foreground">
            Not ready yet?{" "}
            <a
              href={contactHref()}
              target={isWhatsapp() ? "_blank" : undefined}
              rel="noreferrer"
              className="font-medium text-primary hover:underline"
            >
              Talk to us
            </a>{" "}
            and we'll help you get set up.
          </p>
        </div>
      </section>

    </>
  );
};

export const FaqSection = () => {
  return (
    <>
      {/* ---------------------------------------------------------------- FAQ */}
      <section className="py-12 md:py-28">
        <div className="container mx-auto max-w-5xl px-4">
          <div>
            <h2 className="mb-10 text-center font-serif text-3xl font-semibold md:text-4xl">
              Frequently asked questions
            </h2>
          </div>
          <Accordion
            type="single"
            collapsible
            className="rounded-2xl border border-border bg-card px-5"
          >
            {FAQ.map((item) => (
              <AccordionItem key={item.q} value={item.q} className="last:border-b-0">
                <AccordionTrigger className="gap-4 py-5 text-left font-semibold hover:no-underline hover:text-primary">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pr-8 text-muted-foreground">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

    </>
  );
};

export const FooterSection = () => {
  return (
    <>
      {/* ------------------------------------------------------------- Footer */}
      <footer className="border-t border-border bg-foreground text-background [&_.text-foreground]:text-background [&_.text-muted-foreground]:text-background/70 dark:bg-card dark:text-foreground dark:[&_.text-foreground]:text-foreground dark:[&_.text-muted-foreground]:text-muted-foreground [&_.border-border]:border-background/15 dark:[&_.border-border]:border-border">
        <div className="container mx-auto px-4 py-10 md:py-14">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
            <div className="col-span-2 md:col-span-2">
              <Link to="/" aria-label="Zuri home" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                <BrandLogo stacked />
              </Link>
              <p className="mt-4 max-w-xs text-sm text-muted-foreground">
                Software, websites and apps for businesses in Ghana. Makers of Zuri Studios and Zuri Stores.
              </p>
              <p className="mt-3 max-w-xs text-xs text-muted-foreground">
                {LEGAL.company}, Reg. No. {LEGAL.registrationNumber}
                <br />
                {LEGAL.address}
              </p>
            </div>
            <FooterCol
              title="Product"
              links={[
                { label: "Services", href: "#services" },
                { label: "Features", href: "#features" },
                { label: "Pricing", href: "#pricing" },
                { label: "How it works", href: "#how" },
              ]}
            />
            <FooterCol
              title="Studios"
              links={[
                { label: "Studio login", to: "/studio-login" },
                { label: "Set up your website", to: "/onboarding" },
              ]}
            />
            <FooterCol
              title="Company"
              links={[
                { label: "About us", to: "/about" },
                { label: "Contact", to: "/contact" },
                { label: "Privacy", to: "/privacy" },
                { label: "Terms", to: "/terms" },
                { label: "Refunds", to: "/refunds" },
              ]}
            />
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} {LEGAL.company}. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <a
                href={`mailto:${PLATFORM.email}`}
                className="flex items-center gap-1.5 hover:text-foreground"
              >
                <Mail className="h-4 w-4" /> {PLATFORM.email}
              </a>
              {isWhatsapp() && (
                <a
                  href={whatsappLink(PLATFORM.whatsapp)!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-foreground"
                >
                  <WhatsappIcon className="h-4 w-4" /> WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
