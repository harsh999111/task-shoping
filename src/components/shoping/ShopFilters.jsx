const ShopFilters = ({
  isOpen,
  categories,
  selectedCategory,
  onCategoryChange,
  maxPrice,
  priceLimit,
  onPriceChange,
  minRating,
  onMinRatingChange,
  searchText,
  onSearchChange,
  onClose,
  onReset,
}) => {
  if (!isOpen) return null

  return (
    <div className='fixed inset-0 z-20 bg-black/40 flex items-end sm:items-center justify-center'>
      <div className='bg-white w-full sm:w-[32rem] rounded-t-2xl sm:rounded-2xl p-5 space-y-4'>
        <div className='flex justify-between items-center'>
          <h2 className='text-lg font-semibold'>Product Filters</h2>
          <button className='px-2 py-1 rounded-md bg-gray-100' onClick={onClose}>Close</button>
        </div>

        <div>
          <label className='font-medium'>Search</label>
          <input
            className='border rounded-md px-3 py-2 w-full mt-2'
            value={searchText}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder='Search by title or description'
          />
        </div>

        <div>
          <label className='font-medium'>Category</label>
          <select
            className='border rounded-md px-3 py-2 w-full mt-2'
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className='font-medium'>Price range: up to ${priceLimit}</label>
          <input
            type='range'
            min='0'
            max={maxPrice}
            value={priceLimit}
            onChange={(e) => onPriceChange(Number(e.target.value))}
            className='w-full mt-3'
          />
        </div>

        <div>
          <label className='font-medium'>Minimum Rating: {minRating}+</label>
          <input
            type='range'
            min='0'
            max='5'
            step='0.5'
            value={minRating}
            onChange={(e) => onMinRatingChange(Number(e.target.value))}
            className='w-full mt-3'
          />
        </div>

        <div className='flex gap-2'>
          <button className='w-full bg-gray-200 py-2 rounded-md' onClick={onReset}>Reset</button>
          <button className='w-full bg-black text-white py-2 rounded-md' onClick={onClose}>Apply</button>
        </div>
      </div>
    </div>
  )
}

export default ShopFilters
