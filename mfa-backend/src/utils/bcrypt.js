import bcrypt from "bcryptjs"

export const hashValue = (value) => {
    return bcrypt.hash(value, 10)
}