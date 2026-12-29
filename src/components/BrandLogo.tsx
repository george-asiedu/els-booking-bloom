import { cn } from "@/lib/utils";
import { ZuriMark } from "@/components/ZuriMark";

/**
 * Zuri Infinity Digital Services brand lockups.
 * - Default: the mark with "Zuri Infinity" beside it, for headers.
 * - `stacked`: the full logo (mark, name and "Digital Services"), for footers and splash.
 */
export const BrandLogo = ({
  stacked = false,
  className,
  iconClassName,
}: {
  stacked?: boolean;
  className?: string;
  iconClassName?: string;
}) =>
  stacked ? (
    <img
      src="/zuri-logo.png"
      alt="Zuri Infinity Digital Services"
      draggable={false}
      className={cn("h-32 w-auto rounded-2xl", className, iconClassName)}
    />
  ) : (
    <span className={cn("flex items-center gap-2", className)}>
      <ZuriMark className={cn("h-8 w-8", iconClassName)} />
      <span className="text-lg font-bold tracking-[-0.02em] text-foreground">Zuri Infinity</span>
    </span>
  );
