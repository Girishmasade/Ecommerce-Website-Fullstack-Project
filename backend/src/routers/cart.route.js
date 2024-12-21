import { Router } from "express";
import { updateCart, getUserCart, addProduct } from "../controllers/cart.controller.js";
import userAuth from "../middlewares/userAuth.middleware.js";

const router = Router()

router.post('/get', userAuth, getUserCart)
router.post('/add', userAuth, addProduct)
router.post('/update', userAuth, updateCart)

export default router