import { Router } from "express";
import {listProduct, addProduct, removeProduct, singleProduct} from '../controllers/product.controller.js'
import upload from "../middlewares/multer.middleware.js";
import adminAuth from "../middlewares/adminAuth.middleware.js";

const productRouter = Router()

productRouter.post('/add', adminAuth, upload.fields([{name: 'image1', maxCount: 1}, {name: 'image2', maxCount: 1}, {name: 'image3', maxCount: 1}, {name: 'image4', maxCount: 1}]), addProduct);
productRouter.post('/remove', adminAuth, removeProduct);
productRouter.get('/list', listProduct)
productRouter.post('/single', singleProduct)

export default productRouter
