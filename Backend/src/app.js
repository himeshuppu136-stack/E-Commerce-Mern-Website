import express, { urlencoded } from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express()

app.use(cors({
    origin : process.env.CORS_ORIGIN,
    credentials : true
}))
app.use(express.json())
app.use(urlencoded({
    extendend : true
}))
app.use(cookieParser())

import userRouter from "./routes/user.route.js"
app.use("/user",userRouter)
import cartRouter from "./routes/cart.route.js"
app.use("/cart",cartRouter)
import orderRouter from "./routes/order.route.js"
app.use("/order",orderRouter)
import productRouter from "./routes/product.route.js"
app.use("/product",productRouter)

export {app}
