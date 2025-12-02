import { cn } from '../../lib/utils';

export function Switch({ checked, onCheckedChange, label, disabled }) {
  return (
    <label className={cn(
      "inline-flex items-center gap-3 cursor-pointer",
      disabled && "opacity-50 cursor-not-allowed"
    )}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onCheckedChange(!checked)}
        className={cn(
          "relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200",
          checked ? "bg-primary" : "bg-white/10",
          !disabled && "hover:bg-white/20",
          disabled && "pointer-events-none"
        )}
      >
        <span
          className={cn(
            "inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-200",
            checked ? "translate-x-6" : "translate-x-1"
          )}
        />
      </button>
      {label && (
        <span className="text-sm text-white/70">{label}</span>
      )}
    </label>
  );
}
