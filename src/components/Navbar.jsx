import React from 'react'
import { NavLink } from 'react-router'

function Navbar() {
  return (
    <div >
        <ul className='flex gap-4 bg-[#61b390] text-white flex justify-center' >
       <li><NavLink to='/'>Home</NavLink></li>
      <li><NavLink to='about'>About</NavLink></li>
       <li><NavLink to='products'>Products</NavLink></li>
        </ul>
    </div>
  )
}

export default Navbar