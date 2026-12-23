import React from "react";
import { Search, X } from "lucide-react";
import { cn } from "../../utils/cn";

export default function SearchBar({
  value,
  onChange,
  onClear,
  placeholder = "Cari proyek atau teknologi...",
  className = "",
}) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-xl items-center gap-3 rounded-lg border border-white/15 px-4",
        className
      )}
    >
      <Search className="w-4 h-4 shrink-0 text-neutral-500" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent py-3 text-sm text-white placeholder-neutral-600 focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => (onClear ? onClear() : onChange(""))}
          className="cursor-pointer text-neutral-500 hover:text-white"
          title="Hapus pencarian"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
