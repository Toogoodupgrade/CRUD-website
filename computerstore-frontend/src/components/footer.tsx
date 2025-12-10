import React from "react"
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";


const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 text-gray-400">
            <div className="grid grid-cols-3 p-4">
                <div className="mx-auto">
                    <h1 className="font-bold">เกี่ยวกับเรา</h1>
                    <ul className="list-disc pl-5">
                        <li><a href="#" className="hover:text-red-500">ข่าวสาร</a></li>
                        <li><a href="#" className="hover:text-red-500">โปรโมชัน</a></li>
                        <li><a href="#" className="hover:text-red-500">ติดต่อเรา</a></li>
                        <li><a href="#" className="hover:text-red-500">เกี่ยวกับเรา</a></li>
                        <li><a href="#" className="hover:text-red-500">นโยบาย</a></li>
                        <li><a href="#" className="hover:text-red-500">นโยบายความเป็นส่วนตัวของ Computer Store</a></li>
                    </ul>
                </div>
                <div className="mx-auto">
                    <h1 className="font-bold">ศูนย์ช่วยเหลือ</h1>
                    <ul className="list-disc pl-5">
                        <li><a href="#" className="hover:text-red-500">สั่งซื้อสินค้าอย่างไร</a></li>
                        <li><a href="#" className="hover:text-red-500">การคืนเงินและคืนสินค้า</a></li>
                        <li><a href="#" className="hover:text-red-500">การจัดส่งสินค้า</a></li>
                        <li><a href="#" className="hover:text-red-500">การจัดการ Cookies</a></li>
                    </ul>
                </div>
                <div className="mx-auto">
                    <h1 className="font-bold">ติดตามเรา</h1>
                    <ul className="">
                        <li className=""><a href="#" className="flex items-center"><i className="mr-1"></i><FaFacebook className="mr-2"/> Facebook</a></li>
                        <li className="mt-2"><a href="#" className="flex items-center"><i className="mr-1"></i><FaInstagram className="mr-2" />Instagram</a></li>
                        <li className="mt-2"><a href="#" className="flex items-center"><i className="mr-1"></i><FaTiktok className="mr-2" /> Tiktok</a></li>
                    </ul>
                </div>
            </div>
            <div className="text-center p-4">
                &copy;2025 Shopping All Rights Reserved
            </div>
        </footer>
    )
}

export default Footer