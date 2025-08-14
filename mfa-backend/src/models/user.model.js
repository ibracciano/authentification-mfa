import mongoose, { Schema } from "mongoose";

const userSchema = new Schema({
    username: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        require: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    isMfaActive: {
        type: Boolean,
        default: false,
        required: false
    },
    twoFactorSecret: {
        type: String,

    }
}, { timestamps: true })

const UserModel = mongoose.model("Users", userSchema)
export default UserModel