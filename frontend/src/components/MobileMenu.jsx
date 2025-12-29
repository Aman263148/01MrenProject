import { Menu, User, X } from "lucide-react"
import { useEffect, useState } from "react"
import { useChatStore } from "../Store/useChatStore"
import { useAuthStore } from "../Store/useAuthStore"
const MobileMenu = () => {
    const { Users, getUsers, getMessages, setSelectedUser, selectedUser } =
        useChatStore()
      const { onlineUsers } = useAuthStore()
    
      const [showOnlineUsers, setShowOnlineUsers] = useState(false)
      
    
      const filteredUsers = showOnlineUsers
        ? Users.filter((u) => onlineUsers.includes(u._id))
        :  Users
    
      const handleSelectUser = (user) => {
        setSelectedUser(user)
        getMessages(user._id)
        onClose() // close drawer after selecting user
      }
    
      useEffect(() => {
        getUsers()
      }, [getUsers])

  return (
   <div className="md:hidden border-r bg-gray-900 border-gray-800 relative h-screen flex">
  
  <div>
    

    <div className="px-4 py-3 border-b border-slate-800 flex items-center gap-3">
      <input
        type="checkbox"
        className="checkbox"
        onChange={() => setShowOnlineUsers(!showOnlineUsers)}
      />
      <p className="text-sm text-gray-300">
        Online <span className="text-green-400">({onlineUsers.length - 1})</span>
      </p>
    </div>

    {/* Users */}
    <div className="flex-1 overflow-y-auto">
      {filteredUsers.map((user) => (
        <div
          key={user._id}
          onClick={() => handleSelectUser(user)}
          className={`flex items-center gap-3 px-4 py-3 cursor-pointer justify-center
            transition rounded-lg mx-2 my-1
            hover:bg-slate-800
            ${selectedUser?._id === user._id ? "bg-slate-800" : ""}`}
        >
          <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
                {user.profile ? (
                  <div className="relative">
                    <img
                      src={user.profile}
                      className="w-10 h-10 rounded-full object-cover"
                      alt={user.fullName}
                    />
                    <p
                      className={`absolute right-0 top-0 h-2 w-2 rounded-full
                       ${onlineUsers.includes(user._id) ? "bg-green-400" : "bg-gray-500"}
                        `}
                    />
                  </div>
                ) : (
                  <div className="relative">

                    <User className="w-7 h-7 text-gray-400" />
                    <p
                      className={`absolute -right-1 -top-0.5 h-2 w-2 rounded-full
                       ${onlineUsers.includes(user._id) ? "bg-green-400" : "bg-gray-500"}
                        `}
                    />
                  </div>
                )}
              </div>

             
        </div>
      ))}
    </div>
  </div>
    
  
</div>


  )
}

export default MobileMenu