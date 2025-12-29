import React, { useEffect } from 'react'
import { useChatStore } from '../Store/useChatStore'
import { useAuthStore } from '../Store/useAuthStore'
import Input from './Input'

const ChatContainer = () => {
  const { messages, getMessages, isMessagesLoading, selectedUser, subscribeToMessage,unsubscribeFromMessage } = useChatStore()
  const { authUser } = useAuthStore()
  
  useEffect(() => {
    if(!selectedUser?._id) return;
    getMessages(selectedUser._id)
    subscribeToMessage()
    return () => unsubscribeFromMessage()
  }, [getMessages,selectedUser])
  

  if (isMessagesLoading) return <div className=' animate-pulse '>Loading...</div>
  return (
    <>
    
  <div className="h-[calc(100vh-12rem)] flex flex-col">
  {/* Messages */}
  <div className="flex-1 overflow-y-auto p-4 space-y-4">
    {messages?.map((message, i) => {
      const isMe = message.senderId === authUser?._id
{console.log(message)}
      return (
        <div key={i}>
          <div className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-xs sm:max-w-sm overflow-hidden space-y-1 flex flex-col pb-2
              ${isMe ? "bg-violet-800" : "bg-gray-800"} rounded-2xl`}
            >
              {message.image && (
                <img
                  src={message.image}
                  alt="message"
                  className="w-full max-h-60 object-cover"
                />
              )}

              {message.text && (
                <p className="text-sm break-words px-3 pt-2">
                  {message.text}
                </p>
              )}
            </div>
          </div>

          <p
            className={`text-[10px] text-gray-300 px-3 flex ${
              isMe ? "justify-end" : "justify-start"
            }`}
          >
            {new Date(message.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
      )
    })}
  </div>

  
</div>




    </>
  )
}

export default ChatContainer