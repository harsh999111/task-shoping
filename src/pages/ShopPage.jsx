import { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import ProductCard from '../components/shoping/ProductCard'
import ShopFilters from '../components/shoping/ShopFilters'
import {
  fetchProducts,
  resetFilters,
  setCategory,
  setMaxPrice,
  setMinRating,
  setSearch,
} from '../store/slices/productsSlice'
import { addToCart } from '../store/slices/cartSlice'

const ShopPage = () => {
  const dispatch = useDispatch()
  const [showFilters, setShowFilters] = useState(false)
  const { items, status, error, filters, priceBounds } = useSelector((state) => state.products)
  const cart = useSelector((state) => state.cart.items)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts())
    }
  }, [dispatch, status])

  const categories = useMemo(
    () => ['all', ...new Set(items.map((item) => item.category))],
    [items]
  )

  const filteredProducts = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory = filters.category === 'all' || item.category === filters.category
      const matchesPrice = item.price <= Number(filters.maxPrice)
      const matchesRating = Number(item.rating) >= Number(filters.minRating)
      const query = filters.search.trim().toLowerCase()
      const matchesSearch =
        query.length === 0 ||
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)

      return matchesCategory && matchesPrice && matchesRating && matchesSearch
    })
  }, [items, filters])

  return (
    <div className='max-w-7xl mx-auto px-4 py-6'>
      <div className='flex items-center justify-between mb-6'>
        <h1 className='text-2xl font-bold'>Store - Shop</h1>
        <button
          className='bg-black text-white px-4 py-2 rounded-md'
          onClick={() => setShowFilters(true)}
        >
          Open Filters
        </button>
      </div>

      <div className='mb-4 text-sm text-gray-700'>
        Showing {filteredProducts.length} of {items.length} products
      </div>

      <ShopFilters
        isOpen={showFilters}
        categories={categories}
        selectedCategory={filters.category}
        onCategoryChange={(value) => dispatch(setCategory(value))}
        maxPrice={priceBounds.max}
        priceLimit={filters.maxPrice}
        onPriceChange={(value) => dispatch(setMaxPrice(value))}
        minRating={filters.minRating}
        onMinRatingChange={(value) => dispatch(setMinRating(value))}
        searchText={filters.search}
        onSearchChange={(value) => dispatch(setSearch(value))}
        onClose={() => setShowFilters(false)}
        onReset={() => dispatch(resetFilters())}
      />

      {status === 'loading' && (
        <div className='mb-4 rounded-md bg-blue-50 text-blue-700 px-4 py-3 font-medium'>
          Loading products...
        </div>
      )}

      {error && <div className='text-red-600 mb-4'>{error}</div>}

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'>
        {status !== 'loading' &&
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              inCartQuantity={cart[product.id] || 0}
              onAddToCart={(id) => dispatch(addToCart(id))}
            />
          ))}
      </div>

      {status !== 'loading' && filteredProducts.length === 0 && (
        <div className='text-center text-gray-600 font-medium py-8'>
          No products found for selected filters.
        </div>
      )}
    </div>
  )
}

export default ShopPage
