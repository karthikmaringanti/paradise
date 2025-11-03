import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [], // {id, name, price, image, quantity}
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const item = action.payload
      const existing = state.items.find((i) => i.id === item.id)
      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({ ...item, quantity: 1 })
      }
    },
    incrementQty: (state, action) => {
      const id = action.payload
      const existing = state.items.find((i) => i.id === id)
      if (existing) existing.quantity += 1
    },
    decrementQty: (state, action) => {
      const id = action.payload
      const existing = state.items.find((i) => i.id === id)
      if (existing && existing.quantity > 1) existing.quantity -= 1
    },
    removeItem: (state, action) => {
      const id = action.payload
      state.items = state.items.filter((i) => i.id !== id)
    },
    clearCart: (state) => {
      state.items = []
    },
  },
})

export const { addItem, incrementQty, decrementQty, removeItem, clearCart } = cartSlice.actions

export const selectItems = (state) => state.cart.items
export const selectTotalCount = (state) => state.cart.items.reduce((sum, i) => sum + i.quantity, 0)
export const selectTotalCost = (state) => state.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0)

export default cartSlice.reducer