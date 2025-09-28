import React from 'react'

const Loader = () => {
  return (
    <div className="flex justify-center items-center h-[80vh]">
      <div className="border-4 border-t-4 border-gray-300 rounded-full h-14 w-14 border-t-primary animate-spin"></div>
    </div>
  )
}

export default Loader
