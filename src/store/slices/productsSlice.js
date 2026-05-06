import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  status: 'idle',
  error: '',
  filters: {
    search: '',
    category: 'all',
    maxPrice: 1000,
    minRating: 0,
  },
  priceBounds: {
    min: 0,
    max: 1000,
  },
}

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
  const response = await fetch('https://dummyjson.com/products')
  if (!response.ok) {
    throw new Error('Failed to fetch products')
  }

  const result = await response.json()
  return result.products || []
})

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearch(state, action) {
      state.filters.search = action.payload
    },
    setCategory(state, action) {
      state.filters.category = action.payload
    },
    setMaxPrice(state, action) {
      state.filters.maxPrice = Number(action.payload)
    },
    setMinRating(state, action) {
      state.filters.minRating = Number(action.payload)
    },
    resetFilters(state) {
      state.filters = {
        search: '',
        category: 'all',
        maxPrice: state.priceBounds.max,
        minRating: 0,
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading'
        state.error = ''
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        const products = action.payload
        const highestPrice = Math.max(...products.map((item) => item.price), 1000)
        state.status = 'succeeded'
        state.items = products
        state.priceBounds = {
          min: 0,
          max: highestPrice,
        }
        if (state.filters.maxPrice === initialState.filters.maxPrice || state.filters.maxPrice > highestPrice) {
          state.filters.maxPrice = highestPrice
        }
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message || 'Failed to fetch products'
      })
  },
})

export const { setSearch, setCategory, setMaxPrice, setMinRating, resetFilters } =
  productsSlice.actions

export default productsSlice.reducer
