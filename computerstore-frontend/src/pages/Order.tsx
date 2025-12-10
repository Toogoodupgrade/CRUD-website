import React, { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../store"
import { fetchOrders, selectError, selectLoading, selectOrders } from "../store/ordersSlice";
import Footer from "../components/footer";
import { FaFileDownload } from "react-icons/fa";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable"

const Order: React.FC = () => {

    const dispatch = useDispatch<AppDispatch>()
    const orders = useSelector(selectOrders)
    const loading = useSelector(selectLoading)
    const error = useSelector(selectError)


    useEffect(() => {
        dispatch(fetchOrders())
    }, [dispatch])


    if (loading) return <p className="text-center text-gray-600">Loading ...</p>
    if (error) return <p className="text-center text-red-600">Error: {error}</p>


    const handleDownloadPDF = () => {
        const doc = new jsPDF()

        doc.setFontSize(18)
        doc.text("Order List", 14, 22)

        const tableColumn = ["Order_ID", "Product_ID", "Quantity", "Order_Date", "Total_Price"]
        const tableRows: any[] = []

        orders.forEach(order => {
            const orderData = [
                order.order_id,
                order.product_id,
                order.quantity,
                new Date(order.order_date).toLocaleDateString(),
                order.total_price
            ]
            tableRows.push(orderData)
        })
        autoTable(doc, {
            head: [tableColumn],
            body: tableRows,
            startY: 27,
            styles: { fontSize: 10 },
            headStyles: { fillColor: [52, 73, 94] },
        }

        )
        doc.save("orders.pdf")
    }

    return (
        <div className="flex flex-col bg-gray-800 text-white">

            <div className="flex justify-between items-center">
                <div className="ml-16 lg:ml-32 p-4">
                    <h1 className="text-3xl font-semibold">All Orders</h1>
                </div>
                <div className="mr-16 lg:mr-32 p-4 space-x-4">
                    <button className="p-4 bg-green-500 hover:bg-green-700 text-white flex items-center"
                        onClick={handleDownloadPDF}><FaFileDownload className="mr-1" /> PDF</button>
                </div>
            </div>

            <main className="flex p-4 h-[calc(80vh-13rem)] overflow-hidden">
                <div className="w-full space-y-4 p-4 m-4 overflow-y-scroll">
                    <table className="text-center mx-auto border table-fixed">
                        <thead>
                            <tr className="bg-gray-500 border">
                                <th className="p-2 text-lg w-[10%]">Order Id</th>
                                <th className="p-2 text-lg w-[10%]">User Id</th>
                                <th className="p-2 text-lg w-[10%]">Product Id</th>
                                <th className="p-2 text-lg w-[10%]">Quantity</th>
                                <th className="p-2 text-lg w-[20%]">Order Date</th>
                                <th className="p-2 text-lg w-[20%]">Total Price</th>
                                <th className="p-2 text-lg w-[20%]">Status</th>
                            </tr>
                        </thead>
                        <tbody className="">
                            {orders.map(order => (
                                <tr key={order.order_id}>
                                    <td className="p-1">{order.order_id}</td>
                                    <td className="p-1">{order.user_id}</td>
                                    <td className="p-1">{order.product_id}</td>
                                    <td className="p-1">{order.quantity}</td>
                                    <td className="p-1">{new Date(order.order_date).toLocaleDateString()}</td>
                                    <td className="p-1">{order.total_price}</td>
                                    <td className="p-1">{order.status}</td>
                                </tr>))}
                        </tbody>
                    </table>
                </div>
            </main>

            <Footer />

        </div>
    )
}

export default Order