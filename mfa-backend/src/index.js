import express, { json, urlencoded } from "express"
import session from "express-session"
import passport from "passport"
import cors from "cors"

import "dotenv/config"
import { PORT, NODE_ENV, SECRET_KEY, BASE_PATH } from "./utils/env.js"
import dbConnect from "./config/db.config.js"
import authRoutes from "./routes/auth.route.js"

// instanciation
const app = express()

// les middlewares
const corsOptions = {
    origin: ['http://localhost:3000'],
    credentials: true
}
app.use(cors(corsOptions))
app.use(json({ limit: "100mb" }))
app.use(urlencoded({ extended: true, limit: "100mb" }))
app.use(session({
    secret: SECRET_KEY,
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 2 * 60 * 1000
    }
}))
app.use(passport.initialize())
app.use(passport.session())

// les routes
app.use(`${BASE_PATH}/auth`, authRoutes)

// serveur de demarrage
app.listen(PORT, async () => {
    await dbConnect()
    console.log(`Le serveur demarrre au port ${PORT} en mode ${NODE_ENV}`)
})