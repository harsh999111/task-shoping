const ProductCard = ({ product, inCartQuantity, onAddToCart }) => {
  const discount = Number(product.discountPercentage || 0)
  const discountedPrice = Number(product.price * (1 - discount / 100)).toFixed(2)

  return (
    <div className='border rounded-lg p-4 shadow-sm bg-white flex flex-col gap-3'>
      <div className='text-xl font-semibold'>{product.title}</div>
      <div className='text-sm text-gray-600 line-clamp-3'>{product.description}</div>
      <div className='text-sm'>
        <span className='font-medium'>Category:</span> {product.category}
      </div>
      <div className='text-lg font-bold'>${discountedPrice}</div>
      <div className='text-sm text-gray-500 line-through'>MRP: ${product.price}</div>
      <div className='text-sm text-green-700 font-medium'>Product Discount: {discount.toFixed(0)}% OFF</div>
      <div className='text-sm font-medium text-blue-700'>In Cart: {inCartQuantity}</div>
      <button
        className='mt-auto bg-blue-600 text-white px-4 py-2 rounded-md cursor-pointer transition-all duration-200 hover:bg-blue-700 hover:scale-[1.02]'
        onClick={() => onAddToCart(product.id)}
      >
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard
