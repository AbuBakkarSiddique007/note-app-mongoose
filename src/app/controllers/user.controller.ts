import * as bcrypt from "bcryptjs";
import { Request, Response, Router } from "express";
import User from "../models/user.model";
import z from "zod";

const userRoutes = Router()

// Zod schema for user creation:
const createUserZodSchema = z.object({
    firstName: z.string(),
    lastName: z.string(),
    age: z.number(),
    email: z.string(),
    password: z.string(),
    role: z.enum(["USER", "ADMIN", "SUPER_ADMIN"]).default("USER"),
    address: z.object({
        city: z.string().optional(),
        street: z.string().optional(),
        zip: z.number().optional()
    }).optional()

})


userRoutes.post("/create-user", async (req: Request, res: Response) => {
    try {
        // const body = req.body
        // Check if user already exists
        // const isUserExists = await User.findOne({ email: body.email });
        // if (isUserExists) {
        //     return res.status(400).json({
        //         message: "User already exists with this email",
        //     });
        // }
        // const user = await User.create(body)

        // res.status(201).json({
        //     message: "User created successfully",
        //     data: user
        // })


        // const body = createUserZodSchema.parse(req.body)
        // const user = await User.create(body)

        // 1. Validate the request body using Zod
        const validatedData = createUserZodSchema.parse(req.body);

        // 2. Use the static method to hash the password
        const hashedPassword = await User.hashPassword(validatedData.password);

        // 3. Create the user with the hashed password
        const user = await User.create({
            ...validatedData,
            password: hashedPassword
        });





        res.status(201).json({
            message: "User created successfully",
            data: user
        })

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "User creation failed",
            error: error
        })
    }
})

userRoutes.get("/all-user", async (req: Request, res: Response) => {
    try {

        const users = await User.find()

        res.status(200).json({
            message: "Users fetched successfully",
            data: users
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Users fetching failed",
            error: error
        })
    }
})

userRoutes.get("/:userId", async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId
        const user = await User.findById(userId)

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        res.status(200).json({
            message: "User fetched successfully",
            data: user
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "User fetching failed",
            error: error
        })
    }
})

userRoutes.patch("/:userId", async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId
        const updatedBody = req.body

        const user = await User.findByIdAndUpdate(userId, updatedBody, {
            new: true
        })


        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        res.status(200).json({
            message: "User updated successfully",
            data: user
        })


    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "User update failed",
            error: error
        })
    }
})

userRoutes.delete("/:userId", async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId
        const user = await User.findByIdAndDelete(userId)


        res.status(200).json({
            message: "User deleted successfully",
            data: user
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "User deletion failed",
            error: error
        })
    }
})

export default userRoutes