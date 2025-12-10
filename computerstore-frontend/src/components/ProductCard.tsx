import React from "react"
import { Link } from "react-router-dom"

const ProductCard: React.FC = () => {


    return(
        <div className="h-screen flex items-center justify-center bg-blue-200">
            <div className="flex flex-col items-center justify-center bg-white p-4 max-w-md w-full">
                <p className="text-2xl font-bold mb-8">Card</p>
                <div className="flex flex-col w-full mb-2">
                    <p className="text-xl font-semibold">product detail</p>
                    <button type="submit" className="text-white text-center w-full bg-blue-500 hover:bg-blue-700 p-4">ใส่ตะกร้า</button>
                </div>
                
            </div>

        </div>
    )
}

export default ProductCard