import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import UserModel from "../models/user.model.js";
import bcrypt from "bcryptjs";


passport.use(new LocalStrategy(
    { usernameField: "email" },
    async function (email, password, done) {
        try {
            const user = await UserModel.findOne({ email })
            if (!user) return done(null, false, { message: "Utilisateur non trouvé" })
            const isPasswordMatch = await bcrypt.compare(password, user.password)
            if (isPasswordMatch) return done(null, user)
            else return done(null, false, { message: "Mot de passe incorrect" })
        } catch (error) {
            return done(error)
        }

    }
));

passport.serializeUser((user, done) => {
    done(null, user._id)
})

passport.deserializeUser(async (_id, done) => {
    try {
        const user = await UserModel.findById(_id)
        done(null, user)
    } catch (error) {
        done(error)
    }
})