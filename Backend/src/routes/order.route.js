import {Router} from "express"
import { cancelOrder, placeOrder } from "../controllers/order.controller.js";
import { verifyClientJWT } from "../middlewares/client_auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";

const router = Router();

router.route("/place").post(verifyClientJWT,upload.none(),placeOrder)
router.route("/cancel").post(verifyClientJWT,upload.none(),cancelOrder)

export default router;