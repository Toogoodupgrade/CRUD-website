import React, { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../store"
import { selectCurrentUser } from "../store/userSlice";
import { AiOutlineCheck } from 'react-icons/ai';
import Footer from "../components/footer";
import { selectCartCount, selectCartItems, removeFromCart, clearCart, incrementQuantity, decrementQuantity } from "../store/cartSlice";
import { addOrder } from "../store/ordersSlice";
import { ImCross } from "react-icons/im";
import axios from "axios";
import { updateProduct } from "../store/productSlice";


const Cart: React.FC = () => {

    const currentUser = useSelector(selectCurrentUser)
    const dispatch = useDispatch<AppDispatch>()
    const cartItems = useSelector(selectCartItems)
    const totalAmount = cartItems.reduce((total, item) => total + (item.quantity * item.product_price), 0);
    const [isConfirming, setIsConfirming] = useState(false)
    const cartCount = useSelector(selectCartCount)

    const handleRemoveItem = (productId: number) => {
        dispatch(removeFromCart(productId))
    }

    const handleConfirmOrder = async () => {
        setIsConfirming(false)
        const user_id = currentUser?.user_id
        if (!user_id) {
            alert("Please log in to place an order.")
            return
        }

        const status = "pending"
        const order_date = new Date()

        try {
            for (const item of cartItems) {
                const total_price = item.product_price * item.quantity
                const newOrder = { user_id, product_id: item.product_id, quantity: item.quantity, order_date, total_price, status }

                await dispatch(addOrder(newOrder))  // เพิ่ม order

                // ลด stock
                const res = await axios.patch(`/api/products/reduce-stock/${item.product_id}`, { amount: item.quantity })
                dispatch(updateProduct(res.data))
            }
            alert("สั่งซื้อสำเร็จเรียบร้อย")
            dispatch(clearCart())
        } catch (err: any) {
            alert(err.message || "Failed to place order")
        }
    }


    const handlePayment = () => {
        setIsConfirming(true)
    }
    const handleIncrement = (productId: number) => {
        dispatch(incrementQuantity(productId));
    }

    const handleDecrement = (productId: number) => {
        dispatch(decrementQuantity(productId));
    }


    return (
        <div className="flex flex-col h-full bg-gray-800 text-white">

            <div className="flex justify-between items-center">
                <div className="lg:ml-32 p-4">
                    <h1 className="text-3xl font-semibold">Cart</h1>
                </div>

            </div>
            <div className="flex flex-col lg:flex-row justify-center h-[calc(80vh-13rem)] space-x-8 p-4 w-full mb-8">
                <div className="bg-gray-900 lg:ml-32 w-full lg:w-3/4 rounded-lg p-4 max-h-[70vh] overflow-y-scroll">
                    {cartItems.length === 0 ? (
                        <p>No item in Cart</p>
                    ) : (
                        cartItems.map(item => (
                            <div key={item.product_id} className="flex py-2 p-4 border-b border-white">
                                <div className="flex justify-between w-full">
                                    <div>
                                        <p className="font-semibold">{item.product_name}</p>
                                        <p className="text-sm line-clamp-1">{item.product_detail}</p>
                                        <p className="text-sm text-gray-400">Category: {item.product_category}</p>
                                    </div>
                                    <div className="flex flex-col items-end">
                                        <div className="flex items-center gap-2">
                                            <button
                                                className="px-2 bg-gray-700 hover:bg-gray-800 rounded text-white"
                                                onClick={() => handleDecrement(item.product_id)}
                                            >
                                                -
                                            </button>
                                            <span>{item.quantity}</span>
                                            <button
                                                className="px-2 bg-gray-700 hover:bg-gray-800 rounded text-white"
                                                onClick={() => handleIncrement(item.product_id)}
                                                disabled={item.quantity >= item.product_quantity} // ป้องกันเกิน stock
                                            >
                                                +
                                            </button>
                                        </div>
                                        <p>Price: {item.product_price} ฿</p>
                                    </div>
                                </div>
                                <div className="flex items-center ml-4">
                                    <ImCross
                                        className="text-red-500 cursor-pointer"
                                        onClick={() => handleRemoveItem(item.product_id)}
                                    />
                                </div>
                            </div>
                        ))
                    )}
                </div>
                <div className="bg-gray-900 mr-32 w-full lg:w-1/4 rounded-lg p-4 h-[calc(47vh-13rem)] mt-2 lg:mt-0">
                    <h1 className="text-2xl text-center mb-4 font-semibold">ยอดที่ต้องชำระ</h1>
                    <p>จำนวน {cartCount} รายการ</p>
                    <div className="flex justify-between">
                        <p>ยอดรวม</p>
                        <p className="text-red-500">{(totalAmount).toFixed(2)} ฿</p>
                    </div>
                    <button
                        type="submit"
                        className={`text-white p-4 w-full rounded-lg flex items-center justify-center mt-4 
                        ${cartItems.length === 0 ? "bg-gray-700 cursor-not-allowed" : "bg-green-500 hover:bg-green-700"}`}
                        onClick={handlePayment}
                        disabled={cartItems.length === 0}>
                        <AiOutlineCheck className="mr-1" />
                        ยืนยัน
                    </button>
                </div>
            </div>
            {isConfirming && (
                <div className="fixed inset-0 bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white text-black p-8 rounded-lg text-center w-11/12 sm:w-2/3 md:w-1/2 lg:w-1/3">
                        <p className="mb-2 text-2xl font-semibold">Place order</p>
                        <p className="mb-4">Are You sure you want to place order?</p>
                        <div className="flex gap-4 justify-end">
                            <button
                                onClick={() => setIsConfirming(false)}
                                className="bg-red-500 hover:bg-red-700 text-white p-2 rounded-lg">
                                ยกเลิก
                            </button>
                            <button
                                onClick={handleConfirmOrder}
                                className="bg-blue-500 hover:bg-blue-700 text-white p-2 rounded-lg mr-4">
                                ยืนยัน
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <Footer />

        </div>
    )
}
export default Cart