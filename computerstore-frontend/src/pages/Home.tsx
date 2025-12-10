import React, { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch } from "../store"
import { fetchProducts, selectProducts, type Product } from "../store/productSlice"
import Promotionimage3 from "../assets/Promotion_3.jpg"
import Promotionimage5 from "../assets/Promotion_5.jpg"
import Promotionimage1 from "../assets/Promotion_1.jpg"
import Promotionimage2 from "../assets/Promotion_2.jpg"
import Footer from "../components/footer"
import { addToCart } from "../store/cartSlice"
import type { CartItem } from "../store/cartSlice"


const Home: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>()
    const products = useSelector(selectProducts)
    const [currentPage, setCurrentPage] = useState(1)
    const productsPerPage = 8
    const [selectedCategory, setSelectedCategory] = useState("All");

    useEffect(() => {
        dispatch(fetchProducts())
    }, [dispatch])

    if (!Array.isArray(products)) {
        return <p className="text-center text-red-600">Error: Received invalid data from the server</p>
    }
    const filteredProducts =
        selectedCategory === "All"
            ? products
            : products.filter(product => product.category === selectedCategory);

    const [sortOption, setSortOption] = useState("price_desc");
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        if (sortOption === "price_desc") return b.price - a.price;
        if (sortOption === "price_asc") return a.price - b.price;
        return 0;
    });
    const totalPages = Math.ceil(sortedProducts.length / productsPerPage)
    const indexOfLastProduct = currentPage * productsPerPage
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage
    const currentProducts = sortedProducts.slice(indexOfFirstProduct, indexOfLastProduct)

    const handleBasket = (product: Product) => {
        const cartItem: CartItem = {
            product_id: product.product_id,
            product_name: product.product_name,
            product_detail: product.detail,
            product_category: product.category,
            product_price: product.price,
            quantity: 1,
            product_quantity: product.quantity
        }
        dispatch(addToCart(cartItem));
    }

    return (
        <div className="bg-gray-800 text-white flex flex-col">
            {currentPage === 1 &&
                <div className="h-[calc(110vh-13rem)] w-full max-w-6xl mx-auto pt-4 md:px-0">
                    <div className="overflow-hidden">
                        <img src={Promotionimage3} className="w-full h-56 md:h-[560px] rounded-lg object-cover" alt="Promotion3" />
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                            <img src={Promotionimage5} className="sm:h-56 h-[240px] w-full rounded-lg object-cover" alt="Promotion5" />
                            <img src={Promotionimage1} className="sm:h-56 h-[240px] w-full rounded-lg object-cover" alt="Promotion1" />
                            <img src={Promotionimage2} className="sm:h-56 h-[240px] w-full rounded-lg object-cover" alt="Promotion2" />
                        </div>
                    </div>
                </div>}
            <div className="flex justify-between gap-4 px-4 mt-[20vh] sm:mt-0 sm:mb-4 sm:flex-row sm:justify-between md:mt-0 md:flex-row md:justify-between lg:mt-0 lg:justify-between">
                <p className="text-2xl md:text-3xl font-bold md:mt-10 lg:ml-80 md:mb-12 lg:mb-12">รายการสินค้า</p>
                <div className="lg:mr-64 flex items-center justify-center gap-2 sm:gap-2 md:gap-4">
                    <select id="products" name="products" className="border-1 border-white p-2 text-black sm:w-[90px] w-[120px] bg-white"
                        value={selectedCategory} onChange={(e) => {
                            setSelectedCategory(e.target.value);
                            setCurrentPage(1)
                        }
                        }>
                        <option value="All">All</option>
                        <option value="CPU">CPU</option>
                        <option value="GPU">GPU</option>
                        <option value="Mainboard">Mainboard</option>
                        <option value="RAM">RAM</option>
                        <option value="Storage">Storage</option>
                        <option value="CPU Cooler">CPU Cooler</option>
                        <option value="Moniter">Moniter</option>
                        <option value="Mouse">Mouse</option>
                        <option value="Keyboard">Keyboard</option>
                    </select>
                    <select className="p-2 text-black sm:w-[120px] border-1 border-white bg-white"
                        value={sortOption}
                        onChange={(e) => {
                            setSortOption(e.target.value);
                            setCurrentPage(1)
                        }}>
                        <option value="price_desc">Price (High to Low)</option>
                        <option value="price_asc">Price (Low to High)</option>
                    </select>
                </div>
            </div>

            <div className="flex flex-col items-center lg:h-[calc(117vh-13rem)]">
                {currentProducts.length === 0 ? (
                    <p className="text-center text-gray-600">No Products found.</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-4 lg:ml-16">
                        {currentProducts.map(product => (
                            <div key={product.product_id} className="p-3 border border-1 min-h-[350px] max-w-xs flex flex-col">
                                <img src={product.image_url} className="w-full h-40 md:h-60 object-contain" />
                                <p className="text-semibold mt-2">{product.product_name}</p>
                                <p className="text-gray-400 line-clamp-2 flex-grow">{product.detail}</p>
                                <div className="flex flex-row gap-4 mb-2 mt-2 items-center">
                                    <p className="text-red-500 font-semibold text-lg md:text-xl">฿{product.price}</p>
                                    <p className="line-through text-sm md:text-base">฿{Number(product.price) + 499}</p>
                                </div>
                                <button type="button" className={`${product.quantity === 0 ? "bg-gray-500 text-white mt-auto p-4 w-full" : "text-white bg-blue-500 hover:bg-blue-700 mt-auto p-4 w-full"}`}
                                    disabled={product.quantity === 0}
                                    onClick={() => handleBasket(product)}>{product.quantity === 0 ? "หมด" : "ใส่ตะกร้า"}</button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <div className="flex justify-center mb-4 mt-4 gap-4">
                <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700 disabled:bg-gray-500 disabled:cursor-not-allowed"
                    disabled={currentPage === 1 || totalPages === 0}
                >
                    Previous
                </button>
                <span className="text-lg font-semibold flex items-center">{totalPages === 0 ? "0 / 0" : `${currentPage} / ${totalPages}`}</span>
                <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700 disabled:bg-gray-500 disabled:cursor-not-allowed"
                    disabled={currentPage === totalPages || totalPages === 0}
                >
                    Next
                </button>
            </div>
            <Footer />
        </div >
    )
}

export default Home