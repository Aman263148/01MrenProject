import { User } from "lucide-react";
import { useEffect, useState } from "react";
import { useChatStore } from "../Store/useChatStore";
import SidebarSkeleton from "./SidebarSkeleton";
import { useAuthStore } from "../Store/useAuthStore";
const SideBar = () => {

  const { Users, getUsers, getMessages, setSelectedUser, isUserLoading, selectedUser, } = useChatStore();
  const { onlineUsers } = useAuthStore()
  const [showOnlineUsers,setShowOnlineUsers] = useState(false)

  const filteredUser = showOnlineUsers ? Users.filter(user=>onlineUsers.includes(user._id)) : Users
  
  const haddleSetUser = (user) => {

    setSelectedUser(user)
    getMessages(user._id)
  }
  
  useEffect(() => {
    getUsers();
  }, [getUsers]);
  
  if (isUserLoading) return <SidebarSkeleton />
  return (
    <>

      <aside className="hidden md:flex w-72 bg-gray-900 border-r border-gray-800 flex-col">
        {/* Search */}
        <div className="p-4 border-b border-gray-800 flex gap-3 items-center ">
          <input
            type="checkbox"
            onClick={()=>setShowOnlineUsers(!showOnlineUsers)}
            className="checkbox"
          />
          <p>Show online Only <span className="text-green-400">({onlineUsers.length - 1})</span></p>

        </div>

        {/* Users */}
        <div className="flex-1 overflow-y-auto">
          {filteredUser?.map((user) => (
            <div
              key={user._id}
              onClick={() => (haddleSetUser(user))}
              className={`flex items-center gap-3 px-4 py-3 hover:bg-gray-800 cursor-pointer transition ${selectedUser?._id === user._id ? "bg-gray-800" : ""}`}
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

              <div>
                <p className="text-sm font-medium text-white">
                  {user.fullName}
                </p>
                <p className="text-xs text-gray-400">
                  Last message...
                </p>

              </div>
            </div>
          ))}
        </div>
      </aside>
    </>
  );
};

export default SideBar;
