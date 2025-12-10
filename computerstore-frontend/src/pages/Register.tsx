import React, { useState } from "react"
import { Link } from "react-router-dom"
import type { AppDispatch } from "../store"
import { useDispatch } from "react-redux"
import { addUser } from "../store/userSlice"

const Register: React.FC = () => {
    const [first_name, setFirstName] = useState("")
    const [last_name, setLastName] = useState("")
    const [password, setPassword] = useState("")
    const [house_no, setHouseNo] = useState("")
    const [province, setProvince] = useState("")
    const [district, setDistrict] = useState("")
    const [subdistrict, setSubDistrict] = useState("")
    const [postcode, setPostcode] = useState(0)
    const [road, setRoad] = useState("")
    const role = "customer"

    const dispatch = useDispatch<AppDispatch>()

    const [isConfirming, setIsConfirming] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            await dispatch(addUser({
                first_name, last_name, password, house_no, province, district,
                subdistrict, postcode, road, role
            })).unwrap()
            setFirstName("")
            setLastName("")
            setPassword("")
            setHouseNo("")
            setProvince("")
            setDistrict("")
            setSubDistrict("")
            setPostcode(0)
            setRoad("")
            setIsConfirming(false)
        }
        catch (error) {
            console.error("Failed to add user", error)
        }
    }

    return (
        <div className="h-screen flex items-center justify-center bg-gray-800 text-gray-500">
            <div className="flex flex-col items-center justify-center bg-white p-4 max-w-md w-full">
                <p className="text-4xl font-bold mb-8 text-black">สมัครสมาชิก</p>
                <div className="w-full flex gap-4">
                    <div className="flex flex-col w-full mb-2">
                        <p className="text-lg font-semibold text-black">First Name</p>
                        <input type="text" value={first_name} onChange={(e) => setFirstName(e.target.value)} className="p-3 border border-1 bg-gray-200 rounded-lg w-full" placeholder="Enter First Name"></input>
                    </div>
                    <div className="flex flex-col w-full mb-2">
                        <p className="text-lg font-semibold text-black">Last Name</p>
                        <input type="text" value={last_name} onChange={(e) => setLastName(e.target.value)} className="p-3 border border-1 bg-gray-200 rounded-lg w-full" placeholder="Enter Last Name"></input>
                    </div>
                </div>
                <div className="flex flex-col w-full mb-4">
                    <p className="text-lg font-semibold text-black">Password</p>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="p-3 border border-1 bg-gray-200 rounded-lg" placeholder="Enter Password"></input>
                </div>
                <div className="w-full flex gap-4">
                    <div className="flex flex-col w-full mb-2 w-1/3">
                        <p className="text-lg font-semibold text-black">House Number</p>
                        <input type="text" value={house_no} onChange={(e) => setHouseNo(e.target.value)} className="p-3 border border-1 bg-gray-200 rounded-lg w-full" placeholder="Enter House Number"></input>
                    </div>
                    <div className="flex flex-col w-full mb-2 w-2/3">
                        <p className="text-lg font-semibold text-black">Province</p>
                        <input type="text" value={province} onChange={(e) => setProvince(e.target.value)} className="p-3 border border-1 bg-gray-200 rounded-lg w-full" placeholder="Enter Province"></input>
                    </div>
                </div>
                <div className="w-full flex gap-4">
                    <div className="flex flex-col w-full mb-2 w-1/2">
                        <p className="text-lg font-semibold text-black">District</p>
                        <input type="text" value={district} onChange={(e) => setDistrict(e.target.value)} className="p-3 border border-1 bg-gray-200 rounded-lg w-full" placeholder="Enter District"></input>
                    </div>
                    <div className="flex flex-col w-full mb-2 w-1-2">
                        <p className="text-lg font-semibold text-black">SubDistrict</p>
                        <input type="text" value={subdistrict} onChange={(e) => setSubDistrict(e.target.value)} className="p-3 border border-1 bg-gray-200 rounded-lg w-full" placeholder="Enter SubDistrict"></input>
                    </div>
                </div>
                <div className="w-full flex gap-4">
                    <div className="flex flex-col w-full mb-2 w-1/3">
                        <p className="text-lg font-semibold text-black">PostCode</p>
                        <input type="number" value={postcode} onChange={(e) => setPostcode(Number(e.target.value))} minLength={5} className="p-3 border border-1 bg-gray-200 rounded-lg w-full" placeholder="Enter PostCode 5 digit"></input>
                    </div>
                    <div className="flex flex-col w-full mb-2 w-2/3">
                        <p className="text-lg font-semibold text-black">Road</p>
                        <input type="text" value={road} onChange={(e) => setRoad(e.target.value)} className="p-3 border border-1 bg-gray-200 rounded-lg w-full" placeholder="Enter Road"></input>
                    </div>
                </div>

                <button type="submit" onClick={() => setIsConfirming(true)} className="text-white text-center w-full bg-blue-500 hover:bg-blue-700 p-4 mt-4">สมัครสมาชิก</button>
                <div className="flex items-center justify-center mt-4">
                    <p className="mr-2">เป็นสมาชิกอยู่แล้ว?</p>
                    <p><Link to="/" className="text-blue-600 hover:text-blue-800"><u>เข้าสู่ระบบ</u></Link></p>
                </div>
            </div>
            {isConfirming && (
                <div className="fixed inset-0 bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white text-black p-8 rounded-lg text-center w-11/12 md:w-1/3">
                        <p className="mb-2 text-2xl font-semibold">Save Data</p>
                        <p className="mb-4">Are You sure you want to save Data ?</p>
                        <div className="flex gap-4 justify-end">
                            <button
                                onClick={() => setIsConfirming(false)}
                                className="bg-red-500 hover:bg-red-700 text-white p-2 rounded-lg">
                                ยกเลิก
                            </button>
                            <button
                                onClick={handleSubmit}
                                className="bg-blue-500 hover:bg-blue-700 text-white p-2 rounded-lg md:mr-4">
                                ยืนยัน
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    )
}

export default Register