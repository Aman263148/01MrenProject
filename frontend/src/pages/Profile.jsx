import React, { useState } from 'react'
import { useAuthStore } from '../Store/useAuthStore'
import avatar from '../assets/avatar.png'
import {Camera, Lock, LogOutIcon, Mail, User} from 'lucide-react'
const Profile = () => {
  const [selectedImage,setSelectedImage] = useState(null)
  const {authUser,isUpdatingProfile,updateProfile,LogOut} = useAuthStore()
  const handleLogout = (e) => {
    e.preventDefault()
    LogOut()

  }
  const handdleUpdateProfile = async(e)=>{
    e.preventDefault()
    const file = e.target.files[0]
    if(!file) return;

    if (file.size > 2 * 1024 * 1024) {
    toast.error("Image must be less than 2MB")
    return
  }

    const reader = new FileReader();

    reader.readAsDataURL(file)

    reader.onload = async()=>{
      const base64Image = reader.result
      setSelectedImage(base64Image)
      await updateProfile({profile:base64Image})
    }

  }
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-950 px-4 py-8 flex items-center justify-center">
  <div className="w-full max-w-4xl">

    {/* MAIN PROFILE PANEL */}
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-6 sm:p-8 flex flex-col gap-10">

      {/* Header */}
      <div className="text-center flex flex-col items-center gap-2">
  <h1 className="text-2xl sm:text-3xl font-bold text-white">
     Profile
  </h1>
  <p className="text-gray-400 text-sm sm:text-base max-w-md">
    Your profile information
  </p>
</div>

      {/* Avatar Section */}
<div className="flex flex-col items-center gap-4 text-center">
  <div className="relative">
    <img
      src={ selectedImage|| authUser.profile || avatar}
      alt="avatar"
      className="w-28 h-28 rounded-full object-cover border border-white/20"
    />

    <label
      htmlFor="avatar-upload"
      className={`absolute bottom-0 right-0 
        bg-indigo-600 p-2 rounded-full 
        text-white hover:bg-indigo-700 
        transition cursor-pointer
        ${isUpdatingProfile ? "animate-pulse pointer-events-none" : ""}
      `}
    >
      <Camera size={16} />
      <input
        type="file"
        id="avatar-upload"
        className="hidden"
        accept="image/*"
        onChange={handdleUpdateProfile}
        disabled={isUpdatingProfile}
      />
    </label>
  </div>

  <p className="text-gray-400 text-sm max-w-xs">
    {isUpdatingProfile
      ? "Uploading image..."
      : "Click the camera icon to upload your photo"}
  </p>
</div>


      {/* User Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex items-start gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
          <User className="text-indigo-400 mt-1" />
          <div>
            <span className="text-gray-400 text-sm">Full Name</span>
            <p className="text-white font-medium">{authUser.fullName}</p>
          </div>
        </div>

        <div className="flex items-start gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
          <Mail className="text-indigo-400 mt-1" />
          <div>
            <span className="text-gray-400 text-sm">Email</span>
            <p className="text-white font-medium">{authUser.email}</p>
          </div>
        </div>
      </div>

      {/* Account Info */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">
          Account Information
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex justify-between bg-white/5 p-4 rounded-xl border border-white/10">
            <span className="text-gray-400">Member Since</span>
            <span className="text-white">
              {authUser.createdAt?.split("T")[0]}
            </span>
          </div>

          <div className="flex justify-between bg-white/5 p-4 rounded-xl border border-white/10">
            <span className="text-gray-400">Account Status</span>
            <span className="text-green-400 font-medium">Active</span>
          </div>
        </div>
      </div>

      {/* ACTIONS — BOTTOM */}
      <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row gap-4 justify-between items-center">

        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600/90 hover:bg-indigo-700 text-white text-sm transition">
          <Lock size={16} />
          Change Password
        </button>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-red-400 bg-red-500/10 hover:bg-red-500/20 transition focus:ring-2 focus:ring-red-500"
        >
          <LogOutIcon className="size-5" />
          Logout
        </button>
      </div>
    </div>
  </div>
</div>



    </>
  )
}

export default Profile