import React from 'react'

const MenuClose = (props) => {
  const menuBarCloses = () =>{
    props.setmenuOpen(false)
  }
  return (
    <div onClick={menuBarCloses} className='uppercase font-[a4] tracking-tighter hover:cursor-pointer hover:opacity-70 text-right text-xs'>Close</div>
  )
}

export default MenuClose