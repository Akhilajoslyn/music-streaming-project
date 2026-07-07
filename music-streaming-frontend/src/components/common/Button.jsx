function Button({
  children,

  loading = false,

  type = "button",

  ...props
}) {
  return (
    <button
      type={type}
      {...props}
      className="
                w-full
                bg-green-500
                hover:bg-green-600
                text-white
                py-3
                rounded-xl
                font-semibold
                transition-all
                duration-300
                hover:scale-[1.02]
                disabled:opacity-50
                shadow-[0_0_20px_rgba(34,197,94,0.4)]
                scale-95
            "
    >
      {loading ? "Please wait..." : children}
    </button>
  );
}

export default Button;
