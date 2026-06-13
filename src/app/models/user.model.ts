import mongoose, { Model } from "mongoose";
import validator from "validator";
import { IAddress, IUser, UserInstanceMethod, UserStaticMethods } from "../interfaces/user.interface";
import * as bcrypt from "bcryptjs";

const addressSchema = new mongoose.Schema<IAddress>({
    city: {
        type: String,
    },
    street: {
        type: String
    },
    zip: {
        type: Number
    }
}, {
    _id: false,
})

const userSchema = new mongoose.Schema<IUser, UserStaticMethods, UserInstanceMethod>({
    firstName: {
        type: String,
        required: [true, "First name is required"],
        trim: true,
        minlength: [3, "First name must be at least 3 characters long"],
        maxlength: [15, "First name must be at most 15 characters long"]
    },
    lastName: {
        type: String,
        required: [true, "Last name is required"],
        trim: true,
        minlength: [3, "Last name must be at least 3 characters long"],
        maxlength: [15, "Last name must be at most 15 characters long"]
    },
    age: {
        type: Number,
        required: [true, "Age is required"],
        min: [18, "Age must be at least 18"],
        max: [60, "Age must be at most 60"]
    },
    email: {
        type: String,
        unique: true,
        required: [true, "Email is required"],
        lowercase: true,
        trim: true,
        // validate: {
        //     validator: function (v: string) {
        //         return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        //     },
        //     message: function (props) {
        //         return `${props.value} is not a valid email address!`
        //     }
        // }

        validate: [validator.isEmail, "Please provide a valid email address. Provided value: {VALUE}"]
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        trim: true
    },
    role: {
        type: String,
        enum: {
            values: ["USER", "ADMIN", "SUPER_ADMIN"],
            message: "Role must be either USER, ADMIN, or SUPER_ADMIN. Provided value: {VALUE}"
        },
        default: "USER"
    },
    address: {
        type: addressSchema,
    }
}, {
    versionKey: false,
    timestamps: true
})


userSchema.method("hashPassword", async function (password: string) {
    const hashedPassword = await bcrypt.hash(password, 10)
    this.password = hashedPassword;
})


userSchema.static("hashPassword", async function (password: string) {
    const hashedPassword = await bcrypt.hash(password, 10)
    return hashedPassword;
})


// b. Create a model from the schema:
const User = mongoose.model<IUser, UserStaticMethods>("User", userSchema);

// c. Export the model:
export default User;
