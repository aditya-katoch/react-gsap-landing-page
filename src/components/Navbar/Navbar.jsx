import React from 'react'
import Logo from './Logo'
import Menu from './Menu'

const Navbar = (props) => {
  return (
    <div className='w-full flex items-start justify-between px-4 py-3 tracking-tight'>
      <Logo />
      <Menu menuOpen={props.menuOpen} setmenuOpen={props.setmenuOpen} />
    </div>
  )
}

export default Navbar