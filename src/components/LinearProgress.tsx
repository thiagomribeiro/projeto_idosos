interface LinearProgressProps {
  value: number;
  max: number;
  label: string;
}

/** M3 determinate linear progress indicator. */
export function LinearProgress({ value, max, label }: LinearProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className="flex h-1.5 w-full items-center gap-1"
    >
      <div className="h-full rounded-full bg-primary transition-[width] duration-500 ease-emphasized" style={{ width: `${pct}%` }} />
      <div className="h-full flex-1 rounded-full bg-secondary-container" />
    </div>
  );
}
