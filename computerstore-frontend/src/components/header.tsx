import React, { useState } from "react"
import { IoHardwareChip } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { FaShoppingCart } from "react-icons/fa";
import { IoLogOut } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store";
import { selectCurrentUser, logout } from "../store/userSlice";
import { Link } from "react-router-dom";
import { selectCartCount } from "../store/cartSlice";
import { GiHamburgerMenu } from "react-icons/gi";

const Header: React.FC = () => {
    const currentUser = useSelector((state: RootState) => selectCurrentUser(state))
    const role = currentUser?.role

    const CartCount = useSelector(selectCartCount)
    const dispatch = useDispatch<AppDispatch>()
    const [menuOpen, setMenuOpen] = useState(false);
    function handleLogout() {
        dispatch(logout())
    }
    const customerMenus = (
        <>
            <Link to="/home" className="hover:bg-gray-400 p-2 rounded-lg">Home</Link>
            <Link to="/cart" className="flex items-center gap-1 hover:bg-gray-400 p-2 rounded-lg">
                <FaShoppingCart /> Cart
                {CartCount > 0 && <sup className="text-md text-red-500">{CartCount}</sup>}
            </Link>
            <Link to="/profile" className="flex items-center gap-2 hover:bg-gray-400 p-2 rounded-lg">
                <CgProfile /> Profile
            </Link>
            <Link to="/" onClick={handleLogout} className="flex items-center gap-2 hover:bg-gray-400 p-2 rounded-lg">
                <IoLogOut /> Logout
            </Link>
        </>
    );

    const employeeMenus = (
        <>
            <Link to="/home" className="hover:bg-gray-400 p-2 rounded-lg">Home</Link>
            <Link to="/admin/manageProduct" className="hover:bg-gray-400 p-2 rounded-lg">Manage Product</Link>
            <Link to="/admin/order" className="hover:bg-gray-400 p-2 rounded-lg">Order</Link>

            <Link to="/cart" className="flex items-center gap-1 hover:bg-gray-400 p-2 rounded-lg">
                <FaShoppingCart /> Cart
                {CartCount > 0 && <sup className="text-md text-red-500">{CartCount}</sup>}
            </Link>

            <Link to="/profile" className="flex items-center gap-2 hover:bg-gray-400 p-2 rounded-lg">
                <CgProfile /> Profile
            </Link>
            <Link to="/" onClick={handleLogout} className="flex items-center gap-2 hover:bg-gray-400 p-2 rounded-lg">
                <IoLogOut /> Logout
            </Link>
        </>
    );
    const menus = role === "employee" ? employeeMenus : customerMenus

    return (
        <header className="flex justify-between bg-gray-200 md:p-4 p-2">
            <div className="flex items-center text-2xl font-bold p-4 gap-1 lg:ml-32">
                <IoHardwareChip />
                Computer Store
            </div>
            <nav className="hidden md:flex gap-2 items-center md:mr-1 lg:mr-32">
                {menus}
            </nav>

            <button
                className="md:hidden text-3xl hover:bg-gray-400 p-1"
                onClick={() => setMenuOpen(!menuOpen)}
            >
                <GiHamburgerMenu className="m-1" />
            </button>

            {menuOpen && (
                <div className="absolute top-12 right-2 bg-white shadow-lg rounded p-4 flex flex-col gap-4 z-50 md:hidden">
                    {menus}
                </div>
            )}
        </header >
    )
}

export default Header