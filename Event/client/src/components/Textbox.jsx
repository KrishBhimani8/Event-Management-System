import React from "react";
import clsx from "clsx";

const Textbox = React.forwardRef(
    ({ type, placeholder, label, className, register, name, error }, ref) => {
    return (
        <div className="w-full flex flex-col gap-1">
        {label && (
            <label htmlFor={name} className="text-slate-800">
            {label}
            </label>
        )}
        <div>
            <input
            type={type}
            name={name}
            placeholder={placeholder}
            ref={ref}
            {...register}
            aria-invalid={error ? "true" : "false"}
            className={clsx(
                className="w-full px-4 py-3 border border-blue-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900",
                className
            )}
            />
        </div>
        {error && (
            <span className="text-xs text-[#f64949] mt-0.5">{error}</span>
        )}
        </div>
    );
}
);

export default Textbox;