import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Add from '../pages/Add'
import Orders from '../pages/Orders'
import List from '../pages/List'

const Router = ({token}) => {
  return (
    <Routes>
      <Route path='/add' element={<Add token = {token}/>}/>
      <Route path='/list' element={<List token = {token}/>}/>
      <Route path='/orders' element={<Orders token = {token}/>}/>
    </Routes>
  )
}

export default Router
