import { STATUS_CODE } from "../config/http.config.js";

export const authMiddleware = async (req, res, next) => {
    try {

        if (!req.isAuthentificated()) {
            return res.status(STATUS_CODE.UNAUTHORIZED).json({ message: "utilisateur n'est pas autorisé" })
        }
        next()
    } catch (error) {
        console.error(error);
        return res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({ message: 'Erreur interne du serveur' });
    }
}