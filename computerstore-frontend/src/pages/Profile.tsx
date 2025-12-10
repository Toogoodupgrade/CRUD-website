import React, { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "../store"
import { updateUser } from "../store/userSlice"
import { selectCurrentUser } from "../store/userSlice";
import { AiOutlineClose, AiOutlineCheck } from 'react-icons/ai';
import Footer from "../components/footer";

const Profile: React.FC = () => {

    const currentUser = useSelector((state: RootState) => selectCurrentUser(state))
    const [first_name, setFirstName] = useState(currentUser?.first_name || "")
    const [last_name, setLastName] = useState(currentUser?.last_name || "")
    const [password, setPassword] = useState(currentUser?.password || "")
    const [house_no, setHouseNo] = useState(currentUser?.house_no || "")
    const [province, setProvince] = useState(currentUser?.province || "")
    const [district, setDistrict] = useState(currentUser?.district || "")
    const [subdistrict, setSubDistrict] = useState(currentUser?.subdistrict || "")
    const [postcode, setPostcode] = useState(currentUser?.postcode || 0)
    const [road, setRoad] = useState(currentUser?.road || "")
    const role = "customer"

    const [editingUser, setEditingUser] = useState(false)

    const dispatch = useDispatch<AppDispatch>()

    const [isConfirming, setIsConfirming] = useState(false)
    console.log("User: ",currentUser)
    useEffect(() => {
        // if (currentUser) {
        //     setFirstName(currentUser.first_name || "");
        //     setLastName(currentUser.last_name || "");
        //     setPassword(currentUser.password || "");
        //     setHouseNo(currentUser.house_no || "");
        //     setProvince(currentUser.province || "");
        //     setDistrict(currentUser.district || "");
        //     setSubDistrict(currentUser.subdistrict || "");
        //     setPostcode(currentUser.postcode || 0);
        //     setRoad(currentUser.road || "");
        // }
    }, [currentUser])

    const handleEdit = () => {
        setEditingUser(true);
    }

    const handleCancelEdit = () => {
        setFirstName(currentUser?.first_name || "");
        setLastName(currentUser?.last_name || "");
        setPassword(currentUser?.password || "");
        setHouseNo(currentUser?.house_no || "");
        setProvince(currentUser?.province || "");
        setDistrict(currentUser?.district || "");
        setSubDistrict(currentUser?.subdistrict || "");
        setPostcode(currentUser?.postcode || 0);
        setRoad(currentUser?.road || "");

        setEditingUser(false);
    }
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!currentUser) return

        try {
            await dispatch(updateUser({
                user_id: currentUser.user_id, first_name, last_name, password, house_no,
                province, district, subdistrict, postcode, road, role
            })).unwrap()

            setEditingUser(false);
            setIsConfirming(false)
        }
        catch (error) {
            console.error("Failed to add user", error)
        }
    }


    return (
        <div className="flex flex-col h-full bg-gray-800 text-white">
            <div className="flex justify-between items-center">
                <div className="ml-16 lg:ml-32 p-4">
                    <h1 className="text-3xl font-semibold">Profile</h1>
                </div>
                <div className="mr-16 lg:mr-32 p-4 space-x-4">
                    <button className="p-4 bg-blue-500 hover:bg-blue-700 text-white" onClick={handleEdit}>
                        Edit
                    </button>
                </div>
            </div>
            <div className={`flex flex-col p-4 lg:${editingUser ? 'h-[calc(87vh-13rem)]' : 'h-[calc(78vh-13rem)]'}`}>
                <div className="w-full">
                    {!editingUser && (
                        <div className="flex flex-col lg:flex-row justify-center p-4 gap-4 w-full">

                            {/* ซ้าย */}
                            <div className="w-full space-y-4 p-4 m-4 lg:ml-32 border border-white rounded-lg">
                                <p className="text-lg font-semibold">ข้อมูลส่วนตัว</p>
                                <div className="flex w-full gap-1 items-center"><label className="w-34 text-right">First Name:</label> <p className="p-3 w-full">{currentUser?.first_name}</p></div>
                                <div className="flex w-full gap-1 items-center"><label className="w-34 text-right">Last Name:</label> <p className="p-3 w-full">{currentUser?.last_name}</p></div>
                                <div className="flex w-full gap-1 items-center"><label className="w-34 text-right">Password:</label> <p className="p-3 w-full">{currentUser?.password}</p></div>
                            </div>

                            {/* ขวา */}
                            <div className="w-full space-y-4 p-4 m-4 lg:mr-32 border border-white rounded-lg">
                                <p className="text-lg font-semibold">ที่อยู่</p>
                                <div className="flex w-full gap-1 items-center"><label className="w-34 text-right">House Number:</label> <p className="p-3 w-full">{currentUser?.house_no}</p></div>
                                <div className="flex w-full gap-1 items-center"><label className="w-34 text-right">Province:</label> <p className="p-3 w-full">{currentUser?.province}</p></div>
                                <div className="flex w-full gap-1 items-center"><label className="w-34 text-right">District:</label> <p className="p-3 w-full">{currentUser?.district}</p></div>
                                <div className="flex w-full gap-1 items-center"><label className="w-34 text-right">SubDistrict:</label> <p className="p-3 w-full">{currentUser?.subdistrict}</p></div>
                                <div className="flex w-full gap-1 items-center"><label className="w-34 text-right">PostCode:</label> <p className="p-3 w-full">{currentUser?.postcode}</p></div>
                                <div className="flex w-full gap-1 items-center"><label className="w-34 text-right">Road:</label> <p className="p-3 w-full">{currentUser?.road}</p></div>
                            </div>

                        </div>
                    )}
                    {editingUser && (
                        <div className="flex flex-col lg:flex-row p-4 gap-4 w-full">

                            {/* ซ้าย */}
                            <div className="w-full space-y-4 p-4 m-4 lg:ml-32 border border-white rounded-lg">
                                <p className="text-lg font-semibold">ข้อมูลส่วนตัว</p>
                                <div className="flex w-full gap-1 items-center">
                                    <label className="w-34 text-right">First Name:</label>
                                    <input type="text" value={first_name} onChange={(e) => setFirstName(e.target.value)} className="p-3 border border-1 bg-gray-500 rounded-lg w-full" placeholder="Enter First Name"></input>
                                </div>
                                <div className="flex w-full gap-1 items-center">
                                    <label className="w-34 text-right">Last Name:</label>
                                    <input type="text" value={last_name} onChange={(e) => setLastName(e.target.value)} className="p-3 border border-1 bg-gray-500 rounded-lg w-full" placeholder="Enter Last Name"></input>
                                </div>
                                <div className="flex w-full gap-1 items-center">
                                    <label className="w-34 text-right">Password:</label>
                                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="p-3 border border-1 bg-gray-500 rounded-lg w-full" placeholder="Enter Password"></input>
                                </div>
                            </div>

                            {/* ขวา */}
                            <div className="w-full space-y-4 p-4 m-4 lg:mr-32 border border-white rounded-lg">
                                <p className="text-lg font-semibold">ที่อยู่</p>
                                <div className="flex w-full gap-1 items-center">
                                    <label className="w-34 text-right">House Number:</label>
                                    <input type="text" value={house_no} onChange={(e) => setHouseNo(e.target.value)} className="p-3 border border-1 bg-gray-500 rounded-lg w-full" placeholder="Enter House Number"></input>
                                </div>
                                <div className="flex w-full gap-1 items-center">
                                    <label className="w-34 text-right">Province:</label>
                                    <input type="text" value={province} onChange={(e) => setProvince(e.target.value)} className="p-3 border border-1 bg-gray-500 rounded-lg w-full" placeholder="Enter Province"></input>
                                </div>
                                <div className="flex w-full gap-1 items-center">
                                    <label className="w-34 text-right">District:</label>
                                    <input type="text" value={district} onChange={(e) => setDistrict(e.target.value)} className="p-3 border border-1 bg-gray-500 rounded-lg w-full" placeholder="Enter District"></input>
                                </div>
                                <div className="flex w-full gap-1 items-center">
                                    <label className="w-34 text-right">SubDistrict:</label>
                                    <input type="text" value={subdistrict} onChange={(e) => setSubDistrict(e.target.value)} className="p-3 border border-1 bg-gray-500 rounded-lg w-full" placeholder="Enter SubDistrict"></input>
                                </div>
                                <div className="flex w-full gap-1 items-center">
                                    <label className="w-34 text-right">PostCode:</label>
                                    <input type="number" value={postcode} onChange={(e) => setPostcode(Number(e.target.value))} minLength={5} className="p-3 border border-1 bg-gray-500 rounded-lg w-full" placeholder="Enter PostCode 5 digit"></input>
                                </div>
                                <div className="flex w-full gap-1 items-center">
                                    <label className="w-34 text-right">Road:</label>
                                    <input type="text" value={road} onChange={(e) => setRoad(e.target.value)} className="p-3 border border-1 bg-gray-500 rounded-lg w-full" placeholder="Enter Road"></input>
                                </div>
                            </div>


                        </div>
                    )}
                    {editingUser && (
                        <div className="flex gap-4 justify-end sm:mr-36">
                            <button type="button" onClick={handleCancelEdit} className="max-w-[200px] text-white bg-red-500 hover:bg-red-700 p-4 w-1/2 rounded-lg mr-2 flex items-center justify-center"><AiOutlineClose className="mr-1" />ยกเลิก</button>
                            <button type="submit" onClick={() => setIsConfirming(true)} className="max-w-[200px] text-white bg-blue-500 hover:bg-blue-700 p-4 w-1/2 rounded-lg ml-2 flex items-center justify-center"><AiOutlineCheck className="mr-1" />ยืนยัน</button>
                        </div>
                    )}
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

            <Footer />

        </div>
    )
}

export default Profile