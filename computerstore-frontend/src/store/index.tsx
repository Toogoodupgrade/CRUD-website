import { configureStore } from '@reduxjs/toolkit'
import { useState } from 'react'
import productReducer from "./productSlice"
import userReducer from "./userSlice"
import orderReducer from "./ordersSlice"
import cartReducer from "./cartSlice"

const store = configureStore({
  reducer: {
    products: productReducer,
    users: userReducer,
    orders: orderReducer,
    carts: cartReducer
  }
})

export default store
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
