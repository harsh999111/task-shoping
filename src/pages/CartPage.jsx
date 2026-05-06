import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  addToCart,
  clearCart,
  decreaseCartItem,
  removeFromCart,
} from '../store/slices/cartSlice'

const CartPage = () => {
  const dispatch = useDispatch()
  const cart = useSelector((state) => state.cart.items)
  const products = useSelector((state) => state.products.items)

  const cartItems = Object.entries(cart)
    .map(([productId, quantity]) => {
      const product = products.find((item) => item.id === Number(productId))
      if (!product) return null

      return {
        ...product,
        quantity,
        subtotal: product.price * quantity,
      }
    })
    .filter(Boolean)

  const subtotal = cartItems.reduce((sum, item) => sum + item.subtotal, 0)
  const total = subtotal

  return (
    <div className='max-w-5xl mx-auto px-4 py-8'>
      <div className='flex justify-between items-center mb-6'>
        <h1 className='text-2xl font-bold'>Cart Page</h1>
        <Link to='/shop' className='text-blue-700 underline'>Continue Shopping</Link>
      </div>

      {cartItems.length === 0 && (
        <div className='border rounded-md p-6 bg-gray-50'>
          <p className='mb-3'>Your cart is empty.</p>
          <Link to='/shop' className='bg-black text-white px-4 py-2 rounded-md'>Go to Shop</Link>
        </div>
      )}

      {cartItems.length > 0 && (
        <>
          <div className='space-y-3 mb-6'>
            {cartItems.map((item) => (
              <div key={item.id} className='border rounded-md p-4 bg-white'>
                <div className='font-semibold'>{item.title}</div>
                <div className='text-sm text-gray-600 mb-2'>${item.price} each</div>
                <div className='text-sm mb-2'>Subtotal: ${item.subtotal.toFixed(2)}</div>
                <div className='flex gap-2'>
                  <button className='px-3 py-1 border rounded-md' onClick={() => dispatch(decreaseCartItem(item.id))}>-</button>
                  <div className='px-3 py-1 border rounded-md min-w-10 text-center'>{item.quantity}</div>
                  <button className='px-3 py-1 border rounded-md' onClick={() => dispatch(addToCart(item.id))}>+</button>
                  <button
                    className='px-3 py-1 bg-red-500 text-white rounded-md'
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className='border rounded-md p-4 bg-gray-50'>
            <div className='mb-1'>Sub Total: ${subtotal.toFixed(2)}</div>
            <div className='font-semibold mb-4'>Total: ${total.toFixed(2)}</div>
            <button className='bg-gray-900 text-white px-4 py-2 rounded-md' onClick={() => dispatch(clearCart())}>
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default CartPage
