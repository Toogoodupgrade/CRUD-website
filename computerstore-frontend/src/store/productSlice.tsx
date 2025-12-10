import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit"
import axios from "axios"
import type { RootState } from "./index"

export interface Product {
    product_id: number
    product_name: string
    detail: string
    category: string
    quantity: number
    price: number
    image_url: string
}

interface ProductState {
    products: Product[]
    loading: boolean
    error: string | null
}

const initialState: ProductState = {
    products: [],
    loading: false,
    error: null,
}

const API_URL = "/api/products"

export const fetchProducts = createAsyncThunk("products/fetchProducts", async () => {
    const response = await axios.get<Product[]>(API_URL)
    return response.data
})

export const addProduct = createAsyncThunk("products/addProduct", async (
    newProduct: {
        product_name: string, detail: string, category: string, quantity: number,
        price: number, image_url: string
    }) => {
    const response = await axios.post<Product>(API_URL, newProduct)
    return response.data
})

export const updateProduct = createAsyncThunk("products/updateProduct", async (
    updatedProduct: Product) => {
    const response = await axios.put<Product>(`${API_URL}/${updatedProduct.product_id}`, updatedProduct)
    return response.data
})

export const deleteProduct = createAsyncThunk("products/deleteProduct", async (
    product_id: number) => {
    await axios.delete(`${API_URL}/${product_id}`)
    return product_id
})

const productSlice = createSlice({
    name: "products",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchProducts.fulfilled, (state,action: PayloadAction<Product[]>) => {
                state.loading = false
                state.products = action.payload
            })
            .addCase(fetchProducts.rejected, (state,action) => {
                state.loading = false
                state.error = action.error.message || "Failed to fetch products"
            })
            .addCase(addProduct.fulfilled, (state,action: PayloadAction<Product>) => {
                state.products.push(action.payload)
            })
            .addCase(updateProduct.fulfilled, (state,action: PayloadAction<Product>) => {
                const index = state.products.findIndex(product => product.product_id === action.payload.product_id)
                if (index !== -1){
                    state.products[index] = action.payload
                }
            })
            .addCase(deleteProduct.fulfilled, (state,action: PayloadAction<number>) => {
                state.products = state.products.filter(product => product.product_id !== action.payload)
            })
    }
})

export default productSlice.reducer

export const selectProducts = (state: RootState) => state.products.products
export const selectLoading = (state: RootState) => state.products.loading
export const selectError = (state: RootState) => state.products.error