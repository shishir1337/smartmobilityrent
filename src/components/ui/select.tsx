"use client";

import { forwardRef, type SelectHTMLAttributes, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    helperText?: string;
    icon?: ReactNode;
    fullWidth?: boolean;
    options: { value: string; label: string; disabled?: boolean }[];
    placeholder?: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
    (
        {
            label,
            error,
            helperText,
            icon,
            fullWidth = true,
            options,
            placeholder,
            className = "",
            id,
            ...props
        },
        ref
    ) => {
        const selectId = id || label?.toLowerCase().replace(/\s+/g, "-");

        return (
            <div className={`${fullWidth ? "w-full" : ""}`}>
                {label && (
                    <label
                        htmlFor={selectId}
                        className="block text-sm font-medium text-surface-700 mb-1.5"
                    >
                        {label}
                    </label>
                )}
                <div className="relative">
                    {icon && (
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none">
                            {icon}
                        </span>
                    )}
                    <select
                        ref={ref}
                        id={selectId}
                        className={`
              w-full px-4 py-3 text-base rounded-xl appearance-none
              bg-white border-2 transition-all duration-150
              focus:outline-none focus:ring-0
              ${error
                                ? "border-danger focus:border-danger"
                                : "border-surface-200 focus:border-primary-500"
                            }
              ${icon ? "pl-10" : ""}
              pr-10
              ${className}
            `}
                        {...props}
                    >
                        {placeholder && (
                            <option value="" disabled>
                                {placeholder}
                            </option>
                        )}
                        {options.map((opt) => (
                            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none">
                        <ChevronDown className="w-5 h-5" />
                    </span>
                </div>
                {error && (
                    <p className="mt-1.5 text-sm text-danger">{error}</p>
                )}
                {helperText && !error && (
                    <p className="mt-1.5 text-sm text-surface-500">{helperText}</p>
                )}
            </div>
        );
    }
);

Select.displayName = "Select";
export { Select, type SelectProps };
