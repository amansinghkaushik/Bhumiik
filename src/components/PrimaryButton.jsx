import { ArrowRight } from 'lucide-react'

export function PrimaryButton({
  children = 'Shop Now',
  href,
  showArrow = true,
  type = 'button',
  className = '',
  ...props
}) {
  const baseClasses =
    'group inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#141414] font-sf font-medium text-[13.5px] leading-none tracking-[-0.01em] h-[38px] px-5 shadow-[0_2px_10px_rgba(0,0,0,0.18)] transition-all duration-200 hover:bg-white/95 hover:shadow-[0_4px_14px_rgba(0,0,0,0.24)] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white select-none'

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      )}
    </>
  )

  if (href) {
    return (
      <a href={href} className={`${baseClasses} ${className}`} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={`${baseClasses} ${className}`} {...props}>
      {content}
    </button>
  )
}

export default PrimaryButton
