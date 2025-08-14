import { connect } from "mongoose";
import { MONGO_URI } from "../utils/env.js";

const dbConnect = async () => {
    try {
        const conn = await connect(MONGO_URI)
        console.log(`Base de donnée connectée : ${conn.connection.host}`)
    } catch (error) {
        console.log("Connexion à la base de donnée échouée : ", error)
        process.exit(1)
    }
}

export default dbConnect