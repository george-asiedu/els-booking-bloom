import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * "Set up your website" pinned to the bottom of the screen once the visitor
 * scrolls past the top of the page (the hero has its own button), like the
 * Book button on a studio's website. Phones and tablets only: on a laptop the
 * header already has the button, and the bar covered the back-to-top button.
 */
export const StickySetupCta = () => {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      aria-hidden={!shown}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 lg:hidden border-t border-border bg-background/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.25)] backdrop-blur transition-transform duration-300",
        shown ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
    >
      <div className="mx-auto flex max-w-xl items-center gap-3">
        <p className="hidden min-w-0 flex-1 text-sm leading-tight sm:block">
          <span className="font-semibold">Ready to start?</span>
          <span className="block text-muted-foreground">Set up in about 5 minutes.</span>
        </p>
        <Button size="lg" className="h-12 flex-1 rounded-full text-base sm:flex-none sm:px-8" asChild>
          <Link to="/onboarding" tabIndex={shown ? 0 : -1}>
            Set up your website <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
          </Link>
        </Button>
      </div>
    </div>
  );
};
