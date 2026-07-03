import {Router} from "express"
import { verifyClientJWT } from "../middlewares/client_auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";
import { addToCart, emptyCart, removeFromCart, updateProductQuantity } from "../controllers/cart.controller.js";

const router = Router();

router.route("/add").post(verifyClientJWT,upload.none(),addToCart)
router.route("/remove").delete(verifyClientJWT,upload.none(),removeFromCart)
router.route("/update").patch(verifyClientJWT,upload.none(),updateProductQuantity)
router.route("/empty").delete(verifyClientJWT,upload.none(),emptyCart)

export default router