import express, { Router } from "express"
import { upload } from "../middlewares/multer.middleware.js"
import { changePassword, getUser, login, logOut, registerUser, setAddress, setPhoneNumber } from "../controllers/user.controller.js"
import { verifyClientJWT } from "../middlewares/client_auth.middleware.js"

const router = Router()

router.route("/register").post(upload.none(),registerUser)
router.route("/login").post(upload.none(),login)

//secured routes
router.route("/ChangeAddress").patch(verifyClientJWT,upload.none(),setAddress)
router.route("/ChangePhoneNumber").patch(verifyClientJWT,upload.none(),setPhoneNumber)
router.route("/ChangePassword").patch(verifyClientJWT,upload.none(),changePassword)
router.route("/Profile").get(verifyClientJWT,getUser)
router.route("/logout").post(verifyClientJWT,logOut)

export default router