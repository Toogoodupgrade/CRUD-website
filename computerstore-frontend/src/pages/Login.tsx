import React, { useState } from "react"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch } from "../store"
import { loginUser } from "../store/userSlice"

const Login: React.FC = () => {

    const navigate = useNavigate()
    const dispatch = useDispatch<AppDispatch>()
    const [first_name, setFName] = useState("")
    const [password, setPassword] = useState("")
    const [errorMessage, setErrorMessage] = useState("")



    async function handleLogin(e: React.FormEvent) {
        e.preventDefault()
        setErrorMessage("")
        try {
            const user = await dispatch(loginUser({ first_name, password })).unwrap()
            console.log("เข้าสู่ระบบสำเร็จ", user)
            navigate("/home")
        }
        catch (error: any) {
            console.log("เกิดข้อผิดพลาด:", error);

            if (typeof error === "string") {
                setErrorMessage(error);
            } else if (error?.message) {
                setErrorMessage(error.message);
            } else {
                setErrorMessage("เกิดข้อผิดพลาด");
            }
        }
    }

    return (
        <div className="h-screen flex items-center justify-center bg-gray-800 text-gray-500">
            <div className="flex flex-col items-center justify-center bg-white p-4 max-w-md w-full">
                <p className="text-4xl font-bold mb-8 text-black">เข้าสู่ระบบ</p>
                <div className="flex flex-col w-full mb-2">
                    <p className="text-lg font-semibold text-black">UserName</p>
                    <input type="text" value={first_name} onChange={(e) => setFName(e.target.value)} className="p-3 border border-1 bg-gray-200 rounded-lg" placeholder="Enter UserName"></input>
                </div>
                <div className="flex flex-col w-full mb-4">
                    <p className="text-lg font-semibold text-black">Password</p>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="p-3 border border-1 bg-gray-200 rounded-lg" placeholder="Enter Password"></input>
                </div>
                <button type="submit" onClick={handleLogin}
                    className="text-white text-center w-full bg-blue-500 hover:bg-blue-700 p-4">Login</button>
                <div className="flex items-center justify-center mt-4">
                    <p className="mr-2">ไม่ใช่สมาชิก?</p>
                    <p><Link to="/register" className="text-blue-600 hover:text-blue-800"><u>สมัครสมาชิก</u></Link></p>
                </div>
                {errorMessage &&
                    <p className="text-red-500 text-lg mt-2 text-center">{errorMessage}</p>}
            </div>

        </div>
    )
}

export default Login