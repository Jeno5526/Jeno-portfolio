import { useState } from 'react'
import Shop from './Components/Shop'
import Cart from './Components/Cart'
import { Context } from './Components/Context'
import './App.css'
import Tailwind from './Components/Tailwind'
import FilterItems from './Components/FilterItems'
//import AddToCart from './Components/AddToCart'
//import HomePage from './Components/HomePage'
import ProductPage from './Components/ProductPage'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import CartPage from './Components/CartPage'
import img1 from './assets/delicious-ice-cream-with-mint_23-2150735444.jpg'
import img2 from './assets/delicious-ice-cream-with-strawberry_23-2150735452.jpg'
import img3 from './assets/ice-cream-sticks-alligned-table_23-2148422065.jpg'
import img4 from './assets/photo-1505394033641-40c6ad1178d7.jfif'
import img5 from './assets/photo-1633933037611-f26e54366832.jfif'
import img6 from  './assets/premium_photo-1713725119025-d56ca602837a.jfif'
import Portfolio from './Components/Portfolio'
function App() {
  //  const pops=[
  //     {id:'1',name:'Green Apple Pops',price:'$10',url:img1},
  //     {id:'2',name:'Strawberry Pops',price:'$20',url:img2},
  //     {id:'3',name:'Mango Pops',price:'$15',url:img3},
  //     {id:'4',name:'Raspberry Pops',price:'$15',url:img4},
  //     {id:'5',name:'Plum with Rasp Pops',price:'$30',url:img5},
  //     {id:'6',name:'Orange Tanky Pops',price:'$30',url:img6},
  //     // {id:'7',name:'',price:'',url:img},
  //   ]
  // const[cart,setCart]=useState([])
  //  const toggleCart=(product)=>{
  //   setCart((prevCart)=>{
  //     const isInCart=prevCart.find((item)=>item.id===product.id);
  //     if(isInCart){
  //       return prevCart.filter((item)=>item.id !==product.id)//Remove
  //     }
  //     else{
  //       return [...prevCart,product]//Add
  //     }
  //   })
  //  }
  return (
    <>
     <div>
       {/* <Router>
        <Routes>
         <Route path='/' element={<ProductPage pops={pops}/>}/>
         <Route path='/product/:productId'element={<CartPage pops={pops}/>} />
        </Routes>
      </Router> */}
    {/* <ProductPage/> */}
      {/* <FilterItems/> */}
      {/* <Context.Provider value={{cart,toggleCart}}>
        <Shop/>
        <Cart/>
      </Context.Provider> */}
      <Portfolio/>
      {/* <Tailwind/> */}
      {/* <HomePage/> */}
      </div> 
      {/* <h1 class="text-3xl font-bold underline">
    Hello world!
  </h1> */}
    </>
  )
}

export default App
