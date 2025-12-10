import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { type UseDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from "./store"
import { useLocation } from 'react-router-dom'
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Profile from "./pages/Profile"
import Header from './components/header'
import Order from './pages/Order'
import ProductManagement from './pages/ProductManagement'
import Cart from "./pages/Cart"
import ProductForm from './pages/ProductForm'
import AdminRoute from './AdminRoute'
import Unauthorized from './pages/Unauthorized'


const Layout: React.FC = () => {
  const location = useLocation()
  const hideHeaderRoutes = ["/", "/register"]

  return (
    <div className="min-h-screen flex flex-col">
      {!hideHeaderRoutes.includes(location.pathname) && <Header />}
      {/* <Header /> */}
      <div className='flex-1 overflow-y-auto'>
        <Routes>
          <Route path='/' element={<Login />}></Route>
          <Route path="/home" element={<Home />}></Route>
          <Route path="/register" element={<Register />}></Route>
          <Route path="/admin/manageProduct" element={<AdminRoute>
            <ProductManagement />
          </AdminRoute>}></Route>
          <Route path="/admin/productform" element={<AdminRoute>
            <ProductForm />
          </AdminRoute>}></Route>
          <Route path="/admin/order" element={<AdminRoute>
            <Order />
          </AdminRoute>}></Route>
          <Route path="/profile" element={<Profile />}></Route>
          <Route path="/cart" element={<Cart />}></Route>
          <Route path="/unauthorized" element={<Unauthorized />} />

        </Routes>
      </div>
    </div>
  )
}

function App() {
  return (

    <>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </>
  )
}

export default App
