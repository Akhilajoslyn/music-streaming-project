import { FaHeadphonesAlt } from "react-icons/fa";

function Logo({ large = false }) {
  return (
    <div className="flex items-center justify-center gap-3">
      <div
        className={`
                    bg-green-500
                    rounded-full
                    flex
                    items-center
                    justify-center
                    shadow-[0_0_25px_rgba(34,197,94,0.5)]

                    ${large ? "w-16 h-16" : "w-12 h-12"}
                `}
      >
        <FaHeadphonesAlt
          className={`text-white ${large ? "text-3xl" : "text-xl"}`}
        />
      </div>

      <div>
        <h1
          className={`
                        font-bold
                        text-white

                        ${large ? "text-3xl" : "text-xl"}
                    `}
        >
          Musicify
        </h1>

        <p className="text-gray-400 text-sm">Stream Your Music</p>
      </div>
    </div>
  );
}

export default Logo;
