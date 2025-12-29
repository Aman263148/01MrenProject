import React from 'react'

const TopSection = () => {
  return (
    <>
    <div className="h-14 bg-gray-900 border-b border-gray-800 flex items-center px-4 justify-between">
          <h1 className="text-lg font-semibold text-white">Group Chat</h1>
          <div className="flex items-center gap-2">
            <span className="hidden sm:block text-sm text-gray-400">Online</span>
            <div className="h-3 w-3 rounded-full bg-green-500" />
          </div>
        </div>
        

    </>
  )
}

export default TopSection