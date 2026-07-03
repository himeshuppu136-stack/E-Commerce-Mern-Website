import {Router} from "express"
import { upload } from "../middlewares/multer.middleware.js"
import { addProduct, changeImage, getProduct, removeProduct, updateProductDetails } from "../controllers/product.controller.js"

const router = Router()

router.route("/").post(upload.single("image"),addProduct).delete(upload.none(),removeProduct).patch(upload.none(),updateProductDetails)
router.route("/updateImage").post(upload.single("image"),changeImage)
router.route("/:gender/:page").get(getProduct)

export default router