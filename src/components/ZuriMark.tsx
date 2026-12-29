import { cn } from "@/lib/utils";

/**
 * The Zuri Infinity mark (the Z with the infinity loop) on its navy tile, so it
 * reads on light and dark backgrounds alike. Size it with h-/w- classes.
 */
export const ZuriMark = ({ className }: { className?: string }) => (
  <img
    src="/zuri-mark-square.png"
    alt="Zuri Infinity Digital Services"
    draggable={false}
    className={cn("h-8 w-8 shrink-0 rounded-[22%]", className)}
  />
);
