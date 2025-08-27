import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/home'
import About from './Pages/about'
import Cart from './Pages/cart'
import Collection from './Pages/collection'
import Contact from './Pages/contact'
import Login from './Pages/login'
import Orders from './Pages/orders'
import PlaceOrder from './Pages/placeOrder'
import Product from './Pages/product'
import Navbar from './Components/navbar'
import Footer from './Components/Footer'
import SearchBar from './Components/searchBar'

const App = () => {
  return (
    <div className='px-4 sm:px-[5vm] md:px-[7vm] lg:px-[9vm]'>
      <Navbar />
      <SearchBar/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/collection' element={<Collection />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/about' element={<About />} />
        <Route path='/product/:productId' element={<Product />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<Login />} />
        <Route path='/place-order' element={<PlaceOrder />} />
        <Route path='/orders' element={<Orders />} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
