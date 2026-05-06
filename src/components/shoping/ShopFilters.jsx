const ShopFilters = ({
  categories,
  selectedCategory,
  onCategoryChange,
  maxPrice,
  priceLimit,
  onPriceChange,
}) => {
  return (
    <div className='mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4'>
      <div>
        <label className='mr-2 font-medium'>Filter by category:</label>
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
    </div>
  )
}

export default ShopFilters
