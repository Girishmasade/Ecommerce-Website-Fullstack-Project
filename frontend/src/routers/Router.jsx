import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Home from '../pages/Home'
import About from '../pages/About'
import Contact from '../pages/Contact'
import Cart from '../pages/Cart'
import NotFound from '../pages/NotFound/NotFound'
import Product from '../pages/Product'
import Order from '../pages/Order'
import PlaceOrder from '../pages/PlaceOrder'
import Login from '../pages/Login'
import Collection from '../pages/Collection'
import Verify from '../pages/Verify'

const Router = () => {
  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/collection' element={<Collection/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/product/:id' element={<Product/>}/>
      <Route path='/orders' element={<Order/>}/>
      <Route path='/place-order' element={<PlaceOrder/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/verify' element={<Verify/>}/>
      <Route path='*' element={<NotFound/>}/>
    </Routes>
  )
}

export default Router
