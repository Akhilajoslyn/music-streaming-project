import { useRef } from "react";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

function HorizontalScroll({
  children,

  showButtons = true,
}) {
  const scrollRef = useRef(null);

  const scroll = (distance) => {
    scrollRef.current?.scrollBy({
      left: distance,

      behavior: "smooth",
    });
  };

  return (
    <div className="relative w-full overflow-hidden">
      {showButtons && (
        <>
          <button
            onClick={() => scroll(-450)}
            className="
                                hidden
                                lg:flex
                                absolute
                                left-2
                                top-1/2
                                -translate-y-1/2
                                z-20
                                w-10
                                h-10
                                rounded-full
                                bg-black/70
                                hover:bg-green-500
                                text-white
                                items-center
                                justify-center
                                transition
                            "
          >
            <FaChevronLeft />
          </button>

          <button
            onClick={() => scroll(450)}
            className="
                                hidden
                                lg:flex
                                absolute
                                right-2
                                top-1/2
                                -translate-y-1/2
                                z-20
                                w-10
                                h-10
                                rounded-full
                                bg-black/70
                                hover:bg-green-500
                                text-white
                                items-center
                                justify-center
                                transition
                            "
          >
            <FaChevronRight />
          </button>
        </>
      )}

      <div
        ref={scrollRef}
        className="
        flex
        gap-6
        overflow-x-auto
        overflow-y-visible
        scrollbar-hide
        scroll-smooth
        pb-6
        pt-2
        w-full
        items-start
    "
      >
        {children}
      </div>
    </div>
  );
}

export default HorizontalScroll;
