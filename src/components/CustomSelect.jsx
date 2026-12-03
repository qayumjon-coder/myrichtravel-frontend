import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check } from "lucide-react";

export function CustomSelect({
  value,
  onChange,
  options = [],
  placeholder = "Tanlang",
  icon: Icon,
  className = "",
  buttonClassName = "",
  ariaLabel,
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const selectedOption = options.find((opt) => String(opt.value) === String(value));

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={ariaLabel || placeholder}
        className={`w-full flex items-center justify-between gap-2 text-left cursor-pointer focus:outline-none ${buttonClassName}`}
      >
        <span className="flex items-center gap-2 min-w-0">
          {Icon && <Icon className="h-4 w-4 text-[#0b5d46] shrink-0" />}
          <span className="truncate text-sm font-medium text-slate-800">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>
        <ChevronDown
          className={`h-4 w-4 text-slate-400 shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-[#0b5d46]" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-full mt-2 z-50 min-w-[200px] max-h-64 overflow-y-auto rounded-2xl bg-white border border-slate-200/90 shadow-2xl shadow-emerald-950/12 py-1.5"
        >
          {options.map((opt) => {
            const isSelected = String(opt.value) === String(value);
            return (
              <button
                key={String(opt.value)}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full px-3.5 py-2.5 text-left text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-emerald-50 text-[#0b5d46] font-semibold"
                    : "text-slate-700 hover:bg-[#f7f5f0] hover:text-[#0b5d46]"
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && <Check className="h-4 w-4 text-[#0b5d46] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
