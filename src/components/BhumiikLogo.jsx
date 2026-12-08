export function BhumiikLogo({ className = '', tone = 'light' }) {
  const colorClass = tone === 'dark' ? 'text-[#05350d]' : 'text-white'

  return (
    <div
      className={`inline-flex flex-col select-none ${colorClass} ${className}`}
      role="img"
      aria-label="Bhumiik — The Essence Of Purity"
    >
      <div className="font-sf font-semibold text-[25px] sm:text-[28px] leading-none tracking-[-0.03em] inline-flex items-baseline">
        <span>Bh</span>

        {/* Stylized 'u' with sprouting leaves above and cradle arc below */}
        <span className="relative inline-block">
          <svg
            viewBox="0 0 22 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute -top-[9px] left-1/2 -translate-x-[40%] w-[20px] h-[13px]"
            aria-hidden="true"
          >
            <path
              d="M8.5 12.2C5.2 10.9 1.9 7.1 3.1 4.3C5.8 3.6 9.3 6.9 9 11.4C9 11.9 8.7 12.3 8.5 12.2Z"
              fill="currentColor"
            />
            <path
              d="M11.6 12.1C10.9 7.7 14.3 2.5 19.2 1.6C20.6 6.1 16.9 11.3 12.4 12.4C11.9 12.5 11.6 12.3 11.6 12.1Z"
              fill="currentColor"
            />
          </svg>

          <span>u</span>

          <svg
            viewBox="0 0 18 6"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute -bottom-[3px] left-1/2 -translate-x-1/2 w-[15px] h-[5px]"
            aria-hidden="true"
          >
            <path
              d="M1.5 1.2C4.8 5 13.2 5 16.5 1.2"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </svg>
        </span>

        {/* 'miik' with tagline tucked right below */}
        <span className="relative inline-block">
          <span>miik</span>
          <span className="absolute left-0 top-full -mt-[2px] font-sf text-[5.8px] sm:text-[6.2px] font-bold tracking-[0.01em] leading-none whitespace-nowrap">
            The Essence Of Purity
          </span>
        </span>
      </div>
    </div>
  )
}

export default BhumiikLogo
