import React, { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../store"
import Footer from "../components/footer";
import { addProduct, updateProduct, type Product } from "../store/productSlice";
import { useLocation, useNavigate } from "react-router-dom";
import { AiOutlineClose, AiOutlineCheck } from "react-icons/ai";

interface LocationState {
    mode: "Add" | "Edit"
    productToEdit?: Product
}

const ProductForm: React.FC = () => {
    const location = useLocation()
    const navigate = useNavigate()

    const dispatch = useDispatch<AppDispatch>()
    const state = location.state as LocationState
    if (!state || !state.mode) {
        return <p>Error: Invalid navigation state</p>
    }

    const { mode, productToEdit } = state
    const [product_name, setProduct_Name] = useState(productToEdit?.product_name || "")
    const [detail, setDetail] = useState(productToEdit?.detail || "")
    const [category, setCategory] = useState(productToEdit?.category || "")
    const [quantity, setQuantity] = useState(productToEdit?.quantity || 0)
    const [price, setPrice] = useState(productToEdit?.price || 0)
    const [image_url, setImage_Url] = useState(productToEdit?.image_url || "")

    const [isConfirming, setIsConfirming] = useState(false)

    useEffect(() => {
        console.log("Selected Product: ", productToEdit);
    }, [productToEdit, mode])

    const handleCancelEdit = () => {
        setProduct_Name(productToEdit?.product_name || "");
        setDetail(productToEdit?.detail || "");
        setCategory(productToEdit?.category || "");
        setQuantity(productToEdit?.quantity || 0);
        setPrice(productToEdit?.price || 0);
        setImage_Url(productToEdit?.image_url || "");
        navigate("/admin/manageProduct")
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            if (mode === "Edit") {
                if (!productToEdit?.product_id) {
                    console.error("Product ID is missing for editing.");
                    return;
                }
                console.log("Try Edit")
                await dispatch(updateProduct({
                    product_id: productToEdit?.product_id, product_name, detail, category, quantity, price, image_url
                })).unwrap()
            }
            else {
                await dispatch(addProduct({ product_name, detail, category, quantity, price, image_url })).unwrap()
            }
            setIsConfirming(false)
            navigate("/admin/manageProduct")
        }
        catch (error) {
            console.error('Failed to save the product:', error);
        }
    }


    return (
        <div className="flex flex-col h-full bg-gray-800 text-white">

            <div className="flex justify-between items-center">
                <div className="ml-16 lg:ml-32 p-4">
                    <h1 className="text-3xl font-semibold">{mode}</h1>
                </div>
                <div className="mr-32 p-4 space-x-4">
                </div>
            </div>
            <div className={`flex flex-col p-4 sm:p-6 lg:px-48 px-6`}>
                <div className="w-full space-y-4 p-4 m-4 mr-32 border border-white rounded-lg">
                    <p className="text-lg font-semibold">สินค้า</p>
                    <div className="flex w-full gap-1 items-center">
                        <label className="w-34 text-right">Name:</label>
                        <input type="text" value={product_name} onChange={(e) => setProduct_Name(e.target.value)} className="p-3 border border-1 bg-gray-500 rounded-lg w-full" placeholder="Enter Product Name"></input>
                    </div>
                    <div className="flex w-full gap-1 items-center">
                        <label className="w-34 text-right">Detail:</label>
                        <input type="text" value={detail} onChange={(e) => setDetail(e.target.value)} className="p-3 border border-1 bg-gray-500 rounded-lg w-full" placeholder="Enter Product Detail"></input>
                    </div>
                    <div className="flex w-full gap-1 items-center">
                        <label className="w-34 text-right">Category:</label>
                        <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} className="p-3 border border-1 bg-gray-500 rounded-lg w-full" placeholder="Enter Product Category"></input>
                    </div>
                    <div className="flex w-full gap-1 items-center">
                        <label className="w-34 text-right">Stock Quantity:</label>
                        <input type="number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} className="p-3 border border-1 bg-gray-500 rounded-lg w-full" placeholder="Enter Stock Quantity"></input>
                    </div>
                    <div className="flex w-full gap-1 items-center">
                        <label className="w-34 text-right">Price:</label>
                        <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} minLength={5} className="p-3 border border-1 bg-gray-500 rounded-lg w-full" placeholder="Enter Price"></input>
                    </div>
                    <div className="flex w-full gap-1 items-center">
                        <label className="w-34 text-right">Image URL:</label>
                        <input type="text" value={image_url} onChange={(e) => setImage_Url(e.target.value)} className="p-3 border border-1 bg-gray-500 rounded-lg w-full" placeholder="Enter Image URL"></input>
                    </div>
                </div>

                <div className="flex gap-4 justify-end">
                    <button type="button" onClick={handleCancelEdit} className="max-w-[200px] text-white bg-red-500 hover:bg-red-700 p-4 w-1/2 rounded-lg mr-2 flex items-center justify-center"><AiOutlineClose className="mr-1" />ยกเลิก</button>
                    <button type="submit" onClick={() => setIsConfirming(true)} className="max-w-[200px] text-white bg-blue-500 hover:bg-blue-700 p-4 w-1/2 rounded-lg ml-2 flex items-center justify-center"><AiOutlineCheck className="mr-1" />ยืนยัน</button>
                </div>
            </div>

            {isConfirming && (
                <div className="fixed inset-0 bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white text-black p-8 rounded-lg text-center w-full sm:w-1/2 lg:w-1/3">
                        <p className="mb-2 text-2xl font-semibold">Save Product</p>
                        <p className="mb-4">Are You sure you want to save Product ?</p>
                        <div className="flex gap-4 justify-end">
                            <button
                                onClick={() => setIsConfirming(false)}
                                className="bg-red-500 hover:bg-red-700 text-white p-2 rounded-lg">
                                ยกเลิก
                            </button>
                            <button
                                onClick={handleSubmit}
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

export default ProductForm