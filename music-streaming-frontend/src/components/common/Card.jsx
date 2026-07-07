function Card({
  children,

  className = "",
}) {
  return (
    <div
      className={`
                bg-zinc-900
                rounded-3xl
                shadow-2xl
                border
                border-zinc-800
                p-8
                ${className}
            `}
    >
      {children}
    </div>
  );
}

export default Card;
