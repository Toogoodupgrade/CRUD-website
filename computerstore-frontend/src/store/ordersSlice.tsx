import axios from "axios"
import { createSlice, createAsyncThunk, type PayloadAction} from "@reduxjs/toolkit"
import type { RootState } from "./index"

export interface Orders {
    order_id: number
    user_id: number
    product_id: number
    quantity: number
    order_date: Date
    total_price: number
    status: string
}

interface OrderState {
    orders: Orders[]
    loading: boolean
    error: string | null
}

const initialState: OrderState = {
    orders: [],
    loading: false,
    error: null,
}

const API_URL = "/api/Orders"

export const fetchOrders = createAsyncThunk("orders/fetchOrders", async () => {
    const response = await axios.get<Orders[]>(API_URL)
    return response.data
})

export const addOrder = createAsyncThunk("orders/addOrder", async (
    newOrder: {
        user_id: number, product_id: number, quantity: number, order_date: Date,
        total_price: number, status: string
    }) => {
    const response = await axios.post<Orders>(API_URL, newOrder)
    return response.data
})

export const updateOrder = createAsyncThunk("orders/updateOrder", async (
    updatedOrder: Orders) => {
    const response = await axios.put<Orders>(`${API_URL}/${updatedOrder}`, updatedOrder)
    return response.data
})

export const deleteOrder = createAsyncThunk("orders/deleteOrder", async (
    order_id: number) => {
    await axios.delete(`${API_URL}/${order_id}`)
    return order_id
})

const orderSlice = createSlice({
    name: "orders",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchOrders.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchOrders.fulfilled, (state, action: PayloadAction<Orders[]>) => {
                state.loading = false
                state.orders = action.payload
            })
            .addCase(fetchOrders.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message || "Failed to fetch orders"
            })
            .addCase(addOrder.fulfilled, (state, action: PayloadAction<Orders>) => {
                state.orders.push(action.payload)
            })
            .addCase(updateOrder.fulfilled, (state, action: PayloadAction<Orders>) => {
                const index = state.orders.findIndex(order => order.order_id === action.payload.order_id)
                if (index !== -1) {
                    state.orders[index] = action.payload
                }
            })
            .addCase(deleteOrder.fulfilled, (state, action: PayloadAction<number>) => {
                state.orders = state.orders.filter(order => order.order_id !== action.payload)
            })
    }
})

export default orderSlice.reducer

export const selectOrders = (state: RootState) => state.orders.orders
export const selectLoading = (state: RootState) => state.orders.loading
export const selectError = (state: RootState) => state.orders.error