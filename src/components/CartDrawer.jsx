import { useEffect, useState } from 'react'
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBrowseProducts,
}) {
  const [orderPlaced, setOrderPlaced] = useState(false)

  useEffect(() => {
    if (!isOpen) return undefined
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )
  const prepaidDiscount = Math.round(subtotal * 0.15)
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0)

  function handleCheckout() {
    setOrderPlaced(true)
    if (onClearCart) onClearCart()
    window.setTimeout(() => {
      setOrderPlaced(false)
      onClose()
    }, 2200)
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex justify-end"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <aside
        className="w-full max-w-md h-full bg-[#fbfcf7] text-[#05350d] shadow-2xl flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#05350d]/10 flex items-center justify-between gap-4 bg-[#eff8f1]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#05350d]" strokeWidth={1.75} />
            <h2
              id="cart-drawer-title"
              className="font-inter font-semibold text-[18px] text-[#05350d]"
            >
              Your Snack Bag ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="p-2 rounded-full text-[#05350d]/70 hover:text-[#05350d] hover:bg-[#d1ead6] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.85} />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderPlaced ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="size-14 rounded-full bg-[#d1ead6] text-[#05350d] flex items-center justify-center font-inter font-semibold text-[22px] mb-4">
                ✓
              </div>
              <h3 className="font-inter font-semibold text-[20px] text-[#05350d]">
                Order request confirmed!
              </h3>
              <p className="mt-2 font-sf text-[15px] text-[#536558] max-w-xs">
                Fresh Mithila roasted batches are being packed for dispatch with
                free delivery.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="size-14 rounded-full bg-[#eef3ec] text-[#05350d] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6" strokeWidth={1.65} />
              </div>
              <h3 className="font-inter font-semibold text-[18px] text-[#05350d]">
                Your bag is empty
              </h3>
              <p className="mt-2 font-sf text-[15px] text-[#536558] max-w-xs">
                Explore our slow-roasted olive oil makhana flavours to add a
                crunchy pack.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose()
                  if (onBrowseProducts) onBrowseProducts()
                }}
                className="mt-6 h-[44px] px-6 rounded-full bg-[#05350d] hover:bg-[#084a13] text-white font-inter font-medium text-[14px] inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Explore Flavours</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="p-3.5 rounded-[18px] bg-[#eff8f1] border border-[#05350d]/10 flex gap-3.5 items-center"
                >
                  <div className="size-[72px] shrink-0 rounded-[12px] overflow-hidden bg-[#eef3ec]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-inter font-semibold text-[15px] leading-tight text-[#05350d] truncate">
                          {item.name}
                        </h3>
                        <p className="font-sf text-[13px] text-[#536558] mt-0.5">
                          {item.packLabel} ({item.weightLabel})
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1 text-[#536558] hover:text-[#5a0b0b] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.65} />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-full bg-[#fbfcf7] border border-[#05350d]/15">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.key, item.quantity - 1)
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="p-1.5 px-2.5 text-[#05350d] hover:bg-[#d1ead6]/60 rounded-l-full cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 font-inter font-medium text-[13px] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.key, item.quantity + 1)
                          }
                          aria-label={`Increase quantity of ${item.name}`}
                          className="p-1.5 px-2.5 text-[#05350d] hover:bg-[#d1ead6]/60 rounded-r-full cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <p className="font-inter font-semibold text-[15px] text-[#05350d] tabular-nums">
                        ₹{item.price * item.quantity}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && !orderPlaced && (
          <div className="p-6 border-t border-[#05350d]/10 bg-[#eff8f1] space-y-3.5">
            <div className="flex items-center justify-between font-sf text-[14px] text-[#536558]">
              <span>Subtotal</span>
              <span className="font-inter font-medium text-[#05350d]">
                ₹{subtotal}
              </span>
            </div>
            <div className="flex items-center justify-between font-sf text-[14px] text-[#536558]">
              <span>Prepaid Offer (15% Off)</span>
              <span className="font-inter font-medium text-[#05350d]">
                −₹{prepaidDiscount}
              </span>
            </div>
            <div className="flex items-center justify-between font-sf text-[14px] text-[#536558]">
              <span>Pan-India Shipping</span>
              <span className="font-inter font-medium text-[#05350d]">Free</span>
            </div>

            <div className="pt-2.5 border-t border-[#05350d]/10 flex items-center justify-between">
              <span className="font-inter font-semibold text-[16px] text-[#05350d]">
                Prepaid Total
              </span>
              <span className="font-inter font-semibold text-[22px] text-[#05350d] tabular-nums">
                ₹{subtotal - prepaidDiscount}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full h-[50px] rounded-[12px] bg-[#05350d] hover:bg-[#084a13] active:scale-[0.99] transition-all text-white font-inter font-medium text-[15px] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Complete Order</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}

export default CartDrawer
