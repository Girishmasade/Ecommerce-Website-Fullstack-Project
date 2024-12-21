import orderModel from '../models/order.model.js'
import User from '../models/user.model.js'

import razorpay from 'razorpay'


// global variables

const currency = 'dol'
// const deliverCharge = 10


// Payment gateway stripe
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
// const razorpayIstance = new razorpay({
//     key_id: process.env.RAZORPAY_KEY_ID,
//     key_secret: process.env.RAZORPAY_KEY_SECRET
// })


// Placing Order using COD Method
const placeOrder = async (req, res) => {
    try {
        
        const {userId, items, amount, address} = req.body

        const orderData = {
            userId,
            items,
            amount,
            address,
            paymentMethod: "COD",
            payment: false,
            date: Date.now()
        }

        const newOrder = new orderModel(orderData)
        await newOrder.save()

        await User.findByIdAndUpdate(userId, {cartData: {}})

   res.json({success: true, message: 'Order Placed'})
   
    } catch (error) {
        console.log(error);
        res.json({success:false, message: error.message})
    }
}



// Placing Order using Stripe Method
const placeOrderStripe = async (req, res) => {
    // try {
    //     const {userId, items, amount, address} = req.body
    //     const {origin} = req.headers

    //     const orderData = {
    //         userId,
    //         items,
    //         amount,
    //         address,
    //         paymentMethod: "Stripe",
    //         payment: false,
    //         date: Date.now()
    //     }

    //     const newOrder = new orderModel(orderData)
    //     await newOrder.save()

    //     const line_items = items.map((item) => ({
    //         price_data: {
    //             currency:currency,
    //             product_data: {
    //                 name: item.name
    //             },
    //             unit_amount: item.price * 100
    //         },
    //         quantity: item.quantity
    //     }))

    //     line_items.push({
    //         price_data: {
    //             currency:currency,
    //             product_data: {
    //                 name: 'Delivery Charges'
    //             },
    //             unit_amount: deliverCharge * 100
    //         },
    //         quantity: 1
    //     })

    //     const session = await stripe.checkout.sessions.create({
    //         success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
    //         cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
    //         line_items,
    //         mode: 'payment'
    //     })

    //     res.json({success: true, session_url:session.url})

    // } catch (error) {
    //     console.log(error);
    //     res.json({success:false, message: error.message})
    // }
}

// verify stripe
// const verifyStripe = async (req, res) => {

//     const {orderId, success, userId} = req.body

//     try {
//         if (success === 'true') {
//             await orderModel.findByIdAndUpdate(orderId, {payment:true})
//             await User.findByIdAndUpdate(orderId, {cartData: {}})
//             res.json({success: true})
//         } else {
//             await orderModel.findByIdAndDelete(orderId)
//             res.json({success: false})
//         }
//     } catch (error) {
//         console.log(error);
//         res.json({success:false, message: error.message})
//     }
// }



// Placing Order using Razorpay Method
const placeOrderRazorpay = async (req, res) => {
    // try {
    //     const {userId, items, amount, address} = req.body
      
    //     const orderData = {
    //         userId,
    //         items,
    //         amount,
    //         address,
    //         paymentMethod: "Razorpay",
    //         payment: false,
    //         date: Date.now()
    //     }

    //     const newOrder = new orderModel(orderData)
    //     await newOrder.save()

    //     const options = {
    //         amount: amount * 100,
    //         currency: currency.toUpperCase(),
    //         receipt: newOrder._id.toString()
    //     }

    //     await razorpayIstance.orders.create(options, (error, order) => {
    //         if (error) {
    //             console.log(error);
    //             return res.json({success:false, message: error})
    //         }
    //         res.json({success:true, order})
    //     }) 

    // } catch (error) {
    //     console.log(error);
    //     res.json({success:false, message: error.message})
    // }
}

// const verifyRazorpay = async(req, res) => {

//     try {
//         const {userId, razorpay_order_id} = req.body

//         const orderInfo = await razorpayIstance.orders.fetch(razorpay_order_id)
//         // console.log(orderInfo);
//         if (orderInfo.status === 'paid') {
//             await orderModel.findByIdAndUpdate(orderInfo.receipt, {payment:true})
//             await User.findByIdAndUpdate(userId, {cartData:{}})
//             res.json({success:true, message: "payment successful"})
//         } else {
//             res.json({success:false, message: "payment failed"})
//         }
        
//     } catch (error) {
//         console.log(error);
//         res.json({success:false, message: error.message})
//     }
// }


// All Orders data for Admin Pannel
const allOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({})
        res.json({success: true, orders})
    } catch (error) {
        console.log(error);
        res.json({success:false, message: error.message})
    }
}


// All Orders data for Frontend
const userOrders = async (req, res) => {
    try {
        
        const {userId} = req.body

        const orders = await orderModel.find({userId})
        res.json({success: true, orders})

    } catch (error) {
        console.log(error);
        res.json({success:false, message: error.message})
    }
}


// update order Status
const updateStatus = async (req, res) => {
    try {
        const {orderId, status} = req.body
        await orderModel.findByIdAndUpdate(orderId, {status})

        res.json({success: true, message: 'Status Updated'})

    } catch (error) {
        console.log(error);
        res.json({success:false, message: error.message})
    }
}

export {placeOrder, placeOrderStripe, placeOrderRazorpay, allOrders, userOrders, updateStatus}