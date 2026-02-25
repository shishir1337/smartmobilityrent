"use client";

import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
    icon?: ReactNode;
    iconRight?: ReactNode;
    fullWidth?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    (
        {
            label,
            error,
            helperText,
            icon,
            iconRight,
            fullWidth = true,
            className = "",
            id,
            ...props
        },
        ref
    ) => {
        const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

        return (
            <div className={`${fullWidth ? "w-full" : ""}`}>
                {label && (
                    <label
                        htmlFor={inputId}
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
                    <input
                        ref={ref}
                        id={inputId}
                        className={`
              w-full px-4 py-3 text-base rounded-xl
              bg-white border-2 transition-all duration-150
              placeholder:text-surface-400
              focus:outline-none focus:ring-0
              ${error
                                ? "border-danger focus:border-danger"
                                : "border-surface-200 focus:border-primary-500"
                            }
              ${icon ? "pl-10" : ""}
              ${iconRight ? "pr-10" : ""}
              ${className}
            `}
                        {...props}
                    />
                    {iconRight && (
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400">
                            {iconRight}
                        </span>
                    )}
                </div>
                {error && (
                    <p className="mt-1.5 text-sm text-danger flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path
                                fillRule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                                clipRule="evenodd"
                            />
                        </svg>
                        {error}
                    </p>
                )}
                {helperText && !error && (
                    <p className="mt-1.5 text-sm text-surface-500">{helperText}</p>
                )}
            </div>
        );
    }
);

Input.displayName = "Input";
export { Input, type InputProps };
