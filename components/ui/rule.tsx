// Full-width yellow hairline. Replaces Radix Themes' <Separator color="yellow"
// size="4"> with the same colours (see --rule in globals.css), without
// shipping the 800 KB Radix Themes stylesheet to every page.
export default function Rule({ className = "" }: { className?: string }) {
  return <div role="separator" className={`block h-px w-full bg-[var(--rule)] ${className}`} />;
}
