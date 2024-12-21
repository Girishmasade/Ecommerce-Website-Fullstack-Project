import express from 'express';
import userRouter from './src/routers/user.Route.js';
import cors from 'cors'
import productRouter from './src/routers/product.route.js';
import cartRouter from './src/routers/cart.route.js'
import orderRoute from './src/routers/order.route.js';

const app = express();
app.use(cors())

// Middleware to parse JSON bodies with a limit
app.use(express.json({ limit: '16kb' }));

// Define routes here
app.use('/api/user', userRouter);
app.use('/api/product', productRouter);
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRoute)

app.get('/', (req, res) => {
  res.send("API TESSTING")
})

export { app };
