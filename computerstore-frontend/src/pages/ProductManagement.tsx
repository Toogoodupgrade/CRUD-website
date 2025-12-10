import React, { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../store"
import Footer from "../components/footer";
import { deleteProduct, fetchProducts, selectError, selectLoading, selectProducts, type Product } from "../store/productSlice";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


const ProductManagement: React.FC = () => {
    const navigate = useNavigate()
    const products = useSelector(selectProducts)
    const loading = useSelector(selectLoading)
    const error = useSelector(selectError)

    const dispatch = useDispatch<AppDispatch>()

    const [deleteID,setDeleteID] = useState<number | null>(null)
    const [isConfirming, setIsConfirming] = useState(false)

    useEffect(() => {
        dispatch(fetchProducts())
    }, [dispatch])

    if (loading) return <p className="text-center text-gray-600">Loading ...</p>
    if (error) return <p className="text-center text-red-600">Error: {error}.</p>

    if (!Array.isArray(products)) {
        return <p className="text-center text-red-600">Error: Received invalid data from the server</p>
    }

    const handleAdd = () => {
        navigate("/admin/productform", { state: { mode: "Add" } })
    }

    const handleEdit = (product: Product) => {
        navigate("/admin/productform", { state: { mode: "Edit", productToEdit: product } })
    }
    const handleDelete = (product_id: number) => {
        setDeleteID(product_id)
        setIsConfirming(true)
    }
    const handleDeleteConfirm = () => {
        if (!deleteID){
            return
        }
        setIsConfirming(false)
        dispatch(deleteProduct(deleteID))
    }


    return (
        <div className="flex flex-col h-full bg-gray-800 text-white">

            {/* title bar ของหน้า Profile */}
            <div className="flex justify-between items-center">
                <div className="ml-4 lg:ml-32 p-4">
                    <h1 className="text-3xl font-semibold">Manage Product</h1>
                </div>
                <div className="mr-4 lg:mr-32 p-4 space-x-4">
                    <button className="p-4 bg-blue-500 hover:bg-blue-700 text-white" onClick={handleAdd}>
                        Add
                    </button>
                </div>
            </div>

            <main className="flex p-4 h-[calc(78vh-13rem)] overflow-hidden">
                <div className="w-full space-y-4 p-4 m-4 overflow-y-scroll">
                    <table className="text-center mx-auto table-fixed">
                        <thead>
                            <tr className="bg-gray-500 border">
                                <th className="p-2 text-lg w-[5%]">Id</th>
                                <th className="p-2 text-lg w-[25%]">Name</th>
                                <th className="p-2 text-lg w-[35%]">Detail</th>
                                <th className="p-2 text-lg w-[10%]">Category</th>
                                <th className="p-2 text-lg w-[5%]">Quantity</th>
                                <th className="p-2 text-lg w-[5%]">Price</th>
                                <th className="p-2 text-lg w-[5%]">Image URL</th>
                                <th className="p-2 text-lg w-[10%]">Action</th>
                            </tr>
                        </thead>
                        <tbody className="border">
                            {products.length === 0 &&
                                <tr>
                                    <td colSpan={8} className="text-center text-red-600">No Products found.</td>
                                </tr>}
                            {products.map(product => (
                                <tr key={product.product_id}>
                                    <td className="p-1">{product.product_id}</td>
                                    <td className="p-1 truncate">{product.product_name}</td>
                                    <td className="p-1 truncate">{product.detail}</td>
                                    <td className="p-1">{product.category}</td>
                                    <td className="p-1">{product.quantity}</td>
                                    <td className="p-1">{product.price}</td>
                                    <td className="p-1 max-w-xs overflow-x-auto whitespace-nowrap max-w-50">{product.image_url}</td>
                                    <td className="space-x-4 p-1">
                                        <button className="text-blue-300 hover:text-blue-600 underline p-1"
                                            onClick={() => handleEdit(product)}>Edit</button>

                                        <button className="p-1 text-red-400 hover:text-red-700 underline"
                                            onClick={() => handleDelete(product.product_id)}>Delete</button>
                                    </td>
                                </tr>))}
                        </tbody>
                    </table>
                </div>
            </main>
            {isConfirming && (
                <div className="fixed inset-0 bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white text-black p-8 rounded-lg text-center w-full sm:w-1/2 lg:w-1/3">
                        <p className="mb-2 text-2xl font-semibold">Delete Product</p>
                        <p className="mb-4">Are You sure you want to delete this Product ?</p>
                        <div className="flex gap-4 justify-end">
                            <button
                                onClick={() => setIsConfirming(false)}
                                className="bg-red-500 hover:bg-red-700 text-white p-2 rounded-lg">
                                ยกเลิก
                            </button>
                            <button
                                onClick={handleDeleteConfirm}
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

export default ProductManagement