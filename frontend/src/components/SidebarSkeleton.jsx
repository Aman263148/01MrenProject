import React from 'react'

const SidebarSkeleton = () => {
  return (
    <aside className="hidden h-[calc(100vh-4rem)]    md:flex w-72 bg-gray-900 border-r border-gray-800 flex-col">

  {/* Search Skeleton */}
  <div className="p-4 border-b border-gray-800">
    <div className="h-10 w-full rounded-lg bg-gray-800 animate-pulse" />
  </div>

  {/* Users Skeleton */}
  <div className="flex-1 overflow-y-auto">
    {Array.from({ length: 10 }).map((_, i) => (
      <div
        key={i}
        className="flex items-center gap-3 px-4 py-3"
      >
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-gray-800 animate-pulse" />

        {/* Text */}
        <div className="flex-1 space-y-2">
          <div className="h-4 w-3/4 rounded bg-gray-800 animate-pulse" />
          <div className="h-3 w-1/2 rounded bg-gray-700 animate-pulse" />
        </div>
      </div>
    ))}
  </div>

</aside>

  )
}

export default SidebarSkeleton