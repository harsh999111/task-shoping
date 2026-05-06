const CartSidebar = ({
  totalCartItems,
  totalCartAmount,
  couponDiscountAmount,
  finalPayableAmount,
  couponCode,
  onCouponCodeChange,
  onApplyCoupon,
  appliedCoupon,
  couponError,
  cartItems,
  onDecreaseCartItem,
  onAddToCart,
  onRemoveFromCart,
  onCheckout,
  onClearCart,
}) => {
  return (
    <aside className='border rounded-lg p-4 shadow-sm bg-gray-50 h-fit sticky top-4'>
      <h2 className='text-xl font-bold mb-3'>Cart Summary</h2>
      <div className='text-sm mb-2'>Items: {totalCartItems}</div>
      <div className='text-sm mb-1'>Subtotal (after product discounts): ${totalCartAmount.toFixed(2)}</div>
      <div className='text-sm mb-1 text-green-700'>Coupon Discount: -${couponDiscountAmount.toFixed(2)}</div>
      <div className='text-sm font-semibold mb-4'>Final Total: ${finalPayableAmount.toFixed(2)}</div>

      <div className='mb-4'>
        <label className='text-sm font-medium'>Coupon Code (50% OFF):</label>
        <div className='flex gap-2 mt-2'>
          <input
            type='text'
            placeholder='Enter code (SAVE50)'
            value={couponCode}
            onChange={(e) => onCouponCodeChange(e.target.value)}
            className='w-full border rounded-md px-2 py-1 text-sm'
          />
          <button
            className='px-3 py-1 bg-black text-white rounded-md cursor-pointer transition-all duration-200 hover:bg-gray-800'
            onClick={onApplyCoupon}
          >
            Apply
          </button>
        </div>
        {appliedCoupon && <div className='text-xs text-green-700 mt-1'>Coupon applied: {appliedCoupon} (50% OFF)</div>}
        {couponError && <div className='text-xs text-red-600 mt-1'>{couponError}</div>}
      </div>

      <div className='flex flex-col gap-3 max-h-80 overflow-auto mb-4'>
        {cartItems.length === 0 && <div className='text-sm text-gray-500'>No items in cart</div>}
        {cartItems.map((item) => (
          <div key={item.id} className='bg-white border rounded-md p-2 text-sm'>
            <div className='font-medium'>{item.title}</div>
            <div>Qty: {item.quantity}</div>
            <div className='text-xs text-gray-500 line-through'>
              MRP: ${item.price} x {item.quantity} = ${item.totalPrice.toFixed(2)}
            </div>
            <div>
              Discounted: ${item.discountedUnitPrice.toFixed(2)} x {item.quantity} = ${item.discountedTotalPrice.toFixed(2)}
            </div>
            <div className='flex gap-2 mt-2'>
              <button
                className='px-2 py-1 border rounded-md cursor-pointer transition-all duration-200 hover:bg-gray-100 hover:scale-105'
                onClick={() => onDecreaseCartItem(item.id)}
              >
                -
              </button>
              <div className='px-3 py-1 border rounded-md min-w-10 text-center font-semibold'>{item.quantity}</div>

              <button
                className='px-2 py-1 border rounded-md cursor-pointer transition-all duration-200 hover:bg-gray-100 hover:scale-105'
                onClick={() => onAddToCart(item.id)}
              >
                +
              </button>
              <button
                className='px-2 py-1 bg-red-500 text-white rounded-md cursor-pointer transition-all duration-200 hover:bg-red-600 hover:scale-105'
                onClick={() => onRemoveFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className='flex flex-col gap-2'>
        <button
          className='w-full bg-green-600 text-white px-4 py-2 rounded-md cursor-pointer transition-all duration-200 hover:bg-green-700 hover:scale-[1.02]'
          onClick={onCheckout}
        >
          Checkout
        </button>
        <button
          className='w-full bg-gray-700 text-white px-4 py-2 rounded-md cursor-pointer transition-all duration-200 hover:bg-gray-800 hover:scale-[1.02]'
          onClick={onClearCart}
        >
          Clear Cart
        </button>
      </div>
    </aside>
  )
}

export default CartSidebar
