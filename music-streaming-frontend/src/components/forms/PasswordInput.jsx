import { forwardRef, useState } from "react";

import { FaEye, FaEyeSlash } from "react-icons/fa";

const PasswordInput = forwardRef(
  (
    {
      label,

      error,

      className = "",

      ...props
    },

    ref,
  ) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
      <div className="space-y-2">
        {label && (
          <label className="block text-sm font-medium text-gray-300">
            {label}
          </label>
        )}

        <div className="relative">
          <input
            ref={ref}
            {...props}
            type={showPassword ? "text" : "password"}
            autoComplete={props.autoComplete || "current-password"}
            className={`
        w-full
        bg-zinc-800
        border
        border-zinc-700
        rounded-xl
        px-4
        py-3
        pr-12
        text-white
        placeholder:text-gray-500
        focus:outline-none
        focus:border-green-500
        focus:ring-2
        focus:ring-green-500/20
        transition-all
        ${className}
    `}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="
                            absolute
                            right-4
                            top-1/2
                            -translate-y-1/2
                            text-gray-400
                            hover:text-green-400
                        "
          >
            {showPassword ? <FaEye /> : <FaEyeSlash />}
          </button>
        </div>

        {error && <p className="text-red-400 text-sm">{error}</p>}
      </div>
    );
  },
);

PasswordInput.displayName = "PasswordInput";

export default PasswordInput;
