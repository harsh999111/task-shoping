import { useEffect, useMemo, useState } from 'react'
import CartSidebar from './shoping/CartSidebar'
import ProductCard from './shoping/ProductCard'
import ShopFilters from './shoping/ShopFilters'

const COUPON_50_OFF = 'SAVE50'

const Shoping = () => {
  const [data, setData] = useState([])
  const [error, setError] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [cart, setCart] = useState({})
  const [maxPrice, setMaxPrice] = useState(1000)
  const [isLoading, setIsLoading] = useState(true)
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState('')
  const [couponError, setCouponError] = useState('')

  useEffect(() => {
    let isMounted = true

    const fetchData = async () => {
      try {
        setIsLoading(true)
        const response = await fetch('https://dummyjson.com/products')
        const result = await response.json()

        if (isMounted) {
          setData(result.products)
          const highestPrice = Math.max(...result.products.map((item) => item.price), 0)
          setMaxPrice(highestPrice)
          setError('')
        }
      } catch {
        if (isMounted) {
          setError('Failed to fetch products')
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    fetchData()

    return () => {
      isMounted = false
    }
  }, [])

  const categories = useMemo(
    () => ['all', ...new Set(data.map((item) => item.category))],
    [data]
  )

  const highestAvailablePrice = useMemo(
    () => Math.max(...data.map((item) => item.price), 1000),
    [data]
  )

  const filteredProducts = useMemo(() => {
    return data.filter((item) => {
      const matchCategory = selectedCategory === 'all' || item.category === selectedCategory
      const matchPrice = item.price <= Number(maxPrice)
      return matchCategory && matchPrice
    })
  }, [data, selectedCategory, maxPrice])

  const addToCart = (productId) => {
    setCart((prevCart) => ({
      ...prevCart,
      [productId]: (prevCart[productId] || 0) + 1,
    }))
  }

  const decreaseCartItem = (productId) => {
    setCart((prevCart) => {
      const currentQty = prevCart[productId] || 0
      if (currentQty <= 1) {
        const updatedCart = { ...prevCart }
        delete updatedCart[productId]
        return updatedCart
      }

      return {
        ...prevCart,
        [productId]: currentQty - 1,
      }
    })
  }

  const removeFromCart = (productId) => {
    setCart((prevCart) => {
      const updatedCart = { ...prevCart }
      delete updatedCart[productId]
      return updatedCart
    })
  }

  const clearCart = () => {
    setCart({})
  }

  const totalCartItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0)

  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .map(([productId, quantity]) => {
        const product = data.find((item) => item.id === Number(productId))
        if (!product) return null

        return {
          ...product,
          quantity,
          discountedUnitPrice: product.price * (1 - (product.discountPercentage || 0) / 100),
          totalPrice: product.price * quantity,
          discountedTotalPrice:
            product.price * (1 - (product.discountPercentage || 0) / 100) * quantity,
        }
      })
      .filter(Boolean)
  }, [cart, data])

  const totalCartAmount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.discountedTotalPrice, 0),
    [cartItems]
  )

  const couponDiscountAmount = useMemo(
    () => (appliedCoupon === COUPON_50_OFF ? totalCartAmount * 0.5 : 0),
    [appliedCoupon, totalCartAmount]
  )

  const finalPayableAmount = useMemo(
    () => totalCartAmount - couponDiscountAmount,
    [totalCartAmount, couponDiscountAmount]
  )

  const applyCoupon = () => {
    const normalizedCode = couponCode.trim().toUpperCase()
    if (normalizedCode === COUPON_50_OFF) {
      setAppliedCoupon(COUPON_50_OFF)
      setCouponError('')
      return
    }

    setAppliedCoupon('')
    setCouponError('Invalid coupon code')
  }

  const handleCheckout = () => {
    if (totalCartItems === 0) {
      alert('Your cart is empty')
      return
    }

    alert(`Checkout successful! Total amount: $${finalPayableAmount.toFixed(2)}`)
    clearCart()
    setCouponCode('')
    setAppliedCoupon('')
    setCouponError('')
  }

  return (
    <div className='max-w-7xl mx-auto px-4 py-6'>
      <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6'>
        <h1 className='text-2xl font-bold'>Shopping Products</h1>
        <div className='px-4 py-2 rounded-md bg-black text-white font-medium'>
          Cart Items: {totalCartItems}
        </div>
      </div>

      <ShopFilters
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        maxPrice={highestAvailablePrice}
        priceLimit={maxPrice}
        onPriceChange={setMaxPrice}
      />

      {error && <div className='text-red-600 mb-4'>{error}</div>}

      {isLoading && (
        <div className='mb-4 rounded-md bg-blue-50 text-blue-700 px-4 py-3 font-medium'>
          Loading products...
        </div>
      )}

      <div className='grid grid-cols-1 lg:grid-cols-4 gap-5'>
        <div className='lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'>
          {!isLoading &&
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                inCartQuantity={cart[product.id] || 0}
                onAddToCart={addToCart}
              />
            ))}

          {!isLoading && filteredProducts.length === 0 && (
            <div className='col-span-full text-center text-gray-600 font-medium py-8'>
              No products found for selected filters.
            </div>
          )}
        </div>

        <CartSidebar
          totalCartItems={totalCartItems}
          totalCartAmount={totalCartAmount}
          couponDiscountAmount={couponDiscountAmount}
          finalPayableAmount={finalPayableAmount}
          couponCode={couponCode}
          onCouponCodeChange={(value) => {
            setCouponCode(value)
            setCouponError('')
          }}
          onApplyCoupon={applyCoupon}
          appliedCoupon={appliedCoupon}
          couponError={couponError}
          cartItems={cartItems}
          onDecreaseCartItem={decreaseCartItem}
          onAddToCart={addToCart}
          onRemoveFromCart={removeFromCart}
          onCheckout={handleCheckout}
          onClearCart={clearCart}
        />
      </div>
    </div>
  )
}

export default Shoping
