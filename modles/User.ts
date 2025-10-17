import mongoose, { Schema, model, models } from "mongoose";
import bcrypt from "bcryptjs";


export interface IUser {
    email: string;
    password: string;
    _id?: mongoose.Types.ObjectId
    createdAt?: Date
    updatedAt?: Date
}

const userShema = new Schema<IUser>(
    {
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true }
    },
    {
        timestamps: true
    }
);
userShema.pre('save', async function (next) {
    const user = this as IUser & mongoose.Document;
    if (user.isModified("password")) {
        user.password = await bcrypt.hash(user.password, 10);
    }
    next();
})

const User = models?.User || model<IUser>("User", userShema)

export default User