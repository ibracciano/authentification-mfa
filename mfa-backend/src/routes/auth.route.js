import { Router } from "express";
import { register, login, logout, setup2FA, verify2FA, authStatus, reset2FA } from "../controllers/auth.controller.js";
import passport from "passport";
import { STATUS_CODE } from "../config/http.config.js";

const authRoutes = Router()

authRoutes.post("/register", register)

authRoutes.post("/login", passport.authenticate("local"), login)

authRoutes.get("/status", authStatus)

authRoutes.post("/logout", logout)

authRoutes.post("/2fa/setup", (req, res, next) => {
    if (req.isAuthenticated()) return next()
    res.status(STATUS_CODE.UNAUTHORIZED).json({ message: "utilisateur n'est pas autorisé" })
}, setup2FA)

authRoutes.post("/2fa/verify", (req, res, next) => {
    if (req.isAuthenticated()) return next()
    res.status(STATUS_CODE.UNAUTHORIZED).json({ message: "utilisateur n'est pas autorisé" })
}, verify2FA)

authRoutes.post("/2fa/reset", (req, res, next) => {
    if (req.isAuthenticated()) return next()
    res.status(STATUS_CODE.UNAUTHORIZED).json({ message: "utilisateur n'est pas autorisé" })
}, reset2FA)

export default authRoutes