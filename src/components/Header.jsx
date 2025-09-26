import React from 'react'
import cartImg from '../images/cart.svg'
import logoImg from '../images/logo.svg'
import SpiderLogoImg from '../images/spider-man-logo.svg'
import ZaraLogo from '../images/zara-logo.svg'
import ZaraLogo2 from '../images/zara-logo2.svg'
import ZaraImg from '../images/zara-logo.png'
function Header() {
  return (
    <header className='bg-[#01352c] text-white flex justify-between p-4'>
     
     <div className='bg-white overflow-hidden'>
      <img className='h-[50px]' src={ZaraLogo} alt="Zara-logo  " />
     </div>
    
     <div>
     <h1 className='text-3xl '> My Router Workshop</h1>
     </div>

    <div>
      <img className='w-[50px]' src={cartImg} alt="shopping-cart" />
    </div>
    
    </header>
  )
}

export default Header