import axios from "axios"
import type { RootState } from "./index"
import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit"

export interface User {
    user_id: number
    first_name: string
    last_name: string
    password: string
    house_no: string
    province: string
    district: string
    subdistrict: string
    postcode: number
    road: string
    role: string
}

interface UserState {
    users: User[]
    loading: boolean
    error: string | null
    currentUserID: number | null
    currentUser: User | null
    token: string | null
}

interface LoginResponse {
    user: User
    token: string
}


const initialState: UserState = {
    users: [],
    loading: false,
    error: null,
    currentUserID: null,
    currentUser: null,
    token: localStorage.getItem("token"),
}

const API_URL = "/api/users"

export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
    const response = await axios.get<User[]>(API_URL)
    return response.data
})

export const addUser = createAsyncThunk("users/addUser", async (
    newUser: {
        first_name: string, last_name: string, password: string, house_no: string, province: string,
        district: string, subdistrict: string, postcode: number, road: string, role: string
    }) => {
    const response = await axios.post<User>(API_URL, newUser)
    return response.data
})

export const updateUser = createAsyncThunk("users/updateUser", async (
    updatedUser: User) => {
    const response = await axios.put<User>(`${API_URL}/${updatedUser.user_id}`, updatedUser)
    return response.data
})

export const deleteUser = createAsyncThunk("users/deleteUser", async (
    user_id: number) => {
    await axios.delete(`${API_URL}/${user_id}`)
    return user_id
})

export const loginUser = createAsyncThunk<LoginResponse, { first_name: string; password: string }>(
    "users/loginUser",
    async (credential, { rejectWithValue }) => {
        try {
            const response = await axios.post("http://localhost:3000/auth/login", credential);
            return response.data;
        }
        catch (error: any) {
            if (error.response) {
                return rejectWithValue(error.response?.data?.message || "ชื่อผู้ใช้หรือรหัสไม่ถูกต้อง");
            }
            return rejectWithValue("เกิดข้อผิดพลาดในการเชื่อมต่อกับเซิร์ฟเวอร์");
        }
    }
);

const userSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        logout: (state) => {
            state.currentUserID = null
            state.users = []
            state.token = null
            state.currentUser = null
            localStorage.removeItem("token")
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchUsers.fulfilled, (state, action: PayloadAction<User[]>) => {
                state.loading = false
                state.users = action.payload
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message || "Failed to fetch users"
            })
            .addCase(addUser.fulfilled, (state, action: PayloadAction<User>) => {
                state.users.push(action.payload)
            })
            .addCase(updateUser.fulfilled, (state, action: PayloadAction<User>) => {
                const index = state.users.findIndex(user => user.user_id === action.payload.user_id)
                if (index !== -1) {
                    state.users[index] = action.payload
                }
                if (state.currentUserID === action.payload.user_id) {
                    state.currentUser = action.payload
                }
            })
            .addCase(deleteUser.fulfilled, (state, action: PayloadAction<number>) => {
                state.users = state.users.filter(user => user.user_id !== action.payload)
            })

            .addCase(loginUser.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(loginUser.fulfilled, (state, action: PayloadAction<LoginResponse>) => {
                state.loading = false;

                state.currentUser = action.payload.user;
                state.currentUserID = action.payload.user.user_id;
                state.token = action.payload.token;

                localStorage.setItem("token", action.payload.token);
            })


            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload as string
            })
    }
})

export const selectCurrentUser = (state: RootState) => state.users.currentUser

export const { logout } = userSlice.actions

export default userSlice.reducer
export const selectUsers = (state: RootState) => state.users.users
export const selectLoading = (state: RootState) => state.users.loading
export const selectError = (state: RootState) => state.users.error