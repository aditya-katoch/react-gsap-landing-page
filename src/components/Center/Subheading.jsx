import React from 'react'
import 'remixicon/fonts/remixicon.css'

const Subheading = () => {
  return (
    <div className='flex justify-between items-center'>
      <div className='flex items-center gap-4'>
        <i className="ri-play-mini-fill px-2 py-1 border-2 rounded-full"></i>
        <h3 className='text-xs tracking-tight leading-none uppercase font-[a4]' >Play <br /> the film</h3>
      </div>
      <div className='flex gap-14 font-[a4]'>
        <h3 className='text-xs tracking-tight leading-none uppercase' >creator <br /> curator</h3>
        <h3 className='text-xs tracking-tight leading-none uppercase' >new york <br /> los angeles</h3>
      </div>
    </div>
  )
}

export default Subheading