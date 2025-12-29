import { useChatStore } from '../Store/useChatStore'
import NoSelectedUser from '../components/NoSelectedUser'
import ChatContainer from '../components/ChatContainer'
import SideBar from '../components/SideBar'
import {  X, User, } from 'lucide-react'
import Input from '../components/Input'
import TopSection from '../components/TopSection'
import { useAuthStore } from '../Store/useAuthStore'

import MobileMenu from '../components/MobileMenu'



const Home = () => {

  const { selectedUser, closeSelectedUser } = useChatStore()
  const {onlineUsers} = useAuthStore()


  



  return (
    <>
      <div className="h-[calc(100vh-4rem)] bg-gray-950 text-gray-200 flex flex-col">

        {/* Top Bar */}
        <TopSection />

        {/* Main Content */}
        <div className="flex flex-1 min-h-0">
         
          

          {/* Sidebar */}

          <SideBar />
          <MobileMenu/>
          <div className='flex flex-col w-full'>
            {selectedUser ? <div className="h-[69px] bg-gray-900 border-b border-gray-800 flex items-center px-4 justify-between">
              <div className='flex items-center  gap-3'>
                <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
                  {selectedUser.profile ? (
                    <img
                      src={selectedUser.profile}
                      className="w-10 h-10 rounded-full object-cover"
                      alt={selectedUser.fullName}
                    />
                  ) : (
                    <User className="size-5 text-gray-400" />
                  )}

                </div>
                <div>
                  <p className="text-sm sm:text-base text-gray-300">
                    {selectedUser.fullName}
                  </p>

                  {
                    onlineUsers.includes(selectedUser._id) ? <p className='text-sm text-zinc-400'>online</p>:<p className='text-sm text-zinc-400'>offline</p>
                  }
                  

                  
                           
                </div>
              </div>
              <div>
                <X className='cursor-pointer' onClick={closeSelectedUser} />
              </div>
            </div> :
              <div className="h-[69px] bg-gray-900 border-b border-gray-800 flex items-center px-4">
                <p className="text-sm sm:text-base text-gray-300">
                  Select a person and start chatting
                </p>
              </div>
            }

            {/* <MobileMenu/> */}
            {/* Chat Area */}
            <main className="flex-1 flex flex-col min-h-0">

              {/* Messages / Empty State */}
              <div className="flex-1 overflow-y-auto">
                {selectedUser ? (
                  <div className=" space-y-3">
                    <ChatContainer />
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <NoSelectedUser />
                  </div>
                )}
              </div>

              
              
<Input />



            </main>

          </div>
        </div>
      </div>




    </>
  )
}

export default Home