import { Loader2, MessageSquare, User } from 'lucide-react'
import React, { useState } from 'react'
import { MdEmail } from 'react-icons/md'
import { RiEyeFill, RiEyeOffFill, RiLockPasswordFill } from 'react-icons/ri'
import { Link } from 'react-router-dom'
import AuthImagePattern from '../components/AuthImagePattern'
import { useAuthStore } from '../Store/useAuthStore'
import toast from 'react-hot-toast'

const LogInPage = () => {
    const {LogIn,isSigningUp} = useAuthStore()
    const [showPassword, setShowPassword] = useState(false)
    const [formData, setFormData] = useState({
        password: "",
        email: ""
    })
     const validateForm = () => {
        if(!formData.email.trim()) return toast.error("Email is required")
        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return toast.error("Enter valid Email")
        if(!formData.password.trim()) return toast.error("Password is required")
        if(formData.password.length<6) return toast.error("Password must be at least 6 characters")
        
        return true
    }
    const handdleSubmit = (e) => {
        e.preventDefault()
        const success = validateForm()
        if(success === true){
            LogIn(formData)
            
        }
        
        
    }
    return (
        <>
            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-950 px-4 py-8">

                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

                    {/* LEFT — Login Card */}
                    <div className="flex justify-center order-1">
                        <div className="w-full max-w-md 
                              bg-white/5 backdrop-blur-xl 
                                border border-white/10 
                                rounded-2xl shadow-2xl 
                                p-6 sm:p-8">
                            <div className="flex justify-center mb-3">
                                <div className="bg-indigo-500/20 p-3 rounded-full backdrop-blur">
                                    <User className="text-indigo-400 text-3xl" />
                                </div>
                            </div>
                            <div className="text-center mb-8">
                                <h1 className="text-3xl font-bold text-white">Welcome Back</h1>
                                <p className="text-gray-400 mt-1">Login to your account</p>
                            </div>

                            <form onSubmit={handdleSubmit} className="space-y-6">

                                {/* Email */}
                                <div>
                                    <label className="text-sm text-gray-300">Email</label>
                                    <div className="flex items-center bg-white/5 border border-white/10 rounded-lg px-3">
                                        <MdEmail className="text-gray-400 mr-2" />
                                        <input
                                            type="email"
                                            placeholder='Enter Email...'

                                            className="w-full py-2 bg-transparent outline-none text-white"
                                            onChange={(e) =>
                                                setFormData({ ...formData, email: e.target.value })
                                            }
                                            value={formData.email}
                                        />
                                    </div>
                                </div>

                                {/* Password */}
                                <div>
                                    <label className="text-sm text-gray-300">Password</label>
                                    <div className="flex items-center bg-white/5 border border-white/10 rounded-lg px-3">
                                        <RiLockPasswordFill className="text-gray-400 mr-2" />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            className="w-full py-2 bg-transparent outline-none text-white"
                                            placeholder='Enter Password...'
                                            onChange={(e) =>
                                                setFormData({ ...formData, password: e.target.value })
                                            }
                                            value={formData.password}
                                        />
                                        <div>
                                            {
                                                showPassword ? <RiEyeFill onClick={() => setShowPassword(!showPassword)} /> : <RiEyeOffFill onClick={() => setShowPassword(!showPassword)} />
                                            }
                                        </div>
                                    </div>
                                </div>

                                <button type='submit' className="w-full bg-indigo-600 hover:bg-indigo-700 py-2.5 rounded-lg text-white">
                                    <div className='flex justify-center items-center'>
                {
                isSigningUp ? (<Loader2 className='size-5 animate-spin'/>):("Log In")
            }
            </div>
                                </button>
                            </form>

                            <p className="text-center text-gray-400 mt-6 text-sm">
                                Don’t have an account?
                                <Link to="/sign-in" className="text-indigo-400 ml-1 hover:underline">
                                    Create one
                                </Link>
                            </p>
                        </div>
                    </div>

                    {/* RIGHT — IMAGE */}
                    <div className="order-2 flex justify-center lg:justify-end">
                        <AuthImagePattern
                            title="Welcome Back"
                            subTitle="We missed you — login to continue"
                        />
                    </div>

                </div>
            </div>


        </>
    )
}

export default LogInPage