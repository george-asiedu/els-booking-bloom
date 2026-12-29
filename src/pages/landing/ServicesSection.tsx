import { Link } from "react-router-dom";
import { Code2, Globe, Lightbulb, LayoutDashboard, Network, ShoppingCart, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { LEGAL } from "@/config/platform";
import { SERVICES } from "./content";

const ICONS = { code: Code2, web: Globe, mobile: Smartphone, consulting: Lightbulb, ecommerce: ShoppingCart, systems: LayoutDashboard, integration: Network };

/** What the company does, beyond its own products. Shown on every screen size. */
export const ServicesSection = () => (
  <section id="services" className="scroll-mt-24 border-b border-border py-10 md:py-20">
    <div className="container mx-auto px-4">
      <Reveal className="mx-auto mb-8 max-w-2xl text-center md:mb-12">
        <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground">WHAT WE DO</p>
        <h2 className="mt-3 text-balance font-serif text-3xl font-semibold md:text-4xl">
          {LEGAL.company}: software and digital services for businesses
        </h2>
        <p className="mt-3 text-muted-foreground">
          We are a registered Ghanaian technology company. We build our own products, Zuri Studios and
          Zuri Stores, and we build software, websites and apps for other businesses.
        </p>
      </Reveal>
      <div className="mx-auto grid max-w-5xl gap-3 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
        {SERVICES.map((s, i) => {
          const Icon = ICONS[s.icon];
          return (
            <Reveal key={s.title} delay={i * 60} className="h-full">
              <article className="flex h-full gap-4 rounded-2xl border border-border bg-card p-4 md:flex-col md:p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-serif text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
      <div className="mt-8 flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-center">
        <Button className="rounded-full px-7" asChild>
          <Link to="/contact">Discuss your project</Link>
        </Button>
        <Button variant="outline" className="rounded-full px-7" asChild>
          <Link to="/about">About {LEGAL.company}</Link>
        </Button>
      </div>
    </div>
  </section>
);
