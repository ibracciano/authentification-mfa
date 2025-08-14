import { STATUS_CODE } from "../config/http.config.js"
import UserModel from "../models/user.model.js"
import { hashValue } from "../utils/bcrypt.js"
import "../config/passport.config.js"
import speakeasy from "speakeasy"
import qrcode from "qrcode"
import jwt from "jsonwebtoken"
import { SECRET_KEY } from "../utils/env.js"

export const register = async (req, res) => {
    try {
        const { email, username, password } = req.body

        const userExist = await UserModel.findOne({ email })

        if (userExist) {
            return res.status(STATUS_CODE.CONFLICT).json({ message: "Un utilisateur avec cet email existe déjà" })
        }
        const hashedPassword = await hashValue(password)
        const newUser = new UserModel({
            email,
            username,
            password: hashedPassword,
            isMfaActive: false
        })
        // console.log("nouvel utilisateur : ", newUser)
        await newUser.save()

        res.status(STATUS_CODE.CREATED).json({ message: "utilisateur créé avec succès" })
    } catch (error) {
        res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({ error: "Erreur d'inscription", message: error })
    }
}
export const login = async (req, res) => {
    // console.log('utisateur connecté :', req.user)
    res.status(STATUS_CODE.OK).json({
        message: "utilisateur connecté avec succès",
        email: req.user.email,
        username: req.user.username,
        isMfaActive: req.user.isMfaActive,
    })
}

export const logout = async (req, res) => {
    if (!req.user) res.status(STATUS_CODE.UNAUTHORIZED).json({
        message: "utilisateur n'est pas autorisé",
    })
    req.logout((err) => {
        if (err) {
            return next(err)
        }
        req.session.destroy((err) => {
            if (err) {
                return next(err)
            }
            // clear the cookie
            res.clearCookie("connect.sid")
            res.status(STATUS_CODE.OK).json({ message: "deconnexion reussie avec succès" })
        })
    })
    // req.logout((err) => {
    //     if (err) {
    //         res.status(STATUS_CODE.BAD_REQUEST).json({ message: "utilisateur non connecté" })
    //     }
    //     res.status(STATUS_CODE.OK).json({ message: "deconnexion reussie avec succès" })
    // })
}
export const authStatus = async (req, res) => {
    if (req.user) {
        res.status(STATUS_CODE.OK).json({
            message: "utilisateur connecté actuellement",
            email: req.user.email,
            username: req.user.username,
            isMfaActive: req.user.isMfaActive,
        })
    } else {
        res.status(STATUS_CODE.UNAUTHORIZED).json({
            message: "utilisateur n'est pas autorisé",

        })
    }
}
export const setup2FA = async (req, res) => {
    try {
        // console.log("user", req.user)
        const user = req.user
        const secret = speakeasy.generateSecret()
        // console.log("secret", secret)

        user.twoFactorSecret = secret.base32
        user.isMfaActive = true

        await user.save()

        const url = speakeasy.otpauthURL({
            secret: secret.base32,
            label: `${req.user.email}`,
            issuer: "www.personal-portfolio.com",
            encoding: "base32"

        })

        const qrImageUrl = await qrcode.toDataURL(url)
        res.status(STATUS_CODE.OK).json({
            secret: secret.base32,
            qrCode: qrImageUrl
        })

    } catch (error) {
        res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({ error: "Erreur de configuration mfa", message: error })
    }

}
export const verify2FA = async (req, res) => {
    const { token } = req.body
    const user = req.user

    const verifyOtp = speakeasy.totp({
        secret: user.twoFactorSecret,
        encoding: "base32",
        token
    })

    if (verifyOtp) {
        const jwtToken = jwt.sign({ email: user.email }, SECRET_KEY, { expiresIn: "1hr" })
        res.status(STATUS_CODE.OK).json({ message: "authentification 2FA reussi", token: jwtToken })
    } else {
        res.status(STATUS_CODE.BAD_REQUEST).json({ message: "token 2FA invalide" })
    }

}

export const reset2FA = async (req, res) => {
    try {
        const user = req.user
        user.twoFactorSecret = "",
            user.isMfaActive = false
        await user.save()
        res.status(STATUS_CODE.OK).json({ message: "reinitialisation 2FA resussi" })
    } catch (error) {
        res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({ error: "Erreur 2FA reinitialisation", message: error })
    }
}