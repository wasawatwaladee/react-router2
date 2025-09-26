import React from 'react'
import { Outlet } from 'react-router'
import Header from './Header'
import Navbar from './Navbar'
import Card from './Card'


function Layout() {
  
  
    return (
   <>
   <Header />
   <Navbar />
   
   <Card >
   <Outlet />
   </Card>
   
   </>
  )
}

export default Layout