import cartAltIcon from '../assets/icons/cart-alt.svg'
import cartIcon from '../assets/icons/cart.svg'

export function ProductCard({
  product,
  onSelectProduct,
  onAddToCart,
  isAdded = false,
  showBadge = false,
  className = '',
}) {
  function handleCardClick() {
    if (onSelectProduct) {
      onSelectProduct(product)
    }
  }

  function handleAddClick(e) {
    e.stopPropagation()
    if (onAddToCart) {
      onAddToCart(product)
    }
  }

  return (
    <article
      id={product.anchor}
      onClick={handleCardClick}
      className={`product-card group bg-[#fbfcf7] rounded-[24px] p-[16px] pb-[24px] flex flex-col gap-[24px] cursor-pointer transition-shadow duration-300 hover:shadow-[0_18px_42px_rgba(5,53,13,0.1)] ${className}`}
    >
      <div className="relative w-full aspect-[392/332] rounded-[16px] overflow-hidden bg-[#eef3ec]">
        <img
          src={product.image}
          alt={`${product.name} roasted makhana pouch`}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        {showBadge && product.badge && (
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#fbfcf7]/92 backdrop-blur-xs border border-[#05350d]/10 font-inter font-medium text-[11.5px] leading-none text-[#05350d]">
            {product.badge}
          </span>
        )}
      </div>

      <div className="px-[8px] flex flex-col gap-[16px] flex-1 justify-between">
        <div className="flex flex-col gap-[8px]">
          <h3 className="font-inter font-semibold text-[24px] leading-[32px] text-[#05350d] group-hover:text-[#084a13] transition-colors">
            <a
              href={`/products/${product.id}`}
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                handleCardClick()
              }}
              className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05350d] rounded-sm"
            >
              {product.name}
            </a>
          </h3>
          <p className="font-inter font-normal text-[16px] leading-[24px] text-black">
            {product.tagline || product.description}
          </p>
          <p className="font-inter font-medium text-[16px] leading-[24px]">
            <span className="text-[#05350d]">{product.stars}</span>
            <span className="ml-2 text-[#536558] underline decoration-solid">
              ({product.reviews} reviews)
            </span>
          </p>
        </div>

        <div className="flex flex-col gap-[16px]">
          <div className="flex items-center justify-between gap-2">
            <p className="font-inter font-semibold text-[24px] leading-[32px] text-[#05350d]">
              ₹{product.price}
            </p>
            <div className="font-inter font-normal text-[16px] leading-[24px] text-[#536558] text-right">
              <p>{product.weight}</p>
              <p>{product.unitPrice}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddClick}
            className="w-full h-[48px] rounded-[12px] bg-[#05350d] hover:bg-[#084a13] active:scale-[0.99] transition-all flex items-center justify-center gap-[8px] cursor-pointer"
          >
            {product.cartAsset === 'alt' ? (
              <span className="relative size-[20px] shrink-0">
                <img
                  src={cartAltIcon}
                  alt=""
                  width={24}
                  height={24}
                  className="absolute left-0 top-0 max-w-none"
                  aria-hidden="true"
                />
              </span>
            ) : (
              <img
                src={cartIcon}
                alt=""
                width={20}
                height={20}
                className="shrink-0"
                aria-hidden="true"
              />
            )}
            <span className="font-inter font-medium text-[16px] leading-[24px] text-white">
              {isAdded ? 'Added to cart ✓' : 'Add to cart'}
            </span>
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
