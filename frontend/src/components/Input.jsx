import { Image, Send, X } from 'lucide-react'
import React, { useRef, useState } from 'react'

import { useChatStore } from '../Store/useChatStore'
import toast from 'react-hot-toast'

const Input = () => {
    const [text, setText] = useState("")
    const [imagePrev, setImagePrev] = useState(null)
    const fileInputRef = useRef()
    const { selectedUser,sendMessage } = useChatStore()

    const handdleImageChange = (e)=>{
       const file = e.target.files[0]
       if(!file.type.startsWith("image/")){
        toast.error("Please Select an image File")
        return
       }
        
       const reader = new FileReader()
       reader.onloadend = ()=>{
        setImagePrev(reader.result)
       }
       reader.readAsDataURL(file)
    }
    const removeImage = ()=>{
        setImagePrev(null)
        if(fileInputRef.current) fileInputRef.current.value = ""
    }


    const handdleSend = async(e) => {
        e.preventDefault()
        if(!text.trim() && !imagePrev) return;
        try {
            await sendMessage({
                text:text.trim(),
                image:imagePrev
            })
            setText(" ")
            setImagePrev(null)
            if(fileInputRef.current) fileInputRef.current.value = ""
        } catch (error) {
            toast.error(error.message)
            console.log("failed to send the message due to error in the handdleSend Function in the Input.jsx")
        }
        

    }

    return (
        <div className="p-3 bg-gray-900 border-t border-gray-800">
            {
                imagePrev && (
                    <div className='mb-3 flex items-center gap-2'>
                        <div className='relative'>
                            <img src={imagePrev} alt="image" 
                            className='w-20 h-20 object-cover rounded-lg border border-zinc-700'/>
                            <button type='button' onClick={removeImage} className='absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-base-300 flex justify-center items-center'>
                                <X />
                            </button>
                        </div>
                    </div>
                )
            }
            <form onSubmit={handdleSend} className="flex flex-col sm:flex-row items-center gap-2">
                {/* Message input */}
                <input
                    type="text"
                    name='text'
                    onChange={(e)=>setText(e.target.value)}
                    value={text}
                    placeholder={
                        selectedUser
                            ? "Type a message..."
                            : "Select a user to start chatting"
                    }
                    disabled={!selectedUser}
                    className="flex-1 w-full px-4 py-2 rounded-xl bg-gray-800 text-sm outline-none disabled:opacity-50"
                />

                {/* File + Send buttons */}
                <div className="flex items-center gap-1">
                    {/* File button */}
                    <label
                        className={`cursor-pointer px-3 py-2 rounded-xl bg-gray-700 hover:bg-gray-600
                        text-white text-sm flex items-center justify-center
                          ${!selectedUser && "opacity-50 pointer-events-none"}`}
                    >
                        <input type="file" className="hidden" onChange={(e)=>handdleImageChange(e)} />
                        <Image  />
                    </label>

                    {/* Send button */}
                    <button
                        type='submit'
                        disabled={!selectedUser}
                        className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition
                        text-white text-sm flex items-center gap-1 disabled:opacity-50"
                    >

                        <Send className="size-5" />
                        Send
                    </button>
                </div>
            </form>
        </div>

    )
}

export default Input