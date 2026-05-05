import React from 'react'
import {BrowserRouter as Router,Routes,Route,Link} from 'react-router-dom'
import ProductPage from './ProductPage'
//import CartPage from './CartPage'

function HomePage() {
  return (
    <>
     
        <nav className='bg-purple-200 '>
        <ul className='flex space-x-4 '>
            <li>Home</li>
            <li></li>  
        </ul>
       </nav>
       
          
       
    <div className='h-screen bg-gradient-to-r from-blue-400 to-pink-600'>
      <p className='text-[50px] font-bold text-white text-center p-7 animate-bounce '>ICEPOPS!!!</p>
      <p className='text-white px-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis labore, minus fuga cupiditate odio dolorem minima soluta voluptates in facere!</p>
    </div>
    {/* <Link to=''>Our Pops </Link> */}
    </>
  )
}

export default HomePage
