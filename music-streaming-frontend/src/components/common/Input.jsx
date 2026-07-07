import { forwardRef } from "react";

const Input = forwardRef(
  (
    {
      label,

      error,

      className = "",

      ...props
    },

    ref,
  ) => {
    return (
      <div className="space-y-2">
        {label && <label className="text-gray-300 font-medium">{label}</label>}

        <input
          ref={ref}
          {...props}
          className={`
                        w-full
                        bg-zinc-800
                        border
                        border-zinc-700
                        rounded-xl
                        px-4
                        py-3
                        text-white
                        placeholder:text-gray-500
                        focus:outline-none
                        focus:border-green-500
                        transition-all
                        ${className}
                    `}
        />

        {error && <p className="text-red-400 text-sm">{error}</p>}
      </div>
    );
  },
);

Input.displayName = "Input";

export default Input;
