import { Router } from 'express'
import { placeOrder,  placeOrderRazorpay, placeOrderStripe, allOrders, updateStatus, userOrders, } from '../controllers/order.controller.js'
import adminAuth from '../middlewares/adminAuth.middleware.js'
import userAuth from '../middlewares/userAuth.middleware.js'

const orderRoute = Router()

// Admin features
orderRoute.post('/list', adminAuth, allOrders)
orderRoute.post('/status', adminAuth, updateStatus)

// Payment Features
orderRoute.post('/place', userAuth, placeOrder)
orderRoute.post('/stripe', userAuth, placeOrderStripe)
orderRoute.post('/razorpay', userAuth, placeOrderRazorpay)

// User Feature
orderRoute.post('/userorders', userAuth, userOrders)

// verify payment
// orderRoute.post('/verifystripe', userAuth, verifyStripe)
// orderRoute.post('/verifyrazorpay', userAuth, verifyRazorpay)

export default orderRoute