import React from 'react'

const Menu = (props) => {
  const menuBarOpens = () => {
    props.setmenuOpen(true)
  }
  return (
    <div onClick={menuBarOpens} className='hover:cursor-pointer font-[a4] opacity-80 hover:opacity-70 uppercase text-xs'>Menu</div>
  )
}

export default Menu