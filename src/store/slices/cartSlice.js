import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: {},
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const productId = action.payload
      state.items[productId] = (state.items[productId] || 0) + 1
    },
    decreaseCartItem(state, action) {
      const productId = action.payload
      const currentQty = state.items[productId] || 0
      if (currentQty <= 1) {
        delete state.items[productId]
        return
      }
      state.items[productId] = currentQty - 1
    },
    removeFromCart(state, action) {
      delete state.items[action.payload]
    },
    clearCart(state) {
      state.items = {}
    },
  },
})

export const { addToCart, decreaseCartItem, removeFromCart, clearCart } = cartSlice.actions
export default cartSlice.reducer
