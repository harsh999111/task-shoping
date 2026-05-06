import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../store/slices/productsSlice'
import { addToCart } from '../store/slices/cartSlice'

const ProductPreviewPage = () => {
  const { productId } = useParams()
  const dispatch = useDispatch()
  const { items, status } = useSelector((state) => state.products)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts())
    }
  }, [dispatch, status])

  const product = items.find((item) => item.id === Number(productId))

  if (status === 'loading') {
    return <div className='max-w-5xl mx-auto px-4 py-8'>Loading product...</div>
  }

  if (!product) {
    return (
      <div className='max-w-5xl mx-auto px-4 py-8'>
        <div className='mb-4'>Product not found.</div>
        <Link to='/shop' className='text-blue-700 underline'>Back to Shop</Link>
      </div>
    )
  }

  return (
    <div className='max-w-5xl mx-auto px-4 py-8'>
      <div className='border rounded-lg p-6 bg-white shadow-sm'>
        <div className='text-sm text-gray-500 mb-2'>{product.category}</div>
        <h1 className='text-3xl font-bold mb-3'>{product.title}</h1>
        <p className='text-gray-700 mb-4'>{product.description}</p>
        <div className='mb-1'><span className='font-medium'>Brand:</span> {product.brand}</div>
        <div className='mb-1'><span className='font-medium'>Rating:</span> {product.rating}</div>
        <div className='mb-4'><span className='font-medium'>Price:</span> ${product.price}</div>

        <div className='flex gap-3'>
          <button
            className='bg-blue-600 text-white px-4 py-2 rounded-md'
            onClick={() => dispatch(addToCart(product.id))}
          >
            Add to Cart
          </button>
          <Link to='/cart' className='bg-black text-white px-4 py-2 rounded-md'>Go to Cart</Link>
        </div>
      </div>
    </div>
  )
}

export default ProductPreviewPage
