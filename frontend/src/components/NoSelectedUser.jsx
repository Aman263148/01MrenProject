import { MessageCircle, MessageCircleIcon, MessagesSquareIcon } from 'lucide-react'
import React from 'react'
import Input from './Input'

const NoSelectedUser = () => {
    return (
        <>

            <div className="flex flex-col flex-1 min-h-0">
                {/* Empty State – CENTERED */}
                <div className="flex-1 flex items-center justify-center bg-gray-950">
                    <div className="text-center px-4">
                        <div className='flex justify-center'>

                        <MessagesSquareIcon className='size-10 animate-bounce text-violet-400'/>
                        </div>
                        <h2 className="text-lg sm:text-xl font-semibold text-violet-200 mb-2">
                            No Chat Selected
                        </h2>
                        <p className="text-sm sm:text-base text-gray-400 max-w-md mx-auto">
                            Choose a user from the sidebar to start a conversation.
                            Your messages will appear here.
                        </p>
                    </div>
                </div>
                

            </div>


        </>
    )
}

export default NoSelectedUser



