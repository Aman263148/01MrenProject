import React from 'react'

const AuthImagePattern = ({title,subTitle}) => {
  return (
    <>
    <div className="w-full h-full flex items-center justify-center px-4 py-8">
  <div className="max-w-md lg:max-w-lg w-full text-center">

    {/* Pattern Grid */}
    <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
      {[...Array(9)].map((_, i) => (
        <div
          key={i}
          className={`aspect-square rounded-2xl 
            bg-indigo-500/10 border border-white/10
            backdrop-blur-sm
            ${i % 2 === 0 ? "animate-pulse" : ""}
          `}
        />
      ))}
    </div>

    {/* Text Content */}
    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1">
      {title}
    </h2>
    <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
      {subTitle}
    </p>
  </div>
</div>

    </>
  )
}

export default AuthImagePattern