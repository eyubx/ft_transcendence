import { RefreshCw } from "lucide-react";

export default function ErrorRouter() {
  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#D7DCD5] px-4 py-10 text-[#2D2D2D]">
      <div className="flex w-full max-w-155 flex-col items-center justify-center">
        <div className="mb-8 flex w-full max-w-140` items-center justify-center rounded-[10px] bg-[#000000] p-4 shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
          {/* <svg
            viewBox="0 0 620 420"
            role="img"
            aria-label="Maintenance illustration"
            className="h-auto w-full max-w-[560px]"
          >
            <rect width="620" height="420" fill="#000000" />

            <g transform="translate(50 25)">
              <g transform="translate(250 0)">
                <rect x="210" y="20" width="170" height="170" rx="18" fill="#F34D46" transform="rotate(22 295 105)" />
                <g transform="rotate(22 295 105)">
                  <polygon points="295,35 355,70 355,145 295,180 235,145 235,70" fill="none" stroke="#F8F3F0" strokeWidth="16" strokeLinejoin="round" opacity="0.9" />
                  <text x="295" y="122" textAnchor="middle" fontSize="44" fontWeight="700" fill="#F8F3F0" fontFamily="sans-serif" letterSpacing="3">ERROR</text>
                </g>
              </g>

              <g transform="translate(80 100)">
                <ellipse cx="180" cy="210" rx="110" ry="80" fill="#AFC5D8" />
                <path d="M95 150 C 95 75, 190 30, 280 80 C 345 115, 350 205, 310 250 C 280 285, 230 310, 170 300 C 120 290, 90 260, 90 220 C 90 205, 92 180, 95 150Z" fill="#AAB7C7" />

                <path d="M125 72 C 135 28, 185 5, 245 10 C 285 14, 317 35, 330 72 L 345 130 C 320 112, 300 98, 270 92 L 246 88 C 220 84, 197 83, 170 90 C 150 95, 135 104, 120 118 L 125 72Z" fill="#A1B1C4" />

                <path d="M146 104 C 118 90, 95 90, 74 112 C 62 122, 58 140, 58 160 C 54 176, 57 185, 70 196 C 90 212, 112 210, 131 198 L 158 180 L 164 123 Z" fill="#A1B1C4" />
                <path d="M160 130 C 123 118, 98 130, 93 162 C 88 191, 111 205, 154 203 L 164 191 Z" fill="#9AAAB8" opacity="0.9" />

                <path d="M177 170 L 213 170 L 228 240 L 162 240 Z" fill="#A1B1C4" />
                <circle cx="186" cy="122" r="9" fill="#2F2F2F" />
                <circle cx="246" cy="122" r="9" fill="#2F2F2F" />
                <path d="M181 160 Q 214 180 248 160" stroke="#2D2D2D" strokeWidth="8" fill="none" strokeLinecap="round" />

                <g>
                  <path d="M80 188 L 20 230 L 25 253 L 121 247 L 150 210 L 80 188Z" fill="#F8B32D" stroke="#E0D8C9" strokeWidth="4" />
                  <path d="M20 230 L 44 266 L 118 270 L 121 247 Z" fill="#EFAF38" />
                  <path d="M120 247 L 150 210 L 169 229 L 133 274 Z" fill="#E0932F" />
                  <path d="M75 205 L 81 242 L 108 242 L 118 205 Z" fill="#2D2D2D" opacity="0.5" />
                </g>

                <path d="M125 70 L 150 30 L 205 5 L 230 38 L 215 90 L 150 110 Z" fill="#F7D44B" />
                <path d="M184 34 A 56 56 0 0 1 254 52" fill="none" stroke="#F7D44B" strokeWidth="8" strokeLinecap="round" />
                <path d="M165 83 C 175 71, 188 64, 206 62" fill="none" stroke="#DEC763" strokeWidth="4" strokeLinecap="round" />

                <g transform="translate(290 150)">
                  <path d="M22 17 L 148 18 L 190 52 L 190 122 L 136 156 L 23 156 L -7 134 L -9 67 Z" fill="#E7E7E9" />
                  <path d="M14 51 L 136 51 L 155 72 L 155 122 L 122 141 L 20 139 L 3 120 L 3 72 Z" fill="#D1D5D8" opacity="0.8" />
                  <path d="M41 82 L 119 82" stroke="#8B8D93" strokeWidth="7" strokeLinecap="round" />
                  <path d="M43 94 L 105 94" stroke="#8B8D93" strokeWidth="7" strokeLinecap="round" />
                </g>

                <g transform="translate(120 200)">
                  <path d="M0 75 L 30 0 L 135 0 L 160 75 Z" fill="#F29A3D" />
                  <path d="M35 18 L 33 93 L 104 93 L 117 18 Z" fill="#F0E7E0" opacity="0.75" />
                  <rect x="30" y="18" width="84" height="72" fill="#EAE1D7" opacity="0.6" />
                  <path d="M14 78 L 70 120 L 112 78" stroke="#D9A647" strokeWidth="7" fill="none" strokeLinecap="round" />
                </g>

                <g transform="translate(208 190)">
                  <path d="M105 15 L 260 15 L 277 155 L 90 155 Z" fill="#E6A55B" />
                  <path d="M107 34 L 260 34" stroke="#EFE9E3" strokeWidth="6" strokeLinecap="round" />
                  <path d="M97 65 L 264 65" stroke="#EFE9E3" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
                  <path d="M84 155 L 74 177 L 148 177 L 165 155 Z" fill="#D1572F" />
                  <path d="M158 155 L 212 155 L 212 177 L 168 177 Z" fill="#D1572F" />
                  <path d="M240 155 L 278 155 L 286 177 L 234 177 Z" fill="#D1572F" />
                  <path d="M140 25 L 145 95" stroke="#C2672F" strokeWidth="5" strokeLinecap="round" />
                  <path d="M145 95 L 122 150" stroke="#C2672F" strokeWidth="5" strokeLinecap="round" />
                  <path d="M166 25 L 170 95" stroke="#C2672F" strokeWidth="5" strokeLinecap="round" />
                  <path d="M170 95 L 198 150" stroke="#C2672F" strokeWidth="5" strokeLinecap="round" />
                </g>

                <g transform="translate(246 168)">
                  <rect x="0" y="0" width="17" height="120" rx="7" fill="#E0C457" />
                  <rect x="0" y="0" width="17" height="120" rx="7" fill="#E0C457" transform="rotate(8 8.5 60)" />
                </g>
              </g>
            </g>
          </svg> */}
          <img src="/images/images-Cashier/gif.gif" alt="Maintenance illustration" className="h-auto w-full max-w-140" />
        </div>

        <h1 className="max-w-155 text-center font-geist text-[2.35rem] font-bold leading-[1.1] tracking-[-0.04em] text-[#291F1A] sm:text-[2.7rem]">
          Oops! We&apos;re doing some quick
          <span className="block">maintenance to improve things</span>
        </h1>

        <p className="mt-5 max-w-125 text-center text-[0.95rem] font-medium leading-relaxed text-[#4F4B49] sm:text-[1.06rem]">
          The server is currently running in offline mode,
          <span className="block">so this page is temporarily unavailable.</span>
        </p>

        <button
          type="button"
          onClick={handleRefresh}
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-[#f54e1e] active:bg-[#c43e18] px-8 py-3 text-base font-semibold text-white  transition    "
        >
          <RefreshCw className="h-5 w-5" />
          Try Again
        </button>
      </div>
    </div>
  );
}
